import type { QuizItem } from '../../engine/types'

const modules = import.meta.glob<{ items: QuizItem[] }>('./kv*.ts', { eager: true })
export const QUIZ: QuizItem[] = Object.values(modules)
  .flatMap((m) => m.items)
  .sort((a, b) => a.id.localeCompare(b.id, 'hu', { numeric: true }) || (a.chain?.part ?? 0) - (b.chain?.part ?? 0))
