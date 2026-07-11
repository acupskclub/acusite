// Tarayicida sabit bir UUID uretip localStorage'da saklar.
// Anonim begeni toggle icin kullanici parmak izi yerine kullanilir.
const KEY = 'acupsk_fp_v1'

export function getFingerprint() {
  try {
    let fp = localStorage.getItem(KEY)
    if (!fp) {
      fp = (crypto && crypto.randomUUID) ? crypto.randomUUID() : anonFallback()
      localStorage.setItem(KEY, fp)
    }
    return fp
  } catch (_) {
    return anonFallback()
  }
}

function anonFallback() {
  return 'fp_' + Math.random().toString(36).slice(2) + Date.now().toString(36)
}
