import { Link } from 'react-router-dom'
import { announcements, itemColor } from '../data/news.js'

export default function News() {
  return (
    <>
      <section className="bg-navy text-white">
        <div className="container-page py-16 sm:py-20">
          <div className="eyebrow text-gold">Güncel</div>
          <h1 className="h1 mt-3">Duyurular & Etkinlikler</h1>
          <p className="lead mt-4 text-slate-200 max-w-3xl">
            Kulüp takvimi, panel ve atölye duyuruları, üye çağrıları ve önemli
            tarihler burada toplanır. Yeni içerikler dönem boyunca eklenir.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          {announcements.length === 0 ? (
            <div className="card p-10 text-center text-slate-500">Henüz duyuru yok.</div>
          ) : (
            <ul className="relative">
              {/* Dikey cizgi */}
              <span className="absolute left-[22px] top-2 bottom-2 w-px bg-slate-200 sm:left-[30px]" aria-hidden />
              {announcements.map((a) => (
                <li key={a.title + a.date} className="relative pl-14 sm:pl-20 pb-8">
                  {/* Tarih rozeti */}
                  <div className="absolute left-0 top-0 w-11 sm:w-14 h-11 sm:h-14 rounded-2xl bg-navy text-white grid place-items-center text-center leading-none shadow-card">
                    <div>
                      <div className="text-[10px] uppercase tracking-widest font-bold text-gold">{a.month}</div>
                      <div className="text-base sm:text-lg font-extrabold">{a.dateShort.split('.')[0]}</div>
                    </div>
                  </div>
                  <article className="card p-6">
                    <div className="flex items-center gap-3 flex-wrap">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${itemColor(a.tag)}`}>{a.tag.trim()}</span>
                      <span className="text-xs text-slate-500">{a.date}</span>
                    </div>
                    <h2 className="text-xl font-extrabold text-navy mt-3">{a.title}</h2>
                    <p className="text-slate-600 text-sm leading-relaxed mt-2">{a.body}</p>
                  </article>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-6 text-center">
            <Link to="/dergi" className="btn-primary">Dergiye gözat</Link>
          </div>
        </div>
      </section>
    </>
  )
}
