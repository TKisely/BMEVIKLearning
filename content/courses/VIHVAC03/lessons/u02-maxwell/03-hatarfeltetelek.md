---
id: emt-u02-hatarfeltetelek
title: "Határfeltételek közeghatáron"
unit: u02-maxwell
order: 3
tema: [emt-hatarfeltetel, emt-maxwell]
minutes: 7
source: "EMT gyakorlati tankönyv, 3. fejezet (Alapfogalmak és a Maxwell-egyenletek)"
---

Két közeg határán a tér ugrálhat, de nem akárhogy. A határfeltételek mondják meg, melyik komponens folytonos és melyik ugrik.

Levezetésük egyszerű: a Gauss-tételt egy lapos dobozra, az indukció- és gerjesztési törvényt egy keskeny hurokra alkalmazzuk, és a magasságot nullához tartatjuk. A lapos doboz a normális, a keskeny hurok a tangenciális komponensekről mond valamit.

:::elmelet Folytonossági feltételek
Az $\mathbf n$ normális az 1. közegből a 2. felé mutat.
$$\mathbf n\times(\mathbf E_2-\mathbf E_1)=\mathbf 0,\qquad\mathbf n\times(\mathbf H_2-\mathbf H_1)=\mathbf K,\qquad\mathbf n(\mathbf B_2-\mathbf B_1)=0,$$
$$\mathbf n(\mathbf D_2-\mathbf D_1)=\sigma,\qquad\mathbf n(\mathbf J_2-\mathbf J_1)=-\frac{\partial\sigma}{\partial t}.$$
:::

**Mindig folytonos:** a tangenciális $E$ és a normális $B$.
**Ugrik:** a normális $D$ felületi töltésnél ($\sigma$), a tangenciális $H$ felületi áramnál ($\mathbf K$).

:::pelda Fém felülete elektrosztatikában
A fém belsejében $\mathbf E=\mathbf 0$. A tangenciális $E$ folytonossága miatt a felületen kívül is $E_t=0$, vagyis a térerősség merőleges a fémre. A normális $D$ ugrása adja a felületi töltést: $\sigma=D_n=\varepsilon E_n$, ahol $\mathbf n$ a fémből kifelé mutat.
:::

:::figyelem A normális iránya
A képletek előjele attól függ, merre mutat $\mathbf n$. Itt mindig az 1. közegből a 2. felé. Ha a feladat fordítva definiálja, a jobb oldal előjelet vált.
:::

:::check emt-a-k-hatarfeltetel
