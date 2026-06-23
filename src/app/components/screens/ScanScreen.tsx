import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { X, CheckCircle, AlertCircle, Keyboard, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import confetti from 'canvas-confetti';
import { NavBar } from '../NavBar';

type ScanState = 'scanning' | 'success' | 'manual';

const glassDark = {
  background: 'rgba(255,255,255,0.08)',
  border: '1px solid rgba(255,255,255,0.15)',
  backdropFilter: 'blur(12px)',
  WebkitBackdropFilter: 'blur(12px)',
};

const glassGreen = {
  background: 'rgba(0,104,55,0.25)',
  border: '1px solid rgba(0,104,55,0.5)',
  backdropFilter: 'blur(12px)',
  WebkitBackdropFilter: 'blur(12px)',
  boxShadow: '0 4px 24px rgba(0,104,55,0.2)',
};

export function ScanScreen() {
  const navigate = useNavigate();
  const [scanState, setScanState] = useState<ScanState>('scanning');
  const [manualCode, setManualCode] = useState('');
  const [scanProgress, setScanProgress] = useState(0);

  useEffect(() => {
    if (scanState !== 'scanning') return;
    const interval = setInterval(() => {
      setScanProgress(p => {
        if (p >= 100) { clearInterval(interval); handleSuccess(); return 100; }
        return p + 2;
      });
    }, 60);
    return () => clearInterval(interval);
  }, [scanState]);

  const handleSuccess = () => {
    setScanState('success');
    confetti({
      particleCount: 140,
      spread: 90,
      origin: { y: 0.35 },
      colors: ['#006837', '#FEC128', '#1D7D00', '#ffffff', '#22c55e'],
    });
    toast.success('+50 poin ditambahkan!', {
      description: 'Terima kasih telah mendaur ulang plastik!',
    });
  };

  const handleManualSubmit = () => {
    if (manualCode.trim().length < 4) { toast.error('Kode tidak valid'); return; }
    handleSuccess();
  };

  const handleReset = () => { setScanState('scanning'); setScanProgress(0); setManualCode(''); };

  const steps = [
    { num: 1, text: 'Scan QR code pada tutup KemBali Box plastik' },
    { num: 2, text: 'Tahan agar kamera fokus & jenis plastik terdeteksi' },
    { num: 3, text: 'Poin otomatis dikreditkan ke akunmu' },
  ];

  return (
    <div
      className="flex flex-col w-full min-h-screen relative"
      style={{ fontFamily: 'Nunito, sans-serif', background: 'linear-gradient(170deg, #050d0a 0%, #0a1f14 40%, #0d2b1c 100%)' }}
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full opacity-20" style={{ background: 'radial-gradient(circle, #006837, transparent 70%)' }} />
      </div>

      {/* Header */}
      <div
        className="flex items-center justify-between px-6 pt-12 pb-4 relative z-10"
        style={{ ...glassDark, margin: '0', borderRadius: '0' }}
      >
        <button
          onClick={() => navigate('/home')}
          className="w-9 h-9 rounded-full flex items-center justify-center"
          style={glassDark}
        >
          <X size={18} color="white" strokeWidth={2} />
        </button>
        <p style={{ color: 'white', fontSize: '16px', fontWeight: 800, letterSpacing: '-0.2px' }}>Scan Plastik</p>
        <div className="w-9" />
      </div>

      {scanState === 'success' ? (
        /* Success state */
        <div className="flex-1 flex flex-col items-center justify-center px-8 pb-32 relative z-10">
          {/* Glow ring */}
          <div className="relative mb-6">
            <div className="absolute inset-0 w-32 h-32 rounded-full animate-ping opacity-20" style={{ background: '#22c55e' }} />
            <div
              className="w-32 h-32 rounded-full flex items-center justify-center relative"
              style={{
                background: 'rgba(34,197,94,0.15)',
                border: '2px solid rgba(34,197,94,0.4)',
                backdropFilter: 'blur(12px)',
                boxShadow: '0 0 40px rgba(34,197,94,0.25)',
              }}
            >
              <CheckCircle size={56} color="#22c55e" strokeWidth={1.5} />
            </div>
          </div>

          <p style={{ color: 'white', fontSize: '26px', fontWeight: 800, textAlign: 'center', letterSpacing: '-0.5px' }}>
            Berhasil Discan!
          </p>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px', textAlign: 'center', marginTop: '6px', marginBottom: '20px' }}>
            Plastik PET berhasil diregistrasi
          </p>

          {/* Points earned — glass card */}
          <div
            className="w-full rounded-3xl p-5 mb-6 text-center"
            style={{ ...glassGreen }}
          >
            <div className="flex items-center justify-center gap-2 mb-1">
              <Sparkles size={16} color="#FEC128" />
              <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Poin Didapat</span>
            </div>
            <p style={{ color: '#22c55e', fontSize: '42px', fontWeight: 900, lineHeight: 1, letterSpacing: '-1px' }}>+50</p>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '13px', marginTop: '4px' }}>poin plastik PET · ≈ Rp 5.000</p>
          </div>

          <button
            onClick={handleReset}
            className="w-full h-14 rounded-2xl mb-4 flex items-center justify-center gap-2"
            style={{ background: 'linear-gradient(135deg, #006837, #1A7A42)', boxShadow: '0 6px 24px rgba(0,104,55,0.4)' }}
          >
            <span style={{ color: 'white', fontSize: '16px', fontWeight: 800 }}>Scan Lagi</span>
          </button>
          <button onClick={() => navigate('/home')}>
            <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '14px' }}>Kembali ke Beranda</span>
          </button>
        </div>

      ) : scanState === 'manual' ? (
        /* Manual input state */
        <div className="flex-1 flex flex-col px-6 pb-32 relative z-10">
          <div className="flex-1 flex flex-col justify-center">
            <div className="mb-6">
              <p style={{ color: 'white', fontSize: '20px', fontWeight: 800, letterSpacing: '-0.3px', marginBottom: '8px' }}>
                Masukkan Kode Manual
              </p>
              <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '14px', lineHeight: '20px' }}>
                Temukan kode di bagian depan KemBali Box
              </p>
            </div>

            <div
              className="flex items-center gap-3 rounded-2xl px-4 h-14 mb-4"
              style={{ ...glassDark, border: '1px solid rgba(255,255,255,0.2)' }}
            >
              <Keyboard size={20} color="rgba(255,255,255,0.4)" />
              <input
                className="flex-1 bg-transparent outline-none"
                placeholder="Contoh: KB-2024-0001"
                value={manualCode}
                onChange={e => setManualCode(e.target.value.toUpperCase())}
                style={{ color: 'white', fontSize: '16px', fontFamily: 'Nunito, sans-serif', letterSpacing: '1px' }}
              />
            </div>

            <button
              onClick={handleManualSubmit}
              className="w-full h-14 rounded-2xl mb-4 transition-all"
              disabled={manualCode.length < 4}
              style={{
                background: manualCode.length >= 4
                  ? 'linear-gradient(135deg, #006837, #1A7A42)'
                  : 'rgba(255,255,255,0.08)',
                boxShadow: manualCode.length >= 4 ? '0 6px 24px rgba(0,104,55,0.35)' : 'none',
              }}
            >
              <span style={{ color: manualCode.length >= 4 ? 'white' : 'rgba(255,255,255,0.3)', fontSize: '16px', fontWeight: 800 }}>
                Verifikasi Kode
              </span>
            </button>
            <button onClick={() => setScanState('scanning')} className="text-center">
              <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '14px' }}>← Kembali ke Scan</span>
            </button>
          </div>
        </div>

      ) : (
        /* Scanning state */
        <div className="flex-1 flex flex-col items-center pb-32 relative z-10">
          {/* Viewfinder */}
          <div className="relative mt-8 mb-6" style={{ width: '240px', height: '240px' }}>
            {/* Glass background */}
            <div
              className="absolute inset-0 rounded-3xl"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}
            />

            {/* Animated corner brackets */}
            {(['tl','tr','bl','br'] as const).map(pos => (
              <div
                key={pos}
                className="absolute w-9 h-9 transition-all"
                style={{
                  ...(pos.includes('t') ? { top: -1 } : { bottom: -1 }),
                  ...(pos.includes('l') ? { left: -1 } : { right: -1 }),
                  borderColor: '#006837',
                  borderStyle: 'solid',
                  borderTopWidth: pos.includes('t') ? '3px' : '0',
                  borderBottomWidth: pos.includes('b') ? '3px' : '0',
                  borderLeftWidth: pos.includes('l') ? '3px' : '0',
                  borderRightWidth: pos.includes('r') ? '3px' : '0',
                  borderRadius: pos === 'tl' ? '10px 0 0 0' : pos === 'tr' ? '0 10px 0 0' : pos === 'bl' ? '0 0 0 10px' : '0 0 10px 0',
                  filter: 'drop-shadow(0 0 4px rgba(0,104,55,0.6))',
                }}
              />
            ))}

            {/* Scanning line */}
            <div
              className="absolute left-3 right-3 h-0.5 rounded-full"
              style={{
                background: 'linear-gradient(90deg, transparent, #22c55e, rgba(0,104,55,0.8), #22c55e, transparent)',
                top: `${(scanProgress / 100) * 225 + 8}px`,
                transition: 'top 0.06s linear',
                boxShadow: '0 0 12px rgba(34,197,94,0.7), 0 0 4px rgba(34,197,94,0.5)',
              }}
            />

            {/* Mock QR */}
            <div className="absolute inset-10 flex items-center justify-center opacity-15">
              <svg width="100" height="100" viewBox="0 0 100 100">
                <rect x="10" y="10" width="30" height="30" fill="none" stroke="white" strokeWidth="3" />
                <rect x="15" y="15" width="20" height="20" fill="white" />
                <rect x="60" y="10" width="30" height="30" fill="none" stroke="white" strokeWidth="3" />
                <rect x="65" y="15" width="20" height="20" fill="white" />
                <rect x="10" y="60" width="30" height="30" fill="none" stroke="white" strokeWidth="3" />
                <rect x="15" y="65" width="20" height="20" fill="white" />
                <rect x="60" y="60" width="8" height="8" fill="white" />
                <rect x="72" y="60" width="8" height="8" fill="white" />
                <rect x="84" y="60" width="8" height="8" fill="white" />
                <rect x="60" y="72" width="8" height="8" fill="white" />
                <rect x="72" y="84" width="8" height="8" fill="white" />
              </svg>
            </div>
          </div>

          {/* Progress bar — glass */}
          <div
            className="w-52 h-1.5 rounded-full overflow-hidden mb-3"
            style={{ background: 'rgba(255,255,255,0.1)' }}
          >
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${scanProgress}%`,
                background: 'linear-gradient(90deg, #006837, #22c55e)',
                boxShadow: '0 0 8px rgba(34,197,94,0.5)',
              }}
            />
          </div>

          <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '12px', marginBottom: '24px', letterSpacing: '0.3px' }}>
            Memindai plastik... {scanProgress}%
          </p>

          {/* Steps — glass cards */}
          <div className="w-full px-6 flex flex-col gap-2.5">
            {steps.map((step, i) => {
              const done = scanProgress > step.num * 30;
              return (
                <div
                  key={i}
                  className="flex items-start gap-3 p-3 rounded-2xl transition-all"
                  style={done ? glassGreen : glassDark}
                >
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 transition-all"
                    style={{
                      background: done ? 'rgba(34,197,94,0.25)' : 'rgba(255,255,255,0.08)',
                      border: done ? '1px solid rgba(34,197,94,0.4)' : '1px solid rgba(255,255,255,0.12)',
                    }}
                  >
                    {done
                      ? <CheckCircle size={14} color="#22c55e" strokeWidth={2} />
                      : <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: '11px', fontWeight: 800 }}>{step.num}</span>
                    }
                  </div>
                  <p style={{ fontSize: '13px', color: done ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.4)', lineHeight: '18px', fontWeight: done ? 600 : 400 }}>
                    {step.text}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Manual entry */}
          <button
            onClick={() => setScanState('manual')}
            className="mt-8 flex items-center gap-2 px-4 py-2 rounded-full"
            style={glassDark}
          >
            <AlertCircle size={14} color="rgba(255,255,255,0.4)" />
            <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '12px', fontWeight: 600 }}>QR tidak terbaca? Masukkan kode manual</span>
          </button>
        </div>
      )}

      <NavBar />
    </div>
  );
}
