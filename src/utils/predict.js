const MET = {
  'Running':9.8,'Cycling':7.5,'HIIT':10.5,'Swimming':9.0,
  'Walking':3.8,'Yoga':2.5,'Weight Training':5.0,
  'Jump Rope':11.8,'Rowing':8.5,'Dancing':5.5,
};

const ACTIVITY_COLORS = {
  'Running':'#f97316','Cycling':'#7B8CFF','HIIT':'#ef4444',
  'Swimming':'#5CE1E6','Walking':'#34D399','Yoga':'#a78bfa',
  'Weight Training':'#f5c842','Jump Rope':'#ec4899',
  'Rowing':'#14b8a6','Dancing':'#c084fc',
};

export const ACTIVITIES = Object.keys(MET);
export const GOALS_LIST = ['Maintain Weight','Lose Weight (Deficit)','Gain Weight (Surplus)'];

// ── Mifflin-St Jeor BMR ───────────────────────────────────────────────────────
export function calcBMR({ age, weight, height, gender }) {
  if (gender === 'Male') {
    return 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    return 10 * weight + 6.25 * height - 5 * age - 161;
  }
}

// ── TDEE (Total Daily Energy Expenditure) ─────────────────────────────────────
const ACTIVITY_MULTIPLIERS = {
  'Sedentary':     1.2,   // little or no exercise
  'Light':         1.375, // 1-3 days/week
  'Moderate':      1.55,  // 3-5 days/week
  'Active':        1.725, // 6-7 days/week
  'Very Active':   1.9,   // twice/day, intense
};

export function calcTDEE(bmr, activityLevel = 'Moderate') {
  return Math.round(bmr * (ACTIVITY_MULTIPLIERS[activityLevel] || 1.55));
}

// ── Calorie goals ─────────────────────────────────────────────────────────────
export function calcGoalCalories(tdee, goal) {
  const deficit  = Math.round(tdee - 500); // lose ~0.5kg/week
  const surplus  = Math.round(tdee + 300); // lean bulk
  return { maintenance: tdee, deficit, surplus };
}

// ── Main prediction engine ────────────────────────────────────────────────────
export function predictCalories({ age, weight, height, duration, heartRate, bodyTemp, activity, gender }) {
  const met       = MET[activity] || 7.0;
  const hourFrac  = duration / 60;
  let calories    = met * weight * hourFrac;

  const hrBase    = gender === 'Male' ? 70 : 72;
  const hrFactor  = 1 + Math.max(0, (heartRate - hrBase - 30)) * 0.003;
  const tmpFactor = 1 + (bodyTemp - 37.0) * 0.12;
  const ageFactor = 1 - Math.max(0, (age - 25)) * 0.003;
  calories *= hrFactor * tmpFactor * ageFactor;

  const bmi    = weight / Math.pow(height / 100, 2);
  const maxHR  = 220 - age;
  const hrPct  = (heartRate / maxHR) * 100;

  let intensity = 'Low';
  if      (hrPct > 85) intensity = 'Max';
  else if (hrPct > 70) intensity = 'High';
  else if (hrPct > 55) intensity = 'Moderate';

  let zone = 'Fat Burn';
  if      (hrPct > 85) zone = 'VO2 Max';
  else if (hrPct > 70) zone = 'Cardio';
  else if (hrPct < 55) zone = 'Warm-up';

  return {
    calories:    Math.round(calories),
    bmi:         parseFloat(bmi.toFixed(1)),
    bmiCategory: bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Normal' : bmi < 30 ? 'Overweight' : 'Obese',
    intensity, zone,
    hrPercent: Math.round(hrPct),
    color: ACTIVITY_COLORS[activity] || '#7B8CFF',
  };
}

export function getActivityColor(activity) { return ACTIVITY_COLORS[activity] || '#7B8CFF'; }

const BURN_EXERCISES = [
  {name:'10 min Jogging',     cal:85,  emoji:'🏃'},
  {name:'5 min Burpees',      cal:60,  emoji:'⚡'},
  {name:'15 min Cycling',     cal:110, emoji:'🚴'},
  {name:'3 sets Jump Rope',   cal:55,  emoji:'🪢'},
  {name:'20 min Brisk Walk',  cal:70,  emoji:'🚶'},
  {name:'10 min Rowing',      cal:90,  emoji:'🚣'},
  {name:'5 min Plank Circuit',cal:40,  emoji:'💪'},
];

export function getBurnSuggestions(remaining) {
  const out = []; let left = remaining;
  for (const ex of BURN_EXERCISES) { if (left <= 0) break; out.push({...ex}); left -= ex.cal; }
  return out;
}

const POST_MEALS = [
  {name:'Masala Oats',         emoji:'🥣',cal:250,protein:10},
  {name:'Grilled Chicken+Rice',emoji:'🍗',cal:490,protein:45},
  {name:'Paneer Tikka',        emoji:'🧀',cal:300,protein:20},
  {name:'Egg Bhurji',          emoji:'🍳',cal:200,protein:14},
  {name:'Greek Yogurt',        emoji:'🥛',cal:100,protein:17},
  {name:'Protein Shake',       emoji:'🥤',cal:180,protein:25},
  {name:'Banana+PB Toast',     emoji:'🍌',cal:290,protein:9 },
  {name:'Tuna Salad',          emoji:'🥗',cal:220,protein:30},
];

export function getPostWorkoutMeals() { return POST_MEALS; }

export const ACTIVITY_LEVELS = Object.keys(ACTIVITY_MULTIPLIERS);
