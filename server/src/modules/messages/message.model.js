
const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema(
  {
    contactId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Contact',
      required: true
    },

    message: {
      type: String,
      required: true,
      trim: true
    },

    type: {
      type: String,
      enum: ['text', 'image', 'document'],
      default: 'text'
    },

    direction: {
      type: String,
      enum: ['inbound', 'outbound'],
      required: true
    },

    status: {
      type: String,
      enum: ['pending', 'sent', 'delivered', 'read', 'failed'],
      default: 'pending'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Message', messageSchema);
