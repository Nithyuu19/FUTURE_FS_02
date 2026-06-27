const User = require('../models/User');
const { generateToken } = require('../services/authService');
const { sendSuccess, sendError } = require('../utils/apiResponse');

// @desc    Register a new user
// @route   POST /api/v1/auth/register
// @access  Public
const register = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return sendError(res, 409, 'An account with this email already exists');
    }

    const user = await User.create({ name, email, password, role });
    const token = generateToken(user._id);

    return sendSuccess(res, 201, 'Account created successfully', {
      token,
      user,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Login user
// @route   POST /api/v1/auth/login
// @access  Public
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Explicitly select password (hidden by default)
    const user = await User.findOne({ email }).select('+password');

    if (!user || !(await user.comparePassword(password))) {
      return sendError(res, 401, 'Invalid email or password');
    }

    const token = generateToken(user._id);

    // Strip password from response
    const userObj = user.toJSON();

    return sendSuccess(res, 200, 'Login successful', { token, user: userObj });
  } catch (error) {
    next(error);
  }
};

// @desc    Get current logged-in user
// @route   GET /api/v1/auth/me
// @access  Private
const getMe = async (req, res, next) => {
  try {
    return sendSuccess(res, 200, 'User fetched', { user: req.user });
  } catch (error) {
    next(error);
  }
};

// @desc    Logout (client should discard token; this is a convenience endpoint)
// @route   POST /api/v1/auth/logout
// @access  Private
const logout = async (req, res) => {
  return sendSuccess(res, 200, 'Logged out successfully');
};

module.exports = { register, login, getMe, logout };
