---
id: ik-u06-pam-bitsebesseg
title: PAM, szimbólumsebesség és bitsebesség
unit: u06-pam
order: 1
tema: [ik-pam]
minutes: 7
source: "Koma előadás 6, Infokomm/01_Kidolgozas 6. fejezet, 05_TMIT_Gyakorlatok P.5.2, legacy képletgyűjtemény 8. téma"
---

Alapsávi átvitelnél a biteket közvetlenül impulzusokkal visszük át, vivő nélkül. **PAM**-nál (impulzus-amplitúdó moduláció) minden $T$ időközönként egy elemi jelet küldünk, amelynek amplitúdója a szimbólumot hordozza. PAM-2-nél két szint van ($\pm1$), PAM-4-nél négy ($\pm1$, $\pm3$), így egy szimbólum két bitet visz.

Két sebességet kell megkülönböztetni: a **szimbólumsebességet** (baud, hány impulzus megy át másodpercenként) és a **bitsebességet** (bit/s). Több szinttel ugyanazon a sávon több bit megy át, de a szintek közelebb kerülnek egymáshoz, és a zaj könnyebben összekeveri őket.

:::elmelet Képletek
$$R_b=R_s\log_2M,\qquad R_s=\frac1T$$

Áthallásmentes jelzési sebesség, ha az elemi jel spektruma az $f_\text{fél}$ frekvenciánál a nullabeli érték felére esik, és arra szimmetrikus:

$$R_s=2f_\text{fél}$$

- $R_b$: bitsebesség [bit/s]
- $R_s$: jelzési (szimbólum) sebesség [Bd]
- $M$: szintszám [1]
- $T$: szimbólumidő [s]
- $f_\text{fél}$: ahol a spektrum a nullabeli érték felére esik [Hz]

Háromszög spektrumnál (szélessége $B$) $f_\text{fél}=B/2$, tehát $R_s=B$.
:::

:::pelda 833 µs-os szimbólumidő
$T=833\ \mu\mathrm{s}$. Mekkora a szimbólumsebesség, és mekkora a bitsebesség PAM-2 és PAM-4 esetén?

1. $R_s=1/T=1/833\ \mu\mathrm{s}\approx1200$ Bd.
2. PAM-2: $R_b=1200\cdot\log_22=1200$ bit/s.
3. PAM-4: $R_b=1200\cdot\log_24=2400$ bit/s.
:::

:::figyelem Tipikus csapdák
- A bit/szimbólum $\log_2M$, nem $M/4$ vagy más ökölszabály. 16 szintnél 4, 8 szintnél 3.
- A baud szimbólum/s, nem bit/s. A „100 kBaud/s” helytelen írásmód: helyesen 100 kBd.
:::
