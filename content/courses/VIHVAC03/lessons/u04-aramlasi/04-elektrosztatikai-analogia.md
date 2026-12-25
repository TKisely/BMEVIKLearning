---
id: emt-u04-elektrosztatikai-analogia
title: Az elektrosztatikai analógia
unit: u04-aramlasi
order: 4
tema: [emt-aramlasi-analogia, emt-ellenallas-aramlasi]
minutes: 7
source: "EMT gyakorlati tankönyv, 5. fejezet (elméleti összefoglaló és kidolgozott feladatok)"
---

Az áramlási tér egyenletei ugyanolyan alakúak, mint az elektrosztatikáéi. Ezért ha egy elrendezés kapacitását már ismerjük, a vezetését ingyen megkapjuk.

:::elmelet Megfeleltetés
| elektrosztatika | stacionárius áramlás |
|---|---|
| $\mathbf{D}=\varepsilon\mathbf{E}$ | $\mathbf{J}=\sigma\mathbf{E}$ |
| $\varepsilon$ | $\sigma$ |
| $Q$, $q$ | $I$, $i$ |
| $C$ | $G$ |

Azonos geometria és peremfeltétel, homogén közeg esetén
$$G=\frac{\sigma}{\varepsilon}\,C.$$
:::

Ezt használjuk például kondenzátorok szivárgási ellenállásánál. Ha egy feltöltött kondenzátor magára marad, önmagán át sül ki, a feszültsége
$$\tau=\frac{C}{G}=\frac{\varepsilon}{\sigma}$$
időállandóval csökken. Ez az időállandó nem függ a geometriától.

:::pelda Szigetelő vezetőképessége az időállandóból
Egy koaxiális kábel dielektrikumának $\varepsilon_r=2{,}3$, a magára hagyott kábel feszültsége $\tau=3$ s időállandóval csökken. Ekkor
$$\sigma=\frac{\varepsilon_0\varepsilon_r}{\tau}=\frac{8{,}854\cdot10^{-12}\cdot2{,}3}{3}\approx6{,}79\ \mathrm{pS/m}.$$
A kábel hosszegységre eső kapacitására nincs is szükség.
:::

:::figyelem Csak azonos peremfeltételnél
Az analógia csak akkor igaz, ha a peremfeltételek is megfelelnek egymásnak. Egy földelő gömb a talaj és a levegő határán más peremfeltételt lát (a levegőbe nem folyik áram), mint egy töltött gömb két dielektrikum határán.
:::

:::check emt-zh17op-a2-szivargas-kapacitas
:::check emt-zh19-a4-koax-idoallando
:::check emt-zh21p-a1-vezetek-femsik
