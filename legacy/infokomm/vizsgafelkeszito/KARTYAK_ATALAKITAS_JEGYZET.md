# Tanulókártyák → app átalakítás: jelentések (2026-12-12)
131 kártya / kb. 438 lépés, src/data/kartyak/ka01–ka16.ts. A motor azóta pótolta: nagy Φ, |x|, \hat U / Û, 	ext{…} képletben; Erlang-B ≠ Erlang-C (utolsó jel eltérése nem elgépelés). A K086 a kidolgozásokhoz igazítva (handover: BTS, BSC, MSC).

## ka16 (13 kártya / 57 lépés)
- Motor: IMSI/TMSI/IMEI/MSISDN/FNR/IGMP/SIP/RTP nincs aliasban (szó szerint elfogadva); mondatszerű válasz term-lépésen nem megy át.
- K131: 2 kbit/s jelzési sebesség lépés saját kiegészítés. K127: „szünetben nem ad” egyszerűsítés (SID-keret). K123: gerinchálózati/dekódolási késleltetés nincs a kártyában. K128: HLR_beta lépés az ökölszabályból, a kártya nem kérdezi.
## ka14+ka15 (20 kártya / 63 lépés)
- Motor: Erlang-C elfogadva Erlang-B helyett (elgépelés-tűrés) → choice lett. '%' egységnél puszta 0,25 = 0,25 %. „48 USD” USD/nap-nál egységhiba.
- K105: 2016 vs kártya ≈2017. K104: kihasználtság a megengedett 0,1 %-kal, nem a tényleges 0,086 %-kal. K103: ≈14 vs pontos 13,5.
## ka05–ka07 (22 kártya / 75 lépés)
- Motor: nagy Φ képletben nem ismert (kis φ igen); |x| abszolútérték nem ismert (K033 G-vel); K038 q segédjel.
- Kerekítések: K031 987≈1000, K047 249,8≈250 kHz elfogadva. K034 h_R=1 m feltevés.
## ka11–ka13 (26 kártya / 75 lépés)
- Motor: \text{fej} képletben textfej-ként olvasva → L_fej írásmód.
- K86 ELLENTMONDÁS: kártya (2014.12.22 8c / Moodle 2020 Q8): β-BTS, β-BSC, β-MSC, β-VLR (+α-HLR VLR-váltáskor); f02_gsm.ts 2013/8 c szerint handovernél csak BTS, BSC, MSC. Agent: BTS/BSC/MSC kötelező, VLR/HLR nem hiba.
- K80/K90 „(H)” jelölés kihagyva. K84 27,56 2 %. K98 B_c csak summaryben.
## ka01–ka04 (25 kártya / 85 lépés)
- Motor: KaTeX \cline nincs (K025 CRC-osztás markdown-táblázat); mátrix/bitsorozat term-ként; \hat U → U kell; egység nélküli érték + „bit” egységhiba.
- Számbeli ellentmondás nincs.
## ka08–ka10 (25 kártya / 83 lépés)
- K062: a vett pontok nem csak elfordultak, ~1,27× erősítés is (fázishiba + erősítés). K060: „40 MBd” eredete nincs a kártyán. K067: 125/130 dB is elfogadva (agent bővítése).
