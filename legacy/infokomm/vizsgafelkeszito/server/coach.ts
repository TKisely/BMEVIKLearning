// AI-segítő (helyi Vite-szerver middleware): a diák félkész gondolatmenetét értelmezi.
// A kulcs a gépen marad: ANTHROPIC_API_KEY a .env.local-ban, vagy `ant auth login` profil.
import Anthropic from '@anthropic-ai/sdk'
import { existsSync } from 'node:fs'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { homedir } from 'node:os'
import { join } from 'node:path'

export interface CoachRequest {
  task: { title: string; statement: string }
  step: { prompt: string; answer: string; explain: string; hints: string[]; mistakes: string[] }
  /** a lépésen eddig elhangzott kérdés–válasz párok */
  history: { input: string; reply: string }[]
  input: string
  /** a determinisztikus ellenőrző mit mondott rá (ha mondott valamit) */
  checker?: string
}

const MODEL = 'claude-opus-5-5'

const SYSTEM = `Te egy türelmes, pontos korrepetitor vagy a BME VIK Infokommunikáció (VITMAB03) tárgyból. Egy diák lépésről lépésre old meg egy vizsgafeladatot egy gyakorló appban.

Minden kérésben megkapod: a feladatot, az aktuális lépés kérdését, a lépés HELYES válaszát és hivatalos magyarázatát (ezek a diák elől rejtve vannak), a lépés tippjeit, a tipikus hibákat, és a diák beírását. A beírás lehet végeredmény, félkész képlet (pl. "λ=h/A"), egy irány ("Erlang-B-vel számolnék"), vagy kérdés.

A feladatod: értelmezd, mit akart a diák, és döntsd el, jó irányba indult-e EBBEN A LÉPÉSBEN.

Válaszformátum (szigorúan):
- Az első sor pontosan egy címke: [JÓ IRÁNY], [RÉSZBEN], [ROSSZ IRÁNY] vagy [KÉRDÉS] (ha a diák kérdezett valamit).
- Utána 1–4 rövid mondat magyarul, tegeződve.

Szabályok:
- A lépés végeredményét (számot, a keresett fogalom nevét, a kész képletet) NE mondd ki. Ha a diák képlete helyes, megerősítheted, és megmondhatod a következő kis lépést.
- Ha rossz az irány, mondd meg konkrétan, mi a hiba (pl. fordított összefüggés, rossz képlet, felcserélt mennyiség, mértékegység), és terelj egy kérdéssel vagy egy fogalommal a jó irányba.
- Ha a diák állítása igaz, de ebben a lépésben nem vezet célra (pl. olyan mennyiséget használ, ami még nem ismert), ezt mondd meg: [RÉSZBEN].
- Jelöld a jeleket KaTeX-szel: $\\lambda$, $f_t$. Tizedesvessző.
- Ne ismételd a feladatot, ne köszönj, ne dicsérj túl. Légy rövid: a diák azonnal olvasni akarja.`

function userPrompt(r: CoachRequest): string {
  const prev = r.history.length
    ? `\n\nEddigi beszélgetés ezen a lépésen:\n${r.history.map((h) => `Diák: ${h.input}\nTe: ${h.reply}`).join('\n')}`
    : ''
  return `FELADAT: ${r.task.title}
${r.task.statement}

AKTUÁLIS LÉPÉS KÉRDÉSE: ${r.step.prompt}

(Rejtett) HELYES VÁLASZ: ${r.step.answer}
(Rejtett) MAGYARÁZAT: ${r.step.explain}
TIPPEK: ${r.step.hints.join(' | ')}
TIPIKUS HIBÁK: ${r.step.mistakes.join(' | ') || '—'}${r.checker ? `\nAZ AUTOMATA ELLENŐRZŐ ÜZENETE: ${r.checker}` : ''}${prev}

A DIÁK MOST EZT ÍRTA: ${r.input || '(üres – azt kérdezi, hogyan induljon el)'}`
}

let client: Anthropic | null = null
function getClient(): Anthropic {
  client ??= new Anthropic()
  return client
}

function hasCredentials(): boolean {
  if (process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN) return true
  // `ant auth login` profilja (az SDK magától megtalálja)
  return existsSync(join(process.env.XDG_CONFIG_HOME ?? join(homedir(), '.config'), 'anthropic'))
}

async function readBody(req: IncomingMessage): Promise<string> {
  let s = ''
  for await (const chunk of req) s += chunk
  return s
}

export async function handleCoach(req: IncomingMessage, res: ServerResponse) {
  if (req.method === 'GET') {
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify({ ok: hasCredentials() }))
    return
  }
  let body: CoachRequest
  try {
    body = JSON.parse(await readBody(req))
  } catch {
    res.statusCode = 400
    res.end('Hibás kérés.')
    return
  }
  res.setHeader('Content-Type', 'text/plain; charset=utf-8')
  res.setHeader('Cache-Control', 'no-cache')
  try {
    const stream = getClient().beta.messages.stream({
      model: MODEL,
      max_tokens: 4096,
      output_config: { effort: 'low' }, // gyors, rövid visszajelzés
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      system: [{ type: 'text', text: SYSTEM, cache_control: { type: 'ephemeral' } }],
      messages: [{ role: 'user', content: userPrompt(body) }],
    })
    for await (const ev of stream) {
      if (ev.type === 'content_block_delta' && ev.delta.type === 'text_delta') res.write(ev.delta.text)
    }
    const final = await stream.finalMessage()
    if (final.stop_reason === 'refusal') res.write('\n\n(Erre az AI nem válaszolt.)')
    res.end()
  } catch (e) {
    let msg = 'Az AI most nem érhető el.'
    if (e instanceof Anthropic.AuthenticationError) msg = 'Az AI-kulcs érvénytelen vagy hiányzik (lásd README).'
    else if (e instanceof Anthropic.RateLimitError) msg = 'Túl sok kérés, próbáld újra pár másodperc múlva.'
    else if (e instanceof Anthropic.APIConnectionError) msg = 'Nincs kapcsolat az AI-szolgáltatással.'
    else if (e instanceof Anthropic.APIError) msg = `AI-hiba (${e.status}).`
    else if (e instanceof Error && /credential|api key|apiKey/i.test(e.message)) msg = 'Nincs AI-kulcs beállítva (lásd README).'
    if (!res.headersSent) res.statusCode = 502
    res.end(`[HIBA]\n${msg}`)
  }
}
