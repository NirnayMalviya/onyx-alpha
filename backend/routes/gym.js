const express       = require('express');
const GymMembership = require('../models/GymMembership');
const User          = require('../models/User');
const { protect }   = require('../middleware/auth');
const router        = express.Router();

const GYM_PRICES = { strength:1000, cardio:1800, elite:3000 };

// POST /api/gym/join
router.post('/join', protect, async (req, res) => {
  try {
    const { planId, paymentId } = req.body;
    if (!GYM_PRICES[planId]) return res.status(400).json({ success:false, message:'Invalid plan' });

    const expiryDate = new Date();
    expiryDate.setMonth(expiryDate.getMonth() + 1);

    const membership = await GymMembership.findOneAndUpdate(
      { user:req.user._id },
      { plan:planId, startDate:new Date(), expiryDate, paymentId, amount:GYM_PRICES[planId], status:'active' },
      { upsert:true, new:true }
    );

    await User.findByIdAndUpdate(req.user._id, { gymPlan:planId, gymExpiry:expiryDate });

    res.json({ success:true, membership });
  } catch (err) {
    res.status(500).json({ success:false, message:err.message });
  }
});

// GET /api/gym/membership
router.get('/membership', protect, async (req, res) => {
  try {
    const membership = await GymMembership.findOne({ user:req.user._id, status:'active' });
    res.json({ success:true, membership });
  } catch (err) {
    res.status(500).json({ success:false, message:err.message });
  }
});

module.exports = router;
