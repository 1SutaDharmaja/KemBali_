import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { Toaster } from 'sonner';
import { Onboarding } from './components/screens/Onboarding';
import { LoginScreen } from './components/screens/LoginScreen';
import { RegisterScreen } from './components/screens/RegisterScreen';
import { Home } from './components/screens/Home';
import { MapScreen } from './components/screens/MapScreen';
import { ScanScreen } from './components/screens/ScanScreen';
import { ScheduleScreen } from './components/screens/ScheduleScreen';
import { RedeemScreen } from './components/screens/RedeemScreen';
import { ProfileScreen } from './components/screens/ProfileScreen';
import { PartnersScreen } from './components/screens/PartnersScreen';
import { BlogScreen } from './components/screens/BlogScreen';

function RequireAuth({ children }: { children: React.ReactNode }) {
  const user = localStorage.getItem('kembali_user');
  return user ? <>{children}</> : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="relative w-full min-h-screen flex items-center justify-center" style={{ background: '#1A1A2E' }}>
        <div className="relative w-full overflow-x-hidden" style={{ maxWidth: '412px', minHeight: '100svh', background: '#F0F4F1' }}>
          <Routes>
            {/* Splash + Auth */}
            <Route path="/" element={<Onboarding />} />
            <Route path="/login" element={<LoginScreen />} />
            <Route path="/register" element={<RegisterScreen />} />

            {/* Protected screens */}
            <Route path="/home" element={<RequireAuth><Home /></RequireAuth>} />
            <Route path="/map" element={<RequireAuth><MapScreen /></RequireAuth>} />
            <Route path="/scan" element={<RequireAuth><ScanScreen /></RequireAuth>} />
            <Route path="/schedule" element={<RequireAuth><ScheduleScreen /></RequireAuth>} />
            <Route path="/redeem" element={<RequireAuth><RedeemScreen /></RequireAuth>} />
            <Route path="/profile" element={<RequireAuth><ProfileScreen /></RequireAuth>} />
            <Route path="/partners" element={<RequireAuth><PartnersScreen /></RequireAuth>} />
            <Route path="/blog" element={<RequireAuth><BlogScreen /></RequireAuth>} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </div>
      <Toaster position="top-center" richColors />
    </BrowserRouter>
  );
}
