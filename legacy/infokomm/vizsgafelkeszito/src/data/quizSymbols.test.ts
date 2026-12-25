import { describe, expect, it } from 'vitest'
import { similarity, symbols } from './quizSymbols'

const S = (s: string) => [...symbols(s)].sort()
describe('quizSymbols', () => {
  it('szimbólumok', () => {
    expect(S('A=\\lambda h')).toEqual(['A', '\\lambda', 'h'].sort())
    expect(S('B_c=L_{cs}\\cdot r_{cs}')).toEqual(['B_c', 'L_cs', 'r_cs'].sort())
    expect(S('R_\\text{kodek}=8000\\,\\mathrm{bit/s}')).toEqual(['R_kodek'])
    expect(S('a_0=20\\lg\\dfrac{4\\pi r}{\\lambda}')).toEqual(['\\lambda', '\\pi', 'a_0', 'r'].sort())
    expect(S('P_R\\sim e^{-t/h}')).toEqual(['P_R', 'h', 't'].sort())
  })
  it('hasonlóság', () => {
    expect(similarity('A=\\lambda h', 'A=\\lambda/h')).toBeGreaterThan(0.75)
    expect(similarity('A=\\lambda h', 'B_c=L_{cs}r_{cs}')).toBeLessThan(0.5)
  })
})
describe('mértékegység-prefix', () => {
  it('a µPa nem szimbólum', () => expect([...symbols('p_0=20\\,\\mu\\mathrm{Pa}')]).toEqual(['p_0']))
})
describe('mátrix', () => {
  it('a környezet neve nem szimbólum', () => expect([...symbols('H=\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}')]).toEqual(['H']))
})
