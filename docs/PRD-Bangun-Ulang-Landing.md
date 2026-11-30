# PRD — Bangun Ulang Landing Page gladhy.co.id

Status: **Draf untuk diputuskan** · 30 November 2026 (rev. 3, 1 Des 2026: gerak berbasis waktu)
Repo: `gladhy-landing` · Terkait: `gladhy-backend` (endpoint `/api/v1/leads`, service `landing` di `docker-compose.prod.yml`)

---

## 1. Ringkasan

Landing page saat ini (PR #1 dan #2) sudah rapi secara visual: satu halaman panjang React + GSAP + Lenis,
dua bahasa, formulir kontak, dialog Masuk. Masalahnya bukan tampilan, melainkan **fondasinya**:

1. **Isinya tidak ada di HTML.** `index.html` hanya berisi `<div id="root">`; semua teks muncul setelah
   JavaScript jalan. Mesin pencari modern bisa merender JS, tetapi lambat dan tidak dijamin; pratinjau
   WhatsApp/LinkedIn, crawler AI, dan pembaca RSS tidak merender sama sekali.
2. **Satu URL untuk dua bahasa.** Versi Inggris tidak pernah bisa diindeks karena berganti di sisi klien.
3. **Satu halaman untuk semua orang.** Admin lembaga K3, HRD perusahaan tambang, dan perekrut yang ingin
   memverifikasi sertifikat mendarat di tempat yang sama dengan pesan yang sama.
4. **Tidak ada pengukuran.** Tidak ada analitik dan atribusi; kita tidak tahu dari mana prospek datang,
   bagian mana yang dibaca, atau di mana mereka berhenti.
5. **Bukti sosial lemah.** Bagian Kepercayaan berisi "2 bahasa" dan "24 jam verifikasi" — fakta produk,
   bukan bukti bahwa lembaga lain berhasil memakainya.

Bangun ulang ini memindahkan situs ke **HTML statis yang dirender saat build, multi-halaman, dua URL
bahasa**, dengan JavaScript hanya di bagian yang interaktif, plus pengukuran konversi sejak hari pertama.
Tampilan dan sebagian besar komponen yang ada bisa dipakai ulang.

## 2. Tujuan dan ukuran keberhasilan

| Tujuan | Metrik | Target 90 hari setelah rilis |
|---|---|---|
| Lebih banyak prospek berkualitas | Formulir terkirim + klik WhatsApp per minggu | Tetapkan baseline di minggu 1–2, lalu +50% |
| Ditemukan lewat pencarian | Halaman terindeks (Search Console), klik organik | Semua halaman publik terindeks; kata kunci inti di halaman 1 |
| Cepat di HP kelas menengah | Core Web Vitals lapangan (p75) | LCP < 2,5 dtk, INP < 200 ms, CLS < 0,1 |
| Pratinjau tautan yang meyakinkan | Gambar OG muncul di WA/LinkedIn | 100% halaman punya `og:image` |
| Mudah diubah tim non-teknis | Waktu mengubah satu kalimat/menambah studi kasus | Satu berkas Markdown/konten, tanpa menyentuh komponen |

**Bukan tujuan:** mengganti aplikasi, pendaftaran lembaga swalayan, pembayaran online, CMS dengan
dasbor sendiri.

## 3. Audiens dan pekerjaan yang ingin mereka selesaikan

| Persona | Datang dari | Yang ingin diketahui dalam 30 detik | Aksi yang kita mau |
|---|---|---|---|
| **Pengelola lembaga pelatihan** (LPK, training center, K3) | Pencarian, rujukan, WA | Bisakah ini menggantikan absen kertas + spreadsheet + sertifikat Word? Berapa biayanya? | Minta demo / penawaran |
| **HRD / L&D perusahaan** (tambang, migas, manufaktur) | LinkedIn, rujukan | Bisakah membuktikan kepatuhan pelatihan saat audit? | Minta demo |
| **Peserta / perekrut** | Tautan sertifikat, pencarian "verifikasi sertifikat" | Apakah sertifikat ini asli? Di mana saya masuk? | Verifikasi / Masuk |
| **Pengguna lama** | Bookmark | Tombol Masuk | Masuk ke subdomain lembaga |

Dua persona terakhir bukan pembeli tetapi volumenya kemungkinan terbesar; mereka harus cepat keluar ke
tujuan yang benar tanpa mengganggu alur penjualan.

## 4. Lingkup

### 4.1 Peta situs

| URL | Isi | Prioritas |
|---|---|---|
| `/` (id) dan `/en/` | Beranda dalam tiga babak: **jelaskan** (hero, sebelum/sesudah, alur 3 langkah, tiga fitur inti), **demo** (tur lima langkah, kotak verifikasi), **ajak daftar** (paket, FAQ pra-daftar, formulir pengajuan). Bukti sosial menyusul di babak 1 setelah datanya ada. | P0 |
| `/fitur/` | Detail per kemampuan (kursus, ujian & learning gain, absensi QR, sertifikat, AI Assistant, simulasi, Zoom, branding) dengan jangkar per bagian | P0 |
| `/paket/` | Tabel paket lengkap + FAQ harga | P0 |
| `/kontak/` | Formulir + WhatsApp + jadwal demo | P0 |
| `/verifikasi/` | Pintu masuk publik ke verifikasi sertifikat (isi nomor → arahkan ke halaman kredensial app) | P0 |
| `/solusi/k3/`, `/solusi/pertambangan/`, `/solusi/lpk/` | Halaman per industri: masalah khas, regulasi yang relevan, contoh alur | P1 |
| `/studi-kasus/<slug>/` | Cerita pelanggan (setelah ada izin) | P1 |
| `/keamanan/` | Isolasi data antar-lembaga, lokasi server, cadangan, kepemilikan data | P1 |
| `/kebijakan-privasi/`, `/syarat/` | Wajib untuk formulir yang mengumpulkan data pribadi (UU PDP) | P0 |
| `/artikel/` | Blog/panduan (mis. "cara membuat sertifikat pelatihan yang bisa diverifikasi") | P2 |
| `404.html`, `sitemap.xml`, `robots.txt`, `og/*.png` | Dibuat saat build | P0 |

Setiap halaman berbahasa Indonesia punya pasangan di `/en/...` dengan `hreflang` dan `canonical`.

### 4.2 Kebutuhan fungsional

**F1 — Navigasi & Masuk**
- Header tetap dengan: Produk, Solusi, Paket, Verifikasi, Hubungi, **Masuk**, pemilih bahasa.
- Dialog Masuk dipertahankan (slug → `{slug}.gladhy.co.id`, cadangan ke `app.`), tetapi memakai
  `<dialog>` + `showModal()` bawaan, bukan pengunci fokus buatan sendiri. Tetap **tanpa** pencarian
  nama lembaga (alasannya sudah benar: mencegah penyusuran daftar pelanggan).
- Pemilih bahasa berpindah URL (`/` ↔ `/en/`), bukan mengganti teks di tempat; preferensi tetap diingat.

**F2 — Formulir prospek**
- Field: nama, lembaga, email kerja, nomor WA (opsional), jumlah peserta per tahun (pilihan rentang),
  industri (pilihan), pesan. Honeypot `website` dipertahankan.
- Atribut `autocomplete`, `type`, `inputmode` yang tepat; validasi tampil setelah interaksi
  (`:user-invalid`), pesan galat ditautkan via `aria-describedby`.
- Mengirim ke `/api/v1/leads` yang sudah ada. Field baru perlu diterima backend (lihat §7).
- Menyimpan **UTM dan halaman asal** bersama prospek, supaya kanal bisa dinilai.
- Persetujuan pemrosesan data + tautan Kebijakan Privasi.
- Setelah terkirim: halaman/keadaan terima kasih dengan langkah berikutnya dan tombol WA.

**F3 — Verifikasi sertifikat**
- Input nomor sertifikat → arahkan ke halaman kredensial publik di aplikasi (`/c/<public_id>`) atau
  endpoint verifikasi yang ada. Landing tidak memanggil API verifikasi sendiri; ia hanya pintu.
- Perlu dipastikan dulu: apakah nomor yang tercetak sama dengan `public_id`, atau butuh endpoint
  pencarian. Jika butuh endpoint baru, ia harus dibatasi laju dan tidak membocorkan keberadaan nomor
  lain (masuk uji isolasi backend).

**F4 — Paket**
- Data tetap disalin dari `gladhy-backend/src/config/plans.js` (keputusan lama dipertahankan), tetapi
  ditambah **pemeriksaan saat CI**: skrip membandingkan dua berkas dan gagal bila berbeda.
- Keputusan bisnis terbuka: tampilkan harga "mulai dari" atau tetap "minta penawaran" (lihat §9).

**F5 — Bukti sosial**
- Komponen logo klien, kutipan testimoni (nama, jabatan, lembaga, foto opsional), dan angka pemakaian
  nyata (lembaga aktif, peserta, sertifikat terbit). Semuanya tidak dirender bila datanya kosong —
  jangan ada angka pengisi.
- Angka pemakaian boleh di-*generate* saat build dari endpoint statistik agregat (opsional, P2).

**F6 — Konten mudah disunting**
- Teks halaman di berkas konten (Markdown/MDX atau JSON per bahasa) dalam repo. Tidak ada CMS terpisah
  pada fase ini; PR GitHub adalah alur editorialnya.
- Studi kasus dan artikel = satu berkas Markdown dengan frontmatter.

**F7 — Pengukuran**
- Analitik ramah privasi tanpa banner cookie (lihat §9 untuk pilihan).
- Event: klik CTA (per lokasi), klik WA, formulir mulai/terkirim/gagal, buka dialog Masuk,
  verifikasi dicoba, ganti bahasa.
- Google Search Console + sitemap terdaftar.

### 4.3 Kebutuhan non-fungsional

| Area | Kebutuhan |
|---|---|
| **Kinerja** | Semua teks di HTML awal. JS halaman beranda ≤ 60 KB gzip di luar pulau interaktif yang dimuat malas. Font di-host sendiri (woff2, subset Latin, 2 bobot) dan yang di atas lipatan di-preload. Gambar AVIF/WebP + `srcset`, `width`/`height` eksplisit, `loading="lazy"` hanya di bawah lipatan. |
| **Gerak** | Animasi hanya `transform`/`opacity` (termasuk `translate`/`scale`/`rotate`). Isi tidak pernah disembunyikan oleh CSS awal. Semua gerak spasial di dalam `@media (prefers-reduced-motion: no-preference)`. Efek gulir memakai CSS scroll-driven animations di dalam `@supports (animation-timeline: view())`; peramban tanpa dukungan menampilkan isi statis. Daftar efek yang diizinkan ada di §6.2. Lenis dihapus; GSAP hanya bila adegan pin dipertahankan, dan dimuat malas. Tanpa WebGL. |
| **Aksesibilitas** | WCAG 2.2 AA. Satu `<h1>` per halaman, landmark lengkap, kontras ≥ 4.5:1, fokus terlihat, `<details name>` untuk FAQ (sudah), `<dialog>` untuk modal. Diuji dengan keyboard dan NVDA. |
| **SEO** | `title`/`description` unik per halaman, `canonical`, `hreflang id/en/x-default`, JSON-LD `Organization`, `SoftwareApplication`, `FAQPage`, `BreadcrumbList`. Gambar OG 1200×630 per halaman (dibuat saat build). |
| **Keamanan** | Header dari Caddy: CSP ketat (tanpa `unsafe-inline` untuk skrip), `Referrer-Policy`, `X-Content-Type-Options`, HSTS. Tidak ada skrip pihak ketiga selain analitik yang dipilih. |
| **Privasi** | Data formulir hanya ke backend sendiri. Tidak ada data pribadi di URL. Kebijakan privasi sesuai UU PDP. |
| **Operasional** | Tetap berkas statis di volume `landing_dist` yang disajikan Caddy — VPS tidak menanggung proses baru. Deploy lewat skrip yang sama. |

## 5. Arsitektur yang disarankan

**Astro (output statis) + pulau React untuk bagian interaktif.**

Alasan:
- Berbasis Vite, jadi `vite.config`, proxy `/api`, Dockerfile, dan volume Caddy hampir tidak berubah.
- Komponen React yang ada (mockup layar, tur produk, formulir, dialog Masuk) bisa dipakai sebagai
  pulau dengan `client:visible`/`client:idle`; sisanya jadi HTML murni tanpa runtime React.
- Routing berbasis berkas, i18n bawaan (`/en/`), koleksi konten Markdown bertipe, sitemap, dan
  pembuatan gambar OG tersedia sebagai integrasi resmi.

Alternatif yang dipertimbangkan:

| Opsi | Kelebihan | Kekurangan |
|---|---|---|
| **Astro** (disarankan) | HTML statis, JS minimum, pakai ulang React, konten Markdown | Belajar konvensi baru; migrasi komponen bertahap |
| Tetap Vite+React + prerender (`vite-react-ssg`) | Perubahan kode paling kecil | Tetap mengirim seluruh React ke setiap halaman; hidrasi seluruh halaman; i18n dan konten tetap buatan sendiri |
| Next.js export statis | Ekosistem besar | Berat untuk situs pemasaran; fitur server-nya tidak terpakai karena kita statis |
| HTML + CSS polos | Paling ringan | Duplikasi dua bahasa × banyak halaman; mockup React harus ditulis ulang |

Struktur:

```
src/
  pages/            index.astro, fitur.astro, paket.astro, kontak.astro, verifikasi.astro, solusi/[slug].astro
  pages/en/         cermin bahasa Inggris (atau rute dinamis [lang])
  content/          i18n/*.json, solusi/*.md, studi-kasus/*.md, artikel/*.md
  components/       .astro statis (Nav, Footer, SectionHead, PlanTable, Faq)
  islands/          .jsx interaktif (ProductTour, ContactForm, SignInDialog, VerifyBox)
  mockups/          dipindah apa adanya
  styles/           token & komponen dari base.css, dipecah per halaman
scripts/check-plans.mjs   membandingkan data paket dengan backend
```

## 6. Desain dan konten

Mockup acuan: kanvas "Landing Gladhy Baru" (https://claude.ai/artifact/DwEJCLww9konSvWx6f8gqZ, privat
sampai dibagikan) — papan *Beranda baru* dan *Peta situs & fase rilis*.

### 6.1 Arah visual: gelap, satu aksen hangat

| Unsur | Ketentuan |
|---|---|
| Latar | Hampir hitam `#07090f`; permukaan terangkat `#0d111a`; kartu `rgba(255,255,255,0.03)` dengan garis `rgba(255,255,255,0.08)`. |
| Teks | Utama `#f2f4f8`/putih, sekunder `#a3acbd`, metadata `#7d879a` (semuanya ≥ 4.5:1 di atas latar). |
| Aksen | **Satu** aksen: jingga dari logo Gladhy (`#f2b85c` → `#e8963a` → `#c4552f`). Dipakai untuk kata kunci judul, label mono, titik status, angka sorotan, dan cahaya redup. **Tidak ada biru**, dan tidak ada garis warna di tepi atas kartu. |
| Tombol | Utama: putih berisi teks gelap, bentuk pil. Sekunder: garis tipis transparan. Hijau hanya untuk WhatsApp dan status "lulus/asli". |
| Bentuk | Kartu radius 24px, kontrol pil; navigasi berupa pil kaca (`backdrop-filter`) yang menempel di atas. |
| Tipografi | Plus Jakarta Sans (judul 600, tracking −0,03em, ukuran `clamp()`); JetBrains Mono untuk label `// BAGIAN`, nomor sertifikat, URL, dan angka. |
| Tata letak | Hero di tengah dengan kisi halus + cahaya radial; fitur dalam kisi bento berukuran campur, tiap kartu punya ilustrasi kecil dari HTML/CSS (QR, grafik pre/post, lencana sertifikat, obrolan AI, subdomain). |

Arah ini **menyimpang dari design system aplikasi** (terang, aksen biru `program-color`). Itu disengaja:
biru adalah warna bawaan lembaga di dalam aplikasi, sedangkan landing mewakili Gladhy sendiri, yang
identitasnya ada di logo jingga. Mockup aplikasi di dalam halaman tetap memakai tata letak aplikasi.

### 6.2 Gerak dan efek yang diizinkan

Semuanya tanpa pustaka tambahan. Menambah efek di luar daftar ini butuh alasan produk.

Prinsipnya (direvisi 1 Des 2026 setelah versi pertama terasa tersendat): **yang "muncul" digerakkan
waktu, bukan posisi gulir.** Kemunculan yang diikat langsung ke gulir tersendat di roda mouse dan bisa
berhenti setengah transparan. Hanya dua efek yang memang menggambarkan posisi yang tetap terikat gulir,
dan keduanya diredam.

| Efek | Teknik | Bila tidak didukung / gerak dikurangi |
|---|---|---|
| Hero masuk bertahap saat halaman dibuka | `@keyframes` berbasis waktu; judul tanpa jeda (LCP) | Langsung tampil |
| Isi muncul sekali saat masuk layar, kartu bersebelahan berurutan | `IntersectionObserver` menandai, CSS `@keyframes` 0,8 dtk dengan easing | Isi langsung terlihat (juga tanpa JS dan saat dicetak) |
| Mockup hero miring 3D, merata saat digulir, **diredam** | Gulir menganimasikan `--tilt` (`@property`), elemen menyusul lewat `transition` | Mockup datar / miring diam |
| Garis kemajuan gulir, **diredam** | Sama, dengan `--read` | Garis tidak tampil |
| Layar tur demo berganti dengan lembut | `@keyframes` saat panel tampil | Berganti seketika |
| Jawaban FAQ membuka dan menutup | `interpolate-size` + `::details-content` | Membuka seketika |
| Dialog Masuk muncul halus | `@keyframes` pada `[open]` dan `::backdrop` | Muncul seketika |
| Kartu fitur miring mengikuti kursor (maks. 2,5°) + sorotan cahaya | `pointermove` → properti kustom CSS; hanya perangkat berkursor | Kartu diam; sorotan tetap boleh |
| Navigasi menempel | `position: fixed` + `backdrop-filter` | Latar pil solid |

Aturan tetap: hanya elemen yang **masih di bawah layar** yang boleh disembunyikan, dan hanya oleh skrip;
keadaan awal CSS tidak pernah menyembunyikan isi. Titik berdenyut adalah satu-satunya animasi yang
berjalan terus. Tidak ada WebGL, model 3D, video latar, atau pembajakan gulir.

**Jebakan build:** `animation-timeline` tidak boleh berada di aturan yang sama dengan singkatan
`animation`. Pemampat CSS melebur keduanya menjadi `animation: … scroll(root)`, yang dibuang peramban
tanpa galat; efek gulir versi pertama mati di produksi karena ini. Lihat komentar di `global.css`.

### 6.3 Saran konten

1. **Ganti hero abstrak "Latih. Uji. Sertifikasi." dengan janji hasil yang spesifik.** Contoh:
   *"Bukti pelatihan yang siap diaudit — dari absen QR sampai sertifikat yang bisa diverifikasi."*
   Tiga kata kerja itu bagus sebagai sub-judul alur, kurang kuat sebagai alasan membeli.
2. **Dua CTA yang jelas bedanya:** "Jadwalkan demo 20 menit" (utama) dan "Coba verifikasi sertifikat"
   (bukti instan yang bisa dicoba tanpa bicara dengan sales). Tombol WA tetap ada, mengambang di HP.
3. **Bagian "Sebelum vs sesudah Gladhy"** dengan angka waktu nyata dari pelanggan pertama
   (mis. menyusun laporan audit: 3 hari → 10 menit). Ini menggantikan statistik pengisi.
4. **Jadikan verifikasi publik sebagai fitur pemasaran.** Setiap sertifikat yang dibagikan peserta
   adalah iklan; halaman kredensial di app sebaiknya punya tautan kecil "Diterbitkan dengan Gladhy"
   ke `/verifikasi/` atau beranda (perubahan di frontend app, terpisah).
5. **Halaman per industri** dimulai dari yang sudah punya pelanggan (K3/pertambangan, dilihat dari
   contoh APAR dan drill di teks sekarang). Sebut regulasi yang relevan secara faktual, tanpa klaim
   "tersertifikasi Kemnaker" kecuali memang benar.
6. **Gerak secukupnya (lihat §6.2).** **Hapus Lenis**: scroll halus buatan mengubah perilaku gulir
   bawaan, memperburuk INP di perangkat lemah, dan sering bertabrakan dengan pencarian dalam halaman
   dan tautan jangkar. Adegan pin GSAP (Alur, Sorotan) tidak ada di mockup baru; pertahankan hanya
   bila setelah diuji memang menjelaskan produk lebih baik daripada versi statisnya.
7. **Halaman Keamanan** — pembeli korporat akan menanyakannya. Arsitektur multi-tenant dengan uji
   isolasi otomatis adalah nilai jual nyata; tuliskan dalam bahasa awam.
8. **Mockup tetap HTML/CSS** (tajam, ringan, mudah diterjemahkan), tetapi tambahkan satu video pendek
   (≤ 45 dtk, tanpa autoplay bersuara, `preload="none"`, poster) untuk alur absen QR → sertifikat.

## 7. Dampak ke repo lain

| Repo | Perubahan | Catatan |
|---|---|---|
| `gladhy-backend` | `/api/v1/leads` menerima field baru (`phone`, `participants_range`, `industry`, `utm_*`, `source_page`, `consent_at`) | Migrasi SQL tulis tangan; validasi; tidak ada data tenant — tetap tambahkan uji. PR backend lebih dulu. |
| `gladhy-backend` | Header keamanan + `try_files` untuk rute multi-halaman di `deploy/Caddyfile` | Butuh `restart caddy` terpisah saat deploy. |
| `gladhy-backend` | (Opsional) endpoint statistik agregat publik untuk angka pemakaian | Hanya angka total, dibatasi laju, di-cache. |
| `gladhy-frontend` | Tautan "Diterbitkan dengan Gladhy" di halaman kredensial publik | Kecil, terpisah. |

## 8. Rencana rilis bertahap

| Fase | Isi | Hasil yang bisa dirilis |
|---|---|---|
| **0. Persiapan** (2–3 hari) | Pasang analitik + Search Console di situs sekarang; kumpulkan baseline 1–2 minggu. Putuskan pertanyaan di §9. Kumpulkan logo/testimoni/angka. | Baseline untuk membandingkan |
| **1. Fondasi** (1 minggu) | Kerangka Astro, token & gaya dipindah, Nav/Footer/SectionHead statis, i18n via URL, sitemap, robots, OG, font lokal, CSP. Beranda dipindah 1:1 (isi sama). | Situs yang terlihat sama tetapi HTML-nya berisi; ukur Lighthouse vs lama |
| **2. Halaman inti** (1 minggu) | `/fitur`, `/paket` (+ cek CI data paket), `/kontak` (formulir baru + PR backend), `/verifikasi`, kebijakan privasi & syarat, 404. Event analitik. | Rilis publik pertama |
| **3. Isi & bukti** (1–2 minggu) | Copy hero baru, bagian sebelum/sesudah, logo & testimoni, halaman Keamanan, 2 halaman Solusi, video alur. | Versi pemasaran lengkap |
| **4. Pertumbuhan** (berkelanjutan) | Studi kasus, artikel, uji A/B judul hero, tautan dari halaman kredensial. | — |

Setiap fase = PR terpisah ke `main`, digabung dengan merge commit, deploy oleh pemilik.

## 9. Keputusan yang dibutuhkan

Sudah diputuskan di luar daftar ini: kontak resmi adalah `info@gladhy.co.id` dan nomor WhatsApp yang
sudah dipakai situs; nama badan hukum untuk kebijakan privasi menyusul.

1. **Kerangka:** Astro (disarankan) atau tetap Vite+React dengan prerender?
2. ~~**Harga**~~ **Diputuskan (30 Nov 2026): tetap "minta penawaran"**, tanpa angka di situs.
3. **Analitik:** Plausible/Umami *cloud* (tanpa beban VPS, berbayar kecil), Umami *self-hosted* di VPS
   (gratis, menambah beban pada 2 vCPU yang sudah dipakai Postgres + Chromium), atau Cloudflare Web
   Analytics (gratis, perlu DNS lewat Cloudflare)?
4. **Industri prioritas** untuk halaman Solusi pertama.
5. **Bukti sosial:** lembaga mana yang sudah bersedia namanya/logonya dipakai, dan angka apa yang boleh
   dipublikasikan?
6. **Demo:** cukup formulir + WA, atau pakai penjadwal (Cal.com/Google Calendar appointment)?
7. **Blog** masuk lingkup sekarang atau nanti?
8. **Tema terang:** landing hanya gelap (disarankan, lebih sederhana), atau ikut preferensi perangkat?
9. **Font:** pindah ke Plus Jakarta Sans seperti aplikasi dan mockup (disarankan), atau tetap Inter Tight
   dari PR #2?

## 10. Risiko

| Risiko | Mitigasi |
|---|---|
| Peringkat turun saat URL berubah | Beranda tetap `/`; jangkar lama (`/#plans`, `/#contact`) dipertahankan atau diarahkan dengan skrip kecil; sitemap dikirim ulang. |
| Data paket di landing menyimpang dari backend | Skrip CI pembanding (F4). |
| Caddy gagal memuat konfigurasi baru → semua host mati | Uji `caddy validate` sebelum restart; ubah Caddyfile dalam PR terpisah. |
| Formulir berubah sebelum backend siap | PR backend digabung dan di-deploy lebih dulu; frontend mengirim field lama tetap kompatibel. |
| Testimoni/angka belum ada saat rilis | Komponen bukti tidak dirender bila kosong; rilis tidak menunggu. |

## 11. Kriteria penerimaan rilis publik (akhir fase 2)

- [ ] `curl https://gladhy.co.id/` dan `/en/` mengembalikan seluruh teks halaman tanpa JS.
- [ ] Lighthouse HP (Moto G Power, 4G lambat): Performance ≥ 90, Accessibility 100, SEO 100.
- [ ] Pratinjau tautan di WhatsApp menampilkan judul, deskripsi, dan gambar untuk setiap halaman P0.
- [ ] Formulir: kirim berhasil, galat API ditampilkan, honeypot menolak bot, UTM tersimpan di backend.
- [ ] Dialog Masuk: Esc, klik latar, tombol tutup, fokus kembali ke pemicu; berfungsi dengan keyboard.
- [ ] `prefers-reduced-motion: reduce`: tidak ada kemiringan, reveal, atau pin; semua isi terlihat.
- [ ] Peramban tanpa `animation-timeline` (uji dengan Firefox/Safari versi yang belum mendukung): semua
      isi terlihat sejak awal, tata letak tidak bergeser.
- [ ] Kontras teks ≥ 4.5:1 di seluruh halaman gelap, termasuk label mono dan teks metadata.
- [ ] Tidak ada warna aksen selain jingga logo; tidak ada garis warna di tepi kartu.
- [ ] JavaScript dimatikan: semua isi terbaca, tautan berfungsi; formulir memberi alternatif WA.
- [ ] Event analitik tercatat untuk CTA, WA, formulir, Masuk.
- [ ] Sitemap terdaftar di Search Console; `hreflang` valid.
- [ ] Skrip pembanding paket berjalan di CI dan lulus.
