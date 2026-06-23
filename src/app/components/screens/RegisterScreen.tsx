import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Eye, EyeOff, ChevronLeft, Leaf } from 'lucide-react';
import { toast } from 'sonner';
import imgLogo from '../../../imports/Logo_Kembali.png';

const statusOptions = [
  { value: 'mahasiswa', label: '🎓 Mahasiswa' },
  { value: 'karyawan', label: '💼 Karyawan' },
  { value: 'wirausaha', label: '🏪 Wirausaha' },
  { value: 'ibu_rumah_tangga', label: '🏠 Ibu Rumah Tangga' },
  { value: 'lainnya', label: '✨ Lainnya' },
];

export function RegisterScreen() {
  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    status: '',
    address: '',
  });

  const update = (key: keyof typeof form) => (v: string) => setForm(f => ({ ...f, [key]: v }));

  const handleRegister = () => {
    if (!form.name.trim()) { toast.error('Masukkan nama lengkap'); return; }
    if (!form.email.trim()) { toast.error('Masukkan email'); return; }
    if (!form.phone.trim()) { toast.error('Masukkan nomor HP'); return; }
    if (!form.password.trim() || form.password.length < 6) { toast.error('Password minimal 6 karakter'); return; }
    if (!form.status) { toast.error('Pilih status kamu'); return; }

    setLoading(true);
    setTimeout(() => {
      localStorage.setItem('kembali_user', form.name);
      localStorage.setItem('kembali_email', form.email);
      localStorage.setItem('kembali_phone', form.phone);
      localStorage.setItem('kembali_status', form.status);
      localStorage.setItem('kembali_address', form.address);
      setLoading(false);
      toast.success(`Selamat datang, ${form.name}! 🌿`);
      navigate('/home');
    }, 1000);
  };

  const InputField = ({ label, placeholder, value, onChange, type = 'text', icon }: {
    label: string; placeholder: string; value: string;
    onChange: (v: string) => void; type?: string; icon: string;
  }) => (
    <div>
      <label style={{ fontSize: '13px', fontWeight: 700, color: '#374151', display: 'block', marginBottom: '6px' }}>{label}</label>
      <div className="flex items-center gap-3 rounded-2xl px-4 h-[50px]" style={{ background: '#F5F7F4', border: '1.5px solid #E5E7EB' }}>
        <span style={{ fontSize: '15px' }}>{icon}</span>
        <input
          type={type}
          className="flex-1 bg-transparent outline-none"
          placeholder={placeholder}
          value={value}
          onChange={e => onChange(e.target.value)}
          style={{ fontSize: '14px', fontFamily: 'Nunito, sans-serif', color: '#1A1A1A' }}
        />
        {type === 'password' && (
          <button onClick={() => setShowPass(s => !s)}>
            {showPass ? <EyeOff size={17} color="#9CA3AF" /> : <Eye size={17} color="#9CA3AF" />}
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div
      className="flex flex-col w-full min-h-screen relative overflow-hidden"
      style={{ fontFamily: 'Nunito, sans-serif', background: 'linear-gradient(160deg, #f0f8f3 0%, #ffffff 60%, #f5f0e8 100%)' }}
    >
      <div className="absolute top-0 right-0 w-72 h-72 rounded-full pointer-events-none opacity-20" style={{ background: 'radial-gradient(circle, rgba(0,104,55,0.35), transparent 70%)', transform: 'translate(30%,-30%)' }} />

      <div className="flex flex-col px-6 pt-12 pb-10 relative z-10">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => navigate('/login')} className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.06)' }}>
            <ChevronLeft size={18} color="#374151" strokeWidth={2} />
          </button>
          <img src={imgLogo} alt="KemBali" className="h-8 object-contain" />
        </div>

        <p style={{ fontSize: '22px', fontWeight: 800, color: '#1A1A1A', letterSpacing: '-0.3px', marginBottom: '4px' }}>Buat Akun KemBali</p>
        <p style={{ fontSize: '13px', color: '#006837', fontStyle: 'italic', fontWeight: 600, marginBottom: '4px' }}>"Turning Waste into Local Growth"</p>
        <p style={{ fontSize: '12px', color: '#9CA3AF', marginBottom: '20px' }}>Mulai perjalanan daur ulang plastikmu hari ini</p>

        {/* Form card */}
        <div
          className="rounded-3xl p-5 flex flex-col gap-3"
          style={{
            background: 'rgba(255,255,255,0.82)',
            border: '1px solid rgba(255,255,255,0.95)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            boxShadow: '0 8px 40px rgba(0,0,0,0.08)',
          }}
        >
          <InputField label="Nama Lengkap" placeholder="Nama lengkap kamu" value={form.name} onChange={update('name')} icon="👤" />
          <InputField label="Email" placeholder="email@kamu.com" value={form.email} onChange={update('email')} type="email" icon="📧" />
          <InputField label="Nomor HP" placeholder="08xxxxxxxxxx" value={form.phone} onChange={update('phone')} type="tel" icon="📱" />
          <InputField label="Password" placeholder="Min. 6 karakter" value={form.password} onChange={update('password')} type={showPass ? 'text' : 'password'} icon="🔒" />

          {/* Status */}
          <div>
            <label style={{ fontSize: '13px', fontWeight: 700, color: '#374151', display: 'block', marginBottom: '8px' }}>Status</label>
            <div className="flex flex-wrap gap-2">
              {statusOptions.map(opt => (
                <button
                  key={opt.value}
                  onClick={() => update('status')(opt.value)}
                  className="px-3 py-2 rounded-xl"
                  style={{
                    background: form.status === opt.value ? '#006837' : '#F5F7F4',
                    color: form.status === opt.value ? 'white' : '#374151',
                    fontSize: '12px',
                    fontWeight: 700,
                    border: form.status === opt.value ? 'none' : '1px solid #E5E7EB',
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Address */}
          <div>
            <label style={{ fontSize: '13px', fontWeight: 700, color: '#374151', display: 'block', marginBottom: '6px' }}>
              📍 Alamat Utama <span style={{ color: '#9CA3AF', fontWeight: 400 }}>(opsional · digunakan sebagai titik jemput)</span>
            </label>
            <textarea
              className="w-full rounded-2xl px-4 py-3 outline-none resize-none"
              rows={2}
              placeholder="Jl. Nama Jalan No.X, Kelurahan, Kota..."
              value={form.address}
              onChange={e => update('address')(e.target.value)}
              style={{ background: '#F5F7F4', fontSize: '14px', fontFamily: 'Nunito, sans-serif', color: '#1A1A1A', border: '1.5px solid #E5E7EB' }}
            />
          </div>

          <button
            onClick={handleRegister}
            disabled={loading}
            className="w-full h-14 rounded-2xl flex items-center justify-center mt-1"
            style={{
              background: loading ? '#9CA3AF' : 'linear-gradient(135deg, #006837, #1A7A42)',
              boxShadow: loading ? 'none' : '0 8px 24px rgba(0,104,55,0.35)',
            }}
          >
            <span style={{ color: 'white', fontSize: '16px', fontWeight: 800 }}>
              {loading ? 'Mendaftar...' : 'Daftar Sekarang'}
            </span>
          </button>
        </div>

        <div className="flex items-center justify-center gap-2 mt-5">
          <span style={{ fontSize: '14px', color: '#858585' }}>Sudah punya akun?</span>
          <button onClick={() => navigate('/login')}>
            <span style={{ fontSize: '14px', color: '#006837', fontWeight: 800 }}>Masuk</span>
          </button>
        </div>

        <div className="flex items-center justify-center gap-2 mt-3">
          <Leaf size={12} color="#006837" />
          <span style={{ fontSize: '11px', color: '#9CA3AF' }}>Dengan daftar, kamu setuju dengan Syarat & Ketentuan kami</span>
        </div>
      </div>
    </div>
  );
}
