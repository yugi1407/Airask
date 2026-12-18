
const mongoose = require('mongoose');

const templateSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      lowercase: true
    },

    category: {
      type: String,
      enum: ['MARKETING', 'UTILITY', 'AUTHENTICATION'],
      required: true
    },

    language: {
      type: String,
      required: true,
      default: 'en'
    },

    header: {
      type: String,
      default: null
    },

    body: {
      type: String,
      required: true
    },

    footer: {
      type: String,
      default: null
    },

    buttons: {
      type: Array,
      default: []
    },

    metaTemplateId: {
      type: String,
      default: null
    },

    status: {
      type: String,
      enum: ['DRAFT', 'PENDING', 'APPROVED', 'REJECTED', 'PAUSED', 'DISABLED'],
      default: 'DRAFT'
    },

    rejectionReason: {
      type: String,
      default: null
    }
  },
  { timestamps: true }
);

templateSchema.index({ name: 1 }, { unique: true });

module.exports = mongoose.model('Template', templateSchema);
