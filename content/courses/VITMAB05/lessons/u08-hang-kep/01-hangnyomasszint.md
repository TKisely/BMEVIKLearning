---
id: ik-u08-hangnyomasszint
title: Hangnyomásszint és hangsugárzó teljesítménye
unit: u08-hang-kep
order: 1
tema: [ik-hang, ik-decibel]
minutes: 8
source: "Koma előadás 8 és 13 (7. példa), Infokomm/01_Kidolgozas 12. fejezet, 03_Hibajegyzek B14, legacy képletgyűjtemény 10. téma"
---

A fül hatalmas tartományt fog át: a hallásküszöb és a fájdalomküszöb között kb. 12 nagyságrend van intenzitásban. Ezért a hangot is decibelben mérjük, a **hangnyomásszint** (SPL) a hallásküszöbhöz viszonyít. A hangnyomás amplitúdójellegű mennyiség ($20\lg$), az intenzitás teljesítményjellegű ($10\lg$).

Jellemző szintek: suttogás 30 dB, beszéd 60…70 dB, városi zaj 85 dB, 90 dB fölött tartósan halláskárosító, a fájdalomküszöb kb. 120 dB.

:::elmelet Képletek
$$L=20\lg\frac{p}{p_0}=10\lg\frac{I}{I_0}$$

Pontforrás szabad térben:

$$L_2=L_1-20\lg\frac{r_2}{r_1}$$

Teljesítmény szintkülönbségből:

$$P_2=P_1\cdot10^{(L_2-L_1)/10}$$

- $L$: hangnyomásszint [dB]
- $p$: hangnyomás (effektív) [Pa], $p_0=20\ \mu\mathrm{Pa}$
- $I$: hangintenzitás [W/m²], $I_0=10^{-12}$ W/m²
- $L_1$, $L_2$: szint az $r_1$, illetve $r_2$ távolságban, vagy a $P_1$, illetve $P_2$ teljesítményhez [dB]
- $r_1$, $r_2$: távolságok [m]
- $P_1$, $P_2$: a hangsugárzó teljesítménye [W]

Kétszeres távolság $-6$ dB, tízszeres $-20$ dB.
:::

:::pelda Hangsugárzó a fájdalomküszöbig
Egy hangsugárzó 1 W-tal 1 kHz-en 93 dB-t ad. Mekkora teljesítmény kellene a 120 dB-es fájdalomküszöbhöz?

1. Különbség: $120-93=27$ dB.
2. $P_2=1\cdot10^{27/10}\approx501$ W.
3. Fejben: $27\ \mathrm{dB}=30-3$ dB, vagyis $1000/2=500$-szoros.

Mivel 1 kHz-en vagyunk, a hangosságszint 120 phon.
:::

:::figyelem Tipikus csapdák
- Nézd meg, mi adott: az **intenzitás** 100-szorosa $+20$ dB, a **hangnyomás** 100-szorosa $+40$ dB.
- A fájdalomküszöbre a források 120, 123 és 130 dB-t is írnak. Írd le, melyikkel számolsz. 123 dB-lel kb. 1000 W jönne ki, és erre is teljes pontot adtak, mert a feltételezés le volt írva.
:::
