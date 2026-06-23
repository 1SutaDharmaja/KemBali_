import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Share2, Award, Recycle, Leaf, Zap, TrendingUp, CheckCircle, Clock, Edit2, X, Save, LogOut } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { NavBar } from '../NavBar';
import { toast } from 'sonner';

const glassLight = {
  background: 'rgba(255,255,255,0.75)',
  border: '1px solid rgba(255,255,255,0.9)',
  backdropFilter: 'blur(20px)',
  WebkitBackdropFilter: 'blur(20px)',
  boxShadow: '0 4px 20px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,1)',
};

const glassDark = {
  background: 'rgba(255,255,255,0.12)',
  border: '1px solid rgba(255,255,255,0.2)',
  backdropFilter: 'blur(16px)',
  WebkitBackdropFilter: 'blur(16px)',
  boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
};

const statusLabels: Record<string, string> = {
  mahasiswa: '🎓 Mahasiswa',
  karyawan: '💼 Karyawan',
  wirausaha: '🏪 Wirausaha',
  ibu_rumah_tangga: '🏠 Ibu Rumah Tangga',
  lainnya: '✨ Lainnya',
};

const statusOptions = [
  { value: 'mahasiswa', label: '🎓 Mahasiswa' },
  { value: 'karyawan', label: '💼 Karyawan' },
  { value: 'wirausaha', label: '🏪 Wirausaha' },
  { value: 'ibu_rumah_tangga', label: '🏠 Ibu Rumah Tangga' },
  { value: 'lainnya', label: '✨ Lainnya' },
];

const chartData = [
  { day: 'Sen', kg: 1.2 },
  { day: 'Sel', kg: 0.8 },
  { day: 'Rab', kg: 2.1 },
  { day: 'Kam', kg: 1.5 },
  { day: 'Jum', kg: 0.5 },
  { day: 'Sab', kg: 3.0 },
  { day: 'Min', kg: 1.8 },
];

const activityLog = [
  { id: 1, action: 'Plastik PET 0.5 kg disetor → mendukung Warung Bu Wayan', points: '+15', time: '2 jam lalu', type: 'deposit' },
  { id: 2, action: 'Voucher Warung Bu Wayan digunakan', points: '-50', time: '5 jam lalu', type: 'redeem' },
  { id: 3, action: 'Plastik HDPE 1.2 kg disetor → ekosistem UMKM berputar', points: '+30', time: 'Kemarin', type: 'deposit' },
  { id: 4, action: 'Plastik PP 0.6 kg disetor', points: '+9', time: 'Kemarin', type: 'deposit' },
  { id: 5, action: 'Donasi poin → Panti Asuhan Dharma Bhakti Bali', points: '-75', time: '2 hari lalu', type: 'redeem' },
];

const socialImpact = [
  { emoji: '🏪', val: '5', label: 'UMKM Didukung', desc: 'Warung, kopi, toko eco & lainnya' },
  { emoji: '👥', val: '23', label: 'Orang Terbantu', desc: 'Pegawai UMKM & penerima manfaat' },
  { emoji: '🏠', val: 'Rp 12rb', label: 'Donasi Disalurkan', desc: 'Ke panti asuhan Bali' },
  { emoji: '🌿', val: '8.7 kg', label: 'CO₂ Dicegah', desc: 'Setara tanam 1 pohon' },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="rounded-xl px-3 py-2" style={{ ...glassLight, fontFamily: 'Nunito, sans-serif', boxShadow: '0 8px 24px rgba(0,0,0,0.12)' }}>
        <p style={{ fontSize: '12px', fontWeight: 800, color: '#006837' }}>{label}</p>
        <p style={{ fontSize: '11px', color: '#374151' }}>{payload[0].value} kg plastik</p>
      </div>
    );
  }
  return null;
};

export function ProfileScreen() {
  const navigate = useNavigate();
  const [showEdit, setShowEdit] = useState(false);

  const [profile, setProfile] = useState({
    name: localStorage.getItem('kembali_user') || 'Suta Dharmaja',
    email: localStorage.getItem('kembali_email') || 'suta@email.com',
    phone: localStorage.getItem('kembali_phone') || '081234567890',
    birthdate: localStorage.getItem('kembali_birthdate') || '1995-03-15',
    address: localStorage.getItem('kembali_address') || '',
    status: localStorage.getItem('kembali_status') || 'mahasiswa',
  });

  const [editForm, setEditForm] = useState({ ...profile });

  const initials = profile.name.split(' ').map((n: string) => n[0]).join('').slice(0, 2).toUpperCase();

  const handleSave = () => {
    localStorage.setItem('kembali_user', editForm.name);
    localStorage.setItem('kembali_email', editForm.email);
    localStorage.setItem('kembali_phone', editForm.phone);
    localStorage.setItem('kembali_birthdate', editForm.birthdate);
    localStorage.setItem('kembali_address', editForm.address);
    localStorage.setItem('kembali_status', editForm.status);
    setProfile({ ...editForm });
    setShowEdit(false);
    toast.success('Profil berhasil diperbarui!', { description: 'Alamatmu disimpan sebagai titik jemput default' });
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const metrics = [
    { icon: Zap, label: 'Total Poin', value: '400', unit: 'pts', color: '#D97706', bg: 'rgba(254,193,40,0.12)' },
    { icon: Recycle, label: 'Plastik Didaur Ulang', value: '12.4', unit: 'kg', color: '#006837', bg: 'rgba(0,104,55,0.12)' },
    { icon: Leaf, label: 'CO₂ Dicegah', value: '8.7', unit: 'kg', color: '#2196F3', bg: 'rgba(33,150,243,0.12)' },
    { icon: TrendingUp, label: 'Transaksi', value: '23', unit: 'x', color: '#9C27B0', bg: 'rgba(156,39,176,0.12)' },
  ];

  return (
    <div className="flex flex-col w-full min-h-screen bg-[#F0F4F1]" style={{ fontFamily: 'Nunito, sans-serif' }}>
      {/* Header */}
      <div
        className="px-6 pt-12 pb-10 relative overflow-hidden"
        style={{ background: 'linear-gradient(150deg, #004d28 0%, #006837 55%, #1A7A42 100%)' }}
      >
        <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full opacity-10" style={{ background: 'rgba(255,255,255,0.3)' }} />
        <div className="absolute top-8 -right-4 w-32 h-32 rounded-full opacity-10" style={{ background: 'rgba(254,193,40,0.6)' }} />

        <div className="flex items-center justify-between mb-6 relative z-10">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/home')} className="w-9 h-9 rounded-full flex items-center justify-center" style={glassDark}>
              <ChevronLeft size={18} color="white" strokeWidth={2} />
            </button>
            <p style={{ color: 'white', fontSize: '17px', fontWeight: 800 }}>Profilku</p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => { setEditForm({ ...profile }); setShowEdit(true); }} className="w-9 h-9 rounded-full flex items-center justify-center" style={glassDark}>
              <Edit2 size={15} color="white" strokeWidth={2} />
            </button>
            <button onClick={handleLogout} className="w-9 h-9 rounded-full flex items-center justify-center" style={{ ...glassDark, border: '1px solid rgba(239,68,68,0.4)' }}>
              <LogOut size={15} color="#fca5a5" strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* Avatar + name */}
        <div className="flex flex-col items-center relative z-10">
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center mb-3"
            style={{ background: 'rgba(255,255,255,0.15)', border: '2px solid rgba(255,255,255,0.3)', backdropFilter: 'blur(8px)', boxShadow: '0 8px 32px rgba(0,0,0,0.2)' }}
          >
            <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ background: 'white' }}>
              <span style={{ fontSize: '30px', fontWeight: 900, color: '#006837', letterSpacing: '-1px' }}>{initials}</span>
            </div>
          </div>
          <p style={{ color: 'white', fontSize: '20px', fontWeight: 800, letterSpacing: '-0.3px' }}>{profile.name}</p>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '13px', marginTop: '2px' }}>{profile.email}</p>

          <div
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-full mt-2"
            style={{ background: 'rgba(254,193,40,0.25)', border: '1.5px solid rgba(254,193,40,0.5)', backdropFilter: 'blur(8px)' }}
          >
            <Award size={13} color="#FEC128" strokeWidth={2.5} />
            <span style={{ color: '#FEC128', fontSize: '12px', fontWeight: 800 }}>Eco Warrior</span>
            {profile.status && (
              <>
                <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '12px' }}>·</span>
                <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '11px', fontWeight: 600 }}>{statusLabels[profile.status] || profile.status}</span>
              </>
            )}
          </div>

          {/* Address badge */}
          {profile.address && (
            <div className="flex items-center gap-1.5 mt-2 px-3 py-1 rounded-full" style={glassDark}>
              <span style={{ fontSize: '10px' }}>📍</span>
              <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '11px', fontWeight: 600 }} className="truncate max-w-[220px]">{profile.address}</span>
            </div>
          )}

          {/* Mini stats */}
          <div className="flex gap-3 mt-4">
            {[{ val: '12.4 kg', label: 'Plastik' }, { val: '400 pts', label: 'Poin' }, { val: '23x', label: 'Setor' }].map((s, i) => (
              <div key={i} className="flex flex-col items-center px-4 py-2 rounded-2xl" style={glassDark}>
                <span style={{ color: 'white', fontSize: '15px', fontWeight: 800 }}>{s.val}</span>
                <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '10px', fontWeight: 600 }}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-4 pt-4 pb-24 overflow-y-auto flex flex-col gap-4">

        {/* Dampak Sosial — UMKM & Komunitas */}
        <div className="rounded-3xl p-4 relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #004d28 0%, #006837 100%)' }}>
          <div className="absolute inset-0 opacity-10"
            style={{ background: 'radial-gradient(circle at 90% 0%, #FEC128, transparent 60%)' }} />
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '4px', position: 'relative', zIndex: 1 }}>
            Dampak Sosialmu untuk Bali
          </p>
          <p style={{ color: 'white', fontSize: '14px', fontWeight: 800, marginBottom: '14px', position: 'relative', zIndex: 1 }}>
            Kontribusimu nyata dirasakan sesama 🙌
          </p>
          <div className="grid grid-cols-2 gap-2 relative z-10">
            {socialImpact.map((s, i) => (
              <div key={i} className="rounded-2xl p-3" style={glassDark}>
                <div className="flex items-center gap-2 mb-1">
                  <span style={{ fontSize: '16px' }}>{s.emoji}</span>
                  <span style={{ color: '#FEC128', fontSize: '17px', fontWeight: 900, lineHeight: 1 }}>{s.val}</span>
                </div>
                <p style={{ color: 'white', fontSize: '11px', fontWeight: 800 }}>{s.label}</p>
                <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '9px', fontWeight: 500, marginTop: '1px' }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Metrics grid */}
        <div className="grid grid-cols-2 gap-3">
          {metrics.map((m, i) => {
            const Icon = m.icon;
            return (
              <div key={i} className="rounded-2xl p-4 flex flex-col gap-2" style={glassLight}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: m.bg, border: `1px solid ${m.color}20` }}>
                  <Icon size={20} color={m.color} strokeWidth={1.8} />
                </div>
                <div>
                  <p style={{ fontSize: '23px', fontWeight: 900, color: '#1A1A1A', lineHeight: 1.1, letterSpacing: '-0.5px' }}>
                    {m.value}<span style={{ fontSize: '12px', fontWeight: 400, color: '#9CA3AF', marginLeft: '3px' }}>{m.unit}</span>
                  </p>
                  <p style={{ fontSize: '11px', color: '#9CA3AF', marginTop: '3px', fontWeight: 600 }}>{m.label}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Chart */}
        <div className="rounded-3xl p-4" style={glassLight}>
          <p style={{ fontSize: '15px', fontWeight: 800, color: '#1A1A1A', marginBottom: '16px', letterSpacing: '-0.2px' }}>Plastik Disetor 7 Hari Terakhir</p>
          <ResponsiveContainer width="100%" height={140}>
            <BarChart data={chartData} margin={{ top: 0, right: 0, left: -24, bottom: 0 }}>
              <XAxis dataKey="day" tick={{ fontSize: 11, fontFamily: 'Nunito, sans-serif', fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fontFamily: 'Nunito, sans-serif', fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,104,55,0.05)', radius: 6 }} />
              <Bar dataKey="kg" radius={[8, 8, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={index} fill={entry.kg === Math.max(...chartData.map(d => d.kg)) ? '#006837' : 'rgba(0,104,55,0.2)'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <p style={{ fontSize: '11px', color: '#9CA3AF', textAlign: 'center', marginTop: '4px', fontWeight: 600 }}>kg plastik daur ulang</p>
        </div>

        {/* Activity log */}
        <div className="rounded-3xl p-4" style={glassLight}>
          <p style={{ fontSize: '15px', fontWeight: 800, color: '#1A1A1A', marginBottom: '12px', letterSpacing: '-0.2px' }}>Riwayat Aktivitas</p>
          <div className="flex flex-col gap-1">
            {activityLog.map((log, i) => (
              <div key={log.id} className="flex items-center gap-3 py-2.5 px-3 rounded-2xl" style={{ background: i % 2 === 0 ? 'rgba(0,0,0,0.02)' : 'transparent' }}>
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: log.type === 'deposit' ? 'rgba(0,104,55,0.1)' : 'rgba(245,158,11,0.1)', border: log.type === 'deposit' ? '1px solid rgba(0,104,55,0.2)' : '1px solid rgba(245,158,11,0.2)' }}>
                  {log.type === 'deposit' ? <CheckCircle size={16} color="#006837" strokeWidth={2} /> : <Clock size={16} color="#F59E0B" strokeWidth={2} />}
                </div>
                <div className="flex-1 min-w-0">
                  <p style={{ fontSize: '13px', fontWeight: 700, color: '#1A1A1A' }} className="truncate">{log.action}</p>
                  <p style={{ fontSize: '11px', color: '#9CA3AF', fontWeight: 500 }}>{log.time}</p>
                </div>
                <span className="px-2.5 py-1 rounded-full" style={{ fontSize: '12px', fontWeight: 800, color: log.type === 'deposit' ? '#006837' : '#EF4444', background: log.type === 'deposit' ? 'rgba(0,104,55,0.1)' : 'rgba(239,68,68,0.1)' }}>
                  {log.points}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Share button */}
        <button
          onClick={() => toast.success('Dampak plastikmu dibagikan!', { description: 'Inspirasi temanmu untuk ikut mendaur ulang' })}
          className="w-full h-14 rounded-2xl flex items-center justify-center gap-3"
          style={{ background: 'linear-gradient(135deg, #006837, #1A7A42)', boxShadow: '0 8px 32px rgba(0,104,55,0.35)' }}
        >
          <Share2 size={18} color="white" strokeWidth={2} />
          <span style={{ color: 'white', fontSize: '15px', fontWeight: 800, letterSpacing: '-0.2px' }}>Bagikan Dampak Plastikku</span>
        </button>
      </div>

      {/* Edit Profile Bottom Sheet */}
      {showEdit && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end" style={{ fontFamily: 'Nunito, sans-serif' }}>
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowEdit(false)} />
          <div className="relative rounded-t-3xl px-6 pt-5 pb-10 overflow-y-auto bg-white" style={{ maxHeight: '90vh' }}>
            <div className="flex items-center justify-between mb-5">
              <p style={{ fontSize: '17px', fontWeight: 800, color: '#1A1A1A' }}>Edit Profil</p>
              <button onClick={() => setShowEdit(false)} className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: '#F3F4F6' }}>
                <X size={16} color="#374151" />
              </button>
            </div>

            <div className="flex flex-col gap-4">
              {/* Name */}
              {[
                { key: 'name', label: '👤 Nama Lengkap', placeholder: 'Nama lengkap', type: 'text' },
                { key: 'email', label: '📧 Email', placeholder: 'email@kamu.com', type: 'email' },
                { key: 'phone', label: '📱 Nomor HP', placeholder: '08xxxxxxxxxx', type: 'tel' },
                { key: 'birthdate', label: '🎂 Tanggal Lahir', placeholder: '', type: 'date' },
              ].map(field => (
                <div key={field.key}>
                  <label style={{ fontSize: '13px', fontWeight: 700, color: '#374151', display: 'block', marginBottom: '6px' }}>{field.label}</label>
                  <input
                    type={field.type}
                    className="w-full rounded-2xl px-4 h-[50px] outline-none"
                    placeholder={field.placeholder}
                    value={editForm[field.key as keyof typeof editForm]}
                    onChange={e => setEditForm(f => ({ ...f, [field.key]: e.target.value }))}
                    style={{ background: '#F5F7F4', fontSize: '14px', fontFamily: 'Nunito, sans-serif', color: '#1A1A1A', border: '1.5px solid #E5E7EB' }}
                  />
                </div>
              ))}

              {/* Status */}
              <div>
                <label style={{ fontSize: '13px', fontWeight: 700, color: '#374151', display: 'block', marginBottom: '8px' }}>💼 Status</label>
                <div className="flex flex-wrap gap-2">
                  {statusOptions.map(opt => (
                    <button
                      key={opt.value}
                      onClick={() => setEditForm(f => ({ ...f, status: opt.value }))}
                      className="px-3 py-2 rounded-xl"
                      style={{ background: editForm.status === opt.value ? '#006837' : '#F5F7F4', color: editForm.status === opt.value ? 'white' : '#374151', fontSize: '12px', fontWeight: 700, border: editForm.status === opt.value ? 'none' : '1px solid #E5E7EB' }}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Address — titik jemput */}
              <div>
                <label style={{ fontSize: '13px', fontWeight: 700, color: '#374151', display: 'block', marginBottom: '6px' }}>
                  📍 Alamat Utama
                  <span style={{ color: '#006837', fontWeight: 600, marginLeft: '6px', fontSize: '11px' }}>→ dipakai sebagai titik jemput default</span>
                </label>
                <textarea
                  className="w-full rounded-2xl px-4 py-3 outline-none resize-none"
                  rows={3}
                  placeholder="Jl. Nama Jalan No.X, Kelurahan, Kota, Provinsi..."
                  value={editForm.address}
                  onChange={e => setEditForm(f => ({ ...f, address: e.target.value }))}
                  style={{ background: '#F5F7F4', fontSize: '14px', fontFamily: 'Nunito, sans-serif', color: '#1A1A1A', border: '1.5px solid #E5E7EB' }}
                />
                <p style={{ fontSize: '11px', color: '#9CA3AF', marginTop: '4px' }}>Alamat ini akan otomatis terisi di form jadwal pickup dan request driver.</p>
              </div>

              <button
                onClick={handleSave}
                className="w-full h-14 rounded-2xl flex items-center justify-center gap-2"
                style={{ background: 'linear-gradient(135deg, #006837, #1A7A42)', boxShadow: '0 6px 24px rgba(0,104,55,0.35)' }}
              >
                <Save size={18} color="white" strokeWidth={2} />
                <span style={{ color: 'white', fontSize: '15px', fontWeight: 800 }}>Simpan Perubahan</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <NavBar />
    </div>
  );
}
