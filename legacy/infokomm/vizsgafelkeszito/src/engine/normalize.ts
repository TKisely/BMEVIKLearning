import { GREEK } from './aliases'

/** Szöveg összehasonlításhoz: görög → latin név, kisbetű, ékezet nélkül, elválasztók nélkül. */
export function normTerm(s: string): string {
  let t = s.trim()
  for (const [re, rep] of GREEK) t = t.replace(re, rep)
  t = t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
  return t.replace(/[\s_{}\\\-–.,;:'"`()[\]$^*]/g, '')
}

/** Levenshtein-távolság (rövid szavakra). */
export function lev(a: string, b: string): number {
  if (a === b) return 0
  const m = a.length, n = b.length
  if (!m) return n
  if (!n) return m
  let prev = Array.from({ length: n + 1 }, (_, j) => j)
  for (let i = 1; i <= m; i++) {
    const cur = [i]
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
    }
    prev = cur
  }
  return prev[n]
}

/** Elgépelés-tűrés: rövid (≤ 4) jelnél és kevés-jeles sorozatnál semmi, 5–7 betűnél 1, hosszabbnál 2. */
export function closeEnough(user: string, target: string): boolean {
  if (user === target) return true
  // rövid jel és betűszó (HLR, IMSI/TMSI, MSRN): nincs elgépelés-tűrés
  if (target.length <= 4) return false
  // bináris kódszó, szám, kevés különböző jelből álló sorozat (baaaaccca, 0110…): pontos egyezés kell
  if (/^[0-9]+$/.test(target) || new Set(target).size <= 3) return false
  // csak az utolsó jel más (Erlang-B / Erlang-C, G.711 / G.712): ez megkülönböztető tag, nem elgépelés
  if (user.length === target.length && user.slice(0, -1) === target.slice(0, -1)) return false
  const tol = target.length <= 7 ? 1 : 2
  return lev(user, target) <= tol
}
