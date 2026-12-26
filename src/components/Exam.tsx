// Mock exam ("Vizsga-boss"): timed, no feedback until the end, drawn fresh from the course's past exam tasks.
import { PracticeBtn } from './PracticeBtn'
import { useEffect, useMemo, useState } from 'react'
import { Player, type RExercise, type Result } from './Player'
import { loadUnit, shuffle, params, url, exIndex } from './data'
import { TaskBar } from './TaskBar'
import type { Progress } from '../lib/marks'
import { useStars } from './Star'
import { starredExIds, type RList } from '../lib/starsel'
import { recordAttempt, applyMixed } from '../lib/progress'

interface CourseLite { code: string; name: string; units: { id: string }[] }
const BLUEPRINT: Record<string, { n: number; min: number; pools: string[][]; name: string }> = {
  VITMAB05: { n: 8, min: 90, pools: [['vizsgafeladat'], ['gyakorlo']], name: 'Írásbeli vizsga: 8 számolós feladat, 90 perc' },
  VIHVAC03: { n: 4, min: 90, pools: [['zh-feladat'], ['gyakorlo']], name: 'NagyZH-szimuláció: 4 feladat, 90 perc' },
}
const grade = (p: number) => (p >= 0.85 ? 5 : p >= 0.7 ? 4 : p >= 0.55 ? 3 : p >= 0.4 ? 2 : 1)

export default function Exam({ courses }: { courses: CourseLite[] }) {
  const [code, setCode] = useState<string | null>(null)
  const [items, setItems] = useState<RExercise[] | null>(null)
  const [i, setI] = useState(0)
  const [res, setRes] = useState<(Result | null)[]>([])
  const [prog, setProg] = useState<Record<number, Progress>>({})
  const [end, setEnd] = useState<number>(0)
  const [now, setNow] = useState(Date.now())
  const [done, setDone] = useState(false)
  const [mins, setMins] = useState(0)
  const [starMode, setStarMode] = useState(false)
  const [msg, setMsg] = useState('')
  const stars = useStars()
  const [lists, setLists] = useState<RList[]>([])
  const [ix, setIx] = useState<Record<string, [string, string]>>({})
  useEffect(() => { fetch(url('/data/lists.json')).then((r) => r.json()).then(setLists).catch(() => {}); exIndex().then(setIx) }, [])
  // directly starred tasks per course (task, question, exam sheet); starred topics only fill up at start
  const starCount = useMemo(() => {
    const out: Record<string, number> = {}
    for (const id of starredExIds(stars, lists)) if (ix[id]) out[ix[id][0]] = (out[ix[id][0]] ?? 0) + 1
    return out
  }, [stars, lists, ix])
  const topicStars = [...stars.keys()].filter((k) => k.startsWith('t:')).map((k) => k.slice(2))
  useEffect(() => { const c = params().get('c'); if (c) setCode(c) }, [])
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t) }, [])
  useEffect(() => { if (items && !done && end && now > end) finish(res) }, [now])

  const start = async (c: string, fromStars = false) => {
    const course = courses.find((x) => x.code === c)!
    const bp = BLUEPRINT[c] ?? { n: 6, min: 60, pools: [['vizsgafeladat', 'zh-feladat'], ['gyakorlo']], name: 'Próbavizsga' }
    let all = (await Promise.all(course.units.map((u) => loadUnit(c, u.id)))).flat()
    if (fromStars) {
      // starred tasks first, then exam-like tasks of starred topics fill the sheet up
      const direct = new Set(starredExIds(stars, lists))
      const mine = all.filter((e) => direct.has(e.id))
      const byTopic = all.filter((e) => !direct.has(e.id) && e.tema.some((t) => topicStars.includes(t)) && bp.pools.flat().includes(e.tipus) && e.steps.length >= 2)
      const pick = [...shuffle(mine), ...shuffle(byTopic)].slice(0, bp.n)
      if (!pick.length) { setMsg('Ebben a kurzusban még nincs csillagos feladat vagy téma.'); return }
      setMsg('')
      setStarMode(true)
      setItems(pick)
      setRes(pick.map(() => null))
      setI(0)
      const m = Math.max(10, Math.round((bp.min * pick.length) / bp.n))
      setMins(m)
      setEnd(Date.now() + m * 60000)
      setDone(false)
      return
    }
    setStarMode(false)
    setMins(bp.min)
    const picked: RExercise[] = []
    const usedUnits = new Set<string>()
    for (const pool of bp.pools) {
      // spread across units: one per unit first, then fill
      const cand = shuffle(all.filter((e) => pool.includes(e.tipus) && e.steps.length >= 2 && !picked.includes(e)))
      for (const e of cand) if (picked.length < bp.n && !usedUnits.has(e.unit)) { picked.push(e); usedUnits.add(e.unit) }
      for (const e of cand) if (picked.length < bp.n && !picked.includes(e)) picked.push(e)
    }
    setItems(picked)
    setRes(picked.map(() => null))
    setI(0)
    setEnd(Date.now() + bp.min * 60000)
    setDone(false)
  }

  /** the same exam again with these tasks, time scaled to their share of the sheet */
  const retake = (list: RExercise[]) => {
    const m = Math.max(10, Math.round((mins * list.length) / Math.max(1, items!.length)))
    setItems(list); setRes(list.map(() => null)); setI(0); setMins(m); setEnd(Date.now() + m * 60000); setDone(false)
    window.scrollTo({ top: 0 })
  }

  const finish = async (rs: (Result | null)[]) => {
    if (done || !items) return
    setDone(true)
    const per: Record<string, boolean> = {}
    for (let k = 0; k < items.length; k++) {
      const r = rs[k]
      await recordAttempt({ exId: items[k].id, correct: !!r?.correct, score: r?.score ?? 0, hints: 0, ms: r?.ms ?? 0, mode: 'exam' })
      per[items[k].tema[0]] = (per[items[k].tema[0]] ?? true) && !!r?.correct
    }
    await applyMixed(per)
  }

  const total = useMemo(() => (items ? items.reduce((a, e) => a + e.steps.length, 0) : 0), [items])

  if (!items)
    return (
      <div className="exam-pick">
        {msg && <p className="notice">{msg}</p>}
        {courses.map((c) => (
          <div key={c.code} className="card exam-card">
            <h3>{c.name}</h3>
            <p>{BLUEPRINT[c.code]?.name ?? 'Próbavizsga'}</p>
            <p className="muted small">Minden alkalommal új sor a régi vizsga- és ZH-feladatokból. Visszajelzés csak a végén, mint a valódi vizsgán.</p>
            <div className="actions">
              <button className={'btn primary' + (code === c.code ? ' pulse' : '')} onClick={() => start(c.code)}>Indítás</button>
              {(starCount[c.code] || topicStars.some((t) => t.startsWith(c.code === 'VITMAB05' ? 'ik-' : 'emt-'))) ? (
                <button className="btn" onClick={() => start(c.code, true)}>★ Csak a csillagosakból{starCount[c.code] ? ` (${Math.min(starCount[c.code], BLUEPRINT[c.code]?.n ?? 6)} feladat)` : ''}</button>
              ) : <span className="muted small">Csillagozz feladatokat vagy témákat, és csak azokból is kérhetsz próbavizsgát.</span>}
            </div>
          </div>
        ))}
      </div>
    )

  const left = Math.max(0, end - now)
  const mm = Math.floor(left / 60000), ss = Math.floor((left % 60000) / 1000)

  if (done) {
    const pts = items.reduce((a, e, k) => a + (res[k]?.firstTry.filter(Boolean).length ?? 0), 0)
    const p = pts / Math.max(1, total)
    const bad = items.filter((_, k) => !res[k]?.correct)
    return (
      <div className="card exam-result">
        <h2>Eredmény: {Math.round(p * 100)}% · jegy: {grade(p)}</h2>
        <p className="muted">{pts} / {total} részpont (minden lépés egy pont). Ponthatárok: 40% elégséges, 55% közepes, 70% jó, 85% jeles (becslés, a valódi vizsgán eltérhet).</p>
        <ol className="exam-review">
          {items.map((e, k) => (
            <li key={e.id}>
              <a href={url(`/feladat/?id=${e.id}`)}>{e.title}</a> <PracticeBtn id={e.id} tipus={e.tipus} className="sm" />
              <span className="exam-pts">{res[k] ? `${res[k]!.firstTry.filter(Boolean).length}/${e.steps.length}` : 'kihagyva'}</span>
            </li>
          ))}
        </ol>
        <p className="small">A rontott témák bekerültek a napi ismétlésbe.</p>
        <div className="actions">
          {bad.length > 0 && <button className="btn primary" onClick={() => retake(bad)}>↻ Próbáld újra a hibásakat ({bad.length} feladat)</button>}
          <button className="btn" onClick={() => retake(items)}>↺ Újrakezdés (ugyanez a sor)</button>
          <button className={'btn' + (bad.length ? '' : ' primary')} onClick={() => setItems(null)}>Új próbavizsga</button>
          <a className="btn" href={url('/ismetles/')}>Napi ismétlés</a>
        </div>
      </div>
    )
  }

  const ex = items[i]
  return (
    <div className="exam">
      <div className="session-bar exam-bar">
        <div className="session-title">{starMode ? '★ Csillagos próbavizsga' : 'Próbavizsga'} · {mins} perc</div>
        <TaskBar tasks={items.map((e, k) => (k < i && !res[k] ? e.steps.map(() => 'skip') : prog[k]?.marks ?? e.steps.map(() => '')))} at={i} now={prog[i]} />
        <div className={'timer' + (left < 300000 ? ' warn' : '')}>{mm}:{String(ss).padStart(2, '0')}</div>
        <button className="btn small" onClick={() => { const r = [...res]; setRes(r); i + 1 < items.length ? setI(i + 1) : finish(r) }}>Kihagyom</button>
        <button className="btn small bad" onClick={() => finish(res)}>Beadom</button>
      </div>
      <Player key={ex.id} ex={ex} exam onProgress={(p) => setProg((x) => ({ ...x, [i]: p }))} onDone={(r) => { const rs = [...res]; rs[i] = r; setRes(rs); if (i + 1 < items.length) { setI(i + 1); window.scrollTo({ top: 0 }) } else finish(rs) }} />
    </div>
  )
}
