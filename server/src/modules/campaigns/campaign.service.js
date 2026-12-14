
const campaignRepository = require('./campaign.repository');
const campaignRecipientRepository = require('./campaignRecipient.repository');

const createCampaign = async (data) => {
  data.totalContacts = data.contacts?.length || 0;
  return campaignRepository.create(data);
};

const getAllCampaigns = async () => {
  return campaignRepository.findAll();
};

const getCampaignById = async (id) => {
  const campaign = await campaignRepository.findById(id);

  if (!campaign) {
    throw new Error('Campaign not found');
  }

  return campaign;
};

const updateCampaign = async (id, data) => {
  const campaign = await campaignRepository.update(id, data);

  if (!campaign) {
    throw new Error('Campaign not found');
  }

  if (data.contacts) {
    campaign.totalContacts = data.contacts.length;
  }

  return campaign.save();
};

const deleteCampaign = async (id) => {
  const campaign = await campaignRepository.remove(id);

  if (!campaign) {
    throw new Error('Campaign not found');
  }

  return campaign;
};

const getCampaignRecipients = async (campaignId) => {
  const campaign = await campaignRepository.findById(campaignId);

  if (!campaign) {
    throw new Error('Campaign not found');
  }

  return campaignRecipientRepository.findByCampaignId(campaignId);
};

const updateRecipientStatus = async (id, data) => {
  const allowedStatuses = ['sent', 'failed', 'delivered', 'read'];

  if (!allowedStatuses.includes(data.status)) {
    throw new Error('Invalid recipient status');
  }

  const recipient = await campaignRecipientRepository.findById(id);

  if (!recipient) {
    throw new Error('Recipient not found');
  }

  const updateData = {
    status: data.status
  };

  if (data.status === 'sent') {
    updateData.sentAt = new Date();
  }

  if (data.status === 'failed') {
    updateData.error = data.error || 'Message sending failed';
  }

  return campaignRecipientRepository.updateStatus(id, updateData);
};

const getCampaignStats = async (campaignId) => {
  const campaign = await campaignRepository.findById(campaignId);

  if (!campaign) {
    throw new Error('Campaign not found');
  }

  const counts = await campaignRecipientRepository.countByStatus(campaignId);

  const stats = {
    total: 0,
    pending: 0,
    sent: 0,
    delivered: 0,
    read: 0,
    failed: 0
  };

  counts.forEach((item) => {
    stats[item._id] = item.count;
    stats.total += item.count;
  });

  return stats;
};

// Campaign execution
const executeCampaign = async (id) => {
  const campaign = await campaignRepository.findById(id);

  if (!campaign) {
    throw new Error('Campaign not found');
  }

  if (campaign.status !== 'draft') {
    throw new Error(
      `Campaign cannot be executed. Current status: ${campaign.status}`
    );
  }

  const contacts = campaign.contacts || [];

  if (contacts.length === 0) {
    throw new Error('Campaign has no contacts');
  }

  let eligibleCount = 0;
  let failedCount = 0;

  for (const contact of contacts) {
    if (!contact) {
      failedCount++;
      continue;
    }

    const isEligible =
      contact.status === 'active' &&
      contact.whatsappOptIn === true &&
      contact.optOutAt === null &&
      /^\+[1-9]\d{7,14}$/.test(contact.phone || '');

    if (isEligible) {
      eligibleCount++;
    } else {
      failedCount++;
    }
  }

 const recipientRecords = contacts
  .filter((contact) =>
    contact &&
    contact.status === 'active' &&
    contact.whatsappOptIn === true &&
    contact.optOutAt === null &&
    /^\+[1-9]\d{7,14}$/.test(contact.phone || '')
  )
  .map((contact) => ({
    campaignId: campaign._id,
    contactId: contact._id,
    phone: contact.phone,
    message: campaign.message,
    status: 'pending'
  }));

  
if (recipientRecords.length > 0) {
  await campaignRecipientRepository.createMany(recipientRecords);
}

    

campaign.totalContacts = contacts.length;
campaign.sentCount = 0;
campaign.failedCount = failedCount;
campaign.pendingCount = eligibleCount;
campaign.startedAt = new Date();
campaign.completedAt = null;
campaign.status = eligibleCount > 0 ? 'running' : 'failed';

if (eligibleCount === 0) {
  campaign.completedAt = new Date();
}

await campaign.save();

return campaign;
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
