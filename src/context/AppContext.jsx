import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

// Your Express backend runs on a different port (5000) than the Vite dev
// server (3000), so relative paths like '/api/predictions' were silently
// hitting the frontend's own dev server instead of the real backend. This
// mirrors the same VITE_API_URL pattern already used for the ML API.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const AppContext = createContext(null);

const INITIAL_HISTORY = [
  { id:1,  date:'Apr 6, 2025', time:'09:14 AM', activity:'Running',        duration:35, hr:138, bodyTemp:37.1, calories:287, bmi:22.7, weight:72, age:24 },
  { id:2,  date:'Apr 5, 2025', time:'05:30 PM', activity:'Cycling',        duration:50, hr:124, bodyTemp:37.0, calories:342, bmi:22.7, weight:72, age:24 },
  { id:3,  date:'Apr 5, 2025', time:'08:00 AM', activity:'HIIT',           duration:25, hr:158, bodyTemp:37.4, calories:198, bmi:22.7, weight:72, age:24 },
  { id:4,  date:'Apr 4, 2025', time:'06:15 PM', activity:'Swimming',       duration:60, hr:142, bodyTemp:37.2, calories:410, bmi:22.7, weight:72, age:24 },
  { id:5,  date:'Apr 3, 2025', time:'07:45 AM', activity:'Running',        duration:40, hr:141, bodyTemp:37.1, calories:318, bmi:22.7, weight:72, age:24 },
  { id:6,  date:'Apr 2, 2025', time:'04:30 PM', activity:'Weight Training',duration:55, hr:112, bodyTemp:37.0, calories:224, bmi:22.7, weight:72, age:24 },
  { id:7,  date:'Apr 1, 2025', time:'09:00 AM', activity:'Yoga',           duration:45, hr:88,  bodyTemp:36.9, calories:142, bmi:22.7, weight:72, age:24 },
];

// Used only as a fallback shape until the real /api/predictions/stats call resolves.
const WEEKLY_DATA = [
  { day:'Mon', calories:0, minutes:0 },
  { day:'Tue', calories:0, minutes:0 },
  { day:'Wed', calories:0, minutes:0 },
  { day:'Thu', calories:0, minutes:0 },
  { day:'Fri', calories:0, minutes:0 },
  { day:'Sat', calories:0, minutes:0 },
  { day:'Sun', calories:0, minutes:0 },
];

const MONTHLY_DATA = [
  { week:'Week 1', calories:1420, minutes:210 },
  { week:'Week 2', calories:1680, minutes:248 },
  { week:'Week 3', calories:1850, minutes:275 },
  { week:'Week 4', calories:1921, minutes:308 },
];

const MOCK_USERS = [
  { id:1, name:'Nirnay Malviya',  email:'nirnay@onyxalpha.app',  role:'superadmin', plan:'elite',    joined:'Jan 1, 2025',  status:'active',  calories:487, workouts:42 },
  { id:2, name:'Priya Sharma',    email:'priya@gmail.com',        role:'admin',      plan:'pro',      joined:'Feb 10, 2025', status:'active',  calories:312, workouts:28 },
  { id:3, name:'Arjun Kumar',     email:'arjun@gmail.com',        role:'user',       plan:'pro',      joined:'Mar 3, 2025',  status:'active',  calories:265, workouts:19 },
  { id:4, name:'Sneha Patel',     email:'sneha@gmail.com',        role:'user',       plan:'free',     joined:'Mar 15, 2025', status:'active',  calories:198, workouts:11 },
  { id:5, name:'Rahul Verma',     email:'rahul@gmail.com',        role:'user',       plan:'gym_elite',joined:'Apr 1, 2025',  status:'active',  calories:401, workouts:35 },
  { id:6, name:'Kavya Singh',     email:'kavya@gmail.com',        role:'user',       plan:'free',     joined:'Apr 5, 2025',  status:'inactive',calories:0,   workouts:0  },
];

export function AppProvider({ children }) {
  const [user,            setUser]            = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [onboardingDone,  setOnboardingDone]  = useState(false);
  const [isPremium,       setIsPremium]       = useState(false);
  const [gymMembership,   setGymMembership]   = useState(null); // 'strength'|'cardio'|'elite'
  const [predictions,     setPredictions]     = useState(INITIAL_HISTORY);
  const [waterGlasses,    setWaterGlasses]    = useState(6);
  const [users,           setUsers]           = useState(MOCK_USERS);
  const [notifications,   setNotifications]   = useState([
    { id:1, text:'You crushed your calorie goal yesterday! 🔥', time:'2h ago',  read:false },
    { id:2, text:'New AI diet plan available for your goal',     time:'5h ago',  read:false },
    { id:3, text:'Weekly progress report is ready',              time:'1d ago',  read:true  },
  ]);

  // Real dashboard stats pulled from the backend (today's totals + last 7 days)
  const [todayStats,  setTodayStats]  = useState({ calories:0, activeMinutes:0 });
  const [weeklyStats, setWeeklyStats] = useState(WEEKLY_DATA);

  const fetchDashboardStats = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      const res = await fetch(`${API_URL}/api/predictions/stats`, {
        credentials: 'include',
        headers: user?.token ? { Authorization: `Bearer ${user.token}` } : {},
      });
      const data = await res.json();
      if (data.success) {
        setTodayStats(data.today);
        setWeeklyStats(data.weekly);
      }
    } catch (err) {
      console.error('Failed to fetch dashboard stats', err);
    }
  }, [isAuthenticated, user]);

  useEffect(() => {
    fetchDashboardStats();
  }, [fetchDashboardStats]);

  const monthlyData        = MONTHLY_DATA;
  const weeklyData          = weeklyStats;
  const todayCalories       = todayStats.calories;
  const todayActiveMinutes  = todayStats.activeMinutes;
  const goalCalories       = user?.calorieGoal || 650;
  const unreadNotifs       = notifications.filter(n => !n.read).length;

  // Role helpers
  const isAdmin      = user?.role === 'admin' || user?.role === 'superadmin';
  const isSuperAdmin = user?.role === 'superadmin';

  function login(userData)            { setUser(userData); setIsAuthenticated(true); }
  function logout()                   { setUser(null); setIsAuthenticated(false); setOnboardingDone(false); setIsPremium(false); setGymMembership(null); }
  function completeOnboarding(profile){ setUser(prev => ({ ...prev, ...profile })); setOnboardingDone(true); }
  function updateUser(data)           { setUser(prev => ({ ...prev, ...data })); }
  function upgradeToPremium()         { setIsPremium(true); setUser(prev => ({ ...prev, plan:'pro' })); }
  function joinGym(planId)            { setGymMembership(planId); setUser(prev => ({ ...prev, gymPlan: planId })); }

  function addPrediction(pred) {
    const newPred = { id: Date.now(), ...pred };
    setPredictions(prev => [newPred, ...prev]);
    fetchDashboardStats(); // refresh real dashboard totals right after a new prediction
    return newPred;
  }

  function markNotifRead(id) {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read:true } : n));
  }

  function updateUserRole(userId, newRole) {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, role:newRole } : u));
  }

  function removeUser(userId) {
    setUsers(prev => prev.filter(u => u.id !== userId));
  }

  return (
    <AppContext.Provider value={{
      user, isAuthenticated, onboardingDone, isPremium, gymMembership,
      isAdmin, isSuperAdmin,
      predictions, weeklyData, monthlyData,
      todayCalories, todayActiveMinutes, goalCalories,
      fetchDashboardStats,
      waterGlasses, setWaterGlasses,
      notifications, unreadNotifs, markNotifRead,
      users, updateUserRole, removeUser,
      login, logout, completeOnboarding, addPrediction, updateUser,
      upgradeToPremium, joinGym,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be inside AppProvider');
  return ctx;
}
