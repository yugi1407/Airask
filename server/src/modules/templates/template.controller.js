
const templateService = require('./template.service');

exports.createTemplate = async (req, res) => {
  try {
    const template = await templateService.createTemplate(req.body);

    return res.status(201).json({
      success: true,
      message: 'Template created successfully',
      data: template
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.code === 11000
        ? 'Template name already exists'
        : error.message
    });
  }
};

exports.getAllTemplates = async (req, res) => {
  try {
    const templates = await templateService.getAllTemplates();

    return res.status(200).json({
      success: true,
      count: templates.length,
      data: templates
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.getTemplateById = async (req, res) => {
  try {
    const template = await templateService.getTemplateById(req.params.id);

    if (!template) {
      return res.status(404).json({
        success: false,
        message: 'Template not found'
      });
    }

    return res.status(200).json({
      success: true,
      data: template
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

exports.submitTemplate = async (req, res) => {
  try {
    const template = await templateService.submitTemplate(req.params.id);

    return res.status(200).json({
      success: true,
      message: 'Template submitted to Meta successfully',
      data: template
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message
    });
  }
};


exports.syncTemplateStatus = async (req, res) => {
  try {
    const template = await templateService.syncTemplateStatus(
      req.params.id
    );

    return res.status(200).json({
      success: true,
      message: 'Template status synced successfully',
      data: template
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message
    });
  }
};
