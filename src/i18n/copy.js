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
      skip: 'Langsung ke isi',
      features: 'Produk', workflow: 'Cara kerja', solutions: 'Solusi', plans: 'Paket', verify: 'Verifikasi', faq: 'FAQ',
      signIn: 'Masuk', cta: 'Jadwalkan demo', ctaShort: 'Demo',
      langSwitch: 'Switch to English', langOther: 'EN', langThis: 'ID',
    },

    hero: {
      pill: 'Setiap sertifikat bisa diverifikasi publik',
      titleA: 'Bukti pelatihan yang',
      titleB: 'siap diaudit.',
      lead:
        'Absen QR yang tidak bisa dititipkan, learning gain yang terhitung sendiri, sertifikat yang bisa diperiksa siapa saja. Satu catatan utuh untuk lembaga Anda.',
      ctaPrimary: 'Jadwalkan demo',
      ctaSecondary: 'Coba verifikasi sertifikat',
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
      ai: {
        t: 'AI Assistant dari dokumen Anda',
        d: 'Peserta bertanya, dijawab dari SOP dan materi lembaga sendiri, bukan dari internet.',
        q: 'Kapan APAR harus diperiksa ulang?',
        aPre: 'Menurut', aRef: 'SOP-07', aPost: 'di pustaka Anda: setiap 6 bulan.',
      },
      brand: {
        t: 'Wajah lembaga Anda sendiri',
        d: 'Subdomain, logo, dan warna sendiri. Peserta masuk ke platform yang terasa milik Anda.',
      },
      more: {
        t: 'Dan semua yang dibutuhkan kelasnya',
        d: 'Dari menyusun materi sampai laporan untuk auditor.',
        chips: ['Kursus & modul', 'Simulasi interaktif', 'Sesi Zoom otomatis', 'Doc Library', 'Live Translate', 'Laporan & ekspor'],
      },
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

    solutions: {
      eyebrow: 'Solusi',
      title: 'Untuk pelatihan yang harus bisa dibuktikan',
      items: [
        { k: 'K3 & keselamatan', t: 'Drill dan prosedur yang tercatat rapi', d: 'Simulasi sebelum turun ke lapangan, kehadiran drill per sesi.' },
        { k: 'Pertambangan & industri', t: 'Kepatuhan pelatihan siap saat audit', d: 'Laporan per program dan per angkatan, diekspor dalam menit.' },
        { k: 'LPK & training center', t: 'Platform atas nama lembaga Anda', d: 'Subdomain dan logo sendiri sejak hari pertama.' },
      ],
    },

    plans: {
      eyebrow: 'Paket',
      title: 'Sesuai ukuran lembaga Anda',
      lead: 'Fitur inti ada di semua paket. Yang membedakan kapasitas dan kemampuan lanjutan.',
      popular: 'Paling banyak dipilih',
      cta: 'Minta penawaran',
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
      title: 'Lihat Gladhy dengan program Anda sendiri.',
      lead: 'Pendaftaran lembaga kami lakukan langsung, supaya subdomain, branding, dan paket Anda siap sejak hari pertama.',
      formTitle: 'Jadwalkan demo',
      wa: 'Atau chat di WhatsApp',
      waText: 'Halo, saya ingin tahu lebih lanjut tentang Gladhy.',
      name: 'Nama Anda',
      institution: 'Nama lembaga',
      email: 'Email',
      message: 'Ceritakan singkat kebutuhan Anda',
      send: 'Kirim pesan',
      sending: 'Mengirim…',
      okTitle: 'Pesan terkirim.',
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
      product: 'Produk', contact: 'Hubungi',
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
      skip: 'Skip to content',
      features: 'Product', workflow: 'How it works', solutions: 'Solutions', plans: 'Plans', verify: 'Verify', faq: 'FAQ',
      signIn: 'Sign in', cta: 'Book a demo', ctaShort: 'Demo',
      langSwitch: 'Ganti ke Bahasa Indonesia', langOther: 'ID', langThis: 'EN',
    },

    hero: {
      pill: 'Every certificate can be verified publicly',
      titleA: 'Training records that are',
      titleB: 'audit-ready.',
      lead:
        'QR attendance that can’t be signed for a friend, learning gain that calculates itself, certificates anyone can check. One complete record for your institution.',
      ctaPrimary: 'Book a demo',
      ctaSecondary: 'Try verifying a certificate',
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
      ai: {
        t: 'An AI Assistant grounded in your documents',
        d: 'Participants ask; answers come from your own SOPs and course material, not the internet.',
        q: 'When must an extinguisher be re-inspected?',
        aPre: 'According to', aRef: 'SOP-07', aPost: 'in your library: every 6 months.',
      },
      brand: {
        t: 'Your institution’s own face',
        d: 'Your own subdomain, logo and colours. Participants sign in to a platform that feels like yours.',
      },
      more: {
        t: 'And everything the class needs',
        d: 'From building course material to reports for the auditor.',
        chips: ['Courses & modules', 'Interactive simulations', 'Automatic Zoom sessions', 'Doc Library', 'Live Translate', 'Reports & export'],
      },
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

    solutions: {
      eyebrow: 'Solutions',
      title: 'For training that has to be provable',
      items: [
        { k: 'Health & safety', t: 'Drills and procedures, properly recorded', d: 'Simulations before going on site, drill attendance per session.' },
        { k: 'Mining & industry', t: 'Training compliance ready at audit time', d: 'Reports per programme and per cohort, exported in minutes.' },
        { k: 'Training centres', t: 'A platform in your institution’s name', d: 'Your own subdomain and logo from day one.' },
      ],
    },

    plans: {
      eyebrow: 'Plans',
      title: 'Sized to your institution',
      lead: 'Core features are in every plan. Capacity and advanced capabilities set them apart.',
      popular: 'Most chosen',
      cta: 'Request a quote',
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
      title: 'See Gladhy with your own programme.',
      lead: 'We register institutions ourselves, so your subdomain, branding and plan are ready on day one.',
      formTitle: 'Book a demo',
      wa: 'Or chat on WhatsApp',
      waText: 'Hello, I would like to know more about Gladhy.',
      name: 'Your name',
      institution: 'Institution',
      email: 'Email',
      message: 'Briefly, what do you need?',
      send: 'Send message',
      sending: 'Sending…',
      okTitle: 'Message sent.',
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
      product: 'Product', contact: 'Contact',
      rights: 'All rights reserved.',
    },

    notFound: {
      title: 'Page not found',
      lead: 'This address does not exist or has moved.',
      home: 'Back to the home page',
    },
  },
}
