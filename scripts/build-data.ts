// Build step: validate content/, render Markdown+KaTeX, write generated data for the site.
//   tsx scripts/build-data.ts          -> writes src/generated/* and public/data/*
//   tsx scripts/build-data.ts --check  -> validation only, exit 1 on any error
import { buildPractice, type PracticeFix } from '../src/lib/practice'
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync, rmSync, statSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import * as yaml from 'js-yaml'
import { Course, Exercise, Label, LessonMeta, Formula, TaskList, TIPUS, TIPUS_NAME } from '../src/schema/content'
import { checkExercise } from '../src/lib/contentRules'
import { render, plain } from '../src/lib/md'
import { buildLut, fold, words, type SearchRecord } from '../src/lib/search'
import { guideNumber, collectSubs, examGroup, normTex, type GTask, type GStep, type GNum } from '../src/lib/guided'
import { symbolNames, wordNames, symKey } from '../src/lib/symnames'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const CONTENT = join(ROOT, 'content')
const CHECK = process.argv.includes('--check')
const errors: string[] = []
const warns: string[] = []
const err = (m: string) => errors.push(m)
const warn = (m: string) => warns.push(m)

const readJson = (p: string) => {
  try {
    return JSON.parse(readFileSync(p, 'utf8'))
  } catch (e: any) {
    err(`${p.replace(ROOT + '/', '')}: JSON hiba: ${e.message}`)
    return null
  }
}
const ls = (p: string) => (existsSync(p) ? readdirSync(p).filter((f) => !f.startsWith('.')).sort() : [])
const rel = (p: string) => p.replace(ROOT + '/', '')

// ---------------- load ----------------
const courses: Course[] = []
const labels = new Map<string, Label>()
const lessons: any[] = []
const exercises: (Exercise & { code: string })[] = []
const formulas: any[] = []
const lists: (TaskList & { code: string })[] = []

for (const code of ls(join(CONTENT, 'courses'))) {
  const dir = join(CONTENT, 'courses', code)
  const raw = readJson(join(dir, 'course.json'))
  if (!raw) continue
  const c = Course.safeParse(raw)
  if (!c.success) { err(`${code}/course.json: ${c.error.message}`); continue }
  courses.push(c.data)
  const unitIds = new Set(c.data.units.map((u) => u.id))

  for (const f of ls(join(dir, '_labels')).filter((f) => f.endsWith('.json'))) {
    for (const l of readJson(join(dir, '_labels', f)) ?? []) {
      const p = Label.safeParse({ course: code, ...l })
      if (!p.success) { err(`${code}/_labels/${f}: ${l.id}: ${p.error.issues[0].message}`); continue }
      const prev = labels.get(p.data.id)
      if (prev) prev.syn = [...new Set([...prev.syn, ...p.data.syn])]
      else labels.set(p.data.id, p.data)
    }
  }

  for (const unit of ls(join(dir, 'lessons'))) {
    for (const f of ls(join(dir, 'lessons', unit)).filter((f) => f.endsWith('.md'))) {
      const src = readFileSync(join(dir, 'lessons', unit, f), 'utf8')
      const m = src.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
      if (!m) { err(`${rel(join(dir, 'lessons', unit, f))}: hiányzó front-matter`); continue }
      let fm: any
      try { fm = yaml.load(m[1]) } catch (e: any) { err(`${f}: YAML: ${e.message}`); continue }
      const p = LessonMeta.safeParse({ unit, ...fm })
      if (!p.success) { err(`${rel(join(dir, 'lessons', unit, f))}: ${p.error.issues.map((i) => i.path + ' ' + i.message).join(', ')}`); continue }
      if (!unitIds.has(p.data.unit)) { err(`${f}: ismeretlen unit ${p.data.unit}`); continue }
      lessons.push({ ...p.data, code, body: m[2] })
    }
  }

  for (const f of ls(join(dir, 'exercises')).filter((f) => f.endsWith('.json'))) {
    const arr = readJson(join(dir, 'exercises', f))
    if (!Array.isArray(arr)) { if (arr) err(`${code}/exercises/${f}: nem tömb`); continue }
    for (const e of arr) {
      const p = Exercise.safeParse(e)
      if (!p.success) {
        const msg = `${code}/exercises/${f}: ${e?.id ?? '?'}: ${p.error.issues.slice(0, 2).map((i) => i.path.join('.') + ' ' + i.message).join('; ')}`
        CHECK ? err(msg) : warn(msg + ' (kihagyva)')
        continue
      }
      if (!unitIds.has(p.data.unit)) { (CHECK ? err : warn)(`${f}: ${p.data.id}: ismeretlen unit ${p.data.unit}`); continue }
      // the measurable part of docs/CONTENT_RULES.md
      const found = checkExercise(p.data)
      for (const x of found.errors) (CHECK ? err : warn)(`${f}: ${p.data.id}${x.step ? '/' + x.step : ''}: [${x.rule}] ${x.msg}`)
      for (const x of found.warnings) warn(`${f}: ${p.data.id}${x.step ? '/' + x.step : ''}: [${x.rule}] ${x.msg}`)
      exercises.push({ ...p.data, code })
    }
  }

  for (const f of ls(join(dir, 'lists')).filter((f) => f.endsWith('.json'))) {
    const p = TaskList.safeParse(readJson(join(dir, 'lists', f)))
    if (!p.success) { err(`${code}/lists/${f}: ${p.error.issues[0].path.join('.')} ${p.error.issues[0].message}`); continue }
    lists.push({ ...p.data, code })
  }

  for (const f of ls(dir).filter((f) => /^formulas.*\.json$/.test(f))) {
    for (const x of readJson(join(dir, f)) ?? []) {
      const p = Formula.safeParse(x)
      if (!p.success) { warn(`${code}/${f}: képlet kihagyva: ${p.error.issues[0].message}`); continue }
      formulas.push({ ...p.data, code })
    }
  }
}

// ---------------- cross checks ----------------
const seenEx = new Map<string, number>()
for (const e of exercises) seenEx.set(e.id, (seenEx.get(e.id) ?? 0) + 1)
for (const [id, n] of seenEx) if (n > 1) (CHECK ? err : warn)(`duplikált feladat-id: ${id} (${n}×)`)
for (const l of lists) for (const sh of l.sheets) for (const it of sh.items)
  if (!seenEx.has(it.ex)) err(`lista ${l.id}, ${sh.title} ${it.n}: ismeretlen feladat ${it.ex}`)
const lessonIds = new Set(lessons.map((l) => l.id))
for (const e of exercises) for (const p of e.practice ?? []) if (p.id === e.id || (!seenEx.has(p.id) && !lessonIds.has(p.id))) err(`${e.id}: ismeretlen gyakorló feladat vagy lecke: ${p.id}`)
const practiceFix: PracticeFix = {}
for (const c of courses) {
  const f = join(ROOT, 'content/courses', c.code, 'practice.json')
  if (existsSync(f)) Object.assign(practiceFix, readJson(f))
}
for (const [id, x] of Object.entries(practiceFix)) {
  const e = exercises.find((y) => y.id === id)
  if (!e) { err(`practice.json: ismeretlen feladat: ${id}`); continue }
  for (const k of Object.keys(x.steps ?? {})) if (!e.steps.some((s) => s.id === k)) err(`practice.json: ismeretlen kérdés: ${id}/${k}`)
  for (const p of [...(x.all ?? []), ...Object.values(x.steps ?? {}).flat()]) if (p === id || !seenEx.has(p)) err(`practice.json: ismeretlen gyakorló: ${id}: ${p}`)
}
const seenL = new Set<string>()
for (const l of lessons) { if (seenL.has(l.id)) err(`duplikált lecke-id: ${l.id}`); seenL.add(l.id) }

const synOwner = new Map<string, string>()
for (const l of labels.values())
  for (const s of l.syn.map((x) => words(x).join(' '))) {
    const o = synOwner.get(s)
    if (o && o !== l.id) warn(`szinonima két címkénél: "${s}" (${o}, ${l.id})`)
    else synOwner.set(s, l.id)
  }

const fixTema = (list: string[], where: string, unit: string, code: string) => {
  const ok = list.filter((t) => labels.has(t))
  for (const t of list) if (!labels.has(t)) (CHECK ? err : warn)(`${where}: ismeretlen téma-címke: ${t}`)
  if (!ok.length) {
    const fb = [...labels.values()].find((l) => l.course === code && l.unit === unit)
    if (fb) ok.push(fb.id)
  }
  return ok
}
for (const e of exercises) e.tema = fixTema(e.tema, e.id, e.unit, e.code)
for (const l of lessons) l.tema = fixTema(l.tema, l.id, l.unit, l.code)

if (CHECK) {
  console.log(`kurzus ${courses.length}, címke ${labels.size}, lecke ${lessons.length}, feladat ${exercises.length}, képlet ${formulas.length}`)
  for (const w of warns.slice(0, 50)) console.log('  figyelmeztetés: ' + w)
  if (errors.length) {
    for (const e of errors.slice(0, 100)) console.error('  HIBA: ' + e)
    console.error(`${errors.length} hiba`)
    process.exit(1)
  }
  console.log('rendben')
  process.exit(0)
}

// ---------------- render + write ----------------
const GEN = join(ROOT, 'src/generated')
const PUB = join(ROOT, 'public/data')
for (const d of [GEN, PUB]) { if (existsSync(d)) rmSync(d, { recursive: true }); mkdirSync(d, { recursive: true }) }

// term quick-pick choices are written in the content (or yes / no), only their order is mixed here
const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7)
const termChoices = (d: string, a: any, seed: string): string[] | undefined =>
  /^(igen|nem)$/i.test(d) ? ['igen', 'nem'] : a.choices && [...a.choices].sort((x: string, y: string) => hash(x + seed) - hash(y + seed))

// digits only (code words, matrices, level sequences): own keypad, no phone keyboard
const digitsOf = (d: string) => { const x = d.replace(/[\s;]/g, ''); return /^[01]{2,}$/.test(x) ? ['0', '1'] : /^[0-4]{5,}$/.test(x) ? [...'01234'].slice(0, Number([...x].sort().pop()) + 1) : undefined }
// wrong symbols among the formula tiles: other symbols of the same unit
const formulaVars = new Map<string, Record<string, [number, number]>>()
for (const e of exercises) for (const s of e.steps) if (s.answer.kind === 'formula')
  for (const k of [e.code + '/' + e.unit, e.code]) formulaVars.set(k, { ...s.answer.vars, ...formulaVars.get(k) })
const withDistractors = (a: any, key: string, seed: string): Record<string, [number, number]> => {
  const by = (x: string, y: string) => hash(x + seed) - hash(y + seed)
  const other = (k: string) => Object.keys(formulaVars.get(k) ?? {}).filter((v) => !(v in a.vars)).sort(by)
  const course = key.split('/')[0]
  const extra = [...new Set([...other(key), ...other(course)])].slice(0, Object.keys(a.vars).length > 3 ? 1 : 2)
  const all: Record<string, [number, number]> = { ...formulaVars.get(course), ...formulaVars.get(key), ...a.vars }
  return Object.fromEntries([...Object.keys(a.vars), ...extra].sort(by).map((v) => [v, all[v]]))
}

// wrong symbols for the number steps: the exercise's own symbols first, then the unit's formula cards
const unitSymbols = new Map<string, string[]>()
for (const f of formulas) for (const [t] of f.symbols ?? []) if (/^[^=,\s]{1,18}$/.test(t)) for (const k of [f.code + '/' + f.unit, f.code]) unitSymbols.set(k, [...new Set([...(unitSymbols.get(k) ?? []), normTex(t)])])
const spareSymbols = (e: any): string[] => {
  const by = (x: string, y: string) => hash(x + e.id) - hash(y + e.id)
  const own = Object.keys(e.jelek ?? {}).map(normTex)
  const used = new Set(own.map((x) => symKey(x)))
  return [...own, ...(unitSymbols.get(e.code + '/' + e.unit) ?? unitSymbols.get(e.code) ?? []).filter((x) => !used.has(symKey(x))).sort(by).slice(0, 3)]
}

const renderAnswer = (a: any, key: string, seed: string) => {
  switch (a.kind) {
    case 'choice':
    case 'multi':
      return { ...a, options: a.options.map((o: any) => ({ ...o, html: render(o.text, true), why: o.why ? render(o.why, true) : undefined })) }
    case 'term': {
      const d = a.display ?? a.accept[0]
      return { ...a, display: d, choices: termChoices(d, a, seed), bits: !!digitsOf(d) || undefined, keys: digitsOf(d) }
    }
    case 'formula':
      return { ...a, vars: withDistractors(a, key, seed) }
    case 'self':
      return { ...a, html: render(a.answer) }
    default:
      return a
  }
}

// formula in words: concept names for the symbols of a number step (own step first, then the exercise, then the glossary)
const glossaryOf = (code: string, unit: string): [string, string][][] =>
  formulas.filter((f) => f.code === code && f.unit === unit).map((f) => f.symbols ?? [])
const withWords = (e: any, s: any, g: GNum): GNum => {
  if (!g.rhs || !g.lhs || !g.vars) return g
  const texts = [s.prompt, ...(s.hints ?? []), s.explain, e.statement, e.start, ...e.steps.filter((x: any) => x !== s).flatMap((x: any) => [x.prompt, ...(x.hints ?? []), x.explain])]
  // names written in the exercise (jelek) win over names read from its text
  const names = (need: string[]) => {
    const m = new Map(Object.entries(e.jelek ?? {}).map(([k, v]) => [symKey(normTex(k)), v as string]))
    for (const [k, v] of symbolNames(texts, glossaryOf(e.code, e.unit), need)) if (!m.has(k)) m.set(k, v)
    return m
  }
  const w = wordNames(g.lhs, g.vars, names([g.lhs, ...g.vars]))
  const forms = g.forms?.map((f) => { const fw = wordNames(g.lhs!, f.vars!, names([g.lhs!, ...f.vars!])); return fw ? { ...f, ...fw } : f })
  // at least four symbol tiles: pad with other named symbols of the exercise, so the right ones must be chosen
  let ftiles = g.ftiles
  if (ftiles && ftiles.length < 4) {
    const extra = Object.keys(e.jelek ?? {}).map((k) => normTex(k)).filter((k) => k !== g.lhs && !ftiles!.includes(k) && !/[^\x00-\x7F]/.test(k))
    ftiles = [...ftiles, ...extra.slice(0, 4 - ftiles.length)]
  }
  return { ...g, ...(w ?? {}), forms, ftiles }
}

const unitTitle = new Map(courses.flatMap((c) => c.units.map((u) => [c.code + '/' + u.id, u.title] as const)))
const exIndex: Record<string, [string, string]> = {}
// options with symbols: their meaning ("Jelölések") belongs to the question, not to the explanation after answering
const symbolsFirst = (s: any): { prompt: string; explain: string } => {
  const m = (s.explain ?? '').match(/\n\n\*\*Jelölések:\*\* ([^\n]*)/)
  if (!m || s.answer.kind !== 'choice' || !s.answer.options.some((o: any) => o.text.includes('$'))) return s
  return { prompt: `${s.prompt}\n\n:::lenyithato Jelölések\n${m[1]}\n:::`, explain: s.explain.replace(m[0], '') }
}
const titleOf = new Map([...exercises, ...lessons].map((x) => [x.id, x.title]))
const practiceOf = (e: any) => e.practice?.map((p: any) => ({ t: titleOf.get(p.id), h: lessonIds.has(p.id) ? `/lecke/${p.id}/` : `/feladat/?id=${p.id}`, note: p.note ?? (lessonIds.has(p.id) ? 'lecke' : undefined) }))
const byUnit = new Map<string, any[]>()
for (const e of exercises) {
  const key = e.code + '/' + e.unit
  // formula -> substitution tiles before a number answer (Player), same generator as the guided mode
  const guideOf = (s: any) => {
    if (s.answer.kind !== 'number') return undefined
    const g = withWords(e, s, guideNumber(s, s.explain ?? '', collectSubs(e.steps, e.steps.indexOf(s), spareSymbols(e)), render))
    if (!g.rhs) return undefined
    const { lhs, rel, rhs, vars, ftiles, rhsCalc, vals, units, vtiles, prefill, si, wl, wv, forms, orhs, oslot, ops } = g
    return { lhs, rel, rhs, vars, ftiles, rhsCalc, vals, units, vtiles, prefill, si, wl, wv, forms, orhs, oslot, ops }
  }
  const r = {
    id: e.id, title: e.title, code: e.code, unit: e.unit, tipus: e.tipus, tema: e.tema, ev: e.ev,
    statement: render(e.statement), start: render(e.start), summary: render(e.summary), practice: practiceOf(e),
    steps: e.steps.map((s, i) => ({
      id: s.id || `s${i + 1}`,
      prompt: render(symbolsFirst(s).prompt),
      hints: s.hints.map((h) => render(h)),
      answer: renderAnswer(s.answer, key, e.id + s.id),
      mistakes: s.mistakes?.map((m) => ({ when: m.when, msg: render(m.msg, true) })),
      explain: render(symbolsFirst(s).explain),
      guide: guideOf(s),
    })),
  }
  ;(byUnit.get(key) ?? byUnit.set(key, []).get(key)!).push(r)
  exIndex[e.id] = [e.code, e.unit]
}
for (const [key, list] of byUnit) {
  const [code, unit] = key.split('/')
  mkdirSync(join(PUB, 'ex', code), { recursive: true })
  writeFileSync(join(PUB, 'ex', code, `${unit}.json`), JSON.stringify(list))
}
// practice for every exam level task and question
const practice = buildPractice(exercises, lessons as any, practiceFix)
mkdirSync(join(PUB, 'practice'), { recursive: true })
for (const c of courses) writeFileSync(join(PUB, 'practice', `${c.code}.json`), JSON.stringify(Object.fromEntries(exercises.filter((e) => e.code === c.code && practice[e.id]).map((e) => [e.id, { ...practice[e.id], lessons: practice[e.id].lessons.map((id) => ({ id, t: titleOf.get(id) })) }]))))
writeFileSync(join(PUB, 'ex-index.json'), JSON.stringify(exIndex))
// build stamp: open pages compare it with the served one and offer a reload after a rebuild
const stamp = { v: String(Date.now()) }
writeFileSync(join(PUB, 'build.json'), JSON.stringify(stamp))
writeFileSync(join(GEN, 'build.json'), JSON.stringify(stamp))

// guided exam tasks (Játszótér): every vizsgafeladat, number steps split into formula -> substitution -> calculator
const guided = new Map<string, GTask[]>()
for (const e of exercises) {
  if (e.tipus !== 'vizsgafeladat') continue
  const steps: GStep[] = e.steps.map((s: any, i: number) => {
    const a = s.answer
    const explain = render(s.explain)
    const prompt = render(s.prompt)
    if (a.kind === 'number') return withWords(e, s, guideNumber(s, s.explain ?? '', collectSubs(e.steps, i, spareSymbols(e)), render))
    if (a.kind === 'choice' || a.kind === 'multi') return { kind: a.kind, boxes: a.boxes, prompt, explain, opts: a.options.map((o: any) => ({ text: o.text, html: render(o.text, true), ok: !!o.correct, why: o.why ? render(o.why, true) : undefined })) }
    if (a.kind === 'term') { const r: any = renderAnswer(a, e.code + '/' + e.unit, e.id + s.id); return { kind: 'term', prompt, explain, accept: a.accept, display: r.display, choices: r.choices, bits: r.bits, keys: r.keys, cols: a.cols } }
    if (a.kind === 'self') return { kind: 'self', prompt, explain, answer: render(a.answer) }
    return { kind: 'formula', prompt, explain, expr: a.expr, vars: withDistractors(a, e.code + '/' + e.unit, e.id + s.id), symTex: a.symTex, html: a.tex ? render(`$${a.tex}$`, true) : '' }
  })
  const list = guided.get(e.code) ?? guided.set(e.code, []).get(e.code)!
  list.push({ id: e.id, tipus: e.tipus, title: e.title, group: examGroup(e.id, e.origin), statement: render(e.statement), practice: practiceOf(e), tema: e.tema, steps: steps.map((x, k) => ({ ...x, sid: e.steps[k].id })) })
}
mkdirSync(join(PUB, 'guided'), { recursive: true })
for (const [code, list] of guided) writeFileSync(join(PUB, 'guided', `${code}.json`), JSON.stringify(list))

// lessons
const lessonOut = lessons
  .sort((a, b) => a.code.localeCompare(b.code) || a.unit.localeCompare(b.unit) || a.order - b.order || a.id.localeCompare(b.id))
  .map((l) => ({ id: l.id, title: l.title, code: l.code, unit: l.unit, order: l.order, tema: l.tema, minutes: l.minutes, source: l.source, html: render(l.body) }))
writeFileSync(join(GEN, 'lessons.json'), JSON.stringify(lessonOut))

// formulas
const fids = new Set<string>()
const fid = (f: any) => { const b = f.code + '-' + words(f.title).join('-').replace(/[^a-z0-9-]/g, '').slice(0, 48); let k = b, n = 2; while (fids.has(k)) k = b + '-' + n++; fids.add(k); return k }
const formulaOut = formulas.map((f) => ({ id: fid(f), code: f.code, unit: f.unit, title: f.title, tex: render(`$$${f.tex}$$`), use: render(f.use, true), symbols: f.symbols.map(([s, d]: [string, string]) => [render(`$${s}$`, true), d]) }))
writeFileSync(join(GEN, 'formulas.json'), JSON.stringify(formulaOut))

// site summary
const site = {
  built: new Date().toISOString(),
  tipus: TIPUS.map((t) => ({ id: t, name: TIPUS_NAME[t] })),
  labels: Object.fromEntries([...labels.values()].map((l) => [l.id, { name: l.name, course: l.course, unit: l.unit, units: [...new Set([l.unit, ...exercises.filter((e) => e.code === l.course && e.tema.includes(l.id)).map((e) => e.unit)])].filter(Boolean) }])),
  courses: courses.map((c) => ({
    ...c,
    units: c.units.map((u) => {
      const ex = exercises.filter((e) => e.code === c.code && e.unit === u.id)
      const skills = [...labels.values()].filter((l) => l.course === c.code && l.unit === u.id && ex.some((e) => e.tema.includes(l.id))).map((l) => l.id)
      for (const e of ex) for (const t of e.tema) if (!skills.includes(t)) skills.push(t)
      return {
        ...u,
        lessons: lessonOut.filter((l) => l.code === c.code && l.unit === u.id).map(({ html, ...rest }) => rest),
        skills: skills.map((id) => ({ id, name: labels.get(id)?.name ?? id, count: exercises.filter((e) => e.code === c.code && e.tema.includes(id)).length })),
        counts: Object.fromEntries(TIPUS.map((t) => [t, ex.filter((e) => e.tipus === t).length]).filter(([, n]) => n)),
        exercises: ex.map((e) => ({ id: e.id, title: e.title, tipus: e.tipus, tema: e.tema, ev: e.ev, steps: e.steps.length })),
        formulas: formulaOut.filter((f) => f.code === c.code && f.unit === u.id).length,
      }
    }),
  })),
}
writeFileSync(join(GEN, 'site.json'), JSON.stringify(site))

// curated lists: static page data + runtime copy for islands
const exById = new Map(exercises.map((e) => [e.id, e]))
const listOut = lists.map((l) => ({ ...l, sheets: l.sheets.map((sh) => ({ ...sh, items: sh.items.map((it) => ({ ...it, tipus: exById.get(it.ex)!.tipus, tema: exById.get(it.ex)!.tema })) })) }))
writeFileSync(join(GEN, 'lists.json'), JSON.stringify(listOut))
writeFileSync(join(PUB, 'lists.json'), JSON.stringify(listOut))

// ---------------- search index (Tudástár) ----------------
const courseOf = new Map(courses.map((c) => [c.code, c]))
const records: SearchRecord[] = []
const texts: string[] = []
const TXT = 600
for (const l of lessonOut) {
  const c = courseOf.get(l.code)!
  const body = plain(lessons.find((x) => x.id === l.id).body)
  records.push({ i: l.id, t: l.title, k: 'lecke', c: l.code, f: c.semester, u: l.unit, m: l.tema, s: body.slice(0, 220), h: `/lecke/${l.id}/` })
  texts.push(fold(l.title + ' ' + body.slice(0, 3000)))
}
for (const e of exercises) {
  const c = courseOf.get(e.code)!
  const st = plain(e.statement) || plain(e.steps[0].prompt)
  const full = [st, ...e.steps.map((s) => plain(s.prompt))].join(' ')
  records.push({ i: e.id, t: e.title, k: e.tipus, c: e.code, f: c.semester, u: e.unit, m: e.tema, y: e.ev, s: st.slice(0, 200), h: `/feladat/?id=${e.id}` })
  texts.push(fold(e.title + ' ' + full.slice(0, TXT)))
}
formulas.forEach((f0, n) => {
  const f = { ...f0, id: formulaOut[n].id }
  const c = courseOf.get(f.code)!
  const lbl = [...labels.values()].filter((l) => l.course === f.code && l.unit === f.unit && fold(f.title + ' ' + f.use).includes(fold(l.name).split(' ')[0])).map((l) => l.id).slice(0, 3)
  records.push({ i: f.id, t: f.title, k: 'kepletlap', c: f.code, f: c.semester, u: f.unit, m: lbl, s: plain(f.use).slice(0, 200), h: `/kepletek/${f.code}/#${f.id}` })
  texts.push(fold(f.title + ' ' + plain(f.use) + ' ' + f.symbols.map((s: any) => s[1]).join(' ')))
})

const TIPUS_SYN: Record<string, string[]> = {
  lecke: ['lecke', 'leckek', 'tananyag', 'elmelet', 'magyarazat', 'olvasnivalo'],
  gyakorlo: ['gyakorlo', 'gyakorlo feladat', 'pelda', 'peldak', 'tankonyv', 'tipuspelda', 'kidolgozott pelda'],
  vizsgafeladat: ['vizsga', 'vizsgafeladat', 'vizsgafeladatok', 'regi vizsga', 'elovizsga', 'vizsgapelda'],
  'zh-feladat': ['zh', 'zarthelyi', 'nagyzh', 'potzh', 'zh feladat'],
  kartya: ['kartya', 'tanulokartya', 'gyors kerdes', 'kviz', 'beugro', 'flashcard'],
  tetel: ['tetel', 'tetelek', 'szobeli', 'szobeli tetel'],
  kepletlap: ['keplet', 'kepletek', 'kepletlap', 'kepletgyujtemeny', 'osszefugges'],
}
const entries: { key: string; name: string; syn: string[] }[] = []
for (const l of labels.values()) entries.push({ key: `t:${l.id}`, name: l.name, syn: l.syn })
for (const c of courses) entries.push({ key: `c:${c.code}`, name: c.name, syn: [c.code, ...c.aliases, ...c.nick] })
for (const t of TIPUS) entries.push({ key: `k:${t}`, name: TIPUS_NAME[t], syn: TIPUS_SYN[t] ?? [] })
const years = [...new Set(records.map((r) => r.y).filter(Boolean))] as string[]
for (const y of years) entries.push({ key: `y:${y}`, name: y, syn: [y] })
const { lut, names } = buildLut(entries)
const inv: Record<string, number[]> = {}
records.forEach((r, n) => {
  for (const k of [`c:${r.c}`, `k:${r.k}`, `f:${r.f}`, `u:${r.c}/${r.u}`, ...r.m.map((m) => `t:${m}`), ...(r.y ? [`y:${r.y}`] : [])]) (inv[k] ??= []).push(n)
})
for (const c of courses) {
  names[`f:${c.semester}`] = `${c.semester}. félév`
  for (const u of c.units) names[`u:${c.code}/${u.id}`] = u.title
}
writeFileSync(join(PUB, 'search.json'), JSON.stringify({ records, lut, inv, names, text: texts }))

// ---------------- report ----------------
const steps = exercises.reduce((a, e) => a + e.steps.length, 0)
const kinds: Record<string, number> = {}
for (const e of exercises) for (const s of e.steps) kinds[s.answer.kind] = (kinds[s.answer.kind] ?? 0) + 1
console.log(`kurzus ${courses.length} | címke ${labels.size} | lecke ${lessons.length} | feladat ${exercises.length} (${steps} lépés) | képlet ${formulas.length} | kereső ${records.length} rekord`)
console.log('választípusok', kinds)
if (warns.length) {
  console.log(`${warns.length} figyelmeztetés, első 15:`)
  for (const w of warns.slice(0, 15)) console.log('  ' + w)
}
if (errors.length) {
  for (const e of errors.slice(0, 30)) console.error('HIBA: ' + e)
  process.exit(1)
}
const size = statSync(join(PUB, 'search.json')).size
console.log(`search.json ${(size / 1024).toFixed(0)} kB`)
