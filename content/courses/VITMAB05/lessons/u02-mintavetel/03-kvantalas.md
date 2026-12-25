---
id: ik-u02-kvantalas
title: Kvantálás és kvantálási jel-zaj viszony
unit: u02-mintavetel
order: 3
tema: [ik-kvantalas, ik-csucstenyezo]
minutes: 9
source: "Koma előadás 1 (SNR levezetése), Infokomm/01_Kidolgozas 3. fejezet, legacy képletgyűjtemény 2. téma"
---

A kvantáló minden mintát a legközelebbi szintre kerekít. $n$ bittel $2^n$ szint van, a lépcső $\Delta$. A kerekítési hiba legfeljebb $\Delta/2$, és egyenletes eloszlásúnak tekintjük, ezért zajként viselkedik: ez a **kvantálási zaj**.

A jel-zaj viszony három dolgon múlik: hány bit van (minden bit $6\ \mathrm{dB}$), milyen a jel alakja (a csúcstényező, mert a kvantálót a csúcsra méretezzük), és mennyire mintavételezünk túl (a zaj szélesebb sávra terül, a szűrő többet levág belőle).

:::elmelet Képletek
$$\Delta=\frac{U_{\max}-U_{\min}}{2^n},\qquad N_q=\frac{\Delta^2}{12}$$

A tárgy alapképlete (teljes kivezérlésnél):

$$\mathrm{SNR}=\frac{3}{C^2}\cdot\frac{f_s}{2B_z}\cdot2^{2n}$$

$$\mathrm{SNR}_\text{dB}=6{,}02\,n+10\lg\frac{3}{C^2}+10\lg\frac{f_s}{2B_z}$$

Szinusznál ($C=\sqrt2$) és $f_s=2B_z$ mellett: $6{,}02\,n+1{,}76$ dB. Háromszögjelnél ($C=\sqrt3$): $6{,}02\,n$ dB.

Szükséges bitszám (felfelé kerekítve):

$$n\ge\frac{\mathrm{SNR}_{\min}-10\lg\dfrac{3}{C^2}-10\lg\dfrac{f_s}{2B_z}}{6{,}02}$$

- $\Delta$: kvantálási lépcső [V]
- $U_{\max}$, $U_{\min}$: a kivezérlési tartomány határai [V]
- $n$: bitszám mintánként [bit]
- $N_q$: kvantálási zajteljesítmény $1\ \Omega$-on [W]
- $C$: a jel csúcstényezője [1]
- $f_s$: mintavételi frekvencia [Hz]
- $B_z$: a visszaállító szűrő sávszélessége [Hz]
- $\mathrm{SNR}_{\min}$: az előírt legkisebb jel-zaj viszony [dB]
:::

:::pelda Bitszám előírt jel-zaj viszonyhoz
Szinuszos, teljes kivezérlésű jelnél legalább $64\ \mathrm{dB}$ kell, $f_s=2B_z$. Hány bit kell?

1. $10\lg(3/C^2)=10\lg1{,}5=1{,}76$ dB, a túlmintavételezési tag 0.
2. $n\ge(64-1{,}76)/6{,}02=10{,}34$.
3. Felfelé kerekítve $n=11$ bit.

Ellenőrzés: 16 bittel $6{,}02\cdot16+1{,}76\approx98\ \mathrm{dB}$ jönne ki, ez a CD-minőség nagyságrendje.
:::

:::figyelem Tipikus csapdák
- A bitszámot **mindig felfelé** kerekíted: 10,34 bitből 11 lesz, nem 10.
- Ha dinamikatartomány is meg van adva, a legkisebb jelre is teljesülnie kell az SNR-nek: $\mathrm{SNR}_{\min}+D$-re méretezel.
- A legnagyobb kvantálási hiba $\Delta/2$, a zajteljesítmény $\Delta^2/12$. Ne keverd össze a kettőt.
:::
