import { useEffect, useRef, useState, useCallback, forwardRef } from 'react'
import { useParams, Link } from 'react-router-dom'
import HTMLFlipBook from 'react-pageflip'
import { getMagazine } from '../data/magazines.js'
import NotFound from './NotFound.jsx'
import { supabase } from '../lib/supabase.js'
import { getFingerprint } from '../lib/fingerprint.js'
import LikeButton from '../components/LikeButton.jsx'
import ReadTracker from '../components/ReadTracker.jsx'

const READ_THRESHOLD_MS = 30 * 1000
const PAGE_RATIO = 595 / 842 // dergi sayfa orani (w/h) - SVG boyutlarına göre uyarlandı

// react-pageflip'i "her sayfa = tek child" modelinde kullaniriz:
// showCover=true => ilk sayfa tek ortali; landscape mode'da sonraki sayfalar
// ikili spread olarak gosterilir; arka kapak da otomatik tek gelir.
// Bu PRD.madde 4.2'nin istedigi "ilk son tek, aralar ikili" davranisindan
// birebir uyumludur. Biz elle spread olusturmak yerine kütüphaneye güveniyoruz.

const Page = forwardRef(function Page({ url, pageLabel, badge, pageNumber }, ref) {
  return (
    <div ref={ref} className="w-full h-full bg-white relative" style={{ padding: 0 }}>
      <div 
        className="w-full h-full" 
        style={{ 
          backgroundImage: `url("${url}")`, 
          backgroundSize: '100% 100%', 
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }} 
      />
      {badge && (
        <div className="absolute top-2 left-2 bg-navy/75 text-white text-[10px] px-2 py-1 rounded-full uppercase tracking-wider font-bold">
          {badge}
        </div>
      )}
      {/* Hafif sayfa numarasi */}
      <div className="absolute bottom-1.5 right-2 text-[10px] font-bold text-navy/40">{pageLabel}</div>
    </div>
  )
})

export default function Reader() {
  const { slug } = useParams()
  const magazine = getMagazine(slug)
  const bookRef = useRef(null)
  const wrapRef = useRef(null)
  const [currentPage, setCurrentPage] = useState(0)
  const [dims, setDims] = useState({ w: 0, h: 0 })
  const [tocOpen, setTocOpen] = useState(false)
  const [readSent, setReadSent] = useState(false)
  const sessionIdRef = useRef(getFingerprint() + '-' + Date.now())

  const pages = magazine?.pages ?? []
  const totalPages = pages.length

  const recalc = useCallback(() => {
    const isMobile = window.innerWidth < 768
    const availW = Math.max(300, window.innerWidth - 64)
    const availH = window.innerHeight - 280
    
    let pageW
    if (isMobile) {
      pageW = availW
      if (pageW > 520) pageW = 520
    } else {
      pageW = Math.floor((availW - 24) / 2)
      if (pageW < 240) pageW = 240
      if (pageW > 520) pageW = 520
    }

    let pageH = Math.floor(pageW / PAGE_RATIO)
    if (pageH > availH) {
      pageH = Math.max(360, availH)
      pageW = Math.floor(pageH * PAGE_RATIO)
    }
    setDims({ w: pageW, h: pageH, isMobile })
  }, [])

  useEffect(() => {
    recalc()
    window.addEventListener('resize', recalc)
    return () => window.removeEventListener('resize', recalc)
  }, [recalc])

  function onChange(e) {
    const idx = e?.data ?? e?.index ?? 0
    setCurrentPage(idx)
  }

  function goToPage(pageNum) {
    const bk = bookRef.current?.pageFlip?.()
    if (bk) {
      if (typeof bk.turnToPage === 'function') bk.turnToPage(pageNum)
      else if (typeof bk.flip === 'function') bk.flip(pageNum)
    }
    setTocOpen(false)
  }

  function flipPrev() { bookRef.current?.pageFlip?.()?.flipPrev?.() }
  function flipNext() { bookRef.current?.pageFlip?.()?.flipNext?.() }

  const sendRead = async () => {
    if (!magazine || readSent) return
    setReadSent(true)
    try {
      await supabase.from('magazine_reads').insert({
        magazine_id: magazine.slug,
        session_id: sessionIdRef.current,
        read_at: new Date().toISOString(),
      })
    } catch (_) { /* sessiz */ }
  }

  if (!magazine) return <NotFound />

  // spread'teki sayfalar: landscape modda ((currentPage-1)*2+1, +2) mantigi
  const visiblePages = computeVisiblePages(currentPage, totalPages)

  // Flipbook kapsayici icin sabit yükseklik (animasyon sirasinda kaymayi onler)
  const containerH = dims.h ? dims.h + 24 : 480

  return (
    <div className="bg-navy text-white min-h-screen">
      <ReadTracker active thresholdMs={READ_THRESHOLD_MS} onThreshold={sendRead} />

      {/* Top bar */}
      <div className="container-page py-4 flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-3 min-w-0">
          <Link to="/dergi" className="btn-ghost bg-white/5 text-white border-white/20 hover:bg-white/10 whitespace-nowrap">
            ‹ Dergiler
          </Link>
          <div className="min-w-0">
            <div className="text-[10px] uppercase tracking-[0.2em] text-gold font-bold">Dergi Okuyucu</div>
            <h1 className="font-extrabold text-lg truncate">{magazine.title}</h1>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {magazine.toc?.length > 0 && (
            <button className="btn-ghost bg-white/5 text-white border-white/20 hover:bg-white/10" onClick={() => setTocOpen(true)}>
              İçindekiler
            </button>
          )}
          <span className="text-xs text-slate-300 px-2">
            {labelForPages(visiblePages, totalPages)}
          </span>
        </div>
      </div>

      {/* ToC Drawer */}
      {tocOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/50" onClick={() => setTocOpen(false)} />
          <aside className="relative z-10 w-80 max-w-[85vw] bg-white text-navy h-full overflow-y-auto shadow-2xl">
            <div className="p-5 border-b">
              <div className="eyebrow">İçindekiler</div>
              <h2 className="text-xl font-extrabold mt-1">{magazine.title}</h2>
            </div>
            <ul className="divide-y">
              {magazine.toc.map((item) => (
                <li key={item.page + '-' + item.title}>
                  <button onClick={() => goToPage(item.page)} className="w-full text-left px-5 py-3 hover:bg-slate-50 flex items-center justify-between">
                    <span>{item.title}</span>
                    <span className="text-xs text-slate-500">sf. {item.page + 1}</span>
                  </button>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      )}

      {/* Flipbook */}
      <div className="container-page pb-6">
        <div className="rounded-2xl bg-white/[0.03] p-3 ring-1 ring-white/10">
          <div
            ref={wrapRef}
            className="flipbook-wrapper"
            style={{
              height: containerH,
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {dims.w > 0 && totalPages > 0 ? (
              <HTMLFlipBook
                ref={bookRef}
                width={dims.w}
                height={dims.h}
                size="fixed"
                maxShadowOpacity={0.5}
                showCover={true}
                flippingTime={650}
                usePortrait={!!dims.isMobile}
                startPage={0}
                drawShadow
                useMouseEvents
                clickEventForward
                className="mx-auto"
                style={{ overflow: 'hidden' }}
                onFlip={onChange}
              >
                {pages.map((url, i) => (
                  <Page
                    key={i}
                    url={url}
                    pageNumber={i}
                    pageLabel={i === 0 ? '' : i === totalPages - 1 ? '' : String(i)}
                    badge={i === 0 ? 'Ön Kapak' : i === totalPages - 1 ? 'Arka Kapak' : null}
                  />
                ))}
              </HTMLFlipBook>
            ) : (
              <div className="text-slate-400 text-sm py-24">Hazırlanıyor…</div>
            )}
          </div>
        </div>

        {/* Kontrol */}
        <div className="mt-5 flex items-center justify-center gap-3 flex-wrap">
          <button className="btn-ghost bg-white/5 text-white border-white/20 hover:bg-white/10" onClick={flipPrev}>‹ Önceki</button>
          <span className="text-xs text-slate-400 px-3 text-center">Sayfaları sürükleyerek veya butonlarla çevirebilirsin</span>
          <button className="btn-ghost bg-white/5 text-white border-white/20 hover:bg-white/10" onClick={flipNext}>Sonraki ›</button>
        </div>
      </div>

      {/* Su an goruntude olan sayfalarin begeni satiri */}
      <div className="container-page pb-12">
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 justify-items-center max-w-3xl mx-auto">
          {visiblePages.map((p) => (
            <div key={p} className="bg-white/[0.07] backdrop-blur-sm text-white rounded-xl border border-white/10 px-5 py-3 flex items-center gap-3">
              <LikeButton magazineId={magazine.slug} pageNumber={p} />
              <span className="text-sm text-slate-300 font-semibold">
                {p === 0 ? 'Ön Kapak' : p === totalPages - 1 ? 'Arka Kapak' : `Sayfa ${p}`}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// react-pageflip index mantigi: showCover=true ise page 0 = on kapak (tek),
// sonrasinda landscape'de iki sayfa (idx 2), ... rotate eder. Index = child
// indexidir. Yani goruntudeki sayfalari tahmin etmek icin:
// - page 0 -> [0] (cover, single)
// - page 1 -> [1, 2] (ilk spread)
// - page 2 -> [3, 4]
// ...
function computeVisiblePages(pageIdx, totalPages) {
  if (pageIdx === 0) return [0]
  // page 1.. sonrasinda cift sayfa; hangi child sayfalar?
  // Tek children stream.pageCount()'tan daha guvenli ama state'ten cikarili.
  // child index -> dergi sayfa: page 1 sonrasi cover sonrasi oldugu icin
  // child index 1 = dergi sayfasi 1, child index 2 = dergi sayfasi 2.
  // Yani child index'i dogrudan dergi sayfasi indexi == i.
  // Daha basit: child index == dergi sayfa indexi.
  if (pageIdx === totalPages - 1) return [totalPages - 1]
  return [pageIdx, Math.min(pageIdx + 1, totalPages - 1)]
}

function labelForPages(pages, total) {
  if (pages.length === 0) return ''
  if (pages.length === 1) return `sf. ${pages[0] + 1} / ${total}`
  return `sf. ${pages[0] + 1}–${pages[pages.length - 1] + 1} / ${total}`
}
