---
id: ik-u03-kodtavolsag
title: Hibavédő kódolás, kódtávolság, korlátok
unit: u03-kodolas
order: 3
tema: [ik-blokkkod]
minutes: 8
source: "Koma előadás 2, Infokomm/01_Kidolgozas 5. fejezet, 05_TMIT_Gyakorlatok gyak02 (5.5 Golay), legacy képletgyűjtemény 4. téma"
---

A hibavédő kódolás a tömörítés ellentéte: a $k$ bites üzenethez szándékosan plusz biteket adunk, így $n$ bites kódszó lesz belőle. A kódszavak ettől „távol kerülnek” egymástól, és ha egy kevés bit elromlik, érvénytelen szót kapunk.

A **Hamming-távolság** két szó eltérő bitjeinek száma. A kód erejét a legközelebbi két kódszó távolsága, a **kódtávolság** ($d_{\min}$) adja. Lineáris kódnál ez a legkisebb súlyú nem nulla kódszó súlya, vagyis elég az 1-eseket megszámolni.

:::elmelet Képletek
$$d_{\min}=\min_{c\ne0}w(c)$$

$$e_\text{jelez}=d_{\min}-1,\qquad t=\left\lfloor\frac{d_{\min}-1}{2}\right\rfloor$$

Hamming-korlát ($t$ hiba javításához elég szindróma kell):

$$\sum_{i=0}^{t}\binom{n}{i}\le2^{n-k}$$

Singleton-korlát:

$$n\ge d_{\min}+k-1$$

- $d_{\min}$: kódtávolság [1]
- $c$: kódszó, $w(c)$: a súlya, az 1-esek száma [1]
- $e_\text{jelez}$: biztosan jelezhető hibák száma [1]
- $t$: biztosan javítható hibák száma [1]
- $n$: kódszóhossz [bit], $k$: üzenethossz [bit]
- $\binom{n}{i}$: $i$ hibás hely kiválasztásainak száma [1]

Ha a Hamming-korlátban egyenlőség áll, a kód **perfekt**.
:::

:::pelda A Golay (23,12) kód
A kód 6 hibát biztosan jelez. Mennyit javít, és perfekt-e?

1. $d_{\min}-1=6$, tehát $d_{\min}=7$.
2. $t=\lfloor(7-1)/2\rfloor=3$ hibát javít.
3. Szindrómák száma: $2^{23-12}=2^{11}=2048$.
4. A 3 hibáig terjedő hibaminták: $1+23+253+1771=2048$. Egyenlőség áll, tehát a kód perfekt.

Ugyanígy a Hamming (7,4) kód: $1+7=2^3$, ez is perfekt.
:::

:::figyelem Tipikus csapdák
- A javítható hibák száma $\lfloor(d_{\min}-1)/2\rfloor$, nem $\lfloor d_{\min}/2\rfloor$. Páros $d_{\min}$-nél ez számít: $d_{\min}=4$ esetén 1 hiba javítható, nem 2.
- Fordítva: $t$ hiba jelzéséhez $d_{\min}\ge t+1$, javításához $d_{\min}\ge2t+1$ kell.
- A Singleton-korlát csak alsó korlát $n$-re. Ellenőrizni kell, hogy a kapott hosszal tényleg összeáll-e a kód.
:::
