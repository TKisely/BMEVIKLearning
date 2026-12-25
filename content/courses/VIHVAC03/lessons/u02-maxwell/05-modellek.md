---
id: emt-u02-modellek
title: "Melyik modell kell? Statikus, kvázistacionárius, hullámtani"
unit: u02-maxwell
order: 5
tema: [emt-modell, emt-maxwell]
minutes: 6
source: "EMT gyakorlati tankönyv, 3. fejezet (Alapfogalmak és a Maxwell-egyenletek)"
---

A teljes Maxwell-egyenletrendszert ritkán kell megoldani. A jellemző méret ($l$) és a hullámhossz ($\lambda=c/f$) aránya eldönti, melyik egyszerűsítés elég.

:::elmelet Az elektrodinamika felosztása
- **Statikus és stacionárius terek** ($\partial/\partial t\approx0$): elektrosztatika (ES, $\mathbf J=0$), magnetosztatika (MS), stacionárius áramlás (SC). Ökölszabály: $\lg(l/\lambda)\lesssim-3$.
- **Kvázistacionárius terek**: van időbeli változás, de nincs hullám. MQS: az eltolási áram elhanyagolható (örvényáram, áramkiszorítás). EQS: az indukció elhanyagolható. Kb. $-3\lesssim\lg(l/\lambda)\lesssim-1$.
- **Teljes hullámtani modell** (EMW): $l$ összemérhető $\lambda$-val. Szinuszos esetben $\partial/\partial t\to j\omega$.
- **Aszimptotikus módszerek** (fizikai és geometriai optika): nagyon kis hullámhossznál, például radarszámításnál.
:::

:::pelda Porcelán szigetelő 50 Hz-en
$l=0{,}5$ m, $\lambda=\frac{3\cdot10^8}{50}=6000$ km. $l/\lambda\approx10^{-7}$, a tér minden pillanatban a sztatikus térnek felel meg: az elektrosztatikus modell alkalmazható. Ugyanez a méret $1$ GHz-en ($\lambda=30$ cm) már nem elég kicsi.
:::

:::figyelem Kábelnél a keresztmetszet számít
Koaxiális kábel hosszegységre eső kapacitásánál nem a kábel hossza, hanem az ér és a köpeny távolsága a mérvadó méret. A hossz mentén hullám terjed, de a keresztmetszetben a tér elektrosztatikus jellegű (TEM hullám). $1$ cm-es távolság $1$ GHz-en ($\lambda=30$ cm) még bőven statikusnak vehető.
:::

:::check emt-a-es-modell-2019
:::check emt-a-es-modell-2021
:::check emt-a-es-modell-2021pot
