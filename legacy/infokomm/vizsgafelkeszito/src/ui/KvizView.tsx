import { useCallback, useEffect, useState } from 'react'
import { ROVIDITESEK, roviditesekBenne } from '../data/roviditesek'
import { QUIZ } from '../data/kviz'
import { KEPLETEK } from '../data/kepletek'
import { TOPICS } from '../data'
import type { QuizItem } from '../engine/types'
import { KepletGyakorlo } from './KepletGyakorlo'
import { Rich } from './Rich'
import { masJeloles } from '../data/jelolesek'
import { ESELY_INFO, FELADAT_NEV, eselyTerkep, type Cimke } from '../data/vizsgaEsely'
import { TEMA_SULY, units, chainBefore, loadQuiz, loadJelol, saveJelol, partLetter, pickRound, record, requeueAt, saveQuiz, shuffled, type Jelolesek, type QuizProgress } from './kviz'

const temaNev = (n: number) => TOPICS.find((t) => t.id === `ka${String(n).padStart(2, '0')}`)?.name ?? `${n}. téma`
const TEMAK = [...new Set(QUIZ.map((q) => q.tema))].sort((a, b) => a - b)
const HOSSZ = [10, 20, 30, 40, 50]
/** témák, amelyekből elővizsga-feladat (vizsgalánc) van */
const ELOVIZSGA = [...new Set(QUIZ.filter((q) => q.chain?.title.includes('vizsga')).map((q) => q.tema))]
/** a ZH a PSK előtt van: 1–8. téma előtte, 9–16. utána */
const ZH_ELOTT = [1, 2, 3, 4, 5, 6, 7, 8]
const ZH_UTAN = [9, 10, 11, 12, 13, 14, 15, 16]
/** vizsga-esély címkék (🎯 januárra várható, 🔁 visszatérő), kérdésenként */
const ESELY = eselyTerkep(QUIZ)
const CIMKE_KULCS = 'vizsgafelkeszito-cimke-szuro'
const CIMKE_SOR: { c: Cimke; nev: string; title: string }[] = [
  { c: 'varhato', nev: `${ESELY_INFO.varhato.ikon} ${ESELY_INFO.varhato.cimke}`, title: ESELY_INFO.varhato.leiras },
  { c: 'gyakori', nev: `${ESELY_INFO.gyakori.ikon} ${ESELY_INFO.gyakori.cimke}`, title: ESELY_INFO.gyakori.leiras },
  { c: 'csillag', nev: '★ Gyakrabban', title: 'Saját jelölés: fontos / nem megy' },
  { c: 'anti', nev: '⊖ Ritkábban', title: 'Saját jelölés: már megy' },
  { c: 'jeloletlen', nev: 'Saját jelölés nélkül', title: 'Nincs rajta ★ vagy ⊖' },
]
/** egy kérdés címkéi (mind egyszerre, prioritás nélkül) */
const cimkekOf = (q: QuizItem, jel: Jelolesek): Cimke[] => {
  const e = ESELY.get(q.id)
  const out: Cimke[] = []
  if (e?.varhato) out.push('varhato')
  if (e?.gyakori) out.push('gyakori')
  out.push(jel[q.id] === 1 ? 'csillag' : jel[q.id] === -1 ? 'anti' : 'jeloletlen')
  return out
}
/** szűrés: üres szűrő = minden; különben bármelyik kijelölt címke elég (VAGY) */
const cimkeOk = (q: QuizItem, jel: Jelolesek, sz: Set<Cimke>) => !sz.size || cimkekOf(q, jel).some((c) => sz.has(c))
/** láncnál az egész lánc marad, ha bármely része illeszkedik (a részek együtt jönnek) */
const cimkeSzur = (list: QuizItem[], jel: Jelolesek, sz: Set<Cimke>) => {
  if (!sz.size) return list
  const lancok = new Set(list.filter((q) => q.chain && cimkeOk(q, jel, sz)).map((q) => q.chain!.id))
  return list.filter((q) => (q.chain ? lancok.has(q.chain.id) : cimkeOk(q, jel, sz)))
}
/** a kártya SZÍNE: a saját jelölés erősebb, utána várható, aztán visszatérő */
const kartyaSzin = (q: QuizItem, jel: Jelolesek) => {
  if (jel[q.id] === 1) return 'jel-csillag'
  if (jel[q.id] === -1) return 'jel-anti'
  const e = ESELY.get(q.id)
  return e?.varhato ? 'esely-varhato' : e?.gyakori ? 'esely-gyakori' : undefined
}

/** címke-jelvények a kártya tetején: mindig az összes, ami illik rá */
function Cimkek({ q, jel }: { q: QuizItem; jel: Jelolesek }) {
  const cs = cimkekOf(q, jel).filter((c) => c !== 'jeloletlen')
  const e = ESELY.get(q.id)
  if (!cs.length) return null
  return (
    <span className="cimkek">
      {cs.map((c) => {
        const d = CIMKE_SOR.find((x) => x.c === c)!
        return <span key={c} className={`cimke cimke-${c}`} title={d.title}>{d.nev}</span>
      })}
      {e?.indok && (e.varhato || e.gyakori) && (
        <span className="cimke-indok">
          {e.indok}
          {!!e.feladatok.length && <> · <b>Feladat:</b> {e.feladatok.map((f) => FELADAT_NEV[f] ?? f).join(', ')}</>}
        </span>
      )}
    </span>
  )
}

/** közös címkeszűrő (Gyorskvíz, Tanulás, láncok) */
function CimkeSzuro({ items, jel, sz, setSz }: { items: QuizItem[]; jel: Jelolesek; sz: Set<Cimke>; setSz: (s: Set<Cimke>) => void }) {
  const kapcs = (c: Cimke) => { const x = new Set(sz); if (x.has(c)) x.delete(c); else x.add(c); setSz(x) }
  return (
    <div className="kviz-preset cimke-szuro">
      <span>Címke:</span>
      <button className={`chip ${!sz.size ? 'on' : ''}`} onClick={() => setSz(new Set())}>Mind</button>
      {CIMKE_SOR.map(({ c, nev, title }) => (
        <button key={c} className={`chip cimke-chip cimke-${c} ${sz.has(c) ? 'on' : ''}`} aria-pressed={sz.has(c)} title={title} onClick={() => kapcs(c)}>
          {nev} ({items.filter((q) => cimkekOf(q, jel).includes(c)).length})
        </button>
      ))}
    </div>
  )
}

/** ha az opció egyetlen képlet, nagyobb, display stílusú KaTeX-szel jelenik meg (törtek, indexek szépen) */
const isFormula = (t: string) => /^\$[^$]+\$$/.test(t.trim())
const asDisplay = (t: string) => (isFormula(t) ? `$\\displaystyle ${t.trim().slice(1, -1)}$` : t)

/** a feladat szövege: a saját, vagy láncnál az első részé */
const feladatOf = (q: QuizItem) => q.feladat ?? (q.chain ? QUIZ.find((x) => x.chain?.id === q.chain!.id && x.feladat)?.feladat : undefined)

/** „a – b – c” sor, az aktuális rész kiemelve */
const chainParts = (q: QuizItem) => {
  const n = QUIZ.filter((x) => x.chain?.id === q.chain!.id).length
  return Array.from({ length: n }, (_, i) => (i + 1 === q.chain!.part ? `[${partLetter(i + 1)}]` : partLetter(i + 1))).join(' – ')
}

/** a jelölések listája (a helyes válasz alatt) */
function JelLista({ q, cim }: { q: QuizItem; cim?: boolean }) {
  const rov = roviditesekBenne(q.feladat ?? (q.chain ? feladatOf(q) : undefined), q.q, q.correct, ...q.wrong.map((w) => w.text), q.why)
  if (!q.jel?.length && !rov.length) return null
  return (
    <>
      {!!q.jel?.length && (
        <div className="kviz-jel">
          {cim && <div className="kviz-jel-cim">Jelölések</div>}
          {q.jel.map(([k, v]) => (
            <div key={k}><Rich text={k.startsWith('$') ? k : `$${k}$`} /> – <Rich text={v} />{masJeloles(k) && <div className="jel-mashol">* <Rich text={masJeloles(k)!} /></div>}</div>
          ))}
        </div>
      )}
      {!!rov.length && (
        <div className="kviz-jel kviz-rov">
          {cim && <div className="kviz-jel-cim">Rövidítések</div>}
          {rov.map((k) => <div key={k}><b>{k}</b> – {ROVIDITESEK[k]}</div>)}
        </div>
      )}
    </>
  )
}

/** tanuló kártya: kérdés, helyes válasz, magyarázat, jelölések */
function ValaszKartya({ q, jel }: { q: QuizItem; jel: Jelolesek }) {
  return (
    <>
      <div className="kviz-tema">
        {temaNev(q.tema)}
        {q.chain && <span className="kviz-lanc"> · Lánc: {q.chain.title} · {chainParts(q)}</span>}
      </div>
      <Cimkek q={q} jel={jel} />
      <Rich className="kviz-q" text={(q.chain ? `**${partLetter(q.chain.part)})** ` : '') + (q.chain ? q.q.replace(/^\s*[a-h]\)\s+/, '') : q.q)} />
      <div className="kviz-ok">✓ <Rich className={isFormula(q.correct) ? 'kviz-formula' : undefined} text={asDisplay(q.correct)} /></div>
      <Rich className="kviz-why" text={q.why} />
      <JelLista q={q} cim />
      {q.pelda && <div className="kviz-jel kviz-pelda"><div className="kviz-jel-cim">Példa</div><Rich text={q.pelda} /></div>}
    </>
  )
}

/** egy lánc teljes megoldása egyben: feladat, majd részenként kérdés → eredmény → magyarázat → rossz válaszok (a feladatoldali „Teljes megoldás” színeivel) */
function LancMegoldas({ chainId }: { chainId: string }) {
  const parts = QUIZ.filter((x) => x.chain?.id === chainId).sort((a, b) => a.chain!.part - b.chain!.part)
  if (!parts.length) return null
  const feladat = feladatOf(parts[0])
  return (
    <div className="solution lanc-megoldas">
      {feladat && (
        <div className="kviz-feladat">
          <div className="kviz-jel-cim">Feladat</div>
          <Rich text={feladat} />
        </div>
      )}
      {parts.map((p) => (
        <section key={p.id} className="sol-step">
          <div className="sol-q">
            <span className="sol-no">{partLetter(p.chain!.part)}</span>
            <Rich text={p.q.replace(/^\s*[a-h]\)\s+/, '')} />
          </div>
          <div className="sol-block sol-res">
            <div className="sol-label">✅ Eredmény</div>
            <div className="sol-answer"><Rich className={isFormula(p.correct) ? 'kviz-formula' : undefined} text={asDisplay(p.correct)} /></div>
          </div>
          <div className="sol-block sol-why">
            <div className="sol-label">📘 Magyarázat</div>
            <Rich text={p.why} />
            {p.pelda && <div className="kviz-jel kviz-pelda"><div className="kviz-jel-cim">Példa</div><Rich text={p.pelda} /></div>}
          </div>
          <div className="sol-block sol-trap">
            <div className="sol-label">⚠️ Ezek máshová tartoznak</div>
            <ul>
              {p.wrong.map((w, i) => (
                <li key={i}><span className="sol-wrong"><Rich className="rich inline" text={w.text} /></span> — <Rich className="rich inline" text={w.is} /></li>
              ))}
            </ul>
          </div>
          {(!!p.jel?.length) && <div className="sol-block"><JelLista q={p} cim /></div>}
        </section>
      ))}
    </div>
  )
}

/** az összes kijelölt témájú lánc teljes megoldással, kereshetően */
function LancMegoldasNezet({ items: osszes, jel, sz: cimkeSz, setSz, onExit }: { items: QuizItem[]; jel: Jelolesek; sz: Set<Cimke>; setSz: (s: Set<Cimke>) => void; onExit: () => void }) {
  const [szuro, setSzuro] = useState('')
  const items = cimkeSzur(osszes, jel, cimkeSz)
  const lancok = [...new Map(items.filter((q) => q.chain).sort((a, b) => a.tema - b.tema || a.chain!.id.localeCompare(b.chain!.id)).map((q) => [q.chain!.id, q])).values()]
  const sz = szuro.trim().toLowerCase()
  const lista = lancok.filter((q) => !sz || QUIZ.filter((x) => x.chain?.id === q.chain!.id).some((x) => [x.chain!.title, x.q, x.correct, x.why, x.feladat ?? ''].some((t) => t.toLowerCase().includes(sz))))
  return (
    <div className="kviz">
      <div className="kviz-bar">
        <span>Láncok teljes megoldással · {lista.length} lánc</span>
        <button className="link" onClick={onExit}>Vissza</button>
      </div>
      <p className="kviz-hint">Minden lánc egy vizsgafeladat végigvezetve: részenként a kérdés, a helyes eredmény (zöld), a magyarázat (kék) és a két rossz válasz, hogy hová tartoznak (piros). A címre kattintva nyílik ki.</p>
      <CimkeSzuro items={osszes.filter((q) => q.chain)} jel={jel} sz={cimkeSz} setSz={setSz} />
      <input className="kviz-szuro" type="search" placeholder="Keresés a láncokban…" value={szuro} onChange={(e) => setSzuro(e.target.value)} />
      {lista.map((q) => (
        <details key={q.chain!.id} className={`lanc-reszlet ${kartyaSzin(q, jel) ?? ''}`}>
          <summary><b>{q.chain!.title}</b> <span className="kviz-hint">· {temaNev(q.tema)} · {QUIZ.filter((x) => x.chain?.id === q.chain!.id).length} rész</span> <Cimkek q={q} jel={jel} /></summary>
          <LancMegoldas chainId={q.chain!.id} />
        </details>
      ))}
      <div className="kviz-start"><button onClick={() => { onExit(); scrollTo(0, 0) }}>Vissza</button></div>
    </div>
  )
}

/** Képletgyűjtemény: a kijelölt témák 5–10 ténylegesen használt képlete, rövid magyarázattal és jelölésekkel */
function KepletLista({ temak }: { temak: Set<number> }) {
  const lista = KEPLETEK.filter((t) => temak.has(t.tema))
  if (!lista.length) return <p className="kviz-hint">A kijelölt témákhoz még nincs képletgyűjtemény.</p>
  return (
    <div className="keplet-gyujt">
      {lista.map((t) => (
        <section key={t.tema} className="keplet-tema">
          <h3>{temaNev(t.tema)}</h3>
          <ol>
            {t.kepletek.map((k, i) => (
              <li key={i}>
                <div className="keplet-cim">{k.cim}</div>
                <Rich className="kviz-formula" text={`$\\displaystyle ${k.tex}$`} />
                <Rich className="keplet-mire" text={k.mire} />
                {k.abra && <img className="keplet-abra" src={k.abra.src} alt={k.abra.alt} />}
                {k.pelda && <div className="kviz-jel kviz-pelda"><div className="kviz-jel-cim">Az ábráról behelyettesítve</div><Rich text={k.pelda} /></div>}
                {k.tipp && <div className="keplet-tipp">💡 <Rich text={k.tipp} /></div>}
                {k.jel.length > 0 && (
                  <div className="kviz-jel">
                    {k.jel.map(([a, b]) => (
                      <div key={a}><Rich text={a.startsWith('$') ? a : `$${a}$`} /> – <Rich text={b} />{masJeloles(a) && <div className="jel-mashol">* <Rich text={masJeloles(a)!} /></div>}</div>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  )
}

function KepletNezet({ temak, onExit }: { temak: Set<number>; onExit: () => void }) {
  return (
    <div className="kviz">
      <div className="kviz-bar">
        <span>Képletgyűjtemény · {KEPLETEK.filter((t) => temak.has(t.tema)).length} téma</span>
        <button className="link" onClick={onExit}>Vissza</button>
      </div>
      <p className="kviz-hint">Témánként az az 5–10 képlet, amivel a vizsgafeladatban ténylegesen számolsz, a feladatmenet sorrendjében. Levezetés nincs benne.</p>
      <KepletLista temak={temak} />
      <div className="kviz-start"><button onClick={() => { onExit(); scrollTo(0, 0) }}>Vissza</button></div>
    </div>
  )
}

/** tanulási sorrend: témánként, előbb az önálló kérdések, aztán a láncok részenként */
const LANC_KULCS = 'vizsgafelkeszito-csak-lanc'

const tanulasSorrend = (list: QuizItem[]) =>
  [...list].sort((a, b) => a.tema - b.tema || (a.chain?.id ?? '').localeCompare(b.chain?.id ?? '') || (a.chain?.part ?? 0) - (b.chain?.part ?? 0))

/** Tanulás nézet: kérdés + csak a helyes válasz + magyarázat, végiggörgethető listában */
function TanulasNezet({ items, temak, jel, setJel, csakLanc, setCsakLanc, sz: cimkeSz, setSz, onExit }: { items: QuizItem[]; temak: Set<number>; jel: Jelolesek; setJel: (j: Jelolesek) => void; csakLanc: boolean; setCsakLanc: (v: boolean) => void; sz: Set<Cimke>; setSz: (s: Set<Cimke>) => void; onExit: () => void }) {
  const [szuro, setSzuro] = useState('')
  const sz = szuro.trim().toLowerCase()
  const lista = items
    .filter((q) => cimkeOk(q, jel, cimkeSz))
    .filter((q) => !sz || [q.q, q.correct, q.why, q.feladat ?? ''].some((t) => t.toLowerCase().includes(sz)))
  /** ugyanarra a gombra újra nyomva a jelölés törlődik */
  const allit = (id: string, v: 1 | -1) => {
    const j = { ...jel }
    if (j[id] === v) delete j[id]
    else j[id] = v
    setJel(j)
  }
  let elozoLanc = ''
  return (
    <div className="kviz">
      <div className="kviz-bar">
        <span>Tanulás · {lista.length} kérdés</span>
        <button className="link" onClick={onExit}>Vissza</button>
      </div>
      <details className="keplet-osszefoglalo">
        <summary>Képletgyűjtemény ezekből a témákból (összefoglaló)</summary>
        <KepletLista temak={temak} />
      </details>
      <input className="kviz-szuro" type="search" placeholder="Keresés a kérdésekben és válaszokban…" value={szuro} onChange={(e) => setSzuro(e.target.value)} />
      <CimkeSzuro items={items} jel={jel} sz={cimkeSz} setSz={setSz} />
      <div className="kviz-preset"><span>Szűrés:</span><LancSzuro csakLanc={csakLanc} setCsakLanc={setCsakLanc} /></div>
      <p className="kviz-hint">★ = fontos vagy nem megy: a Gyorskvízben kb. 5× gyakrabban jön. ⊖ = már megy vagy kevésbé fontos: kb. ötödannyiszor jön, de nem tűnik el. Újra rányomva a jelölés törlődik. <span className="cimke cimke-varhato">{ESELY_INFO.varhato.ikon} {ESELY_INFO.varhato.cimke}</span> = {ESELY_INFO.varhato.leiras} <span className="cimke cimke-gyakori">{ESELY_INFO.gyakori.ikon} {ESELY_INFO.gyakori.cimke}</span> = {ESELY_INFO.gyakori.leiras} A címkék mind látszanak; a kártya színe a saját ★/⊖ jelölésed, ha van.</p>
      <ul className="kviz-missed">
        {lista.map((q) => {
          const feladat = q.chain ? (q.chain.id !== elozoLanc ? feladatOf(q) : undefined) : q.feladat
          elozoLanc = q.chain?.id ?? ''
          return (
            <li key={q.id} className={kartyaSzin(q, jel)}>
              <div className="kviz-jelolo">
                <button className={`csillag ${jel[q.id] === 1 ? 'on' : ''}`} aria-pressed={jel[q.id] === 1} title="Gyakrabban kérdezze (fontos / nem megy)" onClick={() => allit(q.id, 1)}>{jel[q.id] === 1 ? '★' : '☆'} Gyakrabban</button>
                <button className={`anti ${jel[q.id] === -1 ? 'on' : ''}`} aria-pressed={jel[q.id] === -1} title="Ritkábban kérdezze (már megy)" onClick={() => allit(q.id, -1)}>⊖ Ritkábban</button>
              </div>
              {feladat && (
                <div className="kviz-feladat">
                  <div className="kviz-jel-cim">Feladat</div>
                  <Rich text={feladat} />
                </div>
              )}
              <ValaszKartya q={q} jel={jel} />
            </li>
          )
        })}
      </ul>
      <div className="kviz-start"><button onClick={() => { onExit(); scrollTo(0, 0) }}>Vissza</button></div>
    </div>
  )
}

/** külön kapcsoló: csak a láncfeladatok (a ★/⊖ szűréssel és a témaválasztással együtt is) */
function LancSzuro({ csakLanc, setCsakLanc }: { csakLanc: boolean; setCsakLanc: (v: boolean) => void }) {
  return (
    <button className={`chip lanc-szuro ${csakLanc ? 'on' : ''}`} aria-pressed={csakLanc} title="Csak a több részből álló láncfeladatok maradnak" onClick={() => setCsakLanc(!csakLanc)}>
      ⛓ Csak láncok{csakLanc ? ' ✓' : ''}
    </button>
  )
}

interface Round { items: QuizItem[]; orders: number[][]; i: number; picked: (number | null)[] }

/** beágyazható, célzott kvízkör: csak a megadott vizsgafeladatokhoz kihagyhatatlan kártyák (a tervoldalnak) */
export function CelzottKviz({ feladatok, n, onDone }: { feladatok: string[]; n: number; onDone: () => void }) {
  const [prog, setProgState] = useState<QuizProgress>(loadQuiz)
  const setProg = (p: QuizProgress) => { setProgState(p); saveQuiz(p) }
  const [jel] = useState<Jelolesek>(loadJelol)
  const lista = QUIZ.filter((q) => ESELY.get(q.id)?.feladatok.some((f) => feladatok.includes(f)))
  const ujKor = (list: QuizItem[]): Round => {
    const items = units(list).flat()
    return { items, orders: items.map(() => shuffled()), i: 0, picked: items.map(() => null) }
  }
  const [round, setRound] = useState<Round>(() => ujKor(pickRound(lista, n, prog, Math.random, jel)))
  if (!lista.length) return <p className="kviz-hint">Ehhez a feladathoz nincs kártya.</p>
  return (
    <div className="celzott-kviz">
      <p className="kviz-hint">{lista.length} kihagyhatatlan kártyából {round.items.length} kérdés. A rontottak a kör végéig visszajönnek.</p>
      <KvizRound round={round} setRound={setRound} jel={jel} prog={prog} setProg={setProg} onExit={onDone} onRestart={(l) => setRound(ujKor(l))} />
    </div>
  )
}

export function KvizView() {
  const [prog, setProg] = useState<QuizProgress>(loadQuiz)
  const [round, setRound] = useState<Round | null>(null)
  // kiválasztott témák és a kör mérete; a kérdések a kiválasztott témákból véletlenszerűen (súlyozva) jönnek
  const [sel, setSel] = useState<Set<number>>(() => new Set(TEMAK))
  const [n, setN] = useState(20)
  const [tanulas, setTanulas] = useState(false)
  const [kepletek, setKepletek] = useState(false)
  const [gyakorlo, setGyakorlo] = useState(false)
  const [lancMegoldas, setLancMegoldas] = useState(false)
  const [jel, setJelState] = useState<Jelolesek>(loadJelol)
  const setJel = (j: Jelolesek) => { setJelState(j); saveJelol(j) }
  const [csakLanc, setCsakLancState] = useState(() => localStorage.getItem(LANC_KULCS) === '1')
  const setCsakLanc = (v: boolean) => { setCsakLancState(v); if (v) localStorage.setItem(LANC_KULCS, '1'); else localStorage.removeItem(LANC_KULCS) }
  const [cimkeSz, setCimkeSzState] = useState<Set<Cimke>>(() => { try { return new Set(JSON.parse(localStorage.getItem(CIMKE_KULCS) ?? '[]')) } catch { return new Set() } })
  const setCimkeSz = (s: Set<Cimke>) => { setCimkeSzState(s); localStorage.setItem(CIMKE_KULCS, JSON.stringify([...s])) }
  const lancOk = (q: QuizItem) => !csakLanc || !!q.chain
  const temaPool = QUIZ.filter((q) => sel.has(q.tema) && lancOk(q))
  const pool = cimkeSzur(temaPool, jel, cimkeSz)
  const toggle = (t: number) => setSel((s) => { const x = new Set(s); if (x.has(t)) x.delete(t); else x.add(t); return x })
  const preset = (ts: number[]) => setSel(new Set(ts.filter((t) => TEMAK.includes(t))))

  function start(list: QuizItem[]) {
    // a lánc részei mindig együtt, sorrendben maradjanak (pl. „csak a rontottak” körben is)
    const items = units(list).flat()
    if (!items.length) return
    setRound({ items, orders: items.map(() => shuffled()), i: 0, picked: items.map(() => null) })
    scrollTo(0, 0)
  }

  if (kepletek) return <KepletNezet temak={sel} onExit={() => setKepletek(false)} />
  if (gyakorlo) return <KepletGyakorlo temak={sel} onExit={() => setGyakorlo(false)} />
  if (lancMegoldas) return <LancMegoldasNezet items={QUIZ.filter((q) => sel.has(q.tema))} jel={jel} sz={cimkeSz} setSz={setCimkeSz} onExit={() => setLancMegoldas(false)} />
  if (tanulas) return <TanulasNezet items={tanulasSorrend(temaPool)} temak={sel} jel={jel} setJel={setJel} csakLanc={csakLanc} setCsakLanc={setCsakLanc} sz={cimkeSz} setSz={setCimkeSz} onExit={() => setTanulas(false)} />
  if (!round) {
    const seen = QUIZ.filter((q) => prog[q.id]).length
    const known = QUIZ.filter((q) => (prog[q.id]?.streak ?? 0) >= 3).length
    const rontottak = QUIZ.filter((q) => lancOk(q) && cimkeOk(q, jel, cimkeSz) && prog[q.id] && prog[q.id].streak === 0 && prog[q.id].w > 0)
    const wrongNow = rontottak.length
    return (
      <div className="kviz">
        <h2>Gyorskvíz</h2>
        <p>Egyszerű kérdések, három nagyon különböző válasz, azonnali visszajelzés. A legutóbb rontott és a még nem látott kérdések gyakrabban jönnek, a háromszor egymás után eltaláltak ritkábban. Billentyűvel is megy: <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd>, tovább: <kbd>Enter</kbd>.</p>
        <div className="kviz-stats">
          <span><b>{QUIZ.length}</b> kérdés</span>
          <span><b>{seen}</b> már láttad</span>
          <span><b>{known}</b> biztos (3× jó egymás után)</span>
          <span><b>{wrongNow}</b> legutóbb rontott</span>
        </div>
        <div className="kviz-preset">
          <span>Gyors kijelölés:</span>
          <button className="chip" onClick={() => preset(ELOVIZSGA)}>Elővizsga-témák</button>
          <button className="chip" onClick={() => preset(ZH_ELOTT)}>ZH előtti (1–8.)</button>
          <button className="chip" onClick={() => preset(ZH_UTAN)}>ZH utáni (9–16.)</button>
          <button className="chip" onClick={() => preset(TEMAK)}>Mindegyik</button>
          <button className="chip" onClick={() => preset([])}>Egyik sem</button>
        </div>
        <div className="kviz-tiles">
          {TEMAK.map((t) => {
            const qs = QUIZ.filter((q) => q.tema === t && lancOk(q))
            const biztos = qs.filter((q) => (prog[q.id]?.streak ?? 0) >= 3).length
            const rontott = qs.filter((q) => prog[q.id] && prog[q.id].streak === 0 && prog[q.id].w > 0).length
            return (
              <button key={t} className={`kviz-tile ${sel.has(t) ? 'on' : ''}`} onClick={() => toggle(t)} aria-pressed={sel.has(t)}>
                <span className="nev">{TEMA_SULY[t] === 2 ? '★ ' : ''}{temaNev(t)}</span>
                <span className="info">{qs.length} {csakLanc ? 'láncrész' : 'kérdés'} · {biztos} biztos{rontott ? ` · ${rontott} rontott` : ''}</span>
              </button>
            )
          })}
        </div>
        <div className="kviz-preset">
          <span>Kérdések száma:</span>
          {HOSSZ.map((k) => <button key={k} className={`chip ${n === k ? 'on' : ''}`} onClick={() => setN(k)}>{k}</button>)}
        </div>
        <div className="kviz-preset">
          <span>Szűrés:</span>
          <LancSzuro csakLanc={csakLanc} setCsakLanc={setCsakLanc} />
          {csakLanc && <span className="kviz-hint">Csak a láncfeladatok ({QUIZ.filter((q) => q.chain).length} rész) jönnek, a lánc részei együtt, sorrendben.</span>}
        </div>
        <CimkeSzuro items={temaPool} jel={jel} sz={cimkeSz} setSz={setCimkeSz} />
        <p className="kviz-hint">A kérdések a kijelölt témákból véletlenszerűen jönnek; a ★ gyakori vizsgatéma, a rontott és új kérdések gyakrabban.</p>
        <div className="kviz-start">
          <button className="primary" disabled={!pool.length} onClick={() => start(pickRound(pool, n, prog, Math.random, jel))}>Indulás ({Math.min(n, pool.length)} kérdés, {sel.size} témából)</button>
          <button disabled={!temaPool.length} onClick={() => { setTanulas(true); scrollTo(0, 0) }}>Tanulás: csak a helyes válaszok ({pool.length})</button>
          <button disabled={!cimkeSzur(QUIZ.filter((q) => q.chain && sel.has(q.tema)), jel, cimkeSz).length} onClick={() => { setLancMegoldas(true); scrollTo(0, 0) }}>📖 Láncok teljes megoldással ({new Set(cimkeSzur(QUIZ.filter((q) => q.chain && sel.has(q.tema)), jel, cimkeSz).map((q) => q.chain!.id)).size})</button>
          <button disabled={!sel.size} onClick={() => { setKepletek(true); scrollTo(0, 0) }}>Képletgyűjtemény</button>
          <button disabled={!sel.size} onClick={() => { setGyakorlo(true); scrollTo(0, 0) }}>Képletgyakorló ✎</button>
          {wrongNow > 0 && (
            <button onClick={() => start(rontottak)}>Csak a rontottak ({wrongNow})</button>
          )}
        </div>
      </div>
    )
  }
  return <KvizRound round={round} setRound={setRound} jel={jel} prog={prog} setProg={(p) => { setProg(p); saveQuiz(p) }} onExit={() => setRound(null)} onRestart={start} />
}

function KvizRound({ round, setRound, jel, prog, setProg, onExit, onRestart }: {
  round: Round; setRound: (r: Round) => void; jel: Jelolesek; prog: QuizProgress; setProg: (p: QuizProgress) => void; onExit: () => void; onRestart: (items: QuizItem[]) => void
}) {
  const done = round.i >= round.items.length
  const q = round.items[round.i]
  const picked = done ? null : round.picked[round.i]
  const order = done ? [] : round.orders[round.i]
  const text = (k: number) => (k === 0 ? q.correct : q.wrong[k - 1].text)

  const pick = useCallback((pos: number) => {
    if (done || picked !== null) return
    const k = order[pos]
    const picks = [...round.picked]
    picks[round.i] = k
    let { items, orders } = round
    // elrontott kérdés: pár kérdéssel később újra előjön, más sorrendben; a kör addig tart, amíg minden kérdés jó nem lesz
    if (k !== 0) {
      const at = requeueAt(items, round.i)
      items = [...items.slice(0, at), q, ...items.slice(at)]
      orders = [...orders.slice(0, at), shuffled(), ...orders.slice(at)]
      picks.splice(at, 0, null)
    }
    setRound({ items, orders, i: round.i, picked: picks })
    setProg(record(prog, q.id, k === 0))
  }, [done, picked, order, round, setRound, setProg, prog, q])
  const next = useCallback(() => { if (picked !== null) { setRound({ ...round, i: round.i + 1 }); scrollTo(0, 0) } }, [picked, round, setRound])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (['1', '2', '3'].includes(e.key)) pick(Number(e.key) - 1)
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); next() }
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [pick, next])

  if (done) {
    // kérdésenként az első válasz számít; az ismétlés csak gyakorlás
    const first = new Map<string, boolean>()
    round.items.forEach((it, i) => { if (!first.has(it.id)) first.set(it.id, round.picked[i] === 0) })
    const missed = [...new Map(round.items.map((it) => [it.id, it])).values()].filter((it) => !first.get(it.id))
    const total = first.size
    const good = total - missed.length
    return (
      <div className="kviz">
        <h2>Mind megvan! Elsőre jó: {good}/{total}</h2>
        <p className="big-pct">{Math.round((100 * good) / total)}%</p>
        {missed.length > 0 && (
          <>
            <h3>Ezek elsőre nem mentek</h3>
            <ul className="kviz-missed">
              {missed.map((m) => (
                <li key={m.id} className={kartyaSzin(m, jel)}>
                  <ValaszKartya q={m} jel={jel} />
                </li>
              ))}
            </ul>
          </>
        )}
        <div className="kviz-start">
          {missed.length > 0 && <button className="primary" onClick={() => onRestart(missed)}>Újra a rontottakkal ({missed.length})</button>}
          <button className={missed.length ? '' : 'primary'} onClick={onExit}>Új kör</button>
        </div>
      </div>
    )
  }

  const ok = picked === 0
  return (
    <div className="kviz">
      <div className="kviz-bar">
        <span>{new Set(round.items.filter((_, i) => round.picked[i] === 0).map((x) => x.id)).size} / {new Set(round.items.map((x) => x.id)).size} kész</span>
        <span className="kviz-dots">{round.items.map((_, i) => <i key={i} className={round.picked[i] === null ? '' : round.picked[i] === 0 ? 'jo' : 'rossz'} />)}</span>
        <button className="link" onClick={onExit}>Kilépés</button>
      </div>
      <div className={`kviz-card ${kartyaSzin(q, jel) ?? ''}`}>
        <div className="kviz-tema">
          {temaNev(q.tema)}
          {q.chain && <span className="kviz-lanc"> · Lánc: {q.chain.title} · {chainParts(q)}</span>}
          {!q.chain?.title.includes('vizsga') && /vizsga|Moodle/i.test(q.source) && <span className="kviz-forras"> · {q.source}</span>}
        </div>
        <Cimkek q={q} jel={jel} />
        {q.chain && q.chain.part > 1 && round.items[round.i - 1]?.chain?.id !== q.chain.id && (
          <div className="kviz-elozmeny">
            {chainBefore(QUIZ, q).map((p) => (
              <div key={p.id}><b>{partLetter(p.chain!.part)})</b> <Rich text={p.q} /> → <Rich text={p.correct} /></div>
            ))}
          </div>
        )}
        {feladatOf(q) && (
          <div className="kviz-feladat">
            <div className="kviz-jel-cim">Feladat</div>
            <Rich text={feladatOf(q)!} />
          </div>
        )}
        <Rich className="kviz-q" text={(q.chain ? `**${partLetter(q.chain.part)})** ` : '') + (q.chain ? q.q.replace(/^\s*[a-h]\)\s+/, '') : q.q)} />
        <div className="kviz-opts">
          {order.map((k, pos) => {
            const cls = picked === null ? '' : k === 0 ? 'jo' : k === picked ? 'rossz' : 'halvany'
            return (
              <button key={pos} className={`kviz-opt ${cls}`} onClick={() => pick(pos)} disabled={picked !== null}>
                <span className="kviz-num">{pos + 1}</span>
                <Rich className={isFormula(text(k)) ? 'kviz-formula' : undefined} text={asDisplay(text(k))} />
              </button>
            )
          })}
        </div>
        {picked !== null && (
          <div className={`kviz-fb ${ok ? 'jo' : 'rossz'}`}>
            {ok ? (
              <><b>✓ Jó!</b> <Rich text={q.why} /></>
            ) : (
              <>
                <div><b>Amit választottál, máshová tartozik:</b> <Rich text={q.wrong[picked - 1].is} /></div>
                <div className="kviz-helyes">
                  <b>A helyes válasz:</b> <Rich className={isFormula(q.correct) ? 'kviz-formula' : undefined} text={asDisplay(q.correct)} />
                  <Rich text={q.why} />
                </div>
              </>
            )}
            <JelLista q={q} cim />
            {q.pelda && <div className="kviz-jel kviz-pelda"><div className="kviz-jel-cim">Példa</div><Rich text={q.pelda} /></div>}
          </div>
        )}
        {picked !== null && !ok && <div className="kviz-again">Ez a kérdés pár kérdés múlva újra előjön; a kör addig tart, amíg mindegyik jó nem lesz.</div>}
        {picked !== null && <button className="primary kviz-next" onClick={next} autoFocus>Tovább ↵</button>}
        {q.chain && (
          <details className="lanc-reszlet" key={q.chain.id}>
            <summary>📖 A lánc teljes megoldása ({chainParts(q).split(' – ').length} rész)</summary>
            <LancMegoldas chainId={q.chain.id} />
          </details>
        )}
      </div>
    </div>
  )
}
