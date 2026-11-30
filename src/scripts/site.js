/**
 * Satu-satunya JavaScript di situs ini. Tiga tugas, semuanya peningkatan:
 * tanpa skrip ini halaman tetap terbaca, "Masuk" tetap menuju aplikasi, dan
 * verifikasi sertifikat tetap terkirim.
 *
 *   1. Dialog Masuk   — menyusun {slug}.{domain} lalu mengantar ke sana.
 *   2. Formulir kontak — mengirim JSON ke /api/v1/leads tanpa pindah halaman.
 *   3. Kartu fitur     — miring tipis mengikuti kursor + sorotan cahaya.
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

// ── 2. Formulir kontak ─────────────────────────────────────────────────────
const lead = document.getElementById('lead-form')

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
        body: JSON.stringify(Object.fromEntries(new FormData(lead))),
      })
      if (!res.ok) {
        // API menjelaskan pembatasan dan gangguan dengan kalimat yang bisa
        // ditindaklanjuti ("pakai WhatsApp"), jadi pesannya didahulukan.
        const data = await res.json().catch(() => ({}))
        fail(data.error)
        return
      }
      const done = document.getElementById('lead-done')
      lead.querySelectorAll('.field, .form-status, button[type="submit"]').forEach((el) => { el.hidden = true })
      done.hidden = false
      done.focus()
    } catch {
      fail()
    }
  })
}

// ── 3. Kartu miring ────────────────────────────────────────────────────────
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
