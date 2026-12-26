// Every internal href and src in dist/ (pages and generated data) must start with BASE_PATH and point to a real file.
// Catches links written without url() from src/lib/base.ts, which work locally but break on GitHub Pages.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(fileURLToPath(new URL('../dist', import.meta.url)))
const base = (process.env.BASE_PATH || '').replace(/\/$/, '')
const bad = new Map()
let n = 0
const isFile = (p) => existsSync(p) && statSync(p).isFile()
const check = (link, where) => {
  n++
  const path = decodeURIComponent(link.replace(/&#38;|&amp;/g, '&').split(/[?#]/)[0])
  const p = join(root, path.slice(base.length))
  if (!path.startsWith(base + '/') || !(isFile(p) || isFile(join(p, 'index.html')))) bad.set(link, where)
}
for (const f of readdirSync(root, { recursive: true })) {
  if (!/\.(html|json)$/.test(f)) continue
  const s = readFileSync(join(root, f), 'utf8').replace(/\\"/g, '"')
  for (const m of s.matchAll(/ (?:href|src|component-url|renderer-url)="(\/(?!\/)[^"]*)"/g)) check(m[1], f)
}
// islands: a literal root-relative link or fetch in the source that does not go through url()
const src = fileURLToPath(new URL('../src', import.meta.url))
for (const f of readdirSync(src, { recursive: true })) {
  if (!/\.(tsx?|astro)$/.test(f)) continue
  for (const m of readFileSync(join(src, f), 'utf8').matchAll(/(?:\s(?:href|src)=\{?|fetch\(|location\.href ?= ?)["'`]\/[^"'`]*/g)) bad.set(m[0].trim(), 'src/' + f)
}
if (bad.size) {
  console.error(`Hibás belső hivatkozás: ${bad.size}`)
  for (const [l, w] of [...bad].slice(0, 30)) console.error(`  ${w}: ${l}`)
  process.exit(1)
}
console.log(`Belső hivatkozások rendben: ${n}`)
