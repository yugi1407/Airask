
const templateRepository = require('./template.repository');

const createTemplate = async (data) => {
  return templateRepository.create(data);
};

const getAllTemplates = async () => {
  return templateRepository.findAll();
};

const getTemplateById = async (id) => {
  return templateRepository.findById(id);
};

module.exports = {
  createTemplate,
  getAllTemplates,
  getTemplateById
};
