---
id: ik-u10-gsm-kapacitas
title: "GSM kapacitás: vivők, időrések, cellák"
unit: u10-mobil
order: 2
tema: [ik-cellas, ik-gsm]
minutes: 9
source: "Koma előadás 10, Infokomm/01_Kidolgozas 9. fejezet (városi kapacitás, F19), 03_Hibajegyzek A15, D3, H3, legacy képletgyűjtemény 12. téma"
---

A GSM rádiós felülete kétszintű: a sávot 200 kHz-es **vivőkre** osztják (FDMA), és minden vivőn 8 **időrés** van (TDMA). Egy időrés egy beszélgetés. A GSM 900 sávja irányonként 25 MHz (felfelé 890…915, lefelé 935…960 MHz), a vivők frekvenciapárok, a széleken védősáv van.

A kapacitás számolása egy klaszterből indul: egy klaszterben minden vivő egyszer szerepel, tehát a klaszter kapacitása $8K$ beszélgetés. Egy cellára ennek $N$-ed része jut.

:::elmelet Képletek
$$K=\frac{B_\text{sáv}}{\Delta f}-1$$

$$n_\text{klaszter}=8K,\qquad n_\text{cella}=\left\lfloor\frac{8K}{N}\right\rfloor$$

$$\text{klaszterek}=\left\lceil\frac{\text{cellák}}{N}\right\rceil$$

- $K$: vivők (frekvenciapárok) száma [1]
- $B_\text{sáv}$: egy irány sávja [Hz]
- $\Delta f$: vivőosztás, 200 kHz [Hz]
- $n_\text{klaszter}$: egyidejű beszélgetések klaszterenként [1]
- $n_\text{cella}$: beszédcsatornák cellánként [1]
- $N$: klaszterméret [1]
:::

:::pelda Egy város lefedése
GSM 900, $N=12$, a városban 525 cella.

1. $K=25\ \mathrm{MHz}/200\ \mathrm{kHz}-1=124$ vivő.
2. Klaszterenként $8\cdot124=992$ egyidejű beszélgetés.
3. Cellánként átlagosan $992/12\approx82$ csatorna (egy cella 10 vagy 11 vivőt kap).
4. Klaszterek: $525/12=43{,}75$. Ezzel számolva $43{,}75\cdot992=43\,400$ egyidejű hívás. Csak teljes klaszterekkel $43\cdot992=42\,656$, felfelé kerekítve $44\cdot992=43\,648$.
:::

:::figyelem Tipikus csapdák
- A 992 **klaszterenként** értendő, nem cellánként. Cellánként $N=12$ mellett kb. 82.
- A 124 már duplex pár, nem kell felezni. Ha több szolgáltató osztozik, előbb oszd szét a vivőket.
- A kerekítésnél írd le, melyik modellt választod (43,75, 43 vagy 44 klaszter). Mindhárom elfogadható, ha meg van indokolva.
:::
