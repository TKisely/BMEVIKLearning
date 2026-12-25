---
id: ik-u06-duobinaris
title: Duobináris átvitel prekódolással
unit: u06-pam
order: 5
tema: [ik-duobinaris, ik-isi]
minutes: 6
source: "Infokomm/01_Kidolgozas 6. fejezet (duobinary, ellenőrzött példa), legacy képletgyűjtemény 8. téma"
---

A duobináris átvitel nem küzd az áthallás ellen, hanem **szándékosan** engedi: minden minta a saját és az előző bit összege. Így a vonali jel háromszintű (0, 1, 2), és kisebb sávszélesség elég. Az ismert áthallást a vevő ki tudja venni.

Hogy egy hibás döntés ne terjedjen tovább, az adó **prekódolja** a biteket. Ezzel a dekódolás egyetlen lépés lesz: a vett szint paritása (mod 2) maga az adatbit.

:::elmelet Képletek
$$b_k=a_k\oplus b_{k-1},\qquad c_k=b_k+b_{k-1},\qquad a_k=c_k\bmod2$$

- $a_k$: az adatbit [1]
- $b_k$: a prekódolt bit, kezdetben $b_0=0$ [1]
- $\oplus$: modulo 2 összeadás (XOR)
- $c_k$: a vonali (vett) szimbólum, 0, 1 vagy 2 [1]
- $k$: a bit sorszáma [1]

Dekódolás: $c_k=1\to1$, $c_k=0$ vagy $2\to0$.
:::

:::pelda Adat: 1011001
1. Prekódolás ($b_0=0$): $b=1,1,0,1,1,1,0$.
2. Vonali jel ($c_k=b_k+b_{k-1}$): $1,2,1,1,2,2,1$.
3. Dekódolás mod 2: $1,0,1,1,0,0,1$. Ez az eredeti adat.
:::

:::figyelem Tipikus csapdák
- A $c_k$ összeg közönséges összeadás (0, 1, 2 lehet), nem XOR. Csak a $b_k$ számolásánál van XOR.
- Az első lépésnél ne felejtsd el a kezdeti $b_0=0$ értéket.
:::
