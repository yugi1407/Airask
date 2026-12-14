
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


module.exports = {
  createMessage,
  getAllMessages,
  getMessageById,
  getMessagesByContactId,
  updateMessage,
  deleteMessage
};
