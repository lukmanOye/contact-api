const express = require('express');
const router = express.Router();
const { getContacts,
        createContact,
        getContactById,
        updateContact,
        deleteContact } = require('../controller/contactController');

router.route('/')
    .get(getContacts)
    .post(createContact);

router.route('/:id')
    .put(updateContact)
    .get(getContactById)
    .delete(deleteContact);

module.exports = router;