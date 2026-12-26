// Which practice each exam question gets: npm run report:practice [exercise id part]
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { buildPractice, type PracticeFix } from '../src/lib/practice'
import { load } from 'js-yaml'
const ex: any[] = [], ls: any[] = [], fix: PracticeFix = {}
for (const code of readdirSync('content/courses')) {
  const d = `content/courses/${code}`
  if (existsSync(d + '/practice.json')) Object.assign(fix, JSON.parse(readFileSync(d + '/practice.json', 'utf8')))
  for (const f of readdirSync(d + '/exercises').filter((x) => x.endsWith('.json'))) for (const e of JSON.parse(readFileSync(`${d}/exercises/${f}`, 'utf8'))) ex.push({ ...e, code })
  for (const u of readdirSync(d + '/lessons')) for (const f of readdirSync(`${d}/lessons/${u}`).filter((x) => x.endsWith('.md'))) {
    const m = readFileSync(`${d}/lessons/${u}/${f}`, 'utf8').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)!
    ls.push({ tema: [], ...(load(m[1]) as any), code, body: m[2] })
  }
}
const P = buildPractice(ex, ls, fix), title = new Map([...ex, ...ls].map((x) => [x.id, x.title])), only = process.argv[2]
const name = (id: string) => `${id} ${title.get(id)}`
let few = 0, empty = 0, n = 0, fall = 0
for (const e of ex) {
  const p = P[e.id]
  if (!p) continue
  if (p.all.length < 3) few++
  if (!p.all.length) empty++
  for (const s of e.steps) { n++; if (p.steps[s.id].length === 0) fall++ }
  if (only && !e.id.includes(only)) continue
  if (!only) { if (p.all.length < 3) console.log(`${e.id} ${e.title}: ${p.all.length} gyakorló, ${p.lessons.length} lecke`); continue }
  console.log(`\n== ${name(e.id)}\n  lecke: ${p.lessons.map(name).join(' | ')}\n  mind: ${p.all.map(name).join(' | ')}`)
  for (const s of e.steps) console.log(`  [${s.id}] ${s.prompt.slice(0, 90).replace(/\n/g, ' ')}\n     ${p.steps[s.id].map(name).join('\n     ')}`)
}
console.log({ tasks: Object.keys(P).length, questions: n, fewerThan3: few, none: empty, questionsWithout: fall })
