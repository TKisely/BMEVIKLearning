import { describe, expect, it } from 'vitest'
import type { QuizItem } from '../engine/types'
import { distribute, pickByTopic, pickRound, record, requeueAt, shuffled, weight } from './kviz'

const mk = (i: number): QuizItem => ({ id: `kv01_${String(i).padStart(3, '0')}`, tema: 1, kind: 'fogalom', q: 'q', correct: 'a', wrong: [{ text: 'b', is: 'bbbb', tema: 1 }, { text: 'c', is: 'cccc', tema: 1 }], why: 'mert így van, jegyezd meg', source: 'saját' })
const items = Array.from({ length: 30 }, (_, i) => mk(i))

describe('gyorskvíz', () => {
  it('nincs ismétlődés, a kért hossz', () => {
    const r = pickRound(items, 20, {})
    expect(r.length).toBe(20)
    expect(new Set(r.map((q) => q.id)).size).toBe(20)
  })
  it('a rontott kérdés előre kerül, a jól tudott hátra', () => {
    let p = {}
    p = record(p, items[0].id, false)
    for (let k = 0; k < 3; k++) p = record(p, items[1].id, true)
    expect(weight((p as Record<string, never>)[items[0].id])).toBeGreaterThan(weight(undefined))
    let hit0 = 0, hit1 = 0
    for (let k = 0; k < 300; k++) { const r = pickRound(items, 5, p).map((q) => q.id); if (r.includes(items[0].id)) hit0++; if (r.includes(items[1].id)) hit1++ }
    expect(hit0).toBeGreaterThan(hit1 * 3)
  })
  it('keverés: mindhárom index egyszer', () => {
    expect([...shuffled()].sort()).toEqual([0, 1, 2])
  })
  it('szétosztás: gyakori téma több, összeg stimmel, max a meglévő', () => {
    const d = distribute(20, [12, 15], { 12: 20, 15: 20 })
    expect(d[12] + d[15]).toBe(20)
    expect(d[12]).toBeGreaterThan(d[15])
    expect(distribute(50, [1], { 1: 7 })[1]).toBe(7)
  })
  it('témánkénti sorsolás a kért darabszámmal', () => {
    const mixed = [...items, ...items.map((q) => ({ ...q, id: q.id.replace('kv01', 'kv02'), tema: 2 }))]
    const r = pickByTopic(mixed, { 1: 3, 2: 5 }, {})
    expect(r.filter((q) => q.tema === 1).length).toBe(3)
    expect(r.filter((q) => q.tema === 2).length).toBe(5)
  })
  it('lánc: egyben, sorrendben kerül be, és a visszarakás nem vágja ketté', () => {
    const lanc = [1, 2, 3].map((p) => ({ ...mk(100 + p), chain: { id: 'L1', part: p, title: 'lánc' } }))
    const pool = [...items, ...lanc]
    for (let k = 0; k < 50; k++) {
      const r = pickRound(pool, 12, {})
      const i = r.findIndex((q) => q.chain)
      if (i < 0) continue
      expect(r.slice(i, i + 3).map((q) => q.chain?.part)).toEqual([1, 2, 3])
      expect(r.length).toBeLessThanOrEqual(12)
    }
    const seq = [mk(1), mk(2), mk(3), ...lanc, mk(4)]
    expect(requeueAt(seq, 0)).toBe(6)
  })
})

describe('saját jelölés (★ / ⊖)', () => {
  it('a ★ kérdés lényegesen gyakrabban, a ⊖ ritkábban jön, de nem tűnik el', () => {
    const items = Array.from({ length: 20 }, (_, i) => ({ id: `j${i}`, tema: 1, kind: 'fogalom', q: 'q', correct: 'a', wrong: [{ text: 'b', is: 'x', tema: 1 }, { text: 'c', is: 'y', tema: 1 }], why: 'w', source: 's' })) as QuizItem[]
    const jel = { j0: 1, j1: -1 } as const
    let cs = 0, anti = 0, sima = 0
    for (let k = 0; k < 2000; k++) {
      const r = pickRound(items, 3, {}, Math.random, jel).map((q) => q.id)
      if (r.includes('j0')) cs++
      if (r.includes('j1')) anti++
      if (r.includes('j2')) sima++
    }
    expect(cs).toBeGreaterThan(sima * 2.5)
    expect(anti).toBeLessThan(sima * 0.5)
    expect(anti).toBeGreaterThan(0)
  })
})
