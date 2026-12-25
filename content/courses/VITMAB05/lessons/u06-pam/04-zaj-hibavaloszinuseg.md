---
id: ik-u06-zaj-hibavaloszinuseg
title: Additív zaj és döntési hiba
unit: u06-pam
order: 4
tema: [ik-pam, ik-zaj]
minutes: 7
source: "Koma előadás 6, Infokomm/01_Kidolgozas 6. fejezet, 05_TMIT_Gyakorlatok P.5.4, legacy képletgyűjtemény 8. téma"
---

ISI nélkül is hibázhat a vevő, mert a mintához Gauss-eloszlású zaj adódik. Hiba akkor van, ha a zaj nagyobb, mint a jelszint távolsága a döntési küszöbtől ($h_0$). A valószínűséget a standard normális eloszlásfüggvény adja, és csak a $h_0/\sigma$ aránytól függ.

Több szintnél a belső szintek két irányba is hibázhatnak, ezért nő a hibavalószínűség, és azonos $h_0$-hoz nagyobb átlagteljesítmény kell.

:::elmelet Képletek
$$P_e=2\,\frac{M-1}{M}\,\Phi\!\left(-\frac{h_0}{\sigma}\right)$$

Binárisan: $P_e=\Phi(-h_0/\sigma)$.

$\pm h_0$, $\pm3h_0$, … szintű, egyformán valószínű PAM-jel átlagteljesítménye ($1\ \Omega$-on):

$$P=h_0^2\,\frac{M^2-1}{3}$$

- $P_e$: hibavalószínűség, szimbólumonként [1]
- $M$: szintszám [1]
- $\Phi$: a standard normális eloszlásfüggvény
- $h_0$: a jelszint távolsága a döntési küszöbtől [V]
- $\sigma$: a zaj szórása (effektív értéke) [V]
- $P$: átlagteljesítmény [W]
:::

:::pelda h₀ = 1,2 V, σ = 0,3 V
1. $h_0/\sigma=4$.
2. Kétszintű jelnél $P_e=\Phi(-4)\approx3{,}2\cdot10^{-5}$.
3. Négy szintnél a szorzó $2\cdot3/4=1{,}5$, tehát 50 %-kal több hiba. Nyolc szintnél $2\cdot7/8=1{,}75$, 75 %-kal több.
4. Ugyanehhez a $h_0$-hoz négy szinten $(16-1)/3=5$-szörös teljesítmény kell (7 dB), nyolc szinten $(64-1)/3=21$-szeres (13 dB).
:::

:::figyelem Tipikus csapdák
- Két jelölés él: ha $\Phi$ a sima eloszlásfüggvény (előadás), akkor $\Phi(-h_0/\sigma)$. Ha a komplementer (TMIT gyakorlat), akkor ugyanez $\Phi(h_0/\sigma)$. A szám ugyanaz, de írd le, melyiket használod.
- Előbb mindig a $h_0/\sigma$ arányt számold ki, csak utána nézz táblázatba.
:::
