import { describe, expect, it } from 'vitest'
import { TASKS } from '.'
import { QUIZ } from './kviz'
import { KEZI } from './vizsgaEselyKezi'
import { NAPOK, RECEPTEK } from './karacsonyiTerv'

const van = (id: string) => TASKS.some((t) => t.id === id)

describe('5 napos terv', () => {
  it('5 nap, napi kb. 60 perc (az esti értékelés ráadás)', () => {
    expect(NAPOK.map((n) => n.nap)).toEqual([1, 2, 3, 4, 5])
    for (const n of NAPOK.slice(0, 4)) expect(n.lepesek.reduce((s, l) => s + l.perc, 0), `${n.nap}. nap`).toBe(60)
  })
  it('egyedi lépés-azonosítók', () => {
    const ids = NAPOK.flatMap((n) => n.lepesek.map((l) => l.id))
    expect(new Set(ids).size).toBe(ids.length)
  })
  it('minden hivatkozott feladat létezik', () => {
    for (const r of Object.values(RECEPTEK)) for (const id of r.feladatok) expect(van(id), id).toBe(true)
    for (const n of NAPOK) for (const l of n.lepesek) {
      const a = l.akcio
      const ids = 'taskId' in a ? [a.taskId] : 'taskIds' in a ? a.taskIds : 'feladatok' in a ? a.feladatok : []
      for (const id of ids) expect(van(id), `${l.id}: ${id}`).toBe(true)
    }
  })
  it('a mini-vizsga feladatait előtte nem gyakorolja a terv (félretett változatok)', () => {
    const gyak = new Set(NAPOK.slice(0, 4).flatMap((n) => n.lepesek.flatMap((l) => ('taskId' in l.akcio ? [l.akcio.taskId] : []))))
    const mini = NAPOK[4].lepesek.find((l) => l.akcio.kind === 'minivizsga')!.akcio as { taskIds: string[] }
    for (const id of mini.taskIds) expect(gyak.has(id), id).toBe(false)
  })
  it('minden célzott kvízhez van legalább 15 kihagyhatatlan kártya', () => {
    for (const n of NAPOK) for (const l of n.lepesek) if (l.akcio.kind === 'kviz') {
      const fs = l.akcio.feladatok
      const db = QUIZ.filter((q) => KEZI[q.id]?.[2].some((f) => fs.includes(f))).length
      expect(db, l.id).toBeGreaterThanOrEqual(15)
    }
  })
})
