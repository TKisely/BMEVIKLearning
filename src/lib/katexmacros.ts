// Hungarian function names that KaTeX does not know: \tg, \arctg, \ctg (imported wherever KaTeX renders)
import katex from 'katex'
const def = (katex as any).__defineMacro as ((n: string, b: string) => void) | undefined
if (def) for (const f of ['tg', 'ctg', 'arctg', 'arcctg', 'sh', 'ch', 'th']) def('\\' + f, `\\operatorname{${f}}`)
export {}
