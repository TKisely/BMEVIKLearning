import { describe, expect, it } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'
import { exprToTex, naturalOrder } from '../src/lib/answer'
import { checkExercise, optionProblem } from '../src/lib/contentRules'

describe('answer options', () => {
  it('flags questions without a real choice', () => {
    expect(optionProblem({ kind: 'multi', options: [{ text: 'BSC beta', correct: true }] })).toBeTruthy()
    expect(optionProblem({ kind: 'term', accept: ['HLR'] })).toBeTruthy()
    expect(optionProblem({ kind: 'term', accept: ['nem'] })).toBeUndefined()
    expect(optionProblem({ kind: 'choice', options: [{ text: 'a', correct: true }, { text: 'b' }] })).toBeUndefined()
  })
  it('every exercise offers wrong options too', () => {
    const bad: string[] = []
    for (const c of readdirSync('content/courses')) for (const f of readdirSync(`content/courses/${c}/exercises`).filter((x) => x.endsWith('.json')))
      for (const e of JSON.parse(readFileSync(`content/courses/${c}/exercises/${f}`, 'utf8'))) for (const s of e.steps) { const p = optionProblem(s.answer); if (p) bad.push(`${e.id}/${s.id}: ${p}`) }
    expect(bad).toEqual([])
  })
  it('printed check boxes need a rewrite, the original in a fold and check box steps', () => {
    const k5 = (statement: string, answer: any) => checkExercise({ tipus: 'kartya', statement, steps: [{ id: 'a', prompt: 'x', explain: 'x', answer }] }).errors.filter((e) => e.rule === 'K5').length
    const options = [{ text: 'a', correct: true }, { text: 'b', why: 'x' }, { text: 'c', why: 'x' }]
    const fold = 'Átirat\n\n:::lenyithato Eredeti vizsgakiírás\n☐ a ☐ b\n:::'
    expect(k5(fold, { kind: 'multi', boxes: true, options })).toBe(0)
    expect(k5('☐ a ☐ b', { kind: 'multi', boxes: true, options })).toBe(1)
    expect(k5(fold, { kind: 'choice', options })).toBe(1)
  })
  it('keeps lettered statements in order', () => {
    expect(naturalOrder(['A) x', 'B) y'])).toBe(true)
    expect(naturalOrder(['0110111', '1100101', '0011110', '1001011', '1110101'])).toBe(false)
  })
})

describe('formula preview', () => {
  it('writes symbols like the tiles, never raw names', () => {
    expect(exprToTex('Delta_f/f_m')).toBe('\\frac{\\Delta f}{f_{m}}')
    expect(exprToTex('L_fej/t_sz')).toBe('\\frac{L_{\\mathrm{fej}}}{t_{\\mathrm{sz}}}')
    expect(exprToTex('2*U', { U: '\\hat U' })).toBe('2\\cdot\\hat U')
  })
})
