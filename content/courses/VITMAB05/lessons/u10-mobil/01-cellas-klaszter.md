---
id: ik-u10-cellas-klaszter
title: Cellák, klaszter, frekvencia-újrafelhasználás
unit: u10-mobil
order: 1
tema: [ik-cellas]
minutes: 7
source: "Koma előadás 10, Infokomm/01_Kidolgozas 9. fejezet, legacy képletgyűjtemény 12. téma"
---

Egy szolgáltatónak kevés frekvenciája van, de sok előfizetője. A megoldás a **cellás** rendszer: a területet hatszögletű cellákra osztjuk, és ugyanazt a vivőt távolabbi cellákban újra használjuk. $N$ szomszédos cella alkot egy **klasztert**, a klaszteren belül minden vivő pontosan egyszer szerepel, és a klasztereket ismételjük.

Kompromisszum: nagy $N$ esetén messzebb vannak az azonos vivőt használó (társcsatornás) cellák, kisebb az interferencia, de egy cellára kevesebb vivő jut. A gyakorlatban $N=7$ vagy $N=12$ jellemző. Szektorálással (három 120°-os antenna) kevesebb zavaró cella van, így kisebb $N$ is elég.

:::elmelet Képletek
Hézag nélkül ismételhető klaszterméret:

$$N=i^2+ij+j^2\qquad(N=1,3,4,7,9,12,\ldots)$$

Társcsatornás távolság:

$$D=R\sqrt{3N}$$

- $N$: klaszterméret (cella/klaszter) [1]
- $i$, $j$: lépésszám a két, egymással 60°-ot bezáró irányban [1]
- $D$: társcsatornás távolság [m]
- $R$: cellasugár [m]
:::

:::pelda N = 7
1. $i=2$, $j=1$: $N=4+2+1=7$. Ez megengedett klaszterméret.
2. $D=R\sqrt{21}\approx4{,}58R$.
3. 1 km-es cellasugárnál a legközelebbi azonos vivőjű cella kb. 4,6 km-re van.
:::

:::figyelem Tipikus csapdák
- Nem minden szám lehet klaszterméret: például 5, 6, 8 nem áll elő $i^2+ij+j^2$ alakban.
- Nagyobb $N$ jobb C/I, de kevesebb csatorna cellánként. A kérdés gyakran ennek a kettőnek a mérlegelése.
:::
