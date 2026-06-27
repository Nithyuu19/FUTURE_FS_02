/**
 * Role middleware — restricts routes to specific roles
 * Must be used AFTER protect middleware
 *
 * Usage:
 *   router.delete('/:id', protect, requireRole('admin'), deleteLead)
 */

const requireRole = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Access denied — requires role: ${roles.join(' or ')}`,
      });
    }
    next();
  };
};

module.exports = { requireRole };
