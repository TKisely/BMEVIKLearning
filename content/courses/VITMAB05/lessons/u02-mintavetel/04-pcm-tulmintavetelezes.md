---
id: ik-u02-pcm-tulmintavetelezes
title: PCM bitsebesség és túlmintavételezés
unit: u02-mintavetel
order: 4
tema: [ik-kvantalas, ik-mintavetel]
minutes: 6
source: "Infokomm/01_Kidolgozas 3. fejezet, 05_TMIT_Gyakorlatok G.1.2 és P.1.4, legacy képletgyűjtemény 2. és 15. téma"
---

A PCM (impulzuskód-moduláció) a mintavételezett és kvantált jel bitsorozata. A bitsebesség egyszerű szorzat: mintavételi frekvencia szorozva a mintánkénti bitszámmal. A telefonos beszéd az alappélda: a 300…3400 Hz-es sávot 4 kHz-re kerekítve 8 kHz-es mintavétel és 8 bit, ez 64 kbit/s.

Miért mintavételeznek mégis gyakran gyorsabban, mint kellene? A kvantálási zaj teljesítménye állandó, de $0\ldots f_s/2$-re terül szét. Ha a visszaállító szűrő csak a hasznos sávot engedi át, a zaj egy része kiesik.

:::elmelet Képletek
$$R_b=f_s\,n$$

A túlmintavételezés nyeresége a jel-zaj viszonyban:

$$\Delta\mathrm{SNR}=10\lg\frac{f_s}{2B_z}$$

- $R_b$: bitsebesség [bit/s]
- $f_s$: mintavételi frekvencia [Hz]
- $n$: bitszám mintánként [bit]
- $B_z$: a visszaállító szűrő sávszélessége [Hz]
- $\Delta\mathrm{SNR}$: a jel-zaj viszony javulása [dB]
:::

:::pelda Kétszeres mintavételi frekvencia
Két rendszer ugyanazzal a kvantálóval és 4 kHz-es visszaállító szűrővel dolgozik, az egyik $f_s=10$ kHz-cel, a másik $f_s=20$ kHz-cel. Mennyivel jobb a második jel-zaj viszonya?

1. Az első rendszerben a zaj $0\ldots5$ kHz-re terül, ebből 4 kHz jut át.
2. A másodikban a zaj $0\ldots10$ kHz-re terül, ebből is csak 4 kHz jut át.
3. Az arány $(20/8)/(10/8)=2$, vagyis $+3\ \mathrm{dB}$.

A hasznos jel szempontjából a két rendszer egyenértékű, a zaj szempontjából nem.
:::

:::figyelem Tipikus csapdák
- Egy bit $6{,}02\ \mathrm{dB}$-t ér, az $f_s$ duplázása csak $3\ \mathrm{dB}$-t. Négyszeres túlmintavételezés tehát ugyanannyit ad, mint egy plusz bit.
- GSM-ben a beszédet 13 bittel kvantálják: $8\ \mathrm{kHz}\cdot13=104\ \mathrm{kbit/s}$, ezt nyomja le a beszédkódoló 13 kbit/s-ra.
:::
