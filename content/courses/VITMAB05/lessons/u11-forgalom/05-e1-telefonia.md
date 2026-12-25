---
id: ik-u11-e1-telefonia
title: Az E1 (PCM-30) keret és a keretcsúszás
unit: u11-forgalom
order: 5
tema: [ik-e1, ik-kvantalas]
minutes: 6
source: "Infokomm/01_Kidolgozas 3. és 10. fejezet (E1, mg10_1), legacy képletgyűjtemény 16. téma"
---

A vezetékes telefonhálózat gerince az időosztásos **E1** rendszer. Minden beszédcsatorna 8 kHz-cel mintavételezett, 8 bites PCM (64 kbit/s). Egy keret minden csatornából egy mintát visz, tehát a keretidő egy mintavételi periódus, 125 µs. A keretben 32 időrés van: a TS0 a keretszinkroné, a TS16 a jelzésé, a maradék 30 visz beszédet.

Ha két központ órája nem pontosan egyforma, a keretek lassan elcsúsznak egymáshoz képest, és időnként egy keretet el kell dobni vagy meg kell ismételni: ez a **keretcsúszás**.

:::elmelet Képletek
$$T_\text{keret}=\frac{1}{f_s}=125\ \mu\mathrm{s},\qquad T_\text{időrés}=\frac{T_\text{keret}}{32}\approx3{,}9\ \mu\mathrm{s}$$

$$R_\text{E1}=32\cdot8\ \mathrm{bit}\cdot f_0=2{,}048\ \mathrm{Mbit/s},\qquad n_\text{beszéd}=32-2=30$$

Jelzés csatornánként (16 keretes multikeretben 4 bit):

$$r_\text{jelzés}=\frac{4\ \mathrm{bit}}{16\,T_\text{keret}}=2\ \mathrm{kbit/s}$$

Keretcsúszások legrövidebb időköze két, $\pm\delta$ pontosságú óra között:

$$T=\frac{1}{2\,\delta\,f_0}$$

- $T_\text{keret}$: E1-keretidő [s]
- $f_s$: mintavételi frekvencia, 8 kHz [Hz]
- $T_\text{időrés}$: egy időrés hossza [s]
- $R_\text{E1}$: az E1 bitsebessége [bit/s]
- $f_0$: keretfrekvencia, 8 kHz [Hz]
- $n_\text{beszéd}$: beszédcsatornák száma [1]
- $r_\text{jelzés}$: csatornánkénti jelzéssebesség [bit/s]
- $T$: keretcsúszások időköze [s]
- $\delta$: az órák relatív pontossága [1]
:::

:::pelda Keretcsúszás 1 ppm-es órákkal
Két központ órája egyaránt $\pm1$ ppm pontos. Legalább milyen gyakran csúszik keret?

1. A legrosszabb esetben az eltérés $2\delta=2\cdot10^{-6}$.
2. $T=1/(2\cdot10^{-6}\cdot8000)=62{,}5$ s.

Tehát legrosszabb esetben kb. percenként egy keretcsúszás.
:::

:::figyelem Tipikus csapdák
- Mind a 32 időrés helyet foglal a keretben, ezért az időrés $125/32$, nem $125/30$ mikroszekundum.
- A 32 időrés az E1-é, a GSM-vivőn csak 8 van.
- A keretfrekvencia jele $f_0$, mert az $f_s$ a mintavételi frekvencia (számértékük itt ugyanaz, 8 kHz).
:::
