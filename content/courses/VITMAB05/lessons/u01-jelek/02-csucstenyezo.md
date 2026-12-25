---
id: ik-u01-csucstenyezo
title: Csúcstényező
unit: u01-jelek
order: 2
tema: [ik-csucstenyezo, ik-teljesitmeny]
minutes: 7
source: "Infokomm/05_TMIT_Gyakorlatok gyak00, legacy képletgyűjtemény 1. téma, Koma előadás 1"
---

A **csúcstényező** azt mondja meg, hányszor nagyobb a jel csúcsértéke az effektív értékénél. Az elektronikát (erősítő, kvantáló, A/D átalakító) a csúcsra kell méretezni, a hasznos teljesítményt viszont az effektív érték adja. Nagy csúcstényezőjű jelnél tehát sok tartalékot kell hagyni, és ez rontja a kihasználtságot.

Ez a szám később újra előkerül: a kvantálási jel-zaj viszonyban a $10\lg(3/C^2)$ tag, az AM-nél a hasznos teljesítmény aránya, a QAM-nél a PAPR.

:::elmelet Képletek
$$C=\frac{\hat x}{U_\mathrm{eff}}=\frac{\hat x}{\sqrt P}$$

Fejből tudandó értékek:

$$C_\text{szinusz}=\sqrt2,\qquad C_\text{négyszög}=1,\qquad C_\text{háromszög}=C_\text{fűrész}=\sqrt3$$

$N$ darab egyforma amplitúdójú, különböző frekvenciájú szinusz összegének legnagyobb lehetséges csúcstényezője (ha a csúcsok egyszerre jönnek):

$$C_{\max}=\sqrt{2N}$$

- $C$: csúcstényező [1]
- $\hat x$: a jel csúcsértéke, a legnagyobb abszolút értéke [V]
- $U_\mathrm{eff}$: effektív érték [V]
- $P$: átlagteljesítmény $1\ \Omega$-on [W]
- $N$: a szinuszok száma [1]

Decibelben: $20\lg C$ (szinusz: $3{,}01\ \mathrm{dB}$).
:::

:::pelda Három harmonikus összege
$x_1(t)=A(\cos\omega_0t+\cos2\omega_0t+\cos3\omega_0t)$. Mekkora a csúcstényező?

1. Csúcsérték: $t=0$-ban mindhárom koszinusz 1, így $\hat x=3A$.
2. Teljesítmény: különböző frekvenciák, tehát $P=3\cdot A^2/2=1{,}5A^2$, és $U_\mathrm{eff}=A\sqrt{1{,}5}$.
3. Csúcstényező: $C=3A/(A\sqrt{1{,}5})=\sqrt6\approx2{,}45$.

Ez éppen a $C_{\max}=\sqrt{2N}$ képlet $N=3$-ra, mert a három csúcs egyszerre jön.
:::

:::figyelem Tipikus csapdák
- A harmonikusokban gazdag jel csúcstényezője a **fázisoktól** függ. Ha a középső tag $\sin2\omega_0t$ lenne, a csúcsok nem esnének egybe, és a csúcstényező kisebb (numerikusan kb. 1,79).
- Két különböző frekvenciájú, egyforma amplitúdójú szinusz összegénél a csúcs $2A$, a teljesítmény $A^2$, a csúcstényező tehát $2$, nem $\sqrt2$.
- A $c$ betű a fénysebesség, ezért a csúcstényező jele itt nagy $C$.
:::
