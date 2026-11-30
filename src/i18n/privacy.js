/**
 * Kebijakan privasi situs gladhy.co.id, dua bahasa.
 *
 * Isinya harus COCOK dengan yang benar-benar dilakukan situs ini. Sebelum
 * menambah analitik, cookie, field formulir, atau layanan pihak ketiga, ubah
 * dulu berkas ini; kebijakan yang tertinggal dari perilaku situs lebih buruk
 * daripada tidak punya kebijakan.
 *
 * Yang sengaja belum disebut karena datanya belum ditetapkan pemilik: nama
 * badan hukum pengendali data, lokasi server, dan jangka simpan dalam angka.
 * Ini draf kerja, bukan nasihat hukum; minta ditinjau sebelum dijadikan acuan.
 *
 * `{email}` dan `{phone}` diganti nilai dari src/config.js saat dirender.
 */
export const PRIVACY = {
  id: {
    title: 'Kebijakan Privasi',
    description: 'Data apa yang dikumpulkan situs gladhy.co.id, untuk apa, dan cara meminta agar data Anda diperbaiki atau dihapus.',
    updated: 'Terakhir diperbarui 30 November 2026',
    intro:
      'Halaman ini menjelaskan data apa yang kami terima saat Anda memakai situs gladhy.co.id, untuk apa data itu dipakai, dan apa yang bisa Anda minta dari kami. Kami menulisnya sesingkat mungkin supaya benar-benar dibaca.',
    sections: [
      {
        h: 'Cakupan',
        p: [
          'Kebijakan ini berlaku untuk situs gladhy.co.id, yaitu halaman yang menjelaskan Gladhy dan menerima pengajuan pendaftaran lembaga.',
          'Kebijakan ini tidak mencakup data di dalam aplikasi Gladhy yang dipakai tiap lembaga (misalnya data peserta, kehadiran, nilai, dan sertifikat). Data itu dikelola oleh lembaga penyelenggara masing-masing; pertanyaan tentangnya sebaiknya ditujukan ke lembaga tersebut.',
        ],
      },
      {
        h: 'Data yang kami terima',
        p: ['Saat Anda mengirim formulir pengajuan, kami menerima:'],
        list: [
          'nama Anda, nama lembaga, dan alamat email;',
          'nomor WhatsApp, industri, dan perkiraan jumlah peserta, bila Anda mengisinya;',
          'pesan yang Anda tulis;',
          'halaman tempat formulir dikirim dan, bila Anda datang lewat tautan kampanye, penanda kampanye di tautan itu (parameter UTM);',
          'waktu Anda mencentang persetujuan.',
        ],
        after: [
          'Seperti kebanyakan situs, server kami juga mencatat akses secara otomatis: alamat IP, waktu, dan halaman yang diminta. Catatan ini dipakai untuk menjaga keamanan dan mencari gangguan.',
        ],
      },
      {
        h: 'Yang tidak kami lakukan',
        list: [
          'Situs ini tidak memasang cookie pelacak dan tidak memuat skrip iklan atau analitik pihak ketiga.',
          'Penanda kampanye disimpan di peramban Anda hanya selama tab terbuka, supaya tidak hilang saat Anda berganti bahasa.',
          'Kami tidak menjual data Anda dan tidak memakainya untuk mengirim promosi yang tidak Anda minta.',
        ],
      },
      {
        h: 'Untuk apa data dipakai',
        p: [
          'Data dari formulir dipakai untuk satu tujuan: menindaklanjuti pengajuan Anda, yaitu membalas, menyiapkan penawaran, dan bila Anda melanjutkan, menyiapkan lembaga Anda di Gladhy. Dasarnya adalah persetujuan yang Anda berikan saat mengirim formulir.',
        ],
      },
      {
        h: 'Siapa yang menerimanya',
        p: [
          'Isi formulir dikirim sebagai email ke tim Gladhy dan tercatat di sistem kami. Pengirimannya melewati penyedia layanan email yang kami pakai. Selain itu, data tidak kami bagikan ke pihak lain, kecuali diwajibkan oleh hukum.',
          'Tombol WhatsApp membuka layanan WhatsApp. Percakapan di sana tunduk pada kebijakan WhatsApp sendiri.',
        ],
      },
      {
        h: 'Berapa lama disimpan',
        p: [
          'Kami menyimpan data pengajuan selama masih diperlukan untuk menindaklanjutinya. Anda bisa meminta data Anda dihapus kapan saja lewat kontak di bawah.',
        ],
      },
      {
        h: 'Hak Anda',
        p: ['Anda dapat meminta kami untuk:'],
        list: [
          'memberi tahu data apa tentang Anda yang kami simpan;',
          'memperbaiki data yang keliru;',
          'menghapus data Anda;',
          'berhenti memakai data Anda, dengan menarik persetujuan.',
        ],
        after: ['Kirim permintaan ke kontak di bawah. Kami akan menjawabnya secepat yang kami bisa.'],
      },
      {
        h: 'Kontak',
        p: ['Untuk pertanyaan atau permintaan tentang data Anda:'],
        contact: true,
      },
      {
        h: 'Perubahan',
        p: [
          'Bila cara kami menangani data berubah, halaman ini diperbarui lebih dulu dan tanggal di atas ikut berubah.',
        ],
      },
    ],
    emailLabel: 'Email',
    phoneLabel: 'Telepon / WhatsApp',
  },

  en: {
    title: 'Privacy Policy',
    description: 'What the gladhy.co.id website collects, what it is used for, and how to ask for your data to be corrected or deleted.',
    updated: 'Last updated 30 November 2026',
    intro:
      'This page explains what information we receive when you use the gladhy.co.id website, what it is used for, and what you can ask of us. We have kept it short so that it actually gets read.',
    sections: [
      {
        h: 'Scope',
        p: [
          'This policy covers the gladhy.co.id website: the pages that describe Gladhy and accept registration requests from institutions.',
          'It does not cover data inside the Gladhy application used by each institution (such as participant records, attendance, scores and certificates). That data is managed by the institution running the training; questions about it are best addressed to that institution.',
        ],
      },
      {
        h: 'What we receive',
        p: ['When you send the request form, we receive:'],
        list: [
          'your name, your institution’s name and your email address;',
          'your WhatsApp number, industry and estimated participant numbers, if you provide them;',
          'the message you write;',
          'the page the form was sent from and, if you arrived through a campaign link, the campaign markers in that link (UTM parameters);',
          'the time you ticked the consent box.',
        ],
        after: [
          'Like most websites, our server also records access automatically: IP address, time and the page requested. These records are used for security and troubleshooting.',
        ],
      },
      {
        h: 'What we do not do',
        list: [
          'This site sets no tracking cookies and loads no third-party advertising or analytics scripts.',
          'Campaign markers are kept in your browser only while the tab is open, so they are not lost when you switch language.',
          'We do not sell your data or use it to send promotions you did not ask for.',
        ],
      },
      {
        h: 'What the data is used for',
        p: [
          'Form data is used for one purpose: following up your request, meaning replying, preparing a quote and, if you go ahead, setting up your institution on Gladhy. The basis is the consent you give when you send the form.',
        ],
      },
      {
        h: 'Who receives it',
        p: [
          'The form is sent as an email to the Gladhy team and recorded in our system. Delivery passes through the email service provider we use. Beyond that we do not share the data with anyone, unless the law requires it.',
          'The WhatsApp button opens the WhatsApp service. Conversations there are subject to WhatsApp’s own policy.',
        ],
      },
      {
        h: 'How long it is kept',
        p: [
          'We keep request data for as long as it is needed to follow up the request. You can ask us to delete your data at any time using the contact details below.',
        ],
      },
      {
        h: 'Your rights',
        p: ['You can ask us to:'],
        list: [
          'tell you what data we hold about you;',
          'correct data that is wrong;',
          'delete your data;',
          'stop using your data, by withdrawing your consent.',
        ],
        after: ['Send the request to the contact details below. We will answer as quickly as we can.'],
      },
      {
        h: 'Contact',
        p: ['For questions or requests about your data:'],
        contact: true,
      },
      {
        h: 'Changes',
        p: [
          'If the way we handle data changes, this page is updated first and the date above changes with it.',
        ],
      },
    ],
    emailLabel: 'Email',
    phoneLabel: 'Phone / WhatsApp',
  },
}
