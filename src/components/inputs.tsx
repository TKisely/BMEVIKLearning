// Fast answer inputs. Rule: if you know the answer, giving it must take seconds.
import { url } from '../lib/base'
import { useEffect, useMemo, useRef, useState } from 'react'
import katex from 'katex'
import '../lib/katexmacros'
import { parseNumber, formulaTiles, exprToTex, normalizeFormula, varTex } from '../lib/answer'

/** Only one player on a page owns the keyboard and focus: the one last clicked (or the main one). */
export const active: { el: HTMLElement | null } = { el: null }
/** on touch screens the tiles and the digit keys do the typing, the phone keyboard stays closed */
const touch = () => typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches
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
/** paper style check box (answer.boxes): the exam asks for an X, and does not say how many are right */
export const BOX_NOTE = 'Jelöld X-szel az összes igazat.'
export const XBox = ({ on }: { on: boolean }) => (
  <svg className="xbox" viewBox="0 0 24 24" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="2" />
    {on && <path d="M6 6 L18 18 M18 6 L6 18" />}
  </svg>
)

/** easier tasks before this one (exercise.practice) */
export const Practice = ({ items }: { items?: { h: string; t: string; note?: string }[] }) => !items?.length ? null : (
  <details className="fold practice">
    <summary>Gyakorolj előtte egyszerűbbeken</summary>
    <ol>{items.map((p) => <li key={p.h}><a href={url(p.h)}>{p.t}</a>{p.note && <span className="muted small"> · {p.note}</span>}</li>)}</ol>
  </details>
)

export function ChoiceInput({ options, picked, onPick, disabled, multi, boxes, wrong, right }: { right?: boolean; options: { html: string }[]; picked: number[]; onPick: (i: number) => void; disabled?: boolean; multi?: boolean; boxes?: boolean; wrong?: boolean }) {
  return (
    <>
    {boxes && !disabled && <p className="xbox-note">{BOX_NOTE}</p>}
    <div className={'choices' + (multi ? ' multi' : '')} role={multi ? 'group' : 'radiogroup'}>
      {options.map((o, i) => (
        <button
          key={i}
          type="button"
          className={'choice' + (picked.includes(i) ? (right ? ' picked-right' : wrong && !multi ? ' picked-wrong' : ' picked') : '')}
          disabled={disabled}
          onClick={() => onPick(i)}
          aria-pressed={picked.includes(i)}
        >
          {boxes ? <XBox on={picked.includes(i)} /> : <kbd>{i + 1}</kbd>}
          <Html html={o.html} inline />
        </button>
      ))}
    </div>
    </>
  )
}

// ---------------- term ----------------
/** bits typed so far, broken into the rows of the matrix */
const Rows = ({ value, cols }: { value: string; cols: number }) => {
  const b = value.replace(/\D/g, '')
  const rows = b.match(new RegExp(`.{1,${cols}}`, 'g')) ?? []
  return <pre className="bit-rows">{rows.map((r) => r.split('').join(' ')).join('\n') || ' '}</pre>
}

export function TermInput({ keys, cols, choices, bits, value, onChange, onSubmit, onPick, disabled, pool, wrong, right }: { right?: boolean; keys?: string[]; cols?: number; choices?: string[]; bits?: boolean; value: string; onChange: (v: string) => void; onSubmit: () => void; onPick: (v: string) => void; disabled?: boolean; pool?: string[]; wrong?: boolean }) {
  const [typing, setTyping] = useState(!choices)
  const ref = useRef<HTMLInputElement>(null)
  useEffect(() => { if (typing && !disabled) focus(ref.current) }, [typing, disabled])
  useEffect(() => { if (wrong && mayFocus(ref.current)) ref.current!.select() }, [wrong])
  const listId = useMemo(() => 'pool' + Math.random().toString(36).slice(2), [])
  if (choices && !typing)
    return (
      <div className="choices chips">
        {choices.map((c, i) => (
          <button key={c} type="button" className={'choice' + (value === c ? (right ? ' picked-right' : wrong ? ' picked-wrong' : ' picked') : '')} disabled={disabled} onClick={() => onPick(c)}>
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
        inputMode={bits ? (touch() ? 'none' : 'numeric') : 'text'}
        placeholder={bits ? 'koppints a számjegyekre' : 'szó, rövidítés vagy jel'}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), onSubmit())}
      />
      {pool && <datalist id={listId}>{pool.map((p) => <option key={p} value={p} />)}</datalist>}
      {!!cols && <Rows value={value} cols={cols} />}
      {bits && !disabled && (
        <div className="keys bits">
          {(keys ?? ['0', '1']).map((b) => <button key={b} type="button" tabIndex={-1} onClick={() => (onChange(value + b), ref.current?.focus())}>{b}</button>)}
          <button type="button" tabIndex={-1} onClick={() => onChange(value.slice(0, -1))}>⌫</button>
        </div>
      )}
    </div>
  )
}

// ---------------- formula ----------------
// functions as the course writes them
const FN: Record<string, string> = { 'sqrt(': '\\sqrt{\\;}', 'log10(': '\\lg', 'log(': '\\ln', 'ln(': '\\ln', 'log2(': '\\log_2', 'exp(': '\\exp', 'sin(': '\\sin', 'cos(': '\\cos', 'tan(': '\\tg', 'atan(': '\\arctg', 'abs(': '\\mathrm{abs}' }
const OPS = ['+', '−', '·', '/', '^', '(', ')', '√(', '1', '2', '4']
export function FormulaInput({ symTex, expr, vars, value, onChange, onSubmit, disabled, wrong }: { symTex?: Record<string, string>; expr: string; vars: Record<string, [number, number]>; value: string; onChange: (v: string) => void; onSubmit: () => void; disabled?: boolean; wrong?: boolean }) {
  const ref = useRef<HTMLInputElement>(null)
  useEffect(() => { if (!disabled) focus(ref.current) }, [disabled])
  useEffect(() => { if (wrong && mayFocus(ref.current)) ref.current!.select() }, [wrong])
  const tiles = useMemo(() => formulaTiles(expr, vars), [expr, vars])
  const ops = OPS.filter((o) => !tiles.includes(o) && !(o === '√(' && tiles.includes('sqrt(')))
  const preview = useMemo(() => {
    if (!value.trim()) return ''
    try {
      return tex(exprToTex(value, symTex))
    } catch {
      return ''
    }
  }, [value, symTex])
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
          <button key={t} type="button" className="tile var" disabled={disabled} onClick={() => add(t)} dangerouslySetInnerHTML={{ __html: tex(FN[t] ?? (/^\d/.test(t) ? t : symTex?.[t] ?? varTex(t))) }} />
        ))}
        {ops.map((t) => (
          <button key={t} type="button" className="tile op" disabled={disabled} onClick={() => add(t)}>{t}</button>
        ))}
        {!disabled && <button type="button" className="tile op" onClick={() => onChange(value.replace(/(sqrt\(|[A-Za-z0-9_.]+|.)$/, ''))}>⌫</button>}
      </div>
      <input
        ref={ref}
        className="num-field mono"
        inputMode={touch() ? 'none' : 'text'}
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
