---
id: emt-u04-pont-es-vonalforras
title: Pontforrás és vonalforrás
unit: u04-aramlasi
order: 2
tema: [emt-aramsuruseg, emt-foldelo]
minutes: 7
source: "EMT gyakorlati tankönyv, 5. fejezet (elméleti összefoglaló és kidolgozott feladatok)"
---

A legegyszerűbb áramlási tér egyetlen kis elektródából indul. Ha a forrás egy pont, az áram minden irányban egyformán szétterjed, mint a fény egy izzóból. Egy $r$ sugarú gömbön át mindig a teljes $I$ áram folyik, ezért az áramsűrűség a gömb felületével osztva adódik.

:::elmelet Pont- és vonalforrás végtelen homogén közegben
Pontforrás ($I$ áram, például mélyen elásott földelő gömb):
$$J_r=\frac{I}{4\pi r^2},\qquad E_r=\frac{I}{4\pi\sigma r^2},\qquad \varphi=\frac{I}{4\pi\sigma r}.$$
Vonalforrás (hosszegységenként $i$ áram):
$$E_r=\frac{i}{2\pi\sigma r},\qquad \varphi=\frac{i}{2\pi\sigma}\ln\frac{r_0}{r}.$$
:::

Ezek ugyanazok a képletek, mint az elektrosztatikában, csak $Q\to I$, $q\to i$ és $\varepsilon\to\sigma$.

:::pelda Mélyen elásott fémgömb potenciálja
Egy $r=10$ cm sugarú fémgömb mélyen a földben van ($\sigma_f=0{,}2$ S/m), $I=600$ A áramot vezetünk bele. A felszín messze van, a gömb pontforrás:
$$U=\frac{I}{4\pi\sigma_f r}=\frac{600}{4\pi\cdot0{,}2\cdot0{,}1}\approx2387\ \mathrm{V}.$$
:::

:::figyelem Csak a normális komponens halad át
Ha egy felületen átfolyó áramot kérdeznek, mindig $\int\mathbf{J}\,\mathrm{d}\mathbf{A}$ kell, vagyis a felület normálisával párhuzamos komponens. A felülettel párhuzamos rész nem halad át rajta. Egy pontforrás áramából egy végtelen sík pontosan a felét kapja.
:::

:::check emt-40-5-gomb-potencial
:::check emt-konz-3-2-korlap-aram
