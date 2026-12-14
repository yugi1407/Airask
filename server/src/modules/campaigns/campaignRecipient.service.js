
const campaignRecipientRepository = require('./campaignRecipient.repository');

const getRecipientsByCampaignId = async (campaignId) => {
  return campaignRecipientRepository.findByCampaignId(campaignId);
};

const getRecipientById = async (id) => {
  const recipient = await campaignRecipientRepository.findById(id);

  if (!recipient) {
    throw new Error('Campaign recipient not found');
  }

  return recipient;
};

const updateRecipientStatus = async (id, data) => {
  const recipient = await campaignRecipientRepository.updateStatus(id, data);

  if (!recipient) {
    throw new Error('Campaign recipient not found');
  }

  return recipient;
};

module.exports = {
  getRecipientsByCampaignId,
  getRecipientById,
  updateRecipientStatus
};
