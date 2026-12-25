import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { starredExIds, listExIds, sheetKey, type RList } from '../src/lib/starsel'
import { starKind, starId } from '../src/lib/progress'

const lists: RList[] = JSON.parse(readFileSync('public/data/lists.json', 'utf8'))
const index: Record<string, unknown> = JSON.parse(readFileSync('public/data/ex-index.json', 'utf8'))
const guided: { id: string }[] = JSON.parse(readFileSync('public/data/guided/VITMAB05.json', 'utf8'))
const star = (key: string) => [key, { key, t: key, h: '/', at: 0 }] as const

describe('star keys', () => {
  it('splits kind and id', () => {
    expect(starKind('q:ik-v26-a4/s2')).toBe('q')
    expect(starId('q:ik-v26-a4/s2')).toBe('ik-v26-a4/s2')
    expect(starId('v:VITMAB05/2026-2')).toBe('VITMAB05/2026-2')
  })
})

describe('januári lista', () => {
  const jan = lists.find((l) => l.id === 'januar')!
  it('has 9 exam sheets and 24 distinct tasks, all existing and all guided', () => {
    expect(jan.sheets.length).toBe(9)
    const ids = listExIds(jan)
    expect(ids.length).toBe(24)
    for (const id of ids) {
      expect(index[id], id).toBeTruthy()
      expect(guided.some((g) => g.id === id), id).toBe(true)
    }
  })
  it('marks only the four sure types', () => {
    const marked = jan.sheets.flatMap((s) => s.items.filter((it) => it.mark))
    expect(marked.length).toBe(15)
    for (const it of marked) expect(it.tema.some((t) => ['ik-szuperheterodin', 'ik-blokkkod', 'ik-cellas', 'ik-pam', 'ik-qam'].includes(t)), it.ex).toBe(true)
  })
})

describe('starredExIds', () => {
  it('collects tasks from task, question, sheet and topic stars without duplicates', () => {
    const m = new Map([star('f:ik-v26-a4'), star('q:ik-v26-a4/s1'), star('q:ik-v26-c4/s2'), star(sheetKey('VITMAB05', '2026-06-02')), star('t:ik-erlang'), star('l:some-lesson')])
    const topics = new Map([['ik-v26-d7', ['ik-erlang']], ['ik-v26-b7', ['ik-ketutas']]])
    const ids = starredExIds(m as any, lists, topics)
    expect(ids.sort()).toEqual(['ik-v26-a1', 'ik-v26-a4', 'ik-v26-b4', 'ik-v26-c3', 'ik-v26-c4', 'ik-v26-d7'].sort())
  })
})

import { isFrequentMiss, MISS_MIN, CLEAR_STREAK } from '../src/lib/progress'
describe('gyakran rontott rule', () => {
  const m = (wrong: number, streak: number) => ({ key: 'q:x/s', t: '', h: '', wrong, right: 0, streak, last: 0, lastWrong: 0 })
  it('needs two misses and leaves after two right answers in a row', () => {
    expect(MISS_MIN).toBe(2)
    expect(CLEAR_STREAK).toBe(2)
    expect(isFrequentMiss(m(1, 0))).toBe(false)
    expect(isFrequentMiss(m(2, 0))).toBe(true)
    expect(isFrequentMiss(m(2, 1))).toBe(true)
    expect(isFrequentMiss(m(3, 2))).toBe(false)
  })
})
