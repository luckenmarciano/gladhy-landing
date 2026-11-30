import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'

// Keluaran tetap berkas statis: Caddy menyajikannya langsung dari volume
// landing_dist, tidak ada proses Node yang berjalan di server.
export default defineConfig({
  site: 'https://gladhy.co.id',

  // Bahasa lewat URL, bukan sakelar di sisi klien: `/` Indonesia, `/en/`
  // Inggris. Dengan begitu kedua versi bisa diindeks dan dibagikan.
  i18n: {
    defaultLocale: 'id',
    locales: ['id', 'en'],
    routing: { prefixDefaultLocale: false },
  },

  integrations: [
    sitemap({
      i18n: { defaultLocale: 'id', locales: { id: 'id-ID', en: 'en' } },
      filter: (page) => !page.includes('/404'),
    }),
  ],

  server: { port: 5174 }, // 5173 milik dev server aplikasi

  vite: {
    build: {
      // Tidak ada skrip atau aset yang disisipkan inline ke HTML, supaya CSP
      // tanpa 'unsafe-inline' untuk skrip bisa dipasang di Caddy.
      assetsInlineLimit: 0,
    },
    server: {
      // Di produksi Caddy mem-proxy /api pada host ini ke backend, jadi
      // formulir kontak satu origin dengan API. Ditiru di sini supaya alurnya
      // sama saat diuji lokal.
      proxy: { '/api': { target: 'http://localhost:4000', changeOrigin: true } },
    },
  },
})
