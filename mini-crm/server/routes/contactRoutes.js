const express = require('express');
const router = express.Router();

const { submitContactForm } = require('../controllers/contactController');
const { contactLimiter } = require('../middleware/rateLimiter');
const { validate, contactFormSchema } = require('../utils/validators');

// Public route — rate limited and validated
router.post('/', contactLimiter, validate(contactFormSchema), submitContactForm);

module.exports = router;
