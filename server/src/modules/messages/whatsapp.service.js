
const API_VERSION = process.env.WHATSAPP_API_VERSION || 'v25.0';

const sendWhatsAppMessage = async (to, message) => {
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN;

  if (!phoneNumberId || !accessToken) {
    throw new Error('WhatsApp environment variables are missing');
  }

  const response = await fetch(
    `https://graph.facebook.com/${API_VERSION}/${phoneNumberId}/messages`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        recipient_type: 'individual',
        to,
        type: 'text',
        text: {
          preview_url: false,
          body: message
        }
      })
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.error?.message || 'WhatsApp API request failed'
    );
  }

  return result;
};


const submitTemplateToMeta = async (template) => {
  const businessAccountId = process.env.WHATSAPP_BUSINESS_ACCOUNT_ID;
  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN;

  if (!businessAccountId || !accessToken) {
    throw new Error('WhatsApp Business Account ID or Access Token is missing');
  }

  const components = [];

  if (template.header) {
    components.push({
      type: 'HEADER',
      format: 'TEXT',
      text: template.header
    });
  }

  components.push({
    type: 'BODY',
    text: template.body
  });

  if (template.footer) {
    components.push({
      type: 'FOOTER',
      text: template.footer
    });
  }

  if (template.buttons?.length) {
    components.push({
      type: 'BUTTONS',
      buttons: template.buttons
    });
  }

  const response = await fetch(
    `https://graph.facebook.com/${API_VERSION}/${businessAccountId}/message_templates`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: template.name,
        category: template.category,
        language: template.language,
        allow_category_change: true,
        components
      })
    }
  );

  const result = await response.json();

  if (!response.ok) {
  console.log('Meta Template API Error:', JSON.stringify(result, null, 2));

  throw new Error(
    JSON.stringify(result.error || result, null, 2)
  );
}

  return result;
};


const getMetaTemplateByName = async (name) => {
  const businessAccountId = process.env.WHATSAPP_BUSINESS_ACCOUNT_ID;
  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN;

  if (!businessAccountId || !accessToken) {
    throw new Error('WhatsApp environment variables are missing');
  }

  const url = new URL(
    `https://graph.facebook.com/${API_VERSION}/${businessAccountId}/message_templates`
  );

  url.searchParams.set('name', name);
  url.searchParams.set('fields', 'id,name,language,status,category');

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.error?.message || 'Failed to fetch Meta templates'
    );
  }

  return result.data || [];
};

const sendTemplateMessage = async (to, templateName, languageCode, bodyParams = []) => {
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN;

  if (!phoneNumberId || !accessToken) {
    throw new Error('WhatsApp environment variables are missing');
  }

  const template = {
    name: templateName,
    language: { code: languageCode }
  };

  if (bodyParams.length > 0) {
    template.components = [
      {
        type: 'body',
        parameters: bodyParams.map((text) => ({ type: 'text', text: String(text) }))
      }
    ];
  }

  const response = await fetch(
    `https://graph.facebook.com/${API_VERSION}/${phoneNumberId}/messages`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        recipient_type: 'individual',
        to,
        type: 'template',
        template
      })
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error?.message || 'WhatsApp template request failed');
  }

  return result;
};

module.exports = {
  sendTextMessage: sendWhatsAppMessage,
  submitTemplateToMeta,
  getMetaTemplateByName,
  sendTemplateMessage 
};
