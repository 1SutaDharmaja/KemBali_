import { useState } from 'react';
import { Search, Navigation, MapPin, Clock, ChevronRight, X } from 'lucide-react';
import { NavBar } from '../NavBar';

const glassLight = {
  background: 'rgba(255,255,255,0.82)',
  border: '1px solid rgba(255,255,255,0.95)',
  backdropFilter: 'blur(20px)',
  WebkitBackdropFilter: 'blur(20px)',
  boxShadow: '0 4px 24px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,1)',
};

const wasteTypes = ['Semua', 'PET', 'HDPE', 'PP', 'LDPE'];

const bins = [
  { id: 1, name: 'KemBali Box — Seminyak Sq', distance: '120m', types: ['PET', 'HDPE'], capacity: 65, lat: 48, lng: 55, price: 'Rp 3.000/kg' },
  { id: 2, name: 'KemBali Box — Kuta Beach', distance: '350m', types: ['PET', 'PP'], capacity: 40, lat: 32, lng: 70, price: 'Rp 2.000/kg' },
  { id: 3, name: 'KemBali Box — Legian St.', distance: '480m', types: ['LDPE', 'HDPE'], capacity: 80, lat: 62, lng: 38, price: 'Rp 1.500/kg' },
  { id: 4, name: 'KemBali Box — Ngurah Rai', distance: '620m', types: ['PET', 'HDPE', 'PP'], capacity: 25, lat: 72, lng: 62, price: 'Rp 2.500/kg' },
  { id: 5, name: 'KemBali Box — Sanur Plaza', distance: '850m', types: ['PET', 'LDPE'], capacity: 55, lat: 22, lng: 45, price: 'Rp 2.000/kg' },
];

function CapacityBar({ value }: { value: number }) {
  const color = value < 50 ? '#22c55e' : value < 75 ? '#f59e0b' : '#ef4444';
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(0,0,0,0.08)' }}>
        <div className="h-full rounded-full transition-all" style={{ width: `${value}%`, background: color }} />
      </div>
      <span style={{ fontSize: '11px', color, fontWeight: 700 }}>{value}%</span>
    </div>
  );
}

export function MapScreen() {
  const [activeFilter, setActiveFilter] = useState('Semua');
  const [selectedBin, setSelectedBin] = useState<typeof bins[0] | null>(null);
  const [searchText, setSearchText] = useState('');
  const [centered, setCentered] = useState(false);

  const filteredBins = bins.filter(b =>
    (activeFilter === 'Semua' || b.types.includes(activeFilter)) &&
    (searchText === '' || b.name.toLowerCase().includes(searchText.toLowerCase()))
  );

  const handleNavigate = (bin: typeof bins[0]) => {
    window.open(`https://maps.google.com/?q=KemBali+Bin+${encodeURIComponent(bin.name)}+Bali`, '_blank');
  };

  const handleMyLocation = () => {
    setCentered(true);
    setTimeout(() => setCentered(false), 1500);
  };

  return (
    <div className="flex flex-col w-full min-h-screen" style={{ fontFamily: 'Nunito, sans-serif', background: '#F0F4F1' }}>
      {/* Map area */}
      <div className="relative w-full" style={{ height: '58vh' }}>
        {/* Mock map background */}
        <div className="absolute inset-0 overflow-hidden" style={{ background: 'linear-gradient(180deg, #dff0e0 0%, #e8f4ea 100%)' }}>
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="grid" width="12" height="12" patternUnits="userSpaceOnUse">
                <path d="M 12 0 L 0 0 0 12" fill="none" stroke="#b8dfc0" strokeWidth="0.25" />
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#grid)" />
            <line x1="0" y1="45" x2="100" y2="45" stroke="rgba(255,255,255,0.9)" strokeWidth="2" />
            <line x1="0" y1="70" x2="100" y2="70" stroke="rgba(255,255,255,0.7)" strokeWidth="1.2" />
            <line x1="30" y1="0" x2="30" y2="100" stroke="rgba(255,255,255,0.9)" strokeWidth="2" />
            <line x1="65" y1="0" x2="65" y2="100" stroke="rgba(255,255,255,0.7)" strokeWidth="1.2" />
            <line x1="0" y1="25" x2="100" y2="25" stroke="rgba(255,255,255,0.5)" strokeWidth="0.8" />
            <line x1="50" y1="0" x2="50" y2="100" stroke="rgba(255,255,255,0.5)" strokeWidth="0.8" />
            <rect x="32" y="47" width="16" height="20" fill="rgba(255,255,255,0.5)" rx="1" />
            <rect x="52" y="47" width="12" height="20" fill="rgba(255,255,255,0.5)" rx="1" />
            <rect x="32" y="27" width="16" height="16" fill="rgba(255,255,255,0.5)" rx="1" />
            <rect x="52" y="27" width="12" height="16" fill="rgba(255,255,255,0.5)" rx="1" />
            <rect x="2" y="27" width="26" height="16" fill="rgba(255,255,255,0.5)" rx="1" />
            <rect x="68" y="27" width="30" height="16" fill="rgba(255,255,255,0.5)" rx="1" />
            <ellipse cx="15" cy="80" rx="12" ry="8" fill="rgba(147,210,255,0.5)" />
          </svg>

          {/* Bin markers */}
          {filteredBins.map((bin) => {
            const isSelected = selectedBin?.id === bin.id;
            return (
              <button
                key={bin.id}
                onClick={() => setSelectedBin(bin)}
                className="absolute flex flex-col items-center transition-transform"
                style={{
                  left: `${bin.lng}%`, top: `${bin.lat}%`,
                  transform: `translate(-50%, -100%) scale(${isSelected ? 1.2 : 1})`,
                }}
              >
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center"
                  style={{
                    background: isSelected
                      ? 'linear-gradient(135deg, #FEC128, #F59E0B)'
                      : 'linear-gradient(135deg, #006837, #1A7A42)',
                    border: '2.5px solid white',
                    boxShadow: isSelected
                      ? '0 4px 16px rgba(254,193,40,0.5)'
                      : '0 4px 12px rgba(0,104,55,0.4)',
                  }}
                >
                  <MapPin size={15} color="white" fill="white" strokeWidth={0.5} />
                </div>
                <div
                  className="w-0 h-0"
                  style={{
                    borderLeft: '5px solid transparent',
                    borderRight: '5px solid transparent',
                    borderTop: `7px solid ${isSelected ? '#F59E0B' : '#006837'}`,
                  }}
                />
              </button>
            );
          })}

          {/* User location */}
          <div
            className="absolute flex items-center justify-center"
            style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}
          >
            <div
              className="w-5 h-5 rounded-full bg-white shadow-md flex items-center justify-center"
              style={{ boxShadow: '0 0 0 3px rgba(59,130,246,0.3)' }}
            >
              <div className="w-3 h-3 rounded-full bg-blue-500" />
            </div>
            {centered && (
              <div className="absolute w-14 h-14 rounded-full border-2 border-blue-400 animate-ping opacity-60" />
            )}
          </div>
        </div>

        {/* Search bar — glass */}
        <div className="absolute top-12 left-4 right-4 z-10">
          <div
            className="rounded-2xl flex items-center px-4 h-12 gap-3"
            style={{ ...glassLight, boxShadow: '0 8px 32px rgba(0,0,0,0.12)' }}
          >
            <Search size={18} color="#9CA3AF" strokeWidth={2} />
            <input
              className="flex-1 outline-none bg-transparent"
              placeholder="Cari KemBali Box terdekat..."
              value={searchText}
              onChange={e => setSearchText(e.target.value)}
              style={{ fontFamily: 'Nunito, sans-serif', color: '#374151', fontSize: '14px' }}
            />
            {searchText && (
              <button onClick={() => setSearchText('')}>
                <X size={16} color="#9CA3AF" />
              </button>
            )}
          </div>
        </div>

        {/* Filter pills — glass */}
        <div className="absolute z-10 flex gap-2 overflow-x-auto px-4" style={{ top: '112px' }}>
          {wasteTypes.map(type => (
            <button
              key={type}
              onClick={() => setActiveFilter(type)}
              className="flex-shrink-0 px-4 py-1.5 rounded-full transition-all"
              style={
                activeFilter === type
                  ? {
                      background: 'linear-gradient(135deg, #006837, #1A7A42)',
                      color: 'white',
                      fontSize: '12px',
                      fontWeight: 800,
                      fontFamily: 'Nunito, sans-serif',
                      boxShadow: '0 4px 12px rgba(0,104,55,0.35)',
                      border: '1px solid rgba(255,255,255,0.2)',
                    }
                  : {
                      ...glassLight,
                      color: '#374151',
                      fontSize: '12px',
                      fontWeight: 700,
                      fontFamily: 'Nunito, sans-serif',
                    }
              }
            >
              {type}
            </button>
          ))}
        </div>

        {/* My location btn — glass */}
        <button
          onClick={handleMyLocation}
          className="absolute bottom-4 right-4 w-11 h-11 rounded-full flex items-center justify-center z-10 transition-all"
          style={{
            ...glassLight,
            boxShadow: centered
              ? '0 0 0 4px rgba(59,130,246,0.3), 0 8px 24px rgba(0,0,0,0.12)'
              : '0 8px 24px rgba(0,0,0,0.12)',
          }}
        >
          <Navigation size={18} color="#006837" strokeWidth={2} />
        </button>

        {/* Selected bin floating card — glass */}
        {selectedBin && (
          <div
            className="absolute bottom-4 left-4 right-16 z-10 rounded-3xl p-4"
            style={{ ...glassLight, boxShadow: '0 12px 40px rgba(0,0,0,0.15)' }}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p style={{ fontSize: '13px', fontWeight: 800, color: '#1A1A1A', lineHeight: '17px' }}>{selectedBin.name}</p>
                <p style={{ fontSize: '11px', color: '#858585', marginTop: '3px' }}>
                  <Clock size={10} strokeWidth={2} className="inline mr-1" />
                  {selectedBin.distance} dari lokasiku
                </p>
                <div className="flex gap-1.5 mt-2 flex-wrap">
                  {selectedBin.types.map(t => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded-full"
                      style={{ background: 'rgba(0,104,55,0.1)', fontSize: '10px', color: '#006837', fontWeight: 800, border: '1px solid rgba(0,104,55,0.2)' }}
                    >
                      {t}
                    </span>
                  ))}
                  <span
                    className="px-2 py-0.5 rounded-full"
                    style={{ background: 'rgba(254,193,40,0.15)', fontSize: '10px', color: '#D97706', fontWeight: 800, border: '1px solid rgba(254,193,40,0.3)' }}
                  >
                    {selectedBin.price}
                  </span>
                </div>
                <div className="mt-2">
                  <p style={{ fontSize: '10px', color: '#858585', marginBottom: '4px' }}>Kapasitas bin</p>
                  <CapacityBar value={selectedBin.capacity} />
                </div>
              </div>
              <button onClick={() => setSelectedBin(null)} className="ml-3 w-7 h-7 rounded-full flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.06)' }}>
                <X size={14} color="#6B7280" />
              </button>
            </div>
            <button
              onClick={() => handleNavigate(selectedBin)}
              className="mt-3 w-full h-10 rounded-2xl flex items-center justify-center gap-2"
              style={{ background: 'linear-gradient(135deg, #006837, #1A7A42)', boxShadow: '0 4px 16px rgba(0,104,55,0.3)' }}
            >
              <Navigation size={13} color="white" strokeWidth={2} />
              <span style={{ color: 'white', fontSize: '13px', fontWeight: 800 }}>Navigasi ke Sini</span>
            </button>
          </div>
        )}
      </div>

      {/* Nearby list — frosted white bottom sheet */}
      <div
        className="flex-1 -mt-5 px-4 pt-5 pb-24 overflow-y-auto"
        style={{
          background: 'rgba(255,255,255,0.88)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          borderRadius: '28px 28px 0 0',
          boxShadow: '0 -4px 24px rgba(0,0,0,0.08)',
        }}
      >
        {/* Handle bar */}
        <div className="w-10 h-1 rounded-full mx-auto mb-4" style={{ background: 'rgba(0,0,0,0.15)' }} />
        <div className="flex items-center justify-between mb-4">
          <p style={{ fontSize: '15px', fontWeight: 800, color: '#1A1A1A' }}>
            KemBali Box Terdekat
          </p>
          <span
            className="px-2.5 py-1 rounded-full"
            style={{ background: 'rgba(0,104,55,0.1)', fontSize: '11px', color: '#006837', fontWeight: 800 }}
          >
            {filteredBins.length} lokasi
          </span>
        </div>
        <div className="flex flex-col gap-3">
          {filteredBins.map(bin => (
            <button
              key={bin.id}
              onClick={() => setSelectedBin(bin)}
              className="flex items-center gap-3 p-3.5 rounded-2xl text-left transition-all"
              style={{
                background: selectedBin?.id === bin.id ? 'rgba(0,104,55,0.08)' : 'rgba(245,247,244,0.8)',
                border: selectedBin?.id === bin.id ? '1px solid rgba(0,104,55,0.25)' : '1px solid rgba(255,255,255,0.6)',
              }}
            >
              <div
                className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: selectedBin?.id === bin.id ? 'rgba(0,104,55,0.15)' : 'rgba(0,104,55,0.08)',
                  border: '1px solid rgba(0,104,55,0.12)',
                }}
              >
                <MapPin size={18} color="#006837" strokeWidth={2} />
              </div>
              <div className="flex-1 min-w-0">
                <p style={{ fontSize: '13px', fontWeight: 700, color: '#1A1A1A' }}>{bin.name}</p>
                <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                  <span style={{ fontSize: '11px', color: '#858585' }}>{bin.distance}</span>
                  <span style={{ fontSize: '11px', color: '#D1D5DB' }}>•</span>
                  {bin.types.map(t => (
                    <span key={t} style={{ fontSize: '10px', color: '#006837', fontWeight: 700 }}>{t}</span>
                  ))}
                </div>
              </div>
              <div className="flex flex-col items-end gap-1.5 min-w-[60px]">
                <CapacityBar value={bin.capacity} />
                <ChevronRight size={14} color="#9CA3AF" />
              </div>
            </button>
          ))}
        </div>
      </div>

      <NavBar />
    </div>
  );
}
