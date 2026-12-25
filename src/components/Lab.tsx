// Játszótér: small interaction prototypes to test by hand (phone first).
// Each prototype has a few hard-coded items, measures seconds per answer,
// and collects a quick rating + note that can be copied back as text.
import { useEffect, useMemo, useRef, useState, type ReactElement } from 'react'

import { tex, K, buzz, shuffled, useRound, Banner, fmtSI, type Res, type Verdict } from './labkit'
import { calcEval, calcStr, CPF } from '../lib/guided'
import Guided from './Guided'

// ---------- A: tap-tap fraction / formula slots ----------
type Tok = string | { s: number } | { sqrt: Tok[] }
// labels: caption under each box (substitution step), reuse: a tile may go into several boxes, why: extra text when wrong
type SlotItem = { lhs: string; note: string; num: Tok[]; den?: Tok[]; tiles: string[]; ans: string[][]; labels?: string[]; reuse?: boolean; why?: string }
const SLOT_ITEMS: SlotItem[] = [
  { lhs: '\\lambda', note: 'Hullámhossz', num: [{ s: 0 }], den: [{ s: 1 }], tiles: ['c', 'f', 'T', 'v'], ans: [['c', 'f']] },
  { lhs: 'E', note: 'Homogén tér két lemez között', num: [{ s: 0 }], den: [{ s: 1 }], tiles: ['U', 'd', 'Q', '\\varepsilon'], ans: [['U', 'd']] },
  { lhs: 'C', note: 'Síkkondenzátor', num: [{ s: 0 }, '\\cdot', { s: 1 }], den: [{ s: 2 }], tiles: ['\\varepsilon', 'A', 'd', 'Q'], ans: [['\\varepsilon', 'A', 'd'], ['A', '\\varepsilon', 'd']] },
  { lhs: 'f_0', note: 'Rezgőkör rezonanciafrekvenciája', num: ['1'], den: ['2\\pi', { sqrt: [{ s: 0 }, '\\cdot', { s: 1 }] }], tiles: ['L', 'C', 'R', '\\omega'], ans: [['L', 'C'], ['C', 'L']] },
]
function Slots({ item, verdict, answer }: { item: SlotItem; verdict: Verdict; answer: (ok: boolean, m?: string) => void }) {
  const n = countSlots([...item.num, ...(item.den || [])])
  const tiles = useMemo(() => shuffled(item.tiles), [item])
  const [fill, setFill] = useState<(string | null)[]>(Array(n).fill(null))
  const [sel, setSel] = useState<string | null>(null)
  const [selBox, setSelBox] = useState<number | null>(null)
  useEffect(() => { setFill(Array(n).fill(null)); setSel(null); setSelBox(null) }, [item])
  const place = (box: number, tile: string) => {
    const f = item.reuse ? fill.slice() : fill.map((x) => (x === tile ? null : x)); f[box] = tile
    setFill(f); setSel(null); setSelBox(null); buzz(6)
    if (f.every(Boolean)) {
      const ok = item.ans.some((a) => a.every((x, k) => x === f[k]))
      const good = item.ans[0]
      answer(ok, ok ? '' : 'Helyesen: ' + tex(item.lhs + '=' + render(item, good)) + (item.why ? ' · ' + item.why : ''))
    }
  }
  const tapTile = (t: string) => {
    if (verdict) return
    if (selBox !== null) return place(selBox, t)
    setSel(sel === t ? null : t)
  }
  const tapBox = (b: number) => {
    if (verdict) return
    if (sel) return place(b, sel)
    if (fill[b]) { const f = fill.slice(); f[b] = null; setFill(f); return }
    setSelBox(selBox === b ? null : b)
  }
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const d = parseInt(e.key); if (!(d >= 1 && d <= tiles.length) || verdict) return
      const t = tiles[d - 1]; if (!item.reuse && fill.includes(t)) return
      const empty = selBox ?? fill.indexOf(null); if (empty >= 0) place(empty, t)
    }
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  })
  const part = (toks: Tok[]): ReactElement[] => toks.map((t, k) => typeof t === 'string'
    ? (t === '\\cdot' ? <span key={k} className="slot-op">·</span> : t === '^2' ? <sup key={k} className="slot-sup">2</sup> : <K key={k} t={t} />)
    : 'sqrt' in t ? (
      <span key={k} className="lab-sqrt">
        <svg className="lab-sqrt-sign" viewBox="0 0 20 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M1 62 L5 57 L11 97 L19 1.5" vectorEffect="non-scaling-stroke" />
        </svg>
        <span className="lab-sqrt-in">{part(t.sqrt)}</span>
      </span>)
    : slotBtn(t.s, k))
  const slotBtn = (b: number, k: number) => {
    const btn = <button key={k} className={'slot' + (item.labels ? ' val' : '') + (fill[b] ? ' full' : '') + (selBox === b ? ' sel' : '') + (sel && !fill[b] ? ' ready' : '')} onClick={() => tapBox(b)}>{fill[b] ? <K t={fill[b]!} /> : ''}</button>
    return item.labels ? <span key={k} className="slot-wrap">{btn}<span className="slot-cap"><K t={item.labels[b]} /></span></span> : btn
  }
  return (
    <div className="lab-q">
      <p className="muted">{item.note}</p>
      <div className="slot-eq">
        {item.den ? (
          <span className="frac">
            <span className="slot-lhs"><K t={item.lhs + '='} /></span>
            <span className="frac-row num">{part(item.num)}</span><span className="frac-bar" /><span className="frac-row den">{part(item.den)}</span>
          </span>
        ) : <span className="slot-line"><span className="slot-lhs"><K t={item.lhs + '='} /></span><span className="frac-row">{part(item.num)}</span></span>}
      </div>
      <div className="tiles">
        {tiles.map((t, k) => (
          <button key={t} className={'tile' + (sel === t ? ' sel' : '') + (!item.reuse && fill.includes(t) ? ' used' : '')} onClick={() => tapTile(t)}>
            <K t={t} /><kbd>{k + 1}</kbd>
          </button>
        ))}
      </div>
    </div>
  )
}
function countSlots(toks: Tok[]): number { return toks.reduce((n, t) => n + (typeof t === 'string' ? 0 : 'sqrt' in t ? countSlots(t.sqrt) : 1), 0) }
function render(item: SlotItem, f: string[]) {
  const s = (toks: Tok[]): string => toks.map((t) => (typeof t === 'string' ? t : 'sqrt' in t ? `\\sqrt{${s(t.sqrt)}}` : f[t.s])).join(' ')
  return item.den ? `\\frac{${s(item.num)}}{${s(item.den)}}` : s(item.num)
}

// ---------- B: own keypad with SI prefixes ----------
type PadItem = { q: string; unit: string; v: number }
const PAD_ITEMS: PadItem[] = [
  { q: 'f = 100 MHz. Mekkora a hullámhossz szabad térben?', unit: 'm', v: 3 },
  { q: '10 dBm hány watt?', unit: 'W', v: 0.01 },
  { q: 'Síkkondenzátor: A = 1 cm², d = 1 mm, levegő. C = ?', unit: 'F', v: 8.854e-13 },
  { q: 'L = 1 mH, f = 1 kHz. Mekkora X<sub>L</sub>?', unit: 'Ω', v: 6.283 },
]
const PREF: [string, number][] = [['p', 1e-12], ['n', 1e-9], ['µ', 1e-6], ['m', 1e-3], ['k', 1e3], ['M', 1e6], ['G', 1e9]]
function Pad({ item, verdict, answer }: { item: PadItem; verdict: Verdict; answer: (ok: boolean, m?: string) => void }) {
  const [st, setSt] = useState({ m: '', e: null as string | null, p: '' })
  const { m, e, p } = st
  useEffect(() => setSt({ m: '', e: null, p: '' }), [item])
  const value = () => {
    const mant = parseFloat(m.replace(',', '.')); if (isNaN(mant)) return null
    const ex = e ? parseInt(e) || 0 : 0
    return mant * 10 ** ex * (PREF.find((x) => x[0] === p)?.[1] ?? 1)
  }
  const ok = () => {
    const v = value(); if (v === null || verdict) return
    const good = Math.abs(v - item.v) <= Math.abs(item.v) * 0.02
    answer(good, good ? '' : 'Helyesen: ' + fmtSI(item.v, item.unit))
  }
  const key = (k: string) => {
    if (verdict) return
    buzz(5)
    setSt(({ m, e, p }) => {
      if (k === '⌫') return e !== null ? { m, p, e: e.length ? e.slice(0, -1) : null } : p ? { m, e, p: '' } : { m: m.slice(0, -1), e, p }
      if (k === 'E') return e === null && m ? { m, p, e: '' } : { m, e, p }
      if (k === '±') return e !== null ? { m, p, e: e.startsWith('-') ? e.slice(1) : '-' + e } : { e, p, m: m.startsWith('-') ? m.slice(1) : '-' + m }
      if (PREF.some((x) => x[0] === k)) return { m, e, p: p === k ? '' : k }
      if (k === ',') return e === null && !m.includes(',') ? { e, p, m: (m || '0') + ',' } : { m, e, p }
      if (/\d/.test(k)) return e !== null ? { m, p, e: e + k } : { e, p, m: m + k }
      return { m, e, p }
    })
  }
  useEffect(() => {
    const h = (ev: KeyboardEvent) => {
      if (ev.key === 'Enter') { ev.preventDefault(); ok(); return }
      if (ev.key === 'Backspace') return key('⌫')
      if (ev.key === '.' || ev.key === ',') return key(',')
      if (ev.key === 'e' || ev.key === 'E') return key('E')
      if (ev.key === '-') return key('±')
      if (ev.key === 'u') return key('µ')
      if (/^[0-9pnmkMG]$/.test(ev.key)) key(ev.key)
    }
    window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h)
  })
  const v = value()
  return (
    <div className="lab-q">
      <p className="lab-qtext" dangerouslySetInnerHTML={{ __html: item.q }} />
      <div className="pad-display">
        <span>{m || <span className="muted">0</span>}{e !== null && <span>·10<sup>{e || '□'}</sup></span>}</span>
        <span className="pad-unit">{p}{item.unit}</span>
      </div>
      <div className="pad-preview muted small">{v !== null && (p || e) ? '= ' + fmtSI(v, item.unit) : ' '}</div>
      <div className="pad-pref">{PREF.map(([s]) => <button key={s} className={'pkey' + (p === s ? ' on' : '')} onClick={() => key(s)}>{s}</button>)}</div>
      <div className="pad-grid">
        {['7', '8', '9', '⌫', '4', '5', '6', 'E', '1', '2', '3', '±', ',', '0'].map((k) => (
          <button key={k} className="pkey" onClick={() => key(k)}>{k === 'E' ? '·10ⁿ' : k}</button>
        ))}
        <button className="pkey go" onClick={ok}>OK</button>
      </div>
    </div>
  )
}

// ---------- C: log slider estimate ----------
type SlideItem = { q: string; unit: string; v: number }
const SLIDE_ITEMS: SlideItem[] = [
  { q: 'Mekkora a hullámhossz 2,4 GHz-en (WiFi)?', unit: 'm', v: 0.125 },
  { q: 'Mekkora a behatolási mélység rézben 50 Hz-en?', unit: 'm', v: 9.3e-3 },
  { q: 'Mekkora a behatolási mélység rézben 1 MHz-en?', unit: 'm', v: 6.6e-5 },
  { q: 'Mekkora ε₀ értéke?', unit: 'F/m', v: 8.854e-12 },
]
// Decade stops anchored on the true value (1,25 / 12,5 / 125 / 1250), so the
// right answer sits exactly on one stop and only the order of magnitude is asked.
const SLIDE_STOPS = 6 // 4 to 8 stays easy to hit on a phone
function stopsOf(item: SlideItem) {
  const e = Math.floor(Math.log10(item.v))
  const mant = item.v / 10 ** e
  const at = 1 + Math.floor(Math.random() * (SLIDE_STOPS - 2)) // answer never on the edge
  return Array.from({ length: SLIDE_STOPS }, (_, k) => mant * 10 ** (e - at + k))
}
function Slide({ item, verdict, answer }: { item: SlideItem; verdict: Verdict; answer: (ok: boolean, m?: string) => void }) {
  const stops = useMemo(() => stopsOf(item), [item])
  const truthK = stops.findIndex((v) => Math.abs(Math.log10(v / item.v)) < 0.01)
  const [i, setI] = useState(0)
  const [moved, setMoved] = useState(false)
  useEffect(() => { setI(Math.floor(SLIDE_STOPS / 2)); setMoved(false) }, [item])
  const val = stops[i]
  const ok = () => {
    if (verdict || !moved) return
    const good = i === truthK
    const off = i - truthK
    answer(good, good ? '' : `Helyesen: ${fmtSI(item.v, item.unit)} (${Math.abs(off)} nagyságrenddel ${off > 0 ? 'kisebb' : 'nagyobb'})`)
  }
  const step = (d: number) => { if (verdict) return; setMoved(true); setI((v) => Math.max(0, Math.min(stops.length - 1, v + d))); buzz(4) }
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === 'Enter') { e.preventDefault(); ok() }
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); step(e.key === 'ArrowRight' ? 1 : -1) }
    }
    window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h)
  })
  const pct = (k: number) => (k / (stops.length - 1)) * 100
  return (
    <div className="lab-q">
      <p className="lab-qtext">{item.q}</p>
      <div className="slide-val">
        <button className="slide-step" aria-label="Kisebb" onClick={() => step(-1)}>−</button>
        <span>{moved ? fmtSI(val, item.unit) : <span className="muted">húzd a csúszkát</span>}</span>
        <button className="slide-step" aria-label="Nagyobb" onClick={() => step(1)}>+</button>
      </div>
      <div className="slide-wrap">
        <div className="slide-rail">
          <div className="slide-track" />
          {moved && <div className="slide-fill" style={{ width: pct(i) + '%' }} />}
          {stops.map((v, k) => <i key={k} className={'slide-dot dec' + (moved && k <= i ? ' on' : '')} style={{ left: pct(k) + '%' }} />)}
          {stops.map((v, k) => <span key={'t' + k} className={'slide-tick' + (k % 2 ? ' odd' : '') + (stops.length > 6 ? ' many' : '')} style={{ left: pct(k) + '%' }}>{fmtSI(v, item.unit)}</span>)}
          {verdict && <div className="slide-truth" style={{ left: pct(truthK) + '%' }} />}
        </div>
        <input className={'slide-input' + (moved ? ' moved' : '')} type="range" min={0} max={stops.length - 1} step={1} value={i} disabled={!!verdict} onChange={(e) => { setI(parseInt(e.target.value)); setMoved(true); buzz(4) }} aria-label="Becslés" />
      </div>
      <button className="btn primary" disabled={!moved || !!verdict} onClick={ok}>Ellenőrzés <kbd>Enter</kbd></button>
      <p className="muted small">Minden lépés tízszeres. Csak a nagyságrendet kell eltalálni.</p>
    </div>
  )
}

// ---------- D: swipe true / false ----------
type TF = { q: string; v: boolean; why: string }
const TF_ITEMS: TF[] = [
  { q: 'A tükörfrekvencia a vett frekvenciától a középfrekvencia kétszeresével tér el.', v: true, why: 'f<sub>tükör</sub> = f<sub>RF</sub> ± 2·f<sub>KF</sub>' },
  { q: 'Elektrosztatikus egyensúlyban a vezető belsejében a térerősség nem nulla.', v: false, why: 'A vezető belsejében E = 0.' },
  { q: 'A decibelben megadott erősítések egymás után kapcsolt fokozatoknál szorzódnak.', v: false, why: 'dB-ben összeadódnak.' },
  { q: 'Az elektromos erővonalak pozitív töltésen kezdődnek.', v: true, why: 'Pozitívból ki, negatívba be.' },
  { q: 'A behatolási mélység a frekvencia növelésével nő.', v: false, why: 'δ ∝ 1/√f, tehát csökken.' },
  { q: 'Torzításmentes mintavételhez a mintavételi frekvencia legalább a jel legnagyobb frekvenciájának kétszerese.', v: true, why: 'Nyquist és Shannon tétele.' },
]
function Swipe({ item, verdict, answer }: { item: TF; verdict: Verdict; answer: (ok: boolean, m?: string) => void }) {
  const [dx, setDx] = useState(0)
  const start = useRef<number | null>(null)
  useEffect(() => setDx(0), [item])
  const pick = (v: boolean) => { if (!verdict) { setDx(v ? 400 : -400); answer(v === item.v, item.why) } }
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'i') pick(true)
      if (e.key === 'ArrowLeft' || e.key === 'h') pick(false)
    }
    window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h)
  })
  return (
    <div className="lab-q">
      <div className="swipe-zone">
        <span className="swipe-hint left" style={{ opacity: dx < -20 ? 1 : 0.35 }}>← Hamis</span>
        <span className="swipe-hint right" style={{ opacity: dx > 20 ? 1 : 0.35 }}>Igaz →</span>
        <div
          className={'swipe-card' + (start.current === null ? ' anim' : '') + (dx > 60 ? ' yes' : dx < -60 ? ' no' : '')}
          style={{ transform: `translateX(${dx}px) rotate(${dx / 25}deg)` }}
          onPointerDown={(e) => { if (verdict) return; start.current = e.clientX; (e.target as HTMLElement).setPointerCapture(e.pointerId) }}
          onPointerMove={(e) => { if (start.current !== null) setDx(e.clientX - start.current) }}
          onPointerUp={() => { const d = dx; start.current = null; if (d > 80) pick(true); else if (d < -80) pick(false); else setDx(0) }}
          onPointerCancel={() => { start.current = null; setDx(0) }}
        >{item.q}</div>
      </div>
      <div className="row center">
        <button className="btn tf no" onClick={() => pick(false)}>✗ Hamis <kbd>←</kbd></button>
        <button className="btn tf yes" onClick={() => pick(true)}>✓ Igaz <kbd>→</kbd></button>
      </div>
    </div>
  )
}

// ---------- E: tap in order ----------
type OrdItem = { q: string; seq: string[] }
const ORD_ITEMS: OrdItem[] = [
  { q: 'Szuperheterodin vevő: tedd sorba a jelutat az antennától!', seq: ['Antenna', 'RF előszelektor', 'Keverő', 'KF szűrő és erősítő', 'Demodulátor'] },
  { q: 'Analóg jelből PCM: milyen sorrendben?', seq: ['Aliasing elleni szűrő', 'Mintavételezés', 'Kvantálás', 'Kódolás'] },
  { q: 'Növekvő frekvencia szerint:', seq: ['Hálózati 50 Hz', 'FM rádió (~100 MHz)', 'GSM 900', 'WiFi 2,4 GHz', 'Látható fény'] },
]
function Order({ item, verdict, answer }: { item: OrdItem; verdict: Verdict; answer: (ok: boolean, m?: string) => void }) {
  const pool = useMemo(() => shuffled(item.seq), [item])
  const [got, setGot] = useState<string[]>([])
  useEffect(() => setGot([]), [item])
  const tap = (s: string) => {
    if (verdict) return
    buzz(5)
    if (got.includes(s)) { setGot(got.filter((x) => x !== s)); return }
    const g = [...got, s]; setGot(g)
    if (g.length === item.seq.length) { const ok = g.every((x, k) => x === item.seq[k]); answer(ok, ok ? '' : 'Helyesen: ' + item.seq.join(' → ')) }
  }
  useEffect(() => {
    const h = (e: KeyboardEvent) => { const d = parseInt(e.key); if (d >= 1 && d <= pool.length) tap(pool[d - 1]); if (e.key === 'Backspace' && got.length) setGot(got.slice(0, -1)) }
    window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h)
  })
  return (
    <div className="lab-q">
      <p className="lab-qtext">{item.q}</p>
      <ol className="ord-seq">
        {item.seq.map((_, k) => <li key={k} className={got[k] ? 'full' : ''} onClick={() => got[k] && tap(got[k])}>{got[k] || ' '}</li>)}
      </ol>
      <div className="tiles">
        {pool.map((s, k) => <button key={s} className={'tile txt' + (got.includes(s) ? ' used' : '')} onClick={() => tap(s)}>{s}<kbd>{k + 1}</kbd></button>)}
      </div>
    </div>
  )
}

// ---------- F: matching pairs ----------
type MatchItem = { q: string; pairs: [string, string][] }
const MATCH_ITEMS: MatchItem[] = [
  { q: 'Párosítsd a mennyiséget a mértékegységével!', pairs: [['Kapacitás', 'F'], ['Induktivitás', 'H'], ['Mágneses indukció (B)', 'T'], ['Elektromos térerősség (E)', 'V/m'], ['Mágneses térerősség (H)', 'A/m']] },
  { q: 'Párosítsd a fogalmat azzal, amit mér!', pairs: [['Erlang', 'Forgalom'], ['dBm', 'Teljesítmény 1 mW-hoz'], ['Baud', 'Szimbólumsebesség'], ['bit/s', 'Adatsebesség']] },
]
const PAIR_COL = ['#1865f2', '#00a60e', '#b25f00', '#8a5cf6', '#d92916', '#0b8a8a']
function Match({ item, verdict, answer }: { item: MatchItem; verdict: Verdict; answer: (ok: boolean, m?: string) => void }) {
  const right = useMemo(() => shuffled(item.pairs.map((p) => p[1])), [item])
  const [link, setLink] = useState<Record<string, string>>({})
  const [selL, setSelL] = useState<string | null>(null)
  const [selR, setSelR] = useState<string | null>(null)
  useEffect(() => { setLink({}); setSelL(null); setSelR(null) }, [item])
  const join = (l: string, r: string) => {
    const nl = { ...link }; for (const k in nl) if (nl[k] === r) delete nl[k]
    nl[l] = r; setLink(nl); setSelL(null); setSelR(null); buzz(6)
    if (Object.keys(nl).length === item.pairs.length) {
      const bad = item.pairs.filter(([a, b]) => nl[a] !== b).length
      answer(bad === 0, bad ? `${bad} pár rossz.` : '')
    }
  }
  const tapL = (l: string) => { if (verdict) return; if (link[l] && !selR) { const n = { ...link }; delete n[l]; setLink(n); return } if (selR) join(l, selR); else setSelL(selL === l ? null : l) }
  const tapR = (r: string) => { if (verdict) return; const owner = Object.keys(link).find((k) => link[k] === r); if (owner && !selL) { const n = { ...link }; delete n[owner]; setLink(n); return } if (selL) join(selL, r); else setSelR(selR === r ? null : r) }
  const colOf = (l?: string) => (l ? PAIR_COL[item.pairs.findIndex((p) => p[0] === l) % PAIR_COL.length] : undefined)
  const wrongL = (l: string) => verdict && !verdict.ok && link[l] !== item.pairs.find((p) => p[0] === l)![1]
  return (
    <div className="lab-q">
      <p className="lab-qtext">{item.q}</p>
      <div className="match">
        <div>{item.pairs.map(([l]) => (
          <button key={l} className={'mitem' + (selL === l ? ' sel' : '') + (wrongL(l) ? ' wrong' : '')} style={{ borderColor: colOf(link[l] ? l : undefined) }} onClick={() => tapL(l)}>
            {link[l] && <i style={{ background: colOf(l) }} />}{l}
          </button>))}
        </div>
        <div>{right.map((r) => { const owner = Object.keys(link).find((k) => link[k] === r); return (
          <button key={r} className={'mitem' + (selR === r ? ' sel' : '')} style={{ borderColor: colOf(owner) }} onClick={() => tapR(r)}>
            {owner && <i style={{ background: colOf(owner) }} />}{r}
          </button>) })}
        </div>
      </div>
      {verdict && !verdict.ok && <p className="small muted">Helyesen: {item.pairs.map((p) => p.join(': ')).join(' · ')}</p>}
    </div>
  )
}

// ---------- G: hotspot on a block diagram ----------
const BLOCKS = [
  { id: 'ant', label: 'Antenna', x: 10, y: 30, w: 70 },
  { id: 'rf', label: 'RF szűrő', x: 95, y: 30, w: 80 },
  { id: 'mix', label: 'Keverő', x: 190, y: 30, w: 70 },
  { id: 'kf', label: 'KF szűrő', x: 275, y: 30, w: 80 },
  { id: 'dem', label: 'Demod.', x: 370, y: 30, w: 70 },
  { id: 'lo', label: 'LO', x: 195, y: 110, w: 60 },
]
const BLOCKS_V = [
  { id: 'ant', label: 'Antenna', x: 30, y: 4, w: 150 },
  { id: 'rf', label: 'RF szűrő', x: 30, y: 64, w: 150 },
  { id: 'mix', label: 'Keverő', x: 30, y: 124, w: 150 },
  { id: 'kf', label: 'KF szűrő', x: 30, y: 184, w: 150 },
  { id: 'dem', label: 'Demodulátor', x: 30, y: 244, w: 150 },
  { id: 'lo', label: 'LO', x: 210, y: 124, w: 80 },
]
const HOT_ITEMS = [
  { q: 'Hol keletkezik a középfrekvenciás jel?', a: 'mix' },
  { q: 'Melyik fokozat nyomja el a tükörfrekvenciát?', a: 'rf' },
  { q: 'Melyik blokk határozza meg a szomszédcsatorna-szelektivitást?', a: 'kf' },
  { q: 'Állomásváltáskor (az RF szűrő mellett) melyiket hangolod?', a: 'lo' },
]
function Hot({ item, verdict, answer }: { item: (typeof HOT_ITEMS)[0]; verdict: Verdict; answer: (ok: boolean, m?: string) => void }) {
  const [hit, setHit] = useState<string | null>(null)
  const [narrow] = useState(() => window.matchMedia('(max-width: 560px)').matches)
  const blocks = narrow ? BLOCKS_V : BLOCKS
  useEffect(() => setHit(null), [item])
  const tap = (id: string) => { if (verdict) return; setHit(id); answer(id === item.a, id === item.a ? '' : 'Helyesen: ' + BLOCKS.find((b) => b.id === item.a)!.label) }
  return (
    <div className="lab-q">
      <p className="lab-qtext">{item.q}</p>
      <svg className={'hot-svg' + (narrow ? ' narrow' : '')} viewBox={narrow ? '0 0 300 292' : '0 0 450 160'} role="img" aria-label="Szuperheterodin vevő blokkvázlata">
        <g className="hot-wires">
          {narrow ? <>
            <line x1="105" y1="48" x2="105" y2="64" /><line x1="105" y1="108" x2="105" y2="124" />
            <line x1="105" y1="168" x2="105" y2="184" /><line x1="105" y1="228" x2="105" y2="244" />
            <line x1="180" y1="146" x2="210" y2="146" />
          </> : <>
            <line x1="80" y1="50" x2="95" y2="50" /><line x1="175" y1="50" x2="190" y2="50" />
            <line x1="260" y1="50" x2="275" y2="50" /><line x1="355" y1="50" x2="370" y2="50" />
            <line x1="225" y1="110" x2="225" y2="70" />
          </>}
        </g>
        {blocks.map((b) => (
          <g key={b.id} className={'hot-b' + (verdict && b.id === item.a ? ' good' : '') + (verdict && hit === b.id && b.id !== item.a ? ' bad' : '')} onClick={() => tap(b.id)}>
            <rect x={b.x} y={b.y} width={b.w} height={narrow ? 44 : 40} rx={8} />
            <text x={b.x + b.w / 2} y={b.y + (narrow ? 27 : 25)} textAnchor="middle">{b.label}</text>
          </g>
        ))}
      </svg>
    </div>
  )
}

// ---------- H: direction pad ----------
const DIRS: [string, string, string][] = [
  ['↖', '7', 'balra fel'], ['↑', '8', 'fel'], ['↗', '9', 'jobbra fel'],
  ['←', '4', 'balra'], ['⊙', '5', 'ki a lapból'], ['→', '6', 'jobbra'],
  ['↙', '1', 'balra le'], ['↓', '2', 'le'], ['↘', '3', 'jobbra le'],
]
const DIR_ITEMS = [
  { q: 'Pozitív ponttöltéstől jobbra lévő pontban merre mutat E?', a: '→' },
  { q: 'Negatív ponttöltés fölötti pontban merre mutat E?', a: '↓' },
  { q: 'Függőleges vezetőben felfelé folyik az áram. A vezetőtől jobbra merre mutat B?', a: '⊗' },
  { q: 'Pozitív töltés jobbra mozog, B a lapba mutat (⊗). Merre hat a Lorentz-erő?', a: '↑' },
  { q: 'Elektron jobbra mutató E térben. Merre hat rá az erő?', a: '←' },
]
function Dir({ item, verdict, answer }: { item: (typeof DIR_ITEMS)[0]; verdict: Verdict; answer: (ok: boolean, m?: string) => void }) {
  const [hit, setHit] = useState<string | null>(null)
  useEffect(() => setHit(null), [item])
  const tap = (d: string) => { if (verdict) return; setHit(d); answer(d === item.a, d === item.a ? '' : 'Helyesen: ' + item.a) }
  useEffect(() => {
    const h = (e: KeyboardEvent) => { const f = DIRS.find((d) => d[1] === e.key); if (f) tap(f[0]); if (e.key === '0') tap('⊗') }
    window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h)
  })
  const cls = (d: string) => 'dkey' + (verdict && d === item.a ? ' good' : '') + (verdict && hit === d && d !== item.a ? ' bad' : '')
  return (
    <div className="lab-q">
      <p className="lab-qtext">{item.q}</p>
      <div className="dir-pad">
        {DIRS.map(([d, k, n]) => <button key={d} className={cls(d)} aria-label={n} onClick={() => tap(d)}>{d}<kbd>{k}</kbd></button>)}
      </div>
      <div className="row center"><button className={cls('⊗') + ' wide'} aria-label="be a lapba" onClick={() => tap('⊗')}>⊗ be a lapba <kbd>0</kbd></button></div>
    </div>
  )
}

// ---------- I: guided full exam task (formula → substitution → calculator) ----------
// Prototype only: two real exam tasks copied by hand. If it wins, the steps move into content/.
const md = (s: string) => s.split('$').map((x, k) => (k % 2 ? tex(x) : x)).join('')

const calcHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\^2/g, '²').replace(/E(−?\d*)/g, '·10<sup>$1</sup>')

type Calc = { kind: 'calc'; q: string; lhs: string; unit: string; v: number; expr: string; tol?: number; mistakes?: { v: number; msg: string }[] }
type Stage = { task: number } & ({ kind: 'choice'; q: string; opts: { t: string; ok?: boolean; why?: string }[] } | { kind: 'slots'; item: SlotItem } | Calc)
type Task = { title: string; origin: string; text: string; data: string[] }
const TASKS: Task[] = [
  { title: 'Síkkondenzátor energiája', origin: 'EMT · 40 megoldott vizsgafeladat, 37.', text: 'Légszigetelésű, kör alakú síkkondenzátor lemezei $A=100$ cm² felületűek, egymástól $d=10$ mm-re vannak. Mekkora a tér energiája, ha a feszültség $U=1$ kV?', data: ['A=100\\ \\mathrm{cm^2}', 'd=10\\ \\mathrm{mm}', 'U=1\\ \\mathrm{kV}', '\\varepsilon_0=8{,}854\\cdot10^{-12}\\ \\mathrm{F/m}'] },
]
const E0 = '8{,}854\\cdot10^{-12}'
const STAGES: Stage[] = [
  { task: 0, kind: 'slots', item: { lhs: 'C', note: '1. Mekkora a kapacitás? Rakd ki a képletet.', num: [{ s: 0 }, '\\cdot', { s: 1 }], den: [{ s: 2 }], tiles: ['\\varepsilon_0', 'A', 'd', 'U'], ans: [['\\varepsilon_0', 'A', 'd'], ['A', '\\varepsilon_0', 'd']] } },
  { task: 0, kind: 'slots', item: { lhs: 'C', note: '2. Helyettesíts be SI alapegységben.', num: [{ s: 0 }, '\\cdot', { s: 1 }], den: [{ s: 2 }], labels: ['\\varepsilon_0\\,[\\mathrm{F/m}]', 'A\\,[\\mathrm{m^2}]', 'd\\,[\\mathrm{m}]'], reuse: true, tiles: [E0, '0{,}01', '1', '100', '10^{-4}', '10'], ans: [[E0, '0{,}01', '0{,}01']], why: '1 cm² = 10⁻⁴ m², 1 mm = 10⁻³ m' } },
  { task: 0, kind: 'calc', q: '3. Számold ki a kapacitást.', lhs: 'C', unit: 'F', v: 8.854e-12, expr: '8,854E−12×0,01÷0,01' },
  { task: 0, kind: 'slots', item: { lhs: 'W', note: '4. Mekkora a tér energiája? Rakd ki a képletet.', num: ['\\tfrac12', { s: 0 }, '\\cdot', { s: 1 }, '^2'], tiles: ['C', 'U', 'Q', 'd'], ans: [['C', 'U']] } },
  { task: 0, kind: 'slots', item: { lhs: 'W', note: '5. Helyettesíts be SI alapegységben.', num: ['\\tfrac12', { s: 0 }, '\\cdot', { s: 1 }, '^2'], labels: ['C\\,[\\mathrm{F}]', 'U\\,[\\mathrm{V}]'], tiles: [E0, '8{,}854', '1', '1000', '10^{6}', '10^{-3}'], ans: [[E0, '1000']], why: 'C = 8,854 pF, U = 1 kV = 1000 V' } },
  { task: 0, kind: 'calc', q: '6. Számold ki az energiát.', lhs: 'W', unit: 'J', v: 4.427e-6, expr: '0,5×8,854E−12×1000^2', mistakes: [{ v: 8.854e-6, msg: 'Hiányzik az ½ szorzó.' }] },
]

function CalcStage({ st, verdict, answer }: { st: Calc; verdict: Verdict; answer: (ok: boolean, m?: string) => void }) {
  const [ex, setEx] = useState(st.expr)
  useEffect(() => setEx(st.expr), [st])
  const val = calcEval(ex)
  const ok = () => {
    if (verdict) return
    if (val === null) { buzz(40); return }
    const near = (a: number, b: number, t: number) => Math.abs(a - b) <= Math.abs(b) * t
    const good = near(val, st.v, st.tol ?? 0.02)
    const mis = st.mistakes?.find((m) => near(val, m.v, 0.02))
    const res = tex(st.lhs) + ' = ' + fmtSI(st.v, st.unit)
    answer(good, good ? res : (mis ? mis.msg + ' ' : '') + 'Helyesen: ' + res)
  }
  const key = (k: string) => {
    if (verdict) return
    buzz(5)
    setEx((e) => {
      if (k === '⌫') return e.endsWith('^2') ? e.slice(0, -2) : e.slice(0, -1)
      if (k === 'C') return ''
      if (k === '=') { const v = calcEval(e); return v === null ? e : calcStr(v) }
      if (k === 'x²') return e + '^2'
      return e + k
    })
  }
  useEffect(() => {
    const h = (ev: KeyboardEvent) => {
      const map: Record<string, string> = { '-': '−', '*': '×', '/': '÷', '.': ',', e: 'E', u: 'µ', Backspace: '⌫', Escape: 'C', '=': '=' }
      if (ev.key === 'Enter') { ev.preventDefault(); ok(); return }
      const k = map[ev.key] ?? (/^[\d,+^()pnmkMGE]$/.test(ev.key) ? ev.key : null)
      if (k) { ev.preventDefault(); key(k) }
    }
    window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h)
  })
  const KEYS = ['7', '8', '9', '÷', '⌫', '4', '5', '6', '×', '(', '1', '2', '3', '−', ')', '0', ',', 'E', '+', 'x²', '√', 'π', 'C', '=']
  return (
    <div className="lab-q">
      <p className="lab-qtext">{st.q}</p>
      <div className="calc-display">
        <span className="calc-lhs"><K t={st.lhs + '='} /></span>
        <span className="calc-expr" dangerouslySetInnerHTML={{ __html: calcHtml(ex) || '<span class="muted">0</span>' }} />
      </div>
      <div className="pad-preview muted small">{val !== null ? '= ' + fmtSI(val, st.unit) : ex ? 'hiányos kifejezés' : ' '}</div>
      <div className="pad-pref">{Object.keys(CPF).map((s) => <button key={s} className="pkey" onClick={() => key(s)}>{s}</button>)}</div>
      <div className="calc-grid">
        {KEYS.map((k) => <button key={k} className={'pkey' + (/[÷×−+()^]|x²|√|π/.test(k) ? ' op' : '') + (k === '=' ? ' eq' : '')} onClick={() => key(k)}>{k === 'E' ? '·10ⁿ' : k}</button>)}
        <button className="pkey go" onClick={ok}>OK</button>
      </div>
    </div>
  )
}

function ChoiceStage({ st, verdict, answer }: { st: Extract<Stage, { kind: 'choice' }>; verdict: Verdict; answer: (ok: boolean, m?: string) => void }) {
  const opts = useMemo(() => shuffled(st.opts), [st])
  const [picked, setPicked] = useState<number | null>(null)
  useEffect(() => setPicked(null), [st])
  const pick = (k: number) => {
    if (verdict) return
    const o = opts[k]; setPicked(k)
    answer(!!o.ok, o.ok ? '' : (o.why ? o.why + ' ' : '') + 'Helyesen: ' + opts.find((x) => x.ok)!.t)
  }
  useEffect(() => {
    const h = (e: KeyboardEvent) => { const d = parseInt(e.key); if (d >= 1 && d <= opts.length) pick(d - 1) }
    window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h)
  })
  return (
    <div className="lab-q">
      <p className="lab-qtext" dangerouslySetInnerHTML={{ __html: md(st.q) }} />
      <div className="full-opts">
        {opts.map((o, k) => (
          <button key={o.t} className={'full-opt' + (verdict && o.ok ? ' ok' : '') + (verdict && picked === k && !o.ok ? ' bad' : '')} onClick={() => pick(k)}>
            <kbd>{k + 1}</kbd><span dangerouslySetInnerHTML={{ __html: md(o.t) }} />
          </button>
        ))}
      </div>
    </div>
  )
}

const stagesOf = (t: number) => STAGES.filter((x) => x.task === t)
function FullStage({ t, i, verdict, answer }: { t: number; i: number; verdict: Verdict; answer: (ok: boolean, m?: string) => void }) {
  const list = stagesOf(t)
  const st = list[i]
  const task = TASKS[t]
  const found = list.slice(0, i).filter((x): x is Stage & Calc => x.kind === 'calc')
  return (
    <div>
      <div className="full-task">
        <div className="full-head"><b>{task.title}</b><span className="muted small">{i + 1}/{list.length}. lépés</span></div>
        <details open={i === 0}>
          <summary className="muted small">{task.origin} · szöveg</summary>
          <p dangerouslySetInnerHTML={{ __html: md(task.text) }} />
        </details>
        <div className="full-data">
          {task.data.map((d) => <span key={d} className="full-chip"><K t={d} /></span>)}
          {found.map((f) => <span key={f.lhs} className="full-chip got"><K t={f.lhs} /> = {fmtSI(f.v, f.unit)}</span>)}
        </div>
      </div>
      {st.kind === 'choice' ? <ChoiceStage st={st} verdict={verdict} answer={answer} />
        : st.kind === 'slots' ? <Slots item={st.item} verdict={verdict} answer={answer} />
        : <CalcStage st={st} verdict={verdict} answer={answer} />}
    </div>
  )
}

// ---------- lab shell ----------
type Proto = { id: string; name: string; idea: string; n: number; body: (i: number, v: Verdict, a: (ok: boolean, m?: string) => void) => ReactElement; custom?: boolean }
const PROTOS: Proto[] = [
  { id: 'teljes', name: 'Teljes feladat: EMT', idea: 'Egy valódi EMT vizsgafeladat végig: képlet kirakása, behelyettesítés SI mértékegységben, számolás a beépített számológéppel. Hibánál megmutatja a jót, és onnan folytatod.', n: stagesOf(0).length, body: (i, v, a) => <FullStage t={0} i={i} verdict={v} answer={a} /> },
  { id: 'teljes-ik', name: 'Teljes feladat: Infokomm', idea: 'Az összes Infokomm vizsgafeladat (elővizsgák, 2021, 2024–26) végig, vegyes lépésekkel. Számolós kérdésnél: képlet kirakása, behelyettesítés a jó mértékegységben, számolás a beépített számológéppel. Hibánál megmutatja a jót, és onnan folytatod.', n: 0, custom: true, body: () => <></> },
  { id: 'tort', name: 'Képletkirakó', idea: 'Koppints egy csempére, aztán a dobozra, ahová kerül. Vagy fordítva. Teli dobozra koppintva kiveszed. Gépen: számbillentyű a következő üres dobozba.', n: SLOT_ITEMS.length, body: (i, v, a) => <Slots item={SLOT_ITEMS[i]} verdict={v} answer={a} /> },
  { id: 'billentyu', name: 'Saját számbillentyűzet', idea: 'Nem jön fel a telefon billentyűzete. Prefix gombok (m, k, M…) és ·10ⁿ. Azonnal kiírja, mennyit írtál be.', n: PAD_ITEMS.length, body: (i, v, a) => <Pad item={PAD_ITEMS[i]} verdict={v} answer={a} /> },
  { id: 'csuszka', name: 'Nagyságrendi csúszka', idea: 'Nem kell számolni: a csúszka tízszeres lépésekben ugrik, a helyes érték pontosan az egyik állásnál van. Csak a nagyságrendet kell eltalálni.', n: SLIDE_ITEMS.length, body: (i, v, a) => <Slide item={SLIDE_ITEMS[i]} verdict={v} answer={a} /> },
  { id: 'swipe', name: 'Igaz vagy hamis (húzás)', idea: 'Húzd a kártyát jobbra (igaz) vagy balra (hamis), mint egy kártyapakliban. Gombbal és nyilakkal is megy.', n: TF_ITEMS.length, body: (i, v, a) => <Swipe item={TF_ITEMS[i]} verdict={v} answer={a} /> },
  { id: 'sorrend', name: 'Sorba rakás', idea: 'Koppints a lépésekre a helyes sorrendben. A már lerakottra koppintva visszaveszed.', n: ORD_ITEMS.length, body: (i, v, a) => <Order item={ORD_ITEMS[i]} verdict={v} answer={a} /> },
  { id: 'par', name: 'Párosítás', idea: 'Koppints bal oldalon, aztán jobb oldalon. Az összetartozók azonos színt kapnak.', n: MATCH_ITEMS.length, body: (i, v, a) => <Match item={MATCH_ITEMS[i]} verdict={v} answer={a} /> },
  { id: 'abra', name: 'Koppints az ábrán', idea: 'Egy blokkvázlaton koppints a kérdezett fokozatra. Ugyanez működne áramkörökön, térképeken, spektrumon.', n: HOT_ITEMS.length, body: (i, v, a) => <Hot item={HOT_ITEMS[i]} verdict={v} answer={a} /> },
  { id: 'irany', name: 'Iránytű', idea: 'Térerősség, erő, indukció iránya egy koppintással. Gépen a numerikus billentyűk iránya (8 = fel, 5 = ki a lapból, 0 = be).', n: DIR_ITEMS.length, body: (i, v, a) => <Dir item={DIR_ITEMS[i]} verdict={v} answer={a} /> },
]

type Fb = { fast?: number; fun?: number; note?: string; runs?: { ok: number; n: number; avg: number }[] }
const FB_KEY = 'tudastar-labor'
const loadFb = (): Record<string, Fb> => { try { return JSON.parse(localStorage.getItem(FB_KEY) || '{}') } catch { return {} } }

function Runner({ p, onFinish }: { p: Proto; onFinish: (r: Res[]) => void }) {
  const r = useRound(p.n, onFinish)
  return (
    <div className="lab-run">
      <div className="lab-dots">{Array.from({ length: p.n }, (_, k) => <span key={k} className={k < r.res.length ? (r.res[k].ok ? 'ok' : 'bad') : k === r.i ? 'cur' : ''} />)}</div>
      {p.body(r.i, r.verdict, r.answer)}
      <Banner v={r.verdict} onNext={r.next} />
    </div>
  )
}

const FACES: [number, string][] = [[1, '👎'], [2, '😐'], [3, '👍']]
export default function Lab() {
  const [cur, setCur] = useState(() => { const h = typeof location !== 'undefined' ? location.hash.slice(1).split(':')[0] : ''; return Math.max(0, PROTOS.findIndex((p) => p.id === h)) })
  const [run, setRun] = useState(0)
  const [done, setDone] = useState<Res[] | null>(null)
  const [fb, setFb] = useState<Record<string, Fb>>({})
  const [copied, setCopied] = useState(false)
  useEffect(() => setFb(loadFb()), [])
  useEffect(() => {
    const h = () => { const k = PROTOS.findIndex((q) => q.id === location.hash.slice(1).split(':')[0]); if (k >= 0) { setCur(k); setDone(null); setRun((x) => x + 1) } }
    window.addEventListener('hashchange', h); return () => window.removeEventListener('hashchange', h)
  }, [])
  const p = PROTOS[cur]
  useEffect(() => { document.querySelector('.lab-tabs .chip.on')?.scrollIntoView({ inline: 'center', block: 'nearest' }) }, [cur])
  const save = (id: string, patch: Partial<Fb>) => { const n = { ...fb, [id]: { ...fb[id], ...patch } }; setFb(n); try { localStorage.setItem(FB_KEY, JSON.stringify(n)) } catch {} }
  const go = (k: number) => { setCur(k); setDone(null); setRun((x) => x + 1); history.replaceState(null, '', '#' + PROTOS[k].id); window.scrollTo({ top: 0 }) }
  const finish = (r: Res[]) => {
    setDone(r)
    const avg = r.reduce((s, x) => s + x.ms, 0) / r.length / 1000
    save(p.id, { runs: [...(fb[p.id]?.runs || []), { ok: r.filter((x) => x.ok).length, n: r.length, avg: Math.round(avg * 10) / 10 }] })
  }
  const report = () => PROTOS.map((q) => {
    const f = fb[q.id] || {}
    const runs = (f.runs || []).map((x) => `${x.ok}/${x.n}, ${String(x.avg).replace('.', ',')} s/kérdés`).join('; ')
    const face = (v?: number) => (v ? FACES.find((x) => x[0] === v)![1] : 'nincs')
    return `${q.name}: gyors ${face(f.fast)}, élvezetes ${face(f.fun)}${runs ? ` | ${runs}` : ''}${f.note ? `\n  ${f.note}` : ''}`
  }).join('\n')
  const copy = async () => { try { await navigator.clipboard.writeText('Játszótér visszajelzés\n' + report()); setCopied(true); setTimeout(() => setCopied(false), 1500) } catch {} }
  const f = fb[p.id] || {}
  return (
    <div className="lab">
      <div className="lab-tabs">
        {PROTOS.map((q, k) => <button key={q.id} className={'chip' + (k === cur ? ' on' : '') + (fb[q.id]?.runs?.length ? ' tried' : '')} onClick={() => go(k)}>{q.name}</button>)}
      </div>
      <div className="card lab-card">
        <h2>{p.name}</h2>
        <p className="muted">{p.idea}</p>
        {p.custom ? <Guided key={run} onFinish={finish} /> : done ? (
          <div className="lab-done">
            <p className="lab-score">{done.filter((x) => x.ok).length}/{done.length} helyes · átlag {(done.reduce((s, x) => s + x.ms, 0) / done.length / 1000).toLocaleString('hu-HU', { maximumFractionDigits: 1 })} s/kérdés</p>
            <div className="row center">
              <button className="btn" onClick={() => { setDone(null); setRun((x) => x + 1) }}>Még egyszer</button>
              {cur + 1 < PROTOS.length && <button className="btn primary" onClick={() => go(cur + 1)}>Következő ötlet →</button>}
            </div>
          </div>
        ) : <Runner key={run + p.id} p={p} onFinish={finish} />}
      </div>
      <div className="card lab-fb">
        <h3>Mit szólsz hozzá?</h3>
        {(['fast', 'fun'] as const).map((k) => (
          <div key={k} className="fb-row"><span>{k === 'fast' ? 'Gyorsabb, mint papíron?' : 'Szívesen játszanád?'}</span>
            <span>{FACES.map(([v, e]) => <button key={v} className={'face' + (f[k] === v ? ' on' : '')} onClick={() => save(p.id, { [k]: v })}>{e}</button>)}</span>
          </div>
        ))}
        <textarea placeholder="Mi zavart, mit csinálnál másképp? Milyen tárgynál használnád?" value={f.note || ''} onChange={(e) => save(p.id, { note: e.target.value })} />
        <div className="row">
          <button className="btn primary" onClick={copy}>{copied ? 'Kimásolva ✓' : 'Összes visszajelzés másolása'}</button>
          <span className="muted small">Másold be nekem a chatbe, és ez alapján javítom.</span>
        </div>
      </div>
    </div>
  )
}
