// A localStorage 'vizsgafelkeszito*' kulcsait a helyi szerver fájljával (allapot/allapot.json) tartja szinkronban.
// Indításkor a fájl tartalma kerül a localStorage-ba; minden írás után (kis késleltetéssel) visszamegy a fájlba.
// Ha nincs szerver (pl. statikus build), csendben a sima localStorage marad.

const ELOTAG = 'vizsgafelkeszito'
const URL = '/api/allapot'

function pillanatkep(): Record<string, string> {
  const o: Record<string, string> = {}
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i)!
    if (k.startsWith(ELOTAG)) o[k] = localStorage.getItem(k)!
  }
  return o
}

let idozito: ReturnType<typeof setTimeout> | undefined
let aktiv = false

function kuld() {
  idozito = undefined
  void fetch(URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(pillanatkep()) }).catch(() => {})
}

function utemez() {
  if (!aktiv) return
  if (idozito) clearTimeout(idozito)
  idozito = setTimeout(kuld, 300)
}

export async function allapotBetolt(): Promise<void> {
  let szerver: Record<string, string>
  try {
    const r = await fetch(URL)
    if (!r.ok || !(r.headers.get('content-type') ?? '').includes('json')) return
    szerver = await r.json()
  } catch {
    return
  }
  if (Object.keys(szerver).length) {
    // a fájl a mérvadó: a böngésző régi/üres állapotát felülírja
    for (const k of Object.keys(pillanatkep())) if (!(k in szerver)) localStorage.removeItem(k)
    for (const [k, v] of Object.entries(szerver)) localStorage.setItem(k, v)
  }
  aktiv = true
  if (!Object.keys(szerver).length && Object.keys(pillanatkep()).length) kuld() // első indítás: a meglévőt mentjük

  const set = localStorage.setItem.bind(localStorage)
  const rem = localStorage.removeItem.bind(localStorage)
  localStorage.setItem = (k: string, v: string) => { set(k, v); if (k.startsWith(ELOTAG)) utemez() }
  localStorage.removeItem = (k: string) => { rem(k); if (k.startsWith(ELOTAG)) utemez() }
  addEventListener('pagehide', () => {
    if (idozito) {
      clearTimeout(idozito)
      navigator.sendBeacon(URL, new Blob([JSON.stringify(pillanatkep())], { type: 'application/json' }))
    }
  })
}
