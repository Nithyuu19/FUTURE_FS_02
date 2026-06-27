/**
 * Standardised API response helpers
 * Usage:
 *   sendSuccess(res, 200, 'Leads fetched', { leads })
 *   sendError(res, 404, 'Lead not found')
 */

const sendSuccess = (res, statusCode = 200, message = 'Success', data = {}) => {
  return res.status(statusCode).json({
    success: true,
    message,
    ...data,
  });
};

const sendError = (res, statusCode = 500, message = 'Server Error') => {
  return res.status(statusCode).json({
    success: false,
    message,
  });
};

module.exports = { sendSuccess, sendError };
