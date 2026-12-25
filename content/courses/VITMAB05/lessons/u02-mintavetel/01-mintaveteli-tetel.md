---
id: ik-u02-mintaveteli-tetel
title: A mintavételi tétel és az átlapolódás
unit: u02-mintavetel
order: 1
tema: [ik-mintavetel]
minutes: 8
source: "Koma előadás 1, Infokomm/01_Kidolgozas 2. fejezet, 05_TMIT_Gyakorlatok gyak01 (G.1.1, P.1.1), 03_Hibajegyzek H8"
---

Digitalizálás = **mintavételezés + kvantálás**. Mintavételkor a jelből $T=1/f_s$ időközönként veszünk egy értéket. A mintasorozat spektruma az eredeti spektrum $f_s$-enként ismétlődő másolataiból áll (ezek a „szellemképek”). Ha a másolatok nem csúsznak egymásra, egy aluláteresztő szűrő visszaállítja az eredeti jelet.

Ha a jel túl magas frekvenciájú összetevőt tartalmaz, annak egy másolata a hasznos sávba esik: ez az **átlapolódás** (aliasing). Ezért kell a mintavevő elé is szűrő.

:::elmelet Képletek
Aluláteresztő (0-tól induló) jelre:

$$f_s\ge2f_{\max}$$

Egy $f$ frekvenciájú összetevő képei mintavétel után:

$$f_\text{kép}=\lvert f-m f_s\rvert,\qquad m=0,1,2,\ldots$$

A $0\ldots f_s/2$ sávba eső kép hallatszik. A kimeneti szűrő csillapítását ($a$ dB esetén $10^{-a/20}$-szoros amplitúdó) a képre kell alkalmazni.

- $f_s$: mintavételi frekvencia [Hz]
- $f_{\max}$: a jel legnagyobb frekvenciája [Hz]
- $f$: a bemeneti összetevő frekvenciája [Hz]
- $f_\text{kép}$: az összetevő képének frekvenciája [Hz]
- $m$: egész szám [1]
- $a$: a kimeneti szűrő csillapítása a kép frekvenciáján [dB]
:::

:::pelda Szivárgás PCM-rendszerben
8 kHz-es PCM, a kimeneti szűrő zárósávja 40 dB, a bemenet 2 V amplitúdójú, 1,8 kHz-es szinusz. Mekkora a kimeneten a 6,2 kHz-es összetevő?

1. A mintavétel után a képek $m\cdot8\pm1{,}8$ kHz-en vannak: $6{,}2$, $9{,}8$, $14{,}2$, … kHz.
2. A 6,2 kHz-es kép ($8-1{,}8$) a zárósávba esik, a szűrő 40 dB-lel csillapítja: $10^{-40/20}=10^{-2}$.
3. Amplitúdó: $2\ \mathrm{V}\cdot10^{-2}=20\ \mathrm{mV}$.
:::

:::figyelem Tipikus csapdák
- Az $f_s=2f$ határeset **nem** biztosan elég: a minták beleeshetnek a szinusz nullhelyeibe. A tétel szigorúan $f_s>2f_{\max}$-ot kíván.
- Az álkép (alias) nagyobb is lehet, mint a valódi összetevő, ha a valódi a szűrő átmeneti sávjába esik, a kép viszont az áteresztősávba.
- Két összetevő képe egybe is eshet: 1 kHz és 3 kHz $f_s=4$ kHz mellett mindkettő 1 kHz-en jelenik meg, és összeadódnak.
:::
