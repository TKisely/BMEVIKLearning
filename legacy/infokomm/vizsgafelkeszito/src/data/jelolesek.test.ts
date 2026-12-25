// A jelölésjegyzék (jelolesek.ts) betartása az összes adatfájlban.
import { describe, it, expect } from 'vitest'
import { JELOLESEK } from './jelolesek'

const FORRAS = import.meta.glob(['./**/*.ts', '!./**/*.test.ts', '!./jelolesek.ts'], { query: '?raw', import: 'default', eager: true }) as Record<string, string>
// TS-forrásban a backslash duplán áll
const src = (s: string) => s.replace(/\\\\/g, '\\')
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const token = (jel: string) => new RegExp('(?<![A-Za-z\\\\])' + esc(jel) + (/[A-Za-z}]$/.test(jel) ? '(?![A-Za-z_{])' : ''))
const JELPAR = /\[\s*'((?:[^'\\]|\\.)+)'\s*,\s*'((?:[^'\\]|\\.)+)'\s*\]/g
const JELTABLA = /jel: \[((?:\s*\[\s*'(?:[^'\\]|\\.)+'\s*,\s*'(?:[^'\\]|\\.)+'\s*\]\s*,?)+)\s*\]/g

describe('jelölésjegyzék', () => {
  for (const [fajl, nyers] of Object.entries(FORRAS)) {
    const s = src(nyers)
    it(`${fajl}: nincs tiltott írásmód`, () => {
      const hibak: string[] = []
      for (const j of JELOLESEK)
        for (const k of j.kerul) {
          if (k.mindenhol && token(k.jel).test(s)) hibak.push(`${k.jel} → ${j.jel} (${j.fogalom})`)
          if (k.leiras)
            for (const [, jel, leiras] of s.matchAll(JELPAR))
              if (jel === k.jel && k.leiras.test(leiras)) hibak.push(`jeltábla: ${jel} „${leiras}” → ${j.jel}`)
        }
      expect(hibak).toEqual([])
    })
    it(`${fajl}: egy jeltáblában egy fogalom = egy jel`, () => {
      const hibak: string[] = []
      for (const [, tabla] of s.matchAll(JELTABLA)) {
        const lat = new Map<string, string>()
        for (const [, jel, leiras] of tabla.matchAll(JELPAR)) {
          const kulcs = leiras.toLowerCase().replace(/\s*\[[^\]]*\]\s*$/, '').trim()
          const masik = lat.get(kulcs)
          if (masik && masik !== jel) hibak.push(`${masik} és ${jel}: „${leiras}”`)
          lat.set(kulcs, jel)
        }
      }
      expect(hibak).toEqual([])
    })
  }
})
