const Joi = require('joi');

// ─── Auth Validation ───────────────────────────────────────────────────────────
const registerSchema = Joi.object({
  name: Joi.string().trim().max(80).required(),
  email: Joi.string().email().lowercase().required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid('admin', 'viewer').default('viewer'),
});

const loginSchema = Joi.object({
  email: Joi.string().email().lowercase().required(),
  password: Joi.string().required(),
});

// ─── Lead Validation ───────────────────────────────────────────────────────────
const createLeadSchema = Joi.object({
  name: Joi.string().trim().max(100).required(),
  email: Joi.string().email().lowercase().required(),
  phone: Joi.string().allow('', null).default(null),
  source: Joi.string().valid('website', 'referral', 'social', 'manual', 'other').default('manual'),
  status: Joi.string().valid('new', 'contacted', 'converted', 'lost').default('new'),
  assignedTo: Joi.string().hex().length(24).allow(null).default(null),
  followUpDate: Joi.date().iso().allow(null).default(null),
  message: Joi.string().max(2000).allow('', null).default(null),
  company: Joi.string().max(100).allow('', null).default(null),
});

const updateLeadSchema = Joi.object({
  name: Joi.string().trim().max(100),
  email: Joi.string().email().lowercase(),
  phone: Joi.string().allow('', null),
  source: Joi.string().valid('website', 'referral', 'social', 'manual', 'other'),
  status: Joi.string().valid('new', 'contacted', 'converted', 'lost'),
  assignedTo: Joi.string().hex().length(24).allow(null),
  followUpDate: Joi.date().iso().allow(null),
  message: Joi.string().max(2000).allow('', null),
  company: Joi.string().max(100).allow('', null),
}).min(1); // At least one field required for update

const updateStatusSchema = Joi.object({
  status: Joi.string().valid('new', 'contacted', 'converted', 'lost').required(),
});

const addNoteSchema = Joi.object({
  content: Joi.string().trim().max(1000).required(),
});

// ─── Contact Form Validation ───────────────────────────────────────────────────
const contactFormSchema = Joi.object({
  name: Joi.string().trim().max(100).required(),
  email: Joi.string().email().lowercase().required(),
  phone: Joi.string().allow('', null).default(null),
  message: Joi.string().max(2000).allow('', null).default(null),
  company: Joi.string().max(100).allow('', null).default(null),
  source: Joi.string().valid('website', 'referral', 'social', 'other').default('website'),
});

// ─── Validation Middleware Factory ────────────────────────────────────────────
const validate = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, {
    abortEarly: false,
    stripUnknown: true,
  });

  if (error) {
    const message = error.details.map((d) => d.message).join('; ');
    return res.status(400).json({ success: false, message });
  }

  req.body = value;
  next();
};

module.exports = {
  validate,
  registerSchema,
  loginSchema,
  createLeadSchema,
  updateLeadSchema,
  updateStatusSchema,
  addNoteSchema,
  contactFormSchema,
};
