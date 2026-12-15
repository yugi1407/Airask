
const messageRepository = require('./message.repository');
const contactRepository = require('../contacts/contact.repository');
const whatsappService = require('./whatsapp.service');

const createMessage = async (data) => {
  return await messageRepository.create(data);
};

const getAllMessages = async () => {
  return await messageRepository.findAll();
};

const getMessageById = async (id) => {
  const message = await messageRepository.findById(id);

  if (!message) {
    throw new Error('Message not found');
  }

  return message;
};

const updateMessage = async (id, data) => {
  const message = await messageRepository.update(id, data);

  if (!message) {
    throw new Error('Message not found');
  }

  return message;
};

const deleteMessage = async (id) => {
  const message = await messageRepository.remove(id);

  if (!message) {
    throw new Error('Message not found');
  }

  return message;
};


const getMessagesByContactId = async (contactId) => {
  const messages = await messageRepository.findByContactId(contactId);

  return messages;
};

const sendWhatsAppMessage = async (contactId, messageText) => {
  const contact = await contactRepository.findById(contactId);

  if (!contact) {
    throw new Error('Contact not found');
  }

  if (contact.status !== 'active') {
    throw new Error('Contact is inactive');
  }

  if (!contact.whatsappOptIn || contact.optOutAt) {
    throw new Error('Contact has not provided WhatsApp consent');
  }

  // Create pending message
  const savedMessage = await messageRepository.create({
    contactId,
    message: messageText,
    type: 'text',
    direction: 'outbound',
    status: 'pending'
  });

  try {
    // Send through Meta test number
    const response = await whatsappService.sendTextMessage(
      contact.phone,
      messageText
    );

    const whatsappMessageId = response.messages?.[0]?.id;

    if (!whatsappMessageId) {
      throw new Error('Meta did not return a WhatsApp message ID');
    }

    return await messageRepository.update(savedMessage._id, {
      status: 'sent',
      whatsappMessageId,
      sentAt: new Date(),
      error: null
    });

  } catch (error) {
    await messageRepository.update(savedMessage._id, {
      status: 'failed',
      error: error.message
    });

    throw error;
  }
};


const sendBulkWhatsAppMessages = async (contactIds, messageText) => {
  const results = [];

  for (const contactId of contactIds) {
    let savedMessage;

    try {
      const contact = await contactRepository.findById(contactId);

      if (!contact) {
        results.push({
          contactId,
          status: 'skipped',
          reason: 'Contact not found'
        });
        continue;
      }

      if (contact.status !== 'active') {
        results.push({
          contactId,
          name: contact.name,
          status: 'skipped',
          reason: 'Contact is inactive'
        });
        continue;
      }

      if (!contact.whatsappOptIn || contact.optOutAt) {
        results.push({
          contactId,
          name: contact.name,
          status: 'skipped',
          reason: 'WhatsApp consent not provided'
        });
        continue;
      }

      savedMessage = await messageRepository.create({
        contactId,
        message: messageText,
        type: 'text',
        direction: 'outbound',
        status: 'pending'
      });

      const response = await whatsappService.sendTextMessage(
        contact.phone,
        messageText
      );

      const whatsappMessageId = response.messages?.[0]?.id;

      if (!whatsappMessageId) {
        throw new Error('Meta did not return WhatsApp message ID');
      }

      await messageRepository.update(savedMessage._id, {
        status: 'sent',
        whatsappMessageId,
        sentAt: new Date(),
        error: null
      });

      results.push({
        contactId,
        name: contact.name,
        phone: contact.phone,
        status: 'sent',
        whatsappMessageId
      });

    } catch (error) {
      if (savedMessage) {
        await messageRepository.update(savedMessage._id, {
          status: 'failed',
          error: error.message
        });
      }

      results.push({
        contactId,
        status: 'failed',
        reason: error.message
      });
    }
  }

  return {
    total: contactIds.length,
    sent: results.filter(item => item.status === 'sent').length,
    failed: results.filter(item => item.status === 'failed').length,
    skipped: results.filter(item => item.status === 'skipped').length,
    results
  };
};


module.exports = {
  createMessage,
  getAllMessages,
  getMessageById,
  getMessagesByContactId,
  updateMessage,
  deleteMessage,
  sendWhatsAppMessage ,
  sendBulkWhatsAppMessages
};
