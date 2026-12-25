---
id: ik-u11-forgalom-erlang
title: Forgalom, erlang, lebonyolított forgalom
unit: u11-forgalom
order: 1
tema: [ik-erlang]
minutes: 7
source: "Infokomm/01_Kidolgozas 10. fejezet, 03_Hibajegyzek H25, legacy képletgyűjtemény 14. téma"
---

A **forgalom** azt méri, átlagosan hány vonal (kiszolgáló, csatorna) foglalt egyszerre. Egysége az erlang (Erl): 1 Erl egy folyamatosan foglalt vonal. Kiszámolni egyszerű: hány hívás jön időegységenként, és átlagosan mennyi ideig tart egy.

A **felajánlott** forgalom az, amit az előfizetők szeretnének. Ha kevés a vonal, a hívások egy része elvész (blokkolódik), ezért a ténylegesen **lebonyolított** forgalom kisebb.

:::elmelet Képletek
$$A=\lambda\,h,\qquad \lambda=M\,\lambda_1$$

$$Y=A\,(1-P_B),\qquad a=\frac{Y}{N}$$

- $A$: felajánlott forgalom [Erl]
- $\lambda$: hívásintenzitás [hívás/s vagy hívás/óra]
- $h$: átlagos tartási idő [s vagy óra]
- $M$: előfizetők száma [1]
- $\lambda_1$: egy előfizető hívásintenzitása [hívás/óra]
- $Y$: lebonyolított forgalom [Erl]
- $P_B$: blokkolási valószínűség [1]
- $a$: egy kiszolgáló kihasználtsága [1]
- $N$: kiszolgálók (csatornák) száma [1]
:::

:::pelda 1200 hívás óránként
Óránként 1200 hívás érkezik, átlagosan 2,5 percesek.

1. Azonos időegységbe váltunk: $\lambda=1200/60=20$ hívás/perc.
2. $A=20\cdot2{,}5=50$ Erl.

Ha 64 vonal van és a blokkolás 0,84 %, akkor $Y=50\cdot(1-0{,}0084)\approx49{,}6$ Erl, egy vonal kihasználtsága $49{,}6/64\approx77{,}5\,\%$.
:::

:::figyelem Tipikus csapdák
- A $\lambda$ és a $h$ ugyanabban az időegységben legyen (hívás/óra és óra, vagy hívás/perc és perc).
- Visszafelé: $h=A/\lambda$, nem $A\cdot\lambda$. A lebonyolított forgalom nem tartási idő.
- A kihasználtság a **lebonyolított** forgalomból jön, nem a felajánlottból.
:::
