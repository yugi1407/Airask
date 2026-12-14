
const express = require('express');
const router = express.Router();

const campaignController = require('./campaign.controller');

router.post('/', campaignController.createCampaign);
router.get('/', campaignController.getAllCampaigns);
router.get('/:id/recipients', campaignController.getCampaignRecipients);
router.get('/:id', campaignController.getCampaignById);
router.put('/:id', campaignController.updateCampaign);
router.delete('/:id', campaignController.deleteCampaign);
router.post('/:id/execute', campaignController.executeCampaign);
router.patch('/recipients/:id/status', campaignController.updateRecipientStatus,
router.get('/:id/stats', campaignController.getCampaignStats)
);

module.exports = router;
