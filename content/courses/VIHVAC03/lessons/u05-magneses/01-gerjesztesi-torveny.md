---
id: emt-u05-gerjesztesi-torveny
title: A gerjesztési törvény
unit: u05-magneses
order: 1
tema: [emt-gerjesztesi-torveny, emt-magneses-alapegyenletek]
minutes: 9
source: "EMT gyakorlati tankönyv, 6. fejezet (elméleti összefoglaló és kidolgozott feladatok)"
---

Időben állandó áramok időben állandó mágneses teret keltenek. Ha az elrendezés szimmetrikus, egyetlen körintegrállal megkapjuk a teret.

:::elmelet A stacionárius mágneses tér egyenletei
$$\operatorname{rot}\mathbf{H}=\mathbf{J},\qquad \operatorname{div}\mathbf{B}=0,\qquad \mathbf{B}=\mu\mathbf{H}\ \text{(lineáris közegben, általában } \mathbf{B}=\mu_0(\mathbf{H}+\mathbf{M})\text{)}.$$
Integrális alakban a gerjesztési (Ampère-) törvény és a fluxusmegmaradás:
$$\oint_L\mathbf{H}\,\mathrm{d}\mathbf{l}=\int_A\mathbf{J}\,\mathrm{d}\mathbf{A}=\Theta,\qquad \oint_A\mathbf{B}\,\mathrm{d}\mathbf{A}=0.$$
:::

A jobb oldalon a görbe által kifeszített felületen átfolyó áramok előjeles összege áll. Az előjelet a jobbkéz-szabály adja: ha a körüljárás irányában görbítjük az ujjainkat, a hüvelykujj mutatja a pozitív áramirányt. Mágneses töltés nincs, a $\mathbf{B}$ vonalai mindig önmagukba záródnak.

**Mikor használjuk?** Ha a szimmetria miatt tudjuk, hogy a tér nagysága egy görbe mentén állandó és a görbével párhuzamos (hengerszimmetria, toroid, hosszú szolenoid). Ilyenkor $\oint\mathbf{H}\,\mathrm{d}\mathbf{l}=H\cdot(\text{görbe hossza})$.

:::pelda Hengeres vezető belül és kívül
Egy $R$ sugarú hengeres vezetőben $I$ áram folyik egyenletesen. Egy $r$ sugarú kör belül csak az $r^2/R^2$ arányú részt zárja körül:
$$H=\frac{Ir}{2\pi R^2}\ (r<R),\qquad H=\frac{I}{2\pi r}\ (r>R).$$
$r=R/2$-nél a körülzárt áram $I/4$, így $B=\mu_0H=\dfrac{\mu_0I}{4\pi R}$.
:::

:::figyelem Mágnesezettség
$\mathbf{B}=\mu_0(\mathbf{H}+\mathbf{M})$ vektoriális összeg. Ha csak $H$ és $M$ nagyságát ismerjük, $B$ nagysága nem számolható ki.
:::

:::check emt-zh17op-a1-henger-belul
:::check emt-40-27-szolenoid-gerjesztes
:::check emt-zh17op-a3-magnesezettseg
