import { describe, it, expect } from 'vitest'
import { readFileSync, existsSync } from 'node:fs'
import { calcEval, texToCalc, checkFormula, checkSubst, numberOk, type GTask, type GNum, displayFracs } from '../src/lib/guided'

describe('calculator', () => {
  it('evaluates prefixes, functions and implicit products', () => {
    expect(calcEval('105,3M+10,7M')).toBeCloseTo(116e6)
    expect(calcEval('2×(75k+53k)')).toBeCloseTo(256e3)
    expect(calcEval('2π3')).toBeCloseTo(6 * Math.PI)
    expect(calcEval('ld(64)')).toBeCloseTo(6)
    expect(calcEval('20lg(10)')).toBeCloseTo(20)
    expect(calcEval('8,854E−12×0,01÷0,01')).toBeCloseTo(8.854e-12)
    expect(calcEval('√(2)^2')).toBeCloseTo(2)
    expect(calcEval('2+')).toBeNull()
  })
  it('converts TeX', () => {
    expect(calcEval(texToCalc('\\dfrac{8\\cdot10^{6}}{1+0{,}15}')!)).toBeCloseTo(8e6 / 1.15)
    expect(calcEval(texToCalc('20\\lg\\dfrac{4\\pi\\cdot10^4}{1}')!)).toBeCloseTo(101.98, 1)
    expect(calcEval(texToCalc('\\tfrac17\\cdot100')!)).toBeCloseTo(100 / 7)
    expect(calcEval(texToCalc('6\\log_2 64')!)).toBeCloseTo(36)
  })
})

const file = 'public/data/guided/VITMAB05.json'
describe.skipIf(!existsSync(file))('generated Infokomm exam tasks', () => {
  const tasks: GTask[] = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : []
  const nums = tasks.flatMap((t) => t.steps.filter((s): s is GNum => s.kind === 'num').map((s) => [t.id, s] as const))
  it('has every exam task', () => { expect(tasks.length).toBeGreaterThanOrEqual(80) })
  it('accepts the right formula and rejects a distractor', () => {
    for (const [id, s] of nums) if (s.rhs) {
      expect(checkFormula(s, s.vars!), id).toBe(true)
      const dis = s.ftiles!.find((t) => !s.vars!.includes(t))
      if (dis) expect(checkFormula(s, [dis, ...s.vars!.slice(1)]), id).toBe(false)
    }
  })
  it('accepts the right substitution and rejects a prefix slip', () => {
    for (const [id, s] of nums) if (s.vals) {
      expect(checkSubst(s, s.vals.map((v) => v.tex)), id).toBe(true)
      const slip = s.vtiles!.find((t) => /10\^\{-?\d+\}$/.test(t.tex) && !s.vals!.some((v) => v.tex === t.tex))
      const k = slip ? s.vals.findIndex((v) => slip.tex.startsWith(v.tex)) : -1
      if (slip && k >= 0 && s.rhsCalc) { const f = s.vals.map((v) => v.tex); f[k] = slip.tex; expect(checkSubst(s, f), id).toBe(false) }
    }
  })
  it('prefilled calculation gives the answer', () => {
    for (const [id, s] of nums) {
      if (s.prefill) expect(numberOk(calcEval(s.prefill)!, true, s), id + ' ' + s.prefill).toBe(true)
      expect(numberOk(s.value, s.si, s), id).toBe(true)
    }
  })
  it('choice steps have exactly one right option', () => {
    for (const t of tasks) for (const s of t.steps) if (s.kind === 'choice') expect(s.opts.filter((o) => o.ok).length, t.id).toBe(1)
  })
})

describe('displayFracs', () => {
  it('enlarges only the fractions display mode would draw full size', () => {
    expect(displayFracs('a=\\frac{4\\pi b}{c}-\\frac12 d')).toBe('a=\\dfrac{4\\pi b}{c}-\\dfrac12 d')
    expect(displayFracs('\\frac{\\frac{a}{b}}{c}+\\frac ab')).toBe('\\dfrac{\\frac{a}{b}}{c}+\\dfrac ab')
    expect(displayFracs('10^{\\frac{a}{10}}\\sqrt{\\frac{a}{b}}')).toBe('10^{\\frac{a}{10}}\\sqrt{\\dfrac{a}{b}}')
    expect(displayFracs('\\frac{{\\boxed{a}}}{{\\boxed{b}}}+\\frac{x}{y}')).toBe('\\dfrac{{\\boxed{a}}}{{\\boxed{b}}}+\\dfrac{x}{y}')
  })
})
