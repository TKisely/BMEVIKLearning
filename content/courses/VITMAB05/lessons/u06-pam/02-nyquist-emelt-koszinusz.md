---
id: ik-u06-nyquist-emelt-koszinusz
title: Nyquist-feltétel és emelt koszinuszos spektrum
unit: u06-pam
order: 2
tema: [ik-isi, ik-pam]
minutes: 9
source: "Koma előadás 6 és 13, Infokomm/01_Kidolgozas 6. fejezet, 03_Hibajegyzek A17, 05_TMIT_Gyakorlatok G.5.2, legacy képletgyűjtemény 8. és 9. téma"
---

A csatorna aluláteresztő, ezért az impulzusok elkenődnek, és belelógnak a szomszéd időrésbe: ez a **szimbólumközti áthallás** (ISI). Nem az a cél, hogy az impulzus rövid legyen, hanem hogy a **mintavételi pillanatokban** a többi szimbólum értéke éppen nulla legyen.

A **Nyquist-feltétel** frekvenciatartományban: a spektrum $1/T$-enként eltolt másolatainak összege állandó. Az ideális négyszög spektrum ($\pm1/(2T)$-ig) ezt teljesíti, de nem megvalósítható. Az **emelt koszinuszos** spektrum lágyan, szimmetrikusan cseng le, és az $\alpha$ lekerekítési tényező szabja meg, mennyi többlet sávot használ.

:::elmelet Képletek
Alapsávi sávszélesség:

$$B=\frac{1+\alpha}{2T}=\frac{R_s(1+\alpha)}{2}$$

Lekerekítési tényező a lecsengő szakasz határaiból:

$$\alpha=\frac{f_2-f_1}{f_2+f_1},\qquad R_s=\frac1T=f_1+f_2$$

Modulált (sávátviteli) jelnél nincs 1/2-es szorzó:

$$B=R_s(1+\alpha)$$

- $B$: sávszélesség [Hz]
- $\alpha$: lekerekítési tényező (roll-off), $0\le\alpha\le1$ [1]
- $T$: szimbólumidő [s]
- $R_s$: jelzési sebesség [Bd]
- $f_1$, $f_2$: a lecsengő szakasz kezdete és vége [Hz]
:::

:::pelda Teljes lekerekítés
$T=833\ \mu\mathrm{s}$, a spektrum $H(f)=h_0T\cos^2(\pi fT/2)$, ha $\lvert f\rvert<1/T$.

1. Ez az $\alpha=1$-es emelt koszinusz: $\cos^2x+\cos^2(x-\pi/2)=1$, tehát a halmozott spektrum állandó, nincs ISI.
2. $B=(1+1)/(2T)=1/T=1200$ Hz.
3. Egy 1200 Hz-es aluláteresztő ezért nem okoz számottevő áthallást.
:::

:::figyelem Tipikus csapdák
- Alapsávban $B=R_s(1+\alpha)/2$, modulált jelnél $B=R_s(1+\alpha)$. Ha a feladat nem mondja meg, írd le, melyiket használod.
- Nagyobb $\alpha$: szélesebb sáv, de gyorsabban lecsengő impulzus és kisebb időzítési érzékenység.
- $\alpha=0$ esetén a sávszélesség a Nyquist-minimum $1/(2T)$, ez elvi határ.
:::
