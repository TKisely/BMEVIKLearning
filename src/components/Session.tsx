// Practice sessions (Khan style): skill practice, unit test, daily review, custom lists, single exercise.
import { useEffect, useMemo, useState } from 'react'
import { Star } from './Star'
import { framed, closePractice } from './PracticeBtn'
import type { PracticeOf } from '../lib/practice'
import { Player, type RExercise, type Result } from './Player'
import { TaskBar } from './TaskBar'
import type { Progress } from '../lib/marks'
import { loadUnit, loadExercises, shuffle, params, getFast, setFast, url } from './data'
import { recordAttempt, applyPractice, applyMixed, lastAttempts, reviewSkills, LEVELS, LEVEL_CLASS, getSkills } from '../lib/progress'

interface Site {
  labels: Record<string, { name: string; course: string; unit?: string; units?: string[] }>
}

type Kind = 'skill' | 'unit' | 'review' | 'list' | 'single' | 'practice'
interface Plan {
  kind: Kind
  title: string
  back?: string
  items: RExercise[]
  /** which skill each item tests */
  skillOf: string[]
  lessons?: { id: string; t: string }[]
}

const PRACTICE_N = 5
/** every exercise with this topic, also those of other units */
const loadSkill = async (id: string, lab: Site['labels'][string]) => (await Promise.all((lab.units ?? [lab.unit!]).map((u) => loadUnit(lab.course, u)))).flat().filter((e) => e.tema.includes(id))

async function makePlan(site: Site): Promise<Plan | { error: string }> {
  const p = params()
  const labelNames = site.labels
  if (p.get('id')) {
    const [ex] = await loadExercises([p.get('id')!])
    if (!ex) return { error: 'Nincs ilyen feladat.' }
    return { kind: 'single', title: ex.title, back: `/kurzus/${ex.code}/${ex.unit}/`, items: [ex], skillOf: [ex.tema[0]] }
  }
  if (p.get('for')) {
    // practice for an exam task (or one of its questions): easy ones first, next round brings the ones not solved yet
    const id = p.get('for')!, step = p.get('step')
    const [ex] = await loadExercises([id])
    if (!ex) return { error: 'Nincs ilyen feladat.' }
    const all: Record<string, Omit<PracticeOf, 'lessons'> & { lessons: { id: string; t: string }[] }> = await fetch(url(`/data/practice/${ex.code}.json`)).then((r) => r.json())
    const pr = all[id]
    if (!pr) return { error: 'Ehhez nincs még gyakorló feladat.' }
    const ids = (step && pr.steps[step]) || pr.all
    const last = await lastAttempts(ids)
    const open = ids.filter((x) => !last[x]?.correct)
    const solved = ids.filter((x) => last[x]?.correct).sort((a, b) => last[a].at - last[b].at)
    const pick = new Set([...open, ...solved].slice(0, step ? 3 : PRACTICE_N))
    const items = await loadExercises(ids.filter((x) => pick.has(x)))
    const n = step ? ex.steps.findIndex((s) => s.id === step) + 1 : 0
    return { kind: 'practice', title: `Gyakorlás: ${ex.title}${n ? `, ${n}. kérdés` : ''}`, back: `/feladat/?id=${id}`, items, skillOf: items.map((e) => e.tema[0]), lessons: pr.lessons }
  }
  if (p.get('ids')) {
    const ids = p.get('ids')!.split(',')
    const items = await loadExercises(ids)
    return { kind: 'list', title: p.get('t') ?? 'Válogatott feladatok', items, skillOf: items.map((e) => e.tema[0]) }
  }
  if (p.get('skill')) {
    const skill = p.get('skill')!
    const lab = labelNames[skill]
    if (!lab?.unit) return { error: 'Ismeretlen témakör.' }
    const all = await loadSkill(skill, lab)
    const filt = p.get('tipus') ? all.filter((e) => e.tipus === p.get('tipus')) : all
    const last = await lastAttempts(filt.map((e) => e.id))
    // unseen first, then the ones missed last time, then the rest; short exercises are mixed in
    const unseen = shuffle(filt.filter((e) => !last[e.id]))
    const missed = shuffle(filt.filter((e) => last[e.id] && !last[e.id].correct))
    const rest = shuffle(filt.filter((e) => last[e.id]?.correct))
    const items = [...missed.slice(0, 2), ...unseen, ...missed.slice(2), ...rest].slice(0, PRACTICE_N)
    return { kind: 'skill', title: `Gyakorlás: ${lab.name}`, back: `/kurzus/${lab.course}/${lab.unit}/`, items, skillOf: items.map(() => skill) }
  }
  if (p.get('test')) {
    const [code, unit] = p.get('test')!.split('/')
    const all = await loadUnit(code, unit)
    const skills = [...new Set(all.map((e) => e.tema[0]))]
    const items: RExercise[] = []
    const skillOf: string[] = []
    for (const s of shuffle(skills).slice(0, 12)) {
      const pool = all.filter((e) => e.tema[0] === s && e.steps.length <= 4)
      const pick = shuffle(pool.length ? pool : all.filter((e) => e.tema[0] === s))[0]
      if (pick) { items.push(pick); skillOf.push(s) }
    }
    return { kind: 'unit', title: 'Egységteszt', back: `/kurzus/${code}/${unit}/`, items, skillOf }
  }
  if (p.has('review')) {
    const due = await reviewSkills(10)
    const items: RExercise[] = []
    const skillOf: string[] = []
    for (const s of due) {
      const lab = labelNames[s.id]
      if (!lab?.unit) continue
      const pool = await loadSkill(s.id, lab)
      const last = await lastAttempts(pool.map((e) => e.id))
      const pick = shuffle(pool).sort((a, b) => (last[a.id]?.at ?? 0) - (last[b.id]?.at ?? 0))[0]
      if (pick) { items.push(pick); skillOf.push(s.id) }
    }
    return { kind: 'review', title: 'Napi ismétlés', items, skillOf }
  }
  return { error: 'Válassz egy témakört a kurzusoldalon.' }
}

export default function Session({ site }: { site: Site }) {
  const [plan, setPlan] = useState<Plan | { error: string } | null>(null)
  const [i, setI] = useState(0)
  const [results, setResults] = useState<Result[]>([])
  const [summary, setSummary] = useState<Record<string, { from: number; to: number }> | null>(null)
  // marks of the questions, per task of the session
  const [prog, setProg] = useState<Record<number, Progress>>({})
  const [fast, setFastS] = useState(false)
  // Újrakezdés: remount the current exercise from its first step
  const [again, setAgain] = useState(0)
  const names = useMemo(() => Object.fromEntries(Object.entries(site.labels).map(([k, v]) => [k, v.name])), [site])

  useEffect(() => { setFastS(getFast()); makePlan(site).then(setPlan) }, [])

  useEffect(() => {
    if (!framed()) return
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') closePractice() }
    window.addEventListener('keydown', key); return () => window.removeEventListener('keydown', key)
  }, [])

  if (!plan) return <div className="loading">Betöltés…</div>
  if ('error' in plan) return <div className="empty">{plan.error} <a href={url('/')}>Kurzusok</a></div>
  if (!plan.items.length)
    return (
      <div className="empty">
        {plan.kind === 'review' ? 'Ma nincs esedékes ismétlés. Gyakorolj egy új témakört, és holnap itt lesz.' : 'Ehhez nincs még feladat.'}
        {plan.back && <> <a href={url(plan.back)}>Vissza</a></>}
      </div>
    )

  const done = async (r: Result) => {
    const ex = plan.items[i]
    await recordAttempt({ exId: ex.id, correct: r.correct, score: r.score, hints: r.hints, ms: r.ms, mode: plan.kind })
    const rs = [...results, r]
    setResults(rs)
    if (i + 1 < plan.items.length) { setI(i + 1); window.scrollTo({ top: 0 }) ; return }
    // session over: update mastery
    if (plan.kind === 'skill') {
      const skill = plan.skillOf[0]
      const ch = await applyPractice(skill, rs.filter((x) => x.correct).length, rs.length)
      setSummary({ [skill]: ch })
    } else if (plan.kind === 'unit' || plan.kind === 'review') {
      const per: Record<string, boolean> = {}
      plan.skillOf.forEach((s, k) => (per[s] = (per[s] ?? true) && rs[k].correct))
      setSummary(await applyMixed(per))
    } else setSummary({})
    setI(i + 1)
  }

  /** the same session again: every task, or only those not right on the first try */
  const replay = (onlyWrong: boolean) => {
    const keep = plan.items.map((_, k) => k).filter((k) => !onlyWrong || !results[k]?.correct)
    setPlan({ ...plan, items: keep.map((k) => plan.items[k]), skillOf: keep.map((k) => plan.skillOf[k]) })
    setResults([]); setProg({}); setSummary(null); setI(0); setAgain((x) => x + 1)
    window.scrollTo({ top: 0 })
  }

  if (i >= plan.items.length) {
    const ok = results.filter((r) => r.correct).length
    return (
      <div className="session-end card">
        <h2>{ok === results.length ? 'Hibátlan!' : 'Kész'}</h2>
        <p className="big-score">{ok} / {results.length} feladat elsőre, tipp nélkül</p>
        {summary && Object.keys(summary).length > 0 && (
          <ul className="level-changes">
            {Object.entries(summary).map(([s, c]) => (
              <li key={s}>
                <span className="skill-name">{names[s] ?? s}</span>
                <span className={'lvl ' + LEVEL_CLASS[c.from]}>{LEVELS[c.from]}</span> → <span className={'lvl ' + LEVEL_CLASS[c.to]}>{LEVELS[c.to]}</span>
              </li>
            ))}
          </ul>
        )}
        <div className="actions">
          {ok < results.length && <button className="btn primary" onClick={() => replay(true)}>↻ Próbáld újra a hibásakat ({results.length - ok})</button>}
          <button className="btn" onClick={() => replay(false)}>↺ Újrakezdés</button>
          {(plan.kind === 'skill' || plan.kind === 'practice') && <button className={'btn' + (ok === results.length ? ' primary' : '')} onClick={() => location.reload()}>Új kör</button>}
          {plan.kind === 'practice' && framed() ? <button className="btn" onClick={closePractice}>Vissza a vizsgafeladathoz</button>
            : plan.back && <a className="btn" href={url(plan.back)}>{plan.kind === 'practice' ? 'Vissza a vizsgafeladathoz' : 'Vissza az egységhez'}</a>}
          <a className="btn ghost" href={url('/ismetles/')}>Napi ismétlés</a>
        </div>
      </div>
    )
  }

  const ex = plan.items[i]
  return (
    <div className="session">
      <div className="session-bar">
        <div className="session-title">{plan.title}{plan.kind === 'skill' && plan.skillOf[0] && <Star className="sm" k={'t:' + plan.skillOf[0]} t={plan.title.replace('Gyakorlás: ', '')} h={'/gyakorlas/?skill=' + plan.skillOf[0]} />}</div>
        <TaskBar tasks={plan.items.map((e, k) => prog[k]?.marks ?? e.steps.map(() => ''))} at={i} now={prog[i]} />
        <button type="button" className="restart-btn" onClick={() => { setAgain((x) => x + 1); window.scrollTo({ top: 0 }) }} title="Ez a feladat elölről, üres válaszokkal">↺ Újrakezdés</button>
        <label className="fast-toggle" title="Többlépéses feladatnál rögtön a végeredményt kérdezi">
          <input type="checkbox" checked={fast} onChange={(e) => { setFast(e.target.checked); setFastS(e.target.checked) }} /> Gyors mód
        </label>
      </div>
      {i === 0 && !!plan.lessons?.length && <p className="practice-lessons">Ha előbb átnéznéd az elméletet: {plan.lessons.map((l, k) => <span key={l.id}>{k > 0 && ', '}<a href={url(`/lecke/${l.id}/`)}>{l.t}</a></span>)}</p>}
      <Player key={ex.id + i + (fast ? 'f' : '') + again} ex={ex} labelNames={names} onDone={done} onProgress={(p) => setProg((x) => ({ ...x, [i]: p }))} autoFast={fast} />
      <p className="tb-key"><i className="ok" /> elsőre jó <i className="help" /> tippel vagy javítva <i className="miss" /> megmutatva. A kész feladat színe az elsőre jó válaszok aránya: 100% zöld, 70% sárga, 40% alatt piros.</p>
      <p className="kbd-help">Billentyűk: <kbd>1</kbd>–<kbd>4</kbd> választás · <kbd>Enter</kbd> ellenőrzés és tovább · <kbd>H</kbd> tipp · <kbd>M</kbd> megoldás · rossz válasz után csak írd át és <kbd>Enter</kbd></p>
    </div>
  )
}

/** mastery squares for a list of skills, live from IndexedDB */
export function SkillBoard({ skills, course, unit }: { skills: { id: string; name: string; count: number }[]; course: string; unit: string }) {
  const [st, setSt] = useState<Record<string, { level: number }>>({})
  useEffect(() => {
    const load = () => getSkills(skills.map((s) => s.id)).then(setSt)
    load()
    window.addEventListener('progress-changed', load)
    return () => window.removeEventListener('progress-changed', load)
  }, [])
  const pts = skills.reduce((a, s) => a + [0, 0, 50, 80, 100][st[s.id]?.level ?? 0], 0)
  return (
    <div className="skillboard">
      <div className="mastery-head">
        <div className="mastery-squares">{skills.map((s) => <span key={s.id} className={'sq ' + LEVEL_CLASS[st[s.id]?.level ?? 0]} title={`${s.name}: ${LEVELS[st[s.id]?.level ?? 0]}`} />)}</div>
        <div className="mastery-pct">{skills.length ? Math.round(pts / skills.length) : 0}% elsajátítva</div>
      </div>
      <ul className="skills">
        {skills.map((s) => {
          const l = st[s.id]?.level ?? 0
          return (
            <li key={s.id} className="skill-row">
              <span className={'sq ' + LEVEL_CLASS[l]} />
              <span className="skill-name">{s.name} <Star className="sm" k={'t:' + s.id} t={s.name} h={`/gyakorlas/?skill=${s.id}`} s={course === 'VITMAB05' ? 'Infokomm' : course === 'VIHVAC03' ? 'EMT' : course} /></span>
              <span className={'lvl ' + LEVEL_CLASS[l]}>{LEVELS[l]}</span>
              <span className="muted small">{s.count} feladat</span>
              <a className="btn small primary" href={url(`/gyakorlas/?skill=${s.id}`)}>Gyakorlás</a>
            </li>
          )
        })}
      </ul>
      <div className="legend">
        {LEVELS.map((n, k) => <span key={n}><span className={'sq ' + LEVEL_CLASS[k]} /> {n}</span>)}
      </div>
      <a className="btn big unit-test" href={url(`/gyakorlas/?test=${course}/${unit}`)}>Egységteszt: emeld Mesterire a témákat</a>
    </div>
  )
}
