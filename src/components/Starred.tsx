// Csillagos: everything the learner starred, by kind, with one-tap practice of the starred tasks.
import { useEffect, useMemo, useState } from 'react'
import katex from 'katex'
import '../lib/katexmacros'
import { Star, StarAll, useStars } from './Star'
import { STAR_KINDS, starKind, type StarKind } from '../lib/progress'
import { starredExIds, listExIds, type RList } from '../lib/starsel'
import { url, shuffle } from './data'
import type { SearchIndex } from '../lib/search'
import { MissEntry } from './Rontott'

const tex = (x: string) => x.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\$([^$]+)\$/g, (_, m) => katex.renderToString(m, { throwOnError: false }))
const PRACTICE = ['vizsgafeladat', 'zh-feladat', 'gyakorlo', 'kartya', 'tetel']

export default function Starred() {
  const stars = useStars()
  const [lists, setLists] = useState<RList[]>([])
  const [idx, setIdx] = useState<SearchIndex | null>(null)
  const [kind, setKind] = useState<StarKind | 'all'>('all')
  useEffect(() => { fetch(url('/data/lists.json')).then((r) => r.json()).then(setLists).catch(() => {}) }, [])
  const hasTopics = [...stars.keys()].some((k) => k.startsWith('t:'))
  useEffect(() => { if (hasTopics && !idx) fetch(url('/data/search.json')).then((r) => r.json()).then(setIdx) }, [hasTopics])

  const all = [...stars.values()].sort((a, b) => b.at - a.at)
  const counts = all.reduce((m, s) => m.set(starKind(s.key), (m.get(starKind(s.key)) ?? 0) + 1), new Map<StarKind, number>())
  const direct = useMemo(() => starredExIds(stars, lists), [stars, lists])
  // tasks of starred topics (not already starred), exam tasks first, at most 15 per run
  const fromTopics = useMemo(() => {
    if (!idx || !hasTopics) return []
    const topics = new Set([...stars.keys()].filter((k) => k.startsWith('t:')).map((k) => k.slice(2)))
    const recs = idx.records.filter((r) => PRACTICE.includes(r.k) && r.m.some((m) => topics.has(m)) && !direct.includes(r.i))
    const rank = (k: string) => PRACTICE.indexOf(k)
    return shuffle(recs).sort((a, b) => rank(a.k) - rank(b.k)).slice(0, 15).map((r) => r.i)
  }, [idx, stars, direct])
  const guidedCount = direct.filter((id) => id.startsWith('ik-v') || id.startsWith('ik-e')).length
  const shown = kind === 'all' ? all : all.filter((s) => starKind(s.key) === kind)

  return (
    <div className="starred">
      <h1>★ Csillagos</h1>
      <p className="muted">Bármit megcsillagozhatsz a ☆ jellel: feladatot, egyetlen kérdést, vizsgalapot, témát, leckét, képletet, fejezetet. Itt egy helyen gyakorolhatod őket. A csillagok a haladásoddal együtt mentődnek az Adataim oldalon.</p>

      <MissEntry />
      {lists.map((l) => (
        <div key={l.id} className="card section">
          <div className="title-row"><h3><a href={url('/lista/' + l.id + '/')}>{l.title}</a></h3></div>
          <p className="muted small">{l.intro} {listExIds(l).length} feladat {l.sheets.length} vizsgalapról.</p>
          <div className="st-actions">
            <a className="btn primary" href={url('/lista/' + l.id + '/')}>Lista megnyitása</a>
            <a className="btn" href={url('/jatszoter/#teljes-ik:@' + l.id)}>Vezetett végigjátszás</a>
            <StarAll items={l.sheets.map((s) => ({ key: `v:${l.code}/${s.id}`, t: s.title, h: `/lista/${l.id}/#${s.id}`, s: l.title }))} on="Mind a vizsgalap csillagozása" off="Vizsgalapok csillagjainak levétele" />
          </div>
        </div>
      ))}

      {all.length === 0 ? (
        <div className="st-empty card">Még nincs csillagod. Nyomd meg a ☆ jelet bárhol, és itt megjelenik.</div>
      ) : (
        <>
          <div className="st-actions">
            {direct.length > 0 && <a className="btn primary" href={url('/gyakorlas/?ids=' + direct.join(',') + '&t=' + encodeURIComponent('Csillagos feladatok'))}>Gyakorold a csillagos feladatokat ({direct.length})</a>}
            {guidedCount > 0 && <a className="btn" href={url('/jatszoter/#teljes-ik:@star')}>Vezetett módban ({guidedCount})</a>}
            {fromTopics.length > 0 && <a className="btn" href={url('/gyakorlas/?ids=' + fromTopics.join(',') + '&t=' + encodeURIComponent('Csillagos témák'))}>Vegyes feladatok a csillagos témákból</a>}
          </div>
          <div className="st-tabs" role="tablist">
            <button className={kind === 'all' ? 'on' : ''} onClick={() => setKind('all')}>Mind ({all.length})</button>
            {(Object.keys(STAR_KINDS) as StarKind[]).filter((k) => counts.get(k)).map((k) => (
              <button key={k} className={kind === k ? 'on' : ''} onClick={() => setKind(k)}>{STAR_KINDS[k]} ({counts.get(k)})</button>
            ))}
          </div>
          {(kind === 'all' ? (Object.keys(STAR_KINDS) as StarKind[]).filter((k) => counts.get(k)) : [kind]).map((k) => (
            <section key={k} className="section">
              {kind === 'all' && <h2>{STAR_KINDS[k]}</h2>}
              <ul className="st-list">
                {shown.filter((s) => starKind(s.key) === k).map((s) => (
                  <li key={s.key}>
                    <a href={url(s.h)}><span dangerouslySetInnerHTML={{ __html: tex(s.t) }} />{s.s && <span className="st-sub">{s.s}</span>}</a>
                    <Star k={s.key} t={s.t} h={s.h} s={s.s} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </>
      )}
    </div>
  )
}
