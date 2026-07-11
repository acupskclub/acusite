import { useEffect, useRef } from 'react'

// 30 saniyelik aktif okuma süresini sayan sayaç.
// Sekme arka plana atılırsa (visibilitychange) süre durur.
// Sayaç threshold'u geçince onThreshold tetiklenir (yalnizca bir kez).
export default function ReadTracker({ active = true, thresholdMs = 30000, onThreshold }) {
  const accumulated = useRef(0)
  const lastTick = useRef(null)
  const fired = useRef(false)

  useEffect(() => {
    if (!active) return
    let raf = null

    function tick(now) {
      if (lastTick.current === null) {
        lastTick.current = now
      }
      const delta = now - lastTick.current
      accumulated.current += delta
      lastTick.current = now

      if (!fired.current && accumulated.current >= thresholdMs) {
        fired.current = true
        onThreshold?.()
      }
      raf = requestAnimationFrame(tick)
    }

    function start() {
      if (raf) return
      lastTick.current = null
      raf = requestAnimationFrame(tick)
    }
    function stop() {
      if (raf) cancelAnimationFrame(raf)
      raf = null
    }

    function onVisibility() {
      if (document.hidden) stop()
      else if (active) start()
    }

    start()
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      stop()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [active, thresholdMs, onThreshold])

  return null
}
