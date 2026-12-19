
const messageService = require('./message.service');

const createMessage = async (req, res) => {
  try {
    const message = await messageService.createMessage(req.body);

    res.status(201).json({
      success: true,
      message: 'Message created successfully',
      data: message
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

const sendWhatsAppMessage = async (req, res) => {
  try {
    const { contactId, message } = req.body;

    if (!contactId || !message) {
      return res.status(400).json({
        success: false,
        message: 'contactId and message are required'
      });
    }

    const result = await messageService.sendWhatsAppMessage(
      contactId,
      message
    );

    res.status(200).json({
      success: true,
      message: 'WhatsApp message sent successfully',
      data: result
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

const getAllMessages = async (req, res) => {
  try {
    const messages = await messageService.getAllMessages();

    res.status(200).json({
      success: true,
      data: messages
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getMessageById = async (req, res) => {
  try {
    const message = await messageService.getMessageById(req.params.id);

    res.status(200).json({
      success: true,
      data: message
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message
    });
  }
};

const updateMessage = async (req, res) => {
  try {
    const message = await messageService.updateMessage(
      req.params.id,
      req.body
    );

    res.status(200).json({
      success: true,
      message: 'Message updated successfully',
      data: message
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

const deleteMessage = async (req, res) => {
  try {
    await messageService.deleteMessage(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Message deleted successfully'
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message
    });
  }
};


const getMessagesByContactId = async (req, res) => {
  try {
    const messages = await messageService.getMessagesByContactId(
      req.params.contactId
    );

    res.status(200).json({
      success: true,
      count: messages.length,
      data: messages
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


const sendBulkWhatsAppMessages = async (req, res) => {
  try {
    const { contactIds, message } = req.body;

    if (!Array.isArray(contactIds) || contactIds.length === 0 || !message) {
      return res.status(400).json({
        success: false,
        message: 'contactIds array and message are required'
      });
    }

    if (contactIds.length > 100) {
      return res.status(400).json({
        success: false,
        message: 'Maximum 100 contacts allowed per request'
      });
    }

    const result = await messageService.sendBulkWhatsAppMessages(
      [...new Set(contactIds)],
      message
    );

    res.status(200).json({
      success: true,
      message: 'Bulk WhatsApp processing completed',
      data: result
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const sendWhatsAppTemplate = async (req, res) => {
  try {
    const { contactIds, templateId, variables } = req.body;

    if (!Array.isArray(contactIds) || contactIds.length === 0 || !templateId) {
      return res.status(400).json({
        success: false,
        message: 'contactIds array and templateId are required'
      });
    }

    if (contactIds.length > 100) {
      return res.status(400).json({
        success: false,
        message: 'Maximum 100 contacts allowed per request'
      });
    }

    const result = await messageService.sendWhatsAppTemplate(
      [...new Set(contactIds)],
      templateId,
      variables
    );

    res.status(200).json({
      success: true,
      message: 'Template sending completed',
      data: result
    });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  createMessage,
  getAllMessages,
  getMessageById,
  getMessagesByContactId,
  updateMessage,
  deleteMessage,
  sendWhatsAppMessage,
  sendBulkWhatsAppMessages,
  sendWhatsAppTemplate
};
