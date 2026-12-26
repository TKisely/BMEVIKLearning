// Static pages: no React, one delegated listener for every [data-star] button, plus the nav counter.
import { stripBase } from './base'
import { loadStars, starsNow, subscribeStars, toggleStar } from './progress'

export function bindStaticStars() {
  const paint = () => {
    const m = starsNow()
    if (!m) return
    document.querySelectorAll<HTMLButtonElement>('button[data-star]').forEach((b) => {
      const on = m.has(b.dataset.star!)
      b.classList.toggle('on', on)
      b.setAttribute('aria-pressed', String(on))
      b.title = on ? 'Csillag levétele' : 'Csillagozás'
      const g = b.querySelector('[aria-hidden]')
      if (g) g.textContent = on ? '★' : '☆'
    })
    document.querySelectorAll<HTMLElement>('[data-star-count]').forEach((el) => { el.textContent = m.size ? String(m.size) : ''; el.hidden = !m.size })
  }
  subscribeStars(paint)
  loadStars().then(paint)
  document.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-star]')
    if (!b) return
    e.preventDefault()
    e.stopPropagation()
    toggleStar({ key: b.dataset.star!, t: b.dataset.t ?? '', h: b.dataset.h ?? stripBase(location.pathname), s: b.dataset.s || undefined })
  })
}
