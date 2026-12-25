// Böngészőoldali kliens az AI-segítőhöz (/api/coach a helyi dev-szerveren).
import type { Step, Task } from '../engine/types'
import { answerText } from './stepUtil'

export type Verdict = 'jo' | 'reszben' | 'rossz' | 'kerdes' | 'hiba' | null

let status: Promise<boolean> | null = null
/** van-e AI-kulcs a szerveren (egyszer kérdezzük le) */
export function coachAvailable(): Promise<boolean> {
  status ??= fetch('/api/coach')
    .then((r) => (r.ok ? r.json() : { ok: false }))
    .then((j: { ok: boolean }) => j.ok)
    .catch(() => false)
  return status
}

export function parseVerdict(text: string): { verdict: Verdict; body: string } {
  const m = text.match(/^\s*\[(JÓ IRÁNY|RÉSZBEN|ROSSZ IRÁNY|KÉRDÉS|HIBA)\]\s*/)
  if (!m) return { verdict: null, body: text }
  const v = ({ 'JÓ IRÁNY': 'jo', RÉSZBEN: 'reszben', 'ROSSZ IRÁNY': 'rossz', KÉRDÉS: 'kerdes', HIBA: 'hiba' } as const)[m[1] as 'HIBA']
  return { verdict: v, body: text.slice(m[0].length) }
}

export async function askCoach(
  task: Task,
  step: Step,
  history: { input: string; reply: string }[],
  input: string,
  checker: string | undefined,
  onText: (full: string) => void,
  signal?: AbortSignal,
): Promise<string> {
  const res = await fetch('/api/coach', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal,
    body: JSON.stringify({
      task: { title: task.title, statement: task.statement },
      step: {
        prompt: step.prompt,
        answer: answerText(step),
        explain: step.explain,
        hints: step.hints,
        mistakes: (step.mistakes ?? []).map((m) => m.msg),
      },
      history,
      input,
      checker,
    }),
  })
  if (!res.body) throw new Error('nincs válasz')
  const reader = res.body.getReader()
  const dec = new TextDecoder()
  let full = ''
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    full += dec.decode(value, { stream: true })
    onText(full)
  }
  return full
}
