import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Search, Star, MapPin, Clock, Instagram, Globe, X, Phone, TrendingUp, Users, Heart, Recycle, Building2 } from 'lucide-react';
import { NavBar } from '../NavBar';
import { toast } from 'sonner';

const glass = {
  background: 'rgba(255,255,255,0.82)',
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

// ─── UMKM LOKAL ───────────────────────────────────────────────
const umkmList = [
  {
    id: 1, name: 'Warung Bu Wayan', category: 'Kuliner', subcat: 'Masakan Bali',
    color: '#FFF3E0', avatarColor: '#F59E0B', rating: 4.8, distance: '1.2 km',
    hours: '09:00–22:00', isOpen: true,
    address: 'Jl. Kayu Aya No.5, Seminyak, Kuta, Badung',
    desc: 'Warung masakan Bali autentik. Bergabung dengan KemBali agar poin plastik warga bisa dibelanjakan di sini — setiap tukar voucher langsung menghidupkan dapur Bu Wayan.',
    instagram: 'warungbuwayan', facebook: 'Warung Bu Wayan',
    impact: 'Omzet naik 30% sejak jadi mitra', workers: 3,
    vouchers: [
      { label: 'Diskon 20% semua menu', points: 50 },
      { label: 'Gratis es kelapa muda', points: 25 },
    ],
  },
  {
    id: 2, name: 'Kopi Subak', category: 'Kuliner', subcat: 'Kopi Specialty',
    color: '#E8F5E9', avatarColor: '#006837', rating: 4.9, distance: '4.5 km',
    hours: '07:00–21:00', isOpen: true,
    address: 'Jl. Raya Ubud No.12, Ubud, Gianyar',
    desc: 'Kopi organik dari perkebunan subak Bali. Wayan memberdayakan 12 petani lokal — setiap cangkir kopi yang kamu beli dengan poin plastik mendukung seluruh rantai petani di Ubud.',
    instagram: 'kopisubak.bali', facebook: 'Kopi Subak Bali',
    impact: '12 petani lokal diberdayakan', workers: 12,
    vouchers: [
      { label: 'Buy 1 Get 1 manual brew', points: 80 },
      { label: 'Diskon 15% semua minuman', points: 40 },
    ],
  },
  {
    id: 3, name: 'Bali Eco Shop', category: 'Belanja', subcat: 'Produk Zero-Waste',
    color: '#E3F2FD', avatarColor: '#2196F3', rating: 4.6, distance: '2.1 km',
    hours: '10:00–20:00', isOpen: true,
    address: 'Jl. Legian No.88, Kuta, Badung',
    desc: 'Toko produk ramah lingkungan: sedotan bambu, tas kain, sabun alami. Setiap pembelian dengan poin plastik mendukung misi zero-waste mereka dan mengurangi produk berbahan kimia.',
    instagram: 'baliecoshop', facebook: 'Bali Eco Shop',
    impact: '500+ produk eco terjual lewat KemBali', workers: 5,
    vouchers: [
      { label: 'Gratis tas kanvas KemBali Edition', points: 100 },
      { label: 'Diskon 10% semua produk', points: 45 },
    ],
  },
  {
    id: 4, name: 'Jamu Bali Segar', category: 'Kesehatan', subcat: 'Herbal Tradisional',
    color: '#F3E5F5', avatarColor: '#9C27B0', rating: 4.7, distance: '3.0 km',
    hours: '08:00–18:00', isOpen: true,
    address: 'Jl. Gajah Mada No.34, Denpasar Barat, Denpasar',
    desc: 'Jamu tradisional Bali dari rempah pilihan lokal. Dibuat oleh ibu-ibu pengrajin herbal yang menggantungkan hidup dari usaha kecil ini. Poin plastikmu = penghasilan mereka.',
    instagram: 'jamubalisegar', facebook: 'Jamu Bali Segar',
    impact: '8 ibu pengrajin herbal didukung', workers: 8,
    vouchers: [
      { label: 'Gratis 1 botol jamu 500ml', points: 60 },
    ],
  },
  {
    id: 5, name: 'Toko Tenun Bali', category: 'Kerajinan', subcat: 'Tenun Tradisional',
    color: '#FFF8E1', avatarColor: '#D97706', rating: 4.5, distance: '6.2 km',
    hours: '09:00–19:00', isOpen: false,
    address: 'Jl. Raya Batuan, Sukawati, Gianyar',
    desc: 'Kain tenun tradisional Bali hasil karya pengrajin Gianyar. Menjaga warisan budaya sekaligus memberi penghasilan adil bagi para penenun yang sudah berusia 60+ tahun.',
    instagram: 'tenunbali.id', facebook: 'Tenun Bali Official',
    impact: 'Menjaga warisan 20 pengrajin senior', workers: 20,
    vouchers: [
      { label: 'Diskon 15% semua kain tenun', points: 70 },
      { label: 'Gratis selendang mini', points: 120 },
    ],
  },
  {
    id: 6, name: 'Laundry Go Green', category: 'Jasa', subcat: 'Laundry Eco-Friendly',
    color: '#E8F5E9', avatarColor: '#22c55e', rating: 4.4, distance: '1.8 km',
    hours: '08:00–20:00', isOpen: true,
    address: 'Jl. Arjuna No.7, Legian, Kuta, Badung',
    desc: 'Laundry menggunakan deterjen bio-degradable dan hemat air. Setiap kali kamu menggunakan voucher KemBali di sini, kamu juga memilih gaya hidup yang lebih bertanggung jawab.',
    instagram: 'laundrygogreen', facebook: 'Laundry Go Green Bali',
    impact: 'Hemat 500L air/hari vs. laundry biasa', workers: 4,
    vouchers: [
      { label: 'Gratis 3 kg laundry', points: 90 },
    ],
  },
  {
    id: 7, name: 'Sari Rasa Kuta', category: 'Kuliner', subcat: 'Seafood & Nusantara',
    color: '#FFF3E0', avatarColor: '#EF4444', rating: 4.6, distance: '0.9 km',
    hours: '11:00–23:00', isOpen: true,
    address: 'Jl. Pantai Kuta No.22, Kuta, Badung',
    desc: 'Restoran seafood lokal di tepi pantai Kuta. Semua bahan dari nelayan lokal Bali. Setiap meja yang terisi lewat voucher KemBali berarti satu keluarga nelayan mendapat hasil lebih baik.',
    instagram: 'sarirasakuta', facebook: 'Sari Rasa Kuta',
    impact: 'Sumber bahan dari 6 nelayan lokal', workers: 6,
    vouchers: [
      { label: 'Diskon 25% untuk 2 porsi', points: 65 },
      { label: 'Gratis es kelapa muda', points: 25 },
    ],
  },
  {
    id: 8, name: 'Bali Surf & Gear', category: 'Belanja', subcat: 'Peralatan Surfing',
    color: '#E3F2FD', avatarColor: '#0EA5E9', rating: 4.3, distance: '3.7 km',
    hours: '09:00–18:00', isOpen: true,
    address: 'Jl. Batu Bolong No.99, Canggu, Badung',
    desc: 'Toko surfing lokal Canggu yang dimiliki pemuda Bali. Bersaing dengan brand besar tidak mudah — dukungan komunitas KemBali membantu mereka tetap eksis dan berkembang.',
    instagram: 'balisurfgear', facebook: 'Bali Surf & Gear',
    impact: 'Bersaing adil dengan brand internasional', workers: 4,
    vouchers: [
      { label: 'Diskon 15% semua produk', points: 80 },
    ],
  },
  {
    id: 9, name: 'Panti Asuhan Dharma Bhakti', category: 'Sosial', subcat: 'Panti Asuhan',
    color: '#FCE4EC', avatarColor: '#E91E63', rating: 5.0, distance: '3.5 km',
    hours: 'Senin–Sabtu, 08:00–17:00', isOpen: true,
    address: 'Jl. Nangka Selatan No.12, Denpasar Selatan, Denpasar',
    desc: 'Merawat 34 anak yatim piatu dan anak dari keluarga tidak mampu. Donasi poin KemBali langsung digunakan untuk biaya pendidikan, makanan bergizi, dan kebutuhan harian anak-anak.',
    instagram: 'panthidharmabhakti', facebook: 'Panti Asuhan Dharma Bhakti Bali',
    impact: '34 anak terdampak langsung', workers: 34,
    vouchers: [
      { label: 'Donasi pendidikan 1 bulan', points: 200 },
      { label: 'Donasi perlengkapan sekolah', points: 100 },
    ],
  },
];

const umkmCategories = ['Semua', 'Kuliner', 'Belanja', 'Kerajinan', 'Kesehatan', 'Jasa', 'Sosial'];

// ─── ORGANISASI LINGKUNGAN ────────────────────────────────────
const orgList = [
  {
    id: 1, name: 'Eco Bali Recycling', color: '#E8F5E9', avatarColor: '#006837',
    tagline: 'Pusat Daur Ulang Plastik Terbesar di Bali',
    desc: 'Eco Bali Recycling menerima dan memproses ribuan ton plastik PET, HDPE, PP, dan LDPE setiap tahunnya. Plastik yang kamu setor lewat KemBali diteruskan ke fasilitas ini untuk diproses menjadi bahan baku industri baru.',
    mission: 'Mengolah sampah plastik Bali menjadi produk bernilai ekonomi',
    area: 'Seluruh Bali (antar-jemput tersedia)',
    types: ['PET', 'HDPE', 'PP', 'LDPE', 'Campuran'],
    address: 'Jl. Cargo Permai No.8, Denpasar Utara, Denpasar',
    instagram: 'ecobalirecycling', website: 'https://ecobalibali.com',
    hasDropoff: true, workers: 45,
    impact: '500+ ton plastik diproses/tahun',
  },
  {
    id: 2, name: 'Malu Dong!', color: '#FFF8E1', avatarColor: '#F59E0B',
    tagline: 'Gerakan Sosial Anti-Buang Sampah Sembarangan',
    desc: 'Malu Dong! mengajak masyarakat Bali untuk malu membuang sampah sembarangan melalui edukasi, aksi bersih, dan media sosial. KemBali bermitra dengan Malu Dong! untuk edukasi komunitas tentang nilai plastik daur ulang.',
    mission: 'Mengubah perilaku masyarakat Bali lewat rasa malu yang positif',
    area: 'Seluruh Bali — berbasis komunitas lokal',
    types: ['PET', 'HDPE', 'Campuran'],
    address: 'Bali-wide (komunitas tersebar di setiap kabupaten)',
    instagram: 'maludong', website: 'https://maludong.com',
    hasDropoff: false, workers: 200,
    impact: '200+ relawan aktif se-Bali',
  },
  {
    id: 3, name: 'Sungai Watch', color: '#E3F2FD', avatarColor: '#2196F3',
    tagline: 'Bersihkan 1.000 Sungai Bali dari Plastik',
    desc: 'Sungai Watch memasang jaring penangkap sampah di sungai-sungai Bali sebelum plastik mencapai laut. Plastik yang tertangkap diproses bersama mitra daur ulang termasuk ekosistem KemBali.',
    mission: 'Mencegah plastik masuk laut lewat monitoring sungai',
    area: 'Tabanan, Denpasar, Gianyar, Buleleng — 500+ sungai',
    types: ['PET', 'HDPE', 'PP', 'LDPE'],
    address: 'HQ: Tabanan, Bali',
    instagram: 'sungaiwatch', website: 'https://sungaiwatch.org',
    hasDropoff: true, workers: 60,
    impact: '500+ jaring terpasang di sungai Bali',
  },
  {
    id: 4, name: 'Bye Bye Plastic Bags', color: '#FCE4EC', avatarColor: '#E91E63',
    tagline: 'Gerakan Global Asal Bali oleh Melati & Isabel Wijsen',
    desc: 'Didirikan dua bersaudara asal Bali saat usia 10 dan 12 tahun. Berhasil mendorong larangan kantong plastik di Bali 2019 dan menginspirasi 30+ negara. KemBali berkolaborasi untuk edukasi generasi muda tentang daur ulang.',
    mission: 'Menghapus kantong plastik sekali pakai dari budaya konsumsi',
    area: 'Bali & Global (30+ negara)',
    types: ['LDPE', 'Kantong Plastik'],
    address: 'Canggu, Bali (HQ global)',
    instagram: 'byebyeplasticbags', website: 'https://byebyeplasticbags.com',
    hasDropoff: false, workers: 35,
    impact: 'Kebijakan plastik Bali 2019 lahir dari gerakan ini',
  },
  {
    id: 5, name: 'BALI WISE', color: '#F3E5F5', avatarColor: '#9C27B0',
    tagline: 'Daur Ulang Plastik untuk Pemberdayaan Perempuan',
    desc: 'BALI WISE melatih perempuan kurang mampu untuk mengolah plastik LDPE menjadi produk kerajinan bernilai jual. Sebagian plastik LDPE dari KemBali Box disalurkan ke program ini untuk menjadi bahan baku kerajinan mereka.',
    mission: 'Mengangkat taraf hidup perempuan Bali lewat ekonomi daur ulang',
    area: 'Denpasar, Gianyar, Badung',
    types: ['LDPE', 'PP', 'Campuran'],
    address: 'Jl. Raya Kuta No.55, Denpasar Selatan, Denpasar',
    instagram: 'baliwiseprogram', website: 'https://baliwise.org',
    hasDropoff: true, workers: 80,
    impact: '80+ perempuan berdaya lewat daur ulang',
  },
  {
    id: 6, name: 'Wisnu Foundation', color: '#E8F5E9', avatarColor: '#2E7D32',
    tagline: 'Advokasi Lingkungan Berbasis Desa Adat Bali',
    desc: 'Wisnu Foundation mendorong pengelolaan sampah berbasis desa adat (banjar) di seluruh Bali. KemBali berkolaborasi untuk memperluas jaringan KemBali Box ke desa-desa adat yang dibina Wisnu Foundation.',
    mission: 'Mengintegrasikan sistem daur ulang ke tata kelola desa adat Bali',
    area: 'Seluruh Kabupaten Bali — 80+ desa binaan',
    types: ['PET', 'HDPE', 'PP', 'LDPE'],
    address: 'Jl. Gunung Tangkuban Perahu No.101, Denpasar Utara, Denpasar',
    instagram: 'wisnufoundation', website: 'https://wisnu.or.id',
    hasDropoff: false, workers: 120,
    impact: '80+ desa adat terlibat program lingkungan',
  },
];

// ─── RESORT & BEACH CLUB ─────────────────────────────────────
const resortList = [
  {
    id: 1, name: "Finns Beach Club", category: 'Beach Club', tier: 'Premium',
    color: '#E3F2FD', avatarColor: '#0EA5E9',
    address: 'Jl. Pantai Berawa, Canggu, Badung',
    desc: 'Beach club terbesar di Bali. Tamu yang membawa sampah plastik dari pantai mendapat kredit F&B yang bisa dipakai di Finns. Program ini mendorong tamu internasional untuk aktif membersihkan pantai Bali.',
    instagram: 'finnsbeachclub', website: 'https://finnsbeachclub.com',
    program: 'Bawa 1 kg plastik pantai → Kredit Rp 50.000',
    impact: '2 ton plastik pantai terkumpul/bulan',
    vouchers: [{ label: 'F&B Credit Rp 50.000', points: 150 }, { label: 'Diskon akses club 20%', points: 200 }],
  },
  {
    id: 2, name: 'Potato Head Beach Club', category: 'Beach Club', tier: 'Premium',
    color: '#FFF3E0', avatarColor: '#F59E0B',
    address: 'Jl. Petitenget No.51B, Seminyak, Badung',
    desc: 'Iconic beach club Seminyak yang sudah punya komitmen kuat terhadap sustainability. Bermitra dengan KemBali untuk memastikan plastik dari operasional beach club terkelola dengan benar dan mendukung UMKM lokal.',
    instagram: 'potatoheadbali', website: 'https://ptthdexperience.com',
    program: 'Drop plastik → Kredit bar + food',
    impact: 'Zero single-use plastic sejak 2019',
    vouchers: [{ label: 'Cocktail gratis 1x', points: 180 }, { label: 'Akses pool seharian', points: 300 }],
  },
  {
    id: 3, name: 'Single Fin Bali', category: 'Beach Club', tier: 'Lokal',
    color: '#E8F5E9', avatarColor: '#006837',
    address: 'Jl. Mamo, Uluwatu, Badung',
    desc: 'Bar & beach club ikonik di tebing Uluwatu favorit para surfer. Komunitas surfer yang aktif membersihkan pantai mendapat reward langsung di Single Fin melalui program KemBali Beach Warriors.',
    instagram: 'singlefinbali', website: 'https://singlefinbali.com',
    program: 'Beach cleanup → Minuman gratis',
    impact: 'Komunitas surfer bersih Pantai Uluwatu',
    vouchers: [{ label: 'Minuman gratis 1x', points: 100 }, { label: 'Diskon sunset session 15%', points: 120 }],
  },
  {
    id: 4, name: 'Four Seasons Resort Bali', category: 'Resort', tier: 'Luxury',
    color: '#F3E5F5', avatarColor: '#9C27B0',
    address: 'Jimbaran & Sayan, Bali',
    desc: 'Sebagai bagian dari komitmen ESG global Four Seasons, resort di Bali bermitra dengan KemBali untuk program tamu: setiap tamu yang mengembalikan plastik selama menginap mendapat donasi ke komunitas lokal atas nama mereka.',
    instagram: 'fsbali', website: 'https://fourseasons.com/bali',
    program: 'Tamu setor plastik → Donasi ke UMKM atas nama tamu',
    impact: 'Program CSR resort kelas dunia',
    vouchers: [{ label: 'Spa credit USD 30', points: 400 }, { label: 'Dinner credit USD 50', points: 500 }],
  },
  {
    id: 5, name: 'Alaya Resort Ubud', category: 'Resort', tier: 'Butik',
    color: '#FFF8E1', avatarColor: '#D97706',
    address: 'Jl. Hanoman, Ubud, Gianyar',
    desc: 'Resort butik Ubud yang berkomitmen total pada local sourcing dan sustainability. Seluruh plastik operasional resort dikelola lewat KemBali, dan tamu bisa menukar poin untuk pengalaman lokal autentik Ubud.',
    instagram: 'alayaresortubud', website: 'https://alayahotels.com',
    program: 'Poin plastik tamu → Pengalaman budaya lokal',
    impact: '100% plastik resort terkelola lewat KemBali',
    vouchers: [{ label: 'Cooking class masakan Bali', points: 250 }, { label: 'Spa treatment 60 menit', points: 350 }],
  },
  {
    id: 6, name: 'Atlas Beach Fest', category: 'Beach Club', tier: 'Premium',
    color: '#E3F2FD', avatarColor: '#14B8A6',
    address: 'Jl. Pantai Batu Bolong, Canggu, Badung',
    desc: 'Beach club terbaru Canggu yang menjadi benchmark sustainability di industri beach club Bali. Program KemBali diintegrasikan langsung ke sistem loyalitas Atlas sehingga tamu dapat reward sambil membantu UMKM.',
    instagram: 'atlasbeachfest', website: 'https://atlasbeachfest.com',
    program: 'Setor plastik di Atlas → Poin loyalty double',
    impact: 'Sistem poin terintegrasi langsung dengan KemBali',
    vouchers: [{ label: 'F&B Credit Rp 75.000', points: 160 }, { label: 'VIP table upgrade', points: 280 }],
  },
];

const tabs = ['UMKM Lokal', 'Organisasi', 'Resort & Beach Club'] as const;
type Tab = typeof tabs[number];

// ─── Shared Bottom Sheet ──────────────────────────────────────
type SheetItem = { name: string; address: string; instagram: string; website?: string; facebook?: string; desc: string; color: string; avatarColor: string; vouchers: { label: string; points: number }[]; impact?: string; [key: string]: any };

function DetailSheet({ item, onClose, onRedeem }: { item: SheetItem; onClose: () => void; onRedeem: (v: { label: string; points: number }) => void }) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-end" style={{ fontFamily: 'Nunito, sans-serif' }}>
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-t-3xl overflow-y-auto" style={{ maxHeight: '88vh' }}>
        <div className="h-20 flex items-end px-5 pb-3 relative" style={{ background: item.color }}>
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-md absolute -bottom-7 left-5"
            style={{ background: item.avatarColor }}>
            <span style={{ color: 'white', fontSize: '24px', fontWeight: 900 }}>{item.name[0]}</span>
          </div>
          <button onClick={onClose} className="ml-auto w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: 'rgba(0,0,0,0.12)' }}>
            <X size={15} color="#374151" />
          </button>
        </div>

        <div className="px-5 pt-10 pb-10 flex flex-col gap-4">
          <div>
            <p style={{ fontSize: '21px', fontWeight: 900, color: '#1A1A1A', letterSpacing: '-0.3px' }}>{item.name}</p>
            {item.tagline && <p style={{ fontSize: '13px', color: '#006837', fontWeight: 700, marginTop: '3px' }}>{item.tagline}</p>}
            {item.category && !item.tagline && (
              <span className="inline-block mt-1 px-3 py-1 rounded-full"
                style={{ background: 'rgba(0,104,55,0.1)', fontSize: '12px', color: '#006837', fontWeight: 700 }}>
                {item.category}{item.subcat ? ` · ${item.subcat}` : ''}
              </span>
            )}
          </div>

          <p style={{ fontSize: '14px', color: '#4B5563', lineHeight: '22px' }}>{item.desc}</p>

          {/* Impact */}
          {item.impact && (
            <div className="flex items-center gap-3 p-3 rounded-2xl"
              style={{ background: 'rgba(0,104,55,0.07)', border: '1px solid rgba(0,104,55,0.15)' }}>
              <TrendingUp size={16} color="#006837" />
              <p style={{ fontSize: '13px', color: '#006837', fontWeight: 700 }}>{item.impact}</p>
            </div>
          )}

          {/* Info rows */}
          <div className="flex flex-col gap-2">
            <div className="flex items-start gap-3 p-3 rounded-2xl" style={{ background: '#F5F7F4' }}>
              <MapPin size={15} color="#006837" className="flex-shrink-0 mt-0.5" />
              <p style={{ fontSize: '13px', color: '#374151', fontWeight: 600 }}>{item.address}</p>
            </div>
            {item.hours && (
              <div className="flex items-center gap-3 p-3 rounded-2xl" style={{ background: '#F5F7F4' }}>
                <Clock size={15} color="#006837" />
                <p style={{ fontSize: '13px', color: '#374151', fontWeight: 600 }}>{item.hours}
                  {item.isOpen !== undefined && (
                    <span className="ml-2 px-2 py-0.5 rounded-full"
                      style={{ background: item.isOpen ? 'rgba(34,197,94,0.15)' : 'rgba(239,68,68,0.1)', fontSize: '10px', color: item.isOpen ? '#16a34a' : '#dc2626', fontWeight: 800 }}>
                      {item.isOpen ? 'Buka' : 'Tutup'}
                    </span>
                  )}
                </p>
              </div>
            )}
            {item.program && (
              <div className="flex items-start gap-3 p-3 rounded-2xl" style={{ background: '#F5F7F4' }}>
                <Recycle size={15} color="#006837" className="flex-shrink-0 mt-0.5" />
                <p style={{ fontSize: '13px', color: '#374151', fontWeight: 600 }}>{item.program}</p>
              </div>
            )}
            {(item.area || item.types) && (
              <div className="p-3 rounded-2xl" style={{ background: '#F5F7F4' }}>
                {item.area && <p style={{ fontSize: '11px', color: '#9CA3AF', marginBottom: '4px' }}>Area cakupan: {item.area}</p>}
                {item.types && (
                  <div className="flex flex-wrap gap-1">
                    {item.types.map((t: string) => (
                      <span key={t} className="px-2 py-0.5 rounded-full"
                        style={{ background: 'rgba(0,104,55,0.1)', fontSize: '11px', color: '#006837', fontWeight: 700 }}>{t}</span>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Social */}
          <div className="flex gap-2">
            <button onClick={() => window.open(`https://instagram.com/${item.instagram}`, '_blank')}
              className="flex-1 h-11 rounded-2xl flex items-center justify-center gap-2 active:scale-95 transition-transform"
              style={{ background: 'linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045)' }}>
              <Instagram size={15} color="white" />
              <span style={{ color: 'white', fontSize: '12px', fontWeight: 800 }}>Instagram</span>
            </button>
            {(item.website || item.facebook) && (
              <button onClick={() => window.open(item.website || `https://facebook.com/${item.facebook}`, '_blank')}
                className="flex-1 h-11 rounded-2xl flex items-center justify-center gap-2 active:scale-95 transition-transform"
                style={{ background: item.website ? 'linear-gradient(135deg, #006837, #1A7A42)' : '#1877F2' }}>
                <Globe size={15} color="white" />
                <span style={{ color: 'white', fontSize: '12px', fontWeight: 800 }}>{item.website ? 'Website' : 'Facebook'}</span>
              </button>
            )}
          </div>

          {/* Vouchers */}
          {item.vouchers?.length > 0 && (
            <div>
              <p style={{ fontSize: '14px', fontWeight: 800, color: '#1A1A1A', marginBottom: '10px' }}>
                🎁 {item.category === 'Sosial' ? 'Donasikan Poinmu' : 'Voucher dari Poin Plastikmu'}
              </p>
              <p style={{ fontSize: '12px', color: '#9CA3AF', marginBottom: '10px' }}>
                Tukar poin plastik daur ulangmu dan langsung mendukung {item.name}
              </p>
              <div className="flex flex-col gap-2">
                {item.vouchers.map((v: { label: string; points: number }, i: number) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-2xl"
                    style={{ background: '#F5F7F4', border: '1px solid #E5E7EB' }}>
                    <div>
                      <p style={{ fontSize: '13px', fontWeight: 700, color: '#1A1A1A' }}>{v.label}</p>
                      <p style={{ fontSize: '11px', color: '#006837', fontWeight: 700 }}>{v.points} poin plastik</p>
                    </div>
                    <button onClick={() => onRedeem(v)}
                      className="px-4 py-2 rounded-xl active:scale-95 transition-transform"
                      style={{ background: item.category === 'Sosial' ? '#E91E63' : '#006837', boxShadow: '0 2px 8px rgba(0,104,55,0.25)' }}>
                      <span style={{ color: 'white', fontSize: '12px', fontWeight: 800 }}>
                        {item.category === 'Sosial' ? 'Donasi' : 'Tukar'}
                      </span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────
export function PartnersScreen() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>('UMKM Lokal');
  const [catFilter, setCatFilter] = useState('Semua');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<SheetItem | null>(null);

  const handleRedeem = (v: { label: string; points: number }) => {
    toast.success(`"${v.label}" berhasil ditukar!`, { description: `${v.points} poin plastikmu mendukung ekosistem lokal Bali` });
    setSelected(null);
    navigate('/redeem');
  };

  const filteredUmkm = umkmList.filter(u =>
    (catFilter === 'Semua' || u.category === catFilter) &&
    (search === '' || u.name.toLowerCase().includes(search.toLowerCase()))
  );

  const filteredOrg = orgList.filter(o =>
    search === '' || o.name.toLowerCase().includes(search.toLowerCase())
  );

  const filteredResort = resortList.filter(r =>
    search === '' || r.name.toLowerCase().includes(search.toLowerCase())
  );

  const tabIcons: Record<Tab, typeof Users> = {
    'UMKM Lokal': Users,
    'Organisasi': Recycle,
    'Resort & Beach Club': Building2,
  };

  return (
    <div className="flex flex-col w-full min-h-screen bg-[#F0F4F1]" style={{ fontFamily: 'Nunito, sans-serif' }}>
      {/* Header */}
      <div className="px-6 pt-12 pb-5 relative overflow-hidden"
        style={{ background: 'linear-gradient(150deg, #004d28 0%, #006837 55%, #1A7A42 100%)' }}>
        <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full opacity-10"
          style={{ background: 'rgba(255,255,255,0.3)' }} />

        <div className="flex items-center gap-3 mb-4 relative z-10">
          <button onClick={() => navigate('/home')}
            className="w-9 h-9 rounded-full flex items-center justify-center active:scale-90 transition-transform" style={glassDark}>
            <ChevronLeft size={18} color="white" strokeWidth={2} />
          </button>
          <div className="flex-1">
            <p style={{ color: 'white', fontSize: '17px', fontWeight: 800 }}>Mitra & Ekosistem KemBali</p>
            <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '11px', fontWeight: 500 }}>Poin plastikmu berputar di sini</p>
          </div>
        </div>

        {/* Impact strip */}
        <div className="flex gap-2 mb-4 relative z-10">
          {[
            { val: `${umkmList.length}`, label: 'UMKM & Panti' },
            { val: `${orgList.length}`, label: 'Org Lingkungan' },
            { val: `${resortList.length}`, label: 'Resort & Beach' },
          ].map((s, i) => (
            <div key={i} className="flex-1 flex flex-col items-center py-2 rounded-2xl"
              style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)' }}>
              <span style={{ color: '#FEC128', fontSize: '16px', fontWeight: 900 }}>{s.val}</span>
              <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '9px', fontWeight: 600, textAlign: 'center' }}>{s.label}</span>
            </div>
          ))}
        </div>

        {/* Tab pills */}
        <div className="flex gap-2 mb-4 relative z-10 overflow-x-auto pb-0.5">
          {tabs.map(t => {
            const Icon = tabIcons[t];
            return (
              <button key={t} onClick={() => { setActiveTab(t); setCatFilter('Semua'); }}
                className="flex-shrink-0 flex items-center gap-1.5 px-4 h-9 rounded-full active:scale-95 transition-transform"
                style={activeTab === t
                  ? { background: 'white', color: '#006837', fontSize: '12px', fontWeight: 800 }
                  : { ...glassDark, color: 'rgba(255,255,255,0.65)', fontSize: '12px', fontWeight: 600 }}>
                <Icon size={13} strokeWidth={2} />
                {t}
              </button>
            );
          })}
        </div>

        {/* Search */}
        <div className="relative z-10 flex items-center gap-3 rounded-2xl px-4 h-11"
          style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.25)' }}>
          <Search size={16} color="rgba(255,255,255,0.6)" />
          <input className="flex-1 bg-transparent outline-none"
            placeholder={`Cari ${activeTab.toLowerCase()}...`}
            value={search} onChange={e => setSearch(e.target.value)}
            style={{ color: 'white', fontSize: '14px', fontFamily: 'Nunito, sans-serif' }} />
        </div>
      </div>

      {/* ── TAB: UMKM LOKAL ──────────────────────────────── */}
      {activeTab === 'UMKM Lokal' && (
        <div className="flex-1 overflow-y-auto pb-24">
          <div className="px-4 pt-3 pb-1">
            <div className="flex gap-2 overflow-x-auto pb-1">
              {umkmCategories.map(c => (
                <button key={c} onClick={() => setCatFilter(c)}
                  className="flex-shrink-0 px-3 py-1.5 rounded-full active:scale-95 transition-transform"
                  style={{ background: catFilter === c ? '#006837' : 'rgba(255,255,255,0.85)', color: catFilter === c ? 'white' : '#374151', fontSize: '12px', fontWeight: 700, boxShadow: catFilter === c ? '0 2px 8px rgba(0,104,55,0.3)' : '0 1px 3px rgba(0,0,0,0.07)' }}>
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Banner */}
          <div className="mx-4 mt-2 mb-3 p-3 rounded-2xl flex items-center gap-3"
            style={{ background: 'rgba(0,104,55,0.07)', border: '1px solid rgba(0,104,55,0.15)' }}>
            <Heart size={16} color="#006837" />
            <p style={{ fontSize: '12px', color: '#006837', fontWeight: 700 }}>
              Tukar poin plastikmu → langsung mendukung UMKM & panti asuhan Bali
            </p>
          </div>

          <div className="px-4 grid grid-cols-2 gap-3">
            {filteredUmkm.map(u => (
              <button key={u.id} onClick={() => setSelected(u as SheetItem)}
                className="rounded-3xl overflow-hidden text-left active:scale-95 transition-transform" style={glass}>
                <div className="h-16 flex items-center justify-center relative" style={{ background: u.color }}>
                  <div className="w-11 h-11 rounded-2xl flex items-center justify-center shadow-sm" style={{ background: u.avatarColor }}>
                    <span style={{ color: 'white', fontSize: '20px', fontWeight: 900 }}>{u.name[0]}</span>
                  </div>
                  <div className="absolute top-1.5 right-1.5 flex flex-col gap-1 items-end">
                    <div className="px-1.5 py-0.5 rounded-full"
                      style={{ background: u.isOpen ? 'rgba(34,197,94,0.2)' : 'rgba(239,68,68,0.15)', border: u.isOpen ? '1px solid rgba(34,197,94,0.4)' : '1px solid rgba(239,68,68,0.3)' }}>
                      <span style={{ fontSize: '8px', fontWeight: 800, color: u.isOpen ? '#16a34a' : '#dc2626' }}>
                        {u.isOpen ? 'Buka' : 'Tutup'}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="p-3">
                  <p style={{ fontSize: '13px', fontWeight: 800, color: '#1A1A1A', lineHeight: '17px' }}>{u.name}</p>
                  <p style={{ fontSize: '10px', color: '#9CA3AF' }}>{u.subcat}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Star size={9} color="#F59E0B" fill="#F59E0B" />
                    <span style={{ fontSize: '10px', color: '#374151', fontWeight: 700 }}>{u.rating}</span>
                    <span style={{ fontSize: '9px', color: '#D1D5DB' }}>· {u.distance}</span>
                  </div>
                  <div className="mt-2 flex items-center gap-1 px-2 py-1 rounded-lg" style={{ background: 'rgba(0,104,55,0.08)' }}>
                    <TrendingUp size={8} color="#006837" />
                    <span style={{ fontSize: '9px', color: '#006837', fontWeight: 700 }}>{u.impact}</span>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="px-2 py-0.5 rounded-full"
                      style={{ background: 'rgba(0,104,55,0.1)', fontSize: '9px', color: '#006837', fontWeight: 700 }}>
                      {u.vouchers.length} voucher
                    </span>
                    <span style={{ fontSize: '10px', color: '#006837', fontWeight: 800 }}>Lihat →</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── TAB: ORGANISASI LINGKUNGAN ─────────────────── */}
      {activeTab === 'Organisasi' && (
        <div className="flex-1 px-4 pt-3 pb-24 overflow-y-auto">
          <div className="mb-3 p-3 rounded-2xl flex items-center gap-3"
            style={{ background: 'rgba(33,150,243,0.07)', border: '1px solid rgba(33,150,243,0.15)' }}>
            <Recycle size={16} color="#2196F3" />
            <p style={{ fontSize: '12px', color: '#1565C0', fontWeight: 700 }}>
              Plastik dari KemBali Box dikelola bersama organisasi-organisasi ini
            </p>
          </div>
          <div className="flex flex-col gap-3">
            {filteredOrg.map(org => (
              <button key={org.id} onClick={() => setSelected(org as SheetItem)}
                className="rounded-3xl overflow-hidden text-left w-full active:scale-95 transition-transform" style={glass}>
                <div className="flex items-start gap-4 p-4">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm"
                    style={{ background: org.avatarColor }}>
                    <span style={{ color: 'white', fontSize: '22px', fontWeight: 900 }}>{org.name[0]}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p style={{ fontSize: '14px', fontWeight: 800, color: '#1A1A1A', lineHeight: '18px' }}>{org.name}</p>
                      {org.hasDropoff && (
                        <span className="flex-shrink-0 px-2 py-0.5 rounded-full"
                          style={{ background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.3)', fontSize: '9px', color: '#16a34a', fontWeight: 800 }}>
                          Drop-off
                        </span>
                      )}
                    </div>
                    <p style={{ fontSize: '12px', color: '#006837', fontWeight: 600, marginTop: '2px' }}>{org.tagline}</p>
                    <div className="flex items-center gap-1 mt-2 px-2 py-1 rounded-lg" style={{ background: 'rgba(0,104,55,0.07)' }}>
                      <Users size={9} color="#006837" />
                      <span style={{ fontSize: '10px', color: '#006837', fontWeight: 700 }}>{org.impact}</span>
                    </div>
                    <div className="flex gap-1 mt-2 flex-wrap">
                      {org.types.map(t => (
                        <span key={t} className="px-1.5 py-0.5 rounded-full"
                          style={{ background: 'rgba(0,104,55,0.08)', fontSize: '9px', color: '#006837', fontWeight: 700 }}>{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── TAB: RESORT & BEACH CLUB ──────────────────── */}
      {activeTab === 'Resort & Beach Club' && (
        <div className="flex-1 px-4 pt-3 pb-24 overflow-y-auto">
          <div className="mb-3 p-3 rounded-2xl flex items-center gap-3"
            style={{ background: 'rgba(14,165,233,0.07)', border: '1px solid rgba(14,165,233,0.15)' }}>
            <Building2 size={16} color="#0EA5E9" />
            <p style={{ fontSize: '12px', color: '#0369A1', fontWeight: 700 }}>
              Bawa & setor plastik di sini — dapat reward premium + dukung UMKM
            </p>
          </div>

          {/* Resort section */}
          <p style={{ fontSize: '12px', fontWeight: 800, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '10px' }}>
            🏖️ Beach Club
          </p>
          <div className="flex flex-col gap-3 mb-5">
            {filteredResort.filter(r => r.category === 'Beach Club').map(r => (
              <button key={r.id} onClick={() => setSelected(r as SheetItem)}
                className="rounded-3xl overflow-hidden text-left w-full active:scale-95 transition-transform" style={glass}>
                <div className="flex items-start gap-4 p-4">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm"
                    style={{ background: r.avatarColor }}>
                    <span style={{ color: 'white', fontSize: '22px', fontWeight: 900 }}>{r.name[0]}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p style={{ fontSize: '14px', fontWeight: 800, color: '#1A1A1A' }}>{r.name}</p>
                      <span className="flex-shrink-0 px-2 py-0.5 rounded-full text-white"
                        style={{ background: r.tier === 'Premium' ? '#F59E0B' : r.tier === 'Luxury' ? '#9C27B0' : '#006837', fontSize: '9px', fontWeight: 800 }}>
                        {r.tier}
                      </span>
                    </div>
                    <p style={{ fontSize: '11px', color: '#9CA3AF', marginTop: '1px' }}>
                      <MapPin size={9} className="inline mr-0.5" />{r.address.split(',')[0]}
                    </p>
                    <div className="flex items-center gap-1 mt-2 px-2 py-1 rounded-lg" style={{ background: 'rgba(14,165,233,0.07)' }}>
                      <Recycle size={9} color="#0EA5E9" />
                      <span style={{ fontSize: '10px', color: '#0369A1', fontWeight: 700 }}>{r.program}</span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>

          <p style={{ fontSize: '12px', fontWeight: 800, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '10px' }}>
            🏨 Resort
          </p>
          <div className="flex flex-col gap-3">
            {filteredResort.filter(r => r.category === 'Resort').map(r => (
              <button key={r.id} onClick={() => setSelected(r as SheetItem)}
                className="rounded-3xl overflow-hidden text-left w-full active:scale-95 transition-transform" style={glass}>
                <div className="flex items-start gap-4 p-4">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm"
                    style={{ background: r.avatarColor }}>
                    <span style={{ color: 'white', fontSize: '22px', fontWeight: 900 }}>{r.name[0]}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p style={{ fontSize: '14px', fontWeight: 800, color: '#1A1A1A', lineHeight: '18px' }}>{r.name}</p>
                      <span className="flex-shrink-0 px-2 py-0.5 rounded-full text-white"
                        style={{ background: r.tier === 'Luxury' ? '#9C27B0' : '#006837', fontSize: '9px', fontWeight: 800 }}>
                        {r.tier}
                      </span>
                    </div>
                    <p style={{ fontSize: '11px', color: '#9CA3AF', marginTop: '1px' }}>
                      <MapPin size={9} className="inline mr-0.5" />{r.address.split(',')[0]}
                    </p>
                    <div className="mt-2 flex items-center gap-1 px-2 py-1 rounded-lg" style={{ background: 'rgba(156,39,176,0.07)' }}>
                      <TrendingUp size={9} color="#9C27B0" />
                      <span style={{ fontSize: '10px', color: '#7B1FA2', fontWeight: 700 }}>{r.impact}</span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Detail Bottom Sheet */}
      {selected && <DetailSheet item={selected} onClose={() => setSelected(null)} onRedeem={handleRedeem} />}

      <NavBar />
    </div>
  );
}
