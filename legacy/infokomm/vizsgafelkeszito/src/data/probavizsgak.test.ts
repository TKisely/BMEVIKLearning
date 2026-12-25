import { describe, expect, it } from 'vitest'
import { TASKS, groupOf } from '.'
import { PROBAVIZSGAK } from './probavizsgak'

describe('januári próbavizsgák', () => {
  it('minden feladat létezik, a 2024–26-os csoportból, soronként 8, ismétlés nélkül', () => {
    const all = PROBAVIZSGAK.flatMap((p) => p.taskIds)
    expect(new Set(all).size).toBe(all.length)
    for (const p of PROBAVIZSGAK) {
      expect(p.taskIds).toHaveLength(8)
      for (const id of p.taskIds) {
        const t = TASKS.find((x) => x.id === id)
        expect(t, id).toBeDefined()
        expect(groupOf(t!)).toBe('vizsga2426')
      }
    }
  })
  it('minden sorban van rádió, digitális, kód és mobil feladat', () => {
    for (const p of PROBAVIZSGAK) {
      const topics = new Set(p.taskIds.map((id) => TASKS.find((x) => x.id === id)!.topic))
      for (const tp of ['v26_radio', 'v26_digit', 'v26_kod', 'v26_mobil']) expect(topics.has(tp as never), `${p.id} ${tp}`).toBe(true)
    }
  })
})
