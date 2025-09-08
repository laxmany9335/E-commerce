const express = require('express');
const router = express.Router();
const {
  sendOTP,
  register,
  login,
  logout,
  getProfile,
  updateProfile,
  loginValidation,
  sendOTPValidation
} = require('../controllers/authController');

// Middleware to authenticate JWT tokens
const authenticateToken = require('../middleware/auth'); // You'll need to create this

// Public routes
router.post('/sendotp', sendOTPValidation, sendOTP);
router.post('/signup', register);
router.post('/login', loginValidation, login);

// Protected routes
router.post('/logout', authenticateToken, logout);
router.get('/profile', authenticateToken, getProfile);
router.put('/profile', authenticateToken, updateProfile);

module.exports = router;