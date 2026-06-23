import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Clock, X, BookOpen } from 'lucide-react';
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

const filters = ['Semua', 'Kisah UMKM', 'Dampak Sosial', 'Tips Recycle', 'Berita Bali', 'Jenis Plastik'];

const articles = [
  {
    id: 1,
    title: 'Warung Bu Wayan: Bertahan dan Berkembang Berkat Ekosistem KemBali',
    desc: 'Bagaimana voucher dari poin plastik membantu warung kecil di Seminyak meningkatkan omzet hingga 30% dalam tiga bulan.',
    category: 'Kisah UMKM',
    date: '20 Jun 2025',
    readTime: '5 menit',
    img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
    featured: true,
    content: `Bu Wayan mengelola warungnya sendirian di gang kecil Seminyak. Selama pandemi, omzetnya terjun bebas hampir 60%. Ia bertahan dengan modal seadanya sambil berharap pelanggan kembali.

Ketika KemBali mengajak Bu Wayan bergabung sebagai mitra voucher, awalnya ia ragu. "Saya pikir itu cuma program buat orang kota," kenangnya. Tapi tiga bulan setelah bergabung, kenyataannya berbeda.

Setiap minggu rata-rata 8–12 orang datang ke warungnya dengan voucher KemBali di tangan. Mereka bukan hanya makan sekali — banyak yang balik lagi karena masakan Bu Wayan memang enak.

"Plastik orang lain jadi rezeki saya. Saya nggak pernah kepikiran bisa begini," kata Bu Wayan sambil tersenyum. Kini ia bisa menggaji satu pegawai tetap dan renovasi dapur kecilnya.

Ini adalah bukti nyata bahwa ekonomi berputar itu bukan sekadar teori. Ketika kamu menyetor plastik, bukan hanya lingkungan yang bersih — tapi juga ada Bu Wayan yang bisa melanjutkan mimpinya.`,
  },
  {
    id: 2,
    title: 'Plastikmu Membiayai Pendidikan Mereka',
    desc: 'Bagaimana sebagian hasil ekosistem KemBali mengalir ke panti asuhan dan membiayai sekolah anak-anak Bali yang membutuhkan.',
    category: 'Dampak Sosial',
    date: '18 Jun 2025',
    readTime: '4 menit',
    img: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
    featured: false,
    content: `Di Panti Asuhan Dharma Bhakti, Denpasar, ada 34 anak yang tinggal dan belajar. Biaya operasional bulanan tidak selalu mudah dipenuhi. Donasi kadang datang, kadang tidak.

KemBali memungkinkan siapa pun menukar poin plastik mereka menjadi donasi langsung ke panti asuhan ini. Setiap 500 poin yang didonasikan setara Rp 50.000 — cukup untuk membeli buku tulis dan alat tulis untuk satu anak selama sebulan.

Dalam 3 bulan pertama program berjalan, komunitas KemBali berhasil mendonasikan total lebih dari Rp 3.500.000 ke panti asuhan ini.

Pengurus panti, Pak Suartha, berkata: "Kami tidak menyangka cara sederhana seperti daur ulang plastik bisa membantu anak-anak di sini. Setiap donasi itu berarti sangat besar bagi kami."

Ketika kamu memilih untuk mendonasikan poin daripada menukar voucher, kamu sedang memilih untuk berbagi. Dan pilihan itu nyata terasa di kehidupan anak-anak ini.`,
  },
  {
    id: 3,
    title: 'Ekosistem yang Berputar: Bagaimana KemBali Menggerakkan Ekonomi Lokal',
    desc: 'Satu aksi daur ulang menciptakan rantai manfaat yang mengalir ke UMKM, pekerja, komunitas, dan lingkungan.',
    category: 'Dampak Sosial',
    date: '15 Jun 2025',
    readTime: '6 menit',
    img: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
    featured: false,
    content: `Bayangkan satu botol plastik PET yang kamu setor ke KemBali Box di Kuta.

Botol itu menghasilkan 30 poin untukmu. Poin itu kamu tukar dengan voucher makan siang di warung lokal. Warung itu menggunakan uangnya untuk membeli bahan dari pasar tradisional. Petani lokal mendapat penghasilan. Petani itu membeli kebutuhan di toko kelontong tetangga. Ekosistem berputar.

Sementara itu, botol plastikmu diproses oleh Eco Bali Recycling menjadi bahan baku baru. Pabrik membeli bahan itu. Lapangan kerja tercipta. Impor plastik berkurang. Devisa negara hemat.

Dan laut Bali? Satu botol lebih sedikit yang berakhir di sana. Pariwisata tetap berkilau. Hotel tetap penuh. Pekerjaan tetap ada.

Ini bukan sekadar daur ulang. Ini adalah gerakan ekonomi lokal yang dimulai dari keputusan sederhanamu setiap hari.`,
  },
  {
    id: 4,
    title: 'Kopi Subak: Dari Perkebunan Bali ke Cangkir Ramah Lingkungan',
    desc: 'UMKM kopi lokal yang memadukan tradisi subak, pertanian organik, dan semangat zero-waste untuk komunitas Ubud.',
    category: 'Kisah UMKM',
    date: '12 Jun 2025',
    readTime: '5 menit',
    img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
    featured: false,
    content: `Di lereng bukit Ubud, Wayan Sujana mewarisi kebun kopi dari kakeknya. Tapi ia sadar hanya menanam tidak cukup — ia perlu membangun brand yang bisa bertahan.

Kopi Subak lahir dari filosofi subak, sistem irigasi tradisional Bali yang didasari gotong royong. Wayan tidak hanya menjual kopi — ia memberdayakan 12 petani kecil di sekitarnya dengan membeli hasil panen mereka di harga adil.

Bergabung dengan ekosistem KemBali memberi Kopi Subak akses ke pelanggan baru yang peduli lingkungan. "Pelanggan KemBali itu beda — mereka datang bukan cuma beli kopi, tapi juga mau tau cerita di baliknya," kata Wayan.

Kini Kopi Subak juga menerima kemasan bekas kopi dari pelanggan untuk didaur ulang. Setiap kemasan yang dikembalikan mendapat diskon untuk pembelian berikutnya. Circular economy dalam bentuk paling sederhana dan paling nyata.`,
  },
  {
    id: 5,
    title: 'Sungai Watch: Jaga Sungai, Jaga Rezeki Nelayan',
    desc: 'Bersih sungai bukan hanya soal lingkungan — ini tentang menyelamatkan mata pencaharian ribuan keluarga nelayan Bali.',
    category: 'Berita Bali',
    date: '10 Jun 2025',
    readTime: '5 menit',
    img: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
    featured: false,
    content: `Pak Ketut adalah nelayan di pantai Tabanan. Dua tahun lalu, hasil tangkapannya mulai menurun drastis. Bukan karena ikan berkurang — tapi karena jaring ikan penuh plastik.

"Setiap hari saya angkat plastik lebih banyak dari ikan," katanya. Ia hampir menyerah dan beralih kerja ke kota.

Sungai Watch memasang jaring di sungai-sungai yang bermuara ke area perairan Pak Ketut. Dalam enam bulan, volume plastik yang sampai ke laut turun 60% di area itu. Hasil tangkapan Pak Ketut perlahan pulih.

"Saya tidak kenal siapa yang memasang jaring itu. Tapi mereka menyelamatkan keluarga saya," ujarnya.

KemBali bekerja sama dengan Sungai Watch untuk memastikan plastik yang disetor masyarakat diproses dengan benar dan tidak berakhir di sungai. Setiap kilo plastik yang kamu setor adalah kontribusi langsung untuk keluarga seperti keluarga Pak Ketut.`,
  },
  {
    id: 6,
    title: 'BALI WISE: Plastik Jadi Produk, Perempuan Jadi Berdaya',
    desc: 'Program pemberdayaan perempuan yang mengubah limbah plastik menjadi produk bernilai jual dan mengangkat taraf hidup.',
    category: 'Dampak Sosial',
    date: '8 Jun 2025',
    readTime: '4 menit',
    img: 'https://images.unsplash.com/photo-1571727153934-b9e0059b7ab2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
    featured: false,
    content: `Ni Made dulunya seorang ibu rumah tangga tanpa penghasilan sendiri. Suaminya bekerja serabutan. Hidup serba pas-pasan di Denpasar.

Ketika ia bergabung dengan program BALI WISE, ia belajar mengolah plastik LDPE bekas kantong kresek menjadi tas anyaman berwarna-warni. Tidak mudah — butuh dua minggu sampai produknya layak jual.

Kini Ni Made menghasilkan Rp 800.000–1.200.000 per bulan dari kerajinan plastik daur ulangnya. Ia juga melatih empat perempuan lain di kompleksnya.

"Saya dulu malu dikira cuma buang-buang waktu. Sekarang tetangga-tetangga minta diajarin," katanya tertawa.

KemBali mengalirkan sebagian plastik LDPE yang disetor komunitas ke BALI WISE untuk diolah. Artinya: setiap kantong plastik yang kamu setor bisa jadi bahan baku kerajinan Ni Made dan perempuan-perempuan seperti dia.`,
  },
  {
    id: 7,
    title: 'Panduan Jenis Plastik Daur Ulang yang Diterima KemBali',
    desc: 'Kenali 5 jenis plastik yang bisa kamu setor, nilainya, dan mengapa harga berbeda-beda.',
    category: 'Jenis Plastik',
    date: '5 Jun 2025',
    readTime: '5 menit',
    img: 'https://images.unsplash.com/photo-1601987077677-5346c463ae77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
    featured: false,
    content: `KemBali menerima 5 jenis plastik daur ulang dengan nilai poin berbeda:

**PET #1 (30 poin/kg)** — Botol air mineral, botol minuman. Paling mudah didaur ulang, nilai tertinggi.

**HDPE #2 (25 poin/kg)** — Botol sampo, galon, deterjen. Kuat dan tahan lama, sangat dicari industri.

**PP #5 (15 poin/kg)** — Tutup botol, sedotan, wadah makanan. Tahan panas, banyak digunakan industri otomotif setelah didaur ulang.

**LDPE #4 (8 poin/kg)** — Kantong kresek, plastik tipis. Bisa jadi bahan kerajinan (seperti yang dibuat BALI WISE!) atau bahan bangunan.

**Campuran (5 poin/kg)** — Plastik yang tidak diketahui jenisnya. Tetap kami terima dan proses sebaik mungkin.

Semakin bersih plastik yang kamu setor, semakin baik nilai yang bisa diambil dari proses daur ulang — dan semakin besar manfaat yang mengalir ke komunitas UMKM Bali.`,
  },
  {
    id: 8,
    title: '5 Cara Kecil yang Bisa Kamu Lakukan Hari Ini untuk Sesama',
    desc: 'Aksi sederhana yang tidak butuh banyak waktu tapi berdampak besar bagi UMKM dan komunitas di sekitarmu.',
    category: 'Tips Recycle',
    date: '3 Jun 2025',
    readTime: '3 menit',
    img: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
    featured: false,
    content: `Kamu tidak perlu jadi aktivis atau punya banyak waktu untuk memberi dampak. Lima langkah ini cukup:

**1. Kumpulkan botol plastik minggu ini**
Simpan botol PET dan HDPE yang biasanya langsung dibuang. Seminggu rata-rata satu keluarga menghasilkan 1–2 kg plastik yang bisa disetor.

**2. Ajak satu teman atau tetangga bergabung**
Dampak kolektif jauh lebih besar. Cukup share link KemBali dan ceritakan manfaatnya.

**3. Tukar poin di UMKM lokal, bukan mall**
Ketika kamu menukar voucher di warung atau kafe lokal, uang itu berputar di komunitas — bukan pergi ke korporasi besar.

**4. Donasikan sebagian poin**
Tidak semua poin perlu jadi voucher untukmu. Sisihkan 20% untuk donasi ke panti asuhan.

**5. Ceritakan dampakmu**
Bagikan screenshot Profil KemBali kamu. Bukan untuk pamer — tapi untuk menginspirasi. Satu cerita bisa menggerakkan sepuluh orang lain.

Ingat: perubahan besar dimulai dari keputusan kecil yang konsisten.`,
  },
];

export function BlogScreen() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('Semua');
  const [selectedArticle, setSelectedArticle] = useState<typeof articles[0] | null>(null);

  const filtered = articles.filter(a => activeFilter === 'Semua' || a.category === activeFilter);
  const featured = filtered.find(a => a.featured) || filtered[0];
  const rest = filtered.filter(a => a.id !== featured?.id);

  return (
    <div className="flex flex-col w-full min-h-screen bg-[#F0F4F1]" style={{ fontFamily: 'Nunito, sans-serif' }}>
      {/* Header */}
      <div className="px-6 pt-12 pb-5 relative overflow-hidden" style={{ background: 'linear-gradient(150deg, #004d28 0%, #006837 55%, #1A7A42 100%)' }}>
        <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full opacity-10" style={{ background: 'rgba(255,255,255,0.3)' }} />
        <div className="flex items-center gap-3 mb-4 relative z-10">
          <button onClick={() => navigate('/home')} className="w-9 h-9 rounded-full flex items-center justify-center" style={glassDark}>
            <ChevronLeft size={18} color="white" strokeWidth={2} />
          </button>
          <p style={{ color: 'white', fontSize: '17px', fontWeight: 800 }}>Edukasi Plastik Daur Ulang</p>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 overflow-x-auto relative z-10 pb-1">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className="flex-shrink-0 px-4 py-1.5 rounded-full"
              style={activeFilter === f
                ? { background: 'rgba(254,193,40,0.25)', border: '1.5px solid rgba(254,193,40,0.5)', color: '#FEC128', fontSize: '12px', fontWeight: 800 }
                : { ...glassDark, color: 'rgba(255,255,255,0.6)', fontSize: '12px', fontWeight: 600 }
              }
            >{f}</button>
          ))}
        </div>
      </div>

      <div className="flex-1 px-4 pt-4 pb-24 overflow-y-auto flex flex-col gap-3">
        {/* Featured article */}
        {featured && (
          <button
            onClick={() => setSelectedArticle(featured)}
            className="rounded-3xl overflow-hidden text-left w-full"
            style={{ ...glass, padding: 0 }}
          >
            <div className="h-44 overflow-hidden relative">
              <img src={featured.img} alt={featured.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 50%)' }} />
              <div className="absolute bottom-3 left-4 right-4">
                <span className="px-2.5 py-1 rounded-full" style={{ background: 'rgba(0,104,55,0.9)', fontSize: '10px', color: 'white', fontWeight: 800 }}>
                  {featured.category}
                </span>
                <p style={{ color: 'white', fontSize: '16px', fontWeight: 800, marginTop: '6px', lineHeight: '21px' }}>{featured.title}</p>
              </div>
            </div>
            <div className="p-4 flex items-center gap-3">
              <div className="w-7 h-7 rounded-xl flex items-center justify-center" style={{ background: 'rgba(0,104,55,0.1)' }}>
                <BookOpen size={14} color="#006837" />
              </div>
              <div>
                <p style={{ fontSize: '12px', color: '#858585' }}>{featured.date}</p>
              </div>
              <div className="ml-auto flex items-center gap-1">
                <Clock size={11} color="#9CA3AF" />
                <span style={{ fontSize: '11px', color: '#9CA3AF' }}>{featured.readTime}</span>
              </div>
            </div>
          </button>
        )}

        {/* Article list */}
        {rest.map(article => (
          <button
            key={article.id}
            onClick={() => setSelectedArticle(article)}
            className="rounded-2xl overflow-hidden flex text-left w-full"
            style={{ ...glass, padding: 0 }}
          >
            <div className="w-28 h-28 flex-shrink-0 overflow-hidden">
              <img src={article.img} alt={article.title} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 p-3 flex flex-col justify-between">
              <div>
                <span className="inline-block px-2 py-0.5 rounded-full mb-1.5" style={{ background: 'rgba(0,104,55,0.1)', fontSize: '10px', color: '#006837', fontWeight: 800 }}>
                  {article.category}
                </span>
                <p style={{ fontSize: '13px', fontWeight: 800, color: '#1A1A1A', lineHeight: '17px' }}>{article.title}</p>
              </div>
              <div className="flex items-center justify-between mt-2">
                <span style={{ fontSize: '10px', color: '#9CA3AF' }}>{article.date}</span>
                <div className="flex items-center gap-1">
                  <Clock size={10} color="#9CA3AF" />
                  <span style={{ fontSize: '10px', color: '#9CA3AF' }}>{article.readTime}</span>
                </div>
              </div>
            </div>
          </button>
        ))}

        {filtered.length === 0 && (
          <div className="flex flex-col items-center py-16">
            <BookOpen size={48} color="#D1D5DB" strokeWidth={1} />
            <p style={{ color: '#9CA3AF', fontSize: '14px', marginTop: '12px' }}>Belum ada artikel di kategori ini</p>
          </div>
        )}
      </div>

      {/* Article Detail Bottom Sheet */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end" style={{ fontFamily: 'Nunito, sans-serif' }}>
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setSelectedArticle(null)} />
          <div className="relative bg-white rounded-t-3xl overflow-y-auto" style={{ maxHeight: '92vh' }}>
            {/* Hero image */}
            <div className="h-52 relative overflow-hidden">
              <img src={selectedArticle.img} alt={selectedArticle.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 50%)' }} />
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center"
                style={{ background: 'rgba(0,0,0,0.35)', backdropFilter: 'blur(8px)' }}
              >
                <X size={16} color="white" />
              </button>
              <div className="absolute bottom-4 left-5 right-5">
                <span className="inline-block px-3 py-1 rounded-full mb-2" style={{ background: 'rgba(0,104,55,0.9)', fontSize: '11px', color: 'white', fontWeight: 800 }}>
                  {selectedArticle.category}
                </span>
              </div>
            </div>

            <div className="px-5 pt-5 pb-10">
              <p style={{ fontSize: '20px', fontWeight: 900, color: '#1A1A1A', letterSpacing: '-0.3px', lineHeight: '26px', marginBottom: '8px' }}>
                {selectedArticle.title}
              </p>
              <div className="flex items-center gap-3 mb-4">
                <span style={{ fontSize: '12px', color: '#9CA3AF' }}>{selectedArticle.date}</span>
                <div className="flex items-center gap-1">
                  <Clock size={11} color="#9CA3AF" />
                  <span style={{ fontSize: '12px', color: '#9CA3AF' }}>{selectedArticle.readTime}</span>
                </div>
              </div>

              {selectedArticle.content.split('\n\n').map((para, i) => (
                <p
                  key={i}
                  style={{ fontSize: '14px', color: para.startsWith('**') ? '#1A1A1A' : '#4B5563', lineHeight: '22px', marginBottom: '12px', fontWeight: para.startsWith('**') ? 700 : 400 }}
                >
                  {para.replace(/\*\*/g, '')}
                </p>
              ))}
            </div>
          </div>
        </div>
      )}

      <NavBar />
    </div>
  );
}
