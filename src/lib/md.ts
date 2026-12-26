// Markdown + KaTeX -> HTML, used at build time only.
import MarkdownIt from 'markdown-it'
import container from 'markdown-it-container'
import katex from 'katex'
import './katexmacros'

const BOXES: Record<string, string> = {
  elmelet: 'Elmélet',
  pelda: 'Kidolgozott példa',
  figyelem: 'Figyelem',
  tipp: 'Tipp',
  osszefoglalo: 'Összefoglaló',
}

const md = new MarkdownIt({ html: false, linkify: false, typographer: false, breaks: false })
for (const [kind, def] of Object.entries(BOXES)) {
  md.use(container, kind, {
    render(tokens: any[], idx: number) {
      const t = tokens[idx]
      if (t.nesting === 1) {
        const title = t.info.trim().slice(kind.length).trim() || def
        return `<aside class="box box-${kind}"><div class="box-title">${md.utils.escapeHtml(title)}</div>\n`
      }
      return '</aside>\n'
    },
  })
}

// ":::lenyithato Title" ... ":::": a closed-by-default fold, e.g. data or assumptions we added to an exam task
md.use(container, 'lenyithato', {
  render(tokens: any[], idx: number) {
    const t = tokens[idx]
    if (t.nesting === 1) {
      const title = t.info.trim().slice('lenyithato'.length).trim() || 'Részletek'
      return `<details class="fold"><summary>${md.utils.escapeHtml(title)}</summary>\n`
    }
    return '</details>\n'
  },
})

const tex = (s: string, display: boolean) => {
  try {
    return katex.renderToString(s, { displayMode: display, throwOnError: false, strict: 'ignore', output: 'html' })
  } catch {
    return `<code>${md.utils.escapeHtml(s)}</code>`
  }
}

// build-time twin of lib/base.ts: this module also runs in plain node (scripts/build-data.ts)
const BASE_PATH = ((globalThis as any).process?.env?.BASE_PATH ?? '').replace(/\/$/, '')

/** Render markdown with $...$ and $$...$$ math. Math is cut out before markdown so `_` and `*` survive. */
export function render(src: string | undefined, inline = false): string {
  if (!src) return ''
  const store: string[] = []
  const put = (html: string) => `\uE000${store.push(html) - 1}\uE000`
  // lesson quick checks: a single line ":::check id1 id2" (an optional closing ":::" right after is dropped)
  let s = src.replace(/^:::check\s+([^\n]+)\n(?::::\s*\n)?/gm, (_, ids) => `\n${put(`<div class="lesson-check" data-ids="${md.utils.escapeHtml(ids.trim().replace(/[\s,]+/g, ','))}"></div>`)}\n\n`)
  s = s.replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => put(tex(m, true)))
  s = s.replace(/(^|[^\\$])\$([^$\n]+?)\$/g, (_, pre, m) => pre + put(tex(m, false)))
  let html = inline ? md.renderInline(s) : md.render(s)
  html = html.replace(/<p>\uE000(\d+)\uE000<\/p>/g, (_, i) => store[+i]).replace(/\uE000(\d+)\uE000/g, (_, i) => store[+i])
  return BASE_PATH ? html.replace(/ (src|href)="\/(?!\/)/g, ` $1="${BASE_PATH}/`) : html
}

/** Plain text for search snippets: drop math and markdown marks. */
export function plain(src: string | undefined): string {
  if (!src) return ''
  return src
    .replace(/\$\$[\s\S]+?\$\$/g, ' ')
    .replace(/\$([^$\n]+?)\$/g, (_, m) => ' ' + m.replace(/\\[a-zA-Z]+|[{}\\^_]/g, ' ') + ' ')
    .replace(/:::[a-z]*/g, ' ')
    .replace(/[*#>|`]/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}
