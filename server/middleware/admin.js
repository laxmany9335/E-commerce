const admin = (req, res, next) => {
  if (req.user && req.user.role === 'user') {
    next();
  } else {
    res.status(403).json({
      success: false,
      error: { message: 'Access denied. Admin privileges required.' }
    });
  }
};

module.exports = admin;