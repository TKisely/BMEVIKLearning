// Haladás a böngésző localStorage-ában.
export interface StepStat { solved: boolean; attempts: number; hints: number; revealed: boolean; firstTry: boolean }
export type Progress = Record<string, Record<string, StepStat>>

const KEY = 'vizsgafelkeszito-haladas-v1'

export function load(): Progress {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}')
  } catch {
    return {}
  }
}

export function save(p: Progress) {
  localStorage.setItem(KEY, JSON.stringify(p))
}

export function emptyStat(): StepStat {
  return { solved: false, attempts: 0, hints: 0, revealed: false, firstTry: false }
}

/** 0–1: mennyire megy a feladat (első próbára, tipp nélkül = 1) */
export function taskScore(p: Progress, taskId: string, stepIds: string[]): number | null {
  const t = p[taskId]
  if (!t) return null
  let s = 0
  let any = false
  for (const id of stepIds) {
    const st = t[id]
    if (!st) continue
    any = true
    if (st.revealed || !st.solved) continue
    s += st.firstTry && st.hints === 0 ? 1 : Math.max(0.2, 1 - 0.25 * (st.attempts - 1) - 0.2 * st.hints)
  }
  return any ? s / stepIds.length : null
}
