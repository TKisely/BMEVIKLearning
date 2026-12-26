// Automatic part of docs/CONTENT_RULES.md. Used by `npm run validate:content` and by the tests.
import { normTerm, numberMatches, termMatches } from './answer'

export interface Finding { rule: string; step?: string; msg: string }

const strip = (t: string) => t.replace(/\\(?:mathrm|mathbf|text|operatorname|dfrac|tfrac)|[\s$*{}\\,.]/g, '').toLowerCase()
/** visible length: LaTeX commands count as one character */
const len = (t: string) => t.replace(/\\[a-zA-Z]+/g, 'x').replace(/[$*{}\\\s]/g, '').length
const DIGITS = /^[\d\s;.,]+$/
const YESNO = /^(igen|nem)$/i
const SOURCE = /(?<![a-záéíóöőúüű])hallgató|javító (?:áthúzta|pirossal|a )|gyűjtemény|tankönyv(?:i|ünk| javítása| szerint)|\bmás források\b|\bforrás(?:unk|beli)\b|megoldókulcs|\(kiegészítés\)/i
const TYPING = /\bírd\b(?! (?:fel|át|le|be a))|\bírj\b|írhatod|gépel|vesszővel|szóközzel|számjegyekkel|\(pl\. `|jelek?: `/i
const POSITION = /\b(?:az? )?(?:első|második|harmadik|negyedik|utolsó|fenti|alábbi) (?:válasz|lehetőség|opció)(?![a-záéíóöőúüű]*ban|[a-záéíóöőúüű]*ben)|\b[B-D] (?:válasz|opció|lehetőség)\b/i

/** quantity a formula option gives: "$C=\\dfrac...$" -> "c" */
const leftSide = (t: string) => { const m = t.match(/^\$?([^=$]{1,40})=/); return m ? strip(m[1]) : null }

export function optionProblem(a: any): string | undefined {
  if (a.kind === 'choice' || a.kind === 'multi') {
    const right = a.options.filter((o: any) => o.correct).length
    if (!right) return 'nincs helyes lehetőség'
    if (right === a.options.length) return 'nincs hibás lehetőség, a válasz adott'
    if (a.kind === 'choice' && right > 1) return 'több helyes lehetőség egyválasztós kérdésnél'
    if (new Set(a.options.map((o: any) => o.text)).size < a.options.length) return 'ismétlődő lehetőség'
  }
  if (a.kind === 'term') {
    const d = a.display ?? a.accept[0]
    if (a.choices) {
      const ok = a.choices.filter((c: string) => termMatches(c, a.accept)).length
      if (ok !== 1 || a.choices.length < 2) return `a felkínált szavak közül pontosan egy legyen helyes (most ${ok})`
      if (new Set(a.choices.map(normTerm)).size < a.choices.length) return 'ismétlődő lehetőség'
    } else if (!YESNO.test(d) && !DIGITS.test(d)) return 'fogalomkérdéshez kellenek felkínált lehetőségek (choices)'
  }
}

export function checkExercise(e: any): { errors: Finding[]; warnings: Finding[] } {
  const errors: Finding[] = [], warnings: Finding[] = []
  const st: string = e.statement ?? ''
  if (/\*\*(Eltérés|Pontosítás|Megjegyzés a forráshoz|Válasz formája)/.test(st)) errors.push({ rule: 'K2', msg: 'szerkesztési vagy beviteli megjegyzés a feladatkiírásban' })
  if (/(?<!ugyanazon az )ábrán|ábra alapján|mellékelt|az ábra szerint|ábrája látható/i.test(st) && !/!\[|<img|<svg|:::lenyithato/.test(st) && !/\|\s*-{3}/.test(st)) errors.push({ rule: 'K3', msg: 'ábrára hivatkozik, de sem ábra, sem leírás nincs' })
  // printed check boxes: readable rewrite first, the original in a fold, and the steps are check boxes too
  const BOX = /[☐□]/
  if (BOX.test(st)) {
    if (BOX.test(st.replace(/:::lenyithato Eredeti[^\n]*\n[\s\S]*?\n:::/g, ''))) errors.push({ rule: 'K5', msg: 'jelölőnégyzetes kiírás: átirat kell elé, az eredeti „:::lenyithato Eredeti vizsgakiírás” alá' })
    for (const s of e.steps) if (!(s.answer.kind === 'multi' && s.answer.boxes)) errors.push({ rule: 'K5', step: s.id, msg: 'a lapon jelölőnégyzet, itt nem az (multi, boxes: true)' })
  }
  for (const s of e.steps) {
    const a = s.answer, err = (rule: string, msg: string) => !s.reviewed?.includes(rule) && errors.push({ rule, step: s.id, msg }), warn = (rule: string, msg: string) => warnings.push({ rule, step: s.id, msg })
    const hints: string[] = s.hints ?? []
    const p = optionProblem(a)
    if (p) err(a.kind === 'term' ? 'V8' : 'V1', p)
    if (TYPING.test(s.prompt)) err('Q6', 'beviteli utasítás a kérdésben')
    if (!s.explain?.trim() && a.kind !== 'self') err('E1', 'nincs magyarázat')
    if (!hints.length && a.kind !== 'self' && ['vizsgafeladat', 'zh-feladat', 'gyakorlo'].includes(e.tipus)) err('E1', 'nincs tipp')
    const shown = [s.prompt, ...hints, s.explain ?? '', ...(a.options ?? []).flatMap((o: any) => [o.text, o.why ?? '']), ...(s.mistakes ?? []).map((m: any) => m.msg)]
    if (shown.some((t) => SOURCE.test(t))) err('E4', 'a forrásról vagy a javításról beszél a kérdésnél')
    for (const m of s.mistakes ?? []) {
      const w = m.when
      if (a.kind === 'number' && w?.kind === 'number' && (w.unit ?? a.unit) === a.unit && numberMatches(w.value, a)) err('E3', `hibaüzenet tartozik a helyes válaszhoz (${w.value})`)
      if (a.kind === 'term' && a.choices && w?.kind === 'term' && !a.choices.some((c: string) => termMatches(c, w.accept))) err('E3', `a hibaüzenet soha nem jelenik meg, nincs ilyen lehetőség: ${w.accept[0]}`)
    }
    if (a.kind === 'choice' || a.kind === 'multi') {
      const right = a.options.filter((o: any) => o.correct), wrong = a.options.filter((o: any) => !o.correct)
      if (a.options.length < 3 && a.kind === 'choice') warn('V1', 'csak két lehetőség')
      if (a.kind === 'choice' && wrong.some((o: any) => !o.why?.trim())) err('V6', 'hibás lehetőség indoklás nélkül')
      if ([...a.options.map((o: any) => o.why ?? ''), s.explain ?? ''].some((t) => POSITION.test(t))) err('V5', 'a lehetőségek sorrendjére hivatkozik, pedig keverve jelennek meg')
      if (a.kind === 'choice' && len(right[0]?.text ?? '') > 24 && len(right[0].text) > 1.7 * Math.max(...wrong.map((o: any) => len(o.text)))) err('V4', 'a helyes válasz feltűnően hosszabb')
      const sides = a.options.map((o: any) => leftSide(o.text)), rs = right.length === 1 ? leftSide(right[0].text) : null
      if (a.kind === 'choice' && rs && sides.every(Boolean) && !wrong.some((o: any) => leftSide(o.text) === rs)) err('V10', `csak a helyes képlet adja ezt a mennyiséget: ${rs}`)
      if (a.options.some((o: any) => /^Ez akkor helyes, ha|\(\d+\. téma/.test(o.why ?? ''))) err('V6', 'gépies vagy a kurzus belső számozására hivatkozó indoklás')
      for (const o of right) {
        if (a.kind === 'choice' && strip(o.text).length > 8 && strip(e.start ?? '').includes(strip(o.text))) err('E2', `az indító segítség tartalmazza a választ: ${o.text}`)
        const t = strip(o.text)
        if (t.length > 6 && hints.some((h) => strip(h).includes(t))) err('E2', `a tipp tartalmazza a választ: ${o.text}`)
        if (a.kind === 'choice' && t.length > 6 && strip(s.prompt).includes(t) && !wrong.some((w: any) => strip(s.prompt).includes(strip(w.text)))) err('Q4', `a kérdés tartalmazza a választ: ${o.text}`)
      }
    }
    // a bare number with no relation behind it is a guess: lead up to it, or a reader confirms it is a plain count or reading
    if (a.kind === 'number' && ['vizsgafeladat', 'zh-feladat'].includes(e.tipus) && !/\*\*Képlet:\*\*/.test(s.explain ?? '')) err('N6', 'szám a semmiből: nincs képlet, amiből kijön (rávezető lépés kell)')
    if (a.kind === 'number' && Math.abs(a.value) > 10) {
      const v = String(a.value).replace('.', ',').replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      const re = new RegExp(`(?:=|\\\\approx)\\s*-?${v}(?![\\d,])`)
      if (hints.some((h) => re.test(h.replace(/\{,\}/g, ',').replace(/\\[ ,]/g, '')))) err('E2', `a tipp kimondja az eredményt (${a.value})`)
    }
  }
  return { errors, warnings }
}
