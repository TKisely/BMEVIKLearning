// Star (bookmark) button for anything. React islands use <Star>, static Astro markup uses
// <button class="star" data-star=… data-t=… data-h=…> and bindStaticStars() wires it up.
import { useEffect, useState, useSyncExternalStore } from 'react'
import { loadStars, starsNow, subscribeStars, toggleStar, setStars, type Star as StarRec } from '../lib/progress'

const EMPTY = new Map<string, StarRec>()
let version = 0
const bump = () => { version++ }
subscribeStars(bump)

/** all stars, re-renders on every change */
export function useStars(): Map<string, StarRec> {
  useEffect(() => { loadStars() }, [])
  useSyncExternalStore(subscribeStars, () => version, () => 0)
  return starsNow() ?? EMPTY
}

export function Star({ k, t, h, s, className = '', label }: { k: string; t: string; h: string; s?: string; className?: string; label?: string }) {
  const on = useStars().has(k)
  return (
    <button
      type="button"
      className={'star' + (on ? ' on' : '') + (className ? ' ' + className : '')}
      aria-pressed={on}
      aria-label={on ? 'Csillag levétele' : 'Csillagozás'}
      title={on ? 'Csillag levétele' : 'Csillagozás'}
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleStar({ key: k, t, h, s }) }}
    >
      <span aria-hidden="true">{on ? '★' : '☆'}</span>{label && <span className="star-label">{label}</span>}
    </button>
  )
}

/** star or unstar a whole group at once ("Mind csillagozása") */
export function StarAll({ items, on: onLabel, off: offLabel }: { items: Omit<StarRec, 'at'>[]; on: string; off: string }) {
  const stars = useStars()
  const all = items.length > 0 && items.every((it) => stars.has(it.key))
  const [busy, setBusy] = useState(false)
  return (
    <button type="button" className={'btn small' + (all ? '' : ' primary')} disabled={busy} onClick={async () => { setBusy(true); await setStars(items, !all); setBusy(false) }}>
      {all ? '☆ ' + offLabel : '★ ' + onLabel}
    </button>
  )
}
