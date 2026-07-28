import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AppProvider, useApp } from './context/AppContext';
import { AppLayout }       from './components/layout/AppLayout';
import { AuthPage }        from './pages/AuthPage';
import { OnboardingPage }  from './pages/OnboardingPage';
import { Dashboard }       from './pages/Dashboard';
import { PredictPage }     from './pages/PredictPage';
import { HistoryPage }     from './pages/HistoryPage';
import { DietPage }        from './pages/DietPage';
import { GymPage }         from './pages/GymPage';
import { ProgressPage }    from './pages/ProgressPage';
import { PricingPage }     from './pages/PricingPage';
import { SettingsPage }    from './pages/SettingsPage';
import { AdminDashboard }  from './pages/admin/AdminDashboard';
import { AdminUsers }      from './pages/admin/AdminUsers';
import { AdminWorkouts }   from './pages/admin/AdminWorkouts';
import { SuperAdminPanel } from './pages/admin/SuperAdminPanel';

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useApp();
  return isAuthenticated ? children : <Navigate to="/" replace />;
}

function OnboardingRoute({ children }) {
  const { isAuthenticated, onboardingDone } = useApp();
  if (!isAuthenticated) return <Navigate to="/" replace />;
  if (!onboardingDone)  return <Navigate to="/onboarding" replace />;
  return children;
}

function AdminRoute({ children }) {
  const { isAuthenticated, onboardingDone, isAdmin } = useApp();
  if (!isAuthenticated) return <Navigate to="/" replace />;
  if (!onboardingDone)  return <Navigate to="/onboarding" replace />;
  if (!isAdmin)         return <Navigate to="/dashboard" replace />;
  return children;
}

function SuperAdminRoute({ children }) {
  const { isAuthenticated, onboardingDone, isSuperAdmin } = useApp();
  if (!isAuthenticated) return <Navigate to="/" replace />;
  if (!onboardingDone)  return <Navigate to="/onboarding" replace />;
  if (!isSuperAdmin)    return <Navigate to="/dashboard" replace />;
  return children;
}

function AppRoutes() {
  const { isAuthenticated, onboardingDone } = useApp();
  return (
    <Routes>
      <Route path="/" element={
        isAuthenticated
          ? (onboardingDone ? <Navigate to="/dashboard" replace /> : <Navigate to="/onboarding" replace />)
          : <AuthPage />
      }/>
      <Route path="/onboarding" element={
        <ProtectedRoute>
          {onboardingDone ? <Navigate to="/dashboard" replace /> : <OnboardingPage />}
        </ProtectedRoute>
      }/>

      {/* Main app */}
      <Route element={<OnboardingRoute><AppLayout /></OnboardingRoute>}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/predict"   element={<PredictPage />} />
        <Route path="/history"   element={<HistoryPage />} />
        <Route path="/diet"      element={<DietPage />} />
        <Route path="/gym"       element={<GymPage />} />
        <Route path="/progress"  element={<ProgressPage />} />
        <Route path="/pricing"   element={<PricingPage />} />
        <Route path="/settings"  element={<SettingsPage />} />

        {/* Admin routes */}
        <Route path="/admin"          element={<AdminRoute><AdminDashboard /></AdminRoute>} />
        <Route path="/admin/users"    element={<AdminRoute><AdminUsers /></AdminRoute>} />
        <Route path="/admin/workouts" element={<AdminRoute><AdminWorkouts /></AdminRoute>} />

        {/* Super Admin routes */}
        <Route path="/superadmin" element={<SuperAdminRoute><SuperAdminPanel /></SuperAdminRoute>} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRoutes />
        <Toaster position="bottom-right" toastOptions={{
          duration: 3500,
          style: { background:'#16171e', color:'rgba(255,255,255,0.88)', border:'1px solid rgba(255,255,255,0.08)', borderRadius:'12px', padding:'12px 18px', fontSize:'13px', fontWeight:500, fontFamily:"'DM Sans', sans-serif", boxShadow:'0 8px 32px rgba(0,0,0,0.6)' },
          success: { iconTheme: { primary:'#7B8CFF', secondary:'#fff' } },
          error:   { iconTheme: { primary:'#ef4444', secondary:'#fff' } },
        }}/>
      </BrowserRouter>
    </AppProvider>
  );
}
