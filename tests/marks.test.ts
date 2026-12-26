import { describe, expect, it } from 'vitest'
import { progressOf, shareHue, type StepLike } from '../src/lib/marks'

const s = (status: StepLike['status'], tries = 1, hints = 0, skipped = false): StepLike => ({ status, tries, hints, skipped })
const marks = (st: StepLike[], cur: number, o: { finished?: boolean; exam?: boolean; self?: boolean[] } = {}) => progressOf(st, cur, !!o.finished, !!o.exam, o.self ?? st.map(() => false)).marks

describe('progress inside a task', () => {
  it('shows how each question went and where the learner is', () => {
    expect(marks([s('right'), s('right', 2), s('right', 1, 1), s('shown'), s('open', 0), s('open', 0)], 4)).toEqual(['ok', 'help', 'help', 'miss', 'cur', ''])
  })
  it('a wrong try keeps the question current, a self rated one is over', () => {
    expect(marks([s('wrong')], 0)).toEqual(['cur'])
    expect(marks([s('wrong')], 0, { self: [true] })).toEqual(['miss'])
  })
  it('the mock exam does not give away what was right', () => {
    expect(marks([s('right'), s('wrong'), s('open', 0)], 2, { exam: true })).toEqual(['done', 'done', 'cur'])
  })
  it('questions jumped over count as right when the final result is right at first', () => {
    expect(marks([s('open', 0, 0, true), s('open', 0)], 1)).toEqual(['skip', 'cur'])
    expect(marks([s('open', 0, 0, true), s('right')], 1, { finished: true })).toEqual(['ok', 'ok'])
  })
  it('one miss does not paint a task red: green at 100 %, yellow at 70 %, red from 40 % down', () => {
    expect([1, 0.7, 0.4, 0.2, 0].map(shareHue)).toEqual([125, 48, 4, 4, 4])
    expect(shareHue(5 / 6)).toBeGreaterThan(70)
    for (let k = 1; k <= 20; k++) expect(shareHue(k / 20)).toBeGreaterThanOrEqual(shareHue((k - 1) / 20))
  })
})
