---
id: ik-u08-kep-adatmennyiseg
title: Képfrekvencia, felbontás, adatmennyiség
unit: u08-hang-kep
order: 4
tema: [ik-kep, ik-hang]
minutes: 6
source: "Koma előadás 8 (képalkotás), 05_TMIT_Gyakorlatok gyak07 összefoglaló, Infokomm/01_Kidolgozas 12. fejezet, 03_Hibajegyzek H14, legacy képletgyűjtemény 15. téma"
---

Csak annyit érdemes átvinni, amennyit az ember érzékel. A szem kb. 2 szögperc fényességkülönbséget és kb. 10 szögperc színkülönbséget bont fel, ezért a színinformáció kisebb felbontással is elég. Mozgásérzet 16…20 kép/s-tól van, villogásmentes kép 50…60 Hz-től.

A **váltott soros** (interlaced) letapogatás ezt használja ki: másodpercenként 50 félképet küld (páros, majd páratlan sorok), így nem villog, de csak 25 teljes kép sávszélessége kell.

:::elmelet Képletek
$$f_\text{kép}=\frac{f_\text{félkép}}{2}$$

Digitális jel bitsebessége: mintavételi frekvencia szorozva a bitszámmal, minden komponensre összeadva.

$$R_b=\sum_i f_{s,i}\,n$$

- $f_\text{kép}$: teljes kép/s [1/s]
- $f_\text{félkép}$: félkép/s [1/s]
- $R_b$: bitsebesség [bit/s]
- $f_{s,i}$: az $i$-edik komponens mintavételi frekvenciája [Hz]
- $n$: bitszám mintánként [bit]
:::

:::pelda Stúdió TV és CD
1. SDTV 4:2:2: a világosságjel 13,5 MHz-cel, a két színkülönbségi jel 6,75 MHz-cel mintavételezett, 10 bites mintákkal. $R_b=(13{,}5+2\cdot6{,}75)\cdot10=270$ Mbit/s.
2. CD: 44,1 kHz, 16 bit, két csatorna: $44{,}1\cdot16\cdot2\approx1{,}41$ Mbit/s.
3. Telefon: 8 kHz, 8 bit: 64 kbit/s.
:::

:::figyelem Tipikus csapdák
- A váltott soros letapogatás előnye nem az, hogy „fél kép fele idő alatt” megy át, hanem hogy **azonos sávszélesség mellett kétszeres** a villogási frekvencia (50 félkép/s a 25 kép/s helyett).
- A színkülönbségi jeleket kisebb mintavételi frekvenciával viszik, mert a szem színfelbontása rosszabb.
:::
