// Gyakran rontott: questions missed at the first try at least twice, collected automatically,
// with a filter for the starred ones and one-tap practice of just those questions.
import { useEffect, useMemo, useState } from 'react'
import katex from 'katex'
import '../lib/katexmacros'
import { Star, useStars } from './Star'
import { getMisses, forgetMiss, CLEAR_STREAK, MISS_MIN, type Miss } from '../lib/progress'
import { starredExIds, type RList } from '../lib/starsel'
import { url } from './data'

const tex = (x: string) => x.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\$([^$]+)\$/g, (_, m) => katex.renderToString(m, { throwOnError: false }))
const exOf = (m: Miss) => m.key.slice(2).split('/')[0]
const isGuided = (id: string) => id.startsWith('ik-v') || id.startsWith('ik-e')

export function useMisses(): Miss[] | null {
  const [m, setM] = useState<Miss[] | null>(null)
  useEffect(() => {
    const load = () => getMisses().then(setM).catch(() => setM([]))
    load()
    window.addEventListener('misses-changed', load)
    window.addEventListener('progress-changed', load)
    return () => { window.removeEventListener('misses-changed', load); window.removeEventListener('progress-changed', load) }
  }, [])
  return m
}

/** small entry card for other pages (Napi ismétlés, Csillagos) */
export function MissEntry() {
  const m = useMisses()
  if (!m) return null
  return (
    <div className="card section">
      <h2>Gyakran rontott kérdések</h2>
      <p className="muted">{m.length ? `${m.length} kérdés ment legalább ${MISS_MIN}× rosszul elsőre. Csak ezeket gyakorolod, és két jó válasz után lekerülnek.` : `Ami ${MISS_MIN}× nem megy elsőre, az magától ide kerül.`}</p>
      {m.length > 0 && <a className="btn primary" href={url('/rontott/')}>Megnyitás ({m.length})</a>}
    </div>
  )
}

export default function Rontott() {
  const misses = useMisses()
  const stars = useStars()
  const [lists, setLists] = useState<RList[]>([])
  const [onlyStar, setOnlyStar] = useState(() => typeof location !== 'undefined' && location.search.includes('csillag'))
  useEffect(() => { fetch(url('/data/lists.json')).then((r) => r.json()).then(setLists).catch(() => {}) }, [])
  const starTasks = useMemo(() => new Set(starredExIds(stars, lists)), [stars, lists])
  if (!misses) return <p className="muted">Betöltés…</p>
  const isStarred = (m: Miss) => stars.has(m.key) || starTasks.has(exOf(m))
  const nStar = misses.filter(isStarred).length
  const shown = onlyStar ? misses.filter(isStarred) : misses
  const guided = shown.filter((m) => isGuided(exOf(m)))
  const other = [...new Set(shown.filter((m) => !isGuided(exOf(m))).map(exOf))]
  return (
    <div>
      <h1>Gyakran rontott kérdések</h1>
      <p className="muted">Magától gyűlik: ami legalább {MISS_MIN}× nem ment elsőre (a segítség kérése is rontásnak számít), az ide kerül. Ha utána {CLEAR_STREAK}× egymás után elsőre jól válaszolsz, lekerül. A csillag a saját döntésed, ez a lista automatikus, a szűrővel a kettő metszetét látod.</p>
      <div className="st-tabs">
        <button className={onlyStar ? '' : 'on'} onClick={() => setOnlyStar(false)}>Mind ({misses.length})</button>
        <button className={onlyStar ? 'on' : ''} onClick={() => setOnlyStar(true)}>★ Csak a csillagosak ({nStar})</button>
      </div>
      {shown.length > 0 && (
        <div className="st-actions">
          {guided.length > 0 && <a className="btn primary" href={url('/jatszoter/#teljes-ik:@rontott' + (onlyStar ? '-csillag' : ''))}>Gyakorold csak a rontott kérdéseket ({guided.length})</a>}
          {other.length > 0 && <a className="btn" href={url('/gyakorlas/?ids=' + other.join(',') + '&t=' + encodeURIComponent('Gyakran rontott'))}>A többi feladat egészben ({other.length})</a>}
        </div>
      )}
      {shown.length === 0 ? (
        <div className="st-empty card">{onlyStar ? 'A gyakran rontott kérdések között nincs csillagos.' : `Még nincs gyakran rontott kérdés. Ami ${MISS_MIN}× nem megy elsőre, az magától ide kerül.`}</div>
      ) : (
        <ul className="st-list">
          {shown.map((m) => (
            <li key={m.key}>
              <a href={url(m.h)}>
                <span dangerouslySetInnerHTML={{ __html: tex(m.t) }} />
                <span className="st-sub">{m.wrong}× rontott{m.streak ? `, azóta ${m.streak} jó, még ${CLEAR_STREAK - m.streak} és lekerül` : ''}</span>
              </a>
              <button className="btn small" title="Levétel a listáról" onClick={() => forgetMiss(m.key)}>Már megy</button>
              <Star k={m.key} t={m.t} h={m.h} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
