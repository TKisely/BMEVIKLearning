---
id: ik-u09-fm-sztereo
title: Az FM-sztereó multiplex jel
unit: u09-musorszoras
order: 1
tema: [ik-fm-sztereo, ik-fm-pm]
minutes: 8
source: "Koma előadás 9 (FM sztereó), 05_TMIT_Gyakorlatok G.8.1, P.8.4, P.8.5, 03_Hibajegyzek H15, legacy képletgyűjtemény 11. téma"
---

A sztereó adásnak két feltételt kell teljesítenie: a sztereó vevő kapja meg a bal és a jobb csatornát külön, a régi mono vevő pedig mindkettőt együtt hallja. A megoldás: az alapsávban az **összegjel** ($M=L+R$) megy, e fölött pedig a **különbségi jel** ($S=L-R$), DSB-SC modulációval egy 38 kHz-es segédvivőn.

A 38 kHz-es segédvivőt nem sugározzák (elnyomott vivő), helyette egy 19 kHz-es **pilotot** küldenek. A vevő ezt kétszerezi, és ezzel demodulálja az $S$ jelet. A 19 kHz könnyen leválasztható, mert a 15 és 23 kHz közötti üres résben van.

:::elmelet Felépítés
$$M=L+R:\ 0\ldots15\ \mathrm{kHz},\quad \text{pilot}:\ 19\ \mathrm{kHz},\quad S=L-R:\ 23\ldots53\ \mathrm{kHz},\quad \text{RDS}:\ 57\ \mathrm{kHz}$$

A vevőben: $L=(M+S)/2$, $R=(M-S)/2$.

Az egész multiplex jel FM-mel megy, $f_D=75$ kHz lökettel. Carson szerint (RDS-sel, 60 kHz-es alapsávval) $B=2(75+60)=270$ kHz, ezért egy adó kb. 300 kHz-et foglal.

- $M$: összegjel (mono) [V]
- $S$: különbségi jel [V]
- $L$, $R$: bal és jobb csatorna [V]
- $f_D$: frekvencialöket [Hz]
- $B$: sávszélesség [Hz]
:::

:::pelda 10 kHz-es hang a bal mikrofonban
Csak a bal mikrofonba szól egy 10 kHz-es hang. Milyen frekvenciák vannak a multiplex jelben?

1. $M=L+R$ tartalmazza: 10 kHz.
2. Pilot: 19 kHz (mindig benne van).
3. $S=L-R$ a 38 kHz-es segédvivőn DSB-SC-vel: $38\pm10$, azaz 28 és 48 kHz. A 38 kHz-es vivő nincs benne.

Egy mono vevő ebből a 10 kHz-es hangot hallja.
:::

:::figyelem Tipikus csapdák
- A pilot 19 kHz, nem 38 kHz. A 38 kHz a kétszerese, és ez nincs a jelben.
- A 19 kHz-es pilot **mindig** összetevője a multiplex jelnek, akkor is, ha csak egy hang szól.
- A mono vevő az $M=L+R$ jelet hallja, tehát mindkét csatornát.
- A bemeneti 15 kHz-es aluláteresztő azért kell, mert egy 25 kHz-es összetevő az $S$ sávba esne, és zavarna.
:::
