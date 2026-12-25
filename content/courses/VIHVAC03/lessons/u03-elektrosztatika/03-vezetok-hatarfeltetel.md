---
id: emt-u03-vezetok-hatarfeltetel
title: "Vezetők elektrosztatikus térben, határfeltételek"
unit: u03-elektrosztatika
order: 3
tema: [emt-hatarfeltetel, emt-feluleti-toltes, emt-potencial]
minutes: 6
source: "EMT gyakorlati tankönyv, 4. fejezet (Elektrosztatika, elméleti összefoglaló)"
---

Ha egy fémet elektrosztatikus térbe teszünk, a szabad töltései addig rendeződnek át, amíg a belsejében a tér meg nem szűnik. Fémekben ez kb. $10^{-14}$ s alatt lezajlik (relaxációs idő), utána egyensúly van.

:::elmelet Határfeltételek elektrosztatikában
Az $\mathbf n$ normális az 1. közegből a 2. felé mutat:
$$E_{2t}=E_{1t},\qquad D_{2n}-D_{1n}=\sigma.$$
Potenciállal: $\varphi_2=\varphi_1$ a határon, és $-\varepsilon_2\frac{\partial\varphi_2}{\partial n}=-\varepsilon_1\frac{\partial\varphi_1}{\partial n}+\sigma$.
:::

## Fém egyensúlyban

- a fém belsejében $\mathbf E=\mathbf 0$, ezért a fém **ekvipotenciális** test,
- a felületén a térerősség **merőleges** a felületre ($E_t=0$),
- a töltés a **felületen** ül, sűrűsége $\sigma=D_n=\varepsilon E_n$, ahol $\mathbf n$ a fémből kifelé mutat.

Az eltolás vonalai mindig felületi töltésből indulnak vagy abban végződnek.

:::pelda Előjel a felületi töltésnél
Ha a fém felületén az eltolásvektor kifelé mutat, $D_n>0$, a felületi töltés pozitív. Ha az eltolásvektor a fém felé mutat (befelé jön), akkor $\sigma<0$.
:::

:::figyelem A fém is ekvipotenciális, nem csak a felülete
A potenciál a fém egész térfogatában ugyanannyi. Ezért lehet egy fémtestet egyetlen $\varphi_k$ potenciállal és $Q_k$ töltéssel jellemezni, erre épül a kapacitás és a tükrözés is.
:::

:::check emt-a-k-hatarfeltetel
