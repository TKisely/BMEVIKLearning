import katex from 'katex'
import { Fragment, type ReactNode } from 'react'

// Kis jelölőnyelv: $$display$$, $inline$, **félkövér**, "- " lista, "| a | b |" táblázat, "![felirat](/kep.png)" kép (külön bekezdésben), üres sor = bekezdés.

function math(tex: string, display: boolean, key: string | number): ReactNode {
  const html = katex.renderToString(tex, { displayMode: display, throwOnError: false, strict: false })
  return display ? <div key={key} className="math-display" dangerouslySetInnerHTML={{ __html: html }} /> : <span key={key} dangerouslySetInnerHTML={{ __html: html }} />
}

function inline(s: string): ReactNode[] {
  const out: ReactNode[] = []
  const re = /\$([^$]+)\$|\*\*([^*]+)\*\*|`([^`]+)`/g
  let last = 0
  let m: RegExpExecArray | null
  let k = 0
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(<Fragment key={k++}>{s.slice(last, m.index)}</Fragment>)
    if (m[1] !== undefined) out.push(math(m[1], false, k++))
    else if (m[2] !== undefined) out.push(<strong key={k++}>{inline(m[2])}</strong>)
    else out.push(<code key={k++}>{m[3]}</code>)
    last = re.lastIndex
  }
  if (last < s.length) out.push(<Fragment key={k++}>{s.slice(last)}</Fragment>)
  return out
}

function block(b: string, key: number): ReactNode {
  const lines = b.split('\n')
  if (lines.every((l) => l.trim().startsWith('|'))) {
    const rows = lines.filter((l) => !/^\s*\|[\s:|-]+\|\s*$/.test(l)).map((l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim()))
    const [head, ...body] = rows
    return (
      <table key={key} className="rt">
        <thead><tr>{head.map((c, i) => <th key={i}>{inline(c)}</th>)}</tr></thead>
        <tbody>{body.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{inline(c)}</td>)}</tr>)}</tbody>
      </table>
    )
  }
  const img = lines.length === 1 && /^!\[([^\]]*)\]\(([^)\s]+)\)$/.exec(lines[0].trim())
  if (img) return <figure key={key} className="rt-img"><img src={img[2]} alt={img[1]} loading="lazy" />{img[1] && <figcaption>{img[1]}</figcaption>}</figure>
  if (lines.every((l) => /^\s*[-•] /.test(l))) return <ul key={key}>{lines.map((l, i) => <li key={i}>{inline(l.replace(/^\s*[-•] /, ''))}</li>)}</ul>
  return <p key={key}>{lines.map((l, i) => <Fragment key={i}>{i > 0 && <br />}{inline(l)}</Fragment>)}</p>
}

export function Rich({ text, className }: { text: string; className?: string }) {
  const parts = text.split(/\$\$([\s\S]+?)\$\$/)
  const out: ReactNode[] = []
  parts.forEach((p, i) => {
    if (i % 2 === 1) out.push(math(p.trim(), true, `d${i}`))
    else p.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean).forEach((b, j) => out.push(block(b, i * 1000 + j)))
  })
  return <div className={className ?? 'rich'}>{out}</div>
}
