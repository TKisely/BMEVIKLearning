// A gyorskvíz kérdéseinek önellenőrzése (kviz.test.ts: mind; KVIZ=kv05 a kviz.test.ts-sel: egy fájl).
import katex from 'katex'
import { describe, expect, it } from 'vitest'
import type { QuizItem } from '../engine/types'
import { mathOf, symbols, symbolsOfText } from './quizSymbols'

const plain = (s: string) => s.toLowerCase().replace(/[\s$\\{}.,;:()]/g, '')

export function validateQuiz(items: QuizItem[]) {
  it('egyedi azonosítók, érvényes téma', () => {
    const ids = items.map((q) => q.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const q of items) {
      expect(q.id, q.id).toMatch(/^kv\d{2}_\d{3}$/)
      expect(q.id.slice(2, 4), q.id).toBe(String(q.tema).padStart(2, '0'))
      expect(q.tema).toBeGreaterThanOrEqual(1)
      expect(q.tema).toBeLessThanOrEqual(16)
    }
  })
  it('láncok: azonos téma és cím, a részek 1..n sorban, egymás után', () => {
    const chains = new Map<string, QuizItem[]>()
    for (const q of items) if (q.chain) chains.set(q.chain.id, [...(chains.get(q.chain.id) ?? []), q])
    for (const [id, qs] of chains) {
      expect(qs.length, `${id}: legalább 2 rész`).toBeGreaterThanOrEqual(2)
      expect(qs.map((q) => q.chain!.part), id).toEqual(qs.map((_, i) => i + 1))
      expect(new Set(qs.map((q) => q.tema)).size, id).toBe(1)
      expect(new Set(qs.map((q) => q.chain!.title)).size, id).toBe(1)
    }
  })
  for (const q of items) {
    describe(`${q.id} ${q.q.slice(0, 50)}`, () => {
      it('három különböző opció, magyarázatokkal', () => {
        const opts = [q.correct, q.wrong[0].text, q.wrong[1].text]
        expect(new Set(opts.map(plain)).size, q.id).toBe(3)
        for (const o of opts) expect(o.trim().length, q.id).toBeGreaterThan(0)
        for (const w of q.wrong) expect(w.is.trim().length, `${q.id}: a rossz opció „is” mezője`).toBeGreaterThan(3)
        expect(q.why.trim().length, q.id).toBeGreaterThan(10)
      })
      it('a helyes opció hossza nem árulkodó', () => {
        const len = (s: string) => s.replace(/\$[^$]*\$/g, 'xxxx').length
        const c = len(q.correct), m = Math.max(len(q.wrong[0].text), len(q.wrong[1].text))
        expect(c <= Math.max(m * 1.5, m + 20), `${q.id}: a helyes opció sokkal hosszabb (${c} vs ${m})`).toBe(true)
      })
      it('rossz opciók: létező tartalom, legalább egy ugyanabból a témából', () => {
        for (const w of q.wrong) {
          expect(Number.isInteger(w.tema) && w.tema >= 1 && w.tema <= 16, `${q.id}: wrong.tema`).toBe(true)
          expect(/nem létez|kitalált|hibás képlet|(^|[\s(„])elírt|rossz képlet|tipikus hib/i.test(w.is), `${q.id}: az „is” szerint a rossz opció nem létező/hibás tartalom: ${w.is}`).toBe(false)
        }
        expect(q.wrong.some((w) => w.tema === q.tema), `${q.id}: legalább egy rossz opció a kérdés témájából (${q.tema}) legyen`).toBe(true)
      })
      it('nincs torzított vagy átrendezett képlet (ugyanazok a betűk) – kivéve a jelölt, valódi közeli képletet', () => {
        const opts = [q.correct, q.wrong[0].text, q.wrong[1].text]
        for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) {
          const a = opts[i], b = opts[j]
          if (!mathOf(a).length || !mathOf(b).length) continue
          const sa = [...symbolsOfText(a)].sort().join(','), sb = [...symbolsOfText(b)].sort().join(',')
          const kozeli = (j > 0 && q.wrong[j - 1].kozeli) || (i > 0 && q.wrong[i - 1].kozeli)
          expect(kozeli || !(symbolsOfText(a).size >= 2 && sa === sb), `${q.id}: két opció ugyanazokból a betűkből áll (átrendezés/torzítás): „${a}” ~ „${b}”`).toBe(true)
        }
      })
      it('képletválasz: a bal oldal (mit számolunk) ki van írva, pl. $L_{cs}=\\ldots$', () => {
        // csak képletből álló opció, amely nem puszta szám/érték (pl. $19\,\mathrm{kHz}$) és nem egy képlet „tagja”
        const csakKeplet = (s: string) => /^\$[^$]+\$$/.test(s.trim())
        const ertek = (s: string) => /^\$[\d\s{},.\\pm-]*(\\[a-z]+\s*)?(\\,)?(\\mathrm\{[^}]*\}|\\ldots[\d{},\\]*\\,\\mathrm\{[^}]*\})?\$$/.test(s.trim()) || /^\$\d+\$$/.test(s.trim())
          || /^\$(\\[td]?frac|\\sqrt|[\d{}])+\$$/.test(s.trim())  // puszta szám, pl. $\tfrac12$, $\tfrac1{\sqrt2}$
          || /^\$[\d{},.]+\^\{-?\d+\}(\\,)?\\mathrm\{[^}]*\}\$$/.test(s.trim())  // hatványos érték egységgel, pl. $10^{-12}\,\mathrm{W/m^2}$
        const reláció = /=|\\approx|\\propto|\\le|\\ge|<|>/
        const tag = /\btag/i.test(q.q) || /értékre méretez/i.test(q.q)
        for (const o of [q.correct, q.wrong[0].text, q.wrong[1].text]) {
          if (!csakKeplet(o) || ertek(o) || tag) continue
          expect(reláció.test(o), `${q.id}: a képletes opcióból hiányzik a bal oldal (mi egyenlő vele?): ${o}`).toBe(true)
        }
      })
      it('a kérdés nem árulja el a választ (jelölés csak a helyes opcióban)', () => {
        const inQ = symbolsOfText(q.q), inC = symbolsOfText(q.correct)
        const inW = new Set([...symbolsOfText(q.wrong[0].text), ...symbolsOfText(q.wrong[1].text)])
        const clue = [...inQ].filter((x) => inC.has(x) && !inW.has(x))
        expect(clue, `${q.id}: a kérdésben szereplő jelölés csak a helyes opcióban van: ${clue.join(', ')}`).toEqual([])
      })
      it('jelölések: minden megjelenő szimbólum (kérdés, feladat, opciók, magyarázatok) meg van magyarázva', () => {
        const need = new Set([q.q, q.feladat ?? '', q.correct, q.why, q.pelda ?? '', q.wrong[0].text, q.wrong[0].is, q.wrong[1].text, q.wrong[1].is].flatMap((t) => [...symbolsOfText(t)]))  // a feladat-szöveg adatait a why/jel magyarázza, ha kell
        if (!need.size) return
        expect(q.jel?.length, `${q.id}: hiányzik a jel mező (${[...need].join(', ')})`).toBeGreaterThan(0)
        const have = new Set<string>()
        for (const [k, v] of q.jel ?? []) {
          expect(v.trim().length, `${q.id}: üres magyarázat: ${k}`).toBeGreaterThan(3)
          for (const x of symbols(k.replace(/^\$|\$$/g, ''))) have.add(x)
        }
        const missing = [...need].filter((x) => !have.has(x))
        expect(missing, `${q.id}: magyarázat nélküli jelölés`).toEqual([])
      })
      it('a kérdés egyetlen rövid, egyértelmű kérdés (az adatok a „feladat” mezőbe)', () => {
        expect(/^\s*[a-h]\)\s/.test(q.q), `${q.id}: a kérdés ne kezdődjön betűjellel (a felület teszi elé): ${q.q.slice(0, 40)}`).toBe(false)
        expect(/(^|[\s;,(])[a-h]\)\s/.test(q.q.replace(/\$[^$]*\$/g, ' ')), `${q.id}: a kérdés ne soroljon/hivatkozzon részkérdés-betűjelet (a), b)…): ${q.q.slice(0, 60)}`).toBe(false)
        expect((q.q.match(/\?/g) ?? []).length, `${q.id}: egy kérdésben egy kérdés legyen: ${q.q}`).toBeLessThanOrEqual(1)
        expect(q.q.replace(/\$[^$]*\$/g, 'xx').length, `${q.id}: túl hosszú kérdés (a helyzetet tedd a feladat mezőbe): ${q.q.slice(0, 60)}`).toBeLessThanOrEqual(170)
        if (q.feladat) expect(/\?/.test(q.feladat), `${q.id}: a feladat mezőben ne legyen kérdés`).toBe(false)
      })
      it('KaTeX', () => {
        for (const s of [q.q, q.feladat ?? '', q.correct, q.why, q.pelda ?? '', ...q.wrong.flatMap((w) => [w.text, w.is]), ...(q.jel ?? []).flat()])
          for (const m of mathOf(s)) expect(() => katex.renderToString(m, { throwOnError: true, strict: false }), `${q.id}: $${m}$`).not.toThrow()
      })
    })
  }
}
