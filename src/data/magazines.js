// Statik derleme (vite build -> statik SPA) nedeniyle dergi verisi derleme
// aninda bilinmelidir. Dergi kaynaklarini src/magazines altinda tutuyoruz;
// boylece Vite bunlari isleyebilir ve import.meta.glob calisir. Dergileri
// public/magazines altindan degil, src/magazines altindan yayinlariz.
//
// Dergi yapisi:
//   src/magazines/2026-Haziran-Dergi/
//       meta.json  -> { title, description, date, toc: [{title, page}]  }
//       pages/01.jpg, 02.jpg, ...
//
// PRD.madde 4.4: ekstra (uydurma) demo dergi eklenmeyecek. Yalnizca yerel
// dizindeki dergi(ler) kullanilir.

const magazineImports = import.meta.glob('/src/magazines/*/meta.json', { eager: true, import: 'default' })
const pageImports = import.meta.glob('/src/magazines/*/pages/*.{jpg,jpeg,png,webp,svg}', { eager: true, query: '?url', import: 'default' })

function baseName(p) { return p.split('/').pop() }

function pageSort() {
  return (a, b) => {
    const na = parseInt(baseName(a).replace(/[^0-9]/g, ''), 10) || 0
    const nb = parseInt(baseName(b).replace(/[^0-9]/g, ''), 10) || 0
    return na - nb
  }
}

function prettySlug(slug) { return decodeURIComponent(slug.replace(/-/g, ' ')) }

function buildMagazine(slug, meta) {
  const prefix = `/src/magazines/${slug}`
  const pages = Object.keys(pageImports)
    .filter((k) => k.startsWith(prefix + '/pages/'))
    .sort(pageSort())
    .map((k) => pageImports[k])
  return {
    slug,
    title: meta?.title ?? prettySlug(slug),
    description: meta?.description ?? '',
    date: meta?.date ?? null,
    cover: pages[0] ?? null,
    backCover: pages.length > 2 ? pages[pages.length - 1] : null,
    pages,
    toc: Array.isArray(meta?.toc) ? meta.toc : [],
  }
}

const mags = Object.entries(magazineImports).map(([path, meta]) => {
  const parts = path.split('/').filter(Boolean)
  return buildMagazine(parts[2], meta)
})

// meta.json yoksa yine de sayfalardan olustur (yine de toksiksiz).
const seen = new Set(mags.map((m) => m.slug))
Object.keys(pageImports).forEach((k) => {
  const parts = k.split('/').filter(Boolean)
  const slug = parts[2]
  if (slug && !seen.has(slug)) {
    mags.push(buildMagazine(slug, null))
    seen.add(slug)
  }
})

export const MAGAZINES = mags
  .filter((m) => m.pages.length > 0)
  .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')))

export function getMagazine(slug) { return MAGAZINES.find((m) => m.slug === slug) }
export function hasAnyMagazines() { return MAGAZINES.length > 0 }
