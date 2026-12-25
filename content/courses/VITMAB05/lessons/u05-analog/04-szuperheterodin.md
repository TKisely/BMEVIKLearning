---
id: ik-u05-szuperheterodin
title: A szuperheterodin vevő
unit: u05-analog
order: 4
tema: [ik-szuperheterodin, ik-tukorfrekvencia]
minutes: 8
source: "Koma előadás 9, 05_TMIT_Gyakorlatok P.8.2 (Kossuth), Infokomm/01_Kidolgozas 8. fejezet, legacy képletgyűjtemény 11. téma"
---

Egy széles sávban hangolható, mégis nagyon meredek szűrőt nehéz építeni. A **szuperheterodin** vevő ezt megkerüli: a vett jelet egy hangolható **helyi oszcillátorral** (LO) összekeveri, és így mindig ugyanarra a fix **középfrekvenciára** (KF) viszi le. A meredek szűrő és a fő erősítés a KF-en dolgozik, ezt csak egyszer kell jól megépíteni.

Felépítés: antenna, RF szűrő és erősítő, keverő (LO), KF szűrő és erősítő, demodulátor, hangfrekvenciás erősítő.

:::elmelet Képletek
$$f_\mathrm{LO}=f_\mathrm{be}\pm f_\mathrm{KF},\qquad f_t=f_\mathrm{be}\pm2f_\mathrm{KF}$$

A $+$ a **felső keverés** ($f_\mathrm{LO}>f_\mathrm{be}$), a $-$ az **alsó keverés**. Alsó keverésnél $f_t=\lvert f_\mathrm{be}-2f_\mathrm{KF}\rvert$.

- $f_\mathrm{LO}$: a helyi oszcillátor frekvenciája [Hz]
- $f_\mathrm{be}$: a vett jel (vivő) frekvenciája [Hz]
- $f_\mathrm{KF}$: középfrekvencia [Hz] (FM: 10,7 MHz, AM: 455 kHz)
- $f_t$: tükörfrekvencia [Hz]
:::

:::pelda Kossuth rádió, 540 kHz
$f_\mathrm{KF}=455$ kHz. Mennyi az oszcillátor és a tükörfrekvencia a két keverési módban?

1. Felső keverés: $f_\mathrm{LO}=540+455=995$ kHz, $f_t=540+2\cdot455=1450$ kHz.
2. Alsó keverés: $f_\mathrm{LO}=540-455=85$ kHz, $f_t=\lvert540-910\rvert=370$ kHz.

Ellenőrzés: felső keverésnél $1450-995=455$ kHz. Alsó keverésnél $85-455=-370$ kHz, ezért a tükör 370 kHz-en van, és a keverő összegfrekvenciája adja a KF-et: $370+85=455$ kHz.
:::

:::figyelem Tipikus csapdák
- A tükör **mindig** $2f_\mathrm{KF}$ távolságra van a vett jeltől, az oszcillátor túloldalán. Nem igaz, hogy felső keverésnél „távolabb” lenne.
- A felső keverés előnye a **kisebb relatív oszcillátor-átfogás**, nem a tükör helye.
- A műholdas LNB alsó keverésű (9,7 GHz).
:::
