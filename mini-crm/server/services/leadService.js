const Lead = require('../models/Lead');

/**
 * Build a dynamic Mongoose query from request query params
 * Supports: status, source, search (text), date range, sorting, pagination
 */
const buildLeadQuery = (queryParams) => {
  const { status, source, search, startDate, endDate, sortBy, order, page, limit } = queryParams;

  const filter = {};

  if (status) filter.status = status;
  if (source) filter.source = source;

  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
      { company: { $regex: search, $options: 'i' } },
    ];
  }

  if (startDate || endDate) {
    filter.createdAt = {};
    if (startDate) filter.createdAt.$gte = new Date(startDate);
    if (endDate) filter.createdAt.$lte = new Date(endDate);
  }

  const sortField = sortBy || 'createdAt';
  const sortOrder = order === 'asc' ? 1 : -1;
  const sort = { [sortField]: sortOrder };

  const pageNum = Math.max(parseInt(page) || 1, 1);
  const limitNum = Math.min(parseInt(limit) || 20, 100); // cap at 100
  const skip = (pageNum - 1) * limitNum;

  return { filter, sort, skip, limit: limitNum, page: pageNum };
};

/**
 * Get dashboard statistics
 */
const getDashboardStats = async () => {
  const [statusCounts, sourceCounts, recentLeads, total] = await Promise.all([
    Lead.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]),
    Lead.aggregate([
      { $group: { _id: '$source', count: { $sum: 1 } } },
    ]),
    Lead.find().sort({ createdAt: -1 }).limit(5).select('name email status source createdAt'),
    Lead.countDocuments(),
  ]);

  const statusMap = { new: 0, contacted: 0, converted: 0, lost: 0 };
  statusCounts.forEach(({ _id, count }) => {
    if (_id in statusMap) statusMap[_id] = count;
  });

  const sourceMap = {};
  sourceCounts.forEach(({ _id, count }) => {
    sourceMap[_id] = count;
  });

  return { total, byStatus: statusMap, bySource: sourceMap, recentLeads };
};

module.exports = { buildLeadQuery, getDashboardStats };
