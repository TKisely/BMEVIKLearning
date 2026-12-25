---
id: ik-u03-szindroma
title: Generátormátrix, szindróma, javítás
unit: u03-kodolas
order: 4
tema: [ik-blokkkod]
minutes: 9
source: "Koma előadás 2 (lineáris blokk-kódok, kidolgozott példa), Infokomm/01_Kidolgozas 5. fejezet, legacy képletgyűjtemény 4. téma"
---

Lineáris kódnál két kódszó összege (mod 2, azaz XOR) is kódszó. A kódot ezért elég a **generátormátrixszal** megadni: a $k$ bites üzenetet megszorozzuk $G$-vel, és kijön az $n$ bites kódszó. Szisztematikus kódnál $G$ eleje egységmátrix, így a kódszó eleje maga az üzenet.

Dekódoláskor a vett szót a paritásellenőrző mátrix transzponáltjával szorozzuk: ez a **szindróma**. Kódszóra nulla, hibás szóra a hibamintától függ, a kódszótól nem. Egyetlen hibánál a szindróma $H^\mathrm{T}$ annyiadik sora, ahányadik bit hibás.

:::elmelet Képletek
$$c=u\,G,\qquad G=[\,I_k\mid B\,]\ \Rightarrow\ H^\mathrm{T}=\begin{bmatrix}B\\ I_{n-k}\end{bmatrix}$$

$$s=v\,H^\mathrm{T},\qquad c=v\oplus e$$

- $u$: üzenet ($k$ bit), $c$: kódszó ($n$ bit)
- $G$: generátormátrix ($k\times n$)
- $I_k$, $I_{n-k}$: egységmátrixok
- $B$: a paritásbitekhez tartozó rész ($k\times(n-k)$)
- $H$: paritásellenőrző mátrix
- $s$: szindróma ($n-k$ bit), $v$: vett szó, $e$: hibaminta
- $\oplus$: modulo 2 összeadás (XOR)
:::

:::pelda (5,2) kód dekódolása
$G$ sorai: 10110 és 01011. A vett szó $v=11001$.

1. $B$ sorai 110 és 011, ezért $H^\mathrm{T}$ sorai: 110, 011, 100, 010, 001.
2. Szindróma: $v$ 1-esei az 1., 2. és 5. helyen vannak, ezeket a sorokat adjuk össze: $110\oplus011\oplus001=100$.
3. A 100 a $H^\mathrm{T}$ 3. sora, tehát a 3. bit hibás: $e=00100$.
4. Javítás: $c=11001\oplus00100=11101$, az üzenet az első két bit: $u=11$.

Ellenőrzés: $11\cdot G=10110\oplus01011=11101$. Stimmel.
:::

:::figyelem Tipikus csapdák
- Ha $H^\mathrm{T}$-ban két egyforma sor van, az a két egyhiba ugyanazt a szindrómát adja, tehát nem különböztethető meg (nem javítható).
- Ha csak a kódszavak adottak: $k=\log_2(\text{kódszavak száma})$, és $k$ darab lineárisan független kódszó adja $G$ sorait.
- Minden művelet mod 2: $1+1=0$.
:::
