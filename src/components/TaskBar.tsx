// Progress bar: one group per task, one segment per question in it, and the same in words ("Feladat 2/3 · Kérdés 1/4").
import type { Mark, Progress } from '../lib/marks'

export function TaskBar({ tasks, at, now }: { tasks: Mark[][]; at: number; now?: Progress }) {
  const n = tasks[at]?.length ?? 0
  const good = now?.marks.filter((m) => m === 'ok').length ?? 0
  return (
    <>
      <div className="tb-text">
        {tasks.length > 1 && <span>Feladat <b>{at + 1}/{tasks.length}</b></span>}
        {now?.finished && !now.marks.includes('done') ? <span>Elsőre jó <b>{good}/{n}</b></span> : <span>Kérdés <b>{(now?.cur ?? 0) + 1}/{n}</b></span>}
      </div>
      <div className="tb" aria-hidden="true">
        {tasks.map((m, k) => (
          <div key={k} className={'tb-task' + (k === at ? ' now' : '')} style={{ flexGrow: k === at && tasks.length > 1 ? 3 : 1 }}>
            {m.map((x, j) => <i key={j} className={x} />)}
          </div>
        ))}
      </div>
    </>
  )
}
