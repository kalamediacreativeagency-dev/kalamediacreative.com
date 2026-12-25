# Product Requirements Document (PRD)
## Kala Media Creative — Web Clone (1:1) & Custom CMS

## 1. Gambaran Umum Proyek
* **Tujuan:** Memigrasikan website **Kala Media Creative** (`kalamediacreative.com`) dari WordPress ke arsitektur modern yang cepat, bersih, dan mudah dikelola tanpa ketergantungan plugin berat.
* **Target Akurasi:** Replikasi **1:1** untuk seluruh *copywriting*, struktur *section*, harga, tautan media sosial, gambar, dan informasi kontak sesuai sumber yang ada.
* **Penambahan Utama:** Dashboard **CMS (Content Management System)** khusus admin (`/admin`) untuk mengelola teks, paket harga, angka statistik, testimoni, portofolio, artikel blog, dan kontak tanpa menyentuh kode.

### Rekomendasi Tech Stack
* **Frontend & Fullstack:** Next.js (App Router) + TypeScript + Tailwind CSS
* **Database:** **SQLite** (satu file lokal `kala.db`) menggunakan `better-sqlite3` — ringan, tanpa setup server MySQL. *(Jika dideploy ke serverless seperti Vercel, dapat diganti ke Turso/LibSQL yang tetap berbasis SQLite).*
* **Autentikasi CMS:** Session cookie aman (HTTP-only) dengan `bcryptjs` untuk login admin di `/admin/login`.
* **Penyimpanan Media:** Folder lokal `public/uploads/` (dan aset statis di `public/images/`).

---

## 2. Inventaris Konten 1:1 (Verbatim Copy & Assets)

Seluruh teks di bawah ini wajib dipertahankan sama persis dengan website saat ini:

### A. Header & Navigasi
* **Aksesibilitas:** `Skip to content`
* **Tagline/Teks Header:** `Partner Scale-Up Bisnismu`
* **CTA Utama:** `Ngobrol Yuk!`
* **Ikon Sosial Media:** `Instagram`, `X-twitter`, `Threads`

### B. Hero Section
* **Headline:** `Built to Be Seen`
* **Subheadline:** `Bikin bisnismu naik kelas. Eksekusi pro, harga temen, bisa sambil ngopi.`
* **CTA Button:** `Tanya Dulu Aja`
* **Badge Kepercayaan:** `Dipercaya 100+ Brand`
* **Deskripsi Pendukung:** `Kami bantu meracik strategi impactful storytelling biar audiens penasaran.`
* **Link/Section Transisi:** `Klien Kita` — `Brand yang Udah Naik Kelas`

### C. Section Value Proposition & Counter
* **Tombol/Label:** `Kenalan Yuk`
* **Headline:** `Brand Beneran Dilirik & Berdampak!`
* **Deskripsi:** `Kami fokus pada tiga hal: visibility yang oke, pesan yang jelas, dan storytelling yang ngena.`
* **Pilar 1:** `Strategi Pas, Gak Pake Kaku` — `Racikan khusus buat pasarmu. Budget? Ngobrol aja.`
* **Pilar 2:** `Tim Kreatif Jagoan.` — `Kami pastikan setiap konten dieksekusi dengan standar tinggi, on-time, dan antiribet.`
* **Counter Statistik** *(animasi count-up, wajib dapat diedit di CMS)*:
  * `0` — `Konten Udah Tayang`
  * `0` — `Tim Spesialis Standby`
* **CTA Banner:** `Saatnya bisnismu naik kelas! Kita bantu dominasi dunia digital, bikin audiens nempel, dan omzet meningkat. Bukan cuma feeds rapi!`
* **Button:** `Gas, Mulai Sekarang!`

### D. Section Layanan (`Layanan Kita`)
* **Label:** `Layanan Kita`
* **Headline:** `Solusi Digital Sat-Set.`
* **Item Layanan:**
  * `[001]` **Kelola Medsos & Iklan Digital** — `Fokus kami: konten riset tren yang bikin audiens stop scrolling dan optimasi iklan biar bisnismu makin cuan.`
  * `[002]` **Optimasi Toko Marketplace** — `Toko online makin profesional dengan banner menarik, deskripsi SEO, dan promo taktis agar penjualan meroket.`
  * `[003]` **Bikin Website & Landing Page** — `Bikin website kencang, responsif, dan ramah SEO tanpa bikin kantong jebol. Kualitas berkelas, bukan kaleng-kaleng.`
  * `[004]` **Desain Logo & Identitas Brand** — `Racikan logo dan identitas visual lengkap dari filosofi hingga panduan resmi agar brand-mu tampil tangguh dan terpercaya.`
* **Tag/Kategori Contoh:** `Social Media, Graphic Design`
* **Aset Gambar Default:** `https://kalamediacreative.com/wp-content/uploads/2026/08/Kala_webdev-Fixs.co_.id-2-1.png`
* **Button:** `Lihat project lainnya`

### E. Section Kenapa Harus Kita? (`Strategi Pakai Data, Hasilnya Nyata`)
* **`[001]` Main Data, Gak Pakai Asal Tebak**
  * Deskripsi: `Kita gak pernah bikin konten atau pasang iklan modal feeling doang. Semua langkah taktis kita disetir oleh data akurat biar dampaknya beneran nendang ke bisnis kamu.`
  * Poin: `Intip Pasar & Kompetitor`, `Bedah Kelakuan Audiens`, `Pantau Hasil Berkala`
* **`[002]` Tim Spesialis yang Udah Khatam**
  * Deskripsi: `Di balik layar Kala Media, ada tim kreatif profesional yang udah kenyang pengalaman di dunia digital. Eksekusi teknis kita super disiplin, tepat waktu, dan pastinya dikemas dengan gaya santai bebas birokrasi kaku.`
  * Poin: `Bawa Santai Kayak Temen`, `Eksekusi Anti Asal-Asalan`, `Anti Drama Molor`
* **`[003]` Fokus Scale-Up Bisnis Kamu**
  * Deskripsi: `Kita gak cuma sekadar bikin visual estetik atau rapihin feeds. Tujuan akhir kita itu jelas: ngebantu bisnis kamu naik kelas, memperluas jangkauan pasar, dan bikin omset mengalir lancar.`
  * Poin: `Bikin Brand Naik Kelas`, `Perluas Jangkauan Pasar`, `Genjot Omzet Berkelanjutan`

### F. Section Portofolio (`Hasil Kerja Kita` — `Jejak Langkah Kreatif`)
1. `Bikin Website-PT Frosta Inti Kreasi` (`Branding, Web Dev`)
2. `Bikin Website PPM — primapasirmandiri.com` (`Branding, Web Dev`)
3. `Bikin Konten — Prima Pasir Mandiri` (`Social Media, Graphic Design`)
4. `Konten Instagram — Paradise Resort City` (`Social Media, Graphic Design`)

### G. Running Text / Marquee (Infinite Loop)
`Strategi Berbasis Data` • `Eksekusi Kreatif` • `Hasil Nyata` • `Solusi Digital Terintegrasi` • `Pertumbuhan Bisnis`

### H. Section Pilihan Paket (`Pilihan Paket`)
* **Headline:** `Paket Fleksibel, Hasil Maksimal!`
* **Paket 1 (Starter):**
  * **Subtitle:** `Budget minimalis, visual tetep bikin saingan nangis.`
  * **Label Fitur:** `Dapat apa aja sih?:`
  * **Fitur:**
    * `12 Konten (8 Feed + 4 Video + Desain Grid Profil).`
    * `4 Stories (3 Desain + 1 Video) & 4 Cover Highlight.`
    * `Caption + Hashtag luwes anti-kaku`
    * `1x Meeting Zoom & 1x Report Bulanan.`
  * **Harga:** `IDR 2Jt` `/Project`
  * **CTA:** `Gas Paket Ini`
* **Paket 2 (Growth):**
  * **Subtitle:** `Kamu fokus hitung omzet, biar kita yang urus taktik perang di digital.`
  * **Label Fitur:** `Dapat apa aja sih?:`
  * **Fitur:**
    * `30 Konten (18 Feed + 12 Video + Desain Grid Profil)`
    * `15 Stories (9 Desain + 6 Video) & Unlimited Cover Highlight.`
    * `Caption + Hashtag (Kelas premium penarik pembeli kelas kakap.)`
    * `Riset kompetitor + Meta/Google Ads + A/B Testing + Garansi 100 Leads modal 500k`
    * `Unlimited Meeting Zoom & Full Report (Medsos + Ads)`
    * `Konten Ucapan Hari Raya + Unlimited Revisi sampai puas`
  * **Harga:** *(Perlu dicek/diisi melalui CMS sesuai nominal asli)*

### I. Section Testimoni (`Testimoni`)
* **Headline:** `Bukan Cuma Kata Kami, Mereka Sudah Buktikan!`
* **Rating:** `4.9 / 5`
* **Kutipan:** `Awalnya trauma sama agensi kaku yang revisinya serba dibatasi. Pas nyoba bareng Kala Media, ternyata beda banget. Diajak ngobrolnya santai kayak temen tongkrongan, tapi eksekusi visualnya super detail, disiplin, dan tepat waktu. Hasilnya beneran bikin brand kita dilirik pasar!`
* **Counter Statistik:**
  * `0` — `Klien Pasti Puas`
  * `0` — `Proyek Beres`

### J. Section Blog (`Bagi-Bagi Ilmu`)
* **Headline:** `Kepoin Strategi Digital Terupdate Kami`
* **Daftar Artikel Awal (`admin-kmc`, `June 7, 2026`):**
  1. `Bukan Cuma Kejar Followers, Saatnya Bangun Brand Terpercaya!` — `Bikin Bisnis Gak Cuma Eksis, Saatnya Dilirik dan Naik Kelas! Kalau kamu…` (`Learn more`)
  2. `Gak Sempat Ngonten dan Urus Website? Biar Kala Media Creative yang Pegang!` — `Bikin Bisnis Gak Cuma Eksis, Saatnya Dilirik dan Naik Kelas! Kala Media…` (`Learn more`)
  3. `Bikin Bisnis Gak Cuma Eksis, Saatnya Dilirik dan Naik Kelas!` — `Bikin Bisnis Gak Cuma Eksis, Saatnya Dilirik dan Naik Kelas! Pernah gak…` (`Learn more`)

### K. Footer & Informasi Kontak
* **Sosial Media:** `Instagram`, `X-twitter`, `Threads`
* **Tagline:** `Built To Be Seen`
* **Deskripsi:** `Bisnismu bukan cuma eksis, tapi naik kelas! Kami eksekusi konten, iklan, dan website biar omzetmu makin kencang.`
* **Menu `Services`:** `Pricing`, `About Us`, `FAQ's`, `Contact Us`
* **Telepon/WhatsApp:** `(+62) 888-1124-21`
* **Email:** `support@kalamediacreative.com`
* **Alamat:** `BSD City, tangerang Indonesia`
* **Copyright:** `Copyright © 2026 Kala Media Creative, All rights reserved.`

---

## 3. Skema Database Sederhana (SQLite — `kala.db`)

```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  name TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE site_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  group_name TEXT NOT NULL -- 'header', 'hero', 'value', 'stats', 'marquee', 'footer', 'social'
);

CREATE TABLE services (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  sort_order INTEGER DEFAULT 0
);

CREATE TABLE why_us (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  points_json TEXT NOT NULL,
  sort_order INTEGER DEFAULT 0
);

CREATE TABLE portfolios (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  image_url TEXT,
  project_url TEXT,
  sort_order INTEGER DEFAULT 0
);

CREATE TABLE pricing_packages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  features_json TEXT NOT NULL,
  price_label TEXT NOT NULL,
  price_unit TEXT DEFAULT '/Project',
  cta_text TEXT DEFAULT 'Gas Paket Ini',
  cta_url TEXT,
  is_featured INTEGER DEFAULT 0,
  sort_order INTEGER DEFAULT 0
);

CREATE TABLE testimonials (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  rating TEXT DEFAULT '4.9 / 5',
  quote TEXT NOT NULL,
  client_name TEXT,
  client_role TEXT,
  is_active INTEGER DEFAULT 1
);

CREATE TABLE posts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  excerpt TEXT,
  content TEXT NOT NULL,
  author TEXT DEFAULT 'admin-kmc',
  published_at TEXT,
  is_published INTEGER DEFAULT 1,
  cover_image TEXT
);
```

---

## 4. Fitur & Modul CMS (`/admin`)
1. **Login Admin (`/admin/login`):** Autentikasi email & password terenkripsi (`bcryptjs`).
2. **Dashboard Ringkas:** Ringkasan jumlah layanan, portofolio, paket, artikel, serta tombol **Download Backup `kala.db`**.
3. **Editor Konten Beranda (`Site Settings`):** Ubah teks Hero, Value Prop, Running Text, angka counter statistik, kontak, sosial media, dan copyright.
4. **Manajemen Layanan (`Services`):** CRUD 4+ item layanan dan urutan tampil.
5. **Manajemen Keunggulan (`Why Us`):** CRUD poin *Kenapa Harus Kita?* beserta daftar bullet-nya.
6. **Manajemen Portofolio (`Portfolios`):** CRUD *Hasil Kerja Kita* beserta upload gambar atau URL.
7. **Manajemen Paket Harga (`Pricing`):** CRUD paket harga dengan *dynamic list* untuk menambah/menghapus poin fitur.
8. **Manajemen Testimoni (`Testimonials`):** CRUD kutipan testimoni dan rating.
9. **Manajemen Artikel Blog (`Bagi-Bagi Ilmu`):** CRUD artikel lengkap dengan `slug`, ringkasan, isi (Markdown/Rich Text), penulis, tanggal terbit, dan status *Draft/Publish*.

---

## 5. Persyaratan Non-Fungsional & Migrasi
* **Aset Visual:** Unduh seluruh gambar dari `wp-content/uploads/` WordPress ke folder lokal `public/images/` agar tidak rusak saat situs WordPress dimatikan.
* **Responsif & Animasi:** *Mobile-first*, animasi *count-up* pada angka statistik, dan animasi *infinite marquee* yang halus.
* **SEO & Performa:** Semantic HTML, dynamic `<title>` dan `<meta description>` per halaman/artikel, serta optimasi gambar (`next/image`).