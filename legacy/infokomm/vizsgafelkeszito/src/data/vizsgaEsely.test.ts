import { describe, expect, it } from 'vitest'
import { QUIZ } from './kviz'
import { KEZI } from './vizsgaEselyKezi'
import { FELADAT_NEV, eselyTerkep } from './vizsgaEsely'

const V = new Set('a1 a2 a3 a4 b9 b2 b3 b4 b5 b7 c1 c2 c3 c4 c5 c6 c7 c8 d1 d2 d3 d6 d7 e8'.split(' ').map((x) => `v26_${x}`))

describe('vizsga-esély címkék (kártyánkénti kézi döntés)', () => {
  it('minden kártyáról van döntés, és nincs fölös bejegyzés', () => {
    const ids = new Set(QUIZ.map((q) => q.id))
    expect(QUIZ.filter((q) => !KEZI[q.id]).map((q) => q.id)).toEqual([])
    expect(Object.keys(KEZI).filter((k) => !ids.has(k))).toEqual([])
  })
  it('a hivatkozott feladatok léteznek, és a címke összhangban van velük', () => {
    for (const [id, [v, g, fs, indok]] of Object.entries(KEZI)) {
      for (const f of fs) expect(FELADAT_NEV[f], `${id}: ${f}`).toBeTruthy()
      expect(v, `${id} várható ↔ V-feladat`).toBe(fs.some((f) => V.has(f)))
      if (v || g) expect(fs.length, id).toBeGreaterThan(0)
      expect(indok.length, id).toBeGreaterThan(5)
    }
  })
  it('a térkép minden kérdést lefed', () => expect(eselyTerkep(QUIZ).size).toBe(QUIZ.length))
})
