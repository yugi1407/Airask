
const Contact = require('./contact.model');

const create = (data) => Contact.create(data);

const findAll = (filter, options) =>
  Contact.find(filter)
    .sort({ createdAt: -1 })
    .skip(options.skip)
    .limit(options.limit)
    .lean();

const findById = (id) => Contact.findById(id);

const findByPhone = (phone) => Contact.findOne({ phone });

const updateById = (id, data) =>
  Contact.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });

const deleteById = (id) => Contact.findByIdAndDelete(id);

const count = (filter) => Contact.countDocuments(filter);

module.exports = {
  create,
  findAll,
  findById,
  findByPhone,
  updateById,
  deleteById,
  count,
};
