// Egyetlen adatfájl ellenőrzése, a többitől függetlenül (párhuzamos szerkesztéshez):
//   DRAFT=tankonyv/tk05a npx vitest run src/data/draft.test.ts
import { TOPICS } from './index'
import { validateTasks } from './validate'
import type { Task } from '../engine/types'

const name = (globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env.DRAFT
if (name) {
  const mod = (await import(`./${name}.ts`)) as { tasks: Task[] }
  validateTasks(mod.tasks, TOPICS.map((t) => t.id))
} else {
  const { it } = await import('vitest')
  it.skip('DRAFT nincs megadva', () => {})
}
