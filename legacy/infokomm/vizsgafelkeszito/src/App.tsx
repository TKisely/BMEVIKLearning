import { useEffect, useState } from 'react'
import 'katex/dist/katex.min.css'
import './App.css'
import { TASKS, TOPICS, groupOf, type TopicGroup } from './data'
import { load, save, taskScore, type Progress } from './ui/progress'
import { TaskView } from './ui/TaskView'
import { ExamView } from './ui/ExamView'
import { KvizView } from './ui/KvizView'
import { TervView } from './ui/TervView'
import { loadExam } from './ui/exam'

const GROUPS: { id: TopicGroup; label: string }[] = [
  { id: 'elovizsga', label: 'Elővizsgák' },
  { id: 'vizsga2426', label: '2024–26' },
  { id: 'vizsga2021', label: '2021' },
  { id: 'tankonyv', label: 'Tankönyv' },
  { id: 'kartyak', label: 'Kártyák' },
]

function scoreClass(s: number | null) {
  if (s === null) return 'none'
  if (s >= 0.85) return 'hi'
  if (s >= 0.5) return 'mid'
  return 'lo'
}

export default function App() {
  const [progress, setProgressState] = useState<Progress>(load)
  const [taskId, setTaskId] = useState<string | null>(() => location.hash.slice(1) || null)
  const task = TASKS.find((t) => t.id === taskId) ?? null

  useEffect(() => {
    const onHash = () => setTaskId(location.hash.slice(1) || null)
    addEventListener('hashchange', onHash)
    return () => removeEventListener('hashchange', onHash)
  }, [])

  function setProgress(p: Progress) {
    setProgressState(p)
    save(p)
  }
  function open(id: string | null) {
    location.hash = id ?? ''
    setTaskId(id)
    scrollTo(0, 0)
  }
  const [csukva, setCsukvaState] = useState(() => localStorage.getItem('vizsgafelkeszito-menu-csukva') === '1')
  function setCsukva(v: boolean) {
    setCsukvaState(v)
    localStorage.setItem('vizsgafelkeszito-menu-csukva', v ? '1' : '0')
  }
  const [group, setGroupState] = useState<TopicGroup>(() => (localStorage.getItem('vizsgafelkeszito-csoport') as TopicGroup) || 'elovizsga')
  function setGroup(g: TopicGroup) {
    setGroupState(g)
    localStorage.setItem('vizsgafelkeszito-csoport', g)
  }
  // ha egy másik csoport feladatát nyitjuk meg (link, „Következő”), a sáv is átvált
  // csak feladatváltáskor igazítjuk, hogy a váltóval kézzel át lehessen nézni a másik listát
  const [syncedTask, setSyncedTask] = useState<string | null>(null)
  if (task && task.id !== syncedTask) {
    setSyncedTask(task.id)
    if (groupOf(task) !== group) setGroup(groupOf(task))
  }
  const [openTopic, setOpenTopic] = useState<string | null>(null)
  const groupTasks = TASKS.filter((t) => groupOf(t) === group)
  const [, setExamTick] = useState(0)
  const exam = loadExam()
  const examRunning = !!exam && !exam.finishedAt
  const score = (id: string) => {
    const t = TASKS.find((x) => x.id === id)!
    return taskScore(progress, id, t.steps.map((s) => s.id))
  }
  function next() {
    const list = task ? TASKS.filter((t) => groupOf(t) === groupOf(task)) : TASKS
    const i = list.findIndex((t) => t.id === taskId)
    open(list[(i + 1) % list.length].id)
  }
  function weakest() {
    const ranked = [...groupTasks].sort((a, b) => (score(a.id) ?? -1) - (score(b.id) ?? -1))
    const pool = ranked.slice(0, Math.max(3, Math.ceil(ranked.length / 4)))
    open(pool[Math.floor(Math.random() * pool.length)].id)
  }

  return (
    <div className={`layout ${csukva ? 'menu-csukva' : ''}`}>
      <button className="menu-kapcsolo" onClick={() => setCsukva(!csukva)} title={csukva ? 'Menü kinyitása' : 'Menü becsukása'} aria-label={csukva ? 'Menü kinyitása' : 'Menü becsukása'}>
        {csukva ? '☰' : '«'}
      </button>
      <aside hidden={csukva}>
        <h1 onClick={() => open(null)}>Infokomm<br /><small>vizsgafelkészítő</small></h1>
        <button className={`wide exam-btn terv-btn ${taskId === 'terv' ? 'cur' : ''}`} onClick={() => open('terv')}>🎄 5 napos terv</button>
        <button className="primary wide" onClick={weakest}>🎯 Gyenge pontjaim</button>
        <button className={`wide exam-btn ${taskId === 'vizsga' ? 'cur' : ''}`} onClick={() => open('vizsga')}>
          ⏱ Vizsgaszimuláció{examRunning ? ' · folyamatban' : ''}
        </button>
        <button className={`wide exam-btn ${taskId === 'kviz' ? 'cur' : ''}`} onClick={() => open('kviz')}>
          ⚡ Gyorskvíz
        </button>
        <div className="group-tabs">
          {GROUPS.map((g) => (
            <button key={g.id} className={group === g.id ? 'sel' : ''} onClick={() => setGroup(g.id)}>
              {g.label} <small>{TASKS.filter((t) => groupOf(t) === g.id).length}</small>
            </button>
          ))}
        </div>
        <nav>
          {TOPICS.filter((tp) => tp.group === group).map((tp) => {
            const ts = TASKS.filter((t) => t.topic === tp.id)
            // a tankönyv fejezetei összecsukva; az aktuális feladaté és a kinyitott nyitva
            const collapsed = group !== 'elovizsga' && group !== 'vizsga2021' && group !== 'vizsga2426' && openTopic !== tp.id && task?.topic !== tp.id
            const done = ts.filter((t) => (score(t.id) ?? 0) >= 0.85).length
            return (
              <div key={tp.id} className="topic">
                <div className={`topic-name ${group !== 'elovizsga' ? 'clickable' : ''}`} onClick={() => group !== 'elovizsga' && setOpenTopic(collapsed ? tp.id : null)}>
                  {group !== 'elovizsga' && <span className="caret">{collapsed ? '▸' : '▾'}</span>}
                  {tp.name} <span className="freq">{group !== 'elovizsga' ? `${done}/${ts.length}` : tp.freq}</span>
                </div>
                {ts.length === 0 && <div className="empty">hamarosan</div>}
                {!collapsed && ts.map((t) => (
                  <a key={t.id} className={`task-link ${t.id === taskId ? 'cur' : ''}`} onClick={() => open(t.id)}>
                    <span className={`dot ${scoreClass(score(t.id))}`} />
                    <span className="ex">{t.exam}</span> {t.title}
                  </a>
                ))}
              </div>
            )
          })}
        </nav>
      </aside>
      <main>
        {taskId === 'terv' ? (
          <TervView progress={progress} setProgress={setProgress} />
        ) : taskId === 'kviz' ? (
          <KvizView />
        ) : taskId === 'vizsga' ? (
          <ExamView progress={progress} setProgress={setProgress} onPractice={open} onExamChange={() => setExamTick((x) => x + 1)} />
        ) : task ? (
          <TaskView task={task} progress={progress} setProgress={setProgress} onNext={next} />
        ) : (
          <div className="home">
            <h2>Infokomm vizsgafelkészítő</h2>
            <p>A 2009, 2013, 2014 és 2020-as elővizsgák visszatérő feladatai ({TASKS.filter((t) => groupOf(t) === 'elovizsga').length}), a 2024–26-os vizsgasorok feladatai ({TASKS.filter((t) => groupOf(t) === 'vizsga2426').length}), a 2021-es vizsgák új feladatai ({TASKS.filter((t) => groupOf(t) === 'vizsga2021').length}), a gyakorlati tankönyv 11 fejezetének feladatai ({TASKS.filter((t) => groupOf(t) === 'tankonyv').length}) és a tanulókártyák ({TASKS.filter((t) => groupOf(t) === 'kartyak').length}), lépésenként vezetve. A bal felső váltóval választhatsz közöttük.</p>
            <ul>
              <li><strong>Hogyan indulj el?</strong> – minden feladat elején: hogyan közelítsd meg.</li>
              <li><strong>💡 Tipp</strong> – lépésenként fokozatosan: merre, melyik képlet, mit helyettesíts be.</li>
              <li><strong>Gépelt válasz</strong> – szám mértékegységgel (<code>108,3 MHz</code>, <code>1,083·10^8 Hz</code>), jel vagy fogalom (<code>ft</code>, <code>f_t</code>, <code>tükörfrekvencia</code>), képlet (<code>fbe + 2*fKF</code>). Az Enter azonnal ellenőriz.</li>
              <li><strong>Hibánál</strong> célzott magyarázat: a tipikus hibákat (pl. alsó/felső keverés, kimaradt oldalsáv, prefixhiba) felismeri.</li>
              <li>A színes pötty a haladásod: <span className="dot hi" /> megy, <span className="dot mid" /> még gyakorolni, <span className="dot lo" /> gyenge.</li>
            </ul>
            <p>Ha már megy, próbáld ki <strong>vizsgakörülmények között</strong>: időre, tipp és visszajelzés nélkül, a végén pontozással és hibamagyarázattal.</p>
            <div className="step-actions">
              <button className="primary" onClick={() => open('terv')}>🎄 5 napos terv →</button>
              <button onClick={() => open(TASKS[0]?.id ?? null)}>Gyakorlás →</button>
              <button onClick={() => open('vizsga')}>⏱ Vizsgaszimuláció</button>
              <button onClick={() => open('kviz')}>⚡ Gyorskvíz</button>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
