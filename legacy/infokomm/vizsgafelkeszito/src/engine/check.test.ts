import { describe, expect, it } from 'vitest'
import { checkAnswer, parseQuantity } from './check'
import type { Expected } from './types'

const num = (value: number, unit: string, tol?: number): Expected => ({ kind: 'number', value, unit, tol })

describe('számok és mértékegységek', () => {
  const e = num(108.3, 'MHz')
  it.each(['108,3 MHz', '108.3 MHz', '108,3', '108300 kHz', '108 300 kHz', '1,083·10^8 Hz', '1.083e8 Hz', '108,3 mhz', '0,1083 GHz', '97,6+10,7 MHz'])(
    'elfogadja: %s', (s) => expect(checkAnswer(s, e).ok).toBe(true))
  it('nagyságrendi hibát jelez', () => {
    const r = checkAnswer('108,3 kHz', e)
    expect(r.ok).toBe(false)
    expect(r.feedback).toMatch(/Nagyságrendi/)
  })
  it('rossz dimenziót jelez', () => expect(checkAnswer('108,3 V', e).feedback).toMatch(/mértékegység/))
  it('százalék', () => {
    expect(checkAnswer('0,1 %', num(0.001, '')).ok).toBe(true)
    expect(checkAnswer('0,001', num(0.1, '%')).ok).toBe(false)
  })
  it('összetett egységek', () => {
    expect(checkAnswer('243 hívás/óra', num(4.05, 'hívás/perc')).ok).toBe(true)
    expect(checkAnswer('4 kbit/s', num(4000, 'bit/s')).ok).toBe(true)
    expect(checkAnswer('6,957 MBd', num(6.957e6, 'Bd')).ok).toBe(true)
    expect(checkAnswer('6 perc', num(360, 's')).ok).toBe(true)
    expect(checkAnswer('11,25°', num(11.25, 'fok')).ok).toBe(true)
    expect(checkAnswer('9 W', num(9, 'W')).ok).toBe(true)
    expect(checkAnswer('112 dB', num(112, 'dB')).ok).toBe(true)
    expect(checkAnswer('67,2 Erl', num(67.2, 'Erl')).ok).toBe(true)
    expect(checkAnswer('840 m', num(0.84, 'km')).ok).toBe(true)
    expect(checkAnswer('2,1 m', num(210, 'cm')).ok).toBe(true)
  })
  it('kétszeres szorzót jelez', () => expect(checkAnswer('4,5 W', num(9, 'W')).feedback).toMatch(/fele/))
  it('célzott tipikus hiba', () => {
    const r = checkAnswer('8 W', num(9, 'W'), [{ when: num(8, 'W'), msg: 'Az oldalsávok kimaradtak.' }])
    expect(r.feedback).toBe('Az oldalsávok kimaradtak.')
  })
  it('kifejezés', () => expect(parseQuantity('√2', '')?.si).toBeCloseTo(1.41421, 4))
})

describe('fogalmak', () => {
  const t: Expected = { kind: 'term', accept: ['tukorfrekvencia'] }
  it.each(['ft', 'f_t', 'f_{t}', 'F t', 'tükörfrekvencia', 'tukorfrekvencia', 'Tükör frekvencia', 'tükörfrekencia'])('elfogadja: %s', (s) =>
    expect(checkAnswer(s, t).ok).toBe(true))
  it.each(['fkf', 'középfrekvencia', 'fLO'])('elutasítja: %s', (s) => expect(checkAnswer(s, t).ok).toBe(false))
})

describe('GSM-felsorolás', () => {
  const s: Expected = { kind: 'set', items: [['BTS_beta'], ['BSC_beta'], ['MSC_beta']], optional: [['VLR_beta']] }
  it.each(['β-BTS, β-BSC, β-MSC', 'béta BTS, BSC béta, MSCβ', 'BTS_β; BSC_β; MSC_β; VLR_β', 'bts beta, bsc beta és msc beta'])('elfogadja: %s', (x) =>
    expect(checkAnswer(x, s).ok).toBe(true))
  it('hiányt jelez', () => expect(checkAnswer('β-BTS, β-MSC', s).feedback).toMatch(/1 elem hiányzik/))
  it('rossz hálózatot jelez', () => expect(checkAnswer('α-BTS, β-BSC, β-MSC', s).feedback).toMatch(/nem tartoznak/))
})

describe('képletek', () => {
  const f: Expected = { kind: 'formula', expr: 'f_be + 2*f_KF', vars: { f_be: [80, 110], f_KF: [5, 15] } }
  it.each(['fbe + 2*fKF', 'f_KF*2 + f_be', 'f_{be}+2 f_{KF}', 'f_be + f_KF + f_KF'])('elfogadja: %s', (x) => expect(checkAnswer(x, f).ok).toBe(true))
  it('rossz képlet', () => expect(checkAnswer('f_be + f_KF', f).ok).toBe(false))
  it('ismeretlen jel', () => expect(checkAnswer('f_be + 2*f_IF', f).feedback).toMatch(/Ismeretlen jel/))
  it('tört és gyök', () => {
    const g: Expected = { kind: 'formula', expr: 'U/sqrt(2)', vars: { U: [1, 5] } }
    expect(checkAnswer('\\frac{U}{\\sqrt{2}}', g).ok).toBe(true)
    expect(checkAnswer('U/√2', g).ok).toBe(true)
  })
})

describe('szám szövegben', () => {
  it('igen, 1,5 MHz', () => expect(checkAnswer('igen, 1,5 MHz-en', { kind: 'number', value: 1.5, unit: 'MHz' }).ok).toBe(true))
  it('nincs → célzott hiba', () =>
    expect(checkAnswer('nincs', { kind: 'number', value: 1.5, unit: 'MHz' }, [{ when: { kind: 'term', accept: ['nem'] }, msg: 'X' }]).feedback).toBe('X'))
})

describe('javítások a szerzői jelentés alapján', () => {
  it('1/perc', () => expect(checkAnswer('0,1 1/perc', { kind: 'number', value: 0.1, unit: '1/perc' }).ok).toBe(true))
  it('6 1/óra = 0,1 1/perc', () => expect(checkAnswer('6 1/óra', { kind: 'number', value: 0.1, unit: '1/perc' }).ok).toBe(true))
  it('bit/feljegyzés', () => expect(checkAnswer('3,17 bit/feljegyzés', { kind: 'number', value: 3.17, unit: 'bit' }).ok).toBe(true))
  it('20lg(c)', () => expect(checkAnswer('20lg(c)', { kind: 'formula', expr: '20*log10(c)', vars: { c: [1, 3] } }).ok).toBe(true))
  it('tizedes felsorolás', () => expect(checkAnswer('0,5, 2,5; 3,5', { kind: 'set', items: [['0,5'], ['2,5'], ['3,5']] }).ok).toBe(true))
  it('kódszó elgépelés nem jó', () => expect(checkAnswer('11110', { kind: 'term', accept: ['11100'] }).ok).toBe(false))
})

describe('javítások 2', () => {
  it('\\Delta f', () => expect(checkAnswer('\\frac{\\Delta f}{f_m}', { kind: 'formula', expr: 'Delta_f/f_m', vars: { Delta_f: [1, 9], f_m: [1, 3] } }).ok).toBe(true))
  it('Δ f', () => expect(checkAnswer('4 Δ f', { kind: 'formula', expr: '4*Delta_f', vars: { Delta_f: [1, 9] } }).ok).toBe(true))
  it('6 A^2', () => expect(checkAnswer('6 A^2', { kind: 'number', value: 6, unit: '' }).ok).toBe(true))
  it('6A²', () => expect(checkAnswer('5,25A²', { kind: 'number', value: 5.25, unit: '' }).ok).toBe(true))
  it('alt érték', () => expect(checkAnswer('38,47 Mbit/s', { kind: 'number', value: 37.57, unit: 'Mbit/s', tol: 0.004, alt: [38.47] }).ok).toBe(true))
  it('VLR_β ≠ HLR_β', () => expect(checkAnswer('VLR_β', { kind: 'term', accept: ['HLR_beta'] }).ok).toBe(false))
  it('HLR β jó', () => expect(checkAnswer('béta HLR', { kind: 'term', accept: ['HLR_beta'] }).ok).toBe(true))
  it('hónap', () => expect(checkAnswer('5,6 hónap', { kind: 'number', value: 172, unit: 'nap' }).ok).toBe(true))
  it('munkatárs', () => expect(checkAnswer('1 munkatárs', { kind: 'number', value: 1, unit: '' }).ok).toBe(true))
  it('i²+ij+j²', () => expect(checkAnswer('i²+ij+j²', { kind: 'formula', expr: 'i^2+i*j+j^2', vars: { i: [1, 3], j: [1, 3] } }).ok).toBe(true))
})

describe('javítások 3', () => {
  it('40πt', () => expect(checkAnswer('2*(1+0,5cos(40πt))*cos(200πt)', { kind: 'formula', expr: '2*(1+0.5*cos(40*pi*t))*cos(200*pi*t)', vars: { t: [0, 0.05] } }).ok).toBe(true))
  it('Γ', () => expect(checkAnswer('(1+Γ)/(1-Γ)', { kind: 'formula', expr: '(1+G)/(1-G)', vars: { G: [0.1, 0.9] } }).ok).toBe(true))
  it('ms-ban', () => expect(checkAnswer('ms-ban', { kind: 'term', accept: ['ms', 'milliszekundum'] }).ok).toBe(true))
  it('s-ban nem ms', () => expect(checkAnswer('s-ban', { kind: 'term', accept: ['ms', 'milliszekundum'] }).ok).toBe(false))
})

describe('javítások 4 (tankönyvi tartalom)', () => {
  const num = (value: number, unit: string) => ({ kind: 'number' as const, value, unit })
  it('új egységek', () => {
    expect(checkAnswer('100 m2', num(100, 'm²')).ok).toBe(true)
    expect(checkAnswer('100 m^2', num(100, 'm²')).ok).toBe(true)
    expect(checkAnswer('2 km²', num(2e6, 'm²')).ok).toBe(true)
    expect(checkAnswer('20 Pa', num(20, 'Pa')).ok).toBe(true)
    expect(checkAnswer('1e-3 W/m2', num(1, 'mW/m²')).ok).toBe(true)
    expect(checkAnswer('160 byte', num(1280, 'bit')).ok).toBe(true)
    expect(checkAnswer('2 kB', num(16000, 'bit')).ok).toBe(true)
    expect(checkAnswer('50 csomag/s', num(50, '1/s')).ok).toBe(true)
    expect(checkAnswer('3 hívás/ügyfél/év', num(3, 'hívás/év')).ok).toBe(true)
    expect(checkAnswer('120 USD/nap', num(120, 'USD/nap')).ok).toBe(true)
    expect(checkAnswer('4 mV²/kHz', num(4, 'mV²/kHz')).ok).toBe(true)
  })
  it('dBW/dBm a sima dB helyén', () => {
    expect(checkAnswer('-65,5 dBW', num(-65.5, 'dB')).ok).toBe(true)
    expect(checkAnswer('-35,5 dBm', num(-35.5, 'dB')).ok).toBe(true)
    expect(checkAnswer('-35,5 dBm', num(-65.5, 'dBW')).ok).toBe(false)
  })
  it('görög jelek képletben', () => {
    const f = { kind: 'formula' as const, expr: '(1+alpha)/(2*T)', vars: { alpha: [0, 1] as [number, number], T: [1, 2] as [number, number] } }
    expect(checkAnswer('(1+α)/(2T)', f).ok).toBe(true)
    const g = { kind: 'formula' as const, expr: 'tau*gamma', vars: { tau: [1, 2] as [number, number], gamma: [1, 2] as [number, number] } }
    expect(checkAnswer('τ·γ', g).ok).toBe(true)
  })
  it('betűszó és sorozat: nincs elgépelés-tűrés', () => {
    expect(checkAnswer('IMSI', { kind: 'term', accept: ['TMSI'] }).ok).toBe(false)
    expect(checkAnswer('baaaacccb', { kind: 'term', accept: ['baaaaccca'] }).ok).toBe(false)
    expect(checkAnswer('baaaaccca', { kind: 'term', accept: ['baaaaccca'] }).ok).toBe(true)
    expect(checkAnswer('tükörfrekvenca', { kind: 'term', accept: ['tukorfrekvencia'] }).ok).toBe(true)
  })
  it('számlista: egységgel is, pontosan', () => {
    const s = { kind: 'set' as const, items: [['18'], ['38']] }
    expect(checkAnswer('18 kHz, 38 kHz', s).ok).toBe(true)
    expect(checkAnswer('19khz, 38', s).ok).toBe(false)
  })
})

describe('javítások 5 (kártyák)', () => {
  it('Erlang-B ≠ Erlang-C', () => {
    expect(checkAnswer('Erlang-C', { kind: 'term', accept: ['Erlang-B'] }).ok).toBe(false)
    expect(checkAnswer('erlang b', { kind: 'term', accept: ['Erlang-B'] }).ok).toBe(true)
    expect(checkAnswer('Erlag-B', { kind: 'term', accept: ['Erlang-B'] }).ok).toBe(true)
  })
  it('nagy Φ és abszolútérték képletben', () => {
    expect(checkAnswer('Φ_D*f_m', { kind: 'formula', expr: 'Phi_D*f_m', vars: { Phi_D: [1, 5], f_m: [1, 3] } }).ok).toBe(true)
    expect(checkAnswer('Û/sqrt(2)', { kind: 'formula', expr: 'U/sqrt(2)', vars: { U: [1, 5] } }).ok).toBe(true)
    expect(checkAnswer('\\hat{U}/sqrt(3)', { kind: 'formula', expr: 'U/sqrt(3)', vars: { U: [1, 5] } }).ok).toBe(true)
    expect(checkAnswer('(n*L_\\text{sz}+L_\\text{fej})*8', { kind: 'formula', expr: '(n*L_sz+L_fej)*8', vars: { n: [1, 4], L_sz: [5, 50], L_fej: [20, 60] } }).ok).toBe(true)
    expect(checkAnswer('(1+|Γ|)/(1-|Γ|)', { kind: 'formula', expr: '(1+abs(G))/(1-abs(G))', vars: { G: [-0.9, 0.9] } }).ok).toBe(true)
  })
})
