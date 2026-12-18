
const express = require('express');
const router = express.Router();

const templateController = require('./template.controller');

router.post('/', templateController.createTemplate);
router.get('/', templateController.getAllTemplates);
router.get('/:id', templateController.getTemplateById);

module.exports = router;
