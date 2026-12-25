import type { KepletTema } from '../../engine/types'
import { temak as a } from './kepletek_a'
import { temak as b } from './kepletek_b'

export const KEPLETEK: KepletTema[] = [...a, ...b].sort((x, y) => x.tema - y.tema)
