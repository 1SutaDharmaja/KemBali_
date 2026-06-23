import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Gift, MapPin, Heart, Star, X, CheckCircle, Clock, Ticket } from 'lucide-react';
import { NavBar } from '../NavBar';
import { toast } from 'sonner';
import confetti from 'canvas-confetti';

const glassDark = {
  background: 'rgba(255,255,255,0.12)',
  border: '1px solid rgba(255,255,255,0.2)',
  backdropFilter: 'blur(12px)',
  WebkitBackdropFilter: 'blur(12px)',
  boxShadow: '0 8px 32px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.2)',
};

const categories = ['Semua', 'Makanan', 'Belanja', 'Transport', 'Donasi'];

const vouchers = [
  { id: 1, merchant: 'Warung Bu Wayan', discount: 'Diskon 20%', points: 50, category: 'Makanan', color: '#FFF8E1', iconColor: '#F59E0B', nearby: true, rating: 4.8, desc: 'Diskon untuk semua menu makan siang & malam. Berlaku setiap hari termasuk akhir pekan.', address: 'Jl. Kayu Aya No.5, Seminyak', expires: '31 Jul 2025' },
  { id: 2, merchant: 'Bali Eco Shop', discount: 'Gratis Tas Belanja', points: 100, category: 'Belanja', color: '#E3F2FD', iconColor: '#2196F3', nearby: false, rating: 4.5, desc: 'Dapatkan tas kanvas eksklusif KemBali × Bali Eco Shop senilai Rp 85.000.', address: 'Jl. Legian No.88, Kuta', expires: '15 Aug 2025' },
  { id: 3, merchant: 'Go-Green Ride', discount: 'Rp 15.000 off', points: 75, category: 'Transport', color: '#E8F5E9', iconColor: '#006837', nearby: true, rating: 4.7, desc: 'Potongan tarif perjalanan sepeda listrik. Min. jarak 3 km. 1 kali penggunaan.', address: 'Pickup via app', expires: '30 Jun 2025' },
  { id: 4, merchant: 'Panti Asuhan Bali', discount: 'Donasi Plastikku', points: 200, category: 'Donasi', color: '#FCE4EC', iconColor: '#E91E63', nearby: false, rating: 5.0, desc: 'Donasikan poinmu untuk mendukung pendidikan anak-anak di Panti Asuhan Dharma Bhakti Bali.', address: 'Jl. Nangka No.12, Denpasar', expires: '31 Dec 2025' },
  { id: 5, merchant: 'Sari Rasa Kuta', discount: 'Buy 1 Get 1', points: 120, category: 'Makanan', color: '#FFF8E1', iconColor: '#F59E0B', nearby: true, rating: 4.6, desc: 'Beli 1 minuman signature, gratis 1 minuman yang sama. Berlaku 14:00–17:00.', address: 'Jl. Pantai Kuta No.22, Kuta', expires: '31 Jul 2025' },
  { id: 6, merchant: 'Bali Surf Gear', discount: 'Diskon 15%', points: 80, category: 'Belanja', color: '#E3F2FD', iconColor: '#0EA5E9', nearby: false, rating: 4.3, desc: 'Diskon 15% untuk semua produk surfing & outdoor. Tidak berlaku untuk item sale.', address: 'Jl. Batu Bolong No.99, Canggu', expires: '31 Aug 2025' },
];

function generateVoucherCode() {
  return 'KB-' + Math.random().toString(36).substr(2, 4).toUpperCase() + '-' + Math.floor(Math.random() * 9000 + 1000);
}

export function RedeemScreen() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [activeTab, setActiveTab] = useState<'voucher' | 'milik'>('voucher');
  const [selectedVoucher, setSelectedVoucher] = useState<typeof vouchers[0] | null>(null);
  const [points, setPoints] = useState(parseInt(localStorage.getItem('kembali_points') || '400'));
  const [claimedIds, setClaimedIds] = useState<number[]>(
    JSON.parse(localStorage.getItem('kembali_claimed_ids') || '[]')
  );
  const [myVouchers, setMyVouchers] = useState<{ id: string; merchant: string; discount: string; code: string; expires: string; used: boolean; color: string; iconColor: string }[]>(
    JSON.parse(localStorage.getItem('kembali_my_vouchers') || '[]')
  );

  const filtered = vouchers.filter(v => activeCategory === 'Semua' || v.category === activeCategory);

  const handleRedeem = (voucher: typeof vouchers[0]) => {
    if (claimedIds.includes(voucher.id)) { toast.info('Voucher ini sudah kamu tukar'); setSelectedVoucher(null); return; }
    if (points < voucher.points) { toast.error('Poin tidak cukup', { description: `Butuh ${voucher.points} poin, kamu punya ${points} poin` }); return; }

    const newPoints = points - voucher.points;
    const code = generateVoucherCode();
    const newVoucher = { id: Date.now().toString(), merchant: voucher.merchant, discount: voucher.discount, code, expires: voucher.expires, used: false, color: voucher.color, iconColor: voucher.iconColor };
    const newMyVouchers = [...myVouchers, newVoucher];
    const newClaimedIds = [...claimedIds, voucher.id];

    setPoints(newPoints);
    setMyVouchers(newMyVouchers);
    setClaimedIds(newClaimedIds);
    localStorage.setItem('kembali_points', newPoints.toString());
    localStorage.setItem('kembali_my_vouchers', JSON.stringify(newMyVouchers));
    localStorage.setItem('kembali_claimed_ids', JSON.stringify(newClaimedIds));

    confetti({ particleCount: 80, spread: 70, origin: { y: 0.4 }, colors: ['#006837', '#FEC128', '#22c55e', '#fff'] });
    toast.success(`Voucher ${voucher.merchant} berhasil ditukar!`, { description: `Kode: ${code} · Simpan di "Voucher Saya"` });
    setSelectedVoucher(null);
    setTimeout(() => setActiveTab('milik'), 800);
  };

  const handleUseVoucher = (vId: string) => {
    const updated = myVouchers.map(v => v.id === vId ? { ...v, used: true } : v);
    setMyVouchers(updated);
    localStorage.setItem('kembali_my_vouchers', JSON.stringify(updated));
    toast.success('Voucher berhasil digunakan!');
  };

  return (
    <div className="flex flex-col w-full min-h-screen bg-[#F0F4F1]" style={{ fontFamily: 'Nunito, sans-serif' }}>
      {/* Header */}
      <div className="px-6 pt-12 pb-5 relative overflow-hidden" style={{ background: 'linear-gradient(160deg, #004d28 0%, #006837 100%)' }}>
        <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full opacity-10" style={{ background: 'rgba(255,255,255,0.3)' }} />
        <div className="flex items-center gap-3 mb-4 relative z-10">
          <button onClick={() => navigate('/home')} className="w-9 h-9 rounded-full flex items-center justify-center active:scale-90 transition-transform" style={glassDark}>
            <ChevronLeft size={18} color="white" strokeWidth={2} />
          </button>
          <p style={{ color: 'white', fontSize: '17px', fontWeight: 800 }}>Dukung UMKM Lokal</p>
        </div>

        {/* Points card */}
        <div className="rounded-3xl p-5 flex items-center justify-between relative z-10" style={glassDark}>
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#FEC128' }} />
              <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '11px', fontWeight: 600, letterSpacing: '0.5px', textTransform: 'uppercase' }}>Poin Tersedia</p>
            </div>
            <div className="flex items-baseline gap-1.5">
              <p style={{ color: 'white', fontSize: '36px', fontWeight: 800, lineHeight: 1, letterSpacing: '-1px' }}>{points}</p>
              <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '14px', fontWeight: 500 }}>poin</span>
            </div>
            <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full mt-1 self-start" style={{ background: 'rgba(254,193,40,0.2)', border: '1px solid rgba(254,193,40,0.4)' }}>
              <span style={{ color: '#FEC128', fontSize: '12px', fontWeight: 700 }}>≈ Rp {(points * 100).toLocaleString('id-ID')}</span>
            </div>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, rgba(254,193,40,0.3), rgba(254,193,40,0.15))', border: '1.5px solid rgba(254,193,40,0.5)', boxShadow: '0 4px 16px rgba(254,193,40,0.2)' }}>
              <Gift size={28} color="#FEC128" strokeWidth={1.5} />
            </div>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '10px', fontWeight: 600 }}>Bantu UMKM Lokal</p>
          </div>
        </div>
      </div>

      {/* Tab bar */}
      <div className="flex px-4 pt-4 gap-2">
        {(['voucher', 'milik'] as const).map(t => (
          <button
            key={t}
            onClick={() => setActiveTab(t)}
            className="flex-1 h-10 rounded-2xl flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
            style={{
              background: activeTab === t ? '#006837' : 'rgba(255,255,255,0.8)',
              color: activeTab === t ? 'white' : '#374151',
              boxShadow: activeTab === t ? '0 4px 12px rgba(0,104,55,0.3)' : '0 2px 8px rgba(0,0,0,0.06)',
              border: activeTab === t ? 'none' : '1px solid rgba(255,255,255,0.9)',
              fontSize: '13px', fontWeight: 800,
            }}
          >
            {t === 'voucher' ? <><Gift size={14} /> Voucher Tersedia</> : <><Ticket size={14} /> Voucher Saya {myVouchers.length > 0 && `(${myVouchers.filter(v => !v.used).length})`}</>}
          </button>
        ))}
      </div>

      {activeTab === 'voucher' ? (
        <>
          {/* Categories */}
          <div className="px-4 pt-3 pb-2 flex gap-2 overflow-x-auto">
            {categories.map(cat => (
              <button key={cat} onClick={() => setActiveCategory(cat)} className="flex-shrink-0 px-4 py-2 rounded-full active:scale-95 transition-transform"
                style={{ background: activeCategory === cat ? '#006837' : 'rgba(255,255,255,0.85)', color: activeCategory === cat ? 'white' : '#374151', fontSize: '13px', fontWeight: 700, boxShadow: activeCategory === cat ? '0 2px 8px rgba(0,104,55,0.3)' : '0 1px 3px rgba(0,0,0,0.08)' }}>
                {cat}
              </button>
            ))}
          </div>

          <div className="flex-1 px-4 pb-24 overflow-y-auto">
            {/* Impact banner */}
          <div className="mb-3 rounded-2xl p-3 flex items-center gap-3"
            style={{ background: 'rgba(0,104,55,0.07)', border: '1px solid rgba(0,104,55,0.15)' }}>
            <span style={{ fontSize: '20px' }}>🏪</span>
            <div>
              <p style={{ fontSize: '12px', fontWeight: 800, color: '#006837' }}>Setiap tukar poin = dukung UMKM lokal Bali</p>
              <p style={{ fontSize: '11px', color: '#9CA3AF' }}>Poin plastikmu berputar di ekosistem ekonomi lokal</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 pt-0">
              {filtered.map(voucher => {
                const claimed = claimedIds.includes(voucher.id);
                return (
                  <button
                    key={voucher.id}
                    onClick={() => setSelectedVoucher(voucher)}
                    className="bg-white rounded-2xl overflow-hidden flex flex-col text-left active:scale-95 transition-transform"
                    style={{ border: '1px solid #F3F4F6', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}
                  >
                    <div className="p-3 flex items-center justify-between" style={{ background: voucher.color }}>
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'white', boxShadow: '0 1px 4px rgba(0,0,0,0.1)' }}>
                        <Gift size={18} color={voucher.iconColor} strokeWidth={1.8} />
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        {voucher.nearby && (
                          <div className="flex items-center gap-1 px-1.5 py-0.5 rounded-full" style={{ background: 'rgba(0,104,55,0.12)' }}>
                            <MapPin size={8} color="#006837" fill="#006837" />
                            <span style={{ fontSize: '8px', color: '#006837', fontWeight: 700 }}>Terdekat</span>
                          </div>
                        )}
                        {claimed && (
                          <div className="flex items-center gap-1 px-1.5 py-0.5 rounded-full" style={{ background: 'rgba(34,197,94,0.15)' }}>
                            <CheckCircle size={8} color="#22c55e" />
                            <span style={{ fontSize: '8px', color: '#22c55e', fontWeight: 700 }}>Ditukar</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="p-3 flex flex-col flex-1">
                      <p style={{ fontSize: '10px', color: '#858585', marginBottom: '2px' }}>{voucher.merchant}</p>
                      <p style={{ fontSize: '14px', fontWeight: 800, color: '#1A1A1A', lineHeight: '18px' }}>{voucher.discount}</p>
                      <div className="flex items-center gap-1 mt-2 mb-2">
                        <Star size={10} color="#FEC128" fill="#FEC128" />
                        <span style={{ fontSize: '10px', color: '#858585' }}>{voucher.rating}</span>
                        <span style={{ fontSize: '10px', color: '#D1D5DB', margin: '0 2px' }}>·</span>
                        <Clock size={9} color="#9CA3AF" />
                        <span style={{ fontSize: '10px', color: '#9CA3AF' }}>s/d {voucher.expires.split(' ').slice(0, 2).join(' ')}</span>
                      </div>
                      <div className="flex items-center justify-between mt-auto">
                        <span className="px-2 py-0.5 rounded-full" style={{ background: points >= voucher.points ? '#E8F5E9' : '#FEE2E2', fontSize: '10px', color: points >= voucher.points ? '#006837' : '#EF4444', fontWeight: 700 }}>
                          {voucher.points} pts
                        </span>
                        <span style={{ fontSize: '11px', color: '#006837', fontWeight: 800 }}>Lihat →</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Donate section */}
            <button
              onClick={() => setSelectedVoucher(vouchers[3])}
              className="mt-4 w-full rounded-2xl p-4 flex items-center gap-4 active:scale-95 transition-transform text-left"
              style={{ background: 'linear-gradient(135deg, #FCE4EC, #F8BBD9)', border: '1px solid #F48FB1' }}
            >
              <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: '#E91E63' }}>
                <Heart size={20} color="white" fill="white" strokeWidth={1} />
              </div>
              <div className="flex-1">
                <p style={{ fontSize: '13px', fontWeight: 800, color: '#880E4F' }}>Donasikan Poinmu</p>
                <p style={{ fontSize: '11px', color: '#AD1457', lineHeight: '15px' }}>Bantu anak-anak panti asuhan Bali dengan poinmu</p>
              </div>
              <ChevronLeft size={16} color="#AD1457" style={{ transform: 'rotate(180deg)' }} />
            </button>
          </div>
        </>
      ) : (
        /* ── Voucher Saya Tab ─────────────────────────── */
        <div className="flex-1 px-4 pt-4 pb-24 overflow-y-auto">
          {myVouchers.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="w-20 h-20 rounded-3xl flex items-center justify-center mb-4" style={{ background: 'rgba(0,104,55,0.08)' }}>
                <Ticket size={36} color="#D1D5DB" strokeWidth={1.2} />
              </div>
              <p style={{ color: '#9CA3AF', fontSize: '15px', fontWeight: 700 }}>Belum ada voucher</p>
              <p style={{ color: '#D1D5DB', fontSize: '13px', marginTop: '6px', textAlign: 'center' }}>Tukar poinmu untuk mendapatkan voucher UMKM</p>
              <button onClick={() => setActiveTab('voucher')} className="mt-5 px-6 py-2.5 rounded-full" style={{ background: '#006837' }}>
                <span style={{ color: 'white', fontSize: '13px', fontWeight: 800 }}>Lihat Voucher Tersedia</span>
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {myVouchers.map(v => (
                <div
                  key={v.id}
                  className="bg-white rounded-2xl overflow-hidden"
                  style={{ border: v.used ? '1px solid #F3F4F6' : '1px solid rgba(0,104,55,0.15)', opacity: v.used ? 0.6 : 1, boxShadow: v.used ? 'none' : '0 4px 16px rgba(0,104,55,0.08)' }}
                >
                  {/* Dashed divider style */}
                  <div className="flex">
                    <div className="p-4 flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <span className="px-2 py-0.5 rounded-full" style={{ background: v.color, fontSize: '11px', fontWeight: 800, color: v.iconColor }}>{v.merchant}</span>
                        {v.used
                          ? <span className="px-2 py-0.5 rounded-full" style={{ background: '#F3F4F6', fontSize: '10px', color: '#9CA3AF', fontWeight: 700 }}>Sudah Digunakan</span>
                          : <span className="px-2 py-0.5 rounded-full" style={{ background: 'rgba(34,197,94,0.12)', fontSize: '10px', color: '#22c55e', fontWeight: 700 }}>Aktif</span>
                        }
                      </div>
                      <p style={{ fontSize: '18px', fontWeight: 900, color: '#1A1A1A', letterSpacing: '-0.3px' }}>{v.discount}</p>
                      {/* Barcode-style code */}
                      <div className="mt-3 px-3 py-2 rounded-xl flex items-center justify-between" style={{ background: '#F5F7F4', border: '1px dashed #D1D5DB' }}>
                        <span style={{ fontSize: '14px', fontWeight: 900, color: '#374151', letterSpacing: '2px', fontFamily: 'monospace' }}>{v.code}</span>
                        <Gift size={14} color="#9CA3AF" />
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <p style={{ fontSize: '11px', color: '#9CA3AF' }}>
                          <Clock size={9} className="inline mr-1" />s/d {v.expires}
                        </p>
                        {!v.used && (
                          <button
                            onClick={() => handleUseVoucher(v.id)}
                            className="px-4 py-1.5 rounded-xl active:scale-95 transition-transform"
                            style={{ background: '#006837', boxShadow: '0 2px 8px rgba(0,104,55,0.3)' }}
                          >
                            <span style={{ color: 'white', fontSize: '12px', fontWeight: 800 }}>Gunakan</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── Voucher Detail Bottom Sheet ──────────────────── */}
      {selectedVoucher && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end" style={{ fontFamily: 'Nunito, sans-serif' }}>
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setSelectedVoucher(null)} />
          <div className="relative bg-white rounded-t-3xl overflow-hidden">
            <div className="h-24 flex items-end px-5 pb-3 relative" style={{ background: selectedVoucher.color }}>
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-md absolute -bottom-7 left-5" style={{ background: 'white' }}>
                <Gift size={26} color={selectedVoucher.iconColor} strokeWidth={1.8} />
              </div>
              <button onClick={() => setSelectedVoucher(null)} className="ml-auto w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.12)' }}>
                <X size={15} color="#374151" />
              </button>
            </div>

            <div className="px-5 pt-10 pb-8 flex flex-col gap-4">
              <div>
                <p style={{ fontSize: '11px', color: '#9CA3AF', fontWeight: 600 }}>{selectedVoucher.merchant}</p>
                <p style={{ fontSize: '22px', fontWeight: 900, color: '#1A1A1A', letterSpacing: '-0.3px' }}>{selectedVoucher.discount}</p>
              </div>

              <p style={{ fontSize: '14px', color: '#555', lineHeight: '21px' }}>{selectedVoucher.desc}</p>

              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3 p-3 rounded-2xl" style={{ background: '#F5F7F4' }}>
                  <MapPin size={15} color="#006837" />
                  <p style={{ fontSize: '13px', color: '#374151', fontWeight: 600 }}>{selectedVoucher.address}</p>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-2xl" style={{ background: '#F5F7F4' }}>
                  <Clock size={15} color="#006837" />
                  <p style={{ fontSize: '13px', color: '#374151', fontWeight: 600 }}>Berlaku s/d {selectedVoucher.expires}</p>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-2xl" style={{ background: '#F5F7F4' }}>
                  <Star size={15} color="#F59E0B" fill="#F59E0B" />
                  <p style={{ fontSize: '13px', color: '#374151', fontWeight: 600 }}>Rating {selectedVoucher.rating} · {selectedVoucher.nearby ? 'Lokasi terdekat dari kamu' : 'Perlu perjalanan ke lokasi'}</p>
                </div>
              </div>

              {/* Points & CTA */}
              <div className="flex items-center justify-between p-4 rounded-2xl" style={{ background: 'rgba(0,104,55,0.06)', border: '1px solid rgba(0,104,55,0.15)' }}>
                <div>
                  <p style={{ fontSize: '12px', color: '#9CA3AF' }}>Harga penukaran</p>
                  <p style={{ fontSize: '22px', fontWeight: 900, color: '#006837', letterSpacing: '-0.5px' }}>{selectedVoucher.points} <span style={{ fontSize: '13px', fontWeight: 400 }}>poin</span></p>
                  <p style={{ fontSize: '11px', color: points >= selectedVoucher.points ? '#22c55e' : '#EF4444', fontWeight: 700 }}>
                    {points >= selectedVoucher.points ? `Sisa ${points - selectedVoucher.points} poin setelah tukar` : `Kurang ${selectedVoucher.points - points} poin lagi`}
                  </p>
                </div>
                {claimedIds.includes(selectedVoucher.id) ? (
                  <button onClick={() => { setSelectedVoucher(null); setActiveTab('milik'); }} className="px-5 py-3 rounded-2xl" style={{ background: '#F3F4F6' }}>
                    <span style={{ fontSize: '13px', fontWeight: 800, color: '#374151' }}>Lihat Voucher →</span>
                  </button>
                ) : (
                  <button
                    onClick={() => handleRedeem(selectedVoucher)}
                    disabled={points < selectedVoucher.points}
                    className="px-5 py-3 rounded-2xl active:scale-95 transition-transform"
                    style={{ background: points >= selectedVoucher.points ? 'linear-gradient(135deg, #006837, #1A7A42)' : '#E5E7EB', boxShadow: points >= selectedVoucher.points ? '0 6px 20px rgba(0,104,55,0.35)' : 'none' }}
                  >
                    <span style={{ fontSize: '13px', fontWeight: 800, color: points >= selectedVoucher.points ? 'white' : '#9CA3AF' }}>
                      {points >= selectedVoucher.points ? 'Tukar Sekarang' : 'Poin Kurang'}
                    </span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <NavBar />
    </div>
  );
}
