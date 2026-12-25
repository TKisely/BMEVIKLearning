---
id: ik-u03-entropia
title: Információ és entrópia
unit: u03-kodolas
order: 1
tema: [ik-forraskodolas]
minutes: 7
source: "Koma előadás 2, Infokomm/01_Kidolgozas 4. fejezet, 05_TMIT_Gyakorlatok gyak02 (5.3), legacy képletgyűjtemény 3. téma"
---

A forráskódolás célja, hogy az üzenetet **tömören**, de **veszteség nélkül** és **egyértelműen visszafejthetően** írjuk le. Ehhez tudni kell, mennyi információ van egy szimbólumban. A ritka esemény meglepőbb, ezért több információt hordoz: $I=-\log_2p$.

Az **entrópia** az átlagos információtartalom szimbólumonként. Ez az alsó korlát: egyetlen veszteségmentes kód átlagos kódszóhossza sem lehet kisebb nála.

:::elmelet Képletek
$$H=-\sum_ip_i\log_2p_i=\sum_ip_i\log_2\frac1{p_i}$$

$M$ egyformán valószínű kimenetnél (ez a legnagyobb lehetséges entrópia):

$$H=\log_2M$$

Fix hosszú kódhoz $\lceil\log_2M\rceil$ bit kell.

- $H$: entrópia [bit/szimbólum]
- $p_i$: az $i$-edik szimbólum valószínűsége [1]
- $M$: a lehetséges kimenetek száma [1]

Számológépen: $\log_2x=\lg x/\lg2$. A $p_i=0$ tag nullát ad.
:::

:::pelda Négy szimbólum
Valószínűségek: $0{,}5$, $0{,}25$, $0{,}15$, $0{,}1$. Mekkora az entrópia?

1. $0{,}5\cdot\log_2 2=0{,}5$
2. $0{,}25\cdot\log_2 4=0{,}5$
3. $0{,}15\cdot\log_2(1/0{,}15)=0{,}15\cdot2{,}737=0{,}411$
4. $0{,}1\cdot\log_2 10=0{,}1\cdot3{,}322=0{,}332$

Összesen $H\approx1{,}743$ bit/szimbólum. Egy fix hosszú kód 2 bitet használna, tehát van mit tömöríteni.
:::

:::figyelem Tipikus csapdák
- 32 szimbólumhoz 5 bit elég, 33-hoz már 6 kell: a $\log_2M$-et fix kódnál felfelé kerekíted.
- Az entrópia bit/szimbólumban van, nem bitben. Ha $N$ szimbólumot tárolsz, $N$-nel szorozni kell.
- Két szimbólumos forrásnál is lehet 1 bit/szimbólum alá menni, ha szimbólumpárokat kódolsz (lásd a Huffman-leckét).
:::
