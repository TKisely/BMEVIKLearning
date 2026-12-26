// Site root prefix: '' locally, '/BMEVIKLearning' on GitHub Pages (BASE_PATH in astro.config.mjs).
// Every root-relative link, fetch and image goes through url(). Stored paths (stars, misses, search) stay unprefixed.
export const BASE: string = ((import.meta as any).env?.BASE_URL ?? '/').replace(/\/$/, '')
export const url = (p: string) => BASE + p
export const stripBase = (p: string) => (BASE && p.startsWith(BASE) ? p.slice(BASE.length) || '/' : p)
