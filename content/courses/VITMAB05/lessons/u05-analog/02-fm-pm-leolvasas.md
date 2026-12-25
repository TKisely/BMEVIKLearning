---
id: ik-u05-fm-pm-leolvasas
title: Szögmoduláció, FM vagy PM, leolvasás a képletből
unit: u05-analog
order: 2
tema: [ik-fm-pm]
minutes: 9
source: "Koma előadás 4 és 5, legacy képletgyűjtemény 7. téma (FM-jel leolvasása, FM vagy PM), 05_TMIT_Gyakorlatok P.4.4, G.4.4"
---

Szögmodulációnál az amplitúdó állandó, a fázis változik a moduláló jellel. Ha a **fázis** arányos a moduláló jellel, az **PM**. Ha a **frekvencia** arányos vele (a fázis tehát az integráljával), az **FM**. Egy szinuszos modulációjú jel képletéből minden fontos adat leolvasható, csak tudni kell, melyik szám mi.

:::elmelet Képletek
$$u(t)=U_v\cos\!\big(\omega_vt+\Phi_D\sin(\omega_mt)\big)$$

| a jelben | jelentése |
|---|---|
| a $\cos$ előtti szorzó | $U_v$ vivőamplitúdó |
| a $t$ szorzója kint | $\omega_v$, ebből $f_v=\omega_v/2\pi$ |
| a $\sin$ előtti szorzó | $\Phi_D$ fázislöket [rad] |
| a $t$ szorzója a $\sin$-ban | $\omega_m$, ebből $f_m=\omega_m/2\pi$ |

$$f_D=\Phi_D\,f_m,\qquad P=\frac{U_v^2}{2R}$$

FM-nél $f_D=k_f\,U_m$, PM-nél $\Phi_D=k_p\,U_m$.

- $U_v$: vivőamplitúdó [V], $f_v$: vivőfrekvencia [Hz]
- $\Phi_D$: fázislöket, modulációs index [rad]
- $f_m$: moduláló frekvencia [Hz], $U_m$: a moduláló jel amplitúdója [V]
- $f_D$: frekvencialöket [Hz]
- $k_f$: a frekvenciamodulátor meredeksége [Hz/V], $k_p$: a fázismodulátoré [rad/V]
- $P$: átlagteljesítmény [W], $R$: terhelő ellenállás [Ω]
:::

:::pelda Leolvasás
$u(t)=10\cos\!\big(2\pi\cdot10^8t+5\sin(2\pi\cdot10^3t)\big)$ V, $R=50\ \Omega$.

1. $U_v=10$ V, $f_v=100$ MHz, $\Phi_D=5$ rad, $f_m=1$ kHz.
2. $f_D=5\cdot1=5$ kHz, a pillanatnyi frekvencia 99,995 és 100,005 MHz között jár.
3. Carson-sávszélesség: $B=2(5+1)=12$ kHz.
4. Teljesítmény: $P=10^2/(2\cdot50)=1$ W, ez független a modulációtól.
:::

:::tipp FM vagy PM?
Hasonlítsd össze a fázistag alakját a moduláló jel alakjával. Ha ugyanolyan ($\cos\to\cos$), az PM. Ha az integrálja ($\cos\to\sin$), az FM. Például $3\cos(3\pi t+2)$ moduláló jelnél a $5\sin(3\pi t+2)$ fázistag FM-et jelent.
:::

:::figyelem Tipikus csapdák
- Amit a $\sin$ elé írnak, az mindig fázis (radián). Hertz csak $f_m$-mel szorozva lesz belőle.
- Ha a $t$ milliszekundumban van, a frekvencia kHz-ben jön ki: $\cos(1000\pi t)$ ms-ban 500 kHz.
- Ha $f_m$ nő: PM-nél $\Phi_D$ marad, $f_D$ nő. FM-nél $f_D$ marad, $\Phi_D$ csökken. Az amplitúdó és a teljesítmény egyiknél sem változik.
:::
