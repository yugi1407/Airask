
const Message = require('../messages/message.model');

const verifyWebhookToken = (mode, token) => {
  return (
    mode === 'subscribe' &&
    token === process.env.WHATSAPP_VERIFY_TOKEN
  );
};

const processWebhookEvent = async (body) => {
  const entries = body.entry || [];

  const statusPriority = {
    pending: 0,
    sent: 1,
    delivered: 2,
    read: 3,
    failed: 4
  };

  for (const entry of entries) {
    for (const change of entry.changes || []) {
      const value = change.value || {};

      for (const statusUpdate of value.statuses || []) {
        const messageId = statusUpdate.id;
        const status = statusUpdate.status;

        if (
          !messageId ||
          !['sent', 'delivered', 'read', 'failed'].includes(status)
        ) {
          continue;
        }

        const existingMessage = await Message.findOne({
          whatsappMessageId: messageId,
          direction: 'outbound'
        });

        if (!existingMessage) {
          console.log(`Message not found: ${messageId}`);
          continue;
        }

        // Prevent older status events from overwriting newer ones.
        if (
          existingMessage.status !== 'failed' &&
          status !== 'failed' &&
          statusPriority[status] < statusPriority[existingMessage.status]
        ) {
          continue;
        }

        const updateData = {
          status
        };

        if (status === 'sent' && !existingMessage.sentAt) {
          updateData.sentAt = statusUpdate.timestamp
            ? new Date(Number(statusUpdate.timestamp) * 1000)
            : new Date();
        }

        if (status === 'failed') {
          updateData.error = (statusUpdate.errors || [])
            .map(error =>
              error.title ||
              error.message ||
              'WhatsApp delivery failed'
            )
            .join(', ') || 'WhatsApp delivery failed';
        } else {
          updateData.error = null;
        }

        await Message.updateOne(
          { _id: existingMessage._id },
          { $set: updateData }
        );

        console.log(
          `Message ${messageId}: ${existingMessage.status} -> ${status}`
        );
      }

      // Incoming messages - logging for now.
      if (value.messages) {
        console.log(
          'Incoming WhatsApp messages:',
          JSON.stringify(value.messages, null, 2)
        );
      }
    }
  }
};

module.exports = {
  verifyWebhookToken,
  processWebhookEvent
};
