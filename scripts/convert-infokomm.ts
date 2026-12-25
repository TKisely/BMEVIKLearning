// One-off converter: legacy Infokomm quiz app data (legacy/infokomm/vizsgafelkeszito/src/data)
// -> content/courses/VITMAB05/exercises/*.ik.json and *.ikq.json in the new schema (docs/CONTENT_SCHEMA.md).
// Run: npx tsx scripts/convert-infokomm.ts
import { readdirSync, writeFileSync, readFileSync, mkdirSync, cpSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const LEG = join(ROOT, 'legacy/infokomm/vizsgafelkeszito')
const DATA = join(LEG, 'src/data')
const OUT = join(ROOT, 'content/courses/VITMAB05/exercises')
mkdirSync(OUT, { recursive: true })

const { ALIASES } = (await import(pathToFileURL(join(LEG, 'src/engine/aliases.ts')).href)) as { ALIASES: Record<string, string[]> }
const LABELS: { id: string; unit: string; name: string; syn: string[] }[] = JSON.parse(
  readFileSync(join(ROOT, 'content/courses/VITMAB05/_labels/core.json'), 'utf8'),
)

const fold = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
const squash = (s: string) => fold(s).replace(/[\s_{}\-]/g, '')

// ---------- term display names ----------
function display(id: string): string {
  const al = ALIASES[id]
  if (!al) return id.replace(/_/g, ' ')
  const target = squash(id)
  const hits = al.filter((a) => squash(a) === target)
  const score = (a: string) => (/[^\x00-\x7f]/.test(a) ? 100 : 0) - (a.match(/ /g)?.length ?? 0) * 10 + a.length
  const best = hits.sort((a, b) => score(b) - score(a))[0] ?? al.find((a) => /[a-záéíóöőúüű]{4,}/.test(a)) ?? al[0]
  const abbr = al.find((a) => /^[A-Z][A-Za-z]{1,4}$/.test(a) && a !== best)
  return abbr && !best.toUpperCase().startsWith(abbr.toUpperCase()) && best.length > 6 ? `${best} (${abbr})` : best
}
const expandAccept = (acc: string[]) => [...new Set(acc.flatMap((a) => (ALIASES[a] ? [a, ...ALIASES[a]] : [a])))]

// ---------- topic -> candidate units ----------
const TOPIC_UNITS: Record<string, string[]> = {
  forgalom: ['u11-forgalom', 'u10-mobil'], gsm: ['u10-mobil'], szogmod: ['u05-analog'], digmod: ['u07-digmod'],
  pam: ['u06-pam'], am: ['u05-analog'], ketutas: ['u04-radio'], szuperhet: ['u05-analog'],
  mintavetel: ['u02-mintavetel'], forraskod: ['u03-kodolas'],
  v21_ketutas: ['u04-radio'], v21_hibavedo: ['u03-kodolas'], v21_forraskod: ['u03-kodolas'], v21_analog: ['u05-analog'],
  v21_digmod: ['u07-digmod'], v21_szamolos: ['u01-jelek', 'u11-forgalom', 'u08-hang-kep', 'u02-mintavetel'],
  v21_elmelet: ['u10-mobil', 'u09-musorszoras', 'u08-hang-kep'],
  v26_radio: ['u05-analog', 'u04-radio'], v26_digit: ['u06-pam', 'u07-digmod', 'u09-musorszoras', 'u04-radio'],
  v26_kod: ['u03-kodolas'], v26_mobil: ['u10-mobil', 'u11-forgalom'], v26_halo: ['u08-hang-kep'],
}
const UNITS11 = ['u01-jelek','u02-mintavetel','u03-kodolas','u04-radio','u05-analog','u06-pam','u07-digmod','u08-hang-kep','u09-musorszoras','u10-mobil','u11-forgalom']
UNITS11.forEach((u, i) => (TOPIC_UNITS[`tk${String(i + 1).padStart(2, '0')}`] = [u]))
const KA_UNITS = ['u01-jelek','u02-mintavetel','u03-kodolas','u03-kodolas','u04-radio','u04-radio','u05-analog','u06-pam','u07-digmod','u08-hang-kep','u09-musorszoras','u10-mobil','u11-forgalom','u11-forgalom','u08-hang-kep','u11-forgalom']
KA_UNITS.forEach((u, i) => (TOPIC_UNITS[`ka${String(i + 1).padStart(2, '0')}`] = [u]))

function labelScores(text: string) {
  const t = ' ' + fold(text).replace(/[^a-z0-9/ ]+/g, ' ') + ' '
  return LABELS.map((l) => {
    let s = 0
    for (const syn of [fold(l.name), ...l.syn.map(fold)]) {
      const w = syn.replace(/[^a-z0-9/ ]+/g, ' ').trim()
      if (w.length < 2) continue
      const re = new RegExp(`(^|\\s)${w.replace(/[/]/g, '\\/')}`, 'g')
      s += (t.match(re) ?? []).length * (w.length > 3 ? 1 : 0.5)
    }
    return { l, s }
  })
}
function classify(topic: string, text: string, title: string) {
  const cands = TOPIC_UNITS[topic] ?? []
  const sc = labelScores(title + ' ' + title + ' ' + text)
  let unit = cands[0]
  if (cands.length > 1) {
    const per = cands.map((u) => ({ u, s: sc.filter((x) => x.l.unit === u).reduce((a, x) => a + x.s, 0) }))
    unit = per.sort((a, b) => b.s - a.s)[0].u
  }
  const ranked = sc.filter((x) => x.l.unit === unit && x.s > 0).sort((a, b) => b.s - a.s)
  let tema = ranked.filter((x, i) => i === 0 || x.s >= Math.max(1, ranked[0].s * 0.15)).slice(0, 4).map((x) => x.l.id)
  if (tema.length === 0) tema = [LABELS.find((l) => l.unit === unit)!.id]
  return { unit, tema }
}

// ---------- answers ----------
type Old = any
const UNIT_FIX: Record<string, string> = { fok: '°', us: 'µs' }
const termPool: Record<string, Set<string>> = {}
function conv(e: Old, unit: string): any {
  switch (e.kind) {
    case 'number': {
      const a: any = { kind: 'number', value: e.value, unit: UNIT_FIX[e.unit] ?? e.unit }
      if (e.tol != null) a.tol = e.tol
      if (e.alt) a.alt = e.alt
      return a
    }
    case 'choice':
      return { kind: 'choice', options: e.options.map((o: any) => ({ text: o.text, ...(o.correct ? { correct: true } : {}), ...(o.why ? { why: o.why } : {}) })) }
    case 'term': {
      const shown = display(e.accept[0])
      ;(termPool[unit] ??= new Set()).add(shown)
      return { kind: 'term', accept: expandAccept(e.accept), display: shown }
    }
    case 'set':
      return { kind: 'multi', options: e.items.map((it: string[]) => ({ text: display(it[0]), correct: true, accept: expandAccept(it) })), ...(e.optional ? { optional: e.optional.map((it: string[]) => display(it[0])) } : {}) }
    case 'formula':
      return { kind: 'formula', expr: e.expr, vars: e.vars }
    default:
      throw new Error('unknown kind ' + e.kind)
  }
}

function slug(s: string) {
  return fold(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

async function loadTasks(dir: string, pattern: RegExp) {
  const files = readdirSync(join(DATA, dir)).filter((f) => pattern.test(f) && !f.endsWith('.test.ts')).sort()
  const out: any[] = []
  for (const f of files) out.push(...((await import(pathToFileURL(join(DATA, dir, f)).href)).tasks ?? []))
  return out
}

const exercises: any[] = []
const groups: [string, RegExp, (t: any) => { tipus: string; ev?: string }][] = [
  ['.', /^f\d\d_.*\.ts$/, (t) => ({ tipus: 'vizsgafeladat', ev: t.exam.match(/^(\d{4})/)?.[1] })],
  ['v2021', /\.ts$/, () => ({ tipus: 'vizsgafeladat', ev: '2021' })],
  ['v2426', /\.ts$/, (t) => ({ tipus: 'vizsgafeladat', ev: t.exam.match(/(\d{4})/)?.[1] })],
  ['tankonyv', /\.ts$/, () => ({ tipus: 'gyakorlo' })],
  ['kartyak', /\.ts$/, () => ({ tipus: 'kartya' })],
]
const seen = new Set<string>()
for (const [dir, pat, meta] of groups) {
  for (const t of await loadTasks(dir, pat)) {
    const text = [t.statement, t.start ?? '', ...t.steps.flatMap((s: any) => [s.prompt, s.explain, ...(s.expected.options ?? []).map((o: any) => o.text)])].join(' ')
    const { unit, tema } = classify(t.topic, text, t.title)
    let id = `ik-${slug(t.id)}`
    while (seen.has(id)) id += '-b'
    seen.add(id)
    const m = meta(t)
    const fixImg = (s?: string) => s?.replace(/\]\(\/v2021\//g, '](/img/ik/v2021/')
    exercises.push({
      id, title: t.title, unit, tipus: m.tipus, tema, ...(m.ev ? { ev: m.ev } : {}),
      origin: t.source ? `${t.exam} · ${t.source}` : t.exam,
      statement: fixImg(t.statement), ...(t.start ? { start: fixImg(t.start) } : {}),
      steps: t.steps.map((s: any) => ({
        id: s.id, prompt: fixImg(s.prompt), hints: s.hints ?? [], answer: conv(s.expected, unit),
        ...(s.mistakes?.length ? { mistakes: s.mistakes.map((mm: any) => ({ when: conv(mm.when, unit), msg: mm.msg })) } : {}),
        explain: fixImg(s.explain) ?? '',
      })),
      ...(t.summary ? { summary: fixImg(t.summary) } : {}),
    })
  }
}

// ---------- quick quiz (kviz) -> kartya exercises; chains become multi-step exercises ----------
const kvFiles = readdirSync(join(DATA, 'kviz')).filter((f) => /^kv.*\.ts$/.test(f) && !f.endsWith('.test.ts'))
const quiz: any[] = []
for (const f of kvFiles) quiz.push(...((await import(pathToFileURL(join(DATA, 'kviz', f)).href)).items ?? []))
const symTable = (jel?: [string, string][]) => (jel?.length ? '\n\n**Jelölések:** ' + jel.map(([s, d]) => `$${s}$ ${d}`).join(', ') : '')
const qStep = (q: any, i: number) => ({
  id: `s${i + 1}`,
  prompt: q.q,
  hints: [],
  answer: { kind: 'choice', options: [{ text: q.correct, correct: true }, ...q.wrong.map((w: any) => ({ text: w.text, why: `Ez akkor helyes, ha ${w.is.replace(/^[A-ZÁÉ]/, (c: string) => c.toLowerCase())}` }))] },
  explain: q.why + symTable(q.jel) + (q.pelda ? `\n\n**Példa:** ${q.pelda}` : ''),
})
const chains = new Map<string, any[]>()
const singles: any[] = []
for (const q of quiz) (q.chain ? (chains.get(q.chain.id) ?? chains.set(q.chain.id, []).get(q.chain.id)!).push(q) : singles.push(q))
const kv: any[] = []
const mkQ = (id: string, title: string, items: any[]) => {
  const topic = `ka${String(items[0].tema).padStart(2, '0')}`
  const text = items.map((q) => q.q + ' ' + q.correct + ' ' + q.why + ' ' + (q.feladat ?? '')).join(' ')
  const { unit, tema } = classify(topic, text, title)
  const ev = items.map((q) => q.source?.match(/vizsga (\d{4})/)?.[1]).find(Boolean)
  kv.push({
    id, title, unit, tipus: 'kartya', tema, ...(ev ? { ev } : {}),
    origin: [...new Set(items.map((q) => q.source))].join(', '),
    statement: items[0].feladat ?? '',
    steps: items.map(qStep),
  })
}
for (const [cid, items] of chains) mkQ(`ik-q-${slug(cid)}`, items[0].chain.title, items.sort((a, b) => a.chain.part - b.chain.part))
for (const q of singles) mkQ(`ik-q-${slug(q.id)}`, q.q.replace(/\$[^$]*\$/g, (m: string) => m).slice(0, 90), [q])

// ---------- write per unit ----------
const write = (arr: any[], tag: string) => {
  const by: Record<string, any[]> = {}
  for (const e of arr) (by[e.unit] ??= []).push(e)
  for (const [u, list] of Object.entries(by)) writeFileSync(join(OUT, `${u}.${tag}.json`), JSON.stringify(list, null, 1))
  return Object.fromEntries(Object.entries(by).map(([u, l]) => [u, l.length]))
}
console.log('tasks', exercises.length, write(exercises, 'ik'))
console.log('quiz', kv.length, write(kv, 'ikq'))
console.log('steps', exercises.reduce((a, e) => a + e.steps.length, 0) + kv.reduce((a, e) => a + e.steps.length, 0))

// images used by statements
const imgSrc = join(LEG, 'public/v2021')
if (existsSync(imgSrc)) cpSync(imgSrc, join(ROOT, 'public/img/ik/v2021'), { recursive: true })
