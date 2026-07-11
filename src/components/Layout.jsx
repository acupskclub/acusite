import { Link, NavLink } from 'react-router-dom'
import { useState } from 'react'

const LOGO = '/acusite/Kulüp logosu.jpg'

function Nav() {
  const [open, setOpen] = useState(false)
  const items = [
    { to: '/', label: 'Anasayfa' },
    { to: '/hakkimizda', label: 'Hakkımızda' },
    { to: '/duyurular', label: 'Duyurular' },
    { to: '/dergi', label: 'Dergi' },
    { to: '/admin', label: 'Admin' },
  ]
  const cls = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-semibold transition ${
      isActive ? 'bg-ocean text-white' : 'text-navy hover:bg-slate-100'
    }`
  return (
    <header className="sticky top-0 z-40 bg-white/85 backdrop-blur border-b border-slate-200">
      <div className="container-page flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-3">
          <img src={LOGO} alt="Acıbadem Psikoloji Kulübü logosu" className="h-10 w-10 rounded-full object-cover ring-2 ring-gold" />
          <div className="leading-tight">
            <div className="text-navy font-extrabold">Acıbadem Psikoloji Kulübü</div>
            <div className="text-[11px] uppercase tracking-widest text-ocean font-bold">Akıl · Bilgi · Paylaşım</div>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          {items.map((i) => (
            <NavLink key={i.to} to={i.to} className={cls} end={i.to === '/'}>
              {i.label}
            </NavLink>
          ))}
        </nav>
        <button className="md:hidden p-2 rounded-lg hover:bg-slate-100" onClick={() => setOpen(!open)} aria-label="Menü">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-slate-200 bg-white">
          <div className="container-page py-2 flex flex-col">
            {items.map((i) => (
              <NavLink key={i.to} to={i.to} end={i.to === '/'} className={({ isActive }) =>
                `px-3 py-2 rounded-lg text-sm font-semibold ${isActive ? 'bg-ocean text-white' : 'text-navy hover:bg-slate-100'}`}>
                {i.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}

function Footer() {
  return (
    <footer className="bg-navy text-slate-100 mt-16">
      <div className="container-page py-12 grid gap-8 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <img src={LOGO} alt="Logo" className="h-10 w-10 rounded-full object-cover ring-2 ring-gold" />
            <div className="font-extrabold">Acıbadem Psikoloji Kulübü</div>
          </div>
          <p className="mt-4 text-slate-300 text-sm leading-relaxed">
            Acıbadem Üniversitesi Psikoloji Kulübü; bilimsel psikoloji bilgisini
            öğrencilerle buluşturmak, farkındalık yaratmak ve paylaşım kültürünü
            geliştirmek için kurulmuştur.
          </p>
        </div>
        <div className="text-sm">
          <div className="font-bold text-gold mb-3">Menü</div>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-gold">Anasayfa</Link></li>
            <li><Link to="/dergi" className="hover:text-gold">Dergi</Link></li>
            <li><Link to="/admin" className="hover:text-gold">Admin Panel</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <div className="font-bold text-gold mb-3">İletişim</div>
          <ul className="space-y-2 text-slate-300">
            <li>acupskclub@gmail.com</li>
            <li>Acıbadem Üniversitesi, İstanbul</li>
          </ul>
        </div>
      </div>
      <div className="text-[12px] text-slate-400 text-center py-4 border-t border-white/10">
        © {new Date().getFullYear()} Acıbadem Psikoloji Kulübü
      </div>
    </footer>
  )
}

export default function Layout({ children }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Nav />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}
