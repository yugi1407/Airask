
const express = require('express');
const router = express.Router();

const messageController = require('./message.controller');

router.post('/send', messageController.sendWhatsAppMessage);
router.post('/send-bulk',messageController.sendBulkWhatsAppMessages);
router.post('/', messageController.createMessage);
router.get('/', messageController.getAllMessages);
router.get('/:id', messageController.getMessageById);
router.get('/contact/:contactId', messageController.getMessagesByContactId);
router.put('/:id', messageController.updateMessage);
router.delete('/:id', messageController.deleteMessage);
router.post('/send-template', messageController.sendWhatsAppTemplate);


module.exports = router;
