const express   = require('express');
const User      = require('../models/User');
const Prediction= require('../models/Prediction');
const { protect, adminOnly, superAdminOnly } = require('../middleware/auth');
const router    = express.Router();

// GET /api/admin/users  (admin + superadmin)
router.get('/users', protect, adminOnly, async (req, res) => {
  try {
    const { role, status, search } = req.query;
    const query = {};
    if (role)   query.role   = role;
    if (status) query.status = status;
    if (search) query.$or = [{ name:{$regex:search,$options:'i'} },{ email:{$regex:search,$options:'i'} }];
    const users = await User.find(query).sort({ createdAt:-1 });
    res.json({ success:true, users });
  } catch (err) {
    res.status(500).json({ success:false, message:err.message });
  }
});

// PATCH /api/admin/users/:id/role  (superadmin only)
router.patch('/users/:id/role', protect, superAdminOnly, async (req, res) => {
  try {
    const { role } = req.body;
    if (!['user','admin','superadmin'].includes(role)) return res.status(400).json({ success:false, message:'Invalid role' });
    if (req.params.id === req.user._id.toString()) return res.status(400).json({ success:false, message:"Can't change own role" });
    const user = await User.findByIdAndUpdate(req.params.id, { role }, { new:true });
    res.json({ success:true, user });
  } catch (err) {
    res.status(500).json({ success:false, message:err.message });
  }
});

// DELETE /api/admin/users/:id  (superadmin only)
router.delete('/users/:id', protect, superAdminOnly, async (req, res) => {
  try {
    if (req.params.id === req.user._id.toString()) return res.status(400).json({ success:false, message:"Can't delete yourself" });
    await User.findByIdAndDelete(req.params.id);
    res.json({ success:true, message:'User deleted' });
  } catch (err) {
    res.status(500).json({ success:false, message:err.message });
  }
});

// GET /api/admin/analytics  (superadmin only)
router.get('/analytics', protect, superAdminOnly, async (req, res) => {
  try {
    const [totalUsers, premiumUsers, totalPredictions] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ plan:{ $ne:'free' } }),
      Prediction.countDocuments(),
    ]);
    const roleBreakdown = await User.aggregate([{ $group:{ _id:'$role', count:{ $sum:1 } } }]);
    const planBreakdown = await User.aggregate([{ $group:{ _id:'$plan', count:{ $sum:1 } } }]);
    res.json({ success:true, analytics:{ totalUsers, premiumUsers, totalPredictions, roleBreakdown, planBreakdown } });
  } catch (err) {
    res.status(500).json({ success:false, message:err.message });
  }
});

module.exports = router;
