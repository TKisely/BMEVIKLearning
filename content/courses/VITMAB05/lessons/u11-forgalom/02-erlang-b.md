---
id: ik-u11-erlang-b
title: Erlang-B méretezés
unit: u11-forgalom
order: 2
tema: [ik-erlang]
minutes: 9
source: "Infokomm/01_Kidolgozas 10. fejezet (rekurzió, ellenőrzött eredmények), 03_Hibajegyzek A9, B5, legacy képletgyűjtemény 14. téma"
---

Veszteséges rendszerben (telefonközpont, cella) ha minden vonal foglalt, az új hívás elvész. Az **Erlang-B** képlet megadja ennek valószínűségét adott forgalomnál és vonalszámnál. A méretezési feladat fordított: adott forgalomhoz és megengedett blokkoláshoz keressük a **legkisebb** vonalszámot.

Táblázat nélkül a rekurzió a legkényelmesebb: egy vonaltól indulva lépésenként növeled a vonalak számát, amíg a blokkolás a megengedett alá nem esik.

:::elmelet Képletek
$$P_B(A;N)=\frac{A^N/N!}{\displaystyle\sum_{k=0}^{N}A^k/k!}$$

Rekurzió (számológéphez):

$$P_B(0)=1,\qquad P_B(k)=\frac{A\,P_B(k-1)}{k+A\,P_B(k-1)}$$

Méretezés: a legkisebb $N$, amelyre $P_B(A;N)\le P_{B,\max}$.

Egy kiszolgálóra: $P_B=\dfrac{A}{1+A}$.

- $P_B$: blokkolási valószínűség [1]
- $A$: felajánlott forgalom [Erl]
- $N$: kiszolgálók száma [1]
- $k$: összegzési index, illetve a rekurzió lépése [1]
- $P_{B,\max}$: megengedett blokkolás [1]
:::

:::pelda 50 Erl, legfeljebb 1 %
1. Rekurzióval $N=63$-nál $P_B=1{,}09\,\%$, ez még több a megengedettnél.
2. $N=64$-nél $P_B=0{,}84\,\%\le1\,\%$.
3. Tehát **64 vonal** kell.

Kis feladat kézzel: $N=2$, $A=6$ esetén $P_B=\dfrac{36/2}{1+6+18}=\dfrac{18}{25}$.
:::

:::figyelem Tipikus csapdák
- Mindig számold ki $N-1$-re is, hogy tényleg a határon vagy-e. 166,7 Erl és 0,2 % esetén 197 vonalnál még 0,212 %, ezért **198** kell.
- A vonalszámot felfelé kerekíted (inkább egy vonallal több).
- Kis forgalomnál is érdemes ellenőrizni: 15 Erl és 0,1 % mellett 28 vonal elég, nem 29.
:::
