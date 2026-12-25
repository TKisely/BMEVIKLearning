import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import { search } from '../src/lib/search'

const idx = JSON.parse(fs.readFileSync('public/data/search.json', 'utf8'))
const top = (q: string, n = 3) => search(q, idx, [], n).hits.map((h) => idx.records[h.idx])

describe('Tudástár search', () => {
  for (const q of ['heterodin', 'szuperhet', 'tukorfrekvencia', 'tükörfrekvencia']) {
    it(`"${q}" finds superhet material in top 3`, () => {
      const r = top(q)
      expect(r.length).toBeGreaterThan(0)
      expect(r.some((x) => x.m.includes('ik-szuperheterodin') || x.m.includes('ik-tukorfrekvencia'))).toBe(true)
    })
  }
  it('field filters narrow to course and type', () => {
    const r = search('kurzus:emt tipus:zh', idx, [], 1000).hits.map((h) => idx.records[h.idx])
    expect(r.length).toBeGreaterThan(10)
    expect(r.every((x) => x.c === 'VIHVAC03' && x.k === 'zh-feladat')).toBe(true)
  })
  it('lépésfeszültség finds EMT grounding', () => {
    expect(top('lépésfeszültség', 5).some((x) => x.c === 'VIHVAC03')).toBe(true)
  })
})
