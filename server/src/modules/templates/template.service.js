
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

  if (template.status !== 'DRAFT') {
    throw new Error('Only draft templates can be submitted');
  }

  const result = await whatsappService.submitTemplateToMeta(template);

  return templateRepository.updateById(id, {
    metaTemplateId: result.id,
    status: result.status || 'PENDING'
  });
};

module.exports = {
  createTemplate,
  getAllTemplates,
  getTemplateById,
  submitTemplate
};
