# KemBali — Phase 5: Motto "Turning Waste into Local Growth"

## Context
Sisipkan motto resmi KemBali — **"Turning Waste into Local Growth"** — di 4 titik kunci sebagai brand identity yang konsisten.

## Lokasi & Perubahan

| File | Baris | Dari | Ke |
|---|---|---|---|
| `Onboarding.tsx` | 84 | `♻️ Daur Ulang · Dukung UMKM · Bantu Sesama` | `✦ Turning Waste into Local Growth` (tetap di pill kuning) |
| `LoginScreen.tsx` | 42 | `Daur ulang plastik, kumpulkan poin, tukar hadiah!` | `"Turning Waste into Local Growth"` (italic, warna hijau) |
| `Home.tsx` | header greeting | setelah nama user | tambah satu baris kecil motto di bawah motivasi harian |
| `RegisterScreen.tsx` | 88–92 | tagline kosong | tambah motto di bawah logo |

---

# KemBali — Phase 4: Mitra, Blog, App Start sebagai Popup

## Context

Dua masalah yang perlu diselesaikan:
1. **Mitra & Blog tidak berfungsi** — tombol di Home navigasi ke `/partners` dan `/blog` tapi layar belum dibuat dan route belum ada di App.tsx
2. **App start sebagai popup** — sekarang app mulai dari Onboarding fullscreen → Login. User ingin: app langsung buka Login screen, dan onboarding muncul sebagai **popup modal** di atasnya untuk first-time user

---

## Fix 1 — App Start sebagai Popup Onboarding

### Alur baru:
```
Buka App
  ↓
Cek kembali_user di localStorage
  ├── Ada → /home (sudah login)
  └── Tidak ada → /login (login screen)
                    ↓
              Cek kembali_onboarded
                ├── Sudah → login form langsung
                └── Belum → tampilkan onboarding POPUP MODAL di atas login
```

### Implementasi:
- **App.tsx**: route `/` → cek user → redirect ke `/home` atau `/login`
- **LoginScreen.tsx**: tambah state `showOnboarding` (default: `!localStorage.getItem('kembali_onboarded')`)
- Jika `showOnboarding = true`: render modal overlay **di dalam** LoginScreen dengan:
  - Background blur semi-transparan di atas login
  - Bottom sheet besar (85vh) berisi carousel 3 slide (pakai embla-carousel-react)
  - Gambar onboarding dari `figma:asset/` (Group1 images)
  - Pagination dots
  - Tombol "Mulai" / "Lewati" di bawah
  - Saat dismiss → `localStorage.setItem('kembali_onboarded', '1')` → modal hilang
- Hapus `/` route Onboarding fullscreen (tidak diperlukan lagi)
- File `Onboarding.tsx` tidak dipakai → bisa dipertahankan atau dihapus

---

## Fix 2 — PartnersScreen.tsx (`/partners`)

**Accessible dari:** Home quick action "Mitra"

### Layout:
- Header hijau gradient + back button
- 2 tab toggle: **UMKM** | **Pengelola Sampah**

### Tab A — Mitra UMKM (8 usaha Bali)
- Search bar + filter: Semua, Kuliner, Belanja, Jasa, Kesehatan
- Grid 2-kolom kartu UMKM:
  - Avatar berwarna (initial letter), nama, kategori, rating ⭐, jarak, jam operasi
  - Badge "N Voucher tersedia"
  - Status buka/tutup
- **Tap kartu** → bottom sheet detail berisi:
  - Nama + rating + kategori
  - 📍 Alamat lengkap (Jl. Kayu Aya No.5, Seminyak, Badung)
  - 📱 Instagram → `window.open('https://instagram.com/handle')`
  - 👍 Facebook → `window.open('https://facebook.com/page')`
  - Deskripsi singkat usaha
  - List voucher tersedia (max 3) + tombol "Tukar Poin"

**Data 8 UMKM:**
| Nama | Kategori | Alamat | Instagram | Facebook |
|---|---|---|---|---|
| Warung Bu Wayan | Kuliner | Jl. Kayu Aya No.5, Seminyak, Badung | @warungbuwayan | Warung Bu Wayan |
| Kopi Subak | Kuliner | Jl. Raya Ubud No.12, Ubud, Gianyar | @kopisubak.bali | Kopi Subak Bali |
| Bali Eco Shop | Belanja | Jl. Legian No.88, Kuta, Badung | @baliecoshop | Bali Eco Shop |
| Jamu Bali Segar | Kesehatan | Jl. Gajah Mada No.34, Denpasar Barat | @jamubalisegar | Jamu Bali Segar |
| Toko Tenun Bali | Belanja | Jl. Raya Batuan, Sukawati, Gianyar | @tenunbali.id | Tenun Bali Official |
| Laundry Go Green | Jasa | Jl. Arjuna No.7, Legian, Badung | @laundrygogreen | Laundry Go Green Bali |
| Sari Rasa Kuta | Kuliner | Jl. Pantai Kuta No.22, Kuta, Badung | @sarirasakuta | Sari Rasa Kuta |
| Bali Surf & Gear | Belanja | Jl. Batu Bolong No.99, Canggu, Badung | @balisurfgear | Bali Surf & Gear |

### Tab B — Pengelola Sampah Plastik (6 organisasi)
- List vertikal kartu per organisasi
- **Tap kartu** → bottom sheet detail berisi:
  - Nama + tagline
  - Deskripsi misi (2-3 kalimat nyata)
  - 🌐 Area cakupan + jenis plastik diterima (badge)
  - 📍 Alamat/lokasi utama
  - 📱 Instagram → `window.open(...)`
  - 🌐 Website → `window.open(...)`
  - Badge "Drop-off Point Tersedia" jika ada

**Data 6 Organisasi:**
| Nama | Tagline | IG | Website | Alamat |
|---|---|---|---|---|
| Sungai Watch | Bersihkan sungai Bali dari plastik | @sungaiwatch | sungaiwatch.org | Tabanan, Bali |
| Eco Bali Recycling | Pusat daur ulang plastik terbesar di Bali | @ecobalirecycling | ecobalibali.com | Jl. Cargo Permai, Denpasar |
| Malu Dong! | Gerakan anti-buang sampah sembarangan | @maludong | maludong.com | Bali-wide |
| Bye Bye Plastic Bags | Gerakan global asal Bali | @byebyeplasticbags | byebyeplasticbags.com | Bali-wide |
| BALI WISE | Daur ulang untuk pemberdayaan perempuan | @baliwiseprogram | baliwise.org | Denpasar, Bali |
| Wisnu Foundation | Advokasi kebijakan lingkungan berbasis desa | @wisnufoundation | wisnu.or.id | Denpasar, Bali |

---

## Fix 3 — BlogScreen.tsx (`/blog`)

**Accessible dari:** Home quick action "Blog" + "Lihat semua" di artikel

### Layout:
- Header hijau + back button
- Filter tab scroll horizontal: Semua | Jenis Plastik | Tips Recycle | Berita Bali | Dampak
- Featured article card besar (gambar penuh lebar, judul, kategori badge)
- List artikel vertikal (thumbnail kiri + konten kanan):
  - Judul, deskripsi singkat, kategori badge, tanggal, estimasi baca

### 8 Artikel dengan Unsplash images:
| # | Judul | Kategori | Unsplash query |
|---|---|---|---|
| 1 | Panduan Lengkap 5 Jenis Plastik Daur Ulang | Jenis Plastik | plastic bottles recycling |
| 2 | Cara Cuci Botol Plastik Sebelum Disetor | Tips Recycle | washing plastic bottle |
| 3 | Sungai Watch: Misi 1.000 Sungai Bali | Berita Bali | river cleanup bali |
| 4 | Eco Bali: Plastikmu Jadi Produk Baru | Berita Bali | recycling factory |
| 5 | Bye Bye Plastic Bags: Dari Bali untuk Dunia | Berita Bali | no plastic bags |
| 6 | Berapa Poin dari 1 kg Plastik PET? | Tips Recycle | plastic PET bottle |
| 7 | Dampak Plastik di Laut Bali 2024 | Dampak | ocean plastic pollution |
| 8 | Tips Kurangi Plastik di Rumah Tangga | Tips Recycle | zero waste kitchen |

- Tap artikel → `ArticleDetailScreen` (bottom sheet dengan konten paragraf penuh)

---

## Files yang Dimodifikasi

| File | Perubahan |
|---|---|
| `src/app/App.tsx` | Hapus route `/`, ganti dengan redirect logika; tambah `/partners`, `/blog` |
| `src/app/components/screens/LoginScreen.tsx` | Tambah onboarding popup modal (carousel 3 slide) untuk first-time user |

## Files Baru

| File | Keterangan |
|---|---|
| `src/app/components/screens/PartnersScreen.tsx` | 2 tab UMKM + Pengelola Sampah, bottom sheet detail |
| `src/app/components/screens/BlogScreen.tsx` | 8 artikel edukasi plastik + Unsplash images |

---

## Verification

1. Buka app → Login screen muncul langsung
2. First-time: popup modal onboarding muncul otomatis di atas login
3. Swipe slide atau klik "Mulai"/"Lewati" → popup hilang, login form terlihat
4. Buka app lagi → tidak ada popup (sudah `kembali_onboarded`)
5. Home → quick action "Mitra" → PartnersScreen terbuka
6. PartnersScreen tab UMKM: tap kartu → bottom sheet dengan alamat + IG + FB link aktif
7. PartnersScreen tab Organisasi: tap kartu → bottom sheet dengan detail lengkap
8. Home → quick action "Blog" → BlogScreen terbuka
9. Home → "Lihat semua" → BlogScreen terbuka
10. BlogScreen: filter tab bekerja, 8 artikel tampil dengan gambar
