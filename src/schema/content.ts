// Content schema (docs/CONTENT_SCHEMA.md). Source of truth for validation.
import { z } from 'zod'

const id = z.string().regex(/^[a-z0-9][a-z0-9-]*$/, 'id: kisbetű, szám és kötőjel')

export const TIPUS = ['lecke', 'gyakorlo', 'vizsgafeladat', 'zh-feladat', 'kartya', 'tetel', 'kepletlap'] as const
export const TIPUS_NAME: Record<(typeof TIPUS)[number], string> = {
  lecke: 'Lecke',
  gyakorlo: 'Gyakorló feladat',
  vizsgafeladat: 'Vizsgafeladat',
  'zh-feladat': 'ZH-feladat',
  kartya: 'Gyors kérdés',
  tetel: 'Szóbeli tétel',
  kepletlap: 'Képlet',
}

export const Unit = z.object({ id, title: z.string(), summary: z.string() })
export const Course = z.object({
  code: z.string().regex(/^[A-Z]{4,6}[A-Z0-9]{2,4}$/),
  aliases: z.array(z.string()).default([]),
  nick: z.array(z.string()).min(1),
  name: z.string(),
  track: z.array(z.enum(['ee', 'sw'])).min(1),
  semester: z.number().int().min(1).max(8),
  credits: z.number().int(),
  department: z.string(),
  summary: z.string(),
  exam: z.string(),
  units: z.array(Unit).min(1),
})
export type Course = z.infer<typeof Course>

export const Label = z.object({
  id,
  course: z.string(),
  name: z.string(),
  unit: z.string().optional(),
  syn: z.array(z.string()).default([]),
})
export type Label = z.infer<typeof Label>

const Option = z.object({ text: z.string(), correct: z.boolean().optional(), why: z.string().optional(), accept: z.array(z.string()).optional() })

export const Answer: z.ZodType<any> = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('choice'), options: z.array(Option).min(2) }),
  z.object({ kind: z.literal('multi'), options: z.array(Option).min(1), optional: z.array(z.string()).optional(), boxes: z.boolean().optional() }),
  z.object({ kind: z.literal('number'), value: z.number(), unit: z.string(), tol: z.number().positive().optional(), alt: z.array(z.number()).optional() }),
  z.object({ kind: z.literal('term'), accept: z.array(z.string()).min(1), display: z.string().optional(), choices: z.array(z.string()).optional(), cols: z.number().int().positive().optional() }),
  z.object({ kind: z.literal('formula'), expr: z.string(), vars: z.record(z.string(), z.tuple([z.number(), z.number()])), tex: z.string().optional(), symTex: z.record(z.string(), z.string()).optional(), tiles: z.array(z.string()).optional() }),
  z.object({ kind: z.literal('self'), answer: z.string() }),
])

export const Step = z.object({
  id: z.string(),
  prompt: z.string(),
  hints: z.array(z.string()).default([]),
  answer: Answer,
  mistakes: z.array(z.object({ when: Answer, msg: z.string() })).optional(),
  explain: z.string().default(''),
  /** rule ids (docs/CONTENT_RULES.md) whose automatic hit a reader checked and found false */
  reviewed: z.array(z.string()).optional(),
})

export const Exercise = z.object({
  id,
  title: z.string().min(1),
  unit: z.string(),
  tipus: z.enum(TIPUS),
  tema: z.array(z.string()).min(1).max(4),
  ev: z.string().optional(),
  origin: z.string().optional(),
  statement: z.string().default(''),
  start: z.string().optional(),
  steps: z.array(Step).min(1),
  summary: z.string().optional(),
  /** symbol -> concept name for the formula in words, e.g. { "M_k": "egyidejű beszélgetések egy klaszterben" } */
  jelek: z.record(z.string(), z.string()).optional(),
  /** easier tasks and lessons to do before this one, easiest first */
  practice: z.array(z.object({ id, note: z.string().optional() })).optional(),
})
export type Exercise = z.infer<typeof Exercise>

export const LessonMeta = z.object({
  id,
  title: z.string(),
  unit: z.string(),
  order: z.number().default(99),
  tema: z.array(z.string()).max(4).default([]),
  minutes: z.number().optional(),
  source: z.string().optional(),
})

export const Formula = z.object({
  unit: z.string(),
  title: z.string(),
  tex: z.string(),
  use: z.string().default(''),
  symbols: z.array(z.tuple([z.string(), z.string()])).default([]),
})

/** curated task list (e.g. "Januárra várható feladatok"): exam sheets with their task numbers */
export const TaskList = z.object({
  id,
  title: z.string(),
  intro: z.string().default(''),
  /** what the "biztos" mark means on this list */
  mark: z.string().default(''),
  note: z.string().default(''),
  sheets: z.array(z.object({
    id,
    title: z.string(),
    items: z.array(z.object({ n: z.string(), ex: z.string(), title: z.string(), mark: z.boolean().default(false) })).min(1),
  })).min(1),
})
export type TaskList = z.infer<typeof TaskList>
