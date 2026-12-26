// Shared pieces of the Játszótér islands (Lab, Guided).
import { useEffect, useRef, useState } from 'react'
import katex from 'katex'
import '../lib/katexmacros'

export const tex = (s: string) => katex.renderToString(s, { throwOnError: false, strict: 'ignore' })
export const K = ({ t }: { t: string }) => <span dangerouslySetInnerHTML={{ __html: tex(t) }} />
export const buzz = (ms = 12) => { try { navigator.vibrate?.(ms) } catch {} }
export function shuffled<T>(a: T[]): T[] { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]] } return b }

// ---------- shared round logic ----------
export type Res = { ok: boolean; ms: number }
/** shown: the learner asked for the solution, so it is not called a wrong answer */
export type Verdict = null | { ok: boolean; msg?: string; shown?: boolean }
export function useRound(n: number, onFinish: (r: Res[]) => void) {
  const [i, setI] = useState(0)
  const [verdict, setVerdict] = useState<Verdict>(null)
  const [res, setRes] = useState<Res[]>([])
  const t0 = useRef(performance.now())
  useEffect(() => { t0.current = performance.now() }, [i])
  const answer = (ok: boolean, msg?: string, shown?: boolean) => {
    if (verdict) return
    const r = [...res, { ok, ms: performance.now() - t0.current }]
    setRes(r); setVerdict({ ok, msg, shown }); buzz(ok ? 12 : 60)
    if (ok) setTimeout(() => next(r), msg ? 1400 : 650)
  }
  const next = (r = res) => {
    setVerdict(null)
    if (i + 1 >= n) onFinish(r)
    else setI(i + 1)
  }
  return { i, verdict, answer, next: () => next(), res }
}

export function Banner({ v, onNext }: { v: Verdict; onNext: () => void }) {
  useEffect(() => {
    if (!v || v.ok) return
    const k = (e: KeyboardEvent) => { if (e.key === 'Enter') { e.preventDefault(); onNext() } }
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  }, [v])
  if (!v) return <div className="lab-banner" />
  return (
    <div className={'lab-banner ' + (v.ok || v.shown ? 'ok' : 'bad')}>
      <span>{v.ok ? '✓ Helyes' : v.shown ? 'Megoldás' : '✗ Nem ez'}{v.msg ? ' · ' : ''}{v.msg && <span dangerouslySetInnerHTML={{ __html: v.msg }} />}</span>
      {!v.ok && <button className="btn" onClick={onNext}>Tovább <kbd>Enter</kbd></button>}
    </div>
  )
}


export function fmtSI(v: number, unit: string) {
  const a = Math.abs(v); let p = ['', 1] as [string, number]
  for (const q of [['G', 1e9], ['M', 1e6], ['k', 1e3], ['', 1], ['m', 1e-3], ['µ', 1e-6], ['n', 1e-9], ['p', 1e-12]] as [string, number][]) if (a >= q[1] * 0.9999) { p = q; break }
  if (a < 1e-12) p = ['p', 1e-12]
  return (v / p[1]).toLocaleString('hu-HU', { maximumSignificantDigits: 3 }) + ' ' + p[0] + unit
}
