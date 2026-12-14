
const mongoose = require('mongoose');

const campaignRecipientSchema = new mongoose.Schema(
  {
    campaignId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Campaign',
      required: true
    },

    contactId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Contact',
      required: true
    },

    phone: {
      type: String,
      required: true
    },

    message: {
      type: String,
      required: true
    },

    status: {
      type: String,
      enum: ['pending', 'sent', 'failed', 'delivered', 'read'],
      default: 'pending'
    },

    sentAt: {
      type: Date,
      default: null
    },

    error: {
      type: String,
      default: null
    },

    whatsappMessageId: {
      type: String,
      default: null
    }
  },
  {
    timestamps: true
  }
);

campaignRecipientSchema.index(
  { campaignId: 1, contactId: 1 },
  { unique: true }
);

module.exports = mongoose.model(
  'CampaignRecipient',
  campaignRecipientSchema
);
