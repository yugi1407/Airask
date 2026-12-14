
const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    phone: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      match: /^\+[1-9]\d{7,14}$/,
    },

    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: null,
    },

    whatsappOptIn: {
      type: Boolean,
      default: false,
    },

    consentAt: {
      type: Date,
      default: null,
    },

    consentSource: {
      type: String,
      default: null,
      trim: true,
    },

    optOutAt: {
      type: Date,
      default: null,
    },

    status: {
      type: String,
      enum: ['active', 'inactive'],
      default: 'active',
    },
  },
  {
    timestamps: true,
  }
);

contactSchema.index({ status: 1 });
contactSchema.index({ whatsappOptIn: 1 });

module.exports = mongoose.model('Contact', contactSchema);
