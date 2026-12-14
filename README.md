# AIRASK – WhatsApp Messaging Automation

AIRASK is a Node.js and Express backend for managing WhatsApp messaging campaigns, contacts, recipients, and message delivery tracking.

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- WhatsApp Cloud API (Meta)

## Features

- Contact management
- Campaign creation and management
- Campaign recipient tracking
- WhatsApp message integration
- Message delivery status tracking
- Campaign statistics
- Webhook integration (in development)

## Project Structure

```text
server/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── server.js
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Installation

Clone the repository:

```bash
git clone https://github.com/yugi1407/Airask.git
cd Airask
```

Install dependencies:

```bash
npm install
```

## Environment Variables

Create a `.env` file in the project root.

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/brandopedia
CORS_ORIGINS=http://localhost:3000,http://localhost:8081
```

Additional WhatsApp API credentials will be configured during integration.

## Run Locally

```bash
npm start
```

The backend runs at:

```text
http://localhost:5000
```

## WhatsApp Integration

The project is being integrated with Meta WhatsApp Cloud API to support:

- Automated campaign messages
- WhatsApp message sending
- Incoming message webhooks
- Delivery and read receipts
- Campaign-level message statistics

## Deployment

The backend is planned for deployment using Render with a hosted MongoDB database.

## Author

AIRASK Development Team
