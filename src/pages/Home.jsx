import { Link } from 'react-router-dom'
import { MAGAZINES } from '../data/magazines.js'
import { announcements, itemColor as announcementsTagColor } from '../data/news.js'

export default function Home() {
  const latest = MAGAZINES[0]
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="absolute inset-0 opacity-15">
          <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-ocean blur-3xl" />
          <div className="absolute top-40 -left-32 w-96 h-96 rounded-full bg-gold blur-3xl" />
        </div>
        <div className="container-page relative py-20 sm:py-28 grid gap-10 md:grid-cols-2 items-center">
          <div>
            <div className="eyebrow text-gold">Acıbadem Psikoloji Kulübü</div>
            <h1 className="h1 mt-4">
              Akılda kök salan <span className="text-gold">paylaşım kültürü</span>
            </h1>
            <p className="lead mt-6 text-slate-200">
              Öğrenci ve akademisyenlerin bir araya geldiği; bilimsel psikoloji bilgisini
              günlük hayatla buluşturan, dijital dergiyle düşüncenin izini süren bir
              topluluk.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/dergi" className="btn-gold">Tüm Dergiler</Link>
              {latest ? (
                <Link to={`/dergi/${latest.slug}`} className="btn-ghost bg-white/5 text-white border-white/20 hover:bg-white/10">
                  Son Sayıyı Oku
                </Link>
              ) : (
                <Link to="#duyurular" className="btn-ghost bg-white/5 text-white border-white/20 hover:bg-white/10">Duyurular</Link>
              )}
            </div>
          </div>
          {latest && (
            <div className="relative">
              <Link to={`/dergi/${latest.slug}`} className="block relative group">
                <div className="relative mx-auto w-[82%] aspect-[3/4] shadow-2xl ring-1 ring-white/10 rounded-2xl bg-white/5 overflow-hidden transition group-hover:scale-[1.02] duration-300">
                  <img
                    src={latest.cover}
                    alt={latest.title}
                    className="absolute inset-0 h-full w-full object-cover rounded-2xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent opacity-90 rounded-2xl" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                    <div>
                      <div className="text-gold text-[11px] uppercase tracking-widest font-bold">Son Sayı</div>
                      <div className="text-white font-extrabold text-lg mt-0.5">{latest.title}</div>
                    </div>
                    <span className="inline-flex items-center gap-1 bg-gold text-navy px-3 py-1.5 rounded-full text-xs font-bold shadow-card">
                      Aç
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                    </span>
                  </div>
                </div>
                <div className="absolute -bottom-5 -left-5 h-24 w-24 rounded-full bg-gold flex items-center justify-center text-navy font-extrabold grid place-items-center rotate-6 shadow-xl">
                  <span className="text-center text-xs leading-tight">2026<br/>Haziran</span>
                </div>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Hakkımızda */}
      <section className="section">
        <div className="container-page grid gap-12 md:grid-cols-3 items-start">
          <div className="md:col-span-1">
            <div className="eyebrow">Hakkımızda</div>
            <h2 className="h2 mt-2">Bilimi kaldırıma taşımak</h2>
          </div>
          <div className="md:col-span-2 lead space-y-4">
            <p>
              Kulübümüz, psikoloji disiplininin bilimsel temellerini koruyarak öğrenci
              topluluğuyla buluşturmayı amaçlar. Edindiğimiz bilgi birikimini yalnızca
              sınıf içine değil, kampüse ve topluma taşıyoruz.
            </p>
            <p>
              Panel, atölye, film analizleri, okuma grupları ve dijital dergimizle;
              hem birbirimizi hem de çevremizi psikolojik farkındalıkla zenginleştiriyoruz.
            </p>
            <div className="pt-4">
              <Link to="/hakkimizda" className="btn-ghost text-ocean border-ocean/30 hover:bg-ocean/5">
                Daha fazlasını gör
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              <div className="card p-5">
                <div className="text-ocean font-extrabold text-2xl">200+</div>
                <div className="text-sm text-slate-600">Aktif üye</div>
              </div>
              <div className="card p-5">
                <div className="text-ocean font-extrabold text-2xl">20+</div>
                <div className="text-sm text-slate-600">Yıllık etkinlik</div>
              </div>
              <div className="card p-5">
                <div className="text-ocean font-extrabold text-2xl">4</div>
                <div className="text-sm text-slate-600">Çalışma grubu</div>
              </div>
              <div className="card p-5">
                <div className="text-ocean font-extrabold text-2xl">1</div>
                <div className="text-sm text-slate-600">Dijital dergi</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vizyon / Misyon */}
      <section className="bg-slate-100">
        <div className="container-page section grid gap-8 md:grid-cols-2">
          <div className="card p-8">
            <div className="eyebrow text-ember">Vizyon</div>
            <h3 className="text-2xl font-extrabold mt-2 mb-3 text-navy">Bilinçli bir topluluk</h3>
            <p className="text-slate-600 leading-relaxed">
              Psikoloji bilgisini hayatın her alanında erişilebilir kılan; öğrencileri
              araştırmaya teşvik eden, merakı canlı tutan bir kulüp olmak.
            </p>
          </div>
          <div className="card p-8">
            <div className="eyebrow text-ocean">Misyon</div>
            <h3 className="text-2xl font-extrabold mt-2 mb-3 text-navy">Paylaşmak çok çalışmak</h3>
            <p className="text-slate-600 leading-relaxed">
              Öğrenci-akademisyen iş birliğiyle bilimsel içeriği sadeleştirerek yaymak;
              paneller, atölyeler ve dijital dergimizle katılımı genişletmek.
            </p>
          </div>
        </div>
      </section>

      {/* Duyurular */}
      <section id="duyurular" className="section">
        <div className="container-page">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div>
              <div className="eyebrow">Güncel</div>
              <h2 className="h2 mt-2">Duyurular & Etkinlikler</h2>
            </div>
            <div className="flex items-center gap-3 justify-between flex-wrap">
              <p className="text-slate-500">Kulüp takvimi haftalık güncellenir.</p>
              <Link to="/duyurular" className="text-ocean font-semibold text-sm hover:text-ocean-700 inline-flex items-center gap-1">
                Tüm duyurular
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </Link>
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-2 mt-10">
            {announcements.map((a) => (
              <article key={a.title} className="card p-6 flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${announcementsTagColor(a.tag)}`}>{a.tag.trim()}</span>
                  <span className="text-xs text-slate-500">{a.date}</span>
                </div>
                <h3 className="text-lg font-extrabold text-navy">{a.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{a.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Dergi CTA */}
      {latest && (
        <section className="bg-navy text-white">
          <div className="container-page section grid gap-10 md:grid-cols-2 items-center">
            <div className="relative w-3/4 md:w-1/2 mx-auto">
              <img src={latest.cover} alt={latest.title} className="aspect-[3/4] w-full rounded-2xl shadow-2xl ring-1 ring-white/10 object-cover" />
            </div>
            <div>
              <div className="eyebrow text-gold">Son Sayı Dergi</div>
              <h2 className="h2 mt-2">{latest.title}</h2>
              {latest.description && <p className="lead mt-4 text-slate-200">{latest.description}</p>}
              <div className="mt-6 flex gap-3">
                <Link to={`/dergi/${latest.slug}`} className="btn-gold">Okumaya Başla</Link>
                <Link to="/dergi" className="btn-ghost bg-white/5 text-white border-white/20 hover:bg-white/10">Tüm Sayılar</Link>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  )
}
