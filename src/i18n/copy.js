/**
 * Semua kalimat di situs ini, dua bahasa, dalam satu berkas.
 *
 * Ditaruh berdampingan supaya terjemahan yang tertinggal langsung terlihat saat
 * menulis, bukan berbulan-bulan kemudian oleh pengunjung. Tiap halaman dirender
 * dua kali saat build (`/` dan `/en/`), masing-masing dengan salah satu cabang.
 *
 * Yang SENGAJA tidak ada di sini: logo klien, testimoni, angka pemakaian, dan
 * harga. Bagian-bagian itu baru ditambahkan setelah datanya nyata; angka
 * pengisi lebih merugikan daripada bagian yang belum ada.
 */

export const LANGS = ['id', 'en']

export const T = {
  id: {
    meta: {
      title: 'Gladhy — Platform Pelatihan & Sertifikasi',
      description:
        'Gladhy membantu lembaga menyelenggarakan pelatihan bersertifikat dalam satu sistem: materi dan simulasi, ujian, kehadiran QR yang terverifikasi, dan sertifikat yang keasliannya dapat diperiksa siapa saja.',
      ogTitle: 'Bukti pelatihan yang siap diaudit.',
      ogSub: 'Absen QR · Learning gain · Sertifikat terverifikasi',
    },

    nav: {
      main: 'Navigasi utama',
      menu: 'Menu',
      skip: 'Langsung ke isi',
      features: 'Produk', workflow: 'Cara kerja', demo: 'Demo', plans: 'Paket', verify: 'Verifikasi', faq: 'FAQ',
      signIn: 'Masuk', cta: 'Daftarkan lembaga', ctaShort: 'Daftar',
      langSwitch: 'Switch to English', langOther: 'EN', langThis: 'ID',
    },

    hero: {
      pill: 'Setiap sertifikat bisa diverifikasi publik',
      titleA: 'Bukti pelatihan yang',
      titleB: 'siap diaudit.',
      lead:
        'Absen QR yang tidak bisa dititipkan, learning gain yang terhitung sendiri, sertifikat yang bisa diperiksa siapa saja. Satu catatan utuh untuk lembaga Anda.',
      ctaPrimary: 'Lihat demo',
      ctaSecondary: 'Daftarkan lembaga',
      note: 'Ilustrasi. Nama dan angka hanya contoh.',
    },

    mock: {
      host: 'lembaga-anda',
      menu: ['Beranda', 'Program', 'Absensi QR', 'Ujian', 'Sertifikat', 'Laporan'],
      eyebrow: 'Program aktif',
      program: 'Basic Fire Fighting — Angkatan 4',
      live: 'Sesi berjalan',
      present: 'Hadir sesi 3', gain: 'Learning gain', issued: 'Sertifikat terbit',
      cols: ['Peserta', 'Pretest', 'Posttest', 'Status'],
      passed: 'Lulus', remedial: 'Remedial',
    },

    features: {
      eyebrow: 'Produk',
      title: 'Pelatihan selesai. Buktinya sudah tersusun.',
      lead: 'Bukan lima alat yang disambung tangan. Satu sistem yang mencatat sejak kelas pertama.',
      qr: {
        t: 'Absensi QR yang tidak bisa dititipkan',
        d: 'Trainer menampilkan kode sesi, peserta memindai dari ponselnya sendiri. Tercatat dengan waktu, bukan tanda tangan.',
        alt: 'Contoh kode QR sesi', session: 'Sesi 3 · 08.00', more: '+26 lainnya',
      },
      gain: {
        t: 'Learning gain otomatis',
        d: 'Pretest dan posttest berwaktu. Peningkatan tiap peserta terhitung sendiri.',
        alt: 'Contoh: nilai rata-rata naik dari 56 saat pretest menjadi 84 saat posttest',
      },
      cert: {
        t: 'Sertifikat yang bisa dibuktikan',
        d: 'Terbit massal sekali klik, terkirim ke email, punya halaman verifikasi publik.',
        ok: 'Sertifikat asli',
      },
      more: {
        t: 'Dan semua yang dibutuhkan kelasnya',
        d: 'Dari menyusun materi sampai laporan untuk auditor.',
        chips: ['Kursus & modul', 'Simulasi interaktif', 'AI Assistant dari dokumen Anda', 'Sesi Zoom otomatis', 'Portal klien perusahaan', 'Subdomain & warna lembaga', 'Doc Library', 'Live Translate', 'Laporan & ekspor'],
      },
      next: 'Lihat demonya',
      all: 'Semua fitur',
    },

    workflow: {
      eyebrow: 'Cara kerja',
      title: 'Latih. Uji. Sertifikasi.',
      steps: [
        { t: 'Susun materi, jalankan kelas', d: 'Modul, video, dokumen, simulasi. Sesi tatap muka atau Zoom dijadwalkan di tempat yang sama.' },
        { t: 'Ukur sebelum dan sesudah', d: 'Pretest, posttest, dan kehadiran QR per sesi mengalir ke satu catatan peserta.' },
        { t: 'Terbitkan bukti yang bisa diperiksa', d: 'Yang memenuhi syarat menerima sertifikat bernomor. Siapa pun bisa mengecek keasliannya.' },
      ],
    },

    compare: {
      title: 'Sebelum dan sesudah Gladhy',
      before: 'Tanpa Gladhy',
      after: 'Dengan Gladhy',
      beforeItems: ['Daftar hadir kertas', 'Nilai di spreadsheet terpisah', 'Sertifikat Word di folder seseorang', 'Perekrut menelepon untuk memastikan'],
      afterItems: ['Pindai QR, tercatat dengan waktu', 'Learning gain terhitung otomatis', 'Sertifikat bernomor, terkirim ke email', 'Verifikasi publik tanpa akun'],
    },

    verify: {
      eyebrow: 'Coba sekarang',
      title: 'Periksa sertifikat dalam lima detik',
      lead: 'Tanpa akun, tanpa menghubungi lembaga. Inilah yang dilihat perekrut dan auditor.',
      label: 'Nomor sertifikat',
      placeholder: 'Nomor sertifikat',
      go: 'Periksa',
      hint: 'Nomor tercetak di sertifikat atau di tautan yang dibagikan peserta.',
    },

    tour: {
      eyebrow: 'Demo',
      title: 'Lihat Gladhy dari sisi Anda',
      lead: 'Pilih peran Anda untuk melihat layar yang akan Anda pakai sehari-hari.',
      tablist: 'Peran',
      screens: 'Layar',
      next: 'Layar berikutnya',
      nextRole: 'Lanjut ke',
      done: 'Daftarkan lembaga',
      note: 'Ilustrasi tampilan. Nama dan angka hanya contoh.',
      // `key` memilih gambar layarnya di src/sections/Tour.astro. `feature` menandai
      // layar yang bergantung pada fitur berpaket: selama fitur itu ada di UPCOMING
      // (src/data/plans.js), layarnya tidak ditampilkan.
      roles: [
        {
          role: 'Admin lembaga', sub: 'Menjadwalkan kelas, menerbitkan sertifikat',
          screens: [
            { key: 'calendar', tab: 'Jadwal setahun', t: 'Susun jadwal setahun', d: 'Admin menaruh kelas di kalender setahun dan menetapkan kapasitasnya. Kelas yang dibuka untuk klien bisa langsung didaftar dari dasbor perusahaan klien.' },
            { key: 'issue', tab: 'Terbitkan sertifikat', t: 'Terbitkan sertifikat sekaligus', d: 'Admin memilih peserta yang memenuhi syarat, lalu menerbitkan dan mengirim sertifikatnya lewat email.' },
          ],
        },
        {
          role: 'Trainer', sub: 'Membuka sesi dan mencatat kehadiran',
          screens: [
            { key: 'qr', tab: 'QR sesi', t: 'Tampilkan QR sesi', d: 'Trainer membuka sesi dan memproyeksikan kodenya. Daftar hadir terisi sendiri saat peserta memindai.' },
            { key: 'live', feature: 'live_stream', tab: 'Siaran langsung', t: 'Siarkan kelas tanpa Zoom', d: 'Trainer menyalakan kamera dan mikrofon dari perangkatnya, dan peserta menonton di dalam Gladhy. Kehadiran dihitung dari lama menonton.' },
          ],
        },
        {
          role: 'Peserta', sub: 'Hadir dan diuji dari ponsel sendiri',
          screens: [
            { key: 'scan', tab: 'Pindai QR', t: 'Pindai dari ponsel sendiri', d: 'Peserta masuk dengan akunnya lalu memindai. Kehadiran tercatat dengan nama dan waktu, jadi tidak bisa dititipkan.' },
            { key: 'quiz', tab: 'Posttest', t: 'Kerjakan posttest', d: 'Ujian berwaktu dikerjakan di platform. Learning gain dihitung dari selisih pretest dan posttest.' },
          ],
        },
        {
          role: 'Klien perusahaan', sub: 'Mendaftarkan dan memantau karyawan',
          screens: [
            { key: 'client', tab: 'Dasbor klien', t: 'Daftarkan dan pantau karyawan', d: 'PIC perusahaan klien memilih kelas yang bisa didaftar, menambah peserta satu per satu atau lewat Excel, lalu memantau kehadiran, nilai, dan sertifikat mereka.' },
          ],
        },
        {
          role: 'Auditor & perekrut', sub: 'Memeriksa sertifikat tanpa akun',
          screens: [
            { key: 'verify', tab: 'Verifikasi', t: 'Siapa pun bisa memverifikasi', d: 'Perekrut atau auditor memasukkan nomor sertifikat dan melihat keasliannya, tanpa akun.' },
          ],
        },
      ],
      s: {
        calTitle: 'Jadwal training 2027', calSub: 'Empat kelas terdekat', calYear: '2027',
        calRows: [['Jan', 'Basic Fire Fighting — Angkatan 5', 18, 24], ['Feb', 'P3K di Tempat Kerja', 12, 20], ['Mar', 'Basic Fire Fighting — Angkatan 6', 6, 24], ['Apr', 'Tanggap Darurat Level 1', 20, 20]],
        calNote: 'Angka di kanan: kursi terisi dari kapasitas kelas.',
        liveBadge: 'Siaran langsung', liveViewers: '42 menonton', liveTrainer: 'Trainer · Bayu Pratama', liveSession: 'Sesi 2 · Teori pemadaman',
        liveMic: 'Mikrofon', liveCam: 'Kamera', liveEnd: 'Akhiri siaran',
        clientCompany: 'PT Contoh Energi', clientSub: 'Basic Fire Fighting — Angkatan 5', clientBook: 'Tambah peserta',
        clientStats: [['Karyawan terdaftar', '8'], ['Rata-rata hadir', '94%'], ['Sertifikat terbit', '6', '8']],
        clientCols: ['Karyawan', 'Hadir', 'Status'],
        clientRows: [['Rina Hapsari', '100%', 'Sertifikat terbit', 'ok'], ['Dimas Saputra', '100%', 'Layak sertifikat', 'warn'], ['Yusuf Ramli', '67%', 'Sedang berjalan', 'dim']],
        session: 'Sesi 3 · Praktik APAR', scan: 'Pindai untuk hadir', present: 'hadir', more: '+25 lainnya',
        recorded: 'Kehadiran tercatat', at: 'Sesi 3 · 08.02',
        qNo: 'Pertanyaan 7 dari 20', time: 'Sisa 12:40',
        qText: 'Langkah pertama saat menemukan api kecil di area kerja adalah…',
        options: ['Mencari sumber air terdekat', 'Membunyikan alarm dan memberi tahu sekitar', 'Melanjutkan pekerjaan', 'Membuka semua jendela'],
        issueTitle: 'Terbitkan sertifikat', eligible: '26 dari 30 memenuhi syarat',
        cols: ['Peserta', 'Hadir', 'Posttest'], issue: 'Terbitkan & kirim 26 sertifikat',
        genuine: 'Sertifikat asli', no: 'Nomor', given: 'Diberikan kepada', program: 'Program', issuer: 'Penerbit', issued: 'Terbit',
        programName: 'Basic Fire Fighting', issuerName: 'Akademi Keselamatan', date: '14 Nov 2026',
      },
    },

    plans: {
      eyebrow: 'Paket',
      title: 'Sesuai ukuran lembaga Anda',
      lead: 'Fitur inti ada di semua paket. Yang membedakan kapasitas dan kemampuan lanjutan.',
      popular: 'Paling banyak dipilih',
      popularShort: 'Populer',
      compare: 'Bandingkan paket selengkapnya',
      cta: 'Pilih paket ini',
      participants: 'peserta', programs: 'program',
      unlimited: 'Peserta & program tanpa batas',
      core: 'Kursus, ujian, absensi QR, sertifikat',
      library: 'Doc Library',
      branding: 'Subdomain, logo & warna lembaga',
      allOf: 'Semua di',
      note: 'Harga disesuaikan dengan kebutuhan dan jumlah peserta. Pendaftaran lembaga dilakukan langsung oleh tim kami.',
      rows: {
        ai_assistant: 'AI Assistant & Knowledge Base',
        custom_game_build: 'Simulasi 3D kustom',
        login_advanced: 'Halaman masuk lanjutan',
        live_stream: 'Siaran langsung tanpa Zoom',
        live_translate: 'Live Translate',
        compliance_report: 'Laporan kepatuhan',
        white_label: 'White-label penuh',
      },
    },

    faq: {
      title: 'Yang biasanya ditanyakan dulu',
      items: [
        { q: 'Bagaimana cara mendaftarkan lembaga saya?', a: 'Pendaftaran dilakukan langsung oleh tim kami. Kirim pesan lewat formulir atau WhatsApp; kami menyiapkan subdomain, branding, dan paket Anda sehingga semuanya siap sejak hari pertama.' },
        { q: 'Apakah lembaga saya mendapat alamat dan tampilan sendiri?', a: 'Ya. Setiap lembaga mendapat subdomain sendiri di gladhy.co.id beserta nama, logo, dan warnanya. Paket lanjutan menambah pengaturan halaman masuk, sampai white-label penuh.' },
        { q: 'Bagaimana keaslian sertifikat diperiksa?', a: 'Setiap sertifikat memiliki nomor unik dan halaman verifikasi publik. Siapa pun dapat memeriksanya tanpa akun dan tanpa menghubungi lembaga Anda.' },
        { q: 'Apakah data lembaga saya terpisah dari lembaga lain?', a: 'Ya. Pengguna hanya dapat mengakses data lembaganya sendiri, dan pemisahan ini diuji secara otomatis setiap kali platform diperbarui.' },
        { q: 'Apakah peserta perlu memasang aplikasi?', a: 'Tidak. Gladhy berjalan di peramban ponsel maupun komputer. Peserta belajar, mengerjakan ujian, dan memindai QR kehadiran langsung dari ponselnya.' },
        { q: 'Bahasa apa saja yang didukung?', a: 'Antarmuka tersedia dalam bahasa Indonesia dan Inggris. Untuk sesi lintas bahasa, Live Translate menampilkan subtitel langsung di paket Enterprise.' },
        { q: 'Berapa harganya?', a: 'Harga mengikuti jumlah peserta dan kemampuan yang Anda butuhkan. Ceritakan kebutuhan lembaga Anda dan kami kirimkan penawarannya.' },
      ],
    },

    contact: {
      title: 'Daftarkan lembaga Anda.',
      lead: 'Kirim pengajuan; tim kami menyiapkan subdomain, branding, dan paket Anda sehingga semuanya siap sejak hari pertama.',
      steps: ['Anda mengirim pengajuan', 'Kami membalas dengan penawaran', 'Lembaga Anda kami siapkan'],
      formTitle: 'Ajukan pendaftaran',
      planText: 'Saya tertarik dengan {plan}.',
      phone: 'WhatsApp',
      optional: 'opsional',
      industry: 'Industri',
      range: 'Peserta per tahun',
      choose: 'Pilih…',
      industries: ['K3 & keselamatan', 'Pertambangan & industri', 'LPK & training center', 'Lainnya'],
      ranges: ['Di bawah 50', '50–250', '250–1.000', 'Di atas 1.000'],
      consent: 'Saya setuju data ini dipakai tim Gladhy untuk menghubungi saya tentang pengajuan ini, sesuai',
      consentLink: 'Kebijakan Privasi',
      wa: 'Atau chat di WhatsApp',
      waText: 'Halo, saya ingin tahu lebih lanjut tentang Gladhy.',
      name: 'Nama Anda',
      institution: 'Nama lembaga',
      email: 'Email',
      message: 'Ceritakan singkat kebutuhan Anda',
      send: 'Kirim pengajuan',
      sending: 'Mengirim…',
      okTitle: 'Pengajuan terkirim.',
      okBody: 'Terima kasih. Kami akan membalas ke email Anda.',
      errGeneric: 'Pesan gagal terkirim. Silakan coba lagi atau hubungi kami lewat WhatsApp.',
      noscript: 'Formulir ini membutuhkan JavaScript. Tanpa itu, hubungi kami lewat WhatsApp.',
    },

    signIn: {
      title: 'Masuk ke Gladhy',
      lead: 'Tiap lembaga punya alamatnya sendiri. Masukkan nama singkat lembaga Anda:',
      label: 'Nama singkat lembaga',
      placeholder: 'namalembaga',
      go: 'Lanjut',
      hintPrefix: 'Anda akan dibuka ke',
      fallback: 'Tidak tahu alamat lembaga Anda? Masuk di sini',
      close: 'Tutup',
    },

    footer: {
      tagline: 'Platform pelatihan & sertifikasi untuk lembaga di industri apa pun.',
      product: 'Produk', contact: 'Hubungi', privacy: 'Kebijakan privasi',
      rights: 'Seluruh hak dilindungi.',
    },

    notFound: {
      title: 'Halaman tidak ditemukan',
      lead: 'Alamat ini tidak ada atau sudah dipindahkan.',
      home: 'Kembali ke beranda',
    },
  },

  en: {
    meta: {
      title: 'Gladhy — Training & Certification Platform',
      description:
        'Gladhy helps institutions run certified training in one system: materials and simulations, assessments, verified QR attendance, and certificates anyone can authenticate.',
      ogTitle: 'Training records that are audit-ready.',
      ogSub: 'QR attendance · Learning gain · Verified certificates',
    },

    nav: {
      main: 'Main navigation',
      menu: 'Menu',
      skip: 'Skip to content',
      features: 'Product', workflow: 'How it works', demo: 'Demo', plans: 'Plans', verify: 'Verify', faq: 'FAQ',
      signIn: 'Sign in', cta: 'Register your institution', ctaShort: 'Register',
      langSwitch: 'Ganti ke Bahasa Indonesia', langOther: 'ID', langThis: 'EN',
    },

    hero: {
      pill: 'Every certificate can be verified publicly',
      titleA: 'Training records that are',
      titleB: 'audit-ready.',
      lead:
        'QR attendance that can’t be signed for a friend, learning gain that calculates itself, certificates anyone can check. One complete record for your institution.',
      ctaPrimary: 'See the demo',
      ctaSecondary: 'Register your institution',
      note: 'Illustration. Names and numbers are examples.',
    },

    mock: {
      host: 'your-institution',
      menu: ['Home', 'Programmes', 'QR attendance', 'Assessments', 'Certificates', 'Reports'],
      eyebrow: 'Active programme',
      program: 'Basic Fire Fighting — Cohort 4',
      live: 'Session in progress',
      present: 'Present, session 3', gain: 'Learning gain', issued: 'Certificates issued',
      cols: ['Participant', 'Pretest', 'Posttest', 'Status'],
      passed: 'Passed', remedial: 'Remedial',
    },

    features: {
      eyebrow: 'Product',
      title: 'Training is over. The evidence is already in order.',
      lead: 'Not five tools stitched together by hand. One system that records from the first class.',
      qr: {
        t: 'QR attendance that can’t be delegated',
        d: 'The trainer shows the session code and participants scan it on their own phone. Recorded with a timestamp, not a signature.',
        alt: 'Sample session QR code', session: 'Session 3 · 08:00', more: '+26 more',
      },
      gain: {
        t: 'Automatic learning gain',
        d: 'Timed pretests and posttests. Each participant’s improvement is calculated for you.',
        alt: 'Example: average score rises from 56 at pretest to 84 at posttest',
      },
      cert: {
        t: 'Certificates you can prove',
        d: 'Issued in bulk with one click, sent by email, each with a public verification page.',
        ok: 'Genuine certificate',
      },
      more: {
        t: 'And everything the class needs',
        d: 'From building course material to reports for the auditor.',
        chips: ['Courses & modules', 'Interactive simulations', 'AI Assistant on your documents', 'Automatic Zoom sessions', 'Client company portal', 'Your subdomain & colours', 'Doc Library', 'Live Translate', 'Reports & export'],
      },
      next: 'See the demo',
      all: 'All features',
    },

    workflow: {
      eyebrow: 'How it works',
      title: 'Train. Assess. Certify.',
      steps: [
        { t: 'Build the material, run the class', d: 'Modules, video, documents, simulations. In-person or Zoom sessions are scheduled in the same place.' },
        { t: 'Measure before and after', d: 'Pretest, posttest and per-session QR attendance flow into one participant record.' },
        { t: 'Issue proof that can be checked', d: 'Those who qualify receive a numbered certificate. Anyone can check that it is genuine.' },
      ],
    },

    compare: {
      title: 'Before and after Gladhy',
      before: 'Without Gladhy',
      after: 'With Gladhy',
      beforeItems: ['Paper attendance sheets', 'Scores in a separate spreadsheet', 'Word certificates in someone’s folder', 'Recruiters phoning to confirm'],
      afterItems: ['Scan a QR, recorded with a timestamp', 'Learning gain calculated automatically', 'Numbered certificates, sent by email', 'Public verification, no account needed'],
    },

    verify: {
      eyebrow: 'Try it now',
      title: 'Check a certificate in five seconds',
      lead: 'No account, no call to the institution. This is what recruiters and auditors see.',
      label: 'Certificate number',
      placeholder: 'Certificate number',
      go: 'Check',
      hint: 'The number is printed on the certificate or in the link the participant shared.',
    },

    tour: {
      eyebrow: 'Demo',
      title: 'See Gladhy from where you sit',
      lead: 'Choose your role to see the screens you would use day to day.',
      tablist: 'Roles',
      screens: 'Screens',
      next: 'Next screen',
      nextRole: 'Continue to',
      done: 'Register your institution',
      note: 'Illustration. Names and numbers are examples.',
      roles: [
        {
          role: 'Institution admin', sub: 'Schedules classes, issues certificates',
          screens: [
            { key: 'calendar', tab: 'Year schedule', t: 'Plan the year’s schedule', d: 'The admin places classes on a year calendar and sets their capacity. Classes opened to clients can be booked straight from the client company’s dashboard.' },
            { key: 'issue', tab: 'Issue certificates', t: 'Issue certificates in bulk', d: 'The admin selects the participants who qualify, then issues and emails their certificates.' },
          ],
        },
        {
          role: 'Trainer', sub: 'Opens sessions and records attendance',
          screens: [
            { key: 'qr', tab: 'Session QR', t: 'Show the session QR', d: 'The trainer opens the session and projects its code. The attendance list fills itself as participants scan.' },
            { key: 'live', feature: 'live_stream', tab: 'Live stream', t: 'Stream a class without Zoom', d: 'The trainer turns on camera and microphone from their own device, and participants watch inside Gladhy. Attendance is counted from watch time.' },
          ],
        },
        {
          role: 'Participant', sub: 'Checks in and sits tests on their own phone',
          screens: [
            { key: 'scan', tab: 'Scan the QR', t: 'Scan on your own phone', d: 'Participants sign in to their account, then scan. Attendance is recorded with a name and a time, so it cannot be delegated.' },
            { key: 'quiz', tab: 'Posttest', t: 'Sit the posttest', d: 'Timed assessments are taken on the platform. Learning gain is calculated from the pretest and posttest scores.' },
          ],
        },
        {
          role: 'Client company', sub: 'Enrols and tracks its employees',
          screens: [
            { key: 'client', tab: 'Client dashboard', t: 'Enrol and track your employees', d: 'The client company’s contact picks a class that is open for booking, adds participants one by one or from Excel, then tracks their attendance, scores and certificates.' },
          ],
        },
        {
          role: 'Auditors & recruiters', sub: 'Check a certificate with no account',
          screens: [
            { key: 'verify', tab: 'Verify', t: 'Anyone can verify', d: 'A recruiter or auditor enters the certificate number and sees that it is genuine, with no account.' },
          ],
        },
      ],
      s: {
        calTitle: 'Training schedule 2027', calSub: 'The next four classes', calYear: '2027',
        calRows: [['Jan', 'Basic Fire Fighting — Cohort 5', 18, 24], ['Feb', 'Workplace First Aid', 12, 20], ['Mar', 'Basic Fire Fighting — Cohort 6', 6, 24], ['Apr', 'Emergency Response Level 1', 20, 20]],
        calNote: 'Figures on the right: seats taken out of class capacity.',
        liveBadge: 'Live', liveViewers: '42 watching', liveTrainer: 'Trainer · Bayu Pratama', liveSession: 'Session 2 · Firefighting theory',
        liveMic: 'Microphone', liveCam: 'Camera', liveEnd: 'End stream',
        clientCompany: 'PT Contoh Energi', clientSub: 'Basic Fire Fighting — Cohort 5', clientBook: 'Add participants',
        clientStats: [['Employees enrolled', '8'], ['Average attendance', '94%'], ['Certificates issued', '6', '8']],
        clientCols: ['Employee', 'Present', 'Status'],
        clientRows: [['Rina Hapsari', '100%', 'Certificate issued', 'ok'], ['Dimas Saputra', '100%', 'Eligible', 'warn'], ['Yusuf Ramli', '67%', 'In progress', 'dim']],
        session: 'Session 3 · Extinguisher drill', scan: 'Scan to check in', present: 'present', more: '+25 more',
        recorded: 'Attendance recorded', at: 'Session 3 · 08:02',
        qNo: 'Question 7 of 20', time: '12:40 left',
        qText: 'The first step on finding a small fire in the work area is to…',
        options: ['Look for the nearest water', 'Raise the alarm and warn those nearby', 'Carry on working', 'Open every window'],
        issueTitle: 'Issue certificates', eligible: '26 of 30 qualify',
        cols: ['Participant', 'Present', 'Posttest'], issue: 'Issue & send 26 certificates',
        genuine: 'Genuine certificate', no: 'Number', given: 'Awarded to', program: 'Programme', issuer: 'Issuer', issued: 'Issued',
        programName: 'Basic Fire Fighting', issuerName: 'Safety Academy', date: '14 Nov 2026',
      },
    },

    plans: {
      eyebrow: 'Plans',
      title: 'Sized to your institution',
      lead: 'Core features are in every plan. Capacity and advanced capabilities set them apart.',
      popular: 'Most chosen',
      popularShort: 'Popular',
      compare: 'Compare plans in full',
      cta: 'Choose this plan',
      participants: 'participants', programs: 'programmes',
      unlimited: 'Unlimited participants & programmes',
      core: 'Courses, assessments, QR attendance, certificates',
      library: 'Doc Library',
      branding: 'Subdomain, logo & institution colours',
      allOf: 'Everything in',
      note: 'Pricing depends on your needs and participant numbers. Our team registers institutions directly.',
      rows: {
        ai_assistant: 'AI Assistant & Knowledge Base',
        custom_game_build: 'Custom 3D simulations',
        login_advanced: 'Advanced sign-in page',
        live_stream: 'Live streaming without Zoom',
        live_translate: 'Live Translate',
        compliance_report: 'Compliance reports',
        white_label: 'Full white-label',
      },
    },

    faq: {
      title: 'What people usually ask first',
      items: [
        { q: 'How do I register my institution?', a: 'Our team registers institutions directly. Send a message through the form or WhatsApp; we set up your subdomain, branding and plan so everything is ready on day one.' },
        { q: 'Does my institution get its own address and look?', a: 'Yes. Each institution gets its own subdomain on gladhy.co.id with its name, logo and colour. Higher plans add sign-in page settings, up to full white-label.' },
        { q: 'How is a certificate authenticated?', a: 'Every certificate has a unique number and a public verification page. Anyone can check it without an account and without contacting your institution.' },
        { q: 'Is my institution’s data separate from others?', a: 'Yes. Users can only reach their own institution’s data, and that separation is tested automatically every time the platform is updated.' },
        { q: 'Do participants need to install an app?', a: 'No. Gladhy runs in the browser on phones and computers. Participants learn, sit assessments and scan the attendance QR straight from their phone.' },
        { q: 'Which languages are supported?', a: 'The interface is available in Indonesian and English. For sessions across languages, Live Translate shows live subtitles on the Enterprise plan.' },
        { q: 'How much does it cost?', a: 'Pricing follows your participant numbers and the capabilities you need. Tell us about your institution and we will send a quote.' },
      ],
    },

    contact: {
      title: 'Register your institution.',
      lead: 'Send a request; our team sets up your subdomain, branding and plan so everything is ready on day one.',
      steps: ['You send a request', 'We reply with a quote', 'We set up your institution'],
      formTitle: 'Request registration',
      planText: 'I am interested in {plan}.',
      phone: 'WhatsApp',
      optional: 'optional',
      industry: 'Industry',
      range: 'Participants per year',
      choose: 'Choose…',
      industries: ['Health & safety', 'Mining & industry', 'Training centre', 'Other'],
      ranges: ['Under 50', '50–250', '250–1,000', 'Over 1,000'],
      consent: 'I agree to the Gladhy team using this information to contact me about this request, as set out in the',
      consentLink: 'Privacy Policy',
      wa: 'Or chat on WhatsApp',
      waText: 'Hello, I would like to know more about Gladhy.',
      name: 'Your name',
      institution: 'Institution',
      email: 'Email',
      message: 'Briefly, what do you need?',
      send: 'Send request',
      sending: 'Sending…',
      okTitle: 'Request sent.',
      okBody: 'Thank you. We will reply to your email.',
      errGeneric: 'The message could not be sent. Please try again or reach us on WhatsApp.',
      noscript: 'This form needs JavaScript. Without it, reach us on WhatsApp.',
    },

    signIn: {
      title: 'Sign in to Gladhy',
      lead: 'Each institution has its own address. Enter your institution’s short name:',
      label: 'Institution short name',
      placeholder: 'institution',
      go: 'Continue',
      hintPrefix: 'You will be taken to',
      fallback: 'Don’t know your institution’s address? Sign in here',
      close: 'Close',
    },

    footer: {
      tagline: 'A training & certification platform for institutions in any industry.',
      product: 'Product', contact: 'Contact', privacy: 'Privacy policy',
      rights: 'All rights reserved.',
    },

    notFound: {
      title: 'Page not found',
      lead: 'This address does not exist or has moved.',
      home: 'Back to the home page',
    },
  },
}
