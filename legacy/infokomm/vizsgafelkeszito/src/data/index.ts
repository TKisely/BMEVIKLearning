import type { Task, TopicId } from '../engine/types'

// Minden fejezet egy fájl; ami még nincs kész, az üres tömböt ad.
const modules = import.meta.glob<{ tasks: Task[] }>(['./f*.ts', './tankonyv/tk*.ts', './kartyak/ka*.ts', './v2021/v*.ts', './v2426/g*.ts'], { eager: true })

export type TopicGroup = 'elovizsga' | 'vizsga2426' | 'vizsga2021' | 'tankonyv' | 'kartyak'

export const TOPICS: { id: TopicId; name: string; freq: string; group: TopicGroup }[] = [
  { id: 'forgalom', name: 'Forgalom, cellás tervezés', freq: '3/4', group: 'elovizsga' },
  { id: 'gsm', name: 'GSM α/β barangolás', freq: '3/4', group: 'elovizsga' },
  { id: 'szogmod', name: 'Szögmoduláció (FM, MSK)', freq: '3/4', group: 'elovizsga' },
  { id: 'digmod', name: 'Digitális moduláció', freq: '3/4', group: 'elovizsga' },
  { id: 'pam', name: 'PAM, áthallás', freq: '2/4', group: 'elovizsga' },
  { id: 'am', name: 'AM-DSB', freq: '2/4', group: 'elovizsga' },
  { id: 'ketutas', name: 'Kétutas terjedés', freq: '2/4', group: 'elovizsga' },
  { id: 'szuperhet', name: 'Szuperheterodin vevő', freq: '2/4', group: 'elovizsga' },
  { id: 'mintavetel', name: 'Mintavételezés, kvantálás', freq: '2/4', group: 'elovizsga' },
  { id: 'forraskod', name: 'Forráskódolás', freq: '2/4', group: 'elovizsga' },
  // 2021-es vizsgák (Moodle-képernyőképek, Forrasok/Regi_vizsgak_kepek); freq = feladatok száma
  { id: 'v21_ketutas', name: 'Kétutas terjedés', freq: '3', group: 'vizsga2021' },
  { id: 'v21_hibavedo', name: 'Hibavédő kódolás', freq: '3', group: 'vizsga2021' },
  { id: 'v21_forraskod', name: 'Forráskódolás', freq: '2', group: 'vizsga2021' },
  { id: 'v21_analog', name: 'Analóg moduláció (AM, FM)', freq: '2', group: 'vizsga2021' },
  { id: 'v21_digmod', name: 'Digitális moduláció (BPSK, PSK)', freq: '2', group: 'vizsga2021' },
  { id: 'v21_szamolos', name: 'Jelek, forgalom, hang és kép', freq: '3', group: 'vizsga2021' },
  { id: 'v21_elmelet', name: 'Elmélet: GSM, FM-sztereó, látás', freq: '3', group: 'vizsga2021' },
  // 2024–26-os vizsgasorok (Forrasok/Raktar_megosztas, kidolgozás: Vizsgak_2024_26); freq = feladatok száma
  { id: 'v26_radio', name: 'Rádió: szuperhet, FM/PM, AM', freq: '9', group: 'vizsga2426' },
  { id: 'v26_digit', name: 'Digitális átvitel: PAM (3 típus), QAM, DVB-T, terjedés', freq: '9', group: 'vizsga2426' },
  { id: 'v26_kod', name: 'Kódolás: blokk-kód, Huffman', freq: '8', group: 'vizsga2426' },
  { id: 'v26_mobil', name: 'Mobil: GSM, cellás, Erlang', freq: '8', group: 'vizsga2426' },
  { id: 'v26_halo', name: 'Hang és szín: hallás, színek', freq: '3', group: 'vizsga2426' },
  // tankönyv (Tankonyv_egyben, 11 fejezet); freq = a fejezet súlya a vizsgaszimulációban
  { id: 'tk01', name: '1. Jelek, teljesítmény, csúcstényező', freq: '2', group: 'tankonyv' },
  { id: 'tk02', name: '2. Mintavételezés és kvantálás', freq: '2', group: 'tankonyv' },
  { id: 'tk03', name: '3. Forráskódolás és hibavédő kódolás', freq: '2', group: 'tankonyv' },
  { id: 'tk04', name: '4. Rádiós összeköttetések', freq: '2', group: 'tankonyv' },
  { id: 'tk05', name: '5. Analóg moduláció: AM, FM, PM', freq: '2', group: 'tankonyv' },
  { id: 'tk06', name: '6. Digitális alapsávi átvitel: PAM, ISI', freq: '2', group: 'tankonyv' },
  { id: 'tk07', name: '7. Digitális moduláció: FSK, PSK, QAM', freq: '2', group: 'tankonyv' },
  { id: 'tk08', name: '8. Hang, hallás, kép, látás', freq: '2', group: 'tankonyv' },
  { id: 'tk09', name: '9. Műsorszórás, sztereó FM, digitális TV', freq: '2', group: 'tankonyv' },
  { id: 'tk10', name: '10. Cellás mobilhálózat (GSM)', freq: '2', group: 'tankonyv' },
  { id: 'tk11', name: '11. Forgalmi méretezés és VoIP', freq: '2', group: 'tankonyv' },
  { id: 'ka01', name: '1. Jelek, csúcstényező', freq: '2', group: 'kartyak' },
  { id: 'ka02', name: '2. Mintavételezés, kvantálás', freq: '2', group: 'kartyak' },
  { id: 'ka03', name: '3. Forráskódolás', freq: '2', group: 'kartyak' },
  { id: 'ka04', name: '4. Hibavédő kódolás', freq: '2', group: 'kartyak' },
  { id: 'ka05', name: '5. Rádiós összeköttetés, antenna', freq: '2', group: 'kartyak' },
  { id: 'ka06', name: '6. Kétutas terjedés', freq: '2', group: 'kartyak' },
  { id: 'ka07', name: '7. Analóg moduláció (AM, FM)', freq: '2', group: 'kartyak' },
  { id: 'ka08', name: '8. Digitális alapsávi átvitel (PAM)', freq: '2', group: 'kartyak' },
  { id: 'ka09', name: '9. Digitális moduláció (PSK, FSK, QAM)', freq: '2', group: 'kartyak' },
  { id: 'ka10', name: '10. Hang és kép (számolás)', freq: '2', group: 'kartyak' },
  { id: 'ka11', name: '11. Műsorszórás, FM-sztereó, DVB', freq: '2', group: 'kartyak' },
  { id: 'ka12', name: '12. Cellás rendszer, GSM', freq: '2', group: 'kartyak' },
  { id: 'ka13', name: '13. VoIP', freq: '2', group: 'kartyak' },
  { id: 'ka14', name: '14. Forgalmi méretezés (Erlang)', freq: '2', group: 'kartyak' },
  { id: 'ka15', name: '15. Elmélet: hallás, látás, beszéd', freq: '2', group: 'kartyak' },
  { id: 'ka16', name: '16. Elmélet: telefónia, hívásfolyamatok', freq: '2', group: 'kartyak' },
]

export const TASKS: Task[] = Object.keys(modules)
  .sort()
  .flatMap((k) => modules[k].tasks)
  .sort((a, b) => TOPICS.findIndex((t) => t.id === a.topic) - TOPICS.findIndex((t) => t.id === b.topic) || a.exam.localeCompare(b.exam, 'hu', { numeric: true }))

export const groupOf = (t: Task): TopicGroup =>
  t.topic.startsWith('tk') ? 'tankonyv' : /^ka\d/.test(t.topic) ? 'kartyak' : t.topic.startsWith('v21_') ? 'vizsga2021' : t.topic.startsWith('v26_') ? 'vizsga2426' : 'elovizsga'

/** a feladat forrásának olvasható címkéje: „2013/5 elővizsga” vagy „TK 5.12 · tankönyv” */
export const sourceLabel = (t: Task): string =>
  groupOf(t) === 'tankonyv' ? `${t.exam} · tankönyv` : groupOf(t) === 'kartyak' ? `${t.exam} · tanulókártya` : groupOf(t) === 'vizsga2021' ? `${t.exam} · 2021-es vizsga` : groupOf(t) === 'vizsga2426' ? `${t.exam} · 2024–26-os vizsga` : `${t.exam} elővizsga`
