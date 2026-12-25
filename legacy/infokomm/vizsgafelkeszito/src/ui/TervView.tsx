// 🎄 5 napos terv: percre bontott, végigvezetett napi 1 óra a 4 szinte biztos feladattípusra.
import { useEffect, useState } from 'react'
import { TASKS } from '../data'
import { NAPOK, RECEPTEK, STABIL_HATAR, type Lepes, type Tipus } from '../data/karacsonyiTerv'
import { loadExam, newExam, saveExam } from './exam'
import { CelzottKviz } from './KvizView'
import { taskScore, type Progress } from './progress'
import { Rich } from './Rich'
import { SolutionView } from './SolutionView'
import { TaskView } from './TaskView'

type Felid = 'ok' | 'reszben' | 'nem'
interface TervAllapot { kesz: Record<string, true>; felidezes: Record<string, Felid> }
const KULCS = 'vizsgafelkeszito-terv-v1'
const betolt = (): TervAllapot => {
  try { return { kesz: {}, felidezes: {}, ...JSON.parse(localStorage.getItem(KULCS) ?? '{}') } } catch { return { kesz: {}, felidezes: {} } }
}

const taskOf = (id: string) => TASKS.find((t) => t.id === id)!
const FELID_NEV: Record<Felid, string> = { ok: '✅ Ment', reszben: '🟡 Részben', nem: '❌ Nem ment' }

function pct(s: number | null) { return s === null ? '–' : `${Math.round(100 * s)}%` }
function szin(s: number | null) { return s === null ? 'none' : s >= STABIL_HATAR ? 'hi' : s >= 0.5 ? 'mid' : 'lo' }

/** eltelt idő (stopper) – nem sürget, csak tájékoztat; a perc csak irányszám */
function Ora({ perc }: { perc: number }) {
  const [eltelt, setEltelt] = useState(0)
  const [megy, setMegy] = useState(false)
  useEffect(() => {
    if (!megy) return
    const t = setInterval(() => setEltelt((e) => e + 1), 1000)
    return () => clearInterval(t)
  }, [megy])
  const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
  return (
    <div className="terv-ora">
      <span className="ido">{mmss(eltelt)}</span>
      <button onClick={() => setMegy(!megy)}>{megy ? '⏸ Szünet' : eltelt ? '▶ Folytatás' : '▶ Stopper indítása'}</button>
      {eltelt > 0 && <button className="ghost" onClick={() => { setEltelt(0); setMegy(false) }}>↺</button>}
      <span className="terv-ora-irany">tervezett: kb. {perc} perc · ha tovább tart, az csak jobb</span>
    </div>
  )
}

function ReceptKartya({ tipus }: { tipus: Tipus }) {
  const r = RECEPTEK[tipus]
  return (
    <div className="terv-recept">
      <h3>{r.ikon} {r.nev}: a recept</h3>
      <ol>{r.lepesek.map((l, i) => <li key={i}><Rich className="rich inline" text={l} /></li>)}</ol>
      <div className="terv-csapda">⚠️ <b>Csapda:</b> <Rich className="rich inline" text={r.csapda} /></div>
    </div>
  )
}

function Felidezes({ tipus, nap, allapot, setAllapot }: { tipus: Tipus; nap: number; allapot: TervAllapot; setAllapot: (a: TervAllapot) => void }) {
  const r = RECEPTEK[tipus]
  const [mutat, setMutat] = useState(false)
  const kulcs = `${nap}-${tipus}`
  const ert = allapot.felidezes[kulcs]
  return (
    <section className="terv-felid">
      <h3>{r.ikon} {r.nev}</h3>
      <p className="kviz-hint">Írd le papírra fejből, csak utána nyisd ki a receptet:</p>
      <ol>{r.kerdesek.map((k, i) => <li key={i}><Rich className="rich inline" text={k} /></li>)}</ol>
      {mutat ? <ReceptKartya tipus={tipus} /> : <button onClick={() => setMutat(true)}>Mutasd a receptet</button>}
      {mutat && (
        <div className="terv-ertekel">
          <span>Hogy ment fejből?</span>
          {(Object.keys(FELID_NEV) as Felid[]).map((f) => (
            <button key={f} className={ert === f ? 'sel' : ''} onClick={() => setAllapot({ ...allapot, felidezes: { ...allapot.felidezes, [kulcs]: f } })}>{FELID_NEV[f]}</button>
          ))}
        </div>
      )}
    </section>
  )
}

/** egy lépés tartalma a fókuszált nézetben */
function LepesTartalom({ l, nap, progress, setProgress, allapot, setAllapot, kesz }: {
  l: Lepes; nap: number; progress: Progress; setProgress: (p: Progress) => void; allapot: TervAllapot; setAllapot: (a: TervAllapot) => void; kesz: () => void
}) {
  const [megoldas, setMegoldas] = useState(false)
  const [al, setAl] = useState<{ taskId: string; mod: 'teljes' | 'lepes' } | null>(null)
  const a = l.akcio
  if (al) return (
    <>
      <button className="link" onClick={() => setAl(null)}>← Vissza az értékeléshez</button>
      <TaskView key={`${al.taskId}-${al.mod}`} task={taskOf(al.taskId)} progress={progress} setProgress={setProgress} mod={al.mod} nextLabel="← Vissza az értékeléshez" onNext={() => { setAl(null); scrollTo(0, 0) }} />
    </>
  )
  switch (a.kind) {
    case 'papir': {
      const t = taskOf(a.taskId)
      return (
        <>
          <section className="statement"><h3>{t.title}</h3><Rich text={t.statement} /><div className="source">Forrás: {t.source}</div></section>
          {megoldas ? <SolutionView task={t} /> : <button onClick={() => setMegoldas(true)}>Kész a papíron → mutasd a teljes megoldást</button>}
        </>
      )
    }
    case 'recept': return <ReceptKartya tipus={a.tipus} />
    case 'felidezes': return <>{a.tipusok.map((t) => <Felidezes key={t} tipus={t} nap={nap} allapot={allapot} setAllapot={setAllapot} />)}</>
    case 'teljes':
    case 'lepes':
      return <TaskView key={`${a.taskId}-${a.kind}`} task={taskOf(a.taskId)} progress={progress} setProgress={setProgress} mod={a.kind} nextLabel="✓ Kész, következő lépés →" onNext={kesz} />
    case 'kviz': return <CelzottKviz key={l.id} feladatok={a.feladatok} n={a.n} onDone={kesz} />
    case 'minivizsga': {
      const fut = loadExam()
      const folyamatban = !!fut && !fut.finishedAt
      return (
        <section className="terv-mini">
          <ol>{a.taskIds.map((id) => <li key={id}>{taskOf(id).title}</li>)}</ol>
          <p className="kviz-hint">A Vizsgaszimulációban fut: tipp és visszajelzés nélkül, a végén pontozás és hibamagyarázat. Az eredmény a feladatok pöttyeibe is beíródik, így itt, a stabilitás-táblában látszik.</p>
          <button className="primary" onClick={() => {
            if (folyamatban && !confirm('Már fut egy vizsgaszimuláció. Lecseréled a mini-vizsgára?')) return
            saveExam(newExam(a.taskIds.map(taskOf), a.perc, Date.now(), '🎄 Mini-vizsga'))
            location.hash = 'vizsga'
          }}>⏱ Mini-vizsga indítása · {a.perc} perc</button>
        </section>
      )
    }
    case 'ertekeles':
      return (
        <table className="terv-stabil">
          <thead><tr><th>Feladat</th><th>Eredmény</th><th /></tr></thead>
          <tbody>
            {a.taskIds.map((id) => {
              const t = taskOf(id)
              const s = taskScore(progress, id, t.steps.map((x) => x.id))
              return (
                <tr key={id}>
                  <td>{t.title}</td>
                  <td><span className={`dot ${szin(s)}`} /> {pct(s)}</td>
                  <td>{s !== null && s >= STABIL_HATAR ? '✅ stabil' : (
                    <>
                      <button onClick={() => setAl({ taskId: id, mod: 'teljes' })}>📖 Teljes megoldás</button>{' '}
                      <button onClick={() => setAl({ taskId: id, mod: 'lepes' })}>✏️ Újra lépésenként</button>
                    </>
                  )}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      )
  }
}

/** a 4 típus stabilitása: változatonként a pontarány, és a legutóbbi felidézés */
function Stabilitas({ progress, allapot }: { progress: Progress; allapot: TervAllapot }) {
  return (
    <table className="terv-stabil">
      <thead><tr><th>Típus</th><th>Változatok (≥ {Math.round(STABIL_HATAR * 100)}% = stabil)</th><th>Felidézés</th></tr></thead>
      <tbody>
        {(Object.keys(RECEPTEK) as Tipus[]).map((tp) => {
          const r = RECEPTEK[tp]
          const sc = r.feladatok.map((id) => taskScore(progress, id, taskOf(id).steps.map((x) => x.id)))
          const jo = sc.filter((s) => s !== null && s >= STABIL_HATAR).length
          const felid = Object.entries(allapot.felidezes).filter(([k]) => k.endsWith(`-${tp}`)).sort(([a], [b]) => parseInt(b) - parseInt(a))[0]?.[1]
          return (
            <tr key={tp} className={jo >= 2 ? 'stabil' : ''}>
              <td>{r.ikon} {r.nev}{jo >= 2 ? ' ✅' : ''}</td>
              <td>{r.feladatok.map((id, i) => <span key={id} className="terv-valt" title={taskOf(id).title}><span className={`dot ${szin(sc[i])}`} />{pct(sc[i])}</span>)}</td>
              <td>{felid ? FELID_NEV[felid] : '–'}</td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}

export function TervView({ progress, setProgress }: { progress: Progress; setProgress: (p: Progress) => void }) {
  const [allapot, setAllapotState] = useState<TervAllapot>(betolt)
  const setAllapot = (a: TervAllapot) => { setAllapotState(a); localStorage.setItem(KULCS, JSON.stringify(a)) }
  const napKesz = (n: number) => NAPOK[n - 1].lepesek.every((l) => allapot.kesz[l.id])
  const maiNap = NAPOK.find((n) => !napKesz(n.nap))?.nap ?? 5
  const [nap, setNap] = useState(maiNap)
  const [aktiv, setAktiv] = useState<string | null>(null)
  const N = NAPOK[nap - 1]
  const li = N.lepesek.findIndex((l) => l.id === aktiv)
  const l = li >= 0 ? N.lepesek[li] : null

  const pipa = (id: string, v: boolean) => {
    const kesz = { ...allapot.kesz }
    if (v) kesz[id] = true
    else delete kesz[id]
    setAllapot({ ...allapot, kesz })
  }
  const kovetkezo = () => {
    if (!l) return
    const kesz = { ...allapot.kesz, [l.id]: true as const }
    setAllapot({ ...allapot, kesz })
    const kov = N.lepesek[li + 1]
    setAktiv(kov ? kov.id : null)
    scrollTo(0, 0)
  }

  if (l) return (
    <div className="terv">
      <div className="kviz-bar">
        <span>{nap}. nap · {li + 1}/{N.lepesek.length} lépés · {l.perc} perc</span>
        <button className="link" onClick={() => { setAktiv(null); scrollTo(0, 0) }}>← Vissza a naphoz</button>
      </div>
      <h2>{l.cim}</h2>
      <Ora key={`ora-${l.id}`} perc={l.perc} />
      <Rich className="terv-leiras" text={l.leiras} />
      <LepesTartalom key={l.id} l={l} nap={nap} progress={progress} setProgress={setProgress} allapot={allapot} setAllapot={setAllapot} kesz={kovetkezo} />
      <div className="terv-lab">
        <button className="primary" onClick={kovetkezo}>✓ Kész{li + 1 < N.lepesek.length ? ', következő lépés →' : ', vége a napnak'}</button>
        <button className="link" onClick={() => { setAktiv(null); scrollTo(0, 0) }}>← Vissza a naphoz</button>
      </div>
    </div>
  )

  const osszPerc = N.lepesek.reduce((s, x) => s + x.perc, 0)
  return (
    <div className="terv">
      <h2>🎄 5 napos terv: 4 biztos feladat</h2>
      <p>A cél a <b>4 szinte biztos feladattípus</b> (mindegyik legalább 5 vizsgasorban volt a 8-ból) legalább <b>80%-os, stabil</b> tudása. Napi kb. 1 óra: minden nap egy új típus, és mindig felidézed a korábbiakat. Az 5. nap mini-vizsga a félretett, addig nem gyakorolt változatokból.</p>
      <Stabilitas progress={progress} allapot={allapot} />
      <p className="kviz-hint">Stabil (✅) egy típus, ha legalább két változata ≥ 80%-on megy tipp nélkül. A pötty a lépésenkénti gyakorlás és a vizsgaszimuláció eredménye.</p>
      <div className="terv-napok" role="tablist">
        {NAPOK.map((n) => (
          <button key={n.nap} className={`${n.nap === nap ? 'sel' : ''} ${napKesz(n.nap) ? 'kesz' : ''}`} onClick={() => setNap(n.nap)}>
            {napKesz(n.nap) ? '✓ ' : ''}{n.nap}. nap{n.nap === maiNap && !napKesz(n.nap) ? ' · ma' : ''}<small>{n.cim}</small>
          </button>
        ))}
      </div>
      <section className="terv-nap">
        <h3>{N.nap}. nap: {N.cim} <span className="kviz-hint">· {osszPerc} perc</span></h3>
        <p>{N.cel}</p>
        <ol className="terv-lepesek">
          {N.lepesek.map((x, i) => {
            const t0 = N.lepesek.slice(0, i).reduce((s, y) => s + y.perc, 0)
            return (
              <li key={x.id} className={allapot.kesz[x.id] ? 'kesz' : ''}>
                <input type="checkbox" checked={!!allapot.kesz[x.id]} onChange={(e) => pipa(x.id, e.target.checked)} aria-label="kész" />
                <span className="perc">{t0}–{t0 + x.perc}'</span>
                <div className="tartalom">
                  <b>{x.cim}</b>
                  <Rich className="kviz-hint" text={x.leiras} />
                </div>
                <button className={!allapot.kesz[x.id] && N.lepesek.findIndex((y) => !allapot.kesz[y.id]) === i ? 'primary' : ''} onClick={() => { setAktiv(x.id); scrollTo(0, 0) }}>{allapot.kesz[x.id] ? 'Újra' : 'Indítás ▶'}</button>
              </li>
            )
          })}
        </ol>
      </section>
    </div>
  )
}
