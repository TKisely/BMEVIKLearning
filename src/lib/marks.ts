// Progress inside a task: one mark per question, shown by TaskBar.
/** ok: right on the first try without a hint, help: needed a hint, another try or the solution,
 *  done: answered in the mock exam (right or wrong stays hidden), skip: jumped over, '': still ahead */
export type Mark = 'ok' | 'help' | 'cur' | 'done' | 'skip' | ''
export interface Progress { marks: Mark[]; cur: number; finished: boolean }
export interface StepLike { status: 'open' | 'right' | 'wrong' | 'shown'; tries: number; hints: number; skipped?: boolean; self?: unknown }

export const firstTry = (s: StepLike) => s.status === 'right' && s.tries === 1 && s.hints === 0
/** self: the question is rated by the learner, so a "wrong" one is over too */
export function progressOf(steps: StepLike[], cur: number, finished: boolean, exam: boolean, self: boolean[]): Progress {
  const marks = steps.map((s, i): Mark => {
    if (s.skipped) return finished && firstTry(steps[steps.length - 1]) && !exam ? 'ok' : 'skip'
    const over = s.status === 'right' || s.status === 'shown' || (s.status === 'wrong' && (exam || self[i]))
    if (over) return exam ? 'done' : firstTry(s) ? 'ok' : 'help'
    return i === cur && !finished ? 'cur' : ''
  })
  return { marks, cur, finished }
}
