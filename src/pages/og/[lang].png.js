import { readFile } from 'node:fs/promises'
import path from 'node:path'
import satori from 'satori'
import sharp from 'sharp'
import { T, LANGS } from '../../i18n/copy.js'

/**
 * Gambar pratinjau tautan (1200×630), satu per bahasa, dibuat saat build.
 *
 * Satori menggambar teks sebagai path SVG memakai berkas font dari
 * node_modules, lalu sharp mengubahnya jadi PNG. Karena teksnya sudah berupa
 * path, hasilnya sama di mesin mana pun, termasuk image Alpine di Docker yang
 * tidak punya font sistem.
 */
export function getStaticPaths() {
  return LANGS.map((lang) => ({ params: { lang } }))
}

// Satori membaca .woff/.ttf, bukan .woff2.
const font = (file) =>
  readFile(path.join(process.cwd(), 'node_modules/@fontsource/plus-jakarta-sans/files', file))

const el = (type, style, children) => ({ type, props: { style, children } })

export async function GET({ params }) {
  const m = T[params.lang].meta
  const [semibold, medium] = await Promise.all([
    font('plus-jakarta-sans-latin-600-normal.woff'),
    font('plus-jakarta-sans-latin-500-normal.woff'),
  ])

  const bar = (height, color) => el('div', { width: 22, height, borderRadius: 11, background: color })

  const tree = el(
    'div',
    {
      width: 1200, height: 630, display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
      padding: 72, background: '#07090f', color: '#ffffff', fontFamily: 'Plus Jakarta Sans',
      backgroundImage: 'radial-gradient(900px 500px at 50% 0%, rgba(232,150,58,0.30), rgba(7,9,15,0) 70%)',
    },
    [
      el('div', { display: 'flex', alignItems: 'flex-end', gap: 10 }, [
        bar(36, '#f2b85c'), bar(58, '#e8963a'), bar(80, '#c4552f'),
        el('div', { marginLeft: 14, fontSize: 44, fontWeight: 600, letterSpacing: -1 }, 'Gladhy'),
      ]),
      el('div', { display: 'flex', flexDirection: 'column', gap: 24 }, [
        el('div', { fontSize: 78, fontWeight: 600, lineHeight: 1.05, letterSpacing: -3, maxWidth: 960 }, m.ogTitle),
        el('div', { fontSize: 30, fontWeight: 500, color: '#f2b85c' }, m.ogSub),
      ]),
      el('div', { fontSize: 26, fontWeight: 500, color: '#a3acbd' }, 'gladhy.co.id'),
    ],
  )

  const svg = await satori(tree, {
    width: 1200,
    height: 630,
    fonts: [
      { name: 'Plus Jakarta Sans', data: semibold, weight: 600, style: 'normal' },
      { name: 'Plus Jakarta Sans', data: medium, weight: 500, style: 'normal' },
    ],
  })

  const png = await sharp(Buffer.from(svg)).png().toBuffer()
  return new Response(png, { headers: { 'Content-Type': 'image/png' } })
}
