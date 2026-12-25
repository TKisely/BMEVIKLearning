// Fast answer inputs. Rule: if you know the answer, giving it must take seconds.
import { useEffect, useMemo, useRef, useState } from 'react'
import katex from 'katex'
import '../lib/katexmacros'
import { parseNumber, formulaTiles, exprToTex, normalizeFormula } from '../lib/answer'

/** Only one player on a page owns the keyboard and focus: the one last clicked (or the main one). */
export const active: { el: HTMLElement | null } = { el: null }
const mayFocus = (el: HTMLElement | null) => !!el && el.closest('.player') === active.el
const focus = (el: HTMLInputElement | null) => { if (mayFocus(el)) el!.focus({ preventScroll: true }) }

export const Html = ({ html, className, inline }: { html: string; className?: string; inline?: boolean }) =>
  inline ? <span className={className} dangerouslySetInnerHTML={{ __html: html }} /> : <div className={className} dangerouslySetInnerHTML={{ __html: html }} />

const tex = (s: string) => {
  try {
    return katex.renderToString(s, { throwOnError: false, strict: 'ignore' })
  } catch {
    return s
  }
}

const GREEK: Record<string, string> = {
  alpha: '\\alpha', beta: '\\beta', gamma: '\\gamma', delta: '\\delta', Delta: '\\Delta', eps: '\\varepsilon', epsilon: '\\varepsilon',
  lambda: '\\lambda', mu: '\\mu', mu0: '\\mu_0', eps0: '\\varepsilon_0', sigma: '\\sigma', rho: '\\rho', phi: '\\varphi', omega: '\\omega',
  pi: '\\pi', tau: '\\tau', theta: '\\vartheta', eta: '\\eta', kappa: '\\kappa', psi: '\\psi', Phi: '\\Phi', Omega: '\\Omega',
}
/** f_be -> f_{\mathrm{be}}, lambda -> \lambda, eps0 -> \varepsilon_0 */
export function varTex(name: string): string {
  if (GREEK[name]) return GREEK[name]
  const m = name.match(/^([A-Za-z]+?)(\d*)(?:_(.+))?$/)
  if (!m) return name
  const [, base, digits, sub] = m
  const b = GREEK[base] ?? (base.length > 1 && !sub && !digits ? `\\mathrm{${base}}` : base)
  const s = [digits, sub].filter(Boolean).join(',')
  return s ? `${b}_{${s.length > 1 && /^[a-zA-Z]+$/.test(s) ? `\\mathrm{${s}}` : s}}` : b
}

// ---------------- number ----------------
const KEYS = ['+', '−', '·', '/', '^', '(', ')', 'π', 'e', 'k', 'M', 'm', 'µ']
export function NumberInput({ unit, value, onChange, onSubmit, disabled, wrong }: { unit: string; value: string; onChange: (v: string) => void; onSubmit: () => void; disabled?: boolean; wrong?: boolean }) {
  const ref = useRef<HTMLInputElement>(null)
  useEffect(() => { if (!disabled) focus(ref.current) }, [disabled])
  useEffect(() => { if (wrong && mayFocus(ref.current)) ref.current!.select() }, [wrong])
  const parsed = useMemo(() => (value.trim() ? parseNumber(value, unit) : null), [value, unit])
  const showCalc = parsed && /[+\-*/^()πe·−a-zA-Z]/.test(value.replace(/^-/, '').replace(/e[-+]?\d/i, ''))
  const insert = (k: string) => {
    const v = k === '−' ? '-' : k === '·' ? '*' : k === 'e' ? 'e' : k
    onChange(value + v)
    ref.current?.focus()
  }
  return (
    <div className="num">
      <div className="num-row">
        <input
          ref={ref}
          className={'num-field' + (wrong ? ' is-wrong' : '')}
          inputMode="decimal"
          autoComplete="off"
          spellCheck={false}
          placeholder="szám vagy számolás, pl. 97,6+10,7"
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), onSubmit())}
          aria-label={`Válasz ${unit}`}
        />
        {unit && <span className="num-unit">{unit}</span>}
      </div>
      <div className="num-preview" aria-live="polite">
        {value.trim() && (parsed ? (showCalc || /[kMmµun]$/.test(value.trim()) ? <>= {parsed.shown}</> : null) : <span className="muted">nem értem, írj számot vagy műveletet</span>)}
      </div>
      {!disabled && (
        <div className="keys" aria-hidden="true">
          {KEYS.map((k) => (
            <button key={k} type="button" tabIndex={-1} onClick={() => insert(k)}>{k}</button>
          ))}
        </div>
      )}
    </div>
  )
}

// ---------------- choice / multi ----------------
export function ChoiceInput({ options, picked, onPick, disabled, multi, wrong }: { options: { html: string }[]; picked: number[]; onPick: (i: number) => void; disabled?: boolean; multi?: boolean; wrong?: boolean }) {
  return (
    <div className={'choices' + (multi ? ' multi' : '')} role={multi ? 'group' : 'radiogroup'}>
      {options.map((o, i) => (
        <button
          key={i}
          type="button"
          className={'choice' + (picked.includes(i) ? (wrong && !multi ? ' picked-wrong' : ' picked') : '')}
          disabled={disabled}
          onClick={() => onPick(i)}
          aria-pressed={picked.includes(i)}
        >
          <kbd>{i + 1}</kbd>
          <Html html={o.html} inline />
        </button>
      ))}
    </div>
  )
}

// ---------------- term ----------------
export function TermInput({ choices, bits, value, onChange, onSubmit, onPick, disabled, pool, wrong }: { choices?: string[]; bits?: boolean; value: string; onChange: (v: string) => void; onSubmit: () => void; onPick: (v: string) => void; disabled?: boolean; pool?: string[]; wrong?: boolean }) {
  const [typing, setTyping] = useState(!choices)
  const ref = useRef<HTMLInputElement>(null)
  useEffect(() => { if (typing && !disabled) focus(ref.current) }, [typing, disabled])
  useEffect(() => { if (wrong && mayFocus(ref.current)) ref.current!.select() }, [wrong])
  const listId = useMemo(() => 'pool' + Math.random().toString(36).slice(2), [])
  if (choices && !typing)
    return (
      <div className="choices chips">
        {choices.map((c, i) => (
          <button key={c} type="button" className={'choice' + (value === c ? (wrong ? ' picked-wrong' : ' picked') : '')} disabled={disabled} onClick={() => onPick(c)}>
            <kbd>{i + 1}</kbd> {c}
          </button>
        ))}
        {!disabled && <button type="button" className="linkish" onClick={() => setTyping(true)}>Inkább beírom</button>}
      </div>
    )
  return (
    <div className="term">
      <input
        ref={ref}
        className="num-field"
        list={pool ? listId : undefined}
        autoComplete="off"
        spellCheck={false}
        inputMode={bits ? 'numeric' : 'text'}
        placeholder={bits ? 'pl. 1011' : 'szó, rövidítés vagy jel'}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), onSubmit())}
      />
      {pool && <datalist id={listId}>{pool.map((p) => <option key={p} value={p} />)}</datalist>}
      {bits && !disabled && (
        <div className="keys bits">
          {['0', '1'].map((b) => <button key={b} type="button" tabIndex={-1} onClick={() => (onChange(value + b), ref.current?.focus())}>{b}</button>)}
          <button type="button" tabIndex={-1} onClick={() => onChange(value.slice(0, -1))}>⌫</button>
        </div>
      )}
    </div>
  )
}

// ---------------- formula ----------------
const OPS = ['+', '−', '·', '/', '^', '(', ')', '√(', '2', '1']
export function FormulaInput({ expr, vars, value, onChange, onSubmit, disabled, wrong }: { expr: string; vars: Record<string, [number, number]>; value: string; onChange: (v: string) => void; onSubmit: () => void; disabled?: boolean; wrong?: boolean }) {
  const ref = useRef<HTMLInputElement>(null)
  useEffect(() => { if (!disabled) focus(ref.current) }, [disabled])
  useEffect(() => { if (wrong && mayFocus(ref.current)) ref.current!.select() }, [wrong])
  const tiles = useMemo(() => formulaTiles(expr, vars), [expr, vars])
  const ops = OPS.filter((o) => !tiles.includes(o) && !(o === '√(' && tiles.includes('sqrt(')))
  const preview = useMemo(() => {
    if (!value.trim()) return ''
    try {
      let t = exprToTex(value)
      for (const v of Object.keys(vars).sort((a, b) => b.length - a.length)) t = t.replace(new RegExp(`\\\\mathrm\\{${v}\\}|(?<![\\\\a-zA-Z])${v}(?![a-zA-Z0-9_])`, 'g'), varTex(v))
      return tex(t)
    } catch {
      return ''
    }
  }, [value, vars])
  const add = (t: string) => {
    const tok = t === '−' ? '-' : t === '·' ? '*' : t === '√(' ? 'sqrt(' : t
    const sep = /[A-Za-z0-9_)]$/.test(value) && /^[A-Za-z0-9_(]/.test(tok) && !tok.startsWith('(') ? '*' : ''
    onChange(value + sep + tok)
    ref.current?.focus()
  }
  return (
    <div className="formula">
      <div className="tiles">
        {tiles.map((t) => (
          <button key={t} type="button" className="tile var" disabled={disabled} onClick={() => add(t)} dangerouslySetInnerHTML={{ __html: tex(/^\d/.test(t) || t.endsWith('(') ? (t === 'sqrt(' ? '\\sqrt{\\;}' : t.replace('(', '')) : varTex(t)) }} />
        ))}
        {ops.map((t) => (
          <button key={t} type="button" className="tile op" disabled={disabled} onClick={() => add(t)}>{t}</button>
        ))}
        {!disabled && <button type="button" className="tile op" onClick={() => onChange(value.replace(/(sqrt\(|[A-Za-z0-9_.]+|.)$/, ''))}>⌫</button>}
      </div>
      <input
        ref={ref}
        className="num-field mono"
        autoComplete="off"
        spellCheck={false}
        placeholder="koppints a csempékre, vagy írd be"
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), onSubmit())}
      />
      <div className="formula-preview" dangerouslySetInnerHTML={{ __html: preview }} />
    </div>
  )
}
export { normalizeFormula }
