import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="section">
      <div className="container-page text-center">
        <div className="eyebrow">404</div>
        <h1 className="h1 mt-3">Sayfa bulunamadı</h1>
        <p className="lead mt-4">Aradığınız sayfa taşınmış veya kaldırılmış olabilir.</p>
        <Link to="/" className="btn-primary mt-8">Anasayfaya Dön</Link>
      </div>
    </section>
  )
}
