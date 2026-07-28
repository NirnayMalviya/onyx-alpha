const express    = require('express');
const Prediction = require('../models/Prediction');
const { protect } = require('../middleware/auth');
const router     = express.Router();

function calcBMR({ age, weight, height, gender }) {
  return gender === 'Male'
    ? 10*weight + 6.25*height - 5*age + 5
    : 10*weight + 6.25*height - 5*age - 161;
}
const ACT_MULT = { Sedentary:1.2, Light:1.375, Moderate:1.55, Active:1.725, 'Very Active':1.9 };
const MET_MAP  = { Running:9.8, Cycling:7.5, HIIT:10.5, Swimming:9.0, Walking:3.8, Yoga:2.5, 'Weight Training':5.0 };

// GET /api/predictions/stats -> today's totals + last 7 days aggregated for dashboard
// NOTE: placed above the '/:id'-style and root routes intentionally to avoid
// the same route-ordering conflict we hit before (Express matching '/stats'
// as a dynamic param on a route declared earlier).
router.get('/stats', protect, async (req, res) => {
  try {
    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const sevenDaysAgo = new Date(startOfToday);
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6); // last 7 days including today

    const preds = await Prediction.find({
      user: req.user._id,
      createdAt: { $gte: sevenDaysAgo }
    });

    const dayLabels = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    const buckets = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(startOfToday);
      d.setDate(d.getDate() - i);
      buckets.push({ key: d.getTime(), day: dayLabels[d.getDay()], calories: 0, minutes: 0 });
    }

    preds.forEach(p => {
      const pd = p.createdAt;
      const key = new Date(pd.getFullYear(), pd.getMonth(), pd.getDate()).getTime();
      const bucket = buckets.find(b => b.key === key);
      if (bucket) {
        bucket.calories += p.calories || 0;
        bucket.minutes  += p.duration || 0;
      }
    });

    const weekly = buckets.map(({ day, calories, minutes }) => ({ day, calories, minutes }));
    const today  = weekly[weekly.length - 1];

    res.json({
      success: true,
      today: { calories: today.calories, activeMinutes: today.minutes },
      weekly,
    });
  } catch (err) {
    res.status(500).json({ success:false, message:err.message });
  }
});

// POST /api/predictions
// Accepts optional pre-computed values (calories, bmi, tdee, maintenanceCal,
// deficitCal, surplusCal) so the frontend's ML/XGBoost result can be stored
// as-is instead of being silently overwritten by this route's own MET-based
// formula. If a value isn't provided, it falls back to computing it here —
// so this route still works fine if called without those fields.
router.post('/', protect, async (req, res) => {
  try {
    const {
      age, weight, height, duration, heartRate, bodyTemp, activity, gender, activityLevel, fitnessGoal,
      calories: providedCalories, bmi: providedBmi, tdee: providedTdee,
      maintenanceCal: providedMaintenance, deficitCal: providedDeficit, surplusCal: providedSurplus,
    } = req.body;

    const bmr  = calcBMR({ age, weight, height, gender });
    const tdee = (providedTdee !== undefined && providedTdee !== null)
      ? Math.round(providedTdee)
      : Math.round(bmr * (ACT_MULT[activityLevel]||1.55));

    let calories;
    if (providedCalories !== undefined && providedCalories !== null) {
      calories = Math.round(providedCalories);
    } else {
      const met       = MET_MAP[activity] || 7.0;
      const hrBase    = gender==='Male' ? 70 : 72;
      const hrFactor  = 1 + Math.max(0,(heartRate-hrBase-30))*0.003;
      const tmpFactor = 1 + (bodyTemp-37)*0.12;
      const ageFactor = 1 - Math.max(0,(age-25))*0.003;
      calories = Math.round(met*weight*(duration/60)*hrFactor*tmpFactor*ageFactor);
    }

    const bmi = (providedBmi !== undefined && providedBmi !== null)
      ? parseFloat(providedBmi)
      : parseFloat((weight/Math.pow(height/100,2)).toFixed(1));

    const maintenanceCal = providedMaintenance ?? tdee;
    const deficitCal     = providedDeficit     ?? (tdee - 500);
    const surplusCal     = providedSurplus     ?? (tdee + 300);

    const pred = await Prediction.create({
      user:req.user._id, activity, duration, age, gender, weight, height,
      heartRate, bodyTemp, calories, bmi, tdee,
      maintenanceCal, deficitCal, surplusCal,
      fitnessGoal, activityLevel,
    });
    res.status(201).json({ success:true, prediction:pred, calories, bmi, tdee, maintenance:maintenanceCal, deficit:deficitCal, surplus:surplusCal });
  } catch (err) {
    res.status(400).json({ success:false, message:err.message });
  }
});

// GET /api/predictions
router.get('/', protect, async (req, res) => {
  try {
    const preds = await Prediction.find({ user:req.user._id }).sort({ createdAt:-1 }).limit(50);
    res.json({ success:true, predictions:preds });
  } catch (err) {
    res.status(500).json({ success:false, message:err.message });
  }
});

module.exports = router;
