const jwt  = require('jsonwebtoken');
const User = require('../models/User');

// Verify JWT token
exports.protect = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');
    if (!token) return res.status(401).json({ success:false, message:'No token provided' });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user    = await User.findById(decoded.id);
    if (!user) return res.status(401).json({ success:false, message:'User not found' });
    if (user.status === 'banned') return res.status(403).json({ success:false, message:'Account banned' });

    req.user = user;
    next();
  } catch (err) {
    res.status(401).json({ success:false, message:'Invalid token' });
  }
};

// Role-based access middleware factory
exports.requireRole = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) {
    return res.status(403).json({ success:false, message:`Access denied. Required role: ${roles.join(' or ')}` });
  }
  next();
};

// Shorthand middlewares
exports.adminOnly      = exports.requireRole('admin','superadmin');
exports.superAdminOnly = exports.requireRole('superadmin');

// Check if user has active subscription
exports.requirePremium = (req, res, next) => {
  if (req.user.plan === 'free') {
    return res.status(403).json({ success:false, message:'Premium subscription required', code:'PREMIUM_REQUIRED' });
  }
  next();
};

// Check if user has active gym membership
exports.requireGym = (req, res, next) => {
  if (!req.user.gymPlan || req.user.gymPlan === 'none') {
    return res.status(403).json({ success:false, message:'Gym membership required', code:'GYM_REQUIRED' });
  }
  next();
};
