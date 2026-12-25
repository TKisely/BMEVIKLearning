import { describe, expect, it } from 'vitest'
import { KEPLETEK } from '../data/kepletek'
import { kartyak, temaJelek, ertekel, elonezet, jelAzon } from './kepletGyak'

const K = kartyak(KEPLETEK)
const jelekOf = (tema: number) => temaJelek(KEPLETEK.find((t) => t.tema === tema)!)

describe('képletgyakorló', () => {
  it('jelazonosítók', () => {
    expect(jelAzon('P_R')).toBe('P_R')
    expect(jelAzon('\\lambda')).toBe('lambda')
    expect(jelAzon('U_\\mathrm{eff}')).toBe('U_eff')
    expect(jelAzon('a_\\mathrm{sz}')).toBe('a_sz')
    expect(jelAzon('P_{R,\\min}')).toBe('P_Rmin')
    expect(jelAzon('\\hat x')).toBe('x_hat')
    expect(jelAzon('\\bar L')).toBe('L_bar')
  })
  it('kétutas: a zónahatár és a síkföldi csillapítás gépileg ellenőrizhető, más alak is jó', () => {
    const j = jelekOf(6)
    const zona = K.find((k) => k.tema === 6 && k.cim === 'Zónahatár távolsága')!
    expect(zona.jobb.length).toBe(1)
    expect(ertekel('4*h_T*h_R/lambda', zona, j).ok).toBe(true)
    expect(ertekel('4 h_T h_R / λ', zona, j).ok).toBe(true)
    expect(ertekel('4h_Th_R/lambda', zona, j).ok).toBe(true)
    expect(ertekel('2*h_T*h_R/lambda', zona, j).ok).toBe(false)
    const sik = K.find((k) => k.tema === 6 && k.cim.startsWith('Síkföldi csillapítás, zónahatáron túl'))!
    expect(sik.jobb.length).toBe(1)
    expect(ertekel('20lg(r^2/(h_T h_R)) - G_T - G_R', sik, j).ok).toBe(true)
    expect(ertekel('40lg(r) - 20lg(h_T) - 20lg(h_R) - G_T - G_R', sik, j).ok).toBe(true)
    expect(ertekel('20lg(r²/(h_T h_R))', sik, j).ok).toBe(false)
    const pontos = K.find((k) => k.tema === 6 && k.cim.includes('pontos'))!
    expect(pontos.jobb.length).toBe(1)
    expect(ertekel('20lg(4π r/λ) - 20lg(2|sin(2π h_T h_R/(λ r))|) - G_T - G_R', pontos, j).ok).toBe(true)
    expect(elonezet('4 h_T h_R / lambda', j)).toContain('h_T')
  })
  it('minden gépileg ellenőrizhető kártya a saját helyes alakját elfogadja', () => {
    const auto = K.filter((k) => k.jobb.length)
    for (const k of auto) {
      const j = jelekOf(k.tema)
      const sajat = k.jobb[0].replace(/v(\d+)/g, (_m, i) => j[Number(i)].id)
      expect(ertekel(sajat, k, j).ok, `${k.id} ${k.cim}: ${sajat}`).toBe(true)
    }
  })
  it('lefedettség (tájékoztató)', () => {
    const auto = K.filter((k) => k.jobb.length)
    console.log(`kártyák: ${K.length}, gépi ellenőrzés: ${auto.length}, önértékelő: ${K.length - auto.length}`)
    console.log(K.filter((k) => !k.jobb.length).map((k) => `${k.tema} ${k.cim}${k.resz ? ' ' + k.resz.join('/') : ''}: ${k.tex}`).join('\n'))
    expect(auto.length).toBeGreaterThan(60)
  })
})

describe('képletgyakorló – bevitel', () => {
  const j = jelekOf(6)
  const sik = K.find((k) => k.tema === 6 && k.cim.startsWith('Síkföldi csillapítás, zónahatáron túl'))!
  it('összeírt és szóközzel írt jelek egy tényezőt alkotnak a nevezőben', () => {
    expect(ertekel('20lg(r^2 / h_Th_R) - G_T - G_R', sik, j).ok).toBe(true)
    expect(ertekel('20lg(r^2 / h_T h_R) - G_T - G_R', sik, j).ok).toBe(true)
    expect(ertekel('20 lg(r² / h_T·h_R) - G_T - G_R', sik, j).ok).toBe(false)
  })
  it('az előnézet érvényes TeX (nincs összeragadt parancs)', () => {
    for (const s of ['2r / h_Th_R', '2r / h_T h_R', '20lg(r^2/(h_T*h_R)) - G_T - G_R', '4 h_T h_R / lambda', 'lambda*r/(4h_T)']) {
      const t = elonezet(s, j)!
      expect(t, s).not.toMatch(/\\cdot[A-Za-z]|\\[a-z]+h_/)
    }
    expect(elonezet('2r / h_Th_R', j)).toMatch(/frac\{.*\}\{.*h_T.*h_R/)
  })
})
