---
id: ik-u05-tukorfrekvencia
title: Tükörfrekvencia és oszcillátor-átfogás
unit: u05-analog
order: 5
tema: [ik-tukorfrekvencia, ik-szuperheterodin]
minutes: 8
source: "05_TMIT_Gyakorlatok P.8.1 és G.8.2, Infokomm/01_Kidolgozas 8. fejezet (F15), 03_Hibajegyzek A7, A8, B3, H29"
---

A keverő nem tudja, hogy a bemeneti jel az oszcillátor alatt vagy fölött van: mindkettőből ugyanazt a különbségi frekvenciát állítja elő. Ezért az oszcillátor másik oldalán, $f_\mathrm{KF}$ távolságra lévő **tükörfrekvencia** is a KF-re keveredik, és belehallatszik az adásba. Ezt csak a keverő **előtti** RF szűrő tudja elnyomni.

Jó KF-választás: legyen nagyobb a vételi sáv szélességének felénél, mert akkor a sáv minden adójának tükre a sávon kívülre esik.

:::elmelet Képletek
Felső keverés: $f_\mathrm{LO}=f_\mathrm{be}+f_\mathrm{KF}$, $f_t=f_\mathrm{be}+2f_\mathrm{KF}$

Alsó keverés: $f_\mathrm{LO}=f_\mathrm{be}-f_\mathrm{KF}$, $f_t=\lvert f_\mathrm{be}-2f_\mathrm{KF}\rvert$

Relatív oszcillátor-átfogás: $f_\mathrm{LO,max}/f_\mathrm{LO,min}$

- $f_\mathrm{LO}$: helyi oszcillátor frekvenciája [Hz]
- $f_\mathrm{be}$: a vett jel frekvenciája [Hz]
- $f_\mathrm{KF}$: középfrekvencia [Hz]
- $f_t$: tükörfrekvencia [Hz]
:::

:::pelda URH FM-vevő
A sáv 87,5…108 MHz, $f_\mathrm{KF}=10{,}7$ MHz, felső keverés. A vett adó 94,8 MHz.

1. Oszcillátor: $94{,}8+10{,}7=105{,}5$ MHz. A teljes sávra $98{,}2\ldots118{,}7$ MHz.
2. Tükör: $94{,}8+21{,}4=116{,}2$ MHz.
3. A legalacsonyabb tükör is $87{,}5+21{,}4=108{,}9$ MHz, a sáv fölött van. Ezért jó a 10,7 MHz: nagyobb, mint a 20,5 MHz-es sáv fele.
:::

:::pelda Átfogás: 24…36 MHz, KF = 18 MHz
- Felső keverés: $f_\mathrm{LO}=42\ldots54$ MHz, az arány $54/42\approx1{,}29$.
- Alsó keverés: $f_\mathrm{LO}=6\ldots18$ MHz, az arány $3$. A sáv tetején az oszcillátor ráadásul pont a KF-en jár.

Alsó keverésnél a 25,5 MHz-es adó tükre $\lvert25{,}5-36\rvert=10{,}5$ MHz, nem 25,5 MHz és nem 33 MHz.
:::

:::figyelem Tipikus csapdák
- Alsó keverésnél a tükör $\lvert f_\mathrm{be}-2f_\mathrm{KF}\rvert$. Ellenőrizd: a tükörből az oszcillátorral keverve (különbségként vagy összegként) $f_\mathrm{KF}$ jöjjön ki. Itt $f_\mathrm{LO}=25{,}5-18=7{,}5$ MHz, és $10{,}5+7{,}5=18$ MHz.
- A tükör helyét a **vevő** KF-je és keverési módja határozza meg, nem az adóé.
:::
