---
id: ik-u05-carson-savszelesseg
title: Az FM-jel sávszélessége, Carson-szabály
unit: u05-analog
order: 3
tema: [ik-fm-pm]
minutes: 6
source: "Infokomm/01_Kidolgozas 8. fejezet (Bessel és Carson, mg6_6), Koma előadás 4 és 9, 03_Hibajegyzek H9, legacy képletgyűjtemény 7. téma"
---

Az FM-jel spektruma elvben végtelen, a vivő körül $f_m$-enként oldalvonalak sorakoznak. A gyakorlatban kb. $\Phi_D+1$ pár jelentős. A **Carson-szabály** ebből ad egyszerű becslést: a pillanatnyi frekvencia $\pm f_D$-t leng, és ehhez mindkét oldalon még egy $f_m$ jön.

Nagy fázislöketű (szélessávú) FM sokkal több sávot foglal, mint az AM, cserébe sokkal kevésbé zajérzékeny.

:::elmelet Képletek
Carson-szabály:

$$B\approx2\,(f_D+f_m)=2f_m(\Phi_D+1)$$

Pontosabb (Bessel-függvényes) becslés, ha külön kérik:

$$B\approx2f_m\left(1+\Phi_D+\sqrt{\Phi_D}\right)$$

- $B$: sávszélesség [Hz]
- $f_D$: frekvencialöket [Hz]
- $f_m$: moduláló frekvencia (több hangnál a legnagyobb) [Hz]
- $\Phi_D$: fázislöket [rad]
:::

:::pelda Két becslés
$\Phi_D=3{,}4$ rad, $f_m=20$ kHz.

1. $f_D=3{,}4\cdot20=68$ kHz.
2. Carson: $B=2(68+20)=176$ kHz.
3. Bessel szerint: $B=2\cdot20\,(1+3{,}4+\sqrt{3{,}4})=40\cdot6{,}24\approx250$ kHz.

A Carson-szabály durvább, és kisebb értéket ad.
:::

:::figyelem Tipikus csapdák
- A Carson-képletben **összeadod** a löketet és a moduláló frekvenciát. Egy hallgatói megoldás $f_D=22$ Hz, $f_m=5{,}5$ Hz mellett 44 Hz-et írt, helyesen $2(22+5{,}5)=55$ Hz.
- Ne a vivőfrekvenciát tedd a képletbe: a vivő nem moduláló frekvencia.
- FM-sztereónál a moduláló jel 60 kHz széles (RDS-sel), $f_D=75$ kHz, így $B=2(75+60)=270$ kHz.
:::
