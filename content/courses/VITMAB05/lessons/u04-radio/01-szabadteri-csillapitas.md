---
id: ik-u04-szabadteri-csillapitas
title: Szabadtéri csillapítás és teljesítménymérleg
unit: u04-radio
order: 1
tema: [ik-szabadter, ik-decibel]
minutes: 9
source: "Koma előadás 3, Infokomm/01_Kidolgozas 1. fejezet (GPS-recept), 03_Hibajegyzek D1, legacy képletgyűjtemény 5. téma"
---

Az izotróp antenna minden irányba egyformán sugároz, a teljesítmény egy egyre nagyobb gömbfelületen oszlik el. A vevőantenna ebből csak annyit fog fel, amennyi a hatásos felületére esik. A kettő együtt adja a **szabadtéri csillapítást**: a távolsággal és a frekvenciával is négyzetesen nő.

A **teljesítménymérleg** (link budget) decibelben egyszerű összeadás: adóteljesítmény plusz a két antennanyereség, mínusz a csillapítás és a veszteségek.

:::elmelet Képletek
$$\lambda=\frac cf,\qquad a_0=20\lg\frac{4\pi r}{\lambda}$$

$$P_R=P_T+G_T+G_R-a_0-L_k\quad[\mathrm{dBW}]$$

$$M_t=P_R-P_{R,\min}$$

- $\lambda$: hullámhossz [m], $c=3\cdot10^8$ m/s: fénysebesség, $f$: frekvencia [Hz]
- $a_0$: szabadtéri csillapítás izotróp antennák között [dB]
- $r$: távolság [m]
- $P_R$: vett teljesítmény [dBW], $P_T$: adóteljesítmény [dBW]
- $G_T$, $G_R$: az adó- és a vevőantenna nyeresége [dB]
- $L_k$: kábel- és csatlakozóveszteség [dB]
- $M_t$: tartalék (fading margin) [dB]
- $P_{R,\min}$: a vevő érzékenysége [dBW]

Kétszeres távolság vagy kétszeres frekvencia: $+6\ \mathrm{dB}$.
:::

:::pelda GPS-jel a földön
1,5 GHz, 20 000 km, az antennák nyeresége 13 dB és 3 dB, az adó 25 W. Mekkora a vett teljesítmény?

1. $\lambda=3\cdot10^8/1{,}5\cdot10^9=0{,}2$ m.
2. $a_0=20\lg\dfrac{4\pi\cdot2\cdot10^7}{0{,}2}=20\lg(1{,}257\cdot10^9)\approx182\ \mathrm{dB}$.
3. Szakaszcsillapítás a nyereségekkel: $182-13-3=166\ \mathrm{dB}$.
4. $P_T=10\lg25=14\ \mathrm{dBW}$, így $P_R=14-166=-152\ \mathrm{dBW}$.
5. Wattban: $10^{-15{,}2}\approx6{,}3\cdot10^{-16}\ \mathrm{W}$.
:::

:::figyelem Tipikus csapdák
- Mindig dBW-ben vagy dBm-ben számolj, és csak a végén válts vissza wattra. A fenti példára az egyik jegyzet $0{,}625\ \mathrm{nW}$-ot ad, ez hat nagyságrenddel elcsúszott.
- A képletben $r$ és $\lambda$ ugyanabban az egységben (méterben) legyen.
- A $P_{R,\min}$ a vevő érzékenysége. A fading feladatokban a $P_{\min}$ és $P_{\max}$ mást jelent: az ingadozás szélső értékeit.
:::
