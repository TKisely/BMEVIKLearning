// A feladat-adatbázis önellenőrzése (content.test.ts: minden feladat; draft.test.ts: egy fájl): minden lépés helyes válasza átmegy, a tipikus hibák nem mennek át helyesként,
// minden KaTeX-képlet hibátlanul renderel, az azonosítók egyediek.
import katex from 'katex'
import { describe, expect, it } from 'vitest'
import { checkAnswer } from '../engine/check'
import type { Expected, Task } from '../engine/types'

function canonical(e: Expected): string {
  switch (e.kind) {
    case 'number':
      return `${String(e.value).replace('.', ',')} ${e.unit}`.trim()
    case 'term':
      return e.accept[0]
    case 'set':
      return e.items.map((i) => i[0]).join(', ')
    case 'formula':
      return e.expr
    case 'choice':
      return String(e.options.findIndex((o) => o.correct))
  }
}

function texts(t: Task): string[] {
  const out = [t.statement, t.start, t.summary, t.title]
  for (const s of t.steps) {
    out.push(s.prompt, s.explain, ...s.hints, ...(s.mistakes ?? []).map((m) => m.msg))
    if (s.expected.kind === 'choice') for (const o of s.expected.options) out.push(o.text, o.why ?? '')
  }
  return out
}

function mathOf(s: string): string[] {
  const out: string[] = []
  const disp = s.split(/\$\$([\s\S]+?)\$\$/)
  disp.forEach((p, i) => {
    if (i % 2 === 1) out.push(p)
    else for (const m of p.matchAll(/\$([^$]+)\$/g)) out.push(m[1])
  })
  return out
}

export function validateTasks(TASKS: Task[], topicIds: string[]) {
  describe('adatbázis', () => {
    it('egyedi azonosítók, ismert témák', () => {
      const ids = TASKS.map((t) => t.id)
      expect(new Set(ids).size).toBe(ids.length)
      for (const t of TASKS) {
        expect(topicIds).toContain(t.topic)
        expect(new Set(t.steps.map((s) => s.id)).size).toBe(t.steps.length)
        expect(t.steps.length).toBeGreaterThan(0)
      }
    })
  })

  for (const t of TASKS) {
    describe(`${t.exam} ${t.title}`, () => {
      it('KaTeX', () => {
        for (const s of texts(t)) for (const m of mathOf(s)) {
          expect(() => katex.renderToString(m, { throwOnError: true, strict: false }), `${t.id}: $${m}$`).not.toThrow()
        }
      })
      for (const s of t.steps) {
        it(`lépés ${s.id}`, () => {
          const e = s.expected
          expect(s.hints.length, `${t.id}/${s.id}: legalább egy tipp`).toBeGreaterThan(0)
          if (e.kind === 'choice') {
            expect(e.options.filter((o) => o.correct).length, `${t.id}/${s.id}: pontosan egy helyes opció`).toBe(1)
            for (const o of e.options) if (!o.correct) expect(o.why, `${t.id}/${s.id}: rossz opció magyarázat nélkül: ${o.text}`).toBeTruthy()
            // a helyes opció ne árulja el magát a hosszával
            const c = e.options.find((o) => o.correct)!.text.length
            const w = Math.max(...e.options.filter((o) => !o.correct).map((o) => o.text.length))
            expect(c > 1.5 * w && c - w > 25, `${t.id}/${s.id}: a helyes opció feltűnően hosszabb (${c} vs ${w} karakter)`).toBe(false)
          }
          expect(checkAnswer(canonical(e), e).ok, `${t.id}/${s.id}: a helyes válasz nem megy át: ${canonical(e)}`).toBe(true)
          for (const m of s.mistakes ?? []) {
            const wrong = canonical(m.when)
            const r = checkAnswer(wrong, e, s.mistakes)
            expect(r.ok, `${t.id}/${s.id}: a tipikus hiba helyesnek számít: ${wrong}`).toBe(false)
            expect(r.feedback, `${t.id}/${s.id}: a tipikus hibára nem a célzott üzenet jön: ${wrong}`).toBe(m.msg)
          }
        })
      }
    })
  }
}
