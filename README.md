# ⚔️ OnyxAlpha v2.0 — Premium AI Fitness SaaS Platform

A production-ready, full-stack SaaS fitness application with dark luxury UI, AI calorie prediction, gym membership management, and role-based access control.

---

## 🚀 Quick Start

### Frontend (React + Vite)
```bash
cd fitai           # or wherever you extracted it
npm install
npm run dev        # http://localhost:3000
```

### Backend (Node.js + Express)
```bash
cd fitai/backend
npm install
cp .env.example .env    # fill in your values
npm run dev             # http://localhost:5000
```

---

## 🔐 Demo Login Accounts

Use the **Quick Demo Access** buttons on the login page:

| Role | Email | Access |
|------|-------|--------|
| **User** | user@onyxalpha.app | Standard fitness features |
| **Admin** | admin@onyxalpha.app | User management + workout plans |
| **Super Admin** | super@onyxalpha.app | Full platform control |

Or type any email/password to log in as a regular user.

---

## ✨ Features

### 1. Branding — OnyxAlpha
- Sword logo (Swords icon)
- Gradient text: Onyx + Alpha in purple→cyan
- Applied to: sidebar, topbar, auth page, onboarding, all titles

### 2. Gym Membership (New)
**Three plans:**
- 🏋️ **Strength Only** — ₹1,000/mo · Weight training + equipment
- ❤️ **Cardio + Strength** — ₹1,800/mo · Most popular · + cardio machines, fat loss programs
- 👑 **Elite Fitness** — ₹3,000/mo · Everything + personal trainer + AI recommendations

**Features:**
- Premium card UI matching pricing page style
- Hover lift + glow animations
- Active plan indicator
- Post-join success flow
- Dashboard gym membership banner

### 3. Role-Based Access System
**3 roles:**
- `user` — Standard fitness features
- `admin` — User management + workout plan creation
- `superadmin` — Full platform control

**Frontend:** UI adapts based on role — admin nav items show/hide automatically

**Backend middleware:**
```js
protect          // JWT authentication
requireRole()    // Custom role check
adminOnly        // admin + superadmin
superAdminOnly   // superadmin only
requirePremium   // paid users only
requireGym       // gym members only
```

**Admin pages:**
- `/admin` — Analytics dashboard with revenue charts
- `/admin/users` — Manage users, change roles, remove accounts
- `/admin/workouts` — Create/edit/delete workout plans
- `/superadmin` — Platform analytics, subscription breakdown, system settings

### 4. Enhanced AI Prediction
**Mifflin-St Jeor BMR equation:**
```
Male:   10×W + 6.25×H - 5×A + 5
Female: 10×W + 6.25×H - 5×A - 161
```

**TDEE = BMR × Activity Multiplier**
| Activity Level | Multiplier |
|----------------|-----------|
| Sedentary | 1.2 |
| Light | 1.375 |
| Moderate | 1.55 |
| Active | 1.725 |
| Very Active | 1.9 |

**3 Goal Calorie Cards shown after prediction:**
- ⚖️ **Maintenance** — TDEE calories
- 🔥 **Fat Loss** — TDEE − 500 kcal/day (~0.5kg/week loss)
- 💪 **Muscle Gain** — TDEE + 300 kcal/day (lean bulk)

---

## 📁 Project Structure

```
fitai/
├── src/
│   ├── pages/
│   │   ├── AuthPage.jsx          ← Login + demo role buttons
│   │   ├── OnboardingPage.jsx    ← 3-step setup wizard
│   │   ├── Dashboard.jsx         ← Main dashboard + gym banner
│   │   ├── PredictPage.jsx       ← AI prediction + TDEE + 3 goal cards
│   │   ├── GymPage.jsx           ← Gym membership plans (NEW)
│   │   ├── HistoryPage.jsx       ← Prediction history
│   │   ├── DietPage.jsx          ← Diet plans
│   │   ├── ProgressPage.jsx      ← Analytics charts
│   │   ├── PricingPage.jsx       ← SaaS pricing
│   │   ├── SettingsPage.jsx      ← Profile + prefs
│   │   └── admin/
│   │       ├── AdminDashboard.jsx   ← Revenue charts + user table
│   │       ├── AdminUsers.jsx       ← User management + role changes
│   │       ├── AdminWorkouts.jsx    ← Create/edit workout plans
│   │       └── SuperAdminPanel.jsx  ← Platform analytics + system settings
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Sidebar.jsx       ← OnyxAlpha logo + role-aware nav
│   │   │   ├── Topbar.jsx        ← Role indicator badge
│   │   │   └── AppLayout.jsx
│   │   └── ui/
│   │       ├── Button.jsx
│   │       ├── Badge.jsx + Toggle
│   │       ├── Card.jsx + StatCard
│   │       └── Progress.jsx
│   ├── context/
│   │   └── AppContext.jsx        ← Auth, roles, gym, predictions state
│   └── utils/
│       ├── predict.js            ← BMR + TDEE + calorie prediction engine
│       └── data.js               ← Diet plans, food DB, AI tips, testimonials
│
├── backend/                      ← Node.js + Express API
│   ├── server.js                 ← Express app + MongoDB connection
│   ├── .env.example              ← Environment variables template
│   ├── models/
│   │   ├── User.js               ← User schema with role + subscription fields
│   │   ├── Prediction.js         ← Prediction history schema
│   │   ├── GymMembership.js      ← Gym plan schema
│   │   └── WorkoutPlan.js        ← Workout plans schema
│   ├── middleware/
│   │   └── auth.js               ← JWT verify + role-based middleware
│   └── routes/
│       ├── auth.js               ← Register, login, /me, onboarding
│       ├── predictions.js        ← Create + list predictions
│       ├── gym.js                ← Join gym + get membership
│       └── admin.js              ← User management + analytics
│
├── vite.config.js
├── tailwind.config.cjs
├── postcss.config.cjs
└── package.json
```

---

## 🔌 API Endpoints

### Auth
| Method | Route | Access | Description |
|--------|-------|--------|-------------|
| POST | `/api/auth/register` | Public | Create account |
| POST | `/api/auth/login` | Public | Login |
| GET  | `/api/auth/me` | User | Get profile |
| PATCH| `/api/auth/onboarding` | User | Complete setup |

### Predictions
| Method | Route | Access | Description |
|--------|-------|--------|-------------|
| POST | `/api/predictions` | User | Create prediction |
| GET  | `/api/predictions` | User | Get history |

### Gym
| Method | Route | Access | Description |
|--------|-------|--------|-------------|
| POST | `/api/gym/join` | User | Join gym plan |
| GET  | `/api/gym/membership` | User | Get membership |

### Admin
| Method | Route | Access | Description |
|--------|-------|--------|-------------|
| GET    | `/api/admin/users` | Admin | List all users |
| PATCH  | `/api/admin/users/:id/role` | SuperAdmin | Change role |
| DELETE | `/api/admin/users/:id` | SuperAdmin | Remove user |
| GET    | `/api/admin/analytics` | SuperAdmin | Platform stats |

---

## 💳 Payment Integration (Razorpay)

See `src/utils/payment.js` for the payment gateway setup.

**Test card:** `4111 1111 1111 1111` | Expiry: `12/26` | CVV: `123` | OTP: `1234`

---

## 🏗️ Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18 + Vite |
| Styling | Tailwind CSS + inline dark styles |
| Charts | Recharts |
| Routing | React Router v6 |
| Toasts | react-hot-toast |
| Icons | Lucide React |
| Backend | Node.js + Express |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |
| Payments | Razorpay |

---

Built by **Nirnay Malviya** — OnyxAlpha v2.0
