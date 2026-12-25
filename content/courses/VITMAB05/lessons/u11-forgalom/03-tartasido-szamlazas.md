---
id: ik-u11-tartasido-szamlazas
title: Exponenciális tartási idő és percalapú számlázás
unit: u11-forgalom
order: 3
tema: [ik-erlang]
minutes: 7
source: "Infokomm/01_Kidolgozas 10. fejezet (kg12_3, kg12_5, mg10_2, mg10_3), legacy képletgyűjtemény 14. téma"
---

A hívások hossza a modellben **exponenciális eloszlású**: a rövid hívás gyakori, a hosszú ritka, és a hívás „nem emlékszik”, mióta tart. Egyetlen paraméter írja le, az átlagos tartási idő $h$ (vagy a reciproka, $\mu$).

Ebből számolható, mekkora eséllyel tart egy hívás egy adott időnél tovább, és az is, mennyit fizet átlagosan az előfizető, ha minden megkezdett percet kifizet.

:::elmelet Képletek
$$P(\tau>t)=e^{-t/h}=e^{-\mu t},\qquad \mu=\frac1h$$

Ha a valószínűség adott: $\mu=-\ln P/t$.

Megkezdett perces számlázásnál a kifizetett percek várható száma:

$$E=\frac{1}{1-e^{-\mu}}$$

- $P$: valószínűség [1]
- $\tau$: egy hívás tartási ideje [s]
- $t$: a vizsgált időtartam [s]
- $h$: átlagos tartási idő [s]
- $\mu$: a tartási idő paramétere [1/s], percalapú számlázásnál [1/perc]
- $E$: kifizetett percek várható száma [perc]
:::

:::pelda Átlagosan 2 perces hívások
1. $\mu=1/2=0{,}5$ 1/perc.
2. $E=1/(1-e^{-0{,}5})=1/(1-0{,}607)\approx2{,}54$ perc.
3. 20 Ft/perc mellett ez kb. 50,8 Ft hívásonként, másodpercalapú elszámolással csak $2\cdot20=40$ Ft.

Másik kérdés: 3 perces átlagnál mekkora eséllyel tart egy hívás 6 percnél tovább? $e^{-6/3}=e^{-2}\approx0{,}135$.
:::

:::figyelem Tipikus csapdák
- A kitevőben $t/h$ áll, mindkettő ugyanabban az időegységben.
- A megkezdett percek átlaga mindig nagyobb az átlagos tartási időnél, de kevesebb mint egy perccel.
:::
