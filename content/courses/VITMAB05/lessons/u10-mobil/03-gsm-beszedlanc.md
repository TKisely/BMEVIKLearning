---
id: ik-u10-gsm-beszedlanc
title: GSM beszédlánc, időzítés, SMS
unit: u10-mobil
order: 3
tema: [ik-gsm]
minutes: 8
source: "Koma előadás 10, Infokomm/01_Kidolgozas 9. fejezet (beszédlánc, mgM_0, mgM_1, SMS), legacy képletgyűjtemény 12. és 16. téma"
---

A GSM a beszédet 8 kHz-cel, 13 bittel mintavételezi (104 kbit/s), majd a beszédkódoló 20 ms-os keretenként 260 bitre tömöríti. Ehhez hibavédő bitek jönnek, és a keret szétosztva (átlapolva, interleave) négy burstben megy át. Az átlapolás a csomós hibát szétszórt, javítható egyedi hibákká alakítja, de késleltetést okoz.

A beszéd végpontok közti késleltetése legfeljebb kb. 150 ms lehet, hogy a beszélgetés természetes maradjon.

:::elmelet Képletek
$$R_b=\frac{b_\text{keret}}{t_\text{keret}},\qquad T_\text{időrés}=\frac{T_\text{TDMA}}{8}=\frac{4{,}615\ \mathrm{ms}}{8}\approx577\ \mu\mathrm{s}$$

Késleltetés mobiltól mobilig (két rádiós szakasz):

$$t_\text{össz}=2\,\bigl(t_\text{keret}+t_\text{kód}+8\,T_\text{TDMA}\bigr)$$

Hosszú ékezetes SMS:

$$n_\text{rész}=\left\lceil\frac{n_\text{kar}}{67}\right\rceil$$

- $R_b$: bitsebesség [bit/s]
- $b_\text{keret}$: bitek száma beszédkeretenként [bit]
- $t_\text{keret}$: beszédkeret hossza, 20 ms [s]
- $T_\text{időrés}$: egy időrés hossza [s]
- $T_\text{TDMA}$: TDMA-keret hossza, 4,615 ms [s]
- $t_\text{össz}$: végpontok közti késleltetés [s]
- $t_\text{kód}$: beszédkódolás ideje, 1 ms [s]
- $n_\text{rész}$: SMS-részek száma [1], $n_\text{kar}$: karakterek száma [1]
:::

:::pelda Bitsebességek és késleltetés
1. Beszédkódoló: $260\ \mathrm{bit}/20\ \mathrm{ms}=13$ kbit/s.
2. Hibavédelemmel: $456\ \mathrm{bit}/20\ \mathrm{ms}=22{,}8$ kbit/s, ez 4 burst, burstönként 114 bit.
3. Késleltetés: $2\,(20+1+8\cdot4{,}615)=2\cdot57{,}92\approx115{,}8$ ms. Ez 150 ms alatt van, tehát elfogadható.
:::

:::figyelem Tipikus csapdák
- 140 bájtba 160 hétbites vagy 70 tizenhat bites (ékezetes) karakter fér. Összefűzött üzenetben részenként csak 67, így 160 ékezetes karakter **3** SMS.
- A GSM-vivő 8 időrésből áll, a 32 időrés az E1-é.
- A vivő rádiós bitsebessége 270,833 kbit/s, ezt az összes időrés használja együtt.
:::
