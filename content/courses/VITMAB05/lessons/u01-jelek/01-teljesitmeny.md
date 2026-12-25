---
id: ik-u01-teljesitmeny
title: Átlagteljesítmény és effektív érték
unit: u01-jelek
order: 1
tema: [ik-teljesitmeny]
minutes: 7
source: "Infokomm/01_Kidolgozas 12. fejezet (DC/AC/RMS), 03_Hibajegyzek H5, legacy képletgyűjtemény 1. téma, Koma gyakorlat 1"
---

A tárgyban szinte minden számolás a **teljesítménnyel** kezdődik: a csúcstényező, a kvantálási jel-zaj viszony és az AM-jel teljesítménye is erre épül. Ha nincs megadva ellenállás, mindig $1\ \Omega$-os terhelést feltételezünk, így a teljesítmény egyszerűen a jel négyzetének időátlaga.

Két dolgot kell eldönteni: **azonos** vagy **különböző** frekvenciájúak az összetevők? Különböző frekvenciájú szinuszok teljesítménye egyszerűen összeadódik, mert a kereszttagok átlaga nulla. Azonos frekvenciájú összetevőket viszont előbb egyetlen szinusszá kell összevonni.

:::elmelet Képletek
Azonos frekvenciájú összetevők összevonása:

$$a\sin\omega t+b\cos\omega t=A\sin(\omega t+\varphi),\qquad A=\sqrt{a^2+b^2},\quad \operatorname{tg}\varphi=\frac{b}{a}$$

Különböző frekvenciájú szinuszok átlagteljesítménye ($1\ \Omega$-on):

$$P=\frac{A_1^2}{2}+\frac{A_2^2}{2}+\ldots$$

Effektív érték:

$$U_\mathrm{eff}=\sqrt{P}=\sqrt{\frac1T\int_0^T x^2(t)\,\mathrm{d}t}$$

Ha van egyenszint is: $U_\mathrm{eff}=\sqrt{U_\mathrm{DC}^2+U_\mathrm{AC,eff}^2}$.

- $A$: az összevont szinusz amplitúdója (csúcsértéke) [V]
- $a$, $b$: a szinuszos, illetve a koszinuszos összetevő amplitúdója [V]
- $\varphi$: kezdőfázis [rad], $\omega$: körfrekvencia [rad/s], $t$: idő [s]
- $A_1, A_2$: a különböző frekvenciájú szinuszok amplitúdója [V]
- $P$: átlagteljesítmény $1\ \Omega$-on [W]
- $U_\mathrm{eff}$: effektív érték [V], $T$: periódusidő [s], $x(t)$: a jel pillanatértéke [V]
- $U_\mathrm{DC}$: egyenszint [V], $U_\mathrm{AC,eff}$: a váltakozó rész effektív értéke [V]
:::

:::pelda Azonos frekvenciájú összetevők
Adott $x(t)=3\sin\omega t+4\cos\omega t$ V. Mekkora a csúcsérték, az átlagteljesítmény és az effektív érték?

1. Azonos a frekvencia, tehát összevonunk: $A=\sqrt{3^2+4^2}=5\ \mathrm{V}$. Ez a csúcsérték.
2. Teljesítmény: $P=A^2/2=25/2=12{,}5\ \mathrm{W}$ ($1\ \Omega$-on).
3. Effektív érték: $U_\mathrm{eff}=\sqrt{12{,}5}\approx3{,}54\ \mathrm{V}$, ami éppen $5/\sqrt2$.

Ellenőrzés: ugyanez kijön az összetevőkből is, $3^2/2+4^2/2=12{,}5$, mert a szinusz és a koszinusz egymásra merőleges.
:::

:::figyelem Tipikus csapdák
- Azonos frekvenciánál a csúcsérték **nem** $3+4=7$ V és nem is $7/\sqrt2$, hanem $\sqrt{3^2+4^2}=5$ V. Egy ismert hallgatói megoldásban éppen ez a hiba szerepel.
- Különböző frekvenciájú összetevőknél a csúcsérték általában az amplitúdók összege (a csúcsok valamikor egybeesnek), a teljesítmény viszont az $A_i^2/2$ tagok összege.
- Egyenszint is van? Akkor a DC négyzete is hozzáadódik a teljesítményhez.
:::

:::tipp Fejszámoláshoz
Szinusznál sosem kell integrálni: $U_\mathrm{eff}=A/\sqrt2$ és $P=A^2/2$.
:::
