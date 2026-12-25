---
id: emt-u03-tukrozes
title: "A tükrözés módszere"
unit: u03-elektrosztatika
order: 4
tema: [emt-tukrozes, emt-ponttoltes, emt-vonaltoltes]
minutes: 9
source: "EMT gyakorlati tankönyv, 4. fejezet (Elektrosztatika, elméleti összefoglaló)"
---

Egy földelt fémsík fölött lévő töltés terét közvetlenül nehéz kiszámolni, mert a sík felületén ismeretlen töltés indukálódik. A trükk: a fémet elhagyjuk, és a vizsgált térrészen kívül olyan fiktív töltéseket veszünk fel, amelyek a valódiakkal együtt teljesítik a peremfeltételt (például a fémen $\varphi=$ állandó).

A Poisson egyenlet megoldása egyértelmű, ezért ha a peremfeltétel teljesül, a vizsgált térrészben ez a valódi tér. A tükörtöltések helyén (a fémben) a tér nem érdekel.

:::elmelet A legfontosabb tükrözések
- **Földelt fémsík:** a $h$ magasan lévő $Q$ tükörképe $h$ mélyen lévő $-Q$.
- **Két merőleges földelt sík (sarok):** három tükörtöltés, két $-Q$ a két síkra tükrözve és egy $+Q$ a sarokpontra tükrözve.
- **Földelt fémhenger és vonaltöltés:** a $d$ távolságban lévő $q$ tükörképe $-q$, a tengelytől $\delta=R^2/d$ távolságra.
- **Földelt fémgömb és ponttöltés:** $Q'=-QR/d$, a középponttól $\delta=R^2/d$ távolságra. Szigetelt, semleges gömbnél még egy $Q''=+QR/d$ kell a középpontba.
- **Kissugarú közelítés:** ha $R\le0{,}1\,d$, a gömb a középpontjába tett ponttöltéssel, a henger a tengelyébe tett vonaltöltéssel helyettesíthető.
:::

:::pelda Ponttöltés fémlap előtt
$Q=0{,}2$ nC töltés $h=2$ cm-re van egy nagy fémlaptól. A tükörtöltés $-Q$, a távolságuk $2h=4$ cm:
$$F=\frac{Q^2}{4\pi\varepsilon_0(2h)^2}=8{,}988\cdot10^9\cdot\frac{(0{,}2\cdot10^{-9})^2}{0{,}04^2}\approx2{,}25\cdot10^{-7}\text{ N},$$
a lap felé (vonzás). Általánosan $F=\frac{Q^2}{16\pi\varepsilon_0h^2}$.
:::

:::figyelem Távolság a tükörképig
A tükörtöltés a valóditól $2h$-ra van, nem $h$-ra. Ha $h$-val számolsz, négyszeres erőt kapsz.
:::

:::tipp Mikor lehet közelíteni?
Egy $R=50$ cm sugarú gömb felülete $1$ mm-ről nézve jó közelítéssel sík, tehát síkra tükrözhetünk. Egy $R=1$ cm-es gyűrű $10$ cm-ről majdnem pontszerű. Mindig nézd meg a számértékeket.
:::

:::check emt-es-tukor-sik-ero
:::check emt-es-40-2
