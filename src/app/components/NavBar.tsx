import { useNavigate, useLocation } from 'react-router';
import { Home, MapPin, QrCode, CalendarDays, User } from 'lucide-react';

const tabs = [
  { id: 'home', label: 'Home', icon: Home, path: '/home' },
  { id: 'map', label: 'Location', icon: MapPin, path: '/map' },
  { id: 'scan', label: 'Scan', icon: QrCode, path: '/scan' },
  { id: 'schedule', label: 'Schedule', icon: CalendarDays, path: '/schedule' },
  { id: 'profile', label: 'Profile', icon: User, path: '/profile' },
];

export function NavBar() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[412px] bg-white z-50"
      style={{ boxShadow: '0 -4px 20px rgba(0,0,0,0.08)', borderRadius: '24px 24px 0 0' }}
    >
      <div className="flex items-end justify-around px-2 pt-3 pb-5">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = location.pathname === tab.path;

          if (tab.id === 'scan') {
            return (
              <button
                key={tab.id}
                onClick={() => navigate(tab.path)}
                className="flex flex-col items-center gap-1"
              >
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg -mt-7"
                  style={{ background: 'linear-gradient(135deg, #1D7D00, #006837)' }}
                >
                  <Icon size={24} color="white" strokeWidth={2} />
                </div>
                <span style={{ fontSize: '10px', fontFamily: 'Nunito, sans-serif', color: '#006837', fontWeight: 600 }}>
                  {tab.label}
                </span>
              </button>
            );
          }

          return (
            <button
              key={tab.id}
              onClick={() => navigate(tab.path)}
              className="flex flex-col items-center gap-1 min-w-[52px]"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-all"
                style={{ background: isActive ? 'rgba(0,104,55,0.1)' : 'transparent' }}
              >
                <Icon
                  size={isActive ? 22 : 21}
                  color={isActive ? '#006837' : '#9CA3AF'}
                  strokeWidth={isActive ? 2.5 : 1.7}
                  style={{ filter: isActive ? 'drop-shadow(0 1px 3px rgba(0,104,55,0.35))' : 'none', transition: 'all 0.2s ease' }}
                />
              </div>
              <span
                style={{
                  fontSize: '10px',
                  fontFamily: 'Nunito, sans-serif',
                  color: isActive ? '#006837' : '#9CA3AF',
                  fontWeight: isActive ? 700 : 400,
                }}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
