import { useState, useCallback, useEffect } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { useNavigate } from 'react-router';
import imgLogo from '../../../imports/Logo_Kembali.png';

const slides = [
  {
    img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
    emoji: '🏪',
    tag: 'Dukung UMKM Lokal',
    title: 'Plastikmu,\nRezeki Mereka',
    description: 'Setiap botol plastik yang kamu setor dikonversi menjadi poin yang bisa kamu belanjakan di UMKM lokal Bali — warung, pengrajin, hingga layanan eco-friendly.',
    accent: '#FEC128',
    stat: { value: '8+', label: 'UMKM mitra aktif' },
  },
  {
    img: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
    emoji: '🔄',
    tag: 'Ekonomi Berputar',
    title: 'Satu Aksi,\nSeribu Manfaat',
    description: 'Plastikmu didaur ulang → lingkungan bersih → UMKM berkembang → lapangan kerja tercipta → komunitas sejahtera. Satu langkahmu menggerakkan semua.',
    accent: '#22c55e',
    stat: { value: '23T+', label: 'nilai UMKM Indonesia' },
  },
  {
    img: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
    emoji: '🤝',
    tag: 'Tolong Menolong',
    title: 'Bersama Kita\nBisa Lebih',
    description: 'Dari panti asuhan hingga ibu pengrajin daur ulang — sebagian hasil ekosistem KemBali langsung menyentuh mereka yang membutuhkan di komunitas Bali.',
    accent: '#F59E0B',
    stat: { value: '500+', label: 'warga sudah bergabung' },
  },
];

export function Onboarding() {
  const navigate = useNavigate();
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on('select', onSelect);
    onSelect();
    return () => { emblaApi.off('select', onSelect); };
  }, [emblaApi, onSelect]);

  return (
    <div className="flex flex-col w-full min-h-screen" style={{ fontFamily: 'Nunito, sans-serif', background: '#F0F4F1' }}>

      {/* ── Hero Section — Glass ─────────────────────────── */}
      <div
        className="relative overflow-hidden flex flex-col items-center pt-12 pb-5"
        style={{
          background: 'rgba(255,255,255,0.82)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          borderBottom: '1px solid rgba(255,255,255,0.9)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.06)',
        }}
      >
        {/* Soft ambient blobs */}
        <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full pointer-events-none opacity-30"
          style={{ background: 'radial-gradient(circle, rgba(0,104,55,0.18), transparent 70%)' }} />
        <div className="absolute -bottom-8 -left-8 w-44 h-44 rounded-full pointer-events-none opacity-25"
          style={{ background: 'radial-gradient(circle, rgba(254,193,40,0.25), transparent 70%)' }} />

        {/* Status bar */}
        <div className="flex items-center justify-between w-full px-6 mb-4 relative z-10">
          <span style={{ fontFamily: 'Roboto, sans-serif', fontSize: '15px', color: '#374151', fontWeight: 400 }}>
            {new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
          </span>
          <div className="flex gap-[2px] items-end h-3">
            {[3, 5, 7, 9].map((h, i) => (
              <div key={i} className="w-[3px] rounded-sm" style={{ height: `${h}px`, background: '#374151' }} />
            ))}
          </div>
        </div>

        {/* Logo */}
        <div className="relative z-10 flex flex-col items-center mb-4 px-6 w-full">
          <img
            src={imgLogo}
            alt="KemBali"
            className="object-contain mb-3"
            style={{ height: '80px', maxWidth: '280px', filter: 'drop-shadow(0 2px 10px rgba(0,104,55,0.18))' }}
          />
          <div
            className="flex items-center gap-2 px-4 py-1.5 rounded-full"
            style={{ background: 'rgba(0,104,55,0.08)', border: '1px solid rgba(0,104,55,0.18)' }}
          >
            <span style={{ fontSize: '11px', color: '#006837', fontWeight: 800, letterSpacing: '0.5px' }}>
              ✦ Turning Waste into Local Growth
            </span>
          </div>
        </div>

        {/* Impact counters strip */}
        <div className="flex gap-3 w-full px-6 relative z-10">
          {[
            { val: '12.4 ton', label: 'Plastik didaur ulang', color: '#006837' },
            { val: '8 UMKM', label: 'Mitra aktif', color: '#D97706' },
            { val: '500+', label: 'Warga bergabung', color: '#2196F3' },
          ].map((s, i) => (
            <div key={i} className="flex-1 flex flex-col items-center py-2.5 rounded-2xl"
              style={{ background: 'rgba(255,255,255,0.7)', border: '1px solid rgba(255,255,255,0.9)', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
              <span style={{ color: s.color, fontSize: '13px', fontWeight: 900 }}>{s.val}</span>
              <span style={{ color: '#9CA3AF', fontSize: '9px', fontWeight: 600, textAlign: 'center', marginTop: '1px' }}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── 3-Card Carousel ───────────────────────────────── */}
      <div className="px-4 pt-4 flex-1">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {slides.map((slide, i) => (
              <div key={i} className="flex-[0_0_100%] px-1">
                <div className="rounded-3xl overflow-hidden"
                  style={{ background: 'rgba(255,255,255,0.88)', border: '1px solid rgba(255,255,255,0.95)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', boxShadow: '0 8px 32px rgba(0,0,0,0.08)' }}>
                  {/* Image */}
                  <div className="h-40 overflow-hidden relative">
                    <img src={slide.img} alt={slide.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 55%)' }} />

                    {/* Tag */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1.5 rounded-full"
                      style={{ background: 'rgba(0,0,0,0.35)', backdropFilter: 'blur(8px)' }}>
                      <span style={{ fontSize: '14px' }}>{slide.emoji}</span>
                      <span style={{ fontSize: '11px', color: 'white', fontWeight: 800 }}>{slide.tag}</span>
                    </div>

                    {/* Stat badge */}
                    <div className="absolute bottom-3 right-3 flex flex-col items-end">
                      <span style={{ fontSize: '20px', fontWeight: 900, color: slide.accent, lineHeight: 1, textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>{slide.stat.value}</span>
                      <span style={{ fontSize: '9px', color: 'rgba(255,255,255,0.8)', fontWeight: 700 }}>{slide.stat.label}</span>
                    </div>
                  </div>

                  {/* Text */}
                  <div className="p-4">
                    <p style={{ fontSize: '20px', fontWeight: 900, color: '#1A1A1A', lineHeight: '26px', letterSpacing: '-0.4px', marginBottom: '8px', whiteSpace: 'pre-line' }}>
                      {slide.title}
                    </p>
                    <p style={{ fontSize: '13px', color: '#6B7280', lineHeight: '20px' }}>
                      {slide.description}
                    </p>
                    <div className="mt-3 h-1 w-12 rounded-full" style={{ background: slide.accent }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="flex items-center justify-center gap-2 mt-4">
          {slides.map((slide, i) => (
            <button key={i} onClick={() => emblaApi?.scrollTo(i)} className="rounded-full transition-all"
              style={{ width: selectedIndex === i ? '28px' : '8px', height: '8px', background: selectedIndex === i ? slide.accent : 'rgba(0,0,0,0.15)', boxShadow: selectedIndex === i ? `0 2px 8px ${slide.accent}60` : 'none' }} />
          ))}
        </div>
      </div>

      {/* ── CTA Buttons ───────────────────────────────────── */}
      <div className="px-6 pt-4 pb-8 flex flex-col gap-3"
        style={{ background: 'rgba(255,255,255,0.65)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)', borderTop: '1px solid rgba(255,255,255,0.8)' }}>
        <button
          onClick={() => navigate('/login')}
          className="w-full h-14 rounded-2xl flex items-center justify-center active:scale-95 transition-transform"
          style={{ background: 'linear-gradient(135deg, #006837, #1A7A42)', boxShadow: '0 8px 24px rgba(0,104,55,0.35), inset 0 1px 0 rgba(255,255,255,0.2)' }}>
          <span style={{ color: 'white', fontSize: '16px', fontWeight: 800 }}>Bergabung & Mulai Bergerak</span>
        </button>
        <button
          onClick={() => navigate('/register')}
          className="w-full h-12 rounded-2xl flex items-center justify-center active:scale-95 transition-transform"
          style={{ background: 'rgba(255,255,255,0.85)', border: '1.5px solid rgba(0,104,55,0.35)', boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}>
          <span style={{ color: '#006837', fontSize: '14px', fontWeight: 800 }}>Daftar Akun Baru — Gratis</span>
        </button>
        <p className="text-center" style={{ fontSize: '11px', color: '#9CA3AF', lineHeight: '17px' }}>
          Setiap aksi kecilmu memberi dampak besar bagi UMKM & komunitas Bali 🌿
        </p>
      </div>
    </div>
  );
}
