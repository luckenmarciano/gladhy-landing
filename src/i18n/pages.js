/**
 * Teks halaman selain beranda: /fitur/, /paket/, /verifikasi/. Dua bahasa.
 *
 * Tiap butir fitur punya `gate`: kunci fitur di src/data/plans.js yang
 * membatasinya, atau `null` bila tersedia di semua paket. Label paketnya
 * ("Mulai Paket 2", "Enterprise") dihitung dari data paket, tidak ditulis di
 * sini, supaya tidak menyimpang saat paket berubah.
 *
 * Klaim di sini mengikuti teks landing sebelumnya dan konfigurasi paket di
 * backend. Jangan menambah kemampuan yang belum ada di produk.
 */
export const PAGES = {
  id: {
    cta: { title: 'Siap mencoba dengan program Anda sendiri?', lead: 'Kirim pengajuan; tim kami menyiapkan subdomain, branding, dan paket Anda.', go: 'Daftarkan lembaga', demo: 'Lihat demo' },
    back: 'Beranda',

    features: {
      path: 'fitur',
      metaTitle: 'Fitur — Gladhy',
      description: 'Semua kemampuan Gladhy: kursus dan modul, pretest dan posttest, absensi QR, sertifikat terverifikasi, portal klien perusahaan, simulasi, sesi Zoom, AI Assistant, dan laporan.',
      eyebrow: 'Fitur',
      title: 'Semua yang dibutuhkan pelatihan bersertifikat',
      lead: 'Fitur inti tersedia di semua paket. Kemampuan lanjutan menyusul sesuai kebutuhan.',
      allPlans: 'Semua paket',
      from: 'Mulai',
      comparePlans: 'Bandingkan paket',
      items: [
        { id: 'kursus', gate: null, t: 'Kursus & modul', d: 'Susun materi berjenjang: modul, pelajaran, video, dokumen, dan simulasi di tiap langkah.', points: ['Modul dan pelajaran berurutan', 'Video, dokumen, dan simulasi', 'Peserta melanjutkan dari titik terakhir'] },
        { id: 'ujian', gate: null, t: 'Pretest, posttest & learning gain', d: 'Ukur kemampuan sebelum dan sesudah. Learning gain terhitung otomatis per peserta.', points: ['Ujian berwaktu, dengan jam buka dan tutup', 'Soal dua bahasa: Indonesia dan Inggris', 'Nilai lulus bisa diatur', 'Learning gain otomatis'] },
        { id: 'absensi', gate: null, t: 'Sesi & absensi QR', d: 'Jadwalkan kelas atau drill, peserta mengonfirmasi hadir, dan kehadiran terekam lewat pemindaian QR.', points: ['Jadwal sesi dan konfirmasi hadir', 'Kode QR per sesi', 'Tercatat dengan waktu, dari ponsel peserta sendiri'] },
        { id: 'klien', gate: null, t: 'Portal klien & jadwal setahun', d: 'Perusahaan klien mendapat dasbor sendiri: melihat jadwal setahun, mendaftarkan karyawan ke kelas yang dibuka, dan memantau hasilnya.', points: ['Kalender training setahun dengan kapasitas kelas', 'Daftarkan peserta satu per satu atau lewat Excel', 'Kehadiran, nilai, dan status sertifikat per karyawan', 'Laporan per kelas dalam PDF dan Excel', 'Status member klien: kuota tahunan dan kelas khusus member'] },
        { id: 'sertifikat', gate: null, t: 'Sertifikat terverifikasi', d: 'Rancang di editor visual, terbitkan massal, kirim lewat email, dan biarkan siapa pun memverifikasinya.', points: ['Editor desain dengan lapisan dan pratinjau', 'Desain dan email bisa berbeda per training', 'Terbit massal, nomor unik per sertifikat', 'Penerima mengunduh tanpa membuat akun', 'Halaman verifikasi publik dengan QR'] },
        { id: 'simulasi', gate: null, t: 'Simulasi interaktif', d: 'Tiap pelajaran dapat ditutup dengan simulasi, supaya peserta mempraktikkan prosedur sebelum turun ke lapangan.', points: ['Skenario per pelajaran', 'Templat siap pakai'] },
        { id: 'simulasi-3d', gate: 'custom_game_build', t: 'Simulasi 3D kustom', d: 'Unggah build simulasi 3D buatan lembaga Anda sendiri dan pasang di pelajaran yang sesuai.', points: ['Unggah build sendiri', 'Dipasang per pelajaran'] },
        { id: 'zoom', gate: null, t: 'Sesi Zoom', d: 'Hubungkan akun Zoom lembaga. Meeting dibuat otomatis saat sesi dijadwalkan, dan kehadiran pesertanya masuk ke catatan sesi.', points: ['Meeting dibuat otomatis', 'Kehadiran tercatat', 'Akun Zoom per lembaga'] },
        { id: 'siaran', gate: 'live_stream', t: 'Siaran langsung', d: 'Trainer menyiarkan kamera dan suaranya ke peserta di dalam Gladhy, tanpa Zoom.', points: ['Hingga 100 penonton per siaran', 'Kehadiran dihitung dari lama menonton'] },
        { id: 'ai', gate: 'ai_assistant', t: 'AI Assistant & Knowledge Base', d: 'Peserta bertanya dan dijawab dari dokumen kursus Anda sendiri, bukan dari internet.', points: ['Menjawab dari dokumen lembaga', 'Knowledge Base per lembaga'] },
        { id: 'asisten-cs', gate: null, t: 'Asisten CS untuk admin', d: 'Asisten obrolan di dasbor admin: menjawab cara memakai Gladhy dan membantu memeriksa data saat ada kendala.', points: ['Menjawab cara memakai aplikasi', 'Memeriksa data program, kelas, dan peserta'] },
        { id: 'pustaka', gate: null, t: 'Doc Library', d: 'SOP, panduan, dan rujukan untuk peserta, selalu versi terbaru.', points: ['Satu tempat untuk dokumen rujukan', 'Selalu versi terbaru'] },
        { id: 'terjemahan', gate: 'live_translate', t: 'Live Translate', d: 'Subtitel langsung saat sesi berjalan, untuk kelas lintas bahasa.', points: ['Subtitel langsung', 'Untuk sesi lintas bahasa'] },
        { id: 'branding', gate: null, t: 'Branding lembaga', d: 'Setiap lembaga mendapat subdomain, logo, dan warnanya sendiri. Peserta masuk ke platform yang terasa milik lembaga Anda.', points: ['Subdomain sendiri', 'Logo dan warna lembaga'] },
        { id: 'halaman-masuk', gate: 'login_advanced', t: 'Halaman masuk lanjutan', d: 'Atur tampilan halaman masuk lembaga Anda lebih jauh dari logo dan warna.', points: ['Pengaturan halaman masuk'] },
        { id: 'white-label', gate: 'white_label', t: 'White-label penuh', d: 'Platform tampil sepenuhnya atas nama lembaga Anda, tanpa penanda Gladhy.', points: ['Tanpa "Powered by Gladhy" di halaman publik'] },
        { id: 'laporan', gate: null, t: 'Laporan', d: 'Progres peserta, kehadiran, dan hasil ujian per program, siap diekspor saat dibutuhkan.', points: ['Progres, kehadiran, dan hasil ujian', 'Laporan pelaksanaan pelatihan untuk klien', 'Ekspor CSV, Excel, dan PDF'] },
        { id: 'email', gate: null, t: 'Email & pengingat peserta', d: 'Kirim email ke peserta dari dalam Gladhy, tanpa menyalin alamat ke aplikasi lain.', points: ['Email massal dengan saringan per program', 'Pengingat sesi untuk peserta'] },
        { id: 'feedback', gate: null, t: 'Feedback peserta', d: 'Peserta menilai materi, trainer, dan platform; admin melihat rekapnya.', points: ['Umpan balik per kategori', 'Rekap yang bisa diekspor'] },
        { id: 'penilaian', gate: null, t: 'Penilaian kinerja', d: 'Susun formulir penilaian, lalu minta trainer atau atasan peserta mengisinya.', points: ['Formulir disusun admin', 'Atasan mengisi lewat tautan, tanpa akun'] },
        { id: 'kepatuhan', gate: 'compliance_report', t: 'Laporan kepatuhan', d: 'Laporan yang disusun untuk kebutuhan audit dan kepatuhan pelatihan, dalam format IMO/Hubla.', points: ['Kepatuhan per program dan kelas', 'Laporan tahunan IMO'] },
      ],
    },

    plans: {
      path: 'paket',
      metaTitle: 'Paket — Gladhy',
      description: 'Bandingkan tiga paket Gladhy: kapasitas peserta dan program, fitur inti, dan kemampuan lanjutan. Harga disesuaikan lewat penawaran.',
      eyebrow: 'Paket',
      title: 'Bandingkan paket',
      lead: 'Semua paket memuat fitur inti. Yang membedakan adalah kapasitas dan kemampuan lanjutan.',
      caption: 'Perbandingan isi tiap paket',
      feature: 'Isi paket',
      participants: 'Peserta', programs: 'Program', unlimited: 'Tanpa batas',
      core: 'Kursus, ujian, sesi, absensi QR, sertifikat',
      library: 'Doc Library',
      branding: 'Subdomain, logo & warna lembaga',
      yes: 'Termasuk', no: 'Tidak termasuk',
      choose: 'Pilih',
      priceTitle: 'Harga lewat penawaran',
      priceBody: 'Harga disesuaikan dengan jumlah peserta dan kemampuan yang Anda butuhkan. Ceritakan kebutuhan lembaga Anda dan kami kirimkan penawarannya.',
      faqTitle: 'Tentang harga dan pendaftaran',
      allFeatures: 'Lihat rincian tiap fitur',
    },

    verify: {
      path: 'verifikasi',
      metaTitle: 'Verifikasi sertifikat — Gladhy',
      description: 'Periksa keaslian sertifikat yang diterbitkan lewat Gladhy dengan memasukkan nomornya. Tanpa akun.',
      info: [
        { t: 'Di mana nomornya?', d: 'Nomor sertifikat tercetak di sertifikat, dan ikut di tautan yang dibagikan pemiliknya.' },
        { t: 'Tanpa akun', d: 'Siapa pun dapat memeriksa: perekrut, auditor, atau pemilik sertifikat sendiri. Tidak perlu mendaftar atau menghubungi lembaga penerbit.' },
        { t: 'Untuk lembaga pelatihan', d: 'Ingin sertifikat lembaga Anda bisa diperiksa seperti ini?', link: 'Lihat cara kerjanya' },
      ],
    },
  },

  en: {
    cta: { title: 'Ready to try it with your own programme?', lead: 'Send a request; our team sets up your subdomain, branding and plan.', go: 'Register your institution', demo: 'See the demo' },
    back: 'Home',

    features: {
      path: 'fitur',
      metaTitle: 'Features — Gladhy',
      description: 'Everything Gladhy does: courses and modules, pretests and posttests, QR attendance, verified certificates, a client company portal, simulations, Zoom sessions, AI Assistant and reports.',
      eyebrow: 'Features',
      title: 'Everything certified training needs',
      lead: 'Core features are in every plan. Advanced capabilities are added as you need them.',
      allPlans: 'All plans',
      from: 'From',
      comparePlans: 'Compare plans',
      items: [
        { id: 'kursus', gate: null, t: 'Courses & modules', d: 'Build tiered material: modules, lessons, video, documents and a simulation at every step.', points: ['Ordered modules and lessons', 'Video, documents and simulations', 'Participants resume where they left off'] },
        { id: 'ujian', gate: null, t: 'Pretest, posttest & learning gain', d: 'Measure ability before and after. Learning gain is calculated automatically per participant.', points: ['Timed assessments with opening and closing times', 'Questions in two languages: Indonesian and English', 'Configurable pass mark', 'Automatic learning gain'] },
        { id: 'absensi', gate: null, t: 'Sessions & QR attendance', d: 'Schedule classes or drills, participants confirm attendance, and presence is recorded by scanning a QR code.', points: ['Session schedule and RSVP', 'A QR code per session', 'Time-stamped, from the participant’s own phone'] },
        { id: 'klien', gate: null, t: 'Client portal & year schedule', d: 'Client companies get their own dashboard: they see the year’s schedule, enrol employees in the classes opened to them, and track the results.', points: ['Year training calendar with class capacity', 'Enrol participants one by one or from Excel', 'Attendance, scores and certificate status per employee', 'Per-class reports in PDF and Excel', 'Client membership: yearly quotas and members-only classes'] },
        { id: 'sertifikat', gate: null, t: 'Verified certificates', d: 'Design them in a visual editor, issue in bulk, send by email, and let anyone verify them.', points: ['Design editor with layers and preview', 'Design and email can differ per training', 'Bulk issuing, a unique number per certificate', 'Recipients download without creating an account', 'Public verification page with a QR code'] },
        { id: 'simulasi', gate: null, t: 'Interactive simulations', d: 'Any lesson can end with a simulation, so participants practise a procedure before going on site.', points: ['A scenario per lesson', 'Ready-made templates'] },
        { id: 'simulasi-3d', gate: 'custom_game_build', t: 'Custom 3D simulations', d: 'Upload your institution’s own 3D simulation build and attach it to the right lesson.', points: ['Upload your own build', 'Attached per lesson'] },
        { id: 'zoom', gate: null, t: 'Zoom sessions', d: 'Connect your institution’s Zoom account. Meetings are created automatically when a session is scheduled, and attendance lands in the session record.', points: ['Meetings created automatically', 'Attendance recorded', 'A Zoom account per institution'] },
        { id: 'siaran', gate: 'live_stream', t: 'Live streaming', d: 'The trainer broadcasts camera and audio to participants inside Gladhy, without Zoom.', points: ['Up to 100 viewers per stream', 'Attendance counted from watch time'] },
        { id: 'ai', gate: 'ai_assistant', t: 'AI Assistant & Knowledge Base', d: 'Participants ask and are answered from your own course documents, not the internet.', points: ['Answers from your institution’s documents', 'A Knowledge Base per institution'] },
        { id: 'asisten-cs', gate: null, t: 'CS Assistant for admins', d: 'A chat assistant in the admin dashboard: it answers how to use Gladhy and helps check the data when something goes wrong.', points: ['Answers how-to questions', 'Checks programme, class and participant data'] },
        { id: 'pustaka', gate: null, t: 'Doc Library', d: 'SOPs, guides and references for participants, always the latest version.', points: ['One place for reference documents', 'Always the latest version'] },
        { id: 'terjemahan', gate: 'live_translate', t: 'Live Translate', d: 'Live subtitles while a session runs, for classes across languages.', points: ['Live subtitles', 'For cross-language sessions'] },
        { id: 'branding', gate: null, t: 'Institution branding', d: 'Each institution gets its own subdomain, logo and colour. Participants sign in to a platform that feels like yours.', points: ['Your own subdomain', 'Your logo and colours'] },
        { id: 'halaman-masuk', gate: 'login_advanced', t: 'Advanced sign-in page', d: 'Customise your institution’s sign-in page beyond logo and colour.', points: ['Sign-in page settings'] },
        { id: 'white-label', gate: 'white_label', t: 'Full white-label', d: 'The platform appears entirely under your institution’s name, with no Gladhy marker.', points: ['No “Powered by Gladhy” on public pages'] },
        { id: 'laporan', gate: null, t: 'Reports', d: 'Participant progress, attendance and assessment results per programme, ready to export when needed.', points: ['Progress, attendance and assessment results', 'Training delivery reports for clients', 'Export to CSV, Excel and PDF'] },
        { id: 'email', gate: null, t: 'Participant email & reminders', d: 'Email participants from inside Gladhy, without copying addresses into another app.', points: ['Bulk email filtered by programme', 'Session reminders for participants'] },
        { id: 'feedback', gate: null, t: 'Participant feedback', d: 'Participants rate the material, the trainer and the platform; admins see the summary.', points: ['Feedback by category', 'A summary you can export'] },
        { id: 'penilaian', gate: null, t: 'Performance appraisal', d: 'Build an appraisal form, then ask the trainer or the participant’s supervisor to fill it in.', points: ['Forms built by the admin', 'Supervisors fill it in from a link, no account needed'] },
        { id: 'kepatuhan', gate: 'compliance_report', t: 'Compliance reports', d: 'Reports put together for audits and training compliance, in IMO/Hubla format.', points: ['Compliance per programme and class', 'Annual IMO report'] },
      ],
    },

    plans: {
      path: 'paket',
      metaTitle: 'Plans — Gladhy',
      description: 'Compare Gladhy’s three plans: participant and programme capacity, core features and advanced capabilities. Pricing is by quote.',
      eyebrow: 'Plans',
      title: 'Compare plans',
      lead: 'Every plan includes the core features. Capacity and advanced capabilities set them apart.',
      caption: 'What each plan includes',
      feature: 'Included',
      participants: 'Participants', programs: 'Programmes', unlimited: 'Unlimited',
      core: 'Courses, assessments, sessions, QR attendance, certificates',
      library: 'Doc Library',
      branding: 'Subdomain, logo & institution colours',
      yes: 'Included', no: 'Not included',
      choose: 'Choose',
      priceTitle: 'Pricing by quote',
      priceBody: 'Pricing follows your participant numbers and the capabilities you need. Tell us about your institution and we will send a quote.',
      faqTitle: 'About pricing and registration',
      allFeatures: 'See each feature in detail',
    },

    verify: {
      path: 'verifikasi',
      metaTitle: 'Verify a certificate — Gladhy',
      description: 'Check that a certificate issued through Gladhy is genuine by entering its number. No account needed.',
      info: [
        { t: 'Where is the number?', d: 'The certificate number is printed on the certificate and included in the link its holder shares.' },
        { t: 'No account needed', d: 'Anyone can check: a recruiter, an auditor, or the holder. There is no need to register or contact the issuing institution.' },
        { t: 'For training institutions', d: 'Want your institution’s certificates to be checkable like this?', link: 'See how it works' },
      ],
    },
  },
}
