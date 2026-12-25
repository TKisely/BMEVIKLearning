import { describe, it, expect } from 'vitest'
import { parseNumber, numberMatches, numberDiagnosis, termMatches, formulaEquivalent } from '../src/lib/answer'

describe('parseNumber', () => {
  it('decimal comma and arithmetic', () => {
    expect(parseNumber('97,6+2*10,7', 'MHz')!.value).toBeCloseTo(119)
    expect(parseNumber('0,5', '')!.value).toBeCloseTo(0.5)
  })
  it('SI prefix relative to the unit', () => {
    expect(parseNumber('108300 kHz', 'MHz')!.value).toBeCloseTo(108.3)
    expect(parseNumber('108300 k', 'MHz')!.value).toBeCloseTo(108.3)
    expect(parseNumber('1,5k', 'Ω')!.value).toBeCloseTo(1500)
  })
  it('rejects garbage', () => {
    expect(parseNumber('alma', 'V')).toBeNull()
  })
})

describe('checking', () => {
  it('number tolerance', () => {
    expect(numberMatches(119.5, { value: 119, tol: 0.01 } as any)).toBe(true)
    expect(numberMatches(125, { value: 119, tol: 0.01 } as any)).toBe(false)
  })
  it('diagnoses a factor 1000', () => {
    expect(numberDiagnosis(119000, 119)).toMatch(/1000|prefix|előtag/i)
  })
  it('terms ignore accents and case', () => {
    expect(termMatches('Tukorfrekvencia', ['tükörfrekvencia'])).toBe(true)
    expect(termMatches('LO', ['tükörfrekvencia'])).toBe(false)
  })
  it('formula equivalence by sampling', () => {
    const vars = { f_be: [1, 100], f_KF: [1, 20] } as any
    expect(formulaEquivalent('f_be+2*f_KF', 'f_be + 2*f_KF', vars)).toBe(true)
    expect(formulaEquivalent('2*f_KF+f_be', 'f_be + 2*f_KF', vars)).toBe(true)
    expect(formulaEquivalent('f_be+f_KF', 'f_be + 2*f_KF', vars)).toBe(false)
  })
})
