// Tudástár search: header box (instant results) and the full page with filter chips and a table view.
import { useEffect, useMemo, useRef, useState } from 'react'
import { search, type SearchIndex } from '../lib/search'
import { url, params } from './data'
import { Star, useStars } from './Star'
import { starredExIds, type RList } from '../lib/starsel'

let indexP: Promise<SearchIndex> | null = null
const loadIndex = () => (indexP ??= fetch(url('/data/search.json')).then((r) => r.json()))

const TIPUS: Record<string, string> = { lecke: 'Lecke', gyakorlo: 'Gyakorló', vizsgafeladat: 'Vizsgafeladat', 'zh-feladat': 'ZH-feladat', kartya: 'Gyors kérdés', tetel: 'Szóbeli tétel', kepletlap: 'Képlet' }
const COURSE_SHORT: Record<string, string> = { VITMAB05: 'Infokomm', VIHVAC03: 'EMT' }

const mark = (text: string, ws: string[]) => {
  if (!ws.length) return text
  const fold = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  const f = fold(text)
  const out: any[] = []
  let i = 0
  while (i < text.length) {
    let best = -1, len = 0
    for (const w of ws) {
      const j = f.indexOf(w, i)
      if (j >= 0 && (best < 0 || j < best)) { best = j; len = w.length }
    }
    if (best < 0) { out.push(text.slice(i)); break }
    out.push(text.slice(i, best), <mark key={best}>{text.slice(best, best + len)}</mark>)
    i = best + len
  }
  return out
}

export function SearchBox({ big }: { big?: boolean }) {
  const [q, setQ] = useState('')
  const [idx, setIdx] = useState<SearchIndex | null>(null)
  const [open, setOpen] = useState(false)
  const [sel, setSel] = useState(0)
  const ref = useRef<HTMLInputElement>(null)
  const nav = useRef(false)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = ['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)
      if ((e.key === '/' && !typing) || (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey))) {
        if (!big && document.querySelector('.searchbox.big')) return
        e.preventDefault()
        ref.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  const res = useMemo(() => (idx && q.trim().length >= 2 ? search(q, idx, [], 8) : null), [q, idx])
  const go = (h: string) => (location.href = url(h))
  return (
    <form className={'searchbox' + (big ? ' big' : '')} role="search" onSubmit={(e) => { e.preventDefault(); if (nav.current && res?.hits[sel]) go(idx!.records[res.hits[sel].idx].h); else go(`/kereses/?q=${encodeURIComponent(q)}`) }}>
      <span className="search-ico" aria-hidden="true">⌕</span>
      <input
        ref={ref}
        type="search"
        value={q}
        placeholder={big ? 'Mit keresel? pl. heterodin, tükörfrekvencia, kurzus:emt tipus:zh' : 'Keresés a Tudástárban…  /'}
        onFocus={() => { setOpen(true); loadIndex().then(setIdx) }}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        onChange={(e) => { setQ(e.target.value); setSel(0); nav.current = false }}
        onKeyDown={(e) => {
          if (!res) return
          if (e.key === 'ArrowDown') { e.preventDefault(); nav.current = true; setSel(Math.min(sel + 1, res.hits.length - 1)) }
          else if (e.key === 'ArrowUp') { e.preventDefault(); nav.current = true; setSel(Math.max(sel - 1, 0)) }
          else if (e.key !== 'Enter') nav.current = false
        }}
        aria-label="Keresés"
        autoComplete="off"
      />
      {open && res && (
        <div className="search-pop">
          {res.hits.length === 0 && <div className="muted pad">Nincs találat. Próbáld másképp, vagy nézd meg a <a href={url('/kereses/?q=' + encodeURIComponent(q))}>teljes keresést</a>.</div>}
          {res.hits.map((h, k) => {
            const r = idx!.records[h.idx]
            return (
              <a key={r.i} href={url(r.h)} className={'search-hit' + (k === sel ? ' sel' : '')} onMouseEnter={() => setSel(k)}>
                <span className={'chip tipus t-' + r.k}>{TIPUS[r.k] ?? r.k}</span>
                <span className="hit-title">{r.t}</span>
                <span className="muted small">{COURSE_SHORT[r.c] ?? r.c}{r.y ? ' · ' + r.y : ''}</span>
              </a>
            )
          })}
          {res.hits.length > 0 && <a className="search-all" href={url('/kereses/?q=' + encodeURIComponent(q))}>Összes találat és szűrők <kbd>Enter</kbd></a>}
        </div>
      )}
    </form>
  )
}

/** star key of a search record */
export const recStarKey = (r: { i: string; k: string }) => (r.k === 'lecke' ? 'l:' : r.k === 'kepletlap' ? 'k:' : 'f:') + r.i
const COURSE_NAME: Record<string, string> = { VITMAB05: 'Infokomm', VIHVAC03: 'EMT' }

const FACETS: [string, string][] = [['c', 'Kurzus'], ['f', 'Félév'], ['k', 'Típus'], ['t', 'Téma'], ['y', 'Év']]

export function SearchPage() {
  const [idx, setIdx] = useState<SearchIndex | null>(null)
  const [q, setQ] = useState('')
  const [chips, setChips] = useState<string[]>([])
  const [view, setView] = useState<'list' | 'table'>('list')
  const [sort, setSort] = useState<{ col: string; dir: 1 | -1 }>({ col: 'score', dir: -1 })
  const [page, setPage] = useState(0)
  const [onlyStar, setOnlyStar] = useState(false)
  const [lists, setLists] = useState<RList[]>([])
  const stars = useStars()
  useEffect(() => {
    const p = params()
    if (p.get('star') === '1') setOnlyStar(true)
    fetch(url('/data/lists.json')).then((r) => r.json()).then(setLists).catch(() => {})
    setQ(p.get('q') ?? '')
    setChips((p.get('f') ?? '').split(',').filter(Boolean))
    if (p.get('view') === 'table') setView('table')
    loadIndex().then(setIdx)
  }, [])
  useEffect(() => {
    const p = new URLSearchParams()
    if (q) p.set('q', q)
    if (chips.length) p.set('f', chips.join(','))
    if (view === 'table') p.set('view', 'table')
    if (onlyStar) p.set('star', '1')
    history.replaceState(null, '', '?' + p.toString())
    setPage(0)
  }, [q, chips, view, onlyStar])
  const starIds = useMemo(() => new Set(starredExIds(stars, lists)), [stars, lists])

  const res = useMemo(() => {
    if (!idx) return null
    const r = !q.trim() && !chips.length ? { hits: idx.records.map((_, n) => ({ idx: n, score: 0 })), used: [] as string[], unmatched: [] as string[] } : search(q, idx, chips, 100000)
    if (!onlyStar) return r
    // starred: the record itself, its task via a starred question or exam sheet, or one of its topics
    const isStar = (n: number) => { const x = idx.records[n]; return stars.has(recStarKey(x)) || starIds.has(x.i) || x.m.some((m) => stars.has('t:' + m)) }
    return { ...r, hits: r.hits.filter((h) => isStar(h.idx)) }
  }, [idx, q, chips, onlyStar, stars, starIds])

  const facets = useMemo(() => {
    if (!idx || !res) return {}
    const out: Record<string, Map<string, number>> = {}
    for (const h of res.hits) {
      const r = idx.records[h.idx]
      const keys = [`c:${r.c}`, `f:${r.f}`, `k:${r.k}`, ...r.m.map((m) => `t:${m}`), ...(r.y ? [`y:${r.y}`] : [])]
      for (const k of keys) {
        const f = k[0]
        ;(out[f] ??= new Map()).set(k, (out[f].get(k) ?? 0) + 1)
      }
    }
    return out
  }, [res, idx])

  if (!idx || !res) return <div className="loading">A Tudástár betöltése…</div>
  const name = (k: string) => idx.names[k] ?? (k.startsWith('y:') ? k.slice(2) : k.startsWith('f:') ? `${k.slice(2)}. félév` : k)
  const ws = q.split(/\s+/).filter((w) => w && !w.includes(':')).map((w) => w.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')).filter((w) => w.length > 2).map((w) => (w.length > 5 ? w.slice(0, -1) : w))
  const toggle = (k: string) => setChips(chips.includes(k) ? chips.filter((c) => c !== k) : [...chips, k])

  let hits = res.hits
  if (view === 'table' && sort.col !== 'score') {
    const get = (n: number) => { const r = idx.records[n] as any; return sort.col === 'm' ? r.m.map((m: string) => name('t:' + m)).join(', ') : String(r[sort.col] ?? '') }
    hits = [...hits].sort((a, b) => get(a.idx).localeCompare(get(b.idx), 'hu', { numeric: true }) * sort.dir)
  }
  const PER = view === 'table' ? 100 : 30
  const shown = hits.slice(page * PER, page * PER + PER)
  const th = (col: string, label: string) => (
    <th onClick={() => setSort({ col, dir: sort.col === col ? (-sort.dir as 1 | -1) : 1 })} className="sortable">
      {label} {sort.col === col ? (sort.dir === 1 ? '▲' : '▼') : ''}
    </th>
  )

  return (
    <div className="search-page">
      <div className="search-top">
        <input className="search-input big" type="search" autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Keresés: heterodin, tükörfrekvencia, lépésfeszültség, kurzus:infokomm tipus:vizsga ev:2024" />
        <div className="view-toggle">
          <button className={view === 'list' ? 'on' : ''} onClick={() => setView('list')}>Lista</button>
          <button className={view === 'table' ? 'on' : ''} onClick={() => setView('table')}>Táblázat</button>
        </div>
      </div>
      <div className="active-labels">
        <button className={'chip' + (onlyStar ? ' on' : '')} onClick={() => setOnlyStar(!onlyStar)}>★ Csak a csillagosak{onlyStar ? ' ✕' : ` (${stars.size})`}</button>
      </div>
      {(res.used.length > 0 || chips.length > 0) && (
        <div className="active-labels">
          {chips.map((k) => <button key={k} className="chip on" onClick={() => toggle(k)}>{name(k)} ✕</button>)}
          {res.used.filter((k) => !chips.includes(k)).slice(0, 8).map((k) => <span key={k} className="chip ghost" title="ezt a címkét ismertem fel">≈ {name(k)}</span>)}
        </div>
      )}
      <div className="search-layout">
        <aside className="facets">
          {FACETS.map(([f, label]) => {
            const m = facets[f]
            if (!m || !m.size) return null
            const items = [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, f === 't' ? 24 : 12)
            return (
              <div key={f} className="facet">
                <h4>{label}</h4>
                {items.map(([k, n]) => (
                  <div key={k} className="with-star">
                    <label className={'facet-item' + (chips.includes(k) ? ' on' : '')} style={{ flex: 1 }}>
                      <input type="checkbox" checked={chips.includes(k)} onChange={() => toggle(k)} /> {name(k)} <span className="muted">{n}</span>
                    </label>
                    {f === 't' && <Star className="sm" k={k} t={name(k)} h={'/gyakorlas/?skill=' + k.slice(2)} />}
                  </div>
                ))}
              </div>
            )
          })}
        </aside>
        <section className="results">
          <div className="muted small">{hits.length} találat{res.unmatched.length ? ` · szövegben keresve: ${res.unmatched.join(', ')}` : ''}</div>
          {view === 'list' ? (
            <ul className="result-list">
              {shown.map((h) => {
                const r = idx.records[h.idx]
                return (
                  <li key={r.i} className="result">
                    <div className="with-star"><a href={url(r.h)} className="result-title">{mark(r.t, ws)}</a><Star className="sm" k={recStarKey(r)} t={r.t} h={r.h} s={COURSE_NAME[r.c] + (r.y ? ', ' + r.y : '')} /></div>
                    <div className="result-meta">
                      <span className={'chip tipus t-' + r.k}>{TIPUS[r.k] ?? r.k}</span>
                      <span className="chip">{COURSE_SHORT[r.c] ?? r.c}</span>
                      <span className="chip">{r.f}. félév</span>
                      {r.y && <span className="chip">{r.y}</span>}
                      {r.m.map((m) => <button key={m} className="chip tema" onClick={() => toggle('t:' + m)}>{name('t:' + m)}</button>)}
                    </div>
                    <div className="result-snippet">{mark(r.s, ws)}</div>
                  </li>
                )
              })}
            </ul>
          ) : (
            <div className="table-wrap">
              <table className="db-table">
                <thead><tr>{th('t', 'Cím')}{th('k', 'Típus')}{th('c', 'Kurzus')}{th('f', 'Félév')}{th('m', 'Téma')}{th('y', 'Év')}</tr></thead>
                <tbody>
                  {shown.map((h) => {
                    const r = idx.records[h.idx]
                    return (
                      <tr key={r.i}>
                        <td><span className="with-star"><a href={url(r.h)}>{r.t}</a><Star className="sm" k={recStarKey(r)} t={r.t} h={r.h} s={COURSE_NAME[r.c] + (r.y ? ', ' + r.y : '')} /></span></td>
                        <td>{TIPUS[r.k] ?? r.k}</td>
                        <td>{COURSE_SHORT[r.c] ?? r.c}</td>
                        <td>{r.f}</td>
                        <td>{r.m.map((m) => name('t:' + m)).join(', ')}</td>
                        <td>{r.y ?? ''}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
          {hits.length > PER && (
            <div className="pager">
              <button className="btn small" disabled={page === 0} onClick={() => setPage(page - 1)}>‹ Előző</button>
              <span>{page + 1} / {Math.ceil(hits.length / PER)}</span>
              <button className="btn small" disabled={(page + 1) * PER >= hits.length} onClick={() => setPage(page + 1)}>Következő ›</button>
            </div>
          )}
          {hits.length > 0 && hits.length <= 40 && (
            <a className="btn" href={url('/gyakorlas/?ids=' + hits.filter((h) => !['lecke', 'kepletlap'].includes(idx.records[h.idx].k)).slice(0, 15).map((h) => idx.records[h.idx].i).join(',') + '&t=' + encodeURIComponent('Keresés: ' + q))}>Gyakorold ezeket egymás után</a>
          )}
        </section>
      </div>
    </div>
  )
}
