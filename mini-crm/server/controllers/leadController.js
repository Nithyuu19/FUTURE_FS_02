const Lead = require('../models/Lead');
const { buildLeadQuery } = require('../services/leadService');
const { sendSuccess, sendError } = require('../utils/apiResponse');

// @desc    Get all leads (with filtering, searching, sorting, pagination)
// @route   GET /api/v1/leads
// @access  Private
const getLeads = async (req, res, next) => {
  try {
    const { filter, sort, skip, limit, page } = buildLeadQuery(req.query);

    const [leads, total] = await Promise.all([
      Lead.find(filter)
        .populate('assignedTo', 'name email')
        .populate('notes.createdBy', 'name')
        .sort(sort)
        .skip(skip)
        .limit(limit),
      Lead.countDocuments(filter),
    ]);

    return sendSuccess(res, 200, 'Leads fetched', {
      leads,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single lead by ID
// @route   GET /api/v1/leads/:id
// @access  Private
const getLead = async (req, res, next) => {
  try {
    const lead = await Lead.findById(req.params.id)
      .populate('assignedTo', 'name email')
      .populate('notes.createdBy', 'name');

    if (!lead) return sendError(res, 404, 'Lead not found');

    return sendSuccess(res, 200, 'Lead fetched', { lead });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new lead
// @route   POST /api/v1/leads
// @access  Private
const createLead = async (req, res, next) => {
  try {
    const lead = await Lead.create(req.body);
    return sendSuccess(res, 201, 'Lead created', { lead });
  } catch (error) {
    next(error);
  }
};

// @desc    Update lead (all fields)
// @route   PUT /api/v1/leads/:id
// @access  Private
const updateLead = async (req, res, next) => {
  try {
    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('assignedTo', 'name email');

    if (!lead) return sendError(res, 404, 'Lead not found');

    return sendSuccess(res, 200, 'Lead updated', { lead });
  } catch (error) {
    next(error);
  }
};

// @desc    Update lead status only
// @route   PATCH /api/v1/leads/:id/status
// @access  Private
const updateLeadStatus = async (req, res, next) => {
  try {
    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    );

    if (!lead) return sendError(res, 404, 'Lead not found');

    return sendSuccess(res, 200, `Lead status updated to "${lead.status}"`, { lead });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a lead
// @route   DELETE /api/v1/leads/:id
// @access  Admin only
const deleteLead = async (req, res, next) => {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);
    if (!lead) return sendError(res, 404, 'Lead not found');

    return sendSuccess(res, 200, 'Lead deleted successfully');
  } catch (error) {
    next(error);
  }
};

// @desc    Add a note to a lead
// @route   POST /api/v1/leads/:id/notes
// @access  Private
const addNote = async (req, res, next) => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) return sendError(res, 404, 'Lead not found');

    lead.notes.push({
      content: req.body.content,
      createdBy: req.user._id,
    });

    await lead.save();
    await lead.populate('notes.createdBy', 'name');

    return sendSuccess(res, 201, 'Note added', {
      notes: lead.notes,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a note from a lead
// @route   DELETE /api/v1/leads/:id/notes/:noteId
// @access  Private (note owner or admin)
const deleteNote = async (req, res, next) => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) return sendError(res, 404, 'Lead not found');

    const note = lead.notes.id(req.params.noteId);
    if (!note) return sendError(res, 404, 'Note not found');

    // Only the author or an admin can delete a note
    const isOwner = note.createdBy.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';

    if (!isOwner && !isAdmin) {
      return sendError(res, 403, 'Not authorised to delete this note');
    }

    note.deleteOne();
    await lead.save();

    return sendSuccess(res, 200, 'Note deleted', { notes: lead.notes });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getLeads,
  getLead,
  createLead,
  updateLead,
  updateLeadStatus,
  deleteLead,
  addNote,
  deleteNote,
};
