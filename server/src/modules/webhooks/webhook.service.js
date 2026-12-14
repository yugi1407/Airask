
const verifyWebhookToken = (mode, token) => {
  return (
    mode === 'subscribe' &&
    token === process.env.WHATSAPP_VERIFY_TOKEN
  );
};

const processWebhookEvent = async (body) => {
  console.log(
    'WhatsApp webhook event:',
    JSON.stringify(body, null, 2)
  );

  // Incoming messages and status processing
  // will be implemented here.
};

module.exports = {
  verifyWebhookToken,
  processWebhookEvent,
};
