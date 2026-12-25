// Small client widgets: home stats, course mastery, my data page, review entry, exercise lists with status.
import { useEffect, useState } from 'react'
import { getSkills, getStreak, todayCount, dueSkills, reviewSkills, exportAll, importAll, resetAll, lastAttempts, LEVEL_POINTS, db } from '../lib/progress'
import { url } from './data'

const useProgress = <T,>(load: () => Promise<T>, init: T) => {
  const [v, setV] = useState<T>(init)
  useEffect(() => {
    const f = () => load().then(setV)
    f()
    window.addEventListener('progress-changed', f)
    return () => window.removeEventListener('progress-changed', f)
  }, [])
  return v
}

export function HomeStats() {
  const s = useProgress(async () => ({ streak: await getStreak(), today: await todayCount(), due: (await dueSkills(99)).length }), { streak: 0, today: 0, due: 0 })
  return (
    <div className="home-stats">
      <div className="stat"><b>{s.streak}</b><span>napos sorozat</span></div>
      <div className="stat"><b>{s.today}</b><span>feladat ma</span></div>
      <a className="stat link" href={url('/gyakorlas/?review=1')}><b>{s.due}</b><span>esedékes ismétlés</span></a>
    </div>
  )
}

export function CourseMastery({ skills }: { skills: string[] }) {
  const st = useProgress(() => getSkills(skills), {} as Record<string, { level: number }>)
  const pts = skills.reduce((a, s) => a + LEVEL_POINTS[st[s]?.level ?? 0], 0)
  const pct = skills.length ? Math.round(pts / skills.length) : 0
  const r = 26, c = 2 * Math.PI * r
  return (
    <div className="ring" title={`${pct}% elsajátítva`}>
      <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
        <circle cx="32" cy="32" r={r} className="ring-bg" />
        <circle cx="32" cy="32" r={r} className="ring-fg" strokeDasharray={`${(c * pct) / 100} ${c}`} transform="rotate(-90 32 32)" />
      </svg>
      <span>{pct}%</span>
    </div>
  )
}

export function ExerciseStatus({ ids }: { ids: string[] }) {
  // marks exercise links on unit pages: ✓ solved first try, • tried
  const last = useProgress(() => lastAttempts(ids), {} as Record<string, { correct: boolean }>)
  useEffect(() => {
    for (const id of ids) {
      const el = document.querySelector(`[data-ex="${id}"]`)
      if (el) el.setAttribute('data-st', last[id] ? (last[id].correct ? 'ok' : 'tried') : '')
    }
  }, [last])
  return null
}

export function ReviewEntry() {
  const due = useProgress(() => reviewSkills(99), [] as { id: string; starred: boolean }[])
  const nStar = due.filter((d) => d.starred).length
  return (
    <div className="card review-entry">
      <h2>Napi ismétlés</h2>
      <p>{due.length ? `${due.length} témakör vár rád. Mindegyikből egy feladat, vegyesen.` : 'Most nincs esedékes témakör. Ami gyakorolsz, az néhány nap múlva itt visszajön, hogy ne felejtsd el.'}{nStar ? ` Elöl a csillagos témák (${nStar}).` : ''}</p>
      {due.length > 0 && <a className="btn primary big" href={url('/gyakorlas/?review=1')}>Indítás ({Math.min(10, due.length)} feladat)</a>}
    </div>
  )
}

export function MyData() {
  const [msg, setMsg] = useState('')
  const [confirm, setConfirm] = useState('')
  const counts = useProgress(async () => ({ a: await db().attempts.count(), s: await db().skills.count() }), { a: 0, s: 0 })
  const download = async () => {
    const data = await exportAll()
    const blob = new Blob([JSON.stringify(data)], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `tudastar-mentes-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    setMsg('Mentés letöltve.')
  }
  const upload = async (f: File | undefined, mode: 'merge' | 'replace') => {
    if (!f) return
    try {
      await importAll(JSON.parse(await f.text()), mode)
      setMsg(mode === 'merge' ? 'Betöltve, összefésülve a mostanival.' : 'Betöltve, a korábbi haladás helyére.')
    } catch (e: any) {
      setMsg('Nem sikerült: ' + e.message)
    }
  }
  return (
    <div className="mydata">
      <p className="notice">A haladásod csak ebben a böngészőben tárolódik, sehová nem küldjük el.</p>
      <p>{counts.a} megoldás, {counts.s} témakör állapota van elmentve.</p>
      <div className="card">
        <h3>Mentés</h3>
        <button className="btn primary" onClick={download}>Haladás letöltése (JSON)</button>
      </div>
      <div className="card">
        <h3>Betöltés</h3>
        <label className="btn">Összefésülés a mostanival <input type="file" accept="application/json" hidden onChange={(e) => upload(e.target.files?.[0], 'merge')} /></label>{' '}
        <label className="btn">Csere <input type="file" accept="application/json" hidden onChange={(e) => upload(e.target.files?.[0], 'replace')} /></label>
      </div>
      <div className="card danger">
        <h3>Minden törlése</h3>
        <p>Írd be: <b>TÖRLÉS</b></p>
        <input value={confirm} onChange={(e) => setConfirm(e.target.value)} />{' '}
        <button className="btn bad" disabled={confirm !== 'TÖRLÉS'} onClick={async () => { await resetAll(); setConfirm(''); setMsg('Minden haladás törölve.') }}>Törlés</button>
      </div>
      {msg && <p className="feedback info">{msg}</p>}
    </div>
  )
}
