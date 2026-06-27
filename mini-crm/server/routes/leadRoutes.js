const express = require('express');
const router = express.Router();

const {
  getLeads,
  getLead,
  createLead,
  updateLead,
  updateLeadStatus,
  deleteLead,
  addNote,
  deleteNote,
} = require('../controllers/leadController');

const { protect } = require('../middleware/authMiddleware');
const { requireRole } = require('../middleware/roleMiddleware');
const {
  validate,
  createLeadSchema,
  updateLeadSchema,
  updateStatusSchema,
  addNoteSchema,
} = require('../utils/validators');

// All routes require authentication
router.use(protect);

// Lead CRUD
router.route('/')
  .get(getLeads)
  .post(validate(createLeadSchema), createLead);

router.route('/:id')
  .get(getLead)
  .put(validate(updateLeadSchema), updateLead)
  .delete(requireRole('admin'), deleteLead);

// Status update
router.patch('/:id/status', validate(updateStatusSchema), updateLeadStatus);

// Notes
router.post('/:id/notes', validate(addNoteSchema), addNote);
router.delete('/:id/notes/:noteId', deleteNote);

module.exports = router;
