// Mind:      npx vitest run src/data/kviz.test.ts
// Egy fájl:  KVIZ=kv05 npx vitest run src/data/kviz.test.ts
import { validateQuiz } from './validateQuiz'
import type { QuizItem } from '../engine/types'

const name = (globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env.KVIZ
if (name) validateQuiz(((await import(`./kviz/${name}.ts`)) as { items: QuizItem[] }).items)
else validateQuiz((await import('./kviz')).QUIZ)
