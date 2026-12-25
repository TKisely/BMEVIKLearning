// Képletgyűjtemény ellenőrzése:  npx vitest run src/data/kepletek.test.ts
import katex from 'katex'
import { describe, expect, it } from 'vitest'
import { KEPLETEK } from './kepletek'
import { mathOf, symbols, symbolsOfText } from './quizSymbols'

describe('képletgyűjtemény', () => {
  it('témánként 5–10 képlet, minden téma legfeljebb egyszer', () => {
    const temak = KEPLETEK.map((t) => t.tema)
    expect(new Set(temak).size).toBe(temak.length)
    for (const t of KEPLETEK) {
      expect(t.kepletek.length, `${t.tema}. téma`).toBeGreaterThanOrEqual(5)
      expect(t.kepletek.length, `${t.tema}. téma`).toBeLessThanOrEqual(10)
    }
  })
  for (const t of KEPLETEK) {
    t.kepletek.forEach((k, i) => {
      const id = `${t.tema}/${i + 1}: ${k.tex.slice(0, 40)}`
      it(id, () => {
        expect(k.tex.includes('$'), `${id}: a tex mező $ nélkül`).toBe(false)
        expect(k.mire.trim().length).toBeGreaterThan(5)
        expect(k.cim?.trim().length, `${id}: cím kell`).toBeGreaterThan(2)
        expect(k.cim.length, `${id}: rövid cím (≤ 45 karakter)`).toBeLessThanOrEqual(45)
        expect(k.cim.includes('$'), `${id}: a cím képlet nélkül`).toBe(false)
        const tex = [k.tex, ...mathOf(k.mire), ...mathOf(k.tipp ?? ''), ...k.jel.flatMap(([a, b]) => [a, ...mathOf(b)])]
        for (const m of tex) expect(() => katex.renderToString(m, { throwOnError: true, strict: false }), `${id}: ${m}`).not.toThrow()
        const van = new Set(k.jel.flatMap(([a]) => [...symbols(a)]))
        const kell = new Set([...symbols(k.tex), ...symbolsOfText(k.mire), ...symbolsOfText(k.tipp ?? '')])
        const hiany = [...kell].filter((s) => !van.has(s))
        expect(hiany, `${id}: magyarázat nélküli jel`).toEqual([])
      })
    })
  }
})
