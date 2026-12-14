
const messageRepository = require('./message.repository');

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


module.exports = {
  createMessage,
  getAllMessages,
  getMessageById,
  getMessagesByContactId,
  updateMessage,
  deleteMessage
};
