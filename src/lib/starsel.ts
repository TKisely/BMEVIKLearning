// Which exercises a set of stars points at: starred tasks, tasks with a starred question,
// tasks on a starred exam sheet and (when topics are known) tasks of a starred topic.
import type { Star } from './progress'

export interface RList {
  id: string
  code: string
  title: string
  intro: string
  mark: string
  note: string
  sheets: { id: string; title: string; items: { n: string; ex: string; title: string; mark: boolean; tipus: string; tema: string[] }[] }[]
}

export const sheetKey = (code: string, sheet: string) => `v:${code}/${sheet}`
/** unique exercise ids of a list, in list order */
export const listExIds = (l: RList) => [...new Set(l.sheets.flatMap((s) => s.items.map((it) => it.ex)))]

export function starredExIds(stars: Map<string, Star>, lists: RList[] = [], topicsOf?: Map<string, string[]>): string[] {
  const out = new Set<string>()
  const topics = new Set<string>()
  for (const k of stars.keys()) {
    const id = k.slice(2)
    if (k.startsWith('f:')) out.add(id)
    else if (k.startsWith('q:')) out.add(id.split('/')[0])
    else if (k.startsWith('t:')) topics.add(id)
  }
  for (const l of lists) for (const s of l.sheets) if (stars.has(sheetKey(l.code, s.id))) s.items.forEach((it) => out.add(it.ex))
  if (topicsOf && topics.size) for (const [id, tema] of topicsOf) if (tema.some((t) => topics.has(t))) out.add(id)
  return [...out]
}
