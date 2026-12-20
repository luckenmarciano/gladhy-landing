/**
 * Satu-satunya JavaScript di situs ini. Beberapa tugas, semuanya peningkatan:
 * tanpa skrip ini halaman tetap terbaca, "Masuk" tetap menuju aplikasi, dan
 * verifikasi sertifikat tetap terkirim.
 *
 *   1. Dialog Masuk   — menyusun {slug}.{domain} lalu mengantar ke sana.
 *   1b. Menu sempit   — menutup panel setelah tautannya dipilih.
 *   2. Formulir kontak — mengirim JSON ke /api/v1/leads tanpa pindah halaman.
 *   3. Tur demo        — berpindah peran dan layar (pola tab bertingkat).
 *   4. Kartu fitur     — miring tipis mengikuti kursor + sorotan cahaya.
 *   5. Isi masuk layar — muncul sekali dengan gerak berbasis waktu.
 */

// ── 1. Dialog Masuk ────────────────────────────────────────────────────────
const dialog = document.getElementById('signin')

if (dialog && typeof dialog.showModal === 'function') {
  const form = dialog.querySelector('#signin-form')
  const input = dialog.querySelector('#signin-slug')
  const hint = dialog.querySelector('#signin-hint')
  const domain = dialog.dataset.domain

  // Label subdomain hanya huruf kecil, angka, dan tanda hubung. Dibersihkan
  // saat diketik supaya "PT Akademi" yang ditempel tidak menghasilkan alamat
  // yang gagal dengan galat sertifikat yang tidak bisa dipahami pengunjung.
  const clean = () => input.value.toLowerCase().replace(/[^a-z0-9-]/g, '')

  document.querySelectorAll('[data-signin]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault()
      dialog.showModal()
    })
  })

  input.addEventListener('input', () => {
    const slug = clean()
    if (input.value !== slug) input.value = slug
    hint.hidden = !slug
    hint.querySelector('strong').textContent = slug ? `${slug}.${domain}` : ''
  })

  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const slug = clean()
    if (slug) window.location.href = `https://${slug}.${domain}`
  })

  // `closedby="any"` menutup dialog saat latarnya diklik, tetapi belum ada di
  // semua peramban. Klik yang mendarat tepat di elemen <dialog> (bukan isinya)
  // berarti klik di latar.
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close()
    })
  }
}

// ── 1b. Menu layar sempit ──────────────────────────────────────────────────
// Membuka, menutup, Esc, dan klik di luar diurus peramban (popover). Yang
// tidak diurusnya: tautan jangkar tidak berpindah halaman, jadi panel akan
// tetap terbuka menutupi bagian yang baru dituju. Begitu juga bila jendela
// dilebarkan saat panel terbuka: daftarnya harus kembali ke dalam bilah.
const menu = document.getElementById('nav-menu')

if (menu && typeof menu.hidePopover === 'function') {
  const tutup = () => { if (menu.matches(':popover-open')) menu.hidePopover() }
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) tutup() })
  window.matchMedia('(min-width: 961px)').addEventListener('change', tutup)
}

// ── 2. Formulir kontak ─────────────────────────────────────────────────────
const lead = document.getElementById('lead-form')

// Dari kanal mana pengunjung datang. Parameter UTM hanya ada di alamat
// kedatangan pertama, dan hilang begitu pengunjung berganti bahasa, jadi
// disimpan untuk sesi tab ini. Penyimpanan bisa diblokir (mode privat): kalau
// begitu, yang terpakai hanya parameter di alamat saat ini.
const UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content']

function asalKunjungan() {
  const dariAlamat = {}
  const query = new URLSearchParams(window.location.search)
  UTM.forEach((key) => {
    const value = query.get(key)
    if (value) dariAlamat[key] = value.slice(0, 120)
  })
  try {
    if (Object.keys(dariAlamat).length) sessionStorage.setItem('gladhy.utm', JSON.stringify(dariAlamat))
    return JSON.parse(sessionStorage.getItem('gladhy.utm') || '{}')
  } catch {
    return dariAlamat
  }
}

const utm = asalKunjungan()

if (lead) {
  const status = lead.querySelector('.form-status')
  const button = lead.querySelector('button[type="submit"]')
  const label = button.textContent
  const { endpoint, sending, error: generic } = lead.dataset
  let busy = false

  lead.addEventListener('submit', async (e) => {
    e.preventDefault()
    if (busy) return
    busy = true
    button.disabled = true
    button.textContent = sending
    status.textContent = ''
    status.removeAttribute('data-kind')

    const fail = (message) => {
      status.textContent = message || generic
      status.dataset.kind = 'error'
      busy = false
      button.disabled = false
      button.textContent = label
    }

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...Object.fromEntries(new FormData(lead)),
          ...utm,
          source_page: window.location.pathname,
        }),
      })
      if (!res.ok) {
        // API menjelaskan pembatasan dan gangguan dengan kalimat yang bisa
        // ditindaklanjuti ("pakai WhatsApp"), jadi pesannya didahulukan.
        const data = await res.json().catch(() => ({}))
        fail(data.error)
        return
      }
      const done = document.getElementById('lead-done')
      lead.querySelectorAll('.field, .eyebrow, .form-status, button[type="submit"]').forEach((el) => { el.hidden = true })
      done.hidden = false
      done.focus()
    } catch {
      fail()
    }
  })
}

// Tombol "Pilih paket ini" mengisi pesan dengan nama paketnya, supaya pilihan
// itu sampai ke tim tanpa pengunjung mengetik ulang. Pesan yang sudah ditulis
// pengunjung tidak ditimpa.
if (lead) {
  const message = lead.querySelector('textarea[name="message"]')
  // Datang dari tombol "Pilih" di /paket/: nama paketnya ikut di alamat.
  const dariAlamat = new URLSearchParams(window.location.search).get('paket')
  if (dariAlamat && !message.value.trim()) {
    message.value = lead.dataset.planText.replace('{plan}', dariAlamat.slice(0, 60))
  }
  document.querySelectorAll('[data-plan]').forEach((link) => {
    link.addEventListener('click', () => {
      if (!message.value.trim()) message.value = lead.dataset.planText.replace('{plan}', link.dataset.plan)
    })
  })
}

// ── 3. Tur demo ────────────────────────────────────────────────────────────
// Pola tab: satu tab terpilih, panelnya terlihat, sisanya `hidden`.
// Panah berpindah tab (fokus berkeliling), Home/End ke ujung.
//
// Turnya bertingkat: tab luar memilih peran, dan peran yang punya lebih dari
// satu layar membawa deret tab sendiri di dalam panelnya. Tiap wadah
// `[data-tabs]` hanya mengurus tab miliknya, bukan tab wadah di dalamnya.
document.querySelectorAll('[data-tabs]').forEach((root) => {
  const tabs = [...root.querySelectorAll('[role="tab"]')].filter((tab) => tab.closest('[data-tabs]') === root)
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')))

  const select = (index, focus) => {
    tabs.forEach((tab, i) => {
      const on = i === index
      tab.setAttribute('aria-selected', String(on))
      tab.tabIndex = on ? 0 : -1
      panels[i].hidden = !on
    })
    if (focus) tabs[index].focus()
    // Di layar sempit deret tab digeser menyamping: bawa yang terpilih ke tampak.
    tabs[index].scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(i))
    tab.addEventListener('keydown', (e) => {
      const last = tabs.length - 1
      const to = {
        ArrowDown: i === last ? 0 : i + 1, ArrowRight: i === last ? 0 : i + 1,
        ArrowUp: i === 0 ? last : i - 1, ArrowLeft: i === 0 ? last : i - 1,
        Home: 0, End: last,
      }[e.key]
      if (to === undefined) return
      e.preventDefault()
      select(to, true)
    })
  })
})

// Tombol "berikutnya" menyebut tab tujuannya di `data-goto` (satu atau lebih
// id, dipisah spasi). Pindah peran berarti dua tab: peran berikutnya, lalu
// layar pertamanya, supaya tur selalu mulai dari awal peran itu. Fokus pindah
// ke tab pertama yang disebut, agar pengguna keyboard tahu sedang di mana.
document.querySelectorAll('[data-goto]').forEach((button) => {
  button.addEventListener('click', () => {
    const tujuan = button.dataset.goto.split(' ').map((id) => document.getElementById(id)).filter(Boolean)
    tujuan.forEach((tab) => tab.click())
    tujuan[0]?.focus()
  })
})

// ── 5. Isi masuk layar ─────────────────────────────────────────────────────
// Elemen .reveal yang masih di bawah layar disembunyikan, lalu dimunculkan
// sekali saat masuk. Geraknya berbasis waktu (CSS), bukan mengikuti posisi
// gulir, jadi selalu selesai dengan halus.
//
// Hanya elemen yang BELUM terlihat yang disembunyikan. Yang sudah tampil saat
// skrip ini jalan dibiarkan: menyembunyikannya lagi berarti kedipan. Dan
// tanpa skrip ini (atau bila gerak diminta dikurangi) tidak ada yang
// disembunyikan sama sekali.
if ('IntersectionObserver' in window && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        const el = entry.target
        io.unobserve(el)
        el.dataset.reveal = 'in'
        // Lepas penandanya setelah selesai, supaya animasi yang "menahan"
        // keadaan akhir tidak menimpa transform kartu saat dimiringkan.
        el.addEventListener('animationend', () => { delete el.dataset.reveal }, { once: true })
      })
    },
    // Dimulai saat elemen sudah sedikit masuk, bukan tepat di tepi bawah.
    { rootMargin: '0px 0px -10% 0px', threshold: 0.08 },
  )

  const batas = window.innerHeight * 0.92
  document.querySelectorAll('.reveal').forEach((el) => {
    if (el.getBoundingClientRect().top < batas) return
    // Kartu yang bersebelahan muncul berurutan, bukan serentak.
    const urutan = [...el.parentElement.children].filter((c) => c.classList.contains('reveal')).indexOf(el)
    el.style.setProperty('--d', `${(urutan % 3) * 80}ms`)
    el.dataset.reveal = 'wait'
    io.observe(el)
  })
}

// ── 4. Kartu miring ────────────────────────────────────────────────────────
// Hanya untuk perangkat berkursor: di layar sentuh tidak ada posisi kursor
// untuk diikuti. Kemiringan dimatikan bila pengunjung meminta gerak dikurangi;
// sorotan cahayanya tetap, karena itu bukan gerak spasial.
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)')

  document.querySelectorAll('.card').forEach((card) => {
    let frame = 0
    card.addEventListener('pointermove', (e) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const r = card.getBoundingClientRect()
        const x = (e.clientX - r.left) / r.width
        const y = (e.clientY - r.top) / r.height
        card.style.setProperty('--mx', `${x * 100}%`)
        card.style.setProperty('--my', `${y * 100}%`)
        if (!calm.matches && card.hasAttribute('data-tilt')) {
          card.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 5}deg) rotateY(${(x - 0.5) * 5}deg)`
        }
      })
    })
    card.addEventListener('pointerleave', () => {
      cancelAnimationFrame(frame)
      card.style.transform = ''
    })
  })
}
