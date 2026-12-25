---
id: ik-u02-savatereszto-mintavetel
title: Sáváteresztő jel mintavételezése
unit: u02-mintavetel
order: 2
tema: [ik-mintavetel]
minutes: 8
source: "Infokomm/01_Kidolgozas 2. fejezet (BPF-recept, M7-T094), 05_TMIT_Gyakorlatok P.1.3, legacy képletgyűjtemény 2. téma"
---

Ha a jel nem nullától indul, hanem egy $f_L\ldots f_H$ sávban van, sokszor jóval kisebb mintavételi frekvencia is elég, mint $2f_H$. A spektrummásolatok ilyenkor a jel alatti üres sávba kerülhetnek anélkül, hogy egymásra csúsznának. Minden $k$ egész számhoz tartozik egy megengedett $f_s$ tartomány.

A visszaállításhoz ilyenkor **sáváteresztő** szűrő kell, mert az alapsávba is került egy másolat.

:::elmelet Képletek
$$B=f_H-f_L,\qquad k_{\max}=\left\lfloor\frac{f_H}{B}\right\rfloor$$

$$\frac{2f_H}{k}\le f_s\le\frac{2f_L}{k-1},\qquad k=1,2,\ldots,k_{\max}$$

- $B$: a jel sávszélessége [Hz]
- $f_H$, $f_L$: a sáv felső és alsó határa [Hz]
- $k$: a tartomány sorszáma, egész [1]
- $k_{\max}$: a legnagyobb megengedett sorszám, lefelé kerekítve [1]
- $f_s$: mintavételi frekvencia [Hz]

$k=1$-nél a felső korlát végtelen, ez az aluláteresztő eset. A legkisebb $f_s$ a $k_{\max}$-hoz tartozó $2f_H/k_{\max}$.
:::

:::pelda 60…80 kHz-es jel
$f_L=60$ kHz, $f_H=80$ kHz.

1. $B=20$ kHz, $k_{\max}=\lfloor80/20\rfloor=4$.
2. Táblázat:

| $k$ | alsó határ $2f_H/k$ | felső határ $2f_L/(k-1)$ | tartomány |
|---|---|---|---|
| 1 | 160 kHz | végtelen | $f_s\ge160$ kHz |
| 2 | 80 kHz | 120 kHz | 80…120 kHz |
| 3 | 53,3 kHz | 60 kHz | 53,3…60 kHz |
| 4 | 40 kHz | 40 kHz | csak 40 kHz |

3. A $k=4$ elvi határeset (egyetlen pont), a gyakorlatban a $k=3$ tartomány használható, például $f_s=56$ kHz.
:::

:::figyelem Tipikus csapdák
- A $k_{\max}$-ot **lefelé** kerekíted.
- A legkisebb elméleti érték mindig legalább $2B$. Ha ennél kisebb jött ki, elszámoltad.
- Ha a sávszélesség nem egész része $f_H$-nak (például 19…25 kHz), a $k_{\max}$-os tartomány alsó határa nagyobb lesz, mint $2B$. Itt $B=6$ kHz, mégis a legkisebb jó érték 12,5 kHz, nem 12 kHz.
:::
