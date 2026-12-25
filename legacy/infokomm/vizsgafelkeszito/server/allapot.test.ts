import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { ervenyes, ir, olvas } from './allapot.ts'

describe('allapot fájl', () => {
  it('visszaolvassa, amit kiírt', () => {
    const f = join(mkdtempSync(join(tmpdir(), 'allapot-')), 'al', 'allapot.json')
    expect(olvas(f)).toEqual({})
    const o = { 'vizsgafelkeszito-kviz-jelol-v1': '{"kv01_001":"csillag"}' }
    ir(o, f)
    expect(olvas(f)).toEqual(o)
  })
  it('csak a saját kulcsokat és szöveges értéket fogad el', () => {
    expect(ervenyes({ 'vizsgafelkeszito-x': '1' })).toBe(true)
    expect(ervenyes({ masik: '1' })).toBe(false)
    expect(ervenyes({ 'vizsgafelkeszito-x': 1 })).toBe(false)
    expect(ervenyes([])).toBe(false)
  })
})
