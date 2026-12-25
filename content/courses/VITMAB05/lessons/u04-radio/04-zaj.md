---
id: ik-u04-zaj
title: Zaj, zajtényező, erősítőlánc
unit: u04-radio
order: 4
tema: [ik-zaj]
minutes: 7
source: "Infokomm/01_Kidolgozas 1. fejezet (képletek, PDF 3.4 recept)"
---

A vett jel mellett mindig ott a **termikus zaj**, amelynek teljesítménye a hőmérséklettel és a sávszélességgel arányos. Minden erősítő és kábel ehhez még hozzátesz: ezt méri a **zajtényező**. Egy láncban az első fokozat zaja számít a legtöbbet, mert azt minden további fokozat felerősíti. A későbbi fokozatok zaját az előttük lévő nyereség „elosztja”.

Ebből jön a gyakorlati szabály: az antenna után közvetlenül kis zajú erősítő kell, és a csillapító kábelt az erősítő **után** érdemes tenni.

:::elmelet Képletek
$$P_z=kTB,\qquad T_e=T_0(F-1)$$

Friis-képlet erősítőláncra (lineáris értékekkel):

$$F=F_1+\frac{F_2-1}{G_1}+\frac{F_3-1}{G_1G_2}+\ldots$$

Passzív csillapító ($T_0$ hőmérsékleten): $F=L$, $G=1/L$.

- $P_z$: zajteljesítmény [W]
- $k=1{,}38\cdot10^{-23}$ J/K: Boltzmann-állandó
- $T$: hőmérséklet [K], $T_0=290$ K
- $B$: sávszélesség [Hz]
- $T_e$: egyenértékű zajhőmérséklet [K]
- $F$, $F_1$, $F_2$, $F_3$: zajtényezők (lineáris) [1]
- $G_1$, $G_2$: a fokozatok nyeresége (lineáris) [1]
- $L$: a csillapító csillapítása (lineáris) [1]
:::

:::pelda Kábel és erősítő sorrendje
15 dB-es kábel és egy 3 dB zajtényezőjű, 20 dB nyereségű erősítő. Mekkora az eredő zajtényező a két sorrendben?

1. Kábel elöl: $F=L\cdot F_\text{erősítő}$, decibelben $15+3=18$ dB.
2. Erősítő elöl: $F=F_\text{erősítő}+(L-1)/G=2+(31{,}6-1)/100\approx2{,}31$, ez kb. $3{,}6$ dB.

A különbség több mint 14 dB, tehát a csillapítás az erősítő után a jó hely.
:::

:::figyelem Tipikus csapdák
- A Friis-képletben minden mennyiség **lineáris**. A decibeleket előbb át kell váltani.
- A zajtényezőből $F-1$ kerül a tört számlálójába, nem $F$.
- A zajteljesítmények (különböző forrásokból) lineárisan adódnak össze, decibelben nem.
:::
