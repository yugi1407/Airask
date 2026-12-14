
const Campaign = require('./campaign.model');

const create = (data) => Campaign.create(data);

const findAll = () =>
  Campaign.find()
    .populate('contacts')
    .sort({ createdAt: -1 });

const findById = (id) =>
  Campaign.findById(id).populate('contacts');

const update = (id, data) =>
  Campaign.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true
  });

const remove = (id) => Campaign.findByIdAndDelete(id);

module.exports = {
  create,
  findAll,
  findById,
  update,
  remove
};
