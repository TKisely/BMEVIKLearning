---
id: ik-u08-szintek-osszegzese-phon
title: Szintek összegzése, hangosság és phon
unit: u08-hang-kep
order: 2
tema: [ik-hang]
minutes: 7
source: "Koma előadás 8, Infokomm/01_Kidolgozas 12. fejezet, 05_TMIT_Gyakorlatok P.7.1 és P.7.2, legacy képletgyűjtemény 10. és 15. téma"
---

Független hangforrások **teljesítménye** adódik össze, nem a decibelek. Két egyforma forrás együtt csak 3 dB-lel hangosabb, nem kétszer annyi decibel.

A hallott hangosság a frekvenciától is függ: a fül 2…4 kHz körül a legérzékenyebb, mély hangoknál sokkal kevésbé. Ezt mutatják az egyenlő hangosságú görbék (Fletcher és Munson görbéi). A **phon** a hangosságszint egysége: annyi phon, ahány dB-es az egyformán hangosnak hallott 1 kHz-es szinusz.

:::elmelet Képletek
Független (inkoherens) források eredő szintje:

$$L=10\lg\sum_i10^{L_i/10}$$

Hangosságszint 1 kHz-en:

$$L_\text{phon}=L$$

Más frekvencián az egyenlő hangosságú görbéről olvasod le. Az éppen hallható hang bármely frekvencián 0 phon.

- $L$: eredő hangnyomásszint [dB]
- $L_i$: az $i$-edik forrás szintje [dB]
- $L_\text{phon}$: hangosságszint [phon]
:::

:::pelda Három forrás
82 dB, 85 dB és 85 dB-es forrás szól egyszerre. Mekkora az eredő szint?

1. $10^{8{,}2}+2\cdot10^{8{,}5}=1{,}58\cdot10^8+6{,}32\cdot10^8=7{,}91\cdot10^8$.
2. $L=10\lg(7{,}91\cdot10^8)\approx89$ dB.

Ellenőrzés: a két 85 dB-es együtt 88 dB, ehhez a 82 dB-es kb. 1 dB-t tesz hozzá.
:::

:::figyelem Tipikus csapdák
- Egy 10 kHz-es, éppen hallható 10 dB-es hang **0 phon**, egy 100 Hz-es 0 dB-es hang pedig a hallásküszöb alatt van, nem hallható.
- A görbék nem párhuzamosak: halkításkor a mély és a magas hangok előbb tűnnek el. Erre épül a fiziológiai hangerőszabályozás.
- A phon nem SI-mértékegység, és csak 1 kHz-en egyezik a dB-es értékkel.
:::
