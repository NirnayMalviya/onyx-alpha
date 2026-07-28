export const DIET_PLANS = {
  lose: {
    label:'Weight Loss Plan', emoji:'🔥', targetCal:1800,
    description:'High-protein, calorie-controlled meals to burn fat while preserving muscle.',
    meals:{
      breakfast:[
        {name:'Masala Oats',    emoji:'🥣',cal:250,protein:10,carbs:45,fat:5 },
        {name:'Boiled Eggs (2)',emoji:'🥚',cal:155,protein:13,carbs:1, fat:11},
        {name:'Green Tea',      emoji:'🍵',cal:5,  protein:0, carbs:1, fat:0 },
      ],
      lunch:[
        {name:'Grilled Chicken Salad',emoji:'🥗',cal:320,protein:38,carbs:12,fat:10},
        {name:'Brown Rice (½ cup)',   emoji:'🍚',cal:110,protein:2, carbs:23,fat:1 },
      ],
      snacks:[
        {name:'Apple',       emoji:'🍎',cal:95, protein:1, carbs:25,fat:0},
        {name:'Greek Yogurt',emoji:'🥛',cal:100,protein:17,carbs:6, fat:1},
      ],
      dinner:[
        {name:'Moong Dal Soup',    emoji:'🍜',cal:180,protein:12,carbs:28,fat:2 },
        {name:'Palak Paneer (sm)', emoji:'🥬',cal:200,protein:12,carbs:8, fat:14},
        {name:'Phulka (2)',        emoji:'🫓',cal:140,protein:4, carbs:28,fat:2 },
      ],
    }
  },
  muscle: {
    label:'Muscle Building Plan', emoji:'💪', targetCal:2800,
    description:'High-calorie, protein-rich plan to support hypertrophy and recovery.',
    meals:{
      breakfast:[
        {name:'Paratha with Curd',  emoji:'🫓',cal:320,protein:8, carbs:52,fat:11},
        {name:'Egg Bhurji (3 eggs)',emoji:'🍳',cal:280,protein:20,carbs:4, fat:20},
        {name:'Banana + Milk',      emoji:'🍌',cal:210,protein:8, carbs:40,fat:5 },
      ],
      lunch:[
        {name:'Rajma Chawal',          emoji:'🫘',cal:420,protein:18,carbs:75,fat:7},
        {name:'Grilled Chicken (150g)',emoji:'🍗',cal:248,protein:46,carbs:0, fat:5},
        {name:'Mixed Veg Salad',       emoji:'🥗',cal:80, protein:3, carbs:15,fat:2},
      ],
      snacks:[
        {name:'Protein Shake',       emoji:'🥤',cal:180,protein:25,carbs:12,fat:3 },
        {name:'Roasted Peanuts(30g)',emoji:'🥜',cal:175,protein:8, carbs:5, fat:15},
      ],
      dinner:[
        {name:'Dal Chawal',     emoji:'🍲',cal:380,protein:15,carbs:70,fat:5 },
        {name:'Paneer Tikka',   emoji:'🧀',cal:300,protein:20,carbs:8, fat:22},
        {name:'Roti (2)',       emoji:'🫓',cal:140,protein:4, carbs:28,fat:2 },
      ],
    }
  },
  maintain: {
    label:'Maintenance Plan', emoji:'⚖️', targetCal:2200,
    description:'Balanced whole-food nutrition to maintain weight and energy levels.',
    meals:{
      breakfast:[
        {name:'Idli Sambar (4)',emoji:'🫓',cal:200,protein:8,carbs:40,fat:2},
        {name:'Coconut Chutney',emoji:'🥥',cal:70, protein:1,carbs:5, fat:6},
        {name:'Coffee with milk',emoji:'☕',cal:45,protein:2,carbs:5, fat:2},
      ],
      lunch:[
        {name:'Dal Chawal',emoji:'🍲',cal:380,protein:15,carbs:70,fat:5},
        {name:'Raita',      emoji:'🥛',cal:60, protein:3, carbs:6, fat:2},
      ],
      snacks:[
        {name:'Fruit Chaat',emoji:'🍱',cal:120,protein:2,carbs:28,fat:1},
        {name:'Chai',       emoji:'🍵',cal:70, protein:2,carbs:9, fat:3},
      ],
      dinner:[
        {name:'Dal Khichdi',      emoji:'🍲',cal:350,protein:14,carbs:60,fat:7},
        {name:'Mixed Veg Sabzi',  emoji:'🥘',cal:140,protein:5, carbs:18,fat:6},
        {name:'Phulka (2)',       emoji:'🫓',cal:140,protein:4, carbs:28,fat:2},
      ],
    }
  }
};

export const AI_TIPS = [
  { id:1, icon:'💡', title:'Optimal HIIT Window',   category:'Workout',   body:'Your heart rate data shows peak cardio performance between 4–6 PM. Schedule HIIT sessions then to maximize calorie burn by up to 18%.' },
  { id:2, icon:'💧', title:'Hydration Reminder',    category:'Recovery',  body:"You're 2 glasses short of your daily goal. Drink 500ml before your next workout to boost performance by ~6%." },
  { id:3, icon:'😴', title:'Sleep & Recovery',      category:'Recovery',  body:'Aim for 7–8 hours tonight. Poor sleep increases cortisol which can slow fat loss by up to 55% even with the same workout routine.' },
  { id:4, icon:'🥗', title:'Pre-Workout Nutrition', category:'Nutrition', body:'Eat a banana or whole-grain toast 45 min before your workout for sustained energy. It can increase endurance by 10–15%.' },
  { id:5, icon:'🔥', title:'Calorie Deficit Alert', category:'Goal',      body:"You're 163 kcal short of today's goal. A 20-min run would close the gap and put you in an optimal fat-burning zone." },
];

export const FOOD_DB = [
  {name:'Rice (cooked, 100g)',       cal:130,protein:2.7,carbs:28, fat:0.3,category:'Grains'},
  {name:'Roti/Chapati (1 piece)',    cal:71, protein:2.7,carbs:14, fat:0.8,category:'Grains'},
  {name:'Oats (100g dry)',           cal:389,protein:17, carbs:66, fat:7,  category:'Grains'},
  {name:'Poha (100g cooked)',        cal:130,protein:2,  carbs:28, fat:1,  category:'Grains'},
  {name:'Idli (1 piece)',            cal:39, protein:2,  carbs:8,  fat:0.2,category:'Grains'},
  {name:'Dosa (1 medium)',           cal:120,protein:3,  carbs:22, fat:2,  category:'Grains'},
  {name:'Bread white (1 slice)',     cal:79, protein:2.7,carbs:15, fat:1.0,category:'Grains'},
  {name:'Chicken Breast (100g)',     cal:165,protein:31, carbs:0,  fat:3.6,category:'Protein'},
  {name:'Egg (1 whole)',             cal:78, protein:6,  carbs:0.6,fat:5,  category:'Protein'},
  {name:'Paneer (100g)',             cal:265,protein:18, carbs:3,  fat:20, category:'Protein'},
  {name:'Dal/Lentils cooked (100g)', cal:116,protein:9,  carbs:20, fat:0.4,category:'Protein'},
  {name:'Tofu (100g)',               cal:76, protein:8,  carbs:2,  fat:4.2,category:'Protein'},
  {name:'Whey Protein (1 scoop)',    cal:120,protein:24, carbs:3,  fat:1.5,category:'Protein'},
  {name:'Greek Yogurt (150g)',       cal:100,protein:17, carbs:6,  fat:1,  category:'Protein'},
  {name:'Tuna canned (100g)',        cal:116,protein:26, carbs:0,  fat:1,  category:'Protein'},
  {name:'Spinach (100g)',            cal:23, protein:2.9,carbs:3.6,fat:0.4,category:'Vegetables'},
  {name:'Broccoli (100g)',           cal:34, protein:2.8,carbs:7,  fat:0.4,category:'Vegetables'},
  {name:'Tomato (1 medium)',         cal:22, protein:1.1,carbs:4.8,fat:0.2,category:'Vegetables'},
  {name:'Sweet Potato (100g)',       cal:86, protein:1.6,carbs:20, fat:0.1,category:'Vegetables'},
  {name:'Potato boiled (100g)',      cal:87, protein:1.9,carbs:20, fat:0.1,category:'Vegetables'},
  {name:'Banana (1 medium)',         cal:89, protein:1.1,carbs:23, fat:0.3,category:'Fruits'},
  {name:'Apple (1 medium)',          cal:95, protein:0.5,carbs:25, fat:0.3,category:'Fruits'},
  {name:'Mango (100g)',              cal:60, protein:0.8,carbs:15, fat:0.4,category:'Fruits'},
  {name:'Orange (1 medium)',         cal:62, protein:1.2,carbs:15, fat:0.2,category:'Fruits'},
  {name:'Watermelon (100g)',         cal:30, protein:0.6,carbs:7.6,fat:0.2,category:'Fruits'},
  {name:'Samosa (1 piece)',          cal:262,protein:5,  carbs:28, fat:15, category:'Snacks'},
  {name:'Pav Bhaji (1 serving)',     cal:350,protein:9,  carbs:55, fat:12, category:'Indian'},
  {name:'Biryani Chicken (1 srv)',   cal:490,protein:28, carbs:65, fat:15, category:'Indian'},
  {name:'Rajma Chawal',              cal:420,protein:18, carbs:75, fat:7,  category:'Indian'},
  {name:'Dal Chawal',                cal:380,protein:15, carbs:70, fat:5,  category:'Indian'},
  {name:'Milk (250ml)',              cal:122,protein:8.1,carbs:12, fat:4.8,category:'Dairy'},
  {name:'Almonds (30g)',             cal:174,protein:6,  carbs:6,  fat:15, category:'Nuts'},
  {name:'Peanut Butter (2 tbsp)',    cal:190,protein:8,  carbs:6,  fat:16, category:'Nuts'},
];

export const TESTIMONIALS = [
  {name:'Priya R.',  location:'Mumbai',    plan:'Pro · 3 months',  avatar:'PR',color:'#7B8CFF',stars:5,text:'FitAI helped me lose 8kg in 3 months! The AI diet plan was spot-on for my routine. Worth every rupee. Highly recommend to anyone serious about fitness.'},
  {name:'Arjun K.',  location:'Delhi',     plan:'Elite · 6 months',avatar:'AK',color:'#5CE1E6',stars:5,text:'The calorie prediction is scarily accurate. I compared it to my Garmin watch and it was within 5%. Impressive AI technology behind this app.'},
  {name:'Sneha M.',  location:'Pune',      plan:'Pro · 2 months',  avatar:'SM',color:'#a78bfa',stars:4,text:'Clean UI, smart suggestions, and the diet plans are actually practical for Indian food. My go-to fitness app now. Weekly analytics are a gem.'},
  {name:'Rahul T.',  location:'Bengaluru', plan:'Elite · 1 year',  avatar:'RT',color:'#f5c842',stars:5,text:'Been using FitAI for a year. The AI coaching feature is like having a personal trainer at 1/10th the cost. My endurance has improved dramatically.'},
  {name:'Kavya S.',  location:'Hyderabad', plan:'Pro · 4 months',  avatar:'KS',color:'#f97316',stars:5,text:"Love how the app adjusts recommendations based on my actual workout data. It's not generic advice — it actually learns from you. Impressive!"},
  {name:'Vikram N.', location:'Chennai',   plan:'Pro · 5 months',  avatar:'VN',color:'#34D399',stars:4,text:'The post-workout meal suggestions have been a game-changer for my muscle gain journey. Gained 5kg of muscle in 5 months. Solid product.'},
];

export const TRUST_STATS = [
  {value:'1.2M+',label:'Predictions Made'},
  {value:'28K+', label:'Active Users'},
  {value:'4.9★', label:'Avg Rating'},
  {value:'98%',  label:'Satisfaction'},
];
