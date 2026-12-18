
const Template = require('./template.model');

const create = (data) => Template.create(data);

const findAll = () =>
  Template.find().sort({ createdAt: -1 });

const findById = (id) =>
  Template.findById(id);

const findByName = (name) =>
  Template.findOne({ name });

const updateById = (id, data) =>
  Template.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true
  });

const deleteById = (id) =>
  Template.findByIdAndDelete(id);


module.exports = {
  create,
  findAll,
  findById,
  findByName,
  updateById,
  deleteById
};
