
const campaignService = require('./campaign.service');

const createCampaign = async (req, res) => {
  try {
    const campaign = await campaignService.createCampaign(req.body);

    res.status(201).json({
      success: true,
      message: 'Campaign created successfully',
      data: campaign
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

const getAllCampaigns = async (req, res) => {
  try {
    const campaigns = await campaignService.getAllCampaigns();

    res.status(200).json({
      success: true,
      count: campaigns.length,
      data: campaigns
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getCampaignById = async (req, res) => {
  try {
    const campaign = await campaignService.getCampaignById(req.params.id);

    res.status(200).json({
      success: true,
      data: campaign
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message
    });
  }
};

const updateCampaign = async (req, res) => {
  try {
    const campaign = await campaignService.updateCampaign(
      req.params.id,
      req.body
    );

    res.status(200).json({
      success: true,
      message: 'Campaign updated successfully',
      data: campaign
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

const deleteCampaign = async (req, res) => {
  try {
    await campaignService.deleteCampaign(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Campaign deleted successfully'
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message
    });
  }
};

const executeCampaign = async (req, res) => {
  try {
    const campaign = await campaignService.executeCampaign(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Campaign execution started successfully',
      data: campaign
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

const updateRecipientStatus = async (req, res) => {
  try {
    const recipient = await campaignService.updateRecipientStatus(
      req.params.id,
      req.body
    );

    res.status(200).json({
      success: true,
      message: 'Recipient status updated successfully',
      data: recipient
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

const getCampaignStats = async (req, res) => {
  try {
    const stats = await campaignService.getCampaignStats(req.params.id);

    res.status(200).json({
      success: true,
      data: stats
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message
    });
  }
};

const getCampaignRecipients = async (req, res) => {
  try {
    const recipients = await campaignService.getCampaignRecipients(
      req.params.id
    );

    res.status(200).json({
      success: true,
      count: recipients.length,
      data: recipients
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  createCampaign,
  getAllCampaigns,
  getCampaignById,
  updateCampaign,
  deleteCampaign,
  executeCampaign,
  getCampaignRecipients,
  updateRecipientStatus,
  getCampaignStats
};
