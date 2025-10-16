const asyncHandler = require('express-async-handler');
const Contact = require('../model/contact');

const getContacts = asyncHandler(async (req, res) => {
  const contacts = await Contact.find();
  res.status(200).json(contacts);
});

const createContact = asyncHandler(async (req, res) => {
  console.log('Request body:', req.body);
  if (!req.body) {
    res.status(400);
    throw new Error('Request body is missing or invalid');
  }
  const { name, email, phone } = req.body;
  if (!name || !email || !phone) {
    res.status(400);
    throw new Error('All fields (name, email, phone) are mandatory');
  }
  const contact = await Contact.create({ name, email, phone });
  res.status(201).json({ message: 'Contact created', data: contact });
});

const getContactById = asyncHandler(async (req, res) => {
  const contact = await Contact.findById(req.params.id);
  if (!contact) {
    res.status(404);
    throw new Error('Contact not found');
  }
  res.status(200).json(contact);
});

const updateContact = asyncHandler(async (req, res) => {
  const contact = await Contact.findById(req.params.id);
  if (!contact) {
    res.status(404);
    throw new Error('Contact not found');
  }
  const { name, email, phone } = req.body;
  if (!name || !email || !phone) {
    res.status(400);
    throw new Error('All fields (name, email, phone) are mandatory');
  }
  const updatedContact = await Contact.findByIdAndUpdate(
    req.params.id,
    { name, email, phone },
    { new: true, runValidators: true }
  );
  res.status(200).json({ message: `Contact updated for ID ${req.params.id}`, data: updatedContact });
});

const deleteContact = asyncHandler(async (req, res) => {
  const contact = await Contact.findById(req.params.id);
  if (!contact) {
    res.status(404);
    throw new Error('Contact not found');
  }
  await contact.deleteOne();
  res.status(200).json({ message: `Contact deleted for ID ${req.params.id}` });
});

module.exports = { getContacts, createContact, getContactById, updateContact, deleteContact };