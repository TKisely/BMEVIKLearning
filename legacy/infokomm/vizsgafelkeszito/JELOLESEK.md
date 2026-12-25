# Jelölésjegyzék

Fogalmanként egy jel az egész appban. A gépi forrás: `src/data/jelolesek.ts`. Az ellenőrzés: `npx vitest run src/data/jelolesek.test.ts`. A teszt hibát jelez, ha egy kerülendő írásmód előfordul, vagy ha egy jeltáblában ugyanaz a fogalom két jelet kap.

| Fogalom | Jel | Kerülendő | Megjegyzés |
|---|---|---|---|
| vett (bemeneti) jel frekvenciája, szuperheterodin vevő | $f_\mathrm{be}$ | $f_v$, $f$ | A tankönyv 9. fejezete $f_v$-t ír, de az appban az $f_v$ a vivőfrekvencia. |
| helyi oszcillátor frekvenciája | $f_\mathrm{LO}$ | $f_o$, $f_\mathrm{osc}$ | A tankönyvben $f_\text{osc}$. |
| középfrekvencia | $f_\mathrm{KF}$ | $f_{KF}$ | |
| vivőfrekvencia (moduláció) | $f_v$ | | |
| szakaszcsillapítás (antennanyereségekkel együtt) | $a_\mathrm{sz}$ | $a_{sz}$ | |
| effektív érték | $U_\mathrm{eff}$ | $U_\text{eff}$ | |
| átlagos kódszóhossz | $\bar L$ | $\bar l$ | |
| megengedett fázishiba | $\Delta\varphi_{\max}$ | $\Delta_{\max}$ | |
| szint decibelben | $L$ | $L_\text{dB}$ | |
| moduláló jel amplitúdója | $U_m$ | $A_m$, $A$ | Az $A$ a felajánlott forgalom. |
| bitsebesség | $R_b$ | $R$ | Az $R$ ellenállás vagy cellasugár. |
| szimbólumsebesség | $R_s$ | $r$ | |
| adó–vevő távolság | $r$ | $d$ | |
| keretfrekvencia (PCM, E1) | $f_0$ | $f_s$ | Az $f_s$ a mintavételi frekvencia. |
| csúcstényező | $C$ | $c$ | A $c$ a fénysebesség. |
| a vevő érzékenysége | $P_{R,\min}$ | $P_{\min}$ | A fading-feladatokban a $P_{\min}$, $P_{\max}$ az ingadozás szélső értéke, ez marad. |
| végpontok közti (teljes) késleltetés | $t_\text{össz}$ | $\tau$ | A $\tau$ a terjedési idő (Koma). |
| átlagteljesítmény | $P$ | $P_\text{átl}$ | |

Továbbra is többértelmű, a tárgy saját használata miatt: $k$, $n$, $N$, $M$, $B$, $R$, $\alpha$, $h$. Ezeknél mindig a jeltábla mondja meg, mit jelent az adott feladatban.
