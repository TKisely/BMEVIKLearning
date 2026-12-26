// "Gyakorlás" for an exam level task or one of its questions. Opens the practice page over the task, so nothing typed or
// answered is lost: the page is in a frame, with its own keyboard handling. The phone's back button closes it.
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { url } from './data'
import { isExamLevel } from '../lib/practice'

export const framed = () => typeof window !== 'undefined' && window.self !== window.top
export const closePractice = () => window.parent.postMessage('practice-close', location.origin)

export function PracticeBtn({ id, tipus, step, className }: { id: string; tipus: string; step?: string; className?: string }) {
  const [open, setOpen] = useState(false)
  const btn = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    history.pushState({ practice: 1 }, '')
    const close = () => setOpen(false)
    const msg = (e: MessageEvent) => { if (e.origin === location.origin && e.data === 'practice-close') close() }
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') close() }
    window.addEventListener('popstate', close); window.addEventListener('message', msg); window.addEventListener('keydown', key)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('popstate', close); window.removeEventListener('message', msg); window.removeEventListener('keydown', key)
      document.body.style.overflow = ''
      btn.current?.focus({ preventScroll: true })
    }
  }, [open])
  // practice opened from practice would only stack frames
  if (!isExamLevel(tipus) || framed()) return null
  return (
    <>
      <button ref={btn} type="button" className={'practice-btn ' + (className ?? '')} onClick={() => setOpen(true)}>
        {step ? 'Gyakorlom ezt a részt' : 'Gyakorlom ezt a típust'}
      </button>
      {open && createPortal(
        <div className="practice-over" role="dialog" aria-modal="true" aria-label="Gyakorlás">
          <button type="button" className="btn practice-close" onClick={() => setOpen(false)}>← Vissza a feladathoz</button>
          <iframe title="Gyakorlás" src={url(`/gyakorlas/?for=${id}${step ? '&step=' + encodeURIComponent(step) : ''}`)} onLoad={(e) => e.currentTarget.contentWindow?.focus()} />
        </div>, document.body)}
    </>
  )
}
