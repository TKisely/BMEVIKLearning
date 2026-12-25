// Lists substituted values the learner cannot trace: not in the statement, not from an earlier step, not a
// known constant. Heuristic: about 34 known false positives remain (see docs/PROJECT_KNOWLEDGE.md).
import { readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { parseSubs, texToCalc, calcEval, unitOf } from '../src/lib/guided'
const dir = fileURLToPath(new URL('../content/courses/', import.meta.url))
const CONST = [299792458, 3e8, 3e5, 8.854e-12, 8.85e-12, 4 * Math.PI * 1e-7, 1.2566e-6, Math.PI, 2 * Math.PI, Math.E, 1.38e-23, 8.988e9, 9e9, 1/(4*Math.PI*8.854e-12), 1.602e-19, 1.6e-19, 377, 120 * Math.PI, 9.81, 343, 340, 0, 1, 2, 10, 20, 100, 1000, 180, 360, 90]
const near = (a: number, b: number) => (b === 0 ? Math.abs(a) < 1e-12 : Math.abs(a - b) / Math.abs(b) < 0.006)
// every number written in a text (math or prose), with SI-scaled variants when a unit follows
function numbers(t: string): number[] {
  const out: number[] = []
  const s = t.replace(/\$/g, ' ').replace(/(^|[^\d.,])10\^\{?(-?\d+)\}?/g, '$11e$2').replace(/\{,\}/g, ',').replace(/\\[ ,;!]/g, ' ').replace(/\\cdot\s*10\^\{?(-?\d+)\}?/g, 'e$1').replace(/\\mathrm\{([^}]*)\}/g, '$1').replace(/\\frac\{?(\d+)\}?\{?(\d+)\}?/g, '$1/$2').replace(/\\dfrac\{?(\d+)\}?\{?(\d+)\}?/g, '$1/$2')
  for (const m of s.matchAll(/(-?\d+(?:[.,]\d+)?(?:e-?\d+)?)(?:\s*\/\s*(\d+(?:[.,]\d+)?))?\s*([a-zA-Zµμ°%Ω][a-zA-Zµμ°%Ω/^0-9²³]*)?/g)) {
    let v = parseFloat(m[1].replace(',', '.'))
    if (m[2]) out.push(v / parseFloat(m[2].replace(',', '.')))
    out.push(v)
    if (m[3]) { const u = unitOf(m[3]); if (u.f !== 1) out.push(v * u.f) }
  }
  return out
}
let tot = 0; const miss: string[] = []
for (const c of readdirSync(dir)) for (const f of readdirSync(dir + c + '/exercises').filter((x) => x.endsWith('.json'))) {
  for (const e of JSON.parse(readFileSync(dir + c + '/exercises/' + f, 'utf8'))) {
    if (!['vizsgafeladat', 'zh-feladat'].includes(e.tipus)) continue
    const pool = numbers((e.statement ?? '') + ' ' + (e.start ?? ''))
    for (const s of e.steps) {
      const here = [...pool, ...numbers(s.prompt ?? '')]
      if (s.answer?.kind === 'number' && s.explain) {
        for (const sub of parseSubs(s.explain) ?? []) {
          if (sub.value == null) continue
          tot++
          const si = sub.value * unitOf(sub.unit).f
          const ok = [sub.value, si].some((v) => here.some((p) => near(p, v)) || CONST.some((k) => near(k, Math.abs(v))))
          if (!ok) miss.push(`${c}|${f}|${e.id}|${s.id}|${sub.v} ↦ ${sub.num} ${sub.unit}`)
        }
      }
      // later steps may use this step's answer (any unit) and every number in its explain/prompt
      if (s.answer?.kind === 'number') { pool.push(s.answer.value, s.answer.value * unitOf(s.answer.unit ?? '').f, ...(s.answer.alt ?? [])) }
      pool.push(...numbers(s.explain ?? ''))
    }
  }
}
console.log(miss.join('\n'))
console.log(`${miss.length} of ${tot} substituted values not traceable`)
