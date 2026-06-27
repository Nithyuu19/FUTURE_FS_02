const Lead = require('../models/Lead');
const { sendSuccess, sendError } = require('../utils/apiResponse');

// @desc    Receive a lead from a public contact form
// @route   POST /api/v1/contact
// @access  Public (rate-limited)
const submitContactForm = async (req, res, next) => {
  try {
    const { name, email, phone, message, company, source } = req.body;

    // Prevent duplicate leads by email
    const existing = await Lead.findOne({ email });
    if (existing) {
      // Silently succeed — don't reveal whether email is in system
      return sendSuccess(res, 200, 'Thank you! We will be in touch soon.');
    }

    await Lead.create({
      name,
      email,
      phone: phone || null,
      message: message || null,
      company: company || null,
      source: source || 'website',
      status: 'new',
    });

    return sendSuccess(res, 201, 'Thank you! We will be in touch soon.');
  } catch (error) {
    next(error);
  }
};

module.exports = { submitContactForm };
