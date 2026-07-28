const express   = require('express');
const jwt       = require('jsonwebtoken');
const User      = require('../models/User');
const { protect } = require('../middleware/auth');
const router    = express.Router();

function signToken(id) {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES || '7d' });
}

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ success:false, message:'All fields required' });
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ success:false, message:'Email already registered' });
    const user  = await User.create({ name, email, password });
    const token = signToken(user._id);
    res.status(201).json({ success:true, token, user });
  } catch (err) {
    res.status(500).json({ success:false, message:err.message });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ success:false, message:'Invalid email or password' });
    }
    user.lastLogin = new Date();
    await user.save({ validateBeforeSave:false });
    const token = signToken(user._id);
    res.json({ success:true, token, user });
  } catch (err) {
    res.status(500).json({ success:false, message:err.message });
  }
});

// GET /api/auth/me
router.get('/me', protect, (req, res) => {
  res.json({ success:true, user:req.user });
});

// PATCH /api/auth/onboarding
router.patch('/onboarding', protect, async (req, res) => {
  try {
    const { age, gender, weight, height, goal, calorieGoal, activityLevel } = req.body;
    const user = await User.findByIdAndUpdate(req.user._id, { age, gender, weight, height, goal, calorieGoal, activityLevel, onboardingDone:true }, { new:true, runValidators:true });
    res.json({ success:true, user });
  } catch (err) {
    res.status(400).json({ success:false, message:err.message });
  }
});

module.exports = router;
