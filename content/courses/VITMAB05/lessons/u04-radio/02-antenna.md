---
id: ik-u04-antenna
title: Antennanyereség és hatásos felület
unit: u04-radio
order: 2
tema: [ik-antenna]
minutes: 7
source: "Koma előadás 3, Infokomm/01_Kidolgozas 1. fejezet (parabolaantenna, kg04_4), 03_Hibajegyzek G2, legacy képletgyűjtemény 5. téma"
---

Valódi antenna nem sugároz egyformán minden irányba: a teljesítményt a főirány felé tolja. Az **antennanyereség** azt mondja meg, hányszor nagyobb a teljesítménysűrűség a főirányban, mint ugyanakkora teljesítményű izotróp antennánál. Vevőként ugyanez az antenna a **hatásos felületével** fogja fel a hullámot, és a kettő között egyszerű kapcsolat van (reciprok antenna).

Minél nagyobb az antenna a hullámhosszhoz képest, annál nagyobb a nyereség és annál keskenyebb a nyaláb.

:::elmelet Képletek
$$G=\frac{4\pi A_h}{\lambda^2},\qquad A_h=R^2\pi$$

Átmérővel: $G=\left(\dfrac{\pi d}{\lambda}\right)^2$. Decibelben $10\lg G$, izotróp antennánál $G=1$.

A vett feszültség illesztett bemeneten:

$$U=\sqrt{P_R\,R_\text{be}}$$

- $G$: antennanyereség (lineáris) [1]
- $A_h$: hatásos felület [m²]
- $\lambda$: hullámhossz [m]
- $R$: a parabolatükör sugara [m], $d$: az átmérője [m]
- $U$: a vevő bemeneti feszültsége (effektív érték) [V]
- $P_R$: vett teljesítmény [W]
- $R_\text{be}$: a vevő bemeneti ellenállása [Ω]
:::

:::pelda Parabolaantenna 12 GHz-en
A tükör átmérője 1,125 m, a frekvencia 12 GHz. Mekkora a nyereség?

1. $\lambda=3\cdot10^8/12\cdot10^9=0{,}025$ m.
2. $G=(\pi\cdot1{,}125/0{,}025)^2=(141{,}4)^2\approx2\cdot10^4$.
3. Decibelben $10\lg(2\cdot10^4)\approx43\ \mathrm{dB}$.
:::

:::figyelem Tipikus csapdák
- Ne keverd össze a sugarat és az átmérőt. $A_h=R^2\pi=d^2\pi/4$.
- Ugyanez a csapda a lefedett terület méreténél: egy műholdas feladatban a 2000 km a folt **átmérője**. Sugárként számolva 31 dB jön ki, helyesen kb. 37,1 dB.
- A nyereséget decibelben adjuk össze a teljesítménymérlegben, a képletben viszont lineáris $G$ szerepel.
:::
