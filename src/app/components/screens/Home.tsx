import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Bell, Gift, BookOpen, Car, Users, ChevronRight, Leaf, X, Search, QrCode, MapPin, CalendarDays, Recycle, TrendingUp, Heart, Star, HandHeart } from 'lucide-react';
import { NavBar } from '../NavBar';
const imgArticle1 = 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600';
const imgArticle2 = 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600';
const imgArticle3 = 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600';

const glassDark = { background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.22)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)' };
const glassLight = { background: 'rgba(255,255,255,0.82)', border: '1px solid rgba(255,255,255,0.95)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)', boxShadow: '0 4px 24px rgba(0,0,0,0.07)' };

const quickActions = [
  { icon: Gift, label: 'Dukung\nUMKM', color: 'rgba(0,104,55,0.15)', iconColor: '#006837', path: '/redeem' },
  { icon: BookOpen, label: 'Cerita\nUMKM', color: 'rgba(245,158,11,0.15)', iconColor: '#F59E0B', path: '/blog' },
  { icon: Car, label: 'Jemput\nPlastik', color: 'rgba(33,150,243,0.15)', iconColor: '#2196F3', path: '/driver' },
  { icon: Users, label: 'Mitra\nKita', color: 'rgba(254,193,40,0.15)', iconColor: '#D97706', path: '/partners' },
];

const articles = [
  { img: imgArticle1, title: 'Warung Bu Wayan Bertahan Berkat KemBali', subtitle: 'Omzet naik 30% setelah bergabung sebagai mitra', category: 'Kisah UMKM', hot: true },
  { img: imgArticle2, title: 'Plastikmu Biayai Pendidikan Mereka', subtitle: 'Dana dari daur ulang untuk panti asuhan Bali', category: 'Dampak Sosial', hot: false },
  { img: imgArticle3, title: 'Ekosistem yang Saling Menguntungkan', subtitle: 'Mengapa circular economy penting untuk Bali', category: 'Edukasi', hot: false },
];

const notifications = [
  { id: 1, icon: '🏪', title: 'Warung Bu Wayan berterima kasih!', desc: 'Voucher kamu membantu omzet mereka hari ini', time: '1 jam lalu', read: false },
  { id: 2, icon: '♻️', title: 'Plastik PET 0.5 kg berhasil disetor', desc: '+15 poin · Membantu 1 UMKM hari ini', time: '3 jam lalu', read: false },
  { id: 3, icon: '🤝', title: 'Milestone! 5 UMKM sudah kamu dukung', desc: 'Kamu adalah pahlawan ekosistem lokal Bali!', time: 'Kemarin', read: true },
  { id: 4, icon: '🏠', title: 'Donasi poinmu sampai ke panti asuhan', desc: 'Rp 12.000 disalurkan ke Dharma Bhakti Bali', time: '2 hari lalu', read: true },
];

const allFeatures = [
  { icon: MapPin, label: 'Temukan KemBali Box', desc: 'Lokasi tempat setor plastik terdekat', path: '/map', color: '#006837' },
  { icon: QrCode, label: 'Scan & Setor Plastik', desc: 'Dapatkan poin, dukung UMKM', path: '/scan', color: '#1A7A42' },
  { icon: Gift, label: 'Tukar Poin ke UMKM', desc: 'Belanja di mitra lokal Bali', path: '/redeem', color: '#F59E0B' },
  { icon: Users, label: 'Mitra UMKM & Organisasi', desc: '8 UMKM + 6 pengelola sampah', path: '/partners', color: '#D97706' },
  { icon: BookOpen, label: 'Kisah & Edukasi', desc: 'Cerita UMKM dan dampak nyata', path: '/blog', color: '#0EA5E9' },
  { icon: Car, label: 'Jemput Plastikku', desc: 'Driver ke rumahmu, poin untukmu', path: '/driver', color: '#6366F1' },
  { icon: CalendarDays, label: 'Jadwal Pickup', desc: 'Atur jadwal setor plastik', path: '/schedule', color: '#EC4899' },
  { icon: Recycle, label: 'Dampak Sosialku', desc: 'Statistik kontribusimu untuk Bali', path: '/profile', color: '#14B8A6' },
];

function getGreeting() {
  const h = new Date().getHours();
  if (h < 11) return 'Selamat Pagi';
  if (h < 15) return 'Selamat Siang';
  if (h < 19) return 'Selamat Sore';
  return 'Selamat Malam';
}

function getMotivation() {
  const msgs = [
    'Ayo terus gerakkan ekonomi lokal Bali!',
    'Aksimu hari ini berarti bagi sesama!',
    'Bersama kita bisa lebih banyak bergerak!',
    'Plastikmu adalah harapan UMKM Bali!',
    'Terus bergerak, terus berbagi manfaat!',
  ];
  return msgs[new Date().getDay() % msgs.length];
}

export function Home() {
  const navigate = useNavigate();
  const userName = localStorage.getItem('kembali_user') || 'User';
  const [points, setPoints] = useState(parseInt(localStorage.getItem('kembali_points') || '400'));
  const [displayPoints, setDisplayPoints] = useState(0);
  const [showNotif, setShowNotif] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [notifList, setNotifList] = useState(notifications);
  const unreadCount = notifList.filter(n => !n.read).length;

  const myVouchers: { merchant: string }[] = JSON.parse(localStorage.getItem('kembali_my_vouchers') || '[]');
  const umkmSupported = new Set(myVouchers.map(v => v.merchant)).size;
  const plasticKg = 12.4;
  const peopleHelped = Math.floor(umkmSupported * 4 + 3);

  useEffect(() => {
    const duration = 1400;
    const steps = 70;
    const inc = points / steps;
    let cur = 0;
    const t = setInterval(() => {
      cur += inc;
      if (cur >= points) { setDisplayPoints(points); clearInterval(t); }
      else setDisplayPoints(Math.floor(cur));
    }, duration / steps);
    return () => clearInterval(t);
  }, [points]);

  const circumference = 2 * Math.PI * 36;
  const strokeDashoffset = circumference * (1 - points / 1000);
  const filteredFeatures = allFeatures.filter(f =>
    searchQuery === '' || f.label.toLowerCase().includes(searchQuery.toLowerCase()) || f.desc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col w-full min-h-screen bg-[#F0F4F1]" style={{ fontFamily: 'Nunito, sans-serif' }}>

      {/* ── Header ──────────────────────────────────────── */}
      <div className="px-6 pt-10 pb-8 relative overflow-hidden"
        style={{ background: 'linear-gradient(150deg, #004d28 0%, #006837 50%, #1A7A42 100%)' }}>
        <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full opacity-10" style={{ background: 'rgba(255,255,255,0.3)' }} />
        <div className="absolute top-6 -right-6 w-28 h-28 rounded-full opacity-8" style={{ background: 'rgba(254,193,40,0.4)' }} />

        {/* Status bar */}
        <div className="flex items-center justify-between mb-4 relative z-10">
          <span style={{ fontFamily: 'Roboto, sans-serif', fontSize: '15px', color: 'rgba(255,255,255,0.7)', fontWeight: 400 }}>
            {new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
          </span>
          <div className="flex items-center gap-2">
            <button onClick={() => setShowNotif(true)}
              className="w-9 h-9 rounded-full flex items-center justify-center relative active:scale-90 transition-transform" style={glassDark}>
              <Bell size={16} color="white" strokeWidth={1.8} />
              {unreadCount > 0 && (
                <div className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full flex items-center justify-center" style={{ background: '#EF4444' }}>
                  <span style={{ fontSize: '8px', color: 'white', fontWeight: 900 }}>{unreadCount}</span>
                </div>
              )}
            </button>
            <button onClick={() => navigate('/profile')}
              className="w-9 h-9 rounded-full flex items-center justify-center active:scale-90 transition-transform"
              style={{ background: 'linear-gradient(135deg, #FEC128, #F59E0B)', boxShadow: '0 3px 10px rgba(254,193,40,0.5)' }}>
              <span style={{ fontSize: '12px', fontWeight: 900, color: 'white' }}>
                {userName.split(' ').map((n: string) => n[0]).join('').slice(0, 2).toUpperCase()}
              </span>
            </button>
          </div>
        </div>

        {/* Greeting */}
        <div className="mb-4 relative z-10">
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '12px', fontWeight: 600, letterSpacing: '0.3px' }}>{getGreeting()},</p>
          <p style={{ color: 'white', fontSize: '20px', fontWeight: 900, letterSpacing: '-0.3px' }}>{userName} 👋</p>
          <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '12px', fontWeight: 500, marginTop: '2px' }}>{getMotivation()}</p>
          <p style={{ color: 'rgba(254,193,40,0.7)', fontSize: '10px', fontStyle: 'italic', fontWeight: 700, marginTop: '4px', letterSpacing: '0.3px' }}>
            ✦ Turning Waste into Local Growth
          </p>
        </div>

        {/* Points Card */}
        <div className="rounded-3xl p-4 relative z-10" style={glassDark}>
          <div className="flex items-center gap-4">
            {/* Progress ring */}
            <div className="relative flex-shrink-0" style={{ width: 76, height: 76 }}>
              <svg width="76" height="76" viewBox="0 0 76 76" className="-rotate-90">
                <circle cx="38" cy="38" r="33" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="6" />
                <circle cx="38" cy="38" r="33" fill="none" stroke="#FEC128" strokeWidth="6" strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 33}
                  strokeDashoffset={2 * Math.PI * 33 * (1 - points / 1000)}
                  style={{ filter: 'drop-shadow(0 0 5px rgba(254,193,40,0.7))', transition: 'stroke-dashoffset 1.4s ease' }} />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span style={{ fontSize: '15px', fontWeight: 900, color: 'white', lineHeight: 1 }}>{displayPoints}</span>
                <span style={{ fontSize: '8px', color: 'rgba(255,255,255,0.55)', fontWeight: 700 }}>pts</span>
              </div>
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.55)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Kontribusimu untuk UMKM Bali
              </p>
              <p style={{ fontSize: '24px', fontWeight: 900, color: 'white', lineHeight: 1.15, letterSpacing: '-0.5px' }}>
                {displayPoints} <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', fontWeight: 400 }}>poin</span>
              </p>
              <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                <div className="inline-flex items-center px-2 py-0.5 rounded-full"
                  style={{ background: 'rgba(254,193,40,0.2)', border: '1px solid rgba(254,193,40,0.4)' }}>
                  <span style={{ fontSize: '10px', color: '#FEC128', fontWeight: 700 }}>≈ Rp {(points * 100).toLocaleString('id-ID')}</span>
                </div>
                <div className="inline-flex items-center px-2 py-0.5 rounded-full"
                  style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)' }}>
                  <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.6)', fontWeight: 600 }}>12.4 kg plastik</span>
                </div>
              </div>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-3 mb-3">
            <div className="flex justify-between mb-1">
              <span style={{ fontSize: '9px', color: 'rgba(255,255,255,0.45)', fontWeight: 600 }}>Progress ke level berikutnya</span>
              <span style={{ fontSize: '9px', color: 'rgba(255,255,255,0.45)', fontWeight: 600 }}>{points}/1000 pts</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.12)' }}>
              <div className="h-full rounded-full" style={{ width: `${(points / 1000) * 100}%`, background: 'linear-gradient(90deg, #FEC128, #F59E0B)', transition: 'width 1.4s ease', boxShadow: '0 0 6px rgba(254,193,40,0.5)' }} />
            </div>
          </div>

          <button onClick={() => navigate('/redeem')}
            className="w-full h-11 rounded-2xl flex items-center justify-center gap-2 active:scale-95 transition-transform"
            style={{ background: 'linear-gradient(135deg, #FEC128, #F59E0B)', boxShadow: '0 4px 16px rgba(254,193,40,0.35)' }}>
            <HandHeart size={15} color="white" strokeWidth={2.5} />
            <span style={{ color: 'white', fontSize: '14px', fontWeight: 800 }}>Dukung UMKM Lokal Bali</span>
          </button>
        </div>
      </div>

      {/* ── Body ────────────────────────────────────────── */}
      <div className="flex-1 px-4 pt-4 pb-24 flex flex-col gap-4">

        {/* Search + Scan CTA */}
        <div className="flex gap-3">
          <button onClick={() => setShowSearch(true)}
            className="flex-1 h-11 rounded-2xl flex items-center justify-center gap-2 active:scale-95 transition-transform" style={glassLight}>
            <div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: 'rgba(0,104,55,0.12)' }}>
              <Search size={13} color="#006837" strokeWidth={2.5} />
            </div>
            <span style={{ fontSize: '13px', fontWeight: 700, color: '#1A1A1A' }}>Cari Fitur</span>
          </button>
          <button onClick={() => navigate('/scan')}
            className="flex-1 h-11 rounded-2xl flex items-center justify-center gap-2 active:scale-95 transition-transform"
            style={{ background: 'linear-gradient(135deg, #006837, #1A7A42)', boxShadow: '0 4px 14px rgba(0,104,55,0.35)' }}>
            <QrCode size={14} color="white" strokeWidth={2.5} />
            <span style={{ fontSize: '13px', fontWeight: 800, color: 'white' }}>Setor Plastik</span>
          </button>
        </div>

        {/* Quick Actions */}
        <div className="rounded-3xl p-4" style={glassLight}>
          <p style={{ fontSize: '11px', fontWeight: 800, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: '12px' }}>Aksi Cepat</p>
          <div className="grid grid-cols-4 gap-2">
            {quickActions.map((action, i) => {
              const Icon = action.icon;
              return (
                <button key={i} onClick={() => navigate(action.path)}
                  className="flex flex-col items-center gap-2 active:scale-90 transition-transform">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
                    style={{ background: action.color, border: '1px solid rgba(255,255,255,0.7)', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                    <Icon size={21} color={action.iconColor} strokeWidth={1.8} />
                  </div>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: '#374151', textAlign: 'center', lineHeight: '14px' }}>
                    {action.label.split('\n').map((line, j) => (
                      <span key={j}>{line}{j === 0 && action.label.includes('\n') ? <br /> : null}</span>
                    ))}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Dampak Sosialmu ─────────────────────────── */}
        <div className="rounded-3xl p-4 relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #004d28 0%, #006837 100%)' }}>
          <div className="absolute inset-0 opacity-10"
            style={{ background: 'radial-gradient(circle at 90% 10%, #FEC128, transparent 60%)' }} />

          <div className="flex items-center justify-between mb-3 relative z-10">
            <div>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Dampak Sosialmu Bulan Ini</p>
              <p style={{ color: 'white', fontSize: '15px', fontWeight: 800, marginTop: '1px' }}>Kamu sudah menggerakkan ekosistem! 🙌</p>
            </div>
            <button onClick={() => navigate('/profile')}
              className="px-3 py-1.5 rounded-full active:scale-90 transition-transform" style={glassDark}>
              <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '11px', fontWeight: 700 }}>Detail →</span>
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2 relative z-10">
            {[
              { icon: '🏪', val: `${Math.max(umkmSupported, 3)}`, label: 'UMKM\ndidukung' },
              { icon: '👥', val: `${Math.max(peopleHelped, 15)}`, label: 'Orang\nterbantu' },
              { icon: '♻️', val: `${plasticKg} kg`, label: 'Plastik\ndiselamatkan' },
            ].map((s, i) => (
              <div key={i} className="flex flex-col items-center py-3 rounded-2xl" style={glassDark}>
                <span style={{ fontSize: '18px', marginBottom: '3px' }}>{s.icon}</span>
                <span style={{ color: '#FEC128', fontSize: '16px', fontWeight: 900, lineHeight: 1 }}>{s.val}</span>
                <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '9px', fontWeight: 600, textAlign: 'center', lineHeight: '13px', marginTop: '3px', whiteSpace: 'pre-line' }}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quote Banner */}
        <div className="rounded-3xl p-4 relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #FFF8E1, #FEF3C7)', border: '1px solid rgba(254,193,40,0.35)' }}>
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: '#FEC128', boxShadow: '0 4px 12px rgba(254,193,40,0.35)' }}>
              <Leaf size={18} color="white" strokeWidth={1.8} />
            </div>
            <div>
              <p style={{ color: '#92400E', fontSize: '13px', fontStyle: 'italic', fontWeight: 700, lineHeight: '20px' }}>
                "Ketika kamu mendaur ulang plastik, bukan hanya bumi yang tersenyum — tapi juga ibu pengrajin, pemilik warung, dan anak-anak panti di Bali."
              </p>
              <p style={{ color: '#B45309', fontSize: '11px', fontWeight: 700, marginTop: '6px' }}>— Tim KemBali</p>
            </div>
          </div>
        </div>

        {/* UMKM Mitra Preview */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <div>
              <p style={{ fontSize: '15px', fontWeight: 800, color: '#1A1A1A', letterSpacing: '-0.2px' }}>UMKM yang Butuh Dukunganmu</p>
              <p style={{ fontSize: '11px', color: '#9CA3AF', marginTop: '1px' }}>Tukar poinmu, bangkitkan mereka</p>
            </div>
            <button onClick={() => navigate('/partners')} className="flex items-center gap-1 active:opacity-70">
              <span style={{ fontSize: '12px', color: '#006837', fontWeight: 700 }}>Semua mitra</span>
              <ChevronRight size={14} color="#006837" />
            </button>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-1 -mx-4 px-4">
            {[
              { name: 'Warung Bu Wayan', cat: 'Kuliner · Seminyak', rating: '4.8', color: '#FFF8E1', ac: '#F59E0B', impact: '↑ Omzet 30%' },
              { name: 'Kopi Subak', cat: 'Kopi · Ubud', rating: '4.9', color: '#E8F5E9', ac: '#006837', impact: '12 Petani dibantu' },
              { name: 'Bali Eco Shop', cat: 'Belanja · Kuta', rating: '4.6', color: '#E3F2FD', ac: '#2196F3', impact: 'Produk ramah lingkungan' },
            ].map((u, i) => (
              <button key={i} onClick={() => navigate('/partners')}
                className="flex-shrink-0 rounded-2xl overflow-hidden text-left active:scale-95 transition-transform"
                style={{ ...glassLight, padding: 0, width: '160px' }}>
                <div className="h-20 flex items-center justify-center relative" style={{ background: u.color }}>
                  <div className="w-10 h-10 rounded-2xl flex items-center justify-center shadow-sm" style={{ background: u.ac }}>
                    <span style={{ color: 'white', fontSize: '18px', fontWeight: 900 }}>{u.name[0]}</span>
                  </div>
                  <div className="absolute top-2 right-2 flex items-center gap-0.5 px-1.5 py-0.5 rounded-full"
                    style={{ background: 'rgba(0,0,0,0.12)' }}>
                    <Star size={8} color="#FEC128" fill="#FEC128" />
                    <span style={{ fontSize: '9px', color: 'white', fontWeight: 800 }}>{u.rating}</span>
                  </div>
                </div>
                <div className="p-3">
                  <p style={{ fontSize: '13px', fontWeight: 800, color: '#1A1A1A' }}>{u.name}</p>
                  <p style={{ fontSize: '10px', color: '#9CA3AF' }}>{u.cat}</p>
                  <div className="mt-2 flex items-center gap-1 px-2 py-1 rounded-lg" style={{ background: 'rgba(0,104,55,0.08)' }}>
                    <TrendingUp size={9} color="#006837" />
                    <span style={{ fontSize: '10px', color: '#006837', fontWeight: 700 }}>{u.impact}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Stories / Blog */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <div>
              <p style={{ fontSize: '15px', fontWeight: 800, color: '#1A1A1A' }}>Kisah Nyata dari Komunitas</p>
              <p style={{ fontSize: '11px', color: '#9CA3AF', marginTop: '1px' }}>Dampak yang kamu dan sesama ciptakan</p>
            </div>
            <button onClick={() => navigate('/blog')} className="flex items-center gap-1 active:opacity-70">
              <span style={{ fontSize: '12px', color: '#006837', fontWeight: 700 }}>Semua</span>
              <ChevronRight size={14} color="#006837" />
            </button>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-1 -mx-4 px-4">
            {articles.map((a, i) => (
              <button key={i} onClick={() => navigate('/blog')}
                className="flex-shrink-0 rounded-2xl overflow-hidden text-left active:scale-95 transition-transform"
                style={{ ...glassLight, padding: 0, width: '172px' }}>
                <div className="h-28 overflow-hidden relative">
                  <img src={a.img} alt={a.title} className="w-full h-full object-cover" />
                  {a.hot && (
                    <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full"
                      style={{ background: '#EF4444', fontSize: '9px', color: 'white', fontWeight: 800 }}>
                      🔥 Populer
                    </div>
                  )}
                </div>
                <div className="p-3">
                  <span className="inline-block px-2 py-0.5 rounded-full mb-1"
                    style={{ background: 'rgba(0,104,55,0.1)', fontSize: '9px', color: '#006837', fontWeight: 800 }}>
                    {a.category}
                  </span>
                  <p style={{ fontSize: '12px', fontWeight: 800, color: '#1A1A1A', lineHeight: '16px' }}>{a.title}</p>
                  <p style={{ fontSize: '10px', color: '#9CA3AF', lineHeight: '14px', marginTop: '3px' }}>{a.subtitle}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Community CTA */}
        <button onClick={() => navigate('/partners')}
          className="rounded-3xl p-4 flex items-center gap-4 w-full text-left active:scale-95 transition-transform"
          style={{ background: 'linear-gradient(135deg, #FCE4EC, #FFF8E1)', border: '1px solid rgba(233,30,99,0.15)' }}>
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #E91E63, #F59E0B)', boxShadow: '0 4px 14px rgba(233,30,99,0.3)' }}>
            <Heart size={22} color="white" fill="white" strokeWidth={1} />
          </div>
          <div className="flex-1">
            <p style={{ fontSize: '14px', fontWeight: 900, color: '#1A1A1A' }}>Donasikan Poin untuk Sesama</p>
            <p style={{ fontSize: '12px', color: '#858585', lineHeight: '17px', marginTop: '2px' }}>
              Panti asuhan & komunitas rentan di Bali butuh dukunganmu
            </p>
          </div>
          <div className="px-3 py-2 rounded-xl" style={{ background: '#E91E63', boxShadow: '0 3px 10px rgba(233,30,99,0.3)' }}>
            <span style={{ color: 'white', fontSize: '12px', fontWeight: 800 }}>Donasi →</span>
          </div>
        </button>
      </div>

      {/* ── Notification Panel ───────────────────────────── */}
      {showNotif && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end" style={{ fontFamily: 'Nunito, sans-serif' }}>
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowNotif(false)} />
          <div className="relative bg-white rounded-t-3xl overflow-hidden" style={{ maxHeight: '75vh' }}>
            <div className="flex items-center justify-between px-5 pt-5 pb-4" style={{ borderBottom: '1px solid #F3F4F6' }}>
              <div>
                <p style={{ fontSize: '17px', fontWeight: 800, color: '#1A1A1A' }}>Notifikasi</p>
                {unreadCount > 0 && <p style={{ fontSize: '12px', color: '#006837', fontWeight: 700 }}>{unreadCount} update baru untukmu</p>}
              </div>
              <div className="flex items-center gap-3">
                <button onClick={() => setNotifList(n => n.map(x => ({ ...x, read: true })))}
                  style={{ fontSize: '12px', color: '#006837', fontWeight: 700 }}>Tandai semua</button>
                <button onClick={() => setShowNotif(false)}
                  className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: '#F3F4F6' }}>
                  <X size={15} color="#374151" />
                </button>
              </div>
            </div>
            <div className="overflow-y-auto" style={{ maxHeight: 'calc(75vh - 72px)' }}>
              {notifList.map(n => (
                <button key={n.id}
                  onClick={() => setNotifList(list => list.map(x => x.id === n.id ? { ...x, read: true } : x))}
                  className="flex items-start gap-3 px-5 py-4 w-full text-left"
                  style={{ borderBottom: '1px solid #F9FAFB', background: n.read ? 'white' : 'rgba(0,104,55,0.04)' }}>
                  <div className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 text-lg"
                    style={{ background: n.read ? '#F3F4F6' : 'rgba(0,104,55,0.1)' }}>
                    {n.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p style={{ fontSize: '13px', fontWeight: n.read ? 600 : 800, color: '#1A1A1A', lineHeight: '18px' }}>{n.title}</p>
                    <p style={{ fontSize: '11px', color: '#9CA3AF', marginTop: '2px' }}>{n.desc}</p>
                    <p style={{ fontSize: '10px', color: '#D1D5DB', marginTop: '4px' }}>{n.time}</p>
                  </div>
                  {!n.read && <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0" style={{ background: '#006837' }} />}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── Search Modal ─────────────────────────────────── */}
      {showSearch && (
        <div className="fixed inset-0 z-50 flex flex-col" style={{ fontFamily: 'Nunito, sans-serif', background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)' }}>
          <div className="flex-1" onClick={() => setShowSearch(false)} />
          <div className="bg-white rounded-t-3xl px-5 pt-5 pb-10" style={{ maxHeight: '80vh', overflowY: 'auto' }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex-1 flex items-center gap-2 rounded-2xl px-4 h-11" style={{ background: '#F5F7F4', border: '1.5px solid #E5E7EB' }}>
                <Search size={16} color="#9CA3AF" />
                <input autoFocus className="flex-1 bg-transparent outline-none"
                  placeholder="Cari fitur, UMKM, atau artikel..."
                  value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                  style={{ fontSize: '14px', fontFamily: 'Nunito, sans-serif', color: '#1A1A1A' }} />
              </div>
              <button onClick={() => { setShowSearch(false); setSearchQuery(''); }}
                style={{ fontSize: '13px', color: '#006837', fontWeight: 700 }}>Batal</button>
            </div>
            <p style={{ fontSize: '11px', color: '#9CA3AF', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '10px' }}>
              {searchQuery ? `${filteredFeatures.length} hasil` : 'Semua Fitur'}
            </p>
            <div className="flex flex-col gap-2">
              {filteredFeatures.map(f => {
                const Icon = f.icon;
                return (
                  <button key={f.path}
                    onClick={() => { setShowSearch(false); setSearchQuery(''); navigate(f.path); }}
                    className="flex items-center gap-3 p-3 rounded-2xl text-left active:scale-98 transition-transform"
                    style={{ background: '#F5F7F4' }}>
                    <div className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: `${f.color}15` }}>
                      <Icon size={20} color={f.color} strokeWidth={1.8} />
                    </div>
                    <div className="flex-1">
                      <p style={{ fontSize: '14px', fontWeight: 800, color: '#1A1A1A' }}>{f.label}</p>
                      <p style={{ fontSize: '12px', color: '#9CA3AF' }}>{f.desc}</p>
                    </div>
                    <ChevronRight size={16} color="#D1D5DB" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <NavBar />
    </div>
  );
}
