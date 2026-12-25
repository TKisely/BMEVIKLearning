---
id: ik-u09-dvb-c
title: Kábeltévé (DVB-C) kapacitása
unit: u09-musorszoras
order: 3
tema: [ik-dvb, ik-qam]
minutes: 7
source: "Infokomm/01_Kidolgozas 7. fejezet (DVB-C kapacitás, F17), 05_TMIT_Gyakorlatok gyak08, 03_Hibajegyzek H2, H17, legacy képletgyűjtemény 11. téma"
---

Digitális TV-ben egy 8 MHz-es csatornában nem egy, hanem több műsor megy (multiplex). A kérdés mindig: hány műsor fér el? A lánc egyszerű: a sávból a szimbólumsebesség, abból a QAM bitszámával a bruttó bitsebesség, a hibavédő kód levonása után a nettó, és ezt osztjuk a műsoronkénti sebességgel.

A DVB a Reed-Solomon (204, 188) kódot használja: 188 hasznos bájthoz 16 paritásbájt jön.

:::elmelet Képletek
$$R_s=\frac{B}{1+\alpha}$$

$$N_\text{műsor}=\left\lfloor\frac{R_s\log_2M\cdot\frac{188}{204}}{R_\text{műsor}}\right\rfloor$$

- $R_s$: szimbólumsebesség [Bd]
- $B$: a csatorna sávszélessége [Hz]
- $\alpha$: lekerekítési tényező [1]
- $M$: a QAM pontjainak száma [1]
- $R_\text{műsor}$: egy műsor bitsebessége [bit/s]
- $N_\text{műsor}$: a műsorok száma [1]
:::

:::pelda 8 MHz, 64-QAM, α = 0,15
Hány 1,5 Mbit/s-os műsor fér el?

1. $R_s=8/1{,}15=6{,}957$ MBd.
2. Bruttó: $6{,}957\cdot6=41{,}74$ Mbit/s.
3. Nettó: $41{,}74\cdot188/204=38{,}46$ Mbit/s.
4. $38{,}46/1{,}5=25{,}6$, lefelé kerekítve **25 műsor**. 2 Mbit/s-os műsorokból 19 férne el.
:::

:::figyelem Tipikus csapdák
- A műsorok számát **lefelé** kerekíted: töredék műsor nem fér el.
- A szimbólumsebesség 6,96 MBd, nem kerekíthető fel 7 MBd-ra: ahhoz 8,05 MHz kellene.
- A kódolás csökkenti a sebességet: nettó = bruttó $\cdot188/204$, nem fordítva.
- Modulált jelnél $B=R_s(1+\alpha)$, nincs 1/2-es szorzó.
:::
