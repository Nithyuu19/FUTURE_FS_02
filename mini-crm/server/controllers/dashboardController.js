const { getDashboardStats } = require('../services/leadService');
const { sendSuccess } = require('../utils/apiResponse');

// @desc    Get aggregated dashboard stats
// @route   GET /api/v1/dashboard/stats
// @access  Private
const getStats = async (req, res, next) => {
  try {
    const stats = await getDashboardStats();
    return sendSuccess(res, 200, 'Dashboard stats fetched', { stats });
  } catch (error) {
    next(error);
  }
};

module.exports = { getStats };
