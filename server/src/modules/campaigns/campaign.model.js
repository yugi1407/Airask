
    const mongoose = require('mongoose');

    const campaignSchema = new mongoose.Schema(
    {
        name: {
        type: String,
        required: true,
        trim: true
        },

        message: {
        type: String,
        required: true
        },

        contacts: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Contact'
        }],

        status: {
        type: String,
        enum: ['draft', 'scheduled', 'running', 'completed', 'failed'],
        default: 'draft'
        },

        scheduledAt: {
        type: Date,
        default: null
        },

        totalContacts: {
        type: Number,
        default: 0
        },

        // Campaign execution tracking
        sentCount: {
        type: Number,
        default: 0
        },

        failedCount: {
        type: Number,
        default: 0
        },

        pendingCount: {
        type: Number,
        default: 0
        },

        startedAt: {
        type: Date,
        default: null
        },

        completedAt: {
        type: Date,
        default: null
        }
    },
    { timestamps: true }
    );

    module.exports = mongoose.model('Campaign', campaignSchema);
