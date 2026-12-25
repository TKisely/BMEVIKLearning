// After a rebuild an open page keeps its old data: compare the build stamp when the tab comes back
// into view and offer a reload. Same-origin static file only.
import stamp from '../generated/build.json'

export function watchBuild() {
  let shown = false
  const check = async () => {
    if (shown || document.visibilityState !== 'visible') return
    try {
      const r = await fetch(import.meta.env.BASE_URL.replace(/\/$/, '') + '/data/build.json', { cache: 'no-store' })
      const { v } = await r.json()
      if (v && v !== stamp.v) show()
    } catch { /* offline: nothing to do */ }
  }
  const show = () => {
    shown = true
    const b = document.createElement('button')
    b.className = 'new-build'
    b.textContent = 'Új változat érhető el · Frissítés'
    b.onclick = () => location.reload()
    document.body.appendChild(b)
  }
  document.addEventListener('visibilitychange', check)
  window.addEventListener('focus', check)
  setInterval(check, 60_000)
}
