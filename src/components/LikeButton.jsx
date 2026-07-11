import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase.js'
import { getFingerprint } from '../lib/fingerprint.js'

// Beğeni toggle butonu. Anonim parmak izi (localStorage UUID) ile,
// yalnızca bir kez beğenilebilir / geri çekilebilir.
// Public sayim anlik gosterilir.

export default function LikeButton({ magazineId, pageNumber }) {
  const fp = getFingerprint()
  const [liked, setLiked] = useState(false)
  const [count, setCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  async function refresh() {
    setLoading(true)
    setError(null)
    try {
      const { data: c, error: ce } = await supabase
        .from('page_likes')
        .select('id, user_fingerprint', { count: 'exact', head: false })
        .eq('magazine_id', magazineId)
        .eq('page_number', pageNumber)
      if (ce) throw ce
      const list = c || []
      const isMine = list.some((r) => r.user_fingerprint === fp)
      setCount(list.length)
      setLiked(isMine)
    } catch (e) {
      // RLS/tarayici hatasi durumunda sessizce okunur modda kal
      setError(e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    refresh()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [magazineId, pageNumber])

  async function toggle() {
    if (loading) return
    if (liked) {
      // geri cek
      const prevCount = count
      const prevLiked = liked
      setLiked(false)
      setCount((c) => Math.max(0, c - 1))
      const { error } = await supabase
        .from('page_likes')
        .delete()
        .eq('magazine_id', magazineId)
        .eq('page_number', pageNumber)
        .eq('user_fingerprint', fp)
      if (error) {
        console.error('LikeButton delete error:', error)
        setLiked(prevLiked)
        setCount(prevCount)
      }
    } else {
      const prevCount = count
      const prevLiked = liked
      setLiked(true)
      setCount((c) => c + 1)
      const { error } = await supabase
        .from('page_likes')
        .insert({ magazine_id: magazineId, page_number: pageNumber, user_fingerprint: fp })
      if (error) {
        console.error('LikeButton insert error:', error)
        setLiked(prevLiked)
        setCount(prevCount)
      }
    }
  }

  return (
    <button
      onClick={toggle}
      disabled={loading}
      className={`group inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-semibold transition disabled:opacity-50 ${
        liked ? 'bg-gold text-navy' : 'bg-slate-100 text-slate-700 hover:bg-gold/20'
      }`}
      aria-pressed={liked}
      title={error ? 'Beğeni servisi şu anda erişilemiyor' : 'Bu sayfayı beğen'}
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
      <span>{count}</span>
    </button>
  )
}
