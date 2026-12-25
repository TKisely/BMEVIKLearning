---
id: emt-u05-biot-savart
title: A Biot-Savart-törvény és nevezetes terek
unit: u05-magneses
order: 2
tema: [emt-biot-savart, emt-gerjesztesi-torveny]
minutes: 9
source: "EMT gyakorlati tankönyv, 6. fejezet (elméleti összefoglaló és kidolgozott feladatok)"
---

Ha nincs olyan szimmetria, amelyre a gerjesztési törvény elég, az áramot elemi darabokra bontjuk, és mindegyik hatását összeadjuk.

:::elmelet A Biot-Savart-törvény
Egy $I$ áramú, $L$ görbe mentén futó vékony vezető tere homogén közegben:
$$\mathbf{H}(\mathbf{r})=\frac{I}{4\pi}\int_L\frac{\mathrm{d}\mathbf{l}'\times(\mathbf{r}-\mathbf{r}')}{|\mathbf{r}-\mathbf{r}'|^3},$$
ahol $\mathbf{r}'$ a vezető futó pontja, $\mathbf{r}$ a megfigyelési pont, $\mathrm{d}\mathbf{l}'$ a vezető áramirányú ívelemvektora.
:::

**Nevezetes elrendezések tere**
- Végtelen hosszú egyenes vezető: $H=\dfrac{I}{2\pi r}$, koncentrikus körök mentén.
- Körhurok középpontjában: $H=\dfrac{I}{2R}$. A tengelyen $h$ magasságban: $H=\dfrac{IR^2}{2(R^2+h^2)^{3/2}}$.
- Hosszú, sűrűn tekercselt szolenoid belsejében: $H=\dfrac{NI}{l}$, kívül közelítőleg nulla.
- Toroid belsejében: $H=\dfrac{NI}{2\pi r}$, kívül nulla.

:::pelda Körvezető középpontja
A körvezető minden darabja $R$ távolságra van a középponttól, és $\mathrm{d}\mathbf{l}$ merőleges a sugárra. Minden darab ugyanabba az irányba ad járulékot:
$$H=\frac{I}{4\pi R^2}\oint\mathrm{d}l=\frac{I}{4\pi R^2}\cdot2\pi R=\frac{I}{2R}.$$
$R=5$ cm és $H=10^3$ A/m esetén $I=2RH=100$ A.
:::

:::figyelem Ne keverd az egyenes vezetővel
A $H\cdot2\pi R=I$ összefüggés az egyenes vezető terét adja $R$ távolságban, nem a körvezető középpontjáét. Ezzel $314$ A jönne ki $100$ A helyett, egy gyűjteményben is így szerepel hibásan.
:::

:::check emt-40-26-korvezeto-aram
:::check emt-zh21-a3-lecher-ter
:::check emt-zh22-a5-biot-savart-felirasa
