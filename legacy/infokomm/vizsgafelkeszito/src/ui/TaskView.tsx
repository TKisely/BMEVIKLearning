import { useEffect, useMemo, useRef, useState } from 'react'
import { checkAnswer } from '../engine/check'
import type { CheckResult, Step, Task } from '../engine/types'
import { emptyStat, type Progress, type StepStat } from './progress'
import { Rich } from './Rich'
import { sourceLabel } from '../data'
import { SYMBOLS, answerText, placeholderFor, shuffledIndices } from './stepUtil'
import { SolutionView } from './SolutionView'
import { askCoach, coachAvailable, parseVerdict, type Verdict } from './coach'

interface CoachEntry { input: string; reply: string; busy: boolean }
const VERDICT_LABEL: Record<Exclude<Verdict, null>, string> = { jo: '✓ jó irány', reszben: '◐ részben jó', rossz: '✗ rossz irány', kerdes: '💬 válasz', hiba: '⚠ hiba' }

interface StepState { input: string; result?: CheckResult; hintsShown: number; tried: Set<number> }

function StepBox({ task, step, idx, stat, active, onStat }: { task: Task; step: Step; idx: number; stat: StepStat; active: boolean; onStat: (s: StepStat) => void }) {
  const [st, setSt] = useState<StepState>({ input: '', hintsShown: 0, tried: new Set() })
  const [aiOk, setAiOk] = useState(false)
  const [coach, setCoach] = useState<CoachEntry[]>([])
  useEffect(() => { void coachAvailable().then(setAiOk) }, [])

  async function runCoach(input: string, checker?: string) {
    const history = coach.filter((c) => !c.busy).map(({ input, reply }) => ({ input, reply }))
    const i = coach.length
    setCoach((c) => [...c, { input, reply: '', busy: true }])
    const upd = (reply: string, busy: boolean) => setCoach((c) => c.map((e, j) => (j === i ? { ...e, reply, busy } : e)))
    try {
      const full = await askCoach(task, step, history, input, checker, (t) => upd(t, true))
      upd(full, false)
    } catch {
      upd('[HIBA]\nAz AI most nem érhető el.', false)
    }
  }

  function ask() {
    if (coach.some((c) => c.busy)) return
    onStat({ ...stat, hints: stat.hints + 1 }) // az AI-segítség tippnek számít
    void runCoach(st.input.trim())
  }
  const inputRef = useRef<HTMLInputElement>(null)
  const done = stat.solved || stat.revealed
  const choiceOrder = useMemo(() => (step.expected.kind === 'choice' ? shuffledIndices(step.expected.options.length) : []), [step])

  const boxRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (active && !done) {
      inputRef.current?.focus({ preventScroll: true })
      if (idx > 0) boxRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }, [active, done, idx])

  function submit(raw: string) {
    if (done || !raw.trim()) return
    const result = checkAnswer(raw, step.expected, step.mistakes)
    const attempts = stat.attempts + 1
    onStat({ ...stat, attempts, solved: result.ok, firstTry: result.ok && attempts === 1 })
    setSt((s) => ({ ...s, result, tried: step.expected.kind === 'choice' ? new Set([...s.tried, Number(raw)]) : s.tried }))
    // célzott tipikus hibára már van saját üzenet; minden másnál (félkész képlet, irány, ismeretlen hiba) az AI értelmez
    const targeted = (step.mistakes ?? []).some((m) => m.msg === result.feedback)
    if (!result.ok && !targeted && aiOk && step.expected.kind !== 'choice' && !coach.some((c) => c.busy)) void runCoach(raw.trim(), result.feedback)
  }

  function hint() {
    if (st.hintsShown >= step.hints.length) return
    setSt((s) => ({ ...s, hintsShown: s.hintsShown + 1 }))
    onStat({ ...stat, hints: stat.hints + 1 })
  }

  function reveal() {
    onStat({ ...stat, revealed: true })
  }

  const e = step.expected
  return (
    <div ref={boxRef} className={`step ${active ? 'active' : ''} ${stat.solved ? 'solved' : ''} ${stat.revealed ? 'revealed' : ''}`}>
      <div className="step-head">
        <span className="step-no">{idx + 1}. lépés</span>
        {stat.solved && <span className="badge ok">{stat.firstTry && stat.hints === 0 ? 'elsőre ✓' : 'megoldva ✓'}</span>}
        {stat.revealed && <span className="badge rev">megmutatva</span>}
      </div>
      <Rich text={step.prompt} />

      {!done && active && (
        <>
          {e.kind === 'choice' ? (
            <div className="choices">
              {choiceOrder.map((i) => (
                <button key={i} className={`choice ${st.tried.has(i) ? 'wrong' : ''}`} disabled={st.tried.has(i)} onClick={() => submit(String(i))}>
                  <Rich text={e.options[i].text} className="rich inline" />
                </button>
              ))}
            </div>
          ) : (
            <form className="answer" onSubmit={(ev) => { ev.preventDefault(); submit(st.input) }}>
              <input ref={inputRef} value={st.input} placeholder={placeholderFor(step)} onChange={(ev) => setSt((s) => ({ ...s, input: ev.target.value, result: undefined }))} />
              <button type="submit" className="primary">Ellenőrzés ⏎</button>
              <div className="symbols">
                {SYMBOLS.map((c) => (
                  <button type="button" key={c} onClick={() => { setSt((s) => ({ ...s, input: s.input + c })); inputRef.current?.focus() }}>{c}</button>
                ))}
              </div>
            </form>
          )}
          {st.result && !st.result.ok && aiOk && !st.result.parsed && step.expected.kind !== 'choice' && coach.length > 0 ? (
            <div className="feedback note">Ez nem végeredmény, hanem gondolatmenet. Az AI megnézi, jó irányba indultál-e:</div>
          ) : st.result && !st.result.ok && (
            <div className="feedback bad">
              <strong>Nem jó{st.result.parsed ? ` (így olvastam: ${st.result.parsed})` : ''}.</strong> {st.result.feedback && <Rich text={st.result.feedback} className="rich inline" />}
            </div>
          )}
          {coach.length > 0 && (
            <div className="coach">
              {coach.map((c, i) => {
                const { verdict, body } = parseVerdict(c.reply)
                return (
                  <div key={i} className={`coach-entry ${verdict ?? ''}`}>
                    <div className="coach-q">🤖 {c.input ? <>Erre: <code>{c.input}</code></> : 'Hogyan induljak el?'}{verdict && <span className={`vbadge ${verdict}`}>{VERDICT_LABEL[verdict]}</span>}</div>
                    {body ? <Rich text={body} /> : <div className="coach-wait">gondolkodik…</div>}
                  </div>
                )
              })}
            </div>
          )}
          <div className="step-actions">
            <button onClick={hint} disabled={st.hintsShown >= step.hints.length}>💡 Tipp ({st.hintsShown}/{step.hints.length})</button>
            <button onClick={ask} disabled={!aiOk || coach.some((c) => c.busy)} title={aiOk ? 'Írd a mezőbe, ameddig eljutottál (képlet, ötlet, kérdés), és az AI megmondja, jó-e az irány.' : 'Az AI nincs beállítva (lásd README: ANTHROPIC_API_KEY).'}>🤖 Jó az irányom?</button>
            {stat.attempts > 0 || st.hintsShown > 0 ? <button onClick={reveal} className="ghost">Megoldás mutatása</button> : null}
          </div>
          {st.hintsShown > 0 && (
            <ol className="hints">
              {step.hints.slice(0, st.hintsShown).map((h, i) => <li key={i}><Rich text={h} className="rich inline" /></li>)}
            </ol>
          )}
        </>
      )}

      {done && (
        <div className={`explain ${stat.solved ? 'good' : ''}`}>
          {stat.solved && st.result?.parsed && <div className="your">Válaszod: {st.result.parsed}</div>}
          {stat.revealed && <div className="your">Helyes válasz: <Rich text={answerText(step)} className="rich inline" /></div>}
          <Rich text={step.explain} />
        </div>
      )}
    </div>
  )
}

/** `mod`: a tervből nyitva kötött mód (nem írja felül a mentett beállítást); `nextLabel`: a „Következő” gomb felirata */
export function TaskView({ task, progress, setProgress, onNext, mod, nextLabel = 'Következő feladat →' }: { task: Task; progress: Progress; setProgress: (p: Progress) => void; onNext: () => void; mod?: 'teljes' | 'lepes'; nextLabel?: string }) {
  const [showStart, setShowStart] = useState(false)
  const [gen, setGen] = useState(0)
  // „Teljes megoldás” mód: az összes lépés egyben, kidolgozva (megmarad feladatváltáskor is)
  const [teljes, setTeljesState] = useState(() => (mod ? mod === 'teljes' : localStorage.getItem('vizsgafelkeszito-teljes-megoldas') === '1'))
  function setTeljes(v: boolean) {
    setTeljesState(v)
    if (!mod) localStorage.setItem('vizsgafelkeszito-teljes-megoldas', v ? '1' : '0')
  }
  const stats = progress[task.id] ?? {}
  const statOf = (id: string) => stats[id] ?? emptyStat()
  const firstOpen = task.steps.findIndex((s) => !(statOf(s.id).solved || statOf(s.id).revealed))
  const allDone = firstOpen === -1

  function setStat(id: string, s: StepStat) {
    setProgress({ ...progress, [task.id]: { ...stats, [id]: s } })
  }
  function reset() {
    const p = { ...progress }
    delete p[task.id]
    setProgress(p)
    setGen((g) => g + 1)
    setShowStart(false)
  }

  return (
    <div className="task" key={task.id}>
      <div className="task-head">
        <div>
          <div className="exam">{sourceLabel(task)}</div>
          <h2>{task.title}</h2>
        </div>
        {!teljes && <button className="ghost" onClick={reset}>Újrakezdés</button>}
      </div>
      <div className="mode-switch" role="tablist">
        <button className={!teljes ? 'sel' : ''} onClick={() => setTeljes(false)}>✏️ Gyakorlás lépésenként</button>
        <button className={teljes ? 'sel' : ''} onClick={() => setTeljes(true)}>📖 Teljes megoldás</button>
      </div>
      <section className="statement">
        <Rich text={task.statement} />
        <div className="source">Forrás: {task.source}</div>
      </section>
      {teljes ? (
        <>
          <SolutionView task={task} />
          <button className="primary" onClick={onNext}>{nextLabel}</button>
        </>
      ) : (<>
      <section className="start">
        {showStart ? (
          <>
            <h3>🧭 Hogyan indulj el?</h3>
            <Rich text={task.start} />
          </>
        ) : (
          <button onClick={() => setShowStart(true)}>🧭 Hogyan indulj el? (először gondold végig magad)</button>
        )}
      </section>
      <div className="steps">
        {task.steps.map((s, i) => (i <= (allDone ? task.steps.length : firstOpen) ? (
          <StepBox key={`${task.id}-${s.id}-${gen}`} task={task} step={s} idx={i} stat={statOf(s.id)} active={i === firstOpen} onStat={(st) => setStat(s.id, st)} />
        ) : null))}
      </div>
      {allDone && (
        <section className="summary">
          <h3>✅ Összefoglaló</h3>
          <Rich text={task.summary} />
          <button className="primary" onClick={onNext}>{nextLabel}</button>
        </section>
      )}
      </>)}
    </div>
  )
}
