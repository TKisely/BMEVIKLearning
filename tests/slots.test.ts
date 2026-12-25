import { describe, it, expect } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'
import katex from 'katex'
import { wordTex, symbolNames, wordNames } from '../src/lib/symnames'

// every formula with tiles must render as TeX with its slot boxes (same wrapper as Guided.tsx TexSlots)
const slot = (i: string) => `{\\htmlData{slot=${i}, st=empty}{\\boxed{\\vphantom{Ag}\\kern0.15em \\phantom{M}\\kern0.15em}}}`
const guides: any[] = []
for (const c of ['VITMAB05', 'VIHVAC03'])
  for (const u of readdirSync(`public/data/ex/${c}`))
    for (const e of JSON.parse(readFileSync(`public/data/ex/${c}/${u}`, 'utf8'))) for (const s of e.steps) if (s.guide) guides.push(s.guide)

describe('formula slots', () => {
  it('render without KaTeX errors', () => {
    expect(guides.length).toBeGreaterThan(500)
    const bad = guides.filter((g) => {
      try {
        katex.renderToString(g.lhs + '=' + g.rhs.replace(/⟦(\d+)⟧/g, (_: string, i: string) => slot(i)), { displayMode: true, throwOnError: true, strict: 'ignore', trust: (x: any) => x.command === '\\htmlData' })
        return false
      } catch { return true }
    })
    expect(bad.map((g) => g.lhs + '=' + g.rhs)).toEqual([])
  })
  it('formula in words renders and reads right on the Győr task', () => {
    const named = guides.filter((g) => g.wl)
    expect(named.length).toBeGreaterThan(100)
    const bad = named.filter((g) => { try { katex.renderToString(wordTex(g.lhs, g.rel, g.rhs, g.vars, g), { displayMode: true, throwOnError: true, strict: 'ignore' }); return false } catch { return true } })
    expect(bad).toEqual([])
    const n = symbolNames(['a) Mekkora egy átlagos cella területe ($T_c$)?', '$T_c=T/n_c$, ahol $T$ a város területe, $n_c$ a cellák száma.'])
    expect(wordNames('T_c', ['T', 'n_c'], n)).toEqual({ wl: 'átlagos cella területe', wv: ['város területe', 'cellák száma'] })
    // a list of symbols before one name is not a name for the last symbol
    expect(symbolNames(['ahol $R$, $G$, $B$ a vörös, zöld és kék összetevő']).get('B')).toBeUndefined()
  })
})

import { checkFormula, inForm } from '../src/lib/guided'
describe('formula chains', () => {
  it('n_k = n_c/N = T/T_k: both forms are accepted and each has its own substitution', () => {
    const g = guides.find((x) => x.lhs === 'n_k' && x.forms)
    expect(g).toBeTruthy()
    expect(checkFormula(g, ['n_c', 'N'])).toBe(true)
    const k = g.forms.findIndex((f: any) => f.vars.join() === 'T,T_k')
    expect(k).toBeGreaterThanOrEqual(0)
    expect(checkFormula(inForm(g, k), ['T', 'T_k'])).toBe(true)
    expect(inForm(g, k).prefill).toBe('170÷24')
    expect(g.ftiles).toEqual(expect.arrayContaining(['n_c', 'N', 'T', 'T_k']))
  })
})
