import { useEffect, useMemo, useRef, useState } from 'react'
import { KEPLETEK } from '../data/kepletek'
import { TOPICS } from '../data'
import { ertekel, elonezet, kartyak, temaJelek, temaSzamok, type Ertekeles, type Jel, type KepletKartya } from '../engine/kepletGyak'
import { Rich } from './Rich'
import { JELOL_SULY, loadJelol, record, saveJelol, weight, type Jelolesek, type QuizProgress } from './kviz'

const KEY = 'vizsgafelkeszito-kepletgyak-v1'
const loadStat = (): QuizProgress => { try { return JSON.parse(localStorage.getItem(KEY) ?? '{}') } catch { return {} } }
const saveStat = (p: QuizProgress) => localStorage.setItem(KEY, JSON.stringify(p))

const temaNev = (n: number) => TOPICS.find((t) => t.id === `ka${String(n).padStart(2, '0')}`)?.name ?? `${n}. téma`
const OSSZES = kartyak(KEPLETEK)
const JELEK = new Map(KEPLETEK.map((t) => [t.tema, temaJelek(t)]))
const SZAMOK = new Map(KEPLETEK.map((t) => [t.tema, temaSzamok(OSSZES, t.tema)]))

/** műveleti gombok: [felirat (TeX vagy szöveg), beszúrt szöveg] */
const MUVELETEK: [string, string][] = [
  ['+', ' + '], ['-', ' - '], ['\\cdot', ' * '], ['/', ' / '], ['(', '('], [')', ')'],
  ['x^{\\square}', '^'], ['x^2', '^2'], ['\\sqrt{\\square}', 'sqrt('], ['\\pi', 'π'], ['|x|', '|'],
  ['10\\lg', '10lg('], ['20\\lg', '20lg('], ['\\lg', 'lg('], ['\\log_2', 'ld('], ['\\sin', 'sin('], ['\\cos', 'cos('],
  ['\\lfloor x\\rfloor', 'floor('], ['\\lceil x\\rceil', 'ceil('],
]

type Mutat = 'mind' | 'csillag' | 'anti' | 'jeloletlen'

/** súlyozott sorrend: ★ ×5, ⊖ ×0,2, rontott/új gyakrabban (mint a Gyorskvízben) */
function sorrend(list: KepletKartya[], stat: QuizProgress, jel: Jelolesek): KepletKartya[] {
  const rest = list.map((k) => ({ k, w: weight(stat[k.id]) * (jel[k.id] ? JELOL_SULY[jel[k.id]] : 1) }))
  const out: KepletKartya[] = []
  while (rest.length) {
    const sum = rest.reduce((s, x) => s + x.w, 0)
    let r = Math.random() * sum
    let i = 0
    while (i < rest.length - 1 && (r -= rest[i].w) > 0) i++
    out.push(rest.splice(i, 1)[0].k)
  }
  return out
}

export function KepletGyakorlo({ temak, onExit }: { temak: Set<number>; onExit: () => void }) {
  const [stat, setStatState] = useState<QuizProgress>(loadStat)
  const setStat = (p: QuizProgress) => { setStatState(p); saveStat(p) }
  const [jel, setJelState] = useState<Jelolesek>(loadJelol)
  const setJel = (j: Jelolesek) => { setJelState(j); saveJelol(j) }
  const [mutat, setMutat] = useState<Mutat>('mind')

  const temaKartyak = useMemo(() => OSSZES.filter((k) => temak.has(k.tema)), [temak])
  const szurt = (m: Mutat, j: Jelolesek) => temaKartyak.filter((k) => m === 'mind' || (m === 'csillag' ? j[k.id] === 1 : m === 'anti' ? j[k.id] === -1 : !j[k.id]))
  const [sor, setSor] = useState<KepletKartya[]>(() => sorrend(szurt('mind', jel), stat, jel))
  const [hol, setHol] = useState(0)
  const [kesz, setKesz] = useState(0)
  const [jo, setJo] = useState(0)

  const valt = (m: Mutat) => { setMutat(m); setSor(sorrend(szurt(m, jel), stat, jel)); setHol(0) }

  const k = sor[hol]
  if (!k) {
    return (
      <div className="kviz">
        <div className="kviz-bar"><span>Képletgyakorló</span><button className="link" onClick={onExit}>Vissza</button></div>
        <Szuro mutat={mutat} valt={valt} temaKartyak={temaKartyak} jel={jel} />
        <p>Ebben a szűrésben nincs képlet.</p>
      </div>
    )
  }
  const tovabb = () => {
    if (hol + 1 >= sor.length) { setSor(sorrend(szurt(mutat, jel), stat, jel)); setHol(0) } else setHol(hol + 1)
    scrollTo(0, 0)
  }
  return (
    <div className="kviz">
      <div className="kviz-bar">
        <span>Képletgyakorló · {kesz ? `${jo}/${kesz} jó · ` : ''}{hol + 1}/{sor.length}</span>
        <button className="link" onClick={onExit}>Vissza</button>
      </div>
      <Szuro mutat={mutat} valt={valt} temaKartyak={temaKartyak} jel={jel} />
      <Kartya
        key={k.id + ':' + hol + ':' + sor.length}
        k={k}
        jelek={JELEK.get(k.tema)!}
        jelolve={jel[k.id]}
        jelol={(v) => { const j = { ...jel }; if (j[k.id] === v) delete j[k.id]; else j[k.id] = v; setJel(j) }}
        eredmeny={(ok) => { setStat(record(stat, k.id, ok)); setKesz(kesz + 1); if (ok) setJo(jo + 1) }}
        tovabb={tovabb}
      />
    </div>
  )
}

function Szuro({ mutat, valt, temaKartyak, jel }: { mutat: Mutat; valt: (m: Mutat) => void; temaKartyak: KepletKartya[]; jel: Jelolesek }) {
  const n = (f: (k: KepletKartya) => boolean) => temaKartyak.filter(f).length
  return (
    <>
      <div className="kviz-preset">
        <span>Mutasd:</span>
        <button className={`chip ${mutat === 'mind' ? 'on' : ''}`} onClick={() => valt('mind')}>Mind ({temaKartyak.length})</button>
        <button className={`chip ${mutat === 'csillag' ? 'on' : ''}`} onClick={() => valt('csillag')}>★ Gyakrabban ({n((k) => jel[k.id] === 1)})</button>
        <button className={`chip ${mutat === 'anti' ? 'on' : ''}`} onClick={() => valt('anti')}>⊖ Ritkábban ({n((k) => jel[k.id] === -1)})</button>
        <button className={`chip ${mutat === 'jeloletlen' ? 'on' : ''}`} onClick={() => valt('jeloletlen')}>Jelöletlen ({n((k) => !jel[k.id])})</button>
      </div>
      <p className="kviz-hint">Írd fel a képletet a jelgombokkal vagy gépelve (szorzás: * vagy szóköz, hatvány: ^, tört: /). Bármely egyenértékű alak jó. ★ = gyakrabban jön, ⊖ = ritkábban; újra rányomva törlődik.</p>
    </>
  )
}

function Kartya({ k, jelek, jelolve, jelol, eredmeny, tovabb }: {
  k: KepletKartya; jelek: Jel[]; jelolve?: 1 | -1; jelol: (v: 1 | -1) => void; eredmeny: (ok: boolean) => void; tovabb: () => void
}) {
  const [be, setBe] = useState('')
  const [ert, setErt] = useState<Ertekeles | null>(null)
  const [elso, setElso] = useState<boolean | null>(null)
  const [mutatva, setMutatva] = useState(false)
  const inp = useRef<HTMLInputElement>(null)
  const gepi = k.jobb.length > 0
  const elo = elonezet(be, jelek)

  useEffect(() => { inp.current?.focus() }, [])

  const beszur = (s: string) => {
    const el = inp.current
    const a = el?.selectionStart ?? be.length
    const b = el?.selectionEnd ?? be.length
    const uj = be.slice(0, a) + s + be.slice(b)
    setBe(uj)
    setErt(null)
    requestAnimationFrame(() => { el?.focus(); el?.setSelectionRange(a + s.length, a + s.length) })
  }
  const ellenoriz = () => {
    if (!gepi) { setMutatva(true); return }
    const e = ertekel(be, k, jelek)
    setErt(e)
    if (elso === null && (e.ok || be.trim())) { setElso(e.ok); eredmeny(e.ok) }
    if (e.ok) setMutatva(true)
  }
  const onkent = (ok: boolean) => { if (elso === null) { setElso(ok); eredmeny(ok) } }

  return (
    <div className="kgy-kartya">
      <div className="kviz-jelolo">
        <button className={`csillag ${jelolve === 1 ? 'on' : ''}`} aria-pressed={jelolve === 1} onClick={() => jelol(1)}>{jelolve === 1 ? '★' : '☆'} Gyakrabban</button>
        <button className={`anti ${jelolve === -1 ? 'on' : ''}`} aria-pressed={jelolve === -1} onClick={() => jelol(-1)}>⊖ Ritkábban</button>
      </div>
      <div className="kviz-tema">{temaNev(k.tema)}</div>
      <div className="kviz-q">{k.cim}{k.resz ? ` (${k.resz[0]}/${k.resz[1]})` : ''}</div>
      <Rich className="kgy-mire" text={k.keplet.mire} />

      <div className="kgy-sor">
        {k.bal && <span className="kgy-bal"><Rich text={`$${k.bal}$`} /></span>}
        <input
          ref={inp}
          className="kgy-input"
          value={be}
          placeholder={gepi ? 'pl. 4*h_T*h_R/lambda' : 'írd fel, aztán nézd meg a megoldást'}
          onChange={(e) => { setBe(e.target.value); setErt(null) }}
          onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); if (mutatva) tovabb(); else ellenoriz() } }}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
        />
      </div>
      <div className="kgy-elonezet">
        {be.trim() ? (elo ? <Rich text={`$$${k.bal}${elo}$$`} /> : <span className="kgy-hiba">még nem értelmezhető</span>) : <span className="kgy-ures">előnézet</span>}
      </div>

      <div className="kgy-paletta" aria-label="Jelek">
        {jelek.map((j) => (
          <button key={j.id} className="kgy-btn jel" title={`${j.nev} (gépelve: ${j.id})`} onClick={() => beszur(j.id)}><Rich text={`$${j.tex}$`} /></button>
        ))}
      </div>
      <div className="kgy-paletta" aria-label="Számok">
        {(SZAMOK.get(k.tema) ?? []).map((n) => (
          <button key={n} className="kgy-btn szam" title={`${n} beszúrása`} onClick={() => beszur(n)}>{n.replace('.', ',')}</button>
        ))}
        <button className="kgy-btn szam" title="tizedesjel" onClick={() => beszur('.')}>,</button>
      </div>
      <div className="kgy-paletta" aria-label="Műveletek">
        {MUVELETEK.map(([f, s]) => (
          <button key={f} className="kgy-btn muv" title={s.trim()} onClick={() => beszur(s)}>{/\\|\^|_/.test(f) ? <Rich text={`$${f}$`} /> : f}</button>
        ))}
        <button className="kgy-btn muv" title="utolsó karakter törlése" onClick={() => { setBe(be.slice(0, -1)); setErt(null); inp.current?.focus() }}>⌫</button>
        <button className="kgy-btn muv" title="mező törlése" onClick={() => { setBe(''); setErt(null); inp.current?.focus() }}>Törlés</button>
      </div>

      {ert && !ert.ok && <div className="feedback bad">✗ {ert.uzenet}</div>}
      {ert?.ok && <div className="feedback good">✓ Jó!</div>}

      <div className="kviz-start">
        {!mutatva && <button className="primary" onClick={ellenoriz}>{gepi ? 'Ellenőrzés ↵' : 'Megoldás ↵'}</button>}
        {!mutatva && gepi && <button onClick={() => { setMutatva(true); if (elso === null) { setElso(false); eredmeny(false) } }}>Megoldás</button>}
        {mutatva && <button className="primary" onClick={tovabb} autoFocus>Következő →</button>}
      </div>

      {mutatva && (
        <div className="kgy-megoldas">
          <div className="kviz-ok">✓ <Rich text={`$$${k.tex}$$`} /></div>
          {k.keplet.tipp && <Rich className="kviz-why" text={k.keplet.tipp} />}
          {!gepi && elso === null && (
            <div className="kgy-onert">
              <span>Ezt gépileg nem tudom ellenőrizni. Tudtad?</span>
              <button className="primary" onClick={() => onkent(true)}>Tudtam</button>
              <button onClick={() => onkent(false)}>Nem tudtam</button>
            </div>
          )}
          <div className="kviz-jel">
            <div className="kviz-jel-cim">Jelölések</div>
            {k.keplet.jel.map(([t, v]) => <div key={t}><Rich text={`$${t}$`} /> – <Rich text={v} /></div>)}
          </div>
        </div>
      )}
    </div>
  )
}
