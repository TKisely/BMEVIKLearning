---
id: ik-u06-isi-szemabra
title: Áthallás a mintákban, szemábra
unit: u06-pam
order: 3
tema: [ik-isi, ik-pam]
minutes: 9
source: "Koma előadás 6 és 13 (1. példa), 05_TMIT_Gyakorlatok G.5.1, Infokomm/01_Kidolgozas 6. fejezet (recept), 03_Hibajegyzek H26, legacy képletgyűjtemény 8. téma"
---

Ha az elemi jel a következő mintavételi pillanatban sem nulla, a vett minta a saját szimbólum és az előző szimbólum „maradékának” összege. Kétszintű jelnél ez ritkán gond. Több szintnél a szintek közelebb vannak, ezért a szomszéd hatása átlökheti a mintát a döntési küszöbön.

A **szemábra** ezt mutatja meg: az egymásra rajzolt jelszakaszokban a „szem” függőleges nyitottsága a zajtartalék, a vízszintes az időzítési tűrés. Ha a szem bezárul, zaj nélkül is hibás a döntés.

:::elmelet Képletek
A $k$-adik minta egy szomszéddal:

$$y_k=h_0\,d_k+h_1\,d_{k-1}$$

A legkisebb szint mintája a legrosszabb szomszédokkal:

$$y_\text{legrosszabb}=h_0-(M-1)\big(\lvert h_{-1}\rvert+\lvert h_1\rvert\big)$$

Ha ez pozitív, a szem nyitva van. Négyszintű PAM döntési küszöbei: $0$ és $\pm2h_0$.

- $y_k$: a $k$-adik minta [V]
- $h_0$: az elemi jel értéke a saját mintavételi pillanatában [V]
- $h_1$, $h_{-1}$: az elemi jel értéke egy szimbólumidővel később, illetve korábban [V]
- $d_k$, $d_{k-1}$: az adatszimbólumok ($\pm1$, $\pm3$, …) [1]
- $M$: szintszám [1]
:::

:::pelda Utóhatás 0,15
Az elemi jel a saját szimbólumidejében 1,05, a következőben 0,15, utána 0.

1. **Két szint ($\pm1$):** a minták $\pm1{,}05\pm0{,}15$, azaz $\pm1{,}2$ és $\pm0{,}9$. Van ISI, de döntési hiba nincs.
2. **Négy szint ($\pm1$, $\pm3$):** legrosszabb eset, ha $-3$ után $+1$ jön: $1{,}05-3\cdot0{,}15=0{,}6>0$. Még jó, de a tartalék 1,05-ről 0,6-ra csökkent.
3. **Nyolc szint:** $1{,}05-7\cdot0{,}15=0$. A minta pontosan a küszöbre esik, zajtartalék nem marad, ez nem alkalmas.
:::

:::figyelem Tipikus csapdák
- Négyszintű jelnél a szomszéd legfeljebb $\pm3$, ezért a szorzó $M-1=3$, nem 4. Például $1{,}15-3\cdot0{,}25=0{,}4$.
- Nemcsak a nulla küszöböt kell nézni: a $\pm2h_0$ küszöbök felé is átlépheti a minta a határt ($+3$ szint lefelé, $+1$ szint felfelé).
- Az ISI megléte nem jelent hibát. A kérdés mindig az, hogy a legrosszabb eset a küszöb jó oldalán marad-e.
:::
