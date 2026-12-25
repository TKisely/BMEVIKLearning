// Lists every automatic finding of docs/CONTENT_RULES.md: npm run report:rules [rule]
import { readFileSync, readdirSync } from 'node:fs'
import { checkExercise } from '../src/lib/contentRules'
const only = process.argv[2], n: Record<string, number> = {}
for (const c of readdirSync('content/courses')) for (const f of readdirSync(`content/courses/${c}/exercises`).filter((x) => x.endsWith('.json')))
  for (const e of JSON.parse(readFileSync(`content/courses/${c}/exercises/${f}`, 'utf8'))) {
    const r = checkExercise(e)
    for (const [k, list] of [['', r.errors], ['?', r.warnings]] as const) for (const x of list) {
      n[x.rule + k] = (n[x.rule + k] ?? 0) + 1
      if (!only || only === x.rule) console.log(`${x.rule}${k} ${e.id}${x.step ? '/' + x.step : ''}: ${x.msg}`)
    }
  }
console.log(n)
