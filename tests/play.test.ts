// Plays every step of every exercise the way the interface does: the right answer must be reachable with what is on the
// screen and accepted, a wrong one must be refused. Runs on the built data (npm run build or npm run data first).
import { describe, expect, it } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'
import { formulaEquivalent, formulaTiles, numberMatches, parseNumber, termMatches } from '../src/lib/answer'
import { check, solved } from '../src/components/Player'
import { calcAnswer } from '../src/components/Guided'
import { calcEval, checkFormula, checkOps, checkSubst, numberOk } from '../src/lib/guided'

const all: any[] = []
for (const c of readdirSync('public/data/ex')) for (const f of readdirSync(`public/data/ex/${c}`)) all.push(...JSON.parse(readFileSync(`public/data/ex/${c}/${f}`, 'utf8')))
const steps = all.flatMap((e) => e.steps.map((s: any) => ({ id: `${e.id}/${s.id}`, s, a: s.answer })))
const run = (kind: string, f: (x: (typeof steps)[number]) => string | false | undefined) => {
  const bad = steps.filter((x) => !kind || x.a.kind === kind).flatMap((x) => { const m = f(x); return m ? [`${x.id}: ${m}`] : [] })
  expect(bad).toEqual([])
}
describe('every step can be played', () => {
  it('"Mutasd a megoldást" leaves only the right answer on the screen', () => {
    run('', ({ s, a }) => a.kind !== 'self' && !(a.kind === 'number'
      ? numberOk(calcEval(calcAnswer(a.value, a.unit ?? ''))!, true, { unit: a.unit ?? '', value: a.value, tol: a.tol ?? 0.01, alt: a.alt ?? [] })
      : check(s, { text: '', picked: [], tries: 1, hints: 0, status: 'open', ...solved(s) }).ok) && 'shown solution is not the right answer')
  })
  it('covers all kinds', () => expect(new Set(steps.map((x) => x.a.kind))).toEqual(new Set(['choice', 'multi', 'number', 'term', 'formula', 'self'])))
  it('choice and multi: something to decide', () => {
    run('choice', ({ a }) => a.options.filter((o: any) => o.correct).length !== 1 && 'not one right option')
    run('multi', ({ a }) => a.options.every((o: any) => o.correct) && 'no wrong option')
  })
  it('term: the right word or the needed digits are on the screen', () => {
    run('term', ({ a }) => {
      if (a.choices) return a.choices.filter((c: string) => termMatches(c, a.accept)).length !== 1 && 'choices'
      if (!a.bits) return 'needs the phone keyboard'
      const typed = a.display.replace(/[^\d]/g, '')
      return ([...typed].some((d) => !a.keys.includes(d)) && 'digit missing') || (!termMatches(typed, a.accept) && 'typed digits refused')
    })
  })
  it('formula: can be built from the tiles, wrong symbols are refused', () => {
    run('formula', ({ a }) => {
      const tiles = new Set([...formulaTiles(a.expr, a.vars), '1', '2', '4'])
      const need = (a.expr.match(/[A-Za-z_][A-Za-z_0-9]*\(?|\d+(?:\.\d+)?/g) ?? []) as string[]
      const miss = need.filter((t) => !tiles.has(t) && !tiles.has(t.replace('(', '')))
      if (miss.length) return 'missing tile ' + miss
      if (!formulaEquivalent(a.expr, a.expr, a.vars)) return 'right formula refused'
      const used = Object.keys(a.vars).filter((v) => need.includes(v)), extra = Object.keys(a.vars).filter((v) => !need.includes(v))
      if (!extra.length) return 'no wrong symbol among the tiles'
      return used.length > 0 && !!formulaEquivalent(a.expr.replace(new RegExp(`\\b${used[0]}\\b`, 'g'), extra[0]), a.expr, a.vars) && 'wrong symbol accepted'
    })
  })
  it('number: the answer is accepted, and the tiles lead to it', () => {
    run('number', ({ s, a }) => {
      const p = parseNumber(String(a.value).replace('.', ','), a.unit)
      if (!p || !numberMatches(p.value, a)) return 'own value refused'
      const g = s.guide
      if (!g?.rhs) return
      if (!checkFormula(g, g.vars)) return 'right formula refused'
      if (g.orhs && !checkOps(g, g.oslot.map((k: number) => [...g.vars, ...g.ops][k]))) return 'right formula refused with operator slots'
      if (g.vals && !checkSubst(g, g.vals.map((v: any) => v.tex))) return 'right substitution refused'
      if (g.ftiles?.every((t: string) => g.vars.includes(t))) return 'no wrong symbol among the tiles'
      if (g.prefill && !numberOk(calcEval(g.prefill)!, true, { unit: a.unit, value: a.value, tol: a.tol ?? 0.01, alt: a.alt ?? [] })) return 'calculation gives another result'
    })
  })
  it('texts are rendered: no raw markup, no formula error', () => {
    const bad: string[] = []
    const walk = (x: any, id: string) => {
      if (typeof x === 'string') { if (/katex-error/.test(x) || (/^</.test(x) && /\*\*|:::|\$[^$<]*\\[a-z]/.test(x.replace(/<annotation[\s\S]*?<\/annotation>/g, '')))) bad.push(id + ': ' + x.replace(/<annotation[\s\S]*?<\/annotation>|<[^>]+>/g, '').slice(0, 90)) }
      else if (x && typeof x === 'object') for (const v of Object.values(x)) walk(v, id)
    }
    for (const e of all) { walk({ a: e.statement, b: e.start, c: e.summary }, e.id); for (const s of e.steps) walk({ p: s.prompt, h: s.hints, x: s.explain, o: s.answer.options?.map((o: any) => [o.html, o.why]) }, `${e.id}/${s.id}`) }
    expect(bad).toEqual([])
  })
})

describe('touch screens', () => {
  const css = readFileSync('src/styles/global.css', 'utf8').split('\n').filter((l) => l.includes(':hover'))
  it('hover styles apply only where there is a real pointer (on a phone they stick to the last tapped element)', () => {
    expect(css.filter((l) => !/^@media \(hover: hover\)/.test(l))).toEqual([])
  })
  it('an option under the pointer does not look like a selected one', () => {
    expect(css.filter((l) => /\.(choice|full-opt|star):hover/.test(l) && /--blue-soft|--star\)/.test(l))).toEqual([])
  })
})
