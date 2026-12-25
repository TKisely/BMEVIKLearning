// Which number steps lack formula tiles, a working calculator prefill or the formula in words.
// Usage: npx tsx scripts/guide-report.ts [content file ...]   (run after `npx tsx scripts/build-data.ts`)
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const only = process.argv.slice(2).map((f) => f.replace(/^.*content\//, 'content/'))
const built = new Map<string, any>()
for (const c of readdirSync('public/data/ex')) for (const u of readdirSync(join('public/data/ex', c))) for (const e of JSON.parse(readFileSync(join('public/data/ex', c, u), 'utf8'))) built.set(e.id, e)
let total = 0, bad = 0
const reasons: Record<string, number> = {}
for (const c of readdirSync('content/courses')) {
  const dir = join('content/courses', c, 'exercises')
  for (const f of readdirSync(dir)) {
    const path = join(dir, f)
    if (only.length && !only.includes(path)) continue
    for (const e of JSON.parse(readFileSync(path, 'utf8'))) {
      const b = built.get(e.id)
      e.steps.forEach((s: any, i: number) => {
        if (s.answer?.kind !== 'number') return
        total++
        const g = b?.steps[i]?.guide
        const why = !/\*\*Képlet:\*\*/.test(s.explain ?? '') ? 'no Képlet line'
          : !/\*\*Behelyettesítés:\*\*/.test(s.explain ?? '') ? 'no Behelyettesítés line'
          : !g ? 'Képlet/Behelyettesítés not parsed into a formula'
          : !g.vals ? 'a slot symbol has no value in Behelyettesítés'
          : !g.prefill ? 'substituted formula does not give the answer'
          : !g.wl || g.wv.some((x: any) => !x) ? 'missing jelek name: ' + [g.lhs, ...g.vars].filter((v: string, k: number) => !(k ? g.wv?.[k - 1] : g.wl)).join(', ')
          : ''
        if (!why) return
        bad++
        reasons[why.replace(/:.*/, '')] = (reasons[why.replace(/:.*/, '')] ?? 0) + 1
        console.log(`${path} | ${e.id} | step ${i} (${s.id}) | ${why}`)
      })
    }
  }
}
console.log(`\n${bad} of ${total} number steps need work`, reasons)
