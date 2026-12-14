
const express = require('express');
const cors = require('cors');
const { rateLimit } = require('express-rate-limit');

// Module routes
const contactRoutes = require('./modules/contacts/contact.routes');
const messageRoutes = require('./modules/messages/message.routes');
const campaignRoutes = require('./modules/campaigns/campaign.routes');
const templateRoutes = require('./modules/templates/template.routes');
const webhookRoutes = require('./modules/webhooks/webhook.routes');

const app = express();

const allowedOrigins = (process.env.CORS_ORIGINS || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.disable('x-powered-by');

// CORS configuration
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error('Origin not allowed by CORS'));
    },
  })
);

// JSON middleware
app.use(express.json({ limit: '100kb' }));

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// General API rate limiter
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    message: 'Too many requests. Please try again later.',
  },
});

// Campaign rate limiter
const campaignLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    message: 'Too many campaign requests. Please try again later.',
  },
});

// API routes
app.use('/api/contacts', apiLimiter, contactRoutes);
app.use('/api/messages', apiLimiter, messageRoutes);
app.use('/api/campaigns', campaignLimiter, campaignRoutes);
app.use('/api/templates', apiLimiter, templateRoutes);

// Webhook routes
app.use('/api/webhooks', webhookRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    message: 'Route not found',
  });
});

// Global error handler
app.use((err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  if (err.type === 'entity.too.large') {
    return res.status(413).json({
      message: 'Request body too large',
    });
  }

  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      message: 'Invalid JSON body',
    });
  }

  if (err.code === 11000) {
    return res.status(409).json({
      message: 'A duplicate record already exists',
    });
  }

  if (err.statusCode >= 400 && err.statusCode < 500) {
    return res.status(err.statusCode).json({
      message: err.message,
    });
  }

  console.error('Unhandled API error:', {
    message: err.message,
    method: req.method,
    path: req.path,
  });

  return res.status(500).json({
    message: 'Internal server error',
  });
});

module.exports = app;
