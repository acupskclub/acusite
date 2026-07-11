import { Link } from 'react-router-dom'

export default function About() {
  return (
    <>
      <section className="bg-navy text-white">
        <div className="container-page py-16 sm:py-20">
          <div className="eyebrow text-gold">Hakkımızda</div>
          <h1 className="h1 mt-3">Acıbadem Psikoloji Kulübü</h1>
          <p className="lead mt-4 text-slate-200 max-w-3xl">
            Öğrenci ve akademisyenlerin bir araya geldiği; bilimsel psikoloji
            bilgisini günlük hayatla buluşturan, dijital dergiyle düşüncenin
            izini süren bir akademik topluluk.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-page grid gap-10 md:grid-cols-2">
          <div>
            <div className="eyebrow">Hikayemiz</div>
            <h2 className="h2 mt-2 mb-4">Bilimi kaldırıma taşımak</h2>
            <p className="text-slate-600 leading-relaxed">
              Kulübümüz, psikoloji disiplininin bilimsel temellerini koruyarak
              öğrenci topluluğuyla buluşturmayı amaçlar. Edindiğimiz bilgi
              birikimini yalnızca sınıf içine değil, kampüse ve topluma
              taşıyoruz.
            </p>
            <p className="text-slate-600 leading-relaxed mt-4">
              Panel, atölye, film analizleri, okuma grupları ve dijital dergimizle;
              hem birbirimizi hem de çevremizi psikolojik farkındalıkla
              zenginleştiriyoruz.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 self-start">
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
      </section>

      <section className="bg-slate-100">
        <div className="container-page section grid gap-8 md:grid-cols-2">
          <div className="card p-8">
            <div className="eyebrow text-ember">Vizyon</div>
            <h3 className="text-2xl font-extrabold mt-2 mb-3 text-navy">Bilinçli bir topluluk</h3>
            <p className="text-slate-600 leading-relaxed">
              Psikoloji bilgisini hayatın her alanında erişilebilir kılan;
              öğrencileri araştırmaya teşvik eden, merakı canlı tutan bir kulüp
              olmak.
            </p>
          </div>
          <div className="card p-8">
            <div className="eyebrow text-ocean">Misyon</div>
            <h3 className="text-2xl font-extrabold mt-2 mb-3 text-navy">Paylaşmak çok çalışmak</h3>
            <p className="text-slate-600 leading-relaxed">
              Öğrenci-akademisyen iş birliğiyle bilimsel içeriği sadeleştirerek
              yaymak; paneller, atölyeler ve dijital dergimizle katılımı
              genişletmek.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <div className="eyebrow">Çalışma Grupları</div>
          <h2 className="h2 mt-2">Birlikte üretiyoruz</h2>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4 mt-8">
            {[
              { name: 'Dergi Ekibi', body: 'Dijital derginin içeriğini üretir, editörlüğü ve tasarımıyla ilgilenir.' },
              { name: 'Etkinlik Ekibi', body: 'Panel, söyleşi ve atölyelerin planlanması ve koordinasyonundan sorumludur.' },
              { name: 'Akademik Ekip', body: 'Okuma grupları, makale takibi ve bilimsel tartışma toplantılarını yürütür.' },
              { name: 'Sosyal Medya', body: 'Kulüp duyurularını dijital kanallardan paylaşır; görünürlüğü artırır.' },
            ].map((g) => (
              <div className="card p-6" key={g.name}>
                <h3 className="font-extrabold text-navy">{g.name}</h3>
                <p className="text-sm text-slate-600 mt-2">{g.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy text-white">
        <div className="container-page py-12 grid gap-6 md:grid-cols-3">
          <div>
            <div className="font-bold text-gold mb-2 text-sm uppercase tracking-widest">İletişim</div>
            <p className="text-slate-200 text-sm">acupskclub@gmail.com</p>
            <p className="text-slate-200 text-sm">Acıbadem Üniversitesi, İstanbul</p>
          </div>
          <div>
            <div className="font-bold text-gold mb-2 text-sm uppercase tracking-widest">Topluluk</div>
            <p className="text-slate-200 text-sm">Yeni üye kayıtları her dönem başında açıktır.</p>
          </div>
          <div>
            <Link to="/dergi" className="btn-gold mt-1">Dergiyi Oku</Link>
          </div>
        </div>
      </section>
    </>
  )
}
