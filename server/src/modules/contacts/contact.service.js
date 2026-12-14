
const contactRepository = require('./contact.repository');

const createContact = async (data) => {
  const { name, phone, email, whatsappOptIn, consentSource } = data;

  if (!name || !phone) {
    const error = new Error('Name and phone are required');
    error.statusCode = 400;
    throw error;
  }

  if (!/^\+[1-9]\d{7,14}$/.test(phone)) {
    const error = new Error(
      'Phone must be in international E.164 format'
    );
    error.statusCode = 400;
    throw error;
  }

  if (whatsappOptIn === true && !consentSource) {
    const error = new Error(
      'Consent source is required when opting in'
    );
    error.statusCode = 400;
    throw error;
  }

  const existingContact = await contactRepository.findByPhone(phone);

  if (existingContact) {
    const error = new Error('Contact already exists');
    error.statusCode = 409;
    throw error;
  }

  return contactRepository.create({
    name,
    phone,
    email,
    whatsappOptIn: whatsappOptIn === true,
    consentAt: whatsappOptIn === true ? new Date() : null,
    consentSource: whatsappOptIn === true ? consentSource : null,
  });
};

const getContacts = async (query) => {
  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(query.limit) || 10));

  const filter = {};

  if (query.status) {
    filter.status = query.status;
  }

  if (query.whatsappOptIn !== undefined) {
    if (!['true', 'false'].includes(query.whatsappOptIn)) {
      const error = new Error('Invalid whatsappOptIn value');
      error.statusCode = 400;
      throw error;
    }

    filter.whatsappOptIn = query.whatsappOptIn === 'true';
  }

  if (query.search) {
    const search = query.search.trim();

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { phone: { $regex: search } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }
  }

  const [contacts, total] = await Promise.all([
    contactRepository.findAll(filter, {
      skip: (page - 1) * limit,
      limit,
    }),
    contactRepository.count(filter),
  ]);

  return {
    contacts,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
};

const getContactById = async (id) => {
  const contact = await contactRepository.findById(id);

  if (!contact) {
    const error = new Error('Contact not found');
    error.statusCode = 404;
    throw error;
  }

  return contact;
};

const updateContact = async (id, data) => {
  const allowedFields = [
    'name',
    'phone',
    'email',
    'status',
    'whatsappOptIn',
  ];

  const updateData = {};

  for (const field of allowedFields) {
    if (data[field] !== undefined) {
      updateData[field] = data[field];
    }
  }

  if (updateData.phone && !/^\+[1-9]\d{7,14}$/.test(updateData.phone)) {
    const error = new Error('Invalid international phone number');
    error.statusCode = 400;
    throw error;
  }

  if (updateData.whatsappOptIn === true) {
    if (!data.consentSource) {
      const error = new Error('Consent source is required');
      error.statusCode = 400;
      throw error;
    }

    updateData.consentAt = new Date();
    updateData.consentSource = data.consentSource;
    updateData.optOutAt = null;
  }

  if (updateData.whatsappOptIn === false) {
    updateData.optOutAt = new Date();
  }

  const contact = await contactRepository.updateById(id, updateData);

  if (!contact) {
    const error = new Error('Contact not found');
    error.statusCode = 404;
    throw error;
  }

  return contact;
};

const deleteContact = async (id) => {
  const contact = await contactRepository.deleteById(id);

  if (!contact) {
    const error = new Error('Contact not found');
    error.statusCode = 404;
    throw error;
  }

  return contact;
};

module.exports = {
  createContact,
  getContacts,
  getContactById,
  updateContact,
  deleteContact,
};
