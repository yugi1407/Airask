
const CampaignRecipient = require('./campaignRecipient.model');
const mongoose = require('mongoose');

const createMany = (data) =>
  CampaignRecipient.insertMany(data, { ordered: false });

const findByCampaignId = (campaignId) =>
  CampaignRecipient.find({ campaignId })
    .populate('contactId')
    .sort({ createdAt: 1 });

const findById = (id) =>
  CampaignRecipient.findById(id).populate('contactId');

const updateStatus = (id, data) =>
  CampaignRecipient.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true
  });

const countByStatus = async (campaignId) => {
  return CampaignRecipient.aggregate([
    {
      $match: {
        campaignId: new mongoose.Types.ObjectId(campaignId)
      }
    },
    {
      $group: {
        _id: '$status',
        count: { $sum: 1 }
      }
    }
  ]);
};

module.exports = {
  createMany,
  findByCampaignId,
  findById,
  updateStatus,
  countByStatus
};
