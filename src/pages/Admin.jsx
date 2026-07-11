import { useEffect, useState } from 'react'
import { supabase, supabaseAdmin } from '../lib/supabase.js'
import { ADMIN_EMAIL } from '../lib/env.js'
import { MAGAZINES } from '../data/magazines.js'

// Admin paneli: Supabase Auth ile giris yapildiktan sonra metrikler.
// Metrikler:
//   - Dergi bazinda toplam okunma (30sn kurali)
//   - Dergi bazinda, sayfa bazinda beğeni dökümü

export default function Admin() {
  const [user, setUser] = useState(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [metrics, setMetrics] = useState(null)
  const [metricsLoading, setMetricsLoading] = useState(false)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data?.session?.user) setUser(data.session.user)
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null)
    })
    return () => sub.subscription.unsubscribe()
  }, [])

  async function login(e) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) setError(error.message || 'Giriş başarısız.')
    setLoading(false)
  }

  async function logout() {
    await supabase.auth.signOut()
    setUser(null)
  }

  useEffect(() => {
    if (!user) return
    loadMetrics()
  }, [user])

  async function loadMetrics() {
    setMetricsLoading(true)
    try {
      const client = supabaseAdmin || supabase
      const [
        { data: reads, error: readErr },
        { data: likes, error: likeErr },
      ] = await Promise.all([
        client.from('magazine_reads').select('magazine_id, session_id, read_at'),
        client.from('page_likes').select('magazine_id, page_number, user_fingerprint'),
      ])
      if (readErr) throw readErr
      if (likeErr) throw likeErr

      const readMap = {}
      ;(reads || []).forEach((r) => {
        const m = r.magazine_id
        if (!readMap[m]) readMap[m] = new Set()
        readMap[m].add(r.session_id)
      })

      const likeMap = {}
      ;(likes || []).forEach((l) => {
        const k = l.magazine_id + '::' + l.page_number
        likeMap[k] = (likeMap[k] || 0) + 1
      })

      setMetrics({ readMap, likeMap })
    } catch (e) {
      setError(e.message || 'Metrikler alınamadı.')
    } finally {
      setMetricsLoading(false)
    }
  }

  if (!user) {
    return (
      <section className="section">
        <div className="container-page max-w-md">
          <div className="card p-7">
            <div className="eyebrow">Yönetim Paneli</div>
            <h1 className="h2 mt-2">Admin Girişi</h1>
            <p className="text-slate-600 mt-2 text-sm">
              Yetkili kullanıcılar Supabase Auth ile giriş yapabilir.
              Beklenen e-posta: <span className="font-mono text-navy">{ADMIN_EMAIL}</span>
            </p>
            <form className="mt-6 space-y-3" onSubmit={login}>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="E-posta"
                className="w-full px-3 py-2.5 rounded-lg border border-slate-200 focus:border-ocean outline-none"
              />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Şifre"
                className="w-full px-3 py-2.5 rounded-lg border border-slate-200 focus:border-ocean outline-none"
              />
              <button disabled={loading} className="btn-primary w-full">
                {loading ? 'Giriş yapılıyor…' : 'Giriş Yap'}
              </button>
              {error && <div className="text-sm text-ember mt-2">{error}</div>}
            </form>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section">
      <div className="container-page">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <div className="eyebrow">Yönetim Paneli</div>
            <h1 className="h1 mt-2">Metrikler</h1>
            <p className="text-slate-600 mt-1 text-sm">{user.email}</p>
          </div>
          <button onClick={logout} className="btn-ghost">Çıkış Yap</button>
        </div>

        {metricsLoading && <p className="mt-6 text-slate-600">Metrikler yükleniyor…</p>}
        {error && <div className="text-sm text-ember mt-6">{error}</div>}
        {metrics && (
          <div className="mt-10 space-y-8">
            <div>
              <h2 className="h2">Okunma Metrikleri</h2>
              <p className="text-slate-500 text-sm mt-1">
                Her dergi için 30 saniye kuralına göre sayılan tekil (session) okunma.
              </p>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-6">
                {MAGAZINES.map((m) => {
                  const reads = metrics.readMap[m.slug]?.size || 0
                  return (
                    <div className="card p-5" key={m.slug}>
                      <div className="text-sm text-slate-500">{m.date || '—'}</div>
                      <div className="font-extrabold text-navy text-lg">{m.title}</div>
                      <div className="mt-3 text-3xl font-extrabold text-ocean">{reads}</div>
                      <div className="text-xs text-slate-500">tekil okunma</div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div>
              <h2 className="h2">Sayfa Beğeni Dökümü</h2>
              <p className="text-slate-500 text-sm mt-1">
                Her derginin hangi sayfasında kaç beğeni var.
              </p>
              <div className="card overflow-hidden mt-6">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-slate-600">
                    <tr>
                      <th className="text-left px-4 py-3">Dergi</th>
                      <th className="text-left px-4 py-3">Sayfa No</th>
                      <th className="text-right px-4 py-3">Beğeni</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {MAGAZINES.flatMap((m) =>
                      m.pages.map((_, idx) => {
                        const k = m.slug + '::' + idx
                        const c = metrics.likeMap[k] || 0
                        return (
                          <tr key={m.slug + idx} className="hover:bg-slate-50">
                            <td className="px-4 py-2.5">{m.title}</td>
                            <td className="px-4 py-2.5">{idx + 1}</td>
                            <td className="px-4 py-2.5 text-right font-semibold">{c}</td>
                          </tr>
                        )
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
