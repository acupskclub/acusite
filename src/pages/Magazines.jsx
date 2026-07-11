import { Link } from 'react-router-dom'
import { MAGAZINES } from '../data/magazines.js'

export default function Magazines() {
  return (
    <section className="section">
      <div className="container-page">
        <div className="eyebrow">Dergi Arşivi</div>
        <h1 className="h1 mt-2">Kulüp Dergileri</h1>
        <p className="lead mt-4 max-w-2xl">
          Dergilerimizi 3D sayfa çevirme efektli okuyucu ile dijital olarak
          gezebilirsiniz. Her sayfayı ayrı ayrı beğenebilirsiniz.
        </p>

        {MAGAZINES.length === 0 ? (
          <div className="card p-10 mt-10 text-center text-slate-500">
            Şu anda yayında dergi bulunmuyor. ({'src/magazines/<slug>/pages/'} içine
            sayfa görselleri ve meta.json eklenmesi gerekir.)
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 mt-10">
            {MAGAZINES.map((m) => (
              <Link to={`/dergi/${m.slug}`} key={m.slug} className="card overflow-hidden group">
                <div className="relative aspect-[3/4] bg-slate-100">
                  {m.cover ? (
                    <img
                      src={m.cover}
                      alt={m.title}
                      className="h-full w-full object-cover transition group-hover:scale-[1.03] duration-500"
                    />
                  ) : (
                    <div className="h-full w-full grid place-items-center text-slate-400 text-sm">Kapak görseli yok</div>
                  )}
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 text-navy text-xs font-bold shadow">
                    {m.date || 'Yayında'}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-extrabold text-lg text-navy">{m.title}</h3>
                  {m.description && <p className="text-sm text-slate-600 mt-1 line-clamp-3">{m.description}</p>}
                  <div className="mt-4 text-ocean font-semibold text-sm inline-flex items-center gap-1">
                    Oku
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
