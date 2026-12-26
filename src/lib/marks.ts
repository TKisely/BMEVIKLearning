// Progress inside a task: one mark per question, shown by TaskBar.
/** ok: right on the first try without a hint, help: right with a hint or on another try, miss: the solution was shown,
 *  done: answered in the mock exam (right or wrong stays hidden), skip: jumped over, '': still ahead */
export type Mark = 'ok' | 'help' | 'miss' | 'cur' | 'done' | 'skip' | ''
export interface Progress { marks: Mark[]; cur: number; finished: boolean }
export interface StepLike { status: 'open' | 'right' | 'wrong' | 'shown'; tries: number; hints: number; skipped?: boolean; self?: unknown }

export const firstTry = (s: StepLike) => s.status === 'right' && s.tries === 1 && s.hints === 0
/** self: the question is rated by the learner, so a "wrong" one is over too */
export function progressOf(steps: StepLike[], cur: number, finished: boolean, exam: boolean, self: boolean[]): Progress {
  const marks = steps.map((s, i): Mark => {
    if (s.skipped) return finished && firstTry(steps[steps.length - 1]) && !exam ? 'ok' : 'skip'
    const over = s.status === 'right' || s.status === 'shown' || (s.status === 'wrong' && (exam || self[i]))
    if (over) return exam ? 'done' : firstTry(s) ? 'ok' : s.status === 'right' ? 'help' : 'miss'
    return i === cur && !finished ? 'cur' : ''
  })
  return { marks, cur, finished }
}

/** hue of a finished task by the share of questions right on the first try: 1 is green, 0.7 yellow, 0.4 and below red */
export function shareHue(share: number): number {
  const GREEN = 125, YELLOW = 48, RED = 4
  const mix = (a: number, b: number, k: number) => Math.round(a + (b - a) * Math.min(1, Math.max(0, k)))
  return share >= 0.7 ? mix(YELLOW, GREEN, (share - 0.7) / 0.3) : mix(RED, YELLOW, (share - 0.4) / 0.3)
}
