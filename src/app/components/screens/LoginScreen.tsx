import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Eye, EyeOff, Leaf } from 'lucide-react';
import { toast } from 'sonner';
import imgLogo from '../../../imports/Logo_Kembali.png';

export function LoginScreen() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    if (!email.trim()) { toast.error('Masukkan email'); return; }
    if (!password.trim()) { toast.error('Masukkan password'); return; }
    setLoading(true);
    setTimeout(() => {
      const name = email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
      localStorage.setItem('kembali_user', name);
      localStorage.setItem('kembali_email', email);
      setLoading(false);
      navigate('/home');
    }, 800);
  };

  return (
    <div
      className="flex flex-col w-full min-h-screen relative overflow-hidden"
      style={{ fontFamily: 'Nunito, sans-serif', background: 'linear-gradient(160deg, #f0f8f3 0%, #ffffff 60%, #f5f0e8 100%)' }}
    >
      {/* Ambient blobs */}
      <div className="absolute top-0 right-0 w-72 h-72 rounded-full pointer-events-none opacity-20" style={{ background: 'radial-gradient(circle, rgba(0,104,55,0.35), transparent 70%)', transform: 'translate(30%,-30%)' }} />
      <div className="absolute bottom-20 left-0 w-56 h-56 rounded-full pointer-events-none opacity-15" style={{ background: 'radial-gradient(circle, rgba(254,193,40,0.4), transparent 70%)', transform: 'translate(-30%,20%)' }} />

      <div className="flex-1 flex flex-col justify-center px-6 py-10 relative z-10">
        {/* Logo */}
        <div className="flex flex-col items-center mb-10">
          <img src={imgLogo} alt="KemBali" className="h-12 object-contain mb-4" style={{ filter: 'drop-shadow(0 2px 8px rgba(0,104,55,0.25))' }} />
          <p style={{ fontSize: '22px', fontWeight: 800, color: '#1A1A1A', letterSpacing: '-0.3px' }}>Masuk ke KemBali</p>
          <p style={{ fontSize: '13px', color: '#006837', marginTop: '6px', textAlign: 'center', fontStyle: 'italic', fontWeight: 600, letterSpacing: '0.2px' }}>
            "Turning Waste into Local Growth"
          </p>
        </div>

        {/* Form card — glass */}
        <div
          className="rounded-3xl p-6 flex flex-col gap-4"
          style={{
            background: 'rgba(255,255,255,0.8)',
            border: '1px solid rgba(255,255,255,0.95)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            boxShadow: '0 8px 40px rgba(0,0,0,0.08)',
          }}
        >
          {/* Email */}
          <div>
            <label style={{ fontSize: '13px', fontWeight: 700, color: '#374151', display: 'block', marginBottom: '8px' }}>Email</label>
            <div className="flex items-center gap-3 rounded-2xl px-4 h-13 h-[52px]" style={{ background: '#F5F7F4', border: '1.5px solid #E5E7EB' }}>
              <span style={{ fontSize: '16px' }}>📧</span>
              <input
                type="email"
                className="flex-1 bg-transparent outline-none"
                placeholder="email@kamu.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                style={{ fontSize: '14px', fontFamily: 'Nunito, sans-serif', color: '#1A1A1A' }}
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label style={{ fontSize: '13px', fontWeight: 700, color: '#374151', display: 'block', marginBottom: '8px' }}>Password</label>
            <div className="flex items-center gap-3 rounded-2xl px-4 h-[52px]" style={{ background: '#F5F7F4', border: '1.5px solid #E5E7EB' }}>
              <span style={{ fontSize: '16px' }}>🔒</span>
              <input
                type={showPass ? 'text' : 'password'}
                className="flex-1 bg-transparent outline-none"
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
                style={{ fontSize: '14px', fontFamily: 'Nunito, sans-serif', color: '#1A1A1A' }}
              />
              <button onClick={() => setShowPass(s => !s)}>
                {showPass ? <EyeOff size={18} color="#9CA3AF" /> : <Eye size={18} color="#9CA3AF" />}
              </button>
            </div>
          </div>

          <button className="text-right -mt-2">
            <span style={{ fontSize: '12px', color: '#006837', fontWeight: 700 }}>Lupa password?</span>
          </button>

          {/* Login button */}
          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full h-14 rounded-2xl flex items-center justify-center"
            style={{
              background: loading ? '#9CA3AF' : 'linear-gradient(135deg, #006837, #1A7A42)',
              boxShadow: loading ? 'none' : '0 8px 24px rgba(0,104,55,0.35)',
            }}
          >
            <span style={{ color: 'white', fontSize: '16px', fontWeight: 800 }}>
              {loading ? 'Masuk...' : 'Masuk'}
            </span>
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3">
            <div className="flex-1 h-px" style={{ background: '#E5E7EB' }} />
            <span style={{ fontSize: '12px', color: '#9CA3AF' }}>atau</span>
            <div className="flex-1 h-px" style={{ background: '#E5E7EB' }} />
          </div>

          {/* Social login hint */}
          <div className="flex gap-3">
            {['🇬 Google', '🍎 Apple'].map((s, i) => (
              <button
                key={i}
                className="flex-1 h-12 rounded-2xl flex items-center justify-center"
                style={{ background: '#F5F7F4', border: '1.5px solid #E5E7EB', fontSize: '13px', fontWeight: 700, color: '#374151' }}
                onClick={() => toast.info('Segera hadir!')}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Register link */}
        <div className="flex items-center justify-center gap-2 mt-6">
          <span style={{ fontSize: '14px', color: '#858585' }}>Belum punya akun?</span>
          <button onClick={() => navigate('/register')}>
            <span style={{ fontSize: '14px', color: '#006837', fontWeight: 800 }}>Daftar Sekarang</span>
          </button>
        </div>

        {/* Eco badge */}
        <div className="flex items-center justify-center gap-2 mt-4">
          <Leaf size={12} color="#006837" />
          <span style={{ fontSize: '11px', color: '#9CA3AF' }}>Bersama KemBali, plastikmu punya nilai</span>
        </div>
      </div>
    </div>
  );
}
