// Teljes megoldás egyben: a feladat minden lépése kérdéssel, gondolatmenettel, eredménnyel,
// magyarázattal és a tipikus hibákkal, színkódolt kártyákon. Nem módosítja a haladást.
import type { Expected, Step, Task } from '../engine/types'
import { Rich } from './Rich'
import { answerText } from './stepUtil'
import { ALIASES } from '../engine/aliases'
import { normTerm } from '../engine/normalize'

/** fogalom-azonosító olvasható alakja: az ékezetes írásmód, amely ugyanaz a szó (tukorfrekvencia → tükörfrekvencia) */
function termLabel(id: string): string {
  const al = ALIASES[id]
  if (!al) return id
  const same = al.filter((a) => normTerm(a) === normTerm(id))
  return same.find((a) => /[áéíóöőúüű]/i.test(a)) ?? same[0] ?? id
}

/** a gépelhető képletet (f_be + 2*f_KF) KaTeX-re fordítja */
function formulaTex(expr: string): string {
  return expr
    .replace(/sqrt\(/g, '\\sqrt(')
    .replace(/\*/g, ' \\cdot ')
    .replace(/_([A-Za-z0-9]{2,})/g, '_{\\mathrm{$1}}')
}

/** egy elvárt vagy rossz válasz olvasható alakja */
function Answer({ e }: { e: Expected }) {
  if (e.kind === 'formula') return <Rich text={`$${formulaTex(e.expr)}$`} className="rich inline" />
  if (e.kind === 'term') return <>{e.accept.map(termLabel).join(' / ')}</>
  if (e.kind === 'set') return <>{e.items.map((i) => termLabel(i[0])).join(', ')}</>
  return <Rich text={answerText({ expected: e } as Step)} className="rich inline" />
}

function StepSolution({ step, idx }: { step: Step; idx: number }) {
  const e = step.expected
  const wrongChoices = e.kind === 'choice' ? e.options.filter((o) => !o.correct && o.why) : []
  const mistakes = step.mistakes ?? []
  return (
    <section className="sol-step">
      <div className="sol-q">
        <span className="sol-no">{idx + 1}</span>
        <Rich text={step.prompt} />
      </div>
      {step.hints.length > 0 && (
        <div className="sol-block sol-think">
          <div className="sol-label">🧭 Gondolatmenet</div>
          <ol>{step.hints.map((h, i) => <li key={i}><Rich text={h} className="rich inline" /></li>)}</ol>
        </div>
      )}
      <div className="sol-block sol-res">
        <div className="sol-label">✅ Eredmény</div>
        <div className="sol-answer"><Answer e={e} /></div>
      </div>
      <div className="sol-block sol-why">
        <div className="sol-label">📘 Magyarázat</div>
        <Rich text={step.explain} />
      </div>
      {(mistakes.length > 0 || wrongChoices.length > 0) && (
        <div className="sol-block sol-trap">
          <div className="sol-label">⚠️ Tipikus hibák</div>
          <ul>
            {mistakes.map((m, i) => (
              <li key={`m${i}`}><span className="sol-wrong"><Answer e={m.when} /></span> — <Rich text={m.msg} className="rich inline" /></li>
            ))}
            {wrongChoices.map((o, i) => (
              <li key={`c${i}`}><span className="sol-wrong"><Rich text={o.text} className="rich inline" /></span> — <Rich text={o.why!} className="rich inline" /></li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}

export function SolutionView({ task }: { task: Task }) {
  return (
    <div className="solution">
      <section className="start">
        <h3>🧭 Hogyan indulj el?</h3>
        <Rich text={task.start} />
      </section>
      {task.steps.map((s, i) => <StepSolution key={s.id} step={s} idx={i} />)}
      <section className="summary sol-summary">
        <h3>🎯 Összefoglaló, csapdák</h3>
        <Rich text={task.summary} />
      </section>
    </div>
  )
}
