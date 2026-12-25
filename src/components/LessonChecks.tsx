// Mounts small inline exercises into ":::check id" placeholders of a lesson.
import { useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { Player } from './Player'
import { loadExercises } from './data'
import { recordAttempt } from '../lib/progress'

export default function LessonChecks({ labels }: { labels: Record<string, { name: string }> }) {
  useEffect(() => {
    const names = Object.fromEntries(Object.entries(labels).map(([k, v]) => [k, v.name]))
    document.querySelectorAll<HTMLElement>('.lesson-check').forEach(async (el) => {
      const ids = (el.dataset.ids ?? '').split(',').filter(Boolean)
      const exs = await loadExercises(ids)
      const root = createRoot(el)
      root.render(
        <div className="lesson-check-inner">
          <div className="box-title">Ellenőrizd magad</div>
          {exs.map((ex) => (
            <Player key={ex.id} embedded ex={ex} labelNames={names} onDone={(r) => recordAttempt({ exId: ex.id, correct: r.correct, score: r.score, hints: r.hints, ms: r.ms, mode: 'lesson' })} />
          ))}
        </div>,
      )
    })
  }, [])
  return null
}
