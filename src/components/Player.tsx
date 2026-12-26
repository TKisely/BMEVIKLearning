// Exercise player: one exercise, step by step, with instant feedback, hints and keyboard shortcuts.
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Html, NumberInput, ChoiceInput, TermInput, FormulaInput, Practice, active } from './inputs'
import katex from 'katex'
import '../lib/katexmacros'
import { Star } from './Star'
import { PracticeBtn } from './PracticeBtn'
import { recordQuestion } from '../lib/progress'
import { progressOf, firstTry as onFirst, type Progress } from '../lib/marks'
import { TaskBar } from './TaskBar'
import { FormulaFirst, filledFormula, CalcBox, calcAnswer, WordFormula, explainFor } from './Guided'
import { unitOf, inForm } from '../lib/guided'
import { naturalOrder, parseNumber, numberMatches, numberDiagnosis, termMatches, formulaEquivalent, formatNumber, exprToTex } from '../lib/answer'

export interface RStep {
  id: string
  prompt: string
  hints: string[]
  answer: any
  mistakes?: { when: any; msg: string }[]
  explain: string
  /** formula and substitution tiles for number answers (built from the explain) */
  guide?: any
}
export interface RExercise {
  id: string
  title: string
  code: string
  unit: string
  tipus: string
  tema: string[]
  ev?: string
  statement: string
  start: string
  summary: string
  practice?: { h: string; t: string; note?: string }[]
  steps: RStep[]
}
export interface Result {
  correct: boolean
  score: number
  hints: number
  ms: number
  /** per step: right at first try without hints */
  firstTry: boolean[]
}

type Status = 'open' | 'right' | 'wrong' | 'shown'
interface StepState {
  text: string
  picked: number[]
  tries: number
  hints: number
  status: Status
  feedback?: string
  self?: 'show' | 1 | 2 | 3
  skipped?: boolean
}
const fresh = (): StepState => ({ text: '', picked: [], tries: 0, hints: 0, status: 'open' })

export function check(step: RStep, st: StepState): { ok: boolean | null; msg?: string; parsed?: string } {
  const a = step.answer
  switch (a.kind) {
    case 'number': {
      const p = parseNumber(st.text, a.unit)
      if (!p) return { ok: null, msg: 'Ezt nem tudom számként értelmezni. Írj számot (vessző vagy pont is jó), vagy egy műveletet.' }
      if (numberMatches(p.value, a)) return { ok: true, parsed: p.shown }
      for (const m of step.mistakes ?? []) if (m.when.kind === 'number' && numberMatches(p.value, { ...m.when, tol: m.when.tol ?? 0.005 })) return { ok: false, msg: m.msg, parsed: p.shown }
      const d = numberDiagnosis(p.value, a.value)
      return { ok: false, msg: d ? `Nem jó (${p.shown}): ${d}.` : `Nem jó, ${p.shown} jött ki.`, parsed: p.shown }
    }
    case 'choice': {
      const o = a.options[st.picked[0]]
      if (!o) return { ok: null, msg: 'Válassz egyet (1–' + a.options.length + ').' }
      return o.correct ? { ok: true } : { ok: false, msg: o.why }
    }
    case 'multi': {
      const want = a.options.map((o: any, i: number) => (o.correct ? i : -1)).filter((i: number) => i >= 0)
      const miss = want.filter((i: number) => !st.picked.includes(i)).length
      const extra = st.picked.filter((i) => !want.includes(i)).length
      if (!st.picked.length) return { ok: null, msg: a.boxes ? 'Még nincs X egyik négyzetben sem.' : 'Jelöld ki az összes helyeset, aztán Enter.' }
      if (!miss && !extra) return { ok: true }
      const count = [miss && `${miss} hiányzik`, extra && `${extra} fölösleges`].filter(Boolean).join(', ') + '.'
      // a note written for exactly this set of picks, otherwise the reason of the first wrong pick
      const texts = st.picked.map((i) => a.options[i].text).sort().join('|')
      const note = (step.mistakes ?? []).find((m) => m.when.options?.map((o: any) => o.text).sort().join('|') === texts)?.msg
        ?? st.picked.map((i) => a.options[i]).find((o: any) => !o.correct && o.why)?.why
      return { ok: false, msg: note ? `${count} ${note}` : count }
    }
    case 'term': {
      if (!st.text.trim()) return { ok: null, msg: 'Válassz vagy írj be valamit.' }
      if (termMatches(st.text, a.accept)) return { ok: true }
      for (const m of step.mistakes ?? []) if (m.when.kind === 'term' && termMatches(st.text, m.when.accept)) return { ok: false, msg: m.msg }
      return { ok: false, msg: 'Nem ez a keresett fogalom.' }
    }
    case 'formula': {
      if (!st.text.trim()) return { ok: null, msg: 'Rakd össze a képletet a csempékből vagy írd be.' }
      const ok = formulaEquivalent(st.text, a.expr, a.vars)
      if (ok === null) return { ok: null, msg: 'Ezt a képletet nem tudom értelmezni. Nézd meg a zárójeleket és a szorzásjeleket.' }
      if (ok) return { ok: true }
      for (const m of step.mistakes ?? []) if (m.when.kind === 'formula' && formulaEquivalent(st.text, m.when.expr, m.when.vars ?? a.vars)) return { ok: false, msg: m.msg }
      return { ok: false, msg: 'Ez nem egyezik a helyes összefüggéssel (véletlen értékekkel ellenőriztem).' }
    }
    case 'self':
      return st.self === 1 ? { ok: true } : { ok: false, msg: st.self === 2 ? 'Részben ment: nézd át a választ, később visszajön.' : 'Semmi gond, nézd át, később visszajön.' }
  }
  return { ok: null }
}

/** what the step looks like when it is solved: "Mutasd a megoldást" replaces the learner's own marks with this */
export function solved(step: RStep): Pick<StepState, 'text' | 'picked'> {
  const a = step.answer
  switch (a.kind) {
    case 'choice':
    case 'multi': return { text: '', picked: a.options.flatMap((o: any, i: number) => (o.correct ? [i] : [])) }
    case 'term': return { text: a.choices?.find((c: string) => termMatches(c, a.accept)) ?? solutionText(a), picked: [] }
    case 'formula': return { text: a.expr, picked: [] }
    case 'number': return { text: solutionText(a), picked: [] }
    default: return { text: '', picked: [] }
  }
}

export function solutionText(a: any): string {
  switch (a.kind) {
    case 'number': return `${formatNumber(a.value)}${a.unit ? ' ' + a.unit : ''}`
    case 'term': return a.display ?? a.accept[0]
    case 'formula': return katex.renderToString(a.tex ?? exprToTex(a.expr, a.symTex), { throwOnError: false })
    default: return ''
  }
}

/** display order of a choice step's options: shuffled, "Egyik sem / Mindkettő / Mindegyik" style answers stay last */
const LAST = /^(?:<[^>]+>)*\s*(egyik sem|semelyik|mindkett|mindegyik|mindegy|mindh[aá]rom)/i
function shuffleOrder(step: RStep): number[] {
  const a = step.answer as any
  if (a.kind !== 'choice' && a.kind !== 'multi') return []
  const idx = a.options.map((_: any, k: number) => k)
  if (naturalOrder(a.options.map((o: any) => o.text))) return idx
  const tail = idx.filter((k: number) => LAST.test(a.options[k].html))
  const head = idx.filter((k: number) => !tail.includes(k))
  for (let i = head.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [head[i], head[j]] = [head[j], head[i]] }
  return [...head, ...tail]
}

const TIPUS_NAME: Record<string, string> = { lecke: 'Lecke', gyakorlo: 'Gyakorló feladat', vizsgafeladat: 'Vizsgafeladat', 'zh-feladat': 'ZH-feladat', kartya: 'Gyors kérdés', tetel: 'Szóbeli tétel', kepletlap: 'Képlet' }

export function Player({ ex, onDone, onProgress, labelNames, exam, autoFast, embedded }: { ex: RExercise; onProgress?: (p: Progress) => void; onDone?: (r: Result) => void; labelNames?: Record<string, string>; exam?: boolean; autoFast?: boolean; embedded?: boolean }) {
  const [cur, setCur] = useState(0)
  const [steps, setSteps] = useState<StepState[]>(() => ex.steps.map(fresh))
  const [showStart, setShowStart] = useState(false)
  const [finished, setFinished] = useState(false)
  // steps whose formula / substitution tiles are done (or skipped)
  // 'tiles' = formula and substitution done (calculator gets the expression), 'skip' = skipped
  const [preDone, setPreDone] = useState<Record<number, 'tiles' | 'skip'>>({})
  // the correct form of the formula the learner built, per step (-1 = main form)
  const [formOf, setFormOf] = useState<Record<number, number>>({})
  // "Próbáld újra": only these steps are played again, the others stay as answered
  const [redo, setRedo] = useState<number[] | null>(null)
  // shuffled option order per step (display index -> option index), new on every start
  const [ord, setOrd] = useState<number[][]>(() => ex.steps.map(shuffleOrder))
  // the first full attempt is what counts for progress, retries are practice
  const firstRes = useRef<Result | null>(null)
  const gOf = (i: number) => (steps.length && ex.steps[i]?.guide ? inForm(ex.steps[i].guide, formOf[i] ?? -1) : undefined)
  const t0 = useRef(Date.now())
  const root = useRef<HTMLDivElement>(null)

  // layout effect runs before the inputs' focus effects
  useLayoutEffect(() => { if (!embedded) active.el = root.current }, [ex.id])
  useEffect(() => {
    setCur(autoFast && ex.steps.length > 2 ? ex.steps.length - 1 : 0)
    setSteps(ex.steps.map((_, i) => (autoFast && ex.steps.length > 2 && i < ex.steps.length - 1 ? { ...fresh(), skipped: true } : fresh())))
    setFinished(false)
    setPreDone({})
    setFormOf({})
    setShowStart(false)
    setRedo(null)
    setOrd(ex.steps.map(shuffleOrder))
    firstRes.current = null
    t0.current = Date.now()
  }, [ex.id])

  // where the learner is inside the task: the page's progress bar shows it (a lesson's inline task has its own bar)
  const prog = useMemo(() => progressOf(steps, cur, finished, !!exam, ex.steps.map((s) => s.answer.kind === 'self')), [steps, cur, finished, exam, ex])
  useEffect(() => onProgress?.(prog), [prog])

  const step = ex.steps[cur]
  const st = steps[cur] ?? fresh()
  const set = (patch: Partial<StepState>, i = cur) => setSteps((s) => s.map((x, j) => (j === i ? { ...x, ...patch } : x)))
  const resolved = st.status === 'right' || st.status === 'shown' || (exam && st.status === 'wrong')
  const tiles = (i: number) => !exam && !autoFast && ex.steps[i]?.guide && ex.steps[i].answer.kind === 'number'
  const pre = !!tiles(cur) && !preDone[cur] && steps[cur]?.tries === 0 && !steps[cur]?.skipped
  // number answers use the on-screen calculator (no phone keyboard), except in the mock exam
  const calc = !exam && step?.answer.kind === 'number'

  const result = useCallback((all: StepState[]): Result => {
    const firstTry = all.map((s, i) => (s.skipped ? all[all.length - 1].status === 'right' && all[all.length - 1].tries === 1 && all[all.length - 1].hints === 0 : s.status === 'right' && s.tries === 1 && s.hints === 0))
    const score = firstTry.filter(Boolean).length / Math.max(1, firstTry.length)
    return { correct: firstTry.every(Boolean), score, hints: all.reduce((a, s) => a + s.hints, 0), ms: Date.now() - t0.current, firstTry }
  }, [])

  // the first try of every question feeds the automatic "Gyakran rontott" list (a hint counts as a miss)
  const first = (ok: boolean) => { if (st.tries === 0) recordQuestion({ key: 'q:' + ex.id + '/' + step.id, t: `${cur + 1}. kérdés: ${ex.title}`, h: '/feladat/?id=' + ex.id }, ok && st.hints === 0) }
  const submit = () => {
    if (resolved) return next()
    if (st.status === 'wrong') return
    const r = check(step, st)
    if (r.ok === null) { set({ feedback: r.msg }); return }
    const tries = st.tries + 1
    first(!!r.ok)
    if (exam) { set({ tries, status: r.ok ? 'right' : 'wrong', feedback: undefined }); setTimeout(next, 0); return }
    set({ tries, status: r.ok ? 'right' : 'wrong', feedback: r.ok ? (r.parsed ? `Helyes: ${r.parsed}` : 'Helyes!') : r.msg })
  }
  /** calculator result: accepted in the answer's unit or in SI (prefilled expressions are in SI) */
  const submitCalc = (v: number) => {
    if (resolved) return
    const a = step.answer
    const f = unitOf(a.unit ?? '').f
    const near = (x: number) => numberMatches(x, a)
    const vv = near(v) ? v : f !== 1 && near(v / f) ? v / f : gOf(cur)?.si && preDone[cur] === 'tiles' ? v / f : v
    const shown = `${formatNumber(vv)}${a.unit ? ' ' + a.unit : ''}`
    const ok = near(vv)
    const mis = ok ? undefined : (step.mistakes ?? []).find((m) => m.when.kind === 'number' && numberMatches(vv, { ...m.when, tol: m.when.tol ?? 0.005 }))
    const d = ok || mis ? '' : numberDiagnosis(vv, a.value)
    first(ok)
    set({ text: shown, tries: st.tries + 1, status: ok ? 'right' : 'wrong', feedback: ok ? `Helyes: ${shown}` : mis ? mis.msg : d ? `Nem jó (${shown}): ${d}.` : `Nem jó, ${shown} jött ki. Javítsd, és nyomd meg újra az OK-t.` })
  }
  const retry = () => set({ status: 'open', feedback: undefined, picked: step.answer.kind === 'multi' ? st.picked : [] })
  const hint = () => { if (st.hints < step.hints.length && !resolved) set({ hints: st.hints + 1 }) }
  const reveal = () => { first(false); set({ ...solved(step), status: 'shown', tries: st.tries + 1, feedback: undefined }) }
  const next = () => {
    const nx = redo ? redo.find((k) => k > cur) : cur < ex.steps.length - 1 ? cur + 1 : undefined
    if (nx !== undefined) { setCur(nx); return }
    // if the learner jumped straight to the final step and got it, earlier steps count as done
    setSteps((s) => {
      const out = s
      setFinished(true)
      if (!firstRes.current) firstRes.current = result(out)
      if (exam) onDone?.(result(out))
      return out
    })
  }
  const jumpToEnd = () => {
    setSteps((s) => s.map((x, i) => (i < ex.steps.length - 1 && x.status === 'open' ? { ...x, skipped: true } : x)))
    setCur(ex.steps.length - 1)
  }
  const unskip = () => {
    const first = steps.findIndex((s) => s.skipped)
    setSteps((s) => s.map((x) => ({ ...x, skipped: false })))
    if (first >= 0) setCur(first)
  }

  /** play the task again: all steps, or only the ones not right on the first try */
  const again = (onlyWrong: boolean) => {
    const bad = result(steps).firstTry.flatMap((ok, k) => (ok ? [] : [k]))
    const idx = onlyWrong ? bad : ex.steps.map((_, k) => k)
    if (!idx.length) return
    setSteps((s) => s.map((x, k) => (idx.includes(k) ? fresh() : x)))
    setPreDone((d) => Object.fromEntries(Object.entries(d).filter(([k]) => !idx.includes(+k))))
    setFormOf((d) => Object.fromEntries(Object.entries(d).filter(([k]) => !idx.includes(+k))))
    setRedo(onlyWrong ? idx : null)
    setOrd((o) => o.map((x, k) => (idx.includes(k) ? shuffleOrder(ex.steps[k]) : x)))
    setCur(idx[0])
    setFinished(false)
    requestAnimationFrame(() => root.current?.querySelector('.step.current')?.scrollIntoView({ block: 'center', behavior: 'smooth' }))
  }
  const report = () => onDone?.(firstRes.current ?? result(steps))

  const pick = (i: number) => {
    if (resolved) return
    const a = step.answer
    if (a.kind === 'multi') set({ picked: st.picked.includes(i) ? st.picked.filter((x) => x !== i) : [...st.picked, i], feedback: undefined, status: 'open' })
    else if (a.kind === 'choice') {
      const s2 = { ...st, picked: [i] }
      const r = check(step, s2)
      const tries = st.tries + 1
      first(!!r.ok)
      if (exam) { set({ picked: [i], tries, status: r.ok ? 'right' : 'wrong' }); setTimeout(next, 0); return }
      set({ picked: [i], tries, status: r.ok ? 'right' : 'wrong', feedback: r.ok ? 'Helyes!' : r.msg || 'Nem ez a helyes.' })
    }
  }
  const pickTerm = (v: string) => {
    if (resolved) return
    const s2 = { ...st, text: v }
    const r = check(step, s2)
    const tries = st.tries + 1
    first(!!r.ok)
    if (exam) { set({ text: v, tries, status: r.ok ? 'right' : 'wrong' }); setTimeout(next, 0); return }
    set({ text: v, tries, status: r.ok ? 'right' : 'wrong', feedback: r.ok ? 'Helyes!' : r.msg })
  }
  const rateSelf = (v: 1 | 2 | 3) => {
    if (st.self !== 'show') return
    const tries = st.tries + 1
    first(v === 1)
    set({ self: v, tries, status: v === 1 ? 'right' : 'wrong', feedback: v === 1 ? 'Szuper.' : v === 2 ? 'Részben: később visszajön.' : 'Később visszajön.' })
  }

  // keyboard: 1-9 pick, Enter check/next, h hint, m show solution, r retry
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const typing = (e.target as HTMLElement)?.tagName === 'INPUT' || (e.target as HTMLElement)?.tagName === 'TEXTAREA'
      if (!root.current || !document.body.contains(root.current) || active.el !== root.current) return
      if (pre) return // the tiles handle their own keys
      if (calc && !resolved && !finished) return // the calculator handles its own keys
      if (finished) { if (e.key === 'Enter' && !typing) { e.preventDefault(); report() } return }
      const a = step.answer
      if (!typing && /^[1-9]$/.test(e.key)) {
        const i = +e.key - 1
        if (a.kind === 'choice' || a.kind === 'multi') { if (i < a.options.length) { e.preventDefault(); pick(ord[cur]?.[i] ?? i) } }
        else if (a.kind === 'term' && a.choices && i < a.choices.length) { e.preventDefault(); pickTerm(a.choices[i]) }
        else if (a.kind === 'self' && st.self === 'show' && i < 3) { e.preventDefault(); rateSelf((i + 1) as 1 | 2 | 3) }
        return
      }
      if (e.key === 'Enter' && !typing) {
        e.preventDefault()
        if (a.kind === 'self' && !st.self) set({ self: 'show' })
        else submit()
        return
      }
      if (typing) return
      if (e.key === ' ' && a.kind === 'self' && !st.self) { e.preventDefault(); set({ self: 'show' }) }
      else if (e.key === 'h' && !exam) hint()
      else if (e.key === 'm' && !exam && !resolved) reveal()
      else if (e.key === 'r' && st.status === 'wrong' && !exam) { e.preventDefault(); retry() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const a = step?.answer
  const pool = useMemo(() => (a?.kind === 'term' && a.choices) || undefined, [a])

  return (
    <div className="player" ref={root} onPointerDownCapture={() => (active.el = root.current)} onFocusCapture={() => (active.el = root.current)}>
      <header className="ex-head">
        <div className="chips">
          <span className={'chip tipus t-' + ex.tipus}>{TIPUS_NAME[ex.tipus] ?? ex.tipus}</span>
          {ex.ev && <span className="chip">{ex.ev}</span>}
          {labelNames && ex.tema.map((t) => <span key={t} className="chip tema">{labelNames[t] ?? t}</span>)}
        </div>
        <div className="title-row"><h2 className="ex-title">{ex.title}</h2>{!exam && <Star k={'f:' + ex.id} t={ex.title} h={'/feladat/?id=' + ex.id} s={ex.ev} />}</div>
      </header>
      {ex.statement && <Html className="statement prose" html={ex.statement} />}
      {!exam && <PracticeBtn id={ex.id} tipus={ex.tipus} />}
      {!exam && <Practice items={ex.practice} />}
      {ex.start && !exam && (
        <div className="start">
          <button type="button" className="linkish" onClick={() => setShowStart(!showStart)}>{showStart ? '▾' : '▸'} Hogyan indulj el?</button>
          {showStart && <Html className="prose" html={ex.start} />}
        </div>
      )}

      {embedded && ex.steps.length > 1 && <div className="tb-own"><TaskBar tasks={[prog.marks]} at={0} now={prog} /></div>}

      <ol className="steps">
        {ex.steps.map((s, i) => {
          const ss = steps[i] ?? fresh()
          const kept = !!redo && !redo.includes(i)
          if (i > cur && !finished && !kept) return null
          const done = i < cur || finished || kept
          if (ss.skipped) return <li key={s.id} className="step skipped"><span className="muted">{i + 1}. lépés átugorva</span></li>
          if (done)
            return (
              <li key={s.id} className={'step done ' + (exam ? '' : ss.status + (ss.status === 'right' && !onFirst(ss) ? ' help' : ''))}>
                {!exam && <Star className="sm step-star" k={'q:' + ex.id + '/' + s.id} t={`${i + 1}. kérdés: ${ex.title}`} h={'/feladat/?id=' + ex.id} />}
                <Html className="prompt prose" html={s.prompt} />
              {!exam && <PracticeBtn id={ex.id} tipus={ex.tipus} step={s.id} className="sm" />}
                {!exam && <StepAnswer step={s} st={ss} />}
              </li>
            )
          return (
            <li key={s.id} className="step current">
              {!exam && <Star className="sm step-star" k={'q:' + ex.id + '/' + s.id} t={`${i + 1}. kérdés: ${ex.title}`} h={'/feladat/?id=' + ex.id} />}
              <Html className="prompt prose" html={s.prompt} />
              {!exam && <PracticeBtn id={ex.id} tipus={ex.tipus} step={s.id} className="sm" />}
              {pre ? <FormulaFirst s={s.guide} onDone={(c, k) => { setFormOf((d) => ({ ...d, [i]: k })); setPreDone((d) => ({ ...d, [i]: c ? 'tiles' : 'skip' })) }} /> : (
                <>
              {tiles(i) && preDone[i] === 'tiles' && <><WordFormula s={gOf(i)!} /><div className="g-filled" dangerouslySetInnerHTML={{ __html: filledFormula(gOf(i)!) }} /></>}
              {calc ? (
                <CalcBox lhs={s.guide?.lhs} unit={s.answer.unit ?? ''} prefill={preDone[i] === 'tiles' && gOf(i)?.prefill ? gOf(i)!.prefill : ''} verdict={resolved ? { ok: true } : null} solution={ss.status === 'shown' ? gOf(i)?.prefill || calcAnswer(s.answer.value, s.answer.unit ?? '') : undefined} onCheck={submitCalc} />
              ) : <StepInput step={s} st={ss} set={set} pick={pick} order={ord[i]} pickTerm={pickTerm} submit={submit} resolved={!!resolved} pool={pool} />}
              {s.answer.kind === 'self' && !ss.self && (
                <button type="button" className="btn primary" onClick={() => set({ self: 'show' })}>Mutasd a választ <kbd>Enter</kbd></button>
              )}
              {s.answer.kind === 'self' && ss.self && (
                <>
                  <Html className="self-answer prose" html={s.answer.html} />
                  {ss.self === 'show' && (
                    <div className="self-rate">
                      <span>Mennyire tudtad?</span>
                      <button type="button" className="btn good" onClick={() => rateSelf(1)}><kbd>1</kbd> Tudtam</button>
                      <button type="button" className="btn mid" onClick={() => rateSelf(2)}><kbd>2</kbd> Részben</button>
                      <button type="button" className="btn bad" onClick={() => rateSelf(3)}><kbd>3</kbd> Nem tudtam</button>
                    </div>
                  )}
                </>
              )}
              {!exam && ss.hints > 0 && (
                <div className="hints">
                  {s.hints.slice(0, ss.hints).map((h, k) => <Html key={k} className="hint prose" html={h} />)}
                </div>
              )}
              {ss.feedback && <div className={'feedback ' + (ss.status === 'right' ? 'ok' : ss.status === 'wrong' ? 'bad' : 'info')}><Html html={ss.feedback} inline /></div>}
              {!exam && (ss.status === 'right' || ss.status === 'shown' || (ss.status === 'wrong' && s.answer.kind === 'self')) && (
                <div className="explain">
                  {ss.status === 'shown' && solutionText(s.answer) && <div className="solution">Megoldás: <Html html={solutionText(s.answer)} inline /></div>}
                  {s.explain && <Html className="prose" html={explainFor(s.explain, s.guide, formOf[i], s.answer.kind === 'number' ? solutionText(s.answer) : undefined)} />}
                  {gOf(i)?.wl && !(tiles(i) && preDone[i] === 'tiles') && <WordFormula s={gOf(i)!} />}
                </div>
              )}
              <div className="actions">
                {!resolved && !calc && s.answer.kind !== 'self' && (s.answer.kind !== 'choice') && !(s.answer.kind === 'term' && s.answer.choices) && (
                  <button type="button" className="btn primary" onClick={submit}>Ellenőrzés <kbd>Enter</kbd></button>
                )}
                {(resolved || (ss.status === 'wrong' && s.answer.kind === 'self')) && <button type="button" className="btn primary" onClick={next}>{i < ex.steps.length - 1 ? 'Tovább' : 'Kész'} <kbd>Enter</kbd></button>}
                {!exam && !resolved && s.answer.kind !== 'self' && (
                  <>
                    {s.hints.length > 0 && <button type="button" className="btn ghost" onClick={hint} disabled={ss.hints >= s.hints.length}>Tipp ({ss.hints}/{s.hints.length}) <kbd>H</kbd></button>}
                    <button type="button" className="btn ghost" onClick={reveal}>Mutasd a megoldást <kbd>M</kbd></button>
                  </>
                )}
                {!exam && i === 0 && ex.steps.length > 2 && ss.status === 'open' && ex.steps[ex.steps.length - 1].answer.kind !== 'self' && (
                  <button type="button" className="btn ghost" onClick={jumpToEnd} title="Ha tudod, add meg rögtön a végeredményt">Csak a végeredményt adom meg ⇥</button>
                )}
                {!exam && steps.some((x) => x.skipped) && i === ex.steps.length - 1 && !resolved && <button type="button" className="btn ghost" onClick={unskip}>Inkább lépésenként</button>}
              </div>
                </>
              )}
            </li>
          )
        })}
      </ol>

      {finished && !exam && (
        <div className="finish">
          {ex.summary && <Html className="summary prose" html={ex.summary} />}
          {(() => {
            const r = result(steps)
            const bad = r.firstTry.filter((x) => !x).length
            return (
              <>
                <p className="finish-score">{bad ? `${r.firstTry.length - bad} / ${r.firstTry.length} lépés elsőre jó` : 'Minden lépés elsőre jó!'}</p>
                <div className="finish-again">
                  {bad > 0 && <button type="button" className="btn" onClick={() => again(true)}>↻ Próbáld újra a hibásakat ({bad})</button>}
                  <button type="button" className="btn ghost" onClick={() => again(false)}>↺ Újrakezdés</button>
                  <PracticeBtn id={ex.id} tipus={ex.tipus} />
                </div>
              </>
            )
          })()}
          {onDone && <button type="button" className="btn primary big" onClick={report} autoFocus>Következő <kbd>Enter</kbd></button>}
        </div>
      )}
    </div>
  )
}

function StepInput({ step, st, set, pick, pickTerm, submit, resolved, pool, order }: any) {
  const a = step.answer
  // a wrong answer keeps the field open with the text selected: just type the fix and press Enter
  const edit = (v: string) => set({ text: v, feedback: st.status === 'wrong' ? st.feedback : undefined, status: 'open' })
  const wrong = st.status === 'wrong', right = st.status === 'right' || st.status === 'shown'
  switch (a.kind) {
    case 'number':
      return <NumberInput unit={a.unit} value={st.text} onChange={edit} onSubmit={submit} disabled={resolved} wrong={wrong} />
    case 'choice':
    case 'multi':
    {
      // options are shown shuffled: map display positions to option indices and back
      const o: number[] = order?.length === a.options.length ? order : a.options.map((_: any, k: number) => k)
      return <ChoiceInput options={o.map((k) => a.options[k])} picked={st.picked.map((k: number) => o.indexOf(k))} onPick={(d) => pick(o[d])} disabled={resolved} multi={a.kind === 'multi'} boxes={a.boxes} wrong={wrong} right={right} />
    }
    case 'term':
      return <TermInput key={step.id} choices={a.choices} bits={a.bits} keys={a.keys} cols={a.cols} value={st.text} onChange={edit} onSubmit={submit} onPick={pickTerm} disabled={resolved} pool={pool} wrong={wrong} right={right} />
    case 'formula':
      return <FormulaInput symTex={a.symTex} expr={a.expr} vars={a.vars} value={st.text} onChange={edit} onSubmit={submit} disabled={resolved} wrong={wrong} />
    default:
      return null
  }
}

function StepAnswer({ step, st }: { step: RStep; st: StepState }) {
  const a = step.answer
  const shown = (() => {
    switch (a.kind) {
      case 'choice': return a.options.find((o: any) => o.correct)?.html ?? ''
      case 'multi': return a.options.filter((o: any) => o.correct).map((o: any) => o.html).join(', ')
      case 'self': return st.self === 1 ? 'Tudtam' : st.self === 2 ? 'Részben' : 'Nem tudtam'
      default: return solutionText(a)
    }
  })()
  return <div className="step-answer"><span className="mark">{st.status === 'right' && st.tries === 1 && !st.hints ? '✓' : '•'}</span> <Html html={shown} inline /></div>
}
