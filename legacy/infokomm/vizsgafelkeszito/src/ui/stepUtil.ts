// Gyakorló és vizsga módban közös segédfüggvények egy lépéshez.
import type { Step } from '../engine/types'

export const SYMBOLS = ['α', 'β', 'Δ', 'φ', 'λ', 'π', '√', '·', '^', '_', '°', 'Ω', 'µ']

/** a lépés helyes válasza megjeleníthető alakban */
export function answerText(step: Step): string {
  const e = step.expected
  switch (e.kind) {
    case 'number':
      return `${String(e.value).replace('.', ',')} ${e.unit}`.trim()
    case 'term':
      return e.accept[0]
    case 'set':
      return e.items.map((i) => i[0]).join(', ')
    case 'formula':
      return e.expr
    case 'choice':
      return e.options.find((o) => o.correct)?.text ?? ''
  }
}

export function placeholderFor(step: Step): string {
  if (step.placeholder) return step.placeholder
  const e = step.expected
  if (e.kind === 'number') return e.unit ? `szám + mértékegység, pl. … ${e.unit}` : 'szám'
  if (e.kind === 'formula') return `képlet, jelek: ${Object.keys(e.vars).join(', ')}`
  if (e.kind === 'set') return 'elemek vesszővel elválasztva'
  return 'válasz'
}

/** 0..n-1 véletlen sorrendben */
export function shuffledIndices(n: number, rnd: () => number = Math.random): number[] {
  const ids = Array.from({ length: n }, (_, i) => i)
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1))
    ;[ids[i], ids[j]] = [ids[j], ids[i]]
  }
  return ids
}
