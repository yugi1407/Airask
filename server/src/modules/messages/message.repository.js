
const Message = require('./message.model');

const create = (data) => Message.create(data);

const findAll = () => Message.find()
  .populate('contactId')
  .sort({ createdAt: -1 });

const findById = (id) => Message.findById(id)
  .populate('contactId');

const update = (id, data) =>
  Message.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true
  });


const findByContactId = (contactId) => {
  return Message.find({ contactId })
    .populate('contactId')
    .sort({ createdAt: 1 });
};


const remove = (id) => Message.findByIdAndDelete(id);

module.exports = {
  create,
  findAll,
  findById,
  findByContactId,
  update,
  remove
};
