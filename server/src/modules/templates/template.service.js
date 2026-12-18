
const templateRepository = require('./template.repository');
const whatsappService = require('../messages/whatsapp.service');

const createTemplate = async (data) => {
  return templateRepository.create(data);
};

const getAllTemplates = async () => {
  return templateRepository.findAll();
};

const getTemplateById = async (id) => {
  return templateRepository.findById(id);
};

const submitTemplate = async (id) => {
  const template = await templateRepository.findById(id);

  if (!template) {
    throw new Error('Template not found');
  }

  if (template.status === 'APPROVED') {
    throw new Error('Template is already approved');
  }

  // Step 1: Check whether template already exists in Meta
  const existingTemplates =
    await whatsappService.getMetaTemplateByName(template.name);

  const existingTemplate = existingTemplates.find(
    (item) => item.language === template.language
  );

  // Step 2: If it exists, sync Meta details to MongoDB
  if (existingTemplate) {
    return templateRepository.updateById(id, {
      metaTemplateId: existingTemplate.id,
      status: existingTemplate.status,
      rejectionReason: null
    });
  }

  // Step 3: Otherwise submit a new template to Meta
  const result = await whatsappService.submitTemplateToMeta(template);

  return templateRepository.updateById(id, {
    metaTemplateId: result.id,
    status: result.status || 'PENDING',
    rejectionReason: null
  });
};


const syncTemplateStatus = async (id) => {
  const template = await templateRepository.findById(id);

  if (!template) {
    throw new Error('Template not found');
  }

  if (!template.metaTemplateId) {
    throw new Error('Meta template ID not found');
  }

  const metaTemplates =
    await whatsappService.getMetaTemplateByName(template.name);

  const metaTemplate = metaTemplates.find(
    (item) =>
      item.id === template.metaTemplateId &&
      item.language === template.language
  );

  if (!metaTemplate) {
    throw new Error('Template not found in Meta');
  }

  return templateRepository.updateById(id, {
    status: metaTemplate.status,
    rejectionReason: null
  });
};


module.exports = {
  createTemplate,
  getAllTemplates,
  getTemplateById,
  submitTemplate,
  syncTemplateStatus
};
