import { useEffect, useMemo, useRef, useState } from 'react'
import { parseQuantity } from '../engine/check'
import type { Step, Task } from '../engine/types'
import { TASKS, TOPICS, groupOf, sourceLabel, type TopicGroup } from '../data'
import { PROBAVIZSGAK, type Probavizsga } from '../data/probavizsgak'
import {
  applyToProgress, gradeExam, loadExam, loadHistory, newExam, nextOpenStep, pickTasks, pushHistory, saveExam,
  type ExamState, type Graded,
} from './exam'
import { taskScore, type Progress } from './progress'
import { Rich } from './Rich'
import { SYMBOLS, answerText, placeholderFor } from './stepUtil'

const PRESETS = [
  { n: 4, minutes: 45, label: 'Rövid', desc: '4 feladat · 45 perc' },
  { n: 8, minutes: 90, label: 'Teljes', desc: '8 feladat · 90 perc' },
  { n: 8, minutes: null, label: 'Időkorlát nélkül', desc: '8 feladat · nincs óra' },
]

type Pool = TopicGroup | 'mind'
const POOLS: { id: Pool; label: string }[] = [
  { id: 'elovizsga', label: 'Elővizsga-feladatok' },
  { id: 'vizsga2426', label: '2024–26-os vizsgák' },
  { id: 'vizsga2021', label: '2021-es vizsgák' },
  { id: 'tankonyv', label: 'Tankönyv' },
  { id: 'kartyak', label: 'Kártyák' },
  { id: 'mind', label: 'Mind' },
]

const pct = (p: number, m: number) => (m ? Math.round((100 * p) / m) : 0)
const mmss = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.max(0, sec) % 60).padStart(2, '0')}`
const taskOf = (id: string) => TASKS.find((t) => t.id === id)!

interface Props { progress: Progress; setProgress: (p: Progress) => void; onPractice: (taskId: string) => void; onExamChange?: () => void }

export function ExamView({ progress, setProgress, onPractice, onExamChange }: Props) {
  const [exam, setExamState] = useState<ExamState | null>(loadExam)
  function setExam(s: ExamState | null) {
    setExamState(s)
    saveExam(s)
    onExamChange?.()
  }

  function start(n: number, minutes: number | null, weak: boolean, pool: Pool) {
    finishing.current = false
    const score = (id: string) => taskScore(progress, id, taskOf(id).steps.map((s) => s.id))
    const inPool = (g: TopicGroup) => pool === 'mind' || pool === g
    const tasks = pickTasks(TASKS.filter((t) => inPool(groupOf(t))), TOPICS.filter((t) => inPool(t.group)), n, { weakness: weak ? score : undefined })
    setExam(newExam(tasks, minutes))
    scrollTo(0, 0)
  }
  function startFixed(pv: Probavizsga) {
    finishing.current = false
    setExam(newExam(pv.taskIds.map(taskOf), pv.perc, Date.now(), pv.nev))
    scrollTo(0, 0)
  }

  const finishing = useRef(false)
  function finish(s: ExamState) {
    if (finishing.current) return // az időzítő és a gomb se adja be kétszer
    finishing.current = true
    const g = gradeExam(s, TASKS)
    const now = Math.min(Date.now(), s.deadline ?? Infinity) // lejárt vizsgánál a határidő a vége
    setProgress(applyToProgress(progress, g))
    pushHistory({ at: now, points: g.points, max: g.max, taskIds: s.taskIds, minutes: s.minutes, usedSec: Math.round((now - s.startedAt) / 1000), ...(s.nev ? { nev: s.nev } : {}) })
    setExam({ ...s, finishedAt: now })
    scrollTo(0, 0)
  }

  if (!exam) return <ExamStart onStart={start} onFixed={startFixed} />
  if (exam.finishedAt) return <ExamResult exam={exam} onNew={() => setExam(null)} onPractice={onPractice} />
  return <ExamRunning exam={exam} setExam={setExam} onFinish={finish} />
}

/* ---------- indítás ---------- */

function ExamStart({ onStart, onFixed }: { onStart: (n: number, minutes: number | null, weak: boolean, pool: Pool) => void; onFixed: (pv: Probavizsga) => void }) {
  const [pool, setPool] = useState<Pool>('elovizsga')
  const [preset, setPreset] = useState(1)
  const [weak, setWeak] = useState(false)
  const history = useMemo(loadHistory, [])
  const p = PRESETS[preset]
  return (
    <div className="exam-page">
      <section>
        <h2>⏱ Vizsgaszimuláció</h2>
        <p>Különböző témákból választott feladatok (elővizsgáknál a gyakoribb, 3/4-es témák nagyobb eséllyel). Úgy megy, mint a vizsgán:</p>
        <ul>
          <li><strong>Nincs tipp és nincs azonnali visszajelzés.</strong> A választ a <em>Rögzítés</em> menti el, utána a lépés nem módosítható, és jön a következő.</li>
          <li>A feladatok között szabadon váltogathatsz; egy lépést ki is hagyhatsz (0 pont).</li>
          <li>Minden lépés 1 pont. A <em>Beadás</em> vagy az idő lejárta után jön a kiértékelés: lépésenként a válaszod, a helyes megoldás, és a hibád célzott magyarázata.</li>
          <li>Az eredmény bekerül a haladásodba: a rontott lépések gyakorló módban újra nyitva lesznek.</li>
        </ul>
        <p className="note">Az időkeret becslés (kb. 11 perc/feladat), nem a hivatalos vizsgaidő.</p>
        <div className="presets">
          {PRESETS.map((x, i) => (
            <button key={i} className={`preset ${i === preset ? 'sel' : ''}`} onClick={() => setPreset(i)}>
              <strong>{x.label}</strong><span>{x.desc}</span>
            </button>
          ))}
        </div>
        <div className="pool">
          Honnan: {POOLS.map((x) => (
            <button key={x.id} className={`chip ${pool === x.id ? 'sel' : ''}`} onClick={() => setPool(x.id)}>{x.label}</button>
          ))}
        </div>
        <label className="check">
          <input type="checkbox" checked={weak} onChange={(e) => setWeak(e.target.checked)} /> Inkább a gyenge pontjaimból válogasson
        </label>
        <button className="primary big" onClick={() => onStart(p.n, p.minutes, weak, pool)}>Vizsga indítása →</button>
      </section>
      <section>
        <h3>📅 Januári próbavizsgák</h3>
        <p>Négy rögzített sor a 2024–26-os vizsgák feladataiból, mindegyik 8 feladat · 90 perc, a valódi vizsga szerkezetében: 2 rádió, 2 digitális átvitel, 2 kódolás, 2 mobil (egy helyett néha szín). A sorrend a valószínűség: az 1. a legesélyesebb. Együtt 32 feladatot fednek le; kimaradt a decemberi elővizsga 3 feladata (szuperhet 4–5 MHz, FM „+9”, PAM 130 kBd), a 120 kBd-es PAM (a 130 kBd-es testvére) és a hallás. A megoldások és a feladatlapok a <em>Vizsgak_2024_26</em> PDF „Próbavizsgák” fejezetében is megvannak.</p>
        <div className="pv-list">
          {PROBAVIZSGAK.map((pv) => {
            const best = history.filter((h) => h.nev === pv.nev).reduce<number | null>((b, h) => Math.max(b ?? 0, pct(h.points, h.max)), null)
            return (
              <div key={pv.id} className="pv">
                <div>
                  <strong>{pv.nev}</strong>{best !== null && <span className="pv-best"> · legjobb: {best} %</span>}
                  <div className="pv-desc">{pv.leiras}</div>
                  <ol className="pv-tasks">{pv.taskIds.map((id) => <li key={id}>{taskOf(id).title} <small>({taskOf(id).exam})</small></li>)}</ol>
                </div>
                <button className="primary" onClick={() => onFixed(pv)}>Indítás · {pv.perc} perc →</button>
              </div>
            )
          })}
        </div>
      </section>
      {history.length > 0 && (
        <section>
          <h3>Korábbi vizsgáid</h3>
          <table className="rt">
            <thead><tr><th>Mikor</th><th>Sor</th><th>Feladat</th><th>Idő</th><th>Pont</th><th>%</th></tr></thead>
            <tbody>
              {history.slice(0, 10).map((h) => (
                <tr key={h.at}>
                  <td>{new Date(h.at).toLocaleString('hu-HU', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</td>
                  <td>{h.nev ?? 'véletlen'}</td>
                  <td>{h.taskIds.length}</td>
                  <td>{mmss(h.usedSec)}{h.minutes ? ` / ${h.minutes}:00` : ''}</td>
                  <td>{h.points} / {h.max}</td>
                  <td><strong>{pct(h.points, h.max)} %</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </div>
  )
}

/* ---------- vizsga közben ---------- */

function ExamRunning({ exam, setExam, onFinish }: { exam: ExamState; setExam: (s: ExamState) => void; onFinish: (s: ExamState) => void }) {
  const [now, setNow] = useState(Date.now())
  const [confirming, setConfirming] = useState(false)
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])
  const left = exam.deadline ? Math.round((exam.deadline - now) / 1000) : null
  useEffect(() => {
    if (left !== null && left <= 0) onFinish(exam)
  }, [left, exam, onFinish])

  const tasks = exam.taskIds.map(taskOf)
  const task = tasks[exam.current]
  const answeredIn = (t: Task) => t.steps.filter((s) => exam.answers[t.id]?.[s.id] !== undefined).length
  const totalSteps = tasks.reduce((a, t) => a + t.steps.length, 0)
  const totalAnswered = tasks.reduce((a, t) => a + answeredIn(t), 0)
  const open = nextOpenStep(exam, task)

  function record(stepId: string, value: string) {
    setExam({ ...exam, answers: { ...exam.answers, [task.id]: { ...exam.answers[task.id], [stepId]: value } } })
  }
  function go(i: number) {
    setExam({ ...exam, current: i })
    setConfirming(false)
    scrollTo(0, 0)
  }

  return (
    <div className="exam-page">
      <div className="exam-bar">
        <div className={`timer ${left !== null && left < 300 ? 'low' : ''}`}>{left === null ? `⏱ ${mmss(Math.round((now - exam.startedAt) / 1000))}` : `⏳ ${mmss(left)}`}</div>
        <div className="tabs">
          {tasks.map((t, i) => {
            const a = answeredIn(t)
            return (
              <button key={t.id} className={`tab ${i === exam.current ? 'cur' : ''} ${a === t.steps.length ? 'full' : ''}`} onClick={() => go(i)}>
                {i + 1}. <small>{a}/{t.steps.length}</small>
              </button>
            )
          })}
        </div>
        <button className="primary" onClick={() => setConfirming(true)}>Beadás</button>
      </div>

      {confirming && (
        <section className="confirm">
          <strong>Biztosan beadod?</strong> {totalAnswered} / {totalSteps} lépésre válaszoltál
          {totalAnswered < totalSteps ? `, ${totalSteps - totalAnswered} lépés 0 pontot ér.` : '.'}
          <div className="step-actions">
            <button className="primary" onClick={() => onFinish(exam)}>Igen, beadom</button>
            <button onClick={() => setConfirming(false)}>Még dolgozom</button>
          </div>
        </section>
      )}

      <div className="task-head">
        <div>
          <div className="exam">{exam.nev ? `${exam.nev} · ` : ''}{exam.current + 1}. feladat · {sourceLabel(task)}</div>
          <h2>{task.title}</h2>
        </div>
      </div>
      <section className="statement"><Rich text={task.statement} /></section>

      <div className="steps">
        {task.steps.map((s, i) => {
          const ans = exam.answers[task.id]?.[s.id]
          if (ans !== undefined) return <LockedStep key={s.id} step={s} idx={i} answer={ans} />
          if (i === open) return <ExamStep key={`${task.id}-${s.id}`} step={s} idx={i} order={exam.choiceOrder[`${task.id}/${s.id}`]} onRecord={(v) => record(s.id, v)} />
          return null
        })}
        {open > 0 && open < task.steps.length && <div className="more">még {task.steps.length - open - 1} lépés ebben a feladatban</div>}
      </div>

      {open === -1 && (
        <section className="done-box">
          Ezt a feladatot végigcsináltad.{' '}
          {exam.current < tasks.length - 1
            ? <button className="primary" onClick={() => go(exam.current + 1)}>Következő feladat →</button>
            : <button className="primary" onClick={() => setConfirming(true)}>Beadás</button>}
        </section>
      )}
    </div>
  )
}

function shownAnswer(step: Step, raw: string): string {
  if (raw === '') return '— kihagyva —'
  if (step.expected.kind === 'choice') return step.expected.options[Number(raw)]?.text ?? raw
  return raw
}

function LockedStep({ step, idx, answer }: { step: Step; idx: number; answer: string }) {
  return (
    <div className="step locked">
      <div className="step-head"><span className="step-no">{idx + 1}. lépés</span><span className="badge lock">rögzítve</span></div>
      <Rich text={step.prompt} />
      <div className="your">Válaszod: <Rich text={shownAnswer(step, answer)} className="rich inline" /></div>
    </div>
  )
}

function ExamStep({ step, idx, order, onRecord }: { step: Step; idx: number; order?: number[]; onRecord: (v: string) => void }) {
  const [input, setInput] = useState('')
  const [picked, setPicked] = useState<number | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const boxRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    inputRef.current?.focus({ preventScroll: true })
    if (idx > 0) boxRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [idx])

  const e = step.expected
  // élő értelmezés számoknál: csak azt mutatja, hogyan olvasta, azt nem, hogy jó-e
  const reading = e.kind === 'number' && input.trim() ? parseQuantity(input, e.unit)?.shown : undefined

  return (
    <div ref={boxRef} className="step active">
      <div className="step-head"><span className="step-no">{idx + 1}. lépés</span></div>
      <Rich text={step.prompt} />
      {e.kind === 'choice' ? (
        <>
          <div className="choices">
            {(order ?? e.options.map((_, i) => i)).map((i) => (
              <button key={i} className={`choice ${picked === i ? 'picked' : ''}`} onClick={() => setPicked(i)}>
                <Rich text={e.options[i].text} className="rich inline" />
              </button>
            ))}
          </div>
          <div className="step-actions">
            <button className="primary" disabled={picked === null} onClick={() => onRecord(String(picked))}>Rögzítés</button>
            <button className="ghost" onClick={() => onRecord('')}>Kihagyom</button>
          </div>
        </>
      ) : (
        <form className="answer" onSubmit={(ev) => { ev.preventDefault(); if (input.trim()) onRecord(input) }}>
          <input ref={inputRef} value={input} placeholder={placeholderFor(step)} onChange={(ev) => setInput(ev.target.value)} />
          <button type="submit" className="primary" disabled={!input.trim()}>Rögzítés ⏎</button>
          <button type="button" className="ghost" onClick={() => onRecord('')}>Kihagyom</button>
          <div className="symbols">
            {SYMBOLS.map((c) => (
              <button type="button" key={c} onClick={() => { setInput((s) => s + c); inputRef.current?.focus() }}>{c}</button>
            ))}
          </div>
          {e.kind === 'number' && input.trim() && (
            <div className="reading">{reading ? <>Így olvasom: <strong>{reading}</strong></> : 'Ezt még nem tudom számként értelmezni.'}</div>
          )}
        </form>
      )}
    </div>
  )
}

/* ---------- kiértékelés ---------- */

function ExamResult({ exam, onNew, onPractice }: { exam: ExamState; onNew: () => void; onPractice: (id: string) => void }) {
  const g: Graded = useMemo(() => gradeExam(exam, TASKS), [exam])
  const [onlyWrong, setOnlyWrong] = useState(true)
  const used = Math.round(((exam.finishedAt ?? Date.now()) - exam.startedAt) / 1000)
  const p = pct(g.points, g.max)
  return (
    <div className="exam-page">
      <section className="result-head">
        <div className={`big-pct ${p >= 70 ? 'hi' : p >= 40 ? 'mid' : 'lo'}`}>{p} %</div>
        <div>
          <h2>Kiértékelés</h2>
          <div>{g.points} / {g.max} pont · {g.tasks.length} feladat · idő: {mmss(used)}{exam.minutes ? ` / ${exam.minutes}:00` : ''}</div>
          <div className="step-actions">
            <button className="primary" onClick={onNew}>Új vizsga</button>
            <label className="check"><input type="checkbox" checked={onlyWrong} onChange={(e) => setOnlyWrong(e.target.checked)} /> csak a hibás lépések</label>
          </div>
        </div>
      </section>

      <section>
        <h3>Témánként</h3>
        <table className="rt">
          <thead><tr><th>Téma</th><th>Pont</th><th>%</th><th /></tr></thead>
          <tbody>
            {g.tasks.map((t, i) => (
              <tr key={t.task.id}>
                <td><a href={`#res-${i}`}>{i + 1}. {TOPICS.find((x) => x.id === t.task.topic)?.name}</a> <span className="ex">{t.task.exam}</span></td>
                <td>{t.points} / {t.max}</td>
                <td><span className={`dot ${pct(t.points, t.max) >= 85 ? 'hi' : pct(t.points, t.max) >= 50 ? 'mid' : 'lo'}`} /> {pct(t.points, t.max)} %</td>
                <td>{t.points < t.max && <button className="ghost small" onClick={() => onPractice(t.task.id)}>Gyakorlom →</button>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {g.tasks.map((t, i) => (
        <div key={t.task.id} id={`res-${i}`} className="res-task">
          <h3>{i + 1}. {t.task.title} <span className="ex">{t.task.exam}</span> <span className="pts">{t.points} / {t.max}</span></h3>
          {t.steps.map((s, j) => (onlyWrong && s.ok ? null : (
            <div key={s.step.id} className={`step ${s.ok ? 'solved' : 'wrongstep'}`}>
              <div className="step-head">
                <span className="step-no">{j + 1}. lépés</span>
                <span className={`badge ${s.ok ? 'ok' : s.answer ? 'bad' : 'rev'}`}>{s.ok ? '1 pont ✓' : s.answer ? '0 pont ✗' : 'kihagyva'}</span>
              </div>
              <Rich text={s.step.prompt} />
              {s.answer !== null && <div className="your">Válaszod: <Rich text={shownAnswer(s.step, s.answer)} className="rich inline" />{s.result?.parsed && !s.ok ? ` (így olvastam: ${s.result.parsed})` : ''}</div>}
              {!s.ok && s.result?.feedback && <div className="feedback bad"><strong>Mi a hiba?</strong> <Rich text={s.result.feedback} className="rich inline" /></div>}
              <div className={`explain ${s.ok ? 'good' : ''}`}>
                {!s.ok && <div className="your">Helyes válasz: <Rich text={answerText(s.step)} className="rich inline" /></div>}
                <Rich text={s.step.explain} />
              </div>
            </div>
          )))}
          {onlyWrong && t.points === t.max && <div className="more">Minden lépés jó ✓</div>}
          <details className="sum"><summary>Összefoglaló és csapdák</summary><Rich text={t.task.summary} /></details>
        </div>
      ))}
    </div>
  )
}
