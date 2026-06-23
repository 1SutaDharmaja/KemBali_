import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, MapPin, Clock, CheckCircle, Plus, X, Calendar } from 'lucide-react';
import { toast } from 'sonner';
import { NavBar } from '../NavBar';

const glass = {
  background: 'rgba(255,255,255,0.78)',
  border: '1px solid rgba(255,255,255,0.95)',
  backdropFilter: 'blur(20px)',
  WebkitBackdropFilter: 'blur(20px)',
  boxShadow: '0 4px 20px rgba(0,0,0,0.07)',
};

const glassDark = {
  background: 'rgba(255,255,255,0.12)',
  border: '1px solid rgba(255,255,255,0.2)',
  backdropFilter: 'blur(16px)',
  WebkitBackdropFilter: 'blur(16px)',
};

const days = Array.from({ length: 7 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() + i);
  return {
    date: d.getDate(),
    day: ['Min','Sen','Sel','Rab','Kam','Jum','Sab'][d.getDay()],
    full: d,
    isToday: i === 0,
  };
});

const scheduleData: Record<number, { time: string; area: string; types: string[]; slots: number; status: 'Tersedia' | 'Hampir Penuh' | 'Penuh' }[]> = {
  0: [
    { time: '07:00 – 09:00', area: 'Seminyak & Legian', types: ['PET', 'HDPE'], slots: 5, status: 'Tersedia' },
    { time: '13:00 – 15:00', area: 'Kuta & Tuban', types: ['PET', 'PP'], slots: 2, status: 'Hampir Penuh' },
    { time: '16:00 – 18:00', area: 'Canggu & Berawa', types: ['PET', 'HDPE', 'LDPE'], slots: 0, status: 'Penuh' },
  ],
  1: [
    { time: '07:00 – 09:00', area: 'Denpasar Utara', types: ['PET', 'HDPE'], slots: 8, status: 'Tersedia' },
    { time: '10:00 – 12:00', area: 'Ubud & Tegalalang', types: ['PET', 'PP'], slots: 4, status: 'Tersedia' },
    { time: '15:00 – 17:00', area: 'Sanur & Renon', types: ['HDPE', 'LDPE'], slots: 1, status: 'Hampir Penuh' },
  ],
  2: [
    { time: '07:00 – 09:00', area: 'Kuta & Tuban', types: ['PET', 'HDPE'], slots: 6, status: 'Tersedia' },
    { time: '14:00 – 16:00', area: 'Seminyak & Kerobokan', types: ['PET', 'PP', 'LDPE'], slots: 3, status: 'Tersedia' },
  ],
  3: [
    { time: '08:00 – 10:00', area: 'Canggu & Echo Beach', types: ['PET', 'HDPE'], slots: 7, status: 'Tersedia' },
    { time: '13:00 – 15:00', area: 'Ubud Center', types: ['PET', 'PP'], slots: 0, status: 'Penuh' },
    { time: '16:00 – 18:00', area: 'Gianyar & Sukawati', types: ['HDPE', 'LDPE'], slots: 5, status: 'Tersedia' },
  ],
  4: [
    { time: '07:00 – 09:00', area: 'Denpasar Selatan', types: ['PET', 'HDPE'], slots: 4, status: 'Tersedia' },
    { time: '11:00 – 13:00', area: 'Legian & Seminyak', types: ['PET', 'PP', 'HDPE'], slots: 2, status: 'Hampir Penuh' },
  ],
  5: [
    { time: '07:00 – 09:00', area: 'Kuta & Jimbaran', types: ['PET', 'HDPE', 'PP'], slots: 10, status: 'Tersedia' },
    { time: '09:00 – 11:00', area: 'Nusa Dua & Benoa', types: ['PET', 'LDPE'], slots: 6, status: 'Tersedia' },
    { time: '15:00 – 17:00', area: 'Uluwatu & Pecatu', types: ['PET', 'HDPE'], slots: 8, status: 'Tersedia' },
  ],
  6: [
    { time: '08:00 – 10:00', area: 'Sanur & Padanggalak', types: ['PET', 'PP'], slots: 5, status: 'Tersedia' },
    { time: '13:00 – 15:00', area: 'Denpasar Barat', types: ['HDPE', 'LDPE'], slots: 3, status: 'Tersedia' },
  ],
};

const dropoffs = [
  { name: 'KemBali Box Seminyak', address: 'Jl. Kayu Aya No.5, Seminyak', hours: '24 Jam' },
  { name: 'KemBali Box Kuta', address: 'Jl. Pantai Kuta No.22, Kuta', hours: '24 Jam' },
  { name: 'KemBali Box Ubud', address: 'Jl. Raya Ubud No.12, Ubud', hours: '06:00 – 22:00' },
  { name: 'KemBali Box Denpasar', address: 'Jl. Gajah Mada No.10, Denpasar', hours: '24 Jam' },
];

const plasticTypes = ['PET', 'HDPE', 'PP', 'LDPE', 'Campuran'];
const pointsPerKg: Record<string, number> = { PET: 30, HDPE: 25, PP: 15, LDPE: 8, Campuran: 5 };

export function ScheduleScreen() {
  const navigate = useNavigate();
  const [selectedDay, setSelectedDay] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<typeof scheduleData[0][0] | null>(null);
  const [formData, setFormData] = useState({
    address: localStorage.getItem('kembali_address') || '',
    types: [] as string[],
    weight: 1,
  });

  const savedSchedules: { area: string; time: string; date: string }[] =
    JSON.parse(localStorage.getItem('kembali_schedules') || '[]');

  const estimatedPoints = formData.types.reduce((sum, t) => sum + (pointsPerKg[t] || 0) * formData.weight, 0);

  const toggleType = (t: string) => {
    setFormData(f => ({
      ...f,
      types: f.types.includes(t) ? f.types.filter(x => x !== t) : [...f.types, t],
    }));
  };

  const handleBook = () => {
    if (!formData.address.trim()) { toast.error('Masukkan alamat penjemputan'); return; }
    if (formData.types.length === 0) { toast.error('Pilih minimal 1 jenis plastik'); return; }
    if (!selectedSlot) { toast.error('Pilih slot waktu'); return; }

    const newSchedule = {
      area: selectedSlot.area,
      time: selectedSlot.time,
      date: `${days[selectedDay].date}/${new Date().getMonth() + 1}`,
    };
    const existing = JSON.parse(localStorage.getItem('kembali_schedules') || '[]');
    localStorage.setItem('kembali_schedules', JSON.stringify([...existing, newSchedule]));

    toast.success('Jadwal pickup berhasil dikonfirmasi!', {
      description: `${selectedSlot.time} · ${selectedSlot.area} · est. +${estimatedPoints} poin`,
    });
    setShowForm(false);
    setSelectedSlot(null);
  };

  const statusColor = (s: string) =>
    s === 'Tersedia' ? '#22c55e' : s === 'Hampir Penuh' ? '#f59e0b' : '#ef4444';

  return (
    <div className="flex flex-col w-full min-h-screen bg-[#F0F4F1]" style={{ fontFamily: 'Nunito, sans-serif' }}>
      {/* Header */}
      <div
        className="px-6 pt-12 pb-6 relative overflow-hidden"
        style={{ background: 'linear-gradient(150deg, #004d28 0%, #006837 55%, #1A7A42 100%)' }}
      >
        <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full opacity-10" style={{ background: 'rgba(255,255,255,0.3)' }} />
        <div className="flex items-center gap-3 mb-5 relative z-10">
          <button onClick={() => navigate('/home')} className="w-9 h-9 rounded-full flex items-center justify-center" style={glassDark}>
            <ChevronLeft size={18} color="white" strokeWidth={2} />
          </button>
          <p style={{ color: 'white', fontSize: '17px', fontWeight: 800 }}>Jadwal Pickup Plastik</p>
        </div>

        {/* Saved schedule count */}
        {savedSchedules.length > 0 && (
          <div
            className="flex items-center gap-2 px-3 py-2 rounded-2xl relative z-10"
            style={glassDark}
          >
            <Calendar size={14} color="#FEC128" />
            <span style={{ color: 'white', fontSize: '12px', fontWeight: 700 }}>{savedSchedules.length} jadwal aktif tersimpan</span>
          </div>
        )}

        {/* Calendar strip */}
        <div className="flex gap-2 overflow-x-auto mt-4 pb-1 relative z-10">
          {days.map((d, i) => (
            <button
              key={i}
              onClick={() => setSelectedDay(i)}
              className="flex-shrink-0 flex flex-col items-center px-3 py-2 rounded-2xl transition-all"
              style={
                selectedDay === i
                  ? { background: 'rgba(254,193,40,0.25)', border: '1.5px solid rgba(254,193,40,0.5)', backdropFilter: 'blur(8px)' }
                  : { ...glassDark }
              }
            >
              <span style={{ fontSize: '10px', color: selectedDay === i ? '#FEC128' : 'rgba(255,255,255,0.5)', fontWeight: 700 }}>{d.day}</span>
              <span style={{ fontSize: '18px', fontWeight: 900, color: selectedDay === i ? '#FEC128' : 'white' }}>{d.date}</span>
              {d.isToday && <span style={{ fontSize: '9px', color: selectedDay === i ? '#FEC128' : 'rgba(255,255,255,0.4)', fontWeight: 700 }}>Hari ini</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Slots */}
      <div className="flex-1 px-4 pt-4 pb-24 overflow-y-auto flex flex-col gap-3">
        <div className="flex items-center justify-between mb-1">
          <p style={{ fontSize: '15px', fontWeight: 800, color: '#1A1A1A' }}>Slot Pickup Tersedia</p>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
            style={{ background: '#006837', boxShadow: '0 4px 12px rgba(0,104,55,0.3)' }}
          >
            <Plus size={13} color="white" strokeWidth={2.5} />
            <span style={{ color: 'white', fontSize: '12px', fontWeight: 800 }}>Jadwalkan</span>
          </button>
        </div>

        {(scheduleData[selectedDay] || []).map((slot, i) => (
          <button
            key={i}
            onClick={() => { setSelectedSlot(slot); setShowForm(true); }}
            className="rounded-2xl p-4 text-left flex items-start justify-between w-full"
            style={{
              ...glass,
              opacity: slot.status === 'Penuh' ? 0.6 : 1,
              border: selectedSlot?.time === slot.time ? '1.5px solid rgba(0,104,55,0.4)' : glass.border,
            }}
            disabled={slot.status === 'Penuh'}
          >
            <div className="flex gap-3 flex-1">
              <div
                className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'rgba(0,104,55,0.1)' }}
              >
                <Clock size={18} color="#006837" strokeWidth={2} />
              </div>
              <div className="flex-1">
                <p style={{ fontSize: '14px', fontWeight: 800, color: '#1A1A1A' }}>{slot.time}</p>
                <p style={{ fontSize: '12px', color: '#858585', marginTop: '2px' }}>
                  <MapPin size={10} className="inline mr-1" />
                  {slot.area}
                </p>
                <div className="flex gap-1 mt-2 flex-wrap">
                  {slot.types.map(t => (
                    <span key={t} className="px-2 py-0.5 rounded-full" style={{ background: 'rgba(0,104,55,0.1)', fontSize: '10px', color: '#006837', fontWeight: 800 }}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex flex-col items-end gap-1 ml-2">
              <span
                className="px-2 py-1 rounded-full"
                style={{ background: `${statusColor(slot.status)}20`, fontSize: '10px', color: statusColor(slot.status), fontWeight: 800 }}
              >
                {slot.status}
              </span>
              {slot.slots > 0 && (
                <span style={{ fontSize: '10px', color: '#9CA3AF' }}>{slot.slots} slot</span>
              )}
            </div>
          </button>
        ))}

        {/* Drop-off points */}
        <div className="mt-2">
          <p style={{ fontSize: '15px', fontWeight: 800, color: '#1A1A1A', marginBottom: '12px' }}>Drop-off Point 24 Jam</p>
          <div className="flex flex-col gap-2">
            {dropoffs.map((d, i) => (
              <div key={i} className="rounded-2xl p-3 flex items-center gap-3" style={glass}>
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(0,104,55,0.1)' }}>
                  <MapPin size={16} color="#006837" strokeWidth={2} />
                </div>
                <div className="flex-1">
                  <p style={{ fontSize: '13px', fontWeight: 700, color: '#1A1A1A' }}>{d.name}</p>
                  <p style={{ fontSize: '11px', color: '#858585' }}>{d.address}</p>
                </div>
                <span className="px-2 py-0.5 rounded-full" style={{ background: 'rgba(34,197,94,0.12)', fontSize: '10px', color: '#22c55e', fontWeight: 700 }}>
                  {d.hours}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Booking bottom sheet */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end" style={{ fontFamily: 'Nunito, sans-serif' }}>
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowForm(false)} />
          <div
            className="relative rounded-t-3xl px-6 pt-5 pb-10 overflow-y-auto"
            style={{ background: 'rgba(255,255,255,0.97)', maxHeight: '85vh', backdropFilter: 'blur(24px)' }}
          >
            <div className="flex items-center justify-between mb-5">
              <p style={{ fontSize: '17px', fontWeight: 800, color: '#1A1A1A' }}>Konfirmasi Jadwal Pickup</p>
              <button onClick={() => setShowForm(false)} className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: '#F3F4F6' }}>
                <X size={16} color="#374151" />
              </button>
            </div>

            {selectedSlot && (
              <div className="rounded-2xl p-3 mb-4 flex items-center gap-3" style={{ background: 'rgba(0,104,55,0.08)', border: '1px solid rgba(0,104,55,0.2)' }}>
                <Clock size={16} color="#006837" />
                <div>
                  <p style={{ fontSize: '13px', fontWeight: 700, color: '#006837' }}>{selectedSlot.time}</p>
                  <p style={{ fontSize: '11px', color: '#858585' }}>{selectedSlot.area} · {days[selectedDay].day} {days[selectedDay].date}</p>
                </div>
              </div>
            )}

            {/* Address */}
            <div className="mb-4">
              <label style={{ fontSize: '13px', fontWeight: 700, color: '#374151', display: 'block', marginBottom: '8px' }}>
                📍 Alamat Penjemputan
              </label>
              <textarea
                className="w-full rounded-2xl px-4 py-3 outline-none resize-none"
                rows={2}
                placeholder="Masukkan alamat lengkap..."
                value={formData.address}
                onChange={e => setFormData(f => ({ ...f, address: e.target.value }))}
                style={{ background: '#F5F7F4', fontSize: '14px', fontFamily: 'Nunito, sans-serif', color: '#1A1A1A', border: '1px solid #E5E7EB' }}
              />
              {localStorage.getItem('kembali_address') && (
                <button onClick={() => setFormData(f => ({ ...f, address: localStorage.getItem('kembali_address') || '' }))} className="mt-1">
                  <span style={{ fontSize: '11px', color: '#006837', fontWeight: 600 }}>← Gunakan alamat profil</span>
                </button>
              )}
            </div>

            {/* Plastic types */}
            <div className="mb-4">
              <label style={{ fontSize: '13px', fontWeight: 700, color: '#374151', display: 'block', marginBottom: '8px' }}>
                ♻️ Jenis Plastik
              </label>
              <div className="flex flex-wrap gap-2">
                {plasticTypes.map(t => (
                  <button
                    key={t}
                    onClick={() => toggleType(t)}
                    className="px-4 py-2 rounded-full"
                    style={{
                      background: formData.types.includes(t) ? '#006837' : '#F5F7F4',
                      color: formData.types.includes(t) ? 'white' : '#374151',
                      fontSize: '13px',
                      fontWeight: 700,
                      border: formData.types.includes(t) ? 'none' : '1px solid #E5E7EB',
                    }}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Weight */}
            <div className="mb-4">
              <label style={{ fontSize: '13px', fontWeight: 700, color: '#374151', display: 'block', marginBottom: '8px' }}>
                ⚖️ Estimasi Berat: <span style={{ color: '#006837' }}>{formData.weight} kg</span>
              </label>
              <input
                type="range" min={0.5} max={10} step={0.5}
                value={formData.weight}
                onChange={e => setFormData(f => ({ ...f, weight: parseFloat(e.target.value) }))}
                className="w-full accent-green-700"
              />
              <div className="flex justify-between mt-1">
                <span style={{ fontSize: '10px', color: '#9CA3AF' }}>0.5 kg</span>
                <span style={{ fontSize: '10px', color: '#9CA3AF' }}>10 kg</span>
              </div>
            </div>

            {/* Points estimate */}
            {estimatedPoints > 0 && (
              <div className="rounded-2xl p-3 mb-4 flex items-center justify-between" style={{ background: 'rgba(254,193,40,0.12)', border: '1px solid rgba(254,193,40,0.3)' }}>
                <span style={{ fontSize: '13px', color: '#374151', fontWeight: 600 }}>Estimasi poin yang didapat</span>
                <span style={{ fontSize: '18px', fontWeight: 900, color: '#006837' }}>+{estimatedPoints} pts</span>
              </div>
            )}

            <button
              onClick={handleBook}
              className="w-full h-14 rounded-2xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #006837, #1A7A42)', boxShadow: '0 6px 24px rgba(0,104,55,0.35)' }}
            >
              <CheckCircle size={18} color="white" strokeWidth={2} />
              <span style={{ color: 'white', fontSize: '15px', fontWeight: 800, marginLeft: '8px' }}>Konfirmasi Jadwal</span>
            </button>
          </div>
        </div>
      )}

      <NavBar />
    </div>
  );
}
