/**
 * Nilai yang berbeda antara uji lokal dan situs sungguhan.
 *
 * Dibaca saat build dari variabel lingkungan (Dockerfile meneruskannya sebagai
 * build arg), lalu ditanam ke HTML. Nama VITE_* dipertahankan supaya
 * docker-compose.prod.yml di repo backend tidak perlu diubah. Nilai bawaannya
 * menunjuk produksi, jadi `npm run dev` berjalan tanpa berkas .env.
 *
 * Berkas ini hanya boleh diimpor dari frontmatter .astro atau endpoint, bukan
 * dari skrip peramban: `process.env` tidak ada di sana.
 */
const env = process.env

// Tempat subdomain lembaga berada: {slug}.{PLATFORM_DOMAIN}
export const PLATFORM_DOMAIN = env.VITE_PLATFORM_DOMAIN || 'gladhy.co.id'

// Aplikasinya. `app` adalah label subdomain yang dicadangkan di backend
// (src/middleware/tenant.js), jadi tidak mungkin bertabrakan dengan lembaga.
export const APP_URL = env.VITE_APP_URL || `https://app.${PLATFORM_DOMAIN}`

// Format internasional, angka saja: wa.me menolak '+' dan spasi.
// Nomor asli dijadikan bawaan, bukan string kosong: ini informasi publik, dan
// variabel yang terlupa tidak boleh diam-diam menghapus tombol kontak.
export const WHATSAPP_NUMBER = env.VITE_WHATSAPP_NUMBER || '6281113031509'

// Nomor yang sama, ditulis untuk dibaca orang: +62 811-1303-1509.
export const PHONE_DISPLAY = WHATSAPP_NUMBER.replace(/^(\d{2})(\d{3})(\d{4})(\d+)$/, '+$1 $2-$3-$4')

// Alamat resmi untuk pertanyaan umum dan permintaan terkait data pribadi.
export const CONTACT_EMAIL = env.VITE_CONTACT_EMAIL || 'info@gladhy.co.id'

// Kosong di produksi: panggilan relatif, satu origin dengan halaman.
export const API_BASE = env.VITE_API_URL || ''

export function whatsappLink(text) {
  if (!WHATSAPP_NUMBER) return null
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
}

// Alamat tiap bahasa untuk satu halaman. `path` tanpa garis miring depan,
// kosong untuk beranda.
export function localePath(lang, path = '') {
  const tail = path ? `${path}/` : ''
  return lang === 'en' ? `/en/${tail}` : `/${tail}`
}
