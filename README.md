# Gladhy — landing page

Halaman utama **gladhy.co.id**: menjelaskan produk, membandingkan paket, dan
menerima permintaan dari calon lembaga.

Terpisah dari aplikasi karena audiens dan iramanya berbeda — halaman ini berubah
saat pemasaran berubah, aplikasi berubah saat produknya berubah. Keduanya hanya
bertemu di tiga titik: tombol **Masuk**, formulir kontak (`/api/v1/leads`), dan
kotak verifikasi sertifikat.

Dibangun dengan **Astro** sebagai situs statis: semua teks sudah ada di HTML
saat build, dan JavaScript yang dikirim ke peramban hanya satu berkas ±2 KB.
Rencana lengkapnya ada di [docs/PRD-Bangun-Ulang-Landing.md](docs/PRD-Bangun-Ulang-Landing.md);
repo ini sekarang berada di akhir **fase 1** (fondasi + beranda).

## Menjalankan secara lokal

Butuh Node ≥ 22.23 (syarat Astro 7).

```bash
npm install
npm run dev          # http://localhost:5174
npm run build        # hasil di dist/
npm run preview      # menyajikan dist/ apa adanya
```

Backend perlu jalan di `localhost:4000` agar formulir kontak berfungsi.
`astro.config.mjs` mem-proxy `/api` ke sana, meniru produksi di mana Caddy
melakukan hal yang sama — jadi formulirnya selalu satu origin dengan API dan
CORS tidak pernah ikut campur.

## Struktur

```
astro.config.mjs     situs, i18n lewat URL, sitemap, proxy /api
src/
  pages/             index.astro (/), en/index.astro (/en/), 404.astro,
                     og/[lang].png.js (gambar pratinjau tautan)
  components/        Home (susunan beranda), Nav, Footer, SignInDialog, Mark
  sections/          satu berkas per bagian beranda
  layouts/Base.astro <head>: meta, canonical, hreflang, Open Graph, font
  i18n/copy.js       semua kalimat, dua bahasa
  data/plans.js      angka paket (salinan dari backend)
  config.js          domain, nomor WhatsApp, alamat API (dibaca saat build)
  scripts/site.js    satu-satunya JavaScript peramban
  styles/global.css  token warna & semua gaya
public/              robots.txt, ikon
```

## Beranda: jelaskan, demo, ajak daftar

Beranda disusun dalam tiga babak, dan tiap bagian hanya ada bila melayani
salah satunya (urutannya di `src/components/Home.astro`):

| Babak | Bagian | Ajakan di ujungnya |
|---|---|---|
| **Jelaskan** | Hero → Sebelum/sesudah → Cara kerja → tiga fitur inti | "Lihat demonya" |
| **Demo** | Tur lima langkah (QR sesi → pindai → posttest → terbit sertifikat → verifikasi publik) → kotak verifikasi sertifikat | "Daftarkan lembaga" |
| **Ajak daftar** | Paket → empat pertanyaan sebelum mendaftar → formulir pengajuan | Kirim pengajuan / WhatsApp |

"Daftar" di sini berarti **mengajukan pendaftaran**: lembaga tetap disiapkan
oleh tim, bukan mendaftar sendiri. Tombol "Pilih paket ini" mengisi pesan
formulir dengan nama paketnya.

Tur demo (`src/sections/Tour.astro`) memakai pola tab: daftar langkah adalah
`tablist`, layarnya `tabpanel`, bisa dijalankan dengan tombol panah. Layarnya
digambar dengan HTML/CSS dari data contoh.

## Halaman

| Alamat | Isi | Teksnya di |
|---|---|---|
| `/` | Beranda tiga babak | `src/i18n/copy.js` |
| `/fitur/` | Satu kartu per kemampuan, berjangkar (`#absensi`, ...), dengan label paket yang dihitung dari `data/plans.js` | `src/i18n/pages.js` |
| `/paket/` | Tabel perbandingan lengkap, tanpa harga ("minta penawaran"). Tombol "Pilih" membawa `?paket=…` ke formulir beranda | `src/i18n/pages.js` |
| `/verifikasi/` | Kotak nomor sertifikat, alamat yang bisa dibagikan | `src/i18n/pages.js` |
| `/kebijakan-privasi/` | Kebijakan privasi | `src/i18n/privacy.js` |

Semua ada pasangannya di `/en/…` dengan slug yang sama. Halaman selain beranda
memakai `src/components/Shell.astro`, yang menutup tiap halaman dengan ajakan
"Daftarkan lembaga".

## Dua bahasa

Bahasa ada di **alamat**, bukan sakelar di peramban: `/` Indonesia, `/en/`
Inggris. Tiap halaman dirender dua kali saat build dengan cabang `T.id` atau
`T.en` dari `src/i18n/copy.js`. `Base.astro` menulis `canonical` dan pasangan
`hreflang`, dan `@astrojs/sitemap` mencatat keduanya, sehingga kedua versi bisa
diindeks dan dibagikan sendiri-sendiri.

Semua kalimat ditaruh berdampingan dalam satu berkas supaya terjemahan yang
tertinggal langsung terlihat saat menulis. Menambah halaman berarti menambah
`src/pages/<nama>.astro` **dan** `src/pages/en/<nama>.astro`.

## Tampilan dan gerak

Arah visualnya ditetapkan di PRD §6.1: latar hampir hitam, satu aksen jingga
dari logo, tanpa biru. Tokennya ada di bagian atas `src/styles/global.css`.

Gerak dibatasi pada daftar di PRD §6.2. Aturan yang dijaga:

- **Yang "muncul" digerakkan waktu, bukan posisi gulir.** Isi yang masuk
  layar, layar tur, jawaban FAQ, dan hero saat dibuka selalu selesai dalam
  waktu tetap dengan easing. Hanya kemiringan mockup hero dan garis kemajuan
  yang terikat gulir, dan keduanya diredam lewat `transition`.
- **Isi tidak pernah disembunyikan oleh keadaan awal CSS.** Skrip hanya
  menyembunyikan elemen `.reveal` yang masih di bawah layar, lalu
  memunculkannya sekali. Tanpa JavaScript, saat gerak diminta dikurangi, dan
  saat dicetak, semuanya langsung terlihat.
- **Tanpa pustaka animasi.** GSAP dan Lenis dari versi lama sudah dibuang.
- **Kemiringan kartu hanya di perangkat berkursor** dan mati bila pengunjung
  meminta gerak dikurangi.
- **`animation-timeline` jangan disatukan dengan singkatan `animation`** dalam
  satu aturan: pemampat CSS saat build meleburnya menjadi nilai yang dibuang
  peramban, dan efeknya mati tanpa galat. Polanya ada di akhir `global.css`.

Panel browser yang tersembunyi tidak menjalankan animasi maupun
`IntersectionObserver`, jadi jangan mengukur gerak dari sana; pakai peramban
yang benar-benar menggambar halamannya.

## JavaScript

`src/scripts/site.js` melakukan lima hal, semuanya peningkatan:

| Tanpa JavaScript | Dengan JavaScript |
|---|---|
| "Masuk" membuka `app.gladhy.co.id` | Dialog menanyakan nama singkat lembaga, lalu membuka `{slug}.gladhy.co.id` |
| Formulir kontak menampilkan arahan ke WhatsApp | Formulir mengirim JSON ke `/api/v1/leads`, beserta UTM kedatangan (disimpan per sesi tab) dan halaman asal |
| Kelima layar tur demo tampil berurutan | Satu layar tampil; langkah dipilih dengan klik atau panah |
| Kartu fitur diam | Kartu miring tipis + sorotan mengikuti kursor |
| Semua isi langsung terlihat | Isi di bawah layar muncul sekali saat digulir ke sana |

Verifikasi sertifikat adalah formulir GET biasa ke aplikasi
(`app.gladhy.co.id/?verify=<nomor>`), jadi tidak butuh skrip sama sekali.

Sengaja **tidak** ada pencarian "nama lembaga → subdomain": endpoint semacam itu
juga memungkinkan siapa pun menyusuri daftar pelanggan.

Tidak ada skrip yang disisipkan inline ke HTML (`assetsInlineLimit: 0`; blok
JSON-LD adalah data, bukan skrip yang dijalankan), supaya CSP tanpa
`'unsafe-inline'` untuk skrip bisa dipasang di Caddy. Beberapa atribut `style`
kecil masih ada (tinggi batang grafik, warna contoh), jadi `style-src` perlu
mengizinkannya.

## Konfigurasi

Dibaca `src/config.js` dari variabel lingkungan **saat build**, lalu ditanam ke
HTML. Nilai bawaan sudah menunjuk produksi, jadi `npm run dev` berjalan tanpa
berkas `.env`. Nama `VITE_*` dipertahankan dari versi Vite supaya
`docker-compose.prod.yml` di repo backend tidak perlu diubah.

| Variabel | Arti |
|---|---|
| `VITE_PLATFORM_DOMAIN` | Domain induk lembaga. Dialog Masuk menyusun `{slug}.{domain}` darinya. |
| `VITE_APP_URL` | Alamat aplikasi. Bawaan: `https://app.{domain}`. |
| `VITE_WHATSAPP_NUMBER` | Format internasional, angka saja. Kosong = memakai nomor bawaan di `config.js`. |
| `VITE_API_URL` | Kosongkan di produksi supaya panggilan bersifat relatif. |
| `VITE_CONTACT_EMAIL` | Alamat kontak resmi. Bawaan: `info@gladhy.co.id`. |

`site` di `astro.config.mjs` (`https://gladhy.co.id`) dipakai untuk canonical,
hreflang, sitemap, dan alamat gambar OG.

## Pembagian hostname

| Alamat | Menyajikan |
|---|---|
| `gladhy.co.id`, `www.` | Halaman ini |
| `app.gladhy.co.id` | Aplikasi, konteks platform |
| `{slug}.gladhy.co.id` | Aplikasi, dengan branding lembaga itu |

## Menyalurkan

`Dockerfile` membangun berkas statis lalu menyalinnya ke volume yang dibaca
Caddy — tidak ada server Node yang berjalan. Dirangkai oleh service `landing`
di `docker-compose.prod.yml` milik repo backend.

Hal yang mudah terlewat:

- Volume `landing_dist` **terpisah** dari `web_dist` milik aplikasi. Kedua
  Dockerfile mengosongkan `/srv` sebelum menyalin, jadi berbagi volume membuat
  tiap deploy menghapus yang lain.
- `DOMAIN` wajib. Kosong membuat Caddy menolak seluruh konfigurasi dan semua
  host mati, bukan hanya halaman ini.
- **Caddy masih memakai aturan SPA** (`try_files {path} /index.html` di
  `gladhy-backend/deploy/Caddyfile`). Akibatnya: `/en/` (dengan garis miring)
  tersaji benar, tetapi `/en` tanpa garis miring dan alamat yang tidak dikenal
  menampilkan beranda Indonesia, dan `404.html` belum terpakai. Semua tautan di
  situs memakai `/en/`, jadi ini tidak menghalangi rilis, tetapi blok landing
  di Caddyfile perlu diganti sebelum halaman kedua ditambahkan (PRD §7).

## Paket

Angka dan fitur paket di `src/data/plans.js` menyalin
`gladhy-backend/src/config/plans.js`. Kalau berubah di sana, ubah juga di
sini — mengambilnya lewat API berarti menaruh permintaan jaringan dan satu mode
kegagalan di depan halaman pemasaran. Pemeriksaan otomatisnya (skrip pembanding
di CI) dijadwalkan di fase 2.

## Yang sengaja belum ada

- **Logo klien, testimoni, angka pemakaian, harga, angka sebelum/sesudah.**
  Bagiannya tidak dirender sampai datanya nyata; jangan diisi angka pengisi.
- **Halaman `/kontak`, `/solusi/*`, `/keamanan`, studi kasus, artikel**: belum ada.
  Kartu Solusi dikeluarkan dari beranda sampai halamannya ada.
- **Nomor sertifikat contoh** di kotak verifikasi: butuh satu sertifikat
  contoh yang nyata di aplikasi supaya pengunjung punya nomor untuk dicoba.
- **Pendaftaran mandiri** (lembaga langsung mendapat subdomain): keputusan
  bisnis dan pekerjaan backend, bukan bagian dari landing.
- **Nama badan hukum di kebijakan privasi.** Halaman `/kebijakan-privasi/`
  sudah ada dan ditaut dari kotak persetujuan, tetapi pengendali datanya baru
  disebut "Gladhy". Isinya (`src/i18n/privacy.js`) draf kerja yang harus cocok
  dengan perilaku situs dan perlu ditinjau sebelum dijadikan acuan hukum.
- **Analitik** dan **header CSP** di Caddy.
- Mockup memakai nama dan angka contoh; jangan diganti data lembaga sungguhan.
