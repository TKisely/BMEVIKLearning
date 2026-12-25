import { describe, expect, it } from 'vitest'
import { QUIZ } from './kviz'
import { ROVIDITESEK } from './roviditesek'

// betűszónak látszó, de nem feloldandó jelek (kártya- és feladatazonosítók, időrés-sorszám, protokollüzenet-nevek stb.)
const NEM_ROVIDITES = /^(K\d{3}|T\d{3}|F\d+|M\d|TS\d+|A[12]|II|OK|TV|CD|RE|HU|LC|LSB|INVITE|BYE|SUBMIT|SRI4SM|PDF|README|QUIZ|TMIT)$/

describe('rövidítések', () => {
  it('a kvízben minden betűszónak van feloldása a szótárban', () => {
    const hianyzik = new Set<string>()
    for (const q of QUIZ) {
      const szoveg = [q.feladat, q.q, q.correct, q.why, ...q.wrong.map((w) => w.text)].join(' ').replace(/\$\$[\s\S]*?\$\$|\$[^$]*\$/g, ' ')
      for (const m of szoveg.matchAll(/(?<![A-Za-zÁÉÍÓÖŐÚÜŰáéíóöőúüű0-9_\\])([A-Z][A-Z0-9]{1,6})(?![A-Za-záéíóöőúüű0-9_])/g)) {
        if (!ROVIDITESEK[m[1]] && !NEM_ROVIDITES.test(m[1])) hianyzik.add(`${m[1]} (${q.id})`)
      }
    }
    expect([...hianyzik]).toEqual([])
  })
})
