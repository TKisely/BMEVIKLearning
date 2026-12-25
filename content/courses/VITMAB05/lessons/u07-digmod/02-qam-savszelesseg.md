---
id: ik-u07-qam-savszelesseg
title: QAM, bitsebesség és sávszélesség
unit: u07-digmod
order: 2
tema: [ik-qam, ik-psk]
minutes: 8
source: "Koma előadás 7, Infokomm/01_Kidolgozas 7. fejezet, 03_Hibajegyzek B7, B9, H11, legacy képletgyűjtemény 9. téma"
---

A QAM két, egymásra merőleges vivőt (koszinusz és szinusz, I és Q ág) modulál egyszerre. Egy szimbólum a síkon egy pont, a **konstelláció** pontjai közül. $M$ pont $\log_2M$ bitet visz: QPSK 2, 16-QAM 4, 64-QAM 6 bitet. A szomszédos pontok Gray-kódolással csak egy bitben térnek el, így egy szimbólumhiba általában csak egy bithibát okoz.

A sávszélességet a szimbólumsebesség szabja meg, nem a bitsebesség. Ezért több ponttal ugyanabban a sávban több bit fér el, cserébe a pontok közelebb kerülnek, és érzékenyebb lesz a rendszer.

:::elmelet Képletek
$$R_s=\frac{R_b}{\log_2M},\qquad B=(1+\alpha)\,R_s$$

Hibavédő kóddal ($[n,k]$) a hasznos bitsebesség:

$$R_{b,\text{nettó}}=R_s\log_2M\cdot\frac{k}{n}$$

- $R_s$: szimbólumsebesség [Bd]
- $R_b$: bitsebesség [bit/s]
- $M$: a konstelláció pontjainak száma [1]
- $B$: a modulált jel sávszélessége [Hz]
- $\alpha$: lekerekítési tényező [1]
- $R_{b,\text{nettó}}$: hasznos bitsebesség [bit/s]
- $k$: üzenetbitek száma kódszavanként, $n$: a kódszó hossza [bit]
:::

:::pelda 8-PSK, 150 Mbit/s, 72 MHz
Átvihető-e 150 Mbit/s 8-PSK-val egy 72 MHz-es sávban?

1. $R_s=150/\log_28=150/3=50$ MBd.
2. $B=50\,(1+\alpha)$ MHz.
3. $50(1+\alpha)\le72$, ha $\alpha\le0{,}44$. Tehát átvihető, ha a lekerekítés legfeljebb 0,44.
:::

:::figyelem Tipikus csapdák
- Modulált jelnél $B=R_s(1+\alpha)$, nincs 1/2-es szorzó. Visszafelé $R_s=B/(1+\alpha)$.
- A bit/szimbólum $\log_2M$. A „#QAM/4” csak 16-QAM-nél egyezik véletlenül.
- A kódolás a **nettó** sebességet csökkenti: nettó = bruttó $\cdot k/n$, nem fordítva.
:::
