import type { ComponentDetail } from "./types";

export const diodeDetails: Record<string, ComponentDetail> = {
  diode: {
    params: [
      {
        name: { en: "Repetitive peak reverse voltage", ro: "Tensiune inversă repetitivă maximă" },
        sym: "V_RRM",
        typical: { en: "100 V signal (1N4148), 20 V to 100 V Schottky, 50 V to 1000 V rectifier (1N4001 to 1N4007)", ro: "100 V la diodele de semnal (1N4148), între 20 V și 100 V la diodele Schottky, între 50 V și 1000 V la diodele redresoare (1N4001 ... 1N4007)" },
        why: {
          en: "In a bridge each diode blocks the transformer peak. In a half-wave rectifier with a capacitor it blocks about twice the peak. Take at least 2 times the worst case, because mains spikes add to it.",
          ro: "Într-un redresor în punte, fiecare diodă blocată suportă tensiunea de vârf a transformatorului. La redresorul monoalternanță cu condensator de filtrare, tensiunea inversă ajunge la circa dublul tensiunii de vârf. Se alege o valoare de cel puțin două ori mai mare decât cea din cazul cel mai defavorabil, deoarece peste ea se suprapun supratensiunile din rețea.",
        },
      },
      {
        name: { en: "Average forward current", ro: "Curent direct mediu" },
        sym: "I_F(AV)",
        typical: { en: "150 mA (1N4148), 1 A (1N4007, 1N5819), 3 A (1N5408, 1N5822)", ro: "150 ... 200 mA (1N4148, în funcție de producător), 1 A (1N4007, 1N5819), 3 A (1N5408, 1N5822)" },
        why: {
          en: "It is rated with a given lead length or copper area at a set temperature. A rectifier that charges a capacitor carries peaks 5 to 10 times the average, so keep the average at half the rating or less.",
          ro: "Valoarea din catalog este garantată pentru o anumită lungime a terminalelor sau o anumită suprafață de cupru și la o temperatură precizată. Dioda care încarcă un condensator de filtrare conduce în impulsuri de 5 până la 10 ori mai mari decât valoarea medie, de aceea curentul mediu nu trebuie să depășească jumătate din valoarea nominală.",
        },
      },
      {
        name: { en: "Non-repetitive peak surge current", ro: "Curent de șoc nerepetitiv" },
        sym: "I_FSM",
        typical: { en: "30 A (1N4007), 200 A (1N5408), for one half-sine of 8.3 ms or 10 ms", ro: "30 A (1N4007), 200 A (1N5408), pentru o singură semiperioadă sinusoidală de 8,3 ms sau 10 ms" },
        why: {
          en: "At switch-on an empty reservoir capacitor is a short circuit. Only the winding and wiring resistance limit the current, often to tens of amperes.",
          ro: "La conectarea alimentării, condensatorul de filtrare descărcat se comportă ca un scurtcircuit. Curentul este limitat numai de rezistența înfășurării și a conductoarelor și ajunge adesea la zeci de amperi.",
        },
      },
      {
        name: { en: "Forward voltage", ro: "Tensiune directă" },
        sym: "V_F",
        typical: { en: "≤ 1 V at 10 mA (1N4148), ≤ 1.1 V at 1 A (1N4007), ≤ 0.6 V at 1 A (1N5819)", ro: "≤ 1 V la 10 mA (1N4148), ≤ 1,1 V la 1 A (1N4007), ≤ 0,6 V la 1 A (1N5819)" },
        why: {
          en: "The loss is about V_F × I_avg. At 2 A a silicon rectifier loses about 2 W and a Schottky about 1 W. Read V_F at your current, not at 1 mA.",
          ro: "Puterea disipată este aproximativ V_F × I_med. La 2 A, o diodă redresoare din siliciu disipă circa 2 W, iar o diodă Schottky circa 1 W. Tensiunea V_F se citește din catalog la curentul real din circuit, nu la 1 mA.",
        },
      },
      {
        name: { en: "Reverse recovery time", ro: "Timp de revenire inversă" },
        sym: "t_rr",
        typical: { en: "4 ns (1N4148), about 2 µs (1N4007), 75 ns (UF4007), almost none for Schottky", ro: "4 ns (1N4148), circa 2 µs (1N4007), 75 ns (UF4007), practic zero la diodele Schottky" },
        why: {
          en: "When the voltage reverses, a PN diode conducts backwards for t_rr. At 100 kHz the period is 10 µs, so a 2 µs recovery wastes 20 % of it, heats the diode and makes noise.",
          ro: "La inversarea tensiunii, o diodă cu joncțiune pn continuă să conducă în sens invers pe durata t_rr. La 100 kHz perioada este de 10 µs, așa că o revenire de 2 µs ocupă 20 % din perioadă, încălzește dioda și produce perturbații.",
        },
      },
      {
        name: { en: "Reverse leakage current", ro: "Curent invers" },
        sym: "I_R",
        typical: { en: "25 nA at 20 V (1N4148), ≤ 5 µA (1N4007), ≤ 1 mA at 25 °C and ≤ 10 mA at 100 °C (1N5819)", ro: "25 nA la 20 V (1N4148), ≤ 5 µA (1N4007), ≤ 1 mA la 25 °C și ≤ 10 mA la 100 °C (1N5819)" },
        why: {
          en: "Schottky leakage rises about 10 times from 25 °C to 100 °C. Hot, it heats the diode further and can run away. It can also drain a battery through an OR-ing diode.",
          ro: "Curentul invers al unei diode Schottky crește de circa 10 ori între 25 °C și 100 °C. La temperatură mare, el încălzește suplimentar dioda și poate provoca ambalarea termică. Tot din cauza lui, o baterie se poate descărca printr-o diodă de separare (circuit SAU cu diode).",
        },
      },
      {
        name: { en: "Junction temperature and thermal resistance", ro: "Temperatura joncțiunii și rezistența termică" },
        sym: "T_j, R_thJA",
        typical: { en: "T_j max 150 °C to 175 °C, often 125 °C for Schottky; R_thJA tens of K/W, set by leads and copper", ro: "T_j max între 150 °C și 175 °C, adesea 125 °C la diodele Schottky; R_thJA de ordinul zecilor de K/W, determinată de terminale și de suprafața de cupru" },
        why: {
          en: "T_j = T_a + P × R_thJA. 1 W in 60 K/W at 50 °C ambient gives 110 °C. More copper under an SMD diode lowers R_thJA.",
          ro: "T_j = T_a + P × R_thJA. O putere de 1 W, cu o rezistență termică de 60 K/W și o temperatură ambiantă de 50 °C, duce joncțiunea la 110 °C. O suprafață de cupru mai mare sub o diodă SMD reduce R_thJA.",
        },
      },
      {
        name: { en: "Type and package", ro: "Tip și capsulă" },
        typical: { en: "Signal (DO-35, SOD-123), rectifier (DO-41, DO-201), Schottky (SMA, SMB), TVS rated in peak watts (400 W, 600 W)", ro: "De semnal (DO-35, SOD-123), redresoare (DO-41, DO-201), Schottky (SMA, SMB), TVS caracterizate prin puterea de vârf (400 W, 600 W)" },
        why: {
          en: "A TVS is rated for one pulse of 1 ms, not for steady current. Choose the type from the job first, then the package from the power.",
          ro: "Puterea unei diode TVS este garantată pentru un singur impuls de 1 ms, nu pentru funcționare în regim permanent. Mai întâi se alege tipul diodei după aplicație, apoi capsula după puterea disipată.",
        },
      },
    ],
    choose: [
      {
        title: { en: "Pick the type from the job", ro: "Alegerea tipului după aplicație" },
        text: {
          en: "50 Hz rectifier: silicon, 1N400x or 1N540x. Above about 20 kHz: Schottky below 100 V, ultrafast above. Signals and small relays: 1N4148. Spikes: a TVS.",
          ro: "Pentru redresoare la 50 Hz se folosesc diode din siliciu, 1N400x sau 1N540x. Peste circa 20 kHz se folosesc diode Schottky până la 100 V și diode ultrarapide peste această tensiune. Pentru semnale și relee mici este potrivită dioda 1N4148, iar pentru limitarea supratensiunilor, o diodă TVS.",
        },
      },
      {
        title: { en: "Set V_RRM with a margin", ro: "Stabilirea tensiunii inverse maxime, cu rezervă" },
        text: {
          en: "Take at least 2 times the highest reverse voltage. Rectified 230 V mains peaks at 325 V, so use 600 V or 1000 V parts.",
          ro: "V_RRM se alege de cel puțin două ori mai mare decât tensiunea inversă maximă din circuit. Tensiunea rețelei de 230 V, redresată, are vârful de 325 V, deci se folosesc diode de 600 V sau 1000 V.",
        },
      },
      {
        title: { en: "Size the average and the surge current", ro: "Dimensionarea după curentul mediu și curentul de șoc" },
        text: {
          en: "I_F(AV) should be at least twice the average current. I_FSM must exceed the inrush, about V_peak / R_winding at switch-on.",
          ro: "I_F(AV) trebuie să fie cel puțin dublul curentului mediu din circuit. I_FSM trebuie să depășească vârful de curent de la conectare, aproximativ V_vârf / R_înfășurare.",
        },
      },
      {
        title: { en: "Compute the loss and the junction temperature", ro: "Calculul puterii disipate și al temperaturii joncțiunii" },
        text: {
          en: "P ≈ V_F × I_avg, then T_j = T_a + P × R_thJA. Keep T_j at least 25 °C below its maximum.",
          ro: "Se calculează P ≈ V_F × I_med, apoi T_j = T_a + P × R_thJA. Temperatura joncțiunii trebuie să rămână cu cel puțin 25 °C sub valoarea maximă admisă.",
        },
      },
      {
        title: { en: "Check speed and leakage", ro: "Verificarea vitezei și a curentului invers" },
        text: {
          en: "In a switching circuit keep t_rr under about 5 % of the period. For a Schottky, read I_R at the highest temperature, not at 25 °C.",
          ro: "Într-un circuit în comutație, t_rr nu trebuie să depășească circa 5 % din perioadă. La o diodă Schottky, I_R se citește la temperatura maximă de lucru, nu la 25 °C.",
        },
      },
      {
        title: { en: "For protection, pick a TVS by its standoff voltage", ro: "Alegerea diodei TVS după tensiunea de lucru" },
        text: {
          en: "V_WM must be at least the highest normal voltage. The clamping voltage V_C must stay under what the protected part survives. An SMBJ5.0A on a 5 V line clamps at about 9.2 V.",
          ro: "V_WM trebuie să fie cel puțin egală cu tensiunea maximă de funcționare normală. Tensiunea de limitare V_C trebuie să rămână sub tensiunea pe care o suportă componenta protejată. O diodă SMBJ5.0A montată pe o linie de 5 V limitează tensiunea la circa 9,2 V.",
        },
      },
    ],
    example: {
      title: { en: "Bridge diodes for a 12 V AC, 2 A transformer supply", ro: "Diodele punții redresoare pentru o sursă cu transformator de 12 V c.a., 2 A" },
      given: [
        { en: "Transformer 230 V to 12 V rms, 2 A, secondary resistance about 0.5 Ω", ro: "Transformator 230 V / 12 V efectiv, 2 A, cu rezistența secundarului de circa 0,5 Ω" },
        { en: "Mains up to +10 %, 253 V", ro: "Tensiunea rețelei poate crește cu 10 %, până la 253 V" },
        { en: "Bridge rectifier with a 4700 µF reservoir capacitor", ro: "Redresor în punte cu condensator de filtrare de 4700 µF" },
        { en: "DC load 1.2 A", ro: "Curentul de sarcină în c.c.: 1,2 A" },
      ],
      steps: [
        { en: "Highest secondary peak: 12 × 1.1 × 1.414 = 18.7 V. A small transformer gives 10 to 15 % more with no load, about 21 V.", ro: "Tensiunea de vârf maximă din secundar: 12 × 1,1 × 1,414 = 18,7 V. Un transformator mic dă în gol cu 10 până la 15 % mai mult, deci circa 21 V." },
        { en: "Each blocking diode in a bridge sees about the peak, 21 V. Twice that plus room for spikes means 100 V is enough, but 1000 V parts cost the same, so take them.", ro: "Fiecare diodă blocată din punte suportă aproximativ tensiunea de vârf, 21 V. Cu o rezervă de cel puțin 2 ori și cu o marjă pentru supratensiuni, ar fi suficiente diode de 100 V, dar cele de 1000 V au același preț, de aceea se aleg acestea." },
        { en: "Each diode carries half the load: 0.6 A average, in short peaks of 3 to 5 A. A 1 A 1N4007 would run near its limit. A 3 A part runs at 20 % of its rating.", ro: "Fiecare diodă conduce jumătate din curentul de sarcină: 0,6 A în medie, în impulsuri scurte de 3 până la 5 A. O diodă 1N4007 de 1 A ar lucra aproape de limită, în timp ce o diodă de 3 A lucrează la 20 % din valoarea nominală." },
        { en: "Switch-on surge with the capacitor empty: I ≈ (18.7 − 2 × 1.0) / 0.5 = 33 A. That is over the 30 A I_FSM of the 1N4007. The 1N5408 takes 200 A, six times the inrush.", ro: "Curentul de șoc la conectare, cu condensatorul descărcat: I ≈ (18,7 − 2 × 1,0) / 0,5 = 33 A. Valoarea depășește I_FSM de 30 A al diodei 1N4007. Dioda 1N5408 suportă 200 A, de șase ori mai mult." },
        { en: "Loss: about 1 V × 0.6 A = 0.6 W per diode, 2.4 W for the bridge, somewhat more because of the peaks. Keep the leads short and solder them to wide copper, because the leads carry the heat away.", ro: "Puterea disipată: circa 1 V × 0,6 A = 0,6 W pe fiecare diodă, adică 2,4 W pe întreaga punte, ceva mai mult din cauza impulsurilor de curent. Terminalele se păstrează scurte și se lipesc pe suprafețe late de cupru, deoarece căldura se evacuează prin ele." },
      ],
      result: {
        en: "Four 1N5408 diodes (1000 V, 3 A, 200 A surge), or a ready 4 A bridge block. The bridge loses about 2.5 W, spread over four parts.",
        ro: "Se folosesc patru diode 1N5408 (1000 V, 3 A, 200 A curent de șoc) sau o punte redresoare integrată de 4 A. Puntea disipă circa 2,5 W, repartizați pe patru componente.",
      },
    },
    parts: [
      {
        part: "1N4148",
        kind: { en: "Fast signal diode, DO-35 glass (1N4148W in SOD-123)", ro: "Diodă rapidă de semnal, capsulă de sticlă DO-35 (1N4148W în SOD-123)" },
        specs: { en: "100 V, 150 mA, t_rr 4 ns, about 4 pF", ro: "100 V, 150 ... 200 mA în funcție de producător, t_rr 4 ns, circa 4 pF" },
        use: { en: "Logic, clamps, flyback for small relays", ro: "Circuite logice, limitatoare, diodă de regim liber pentru relee mici" },
      },
      {
        part: "1N4001 to 1N4007",
        kind: { en: "General rectifier, DO-41", ro: "Diodă redresoare de uz general, DO-41" },
        specs: { en: "50 V to 1000 V, 1 A, 30 A surge, ≤ 1.1 V at 1 A, slow", ro: "Între 50 V și 1000 V, 1 A, curent de șoc 30 A, ≤ 1,1 V la 1 A, lentă" },
        use: { en: "50 Hz rectifiers, polarity protection, relay flyback", ro: "Redresoare la 50 Hz, protecție la inversarea polarității, diodă de regim liber pentru relee" },
      },
      {
        part: "1N5400 to 1N5408",
        kind: { en: "Power rectifier, DO-201", ro: "Diodă redresoare de putere, DO-201" },
        specs: { en: "50 V to 1000 V, 3 A, 200 A surge, about 1 V at 3 A", ro: "Între 50 V și 1000 V, 3 A, curent de șoc 200 A, circa 1 V la 3 A" },
        use: { en: "Transformer supplies up to about 2 A", ro: "Surse cu transformator de până la circa 2 A" },
      },
      {
        part: "1N5819 / SS14",
        kind: { en: "Schottky, DO-41 axial / SMA", ro: "Diodă Schottky, axială DO-41 / SMA" },
        specs: { en: "40 V, 1 A, ≤ 0.6 V at 1 A, leakage up to mA when hot", ro: "40 V, 1 A, ≤ 0,6 V la 1 A, curent invers de ordinul mA la temperatură mare" },
        use: { en: "Low-voltage switching supplies, low-loss polarity protection", ro: "Surse în comutație de joasă tensiune, protecție la inversarea polarității cu pierderi mici" },
      },
      {
        part: "UF4007",
        kind: { en: "Ultrafast rectifier, DO-41", ro: "Diodă redresoare ultrarapidă, DO-41" },
        specs: { en: "1000 V, 1 A, t_rr 75 ns, ≤ 1.7 V at 1 A", ro: "1000 V, 1 A, t_rr 75 ns, ≤ 1,7 V la 1 A" },
        use: { en: "Snubbers and outputs of high-voltage switching supplies", ro: "Circuite snubber și redresoarele de ieșire ale surselor în comutație de înaltă tensiune" },
      },
      {
        part: "SMBJ series (P6KE axial)",
        kind: { en: "TVS diode, SMB (P6KE in DO-15)", ro: "Diodă TVS, SMB (P6KE în DO-15)" },
        specs: { en: "600 W for a 10/1000 µs pulse, standoff 5 V to 170 V, uni- or bidirectional", ro: "600 W pentru un impuls 10/1000 µs, tensiune de lucru între 5 V și 170 V, unidirecțională sau bidirecțională" },
        use: { en: "Clamping spikes on supply inputs and cable lines", ro: "Limitarea supratensiunilor pe intrările de alimentare și pe liniile conectate prin cablu" },
      },
    ],
    mistakes: [
      {
        wrong: { en: "Using a 1N4007 in a 100 kHz switching supply", ro: "Folosirea unei diode 1N4007 într-o sursă în comutație de 100 kHz" },
        right: { en: "It conducts backwards for about 2 µs every cycle and overheats. Use a Schottky or an ultrafast UF4007.", ro: "Dioda conduce în sens invers circa 2 µs în fiecare perioadă și se supraîncălzește. Se folosește o diodă Schottky sau o diodă ultrarapidă UF4007." },
      },
      {
        wrong: { en: "Choosing V_RRM equal to the calculated peak", ro: "Alegerea V_RRM egală cu tensiunea de vârf calculată" },
        right: { en: "Mains spikes and no-load voltage add to the peak. Take at least 2 times the worst case.", ro: "Supratensiunile din rețea și creșterea tensiunii la mersul în gol se adaugă la tensiunea de vârf. Se alege cel puțin dublul valorii din cazul cel mai defavorabil." },
      },
      {
        wrong: { en: "Putting a Schottky in a hot spot and reading its leakage at 25 °C", ro: "Montarea unei diode Schottky într-o zonă fierbinte, cu curentul invers citit la 25 °C" },
        right: { en: "At 100 °C it can leak 10 mA. Check I_R at the highest temperature, or use a P-MOSFET as the protection diode.", ro: "La 100 °C, curentul invers poate ajunge la 10 mA. I_R se verifică la temperatura maximă, iar ca protecție se poate folosi un tranzistor MOSFET cu canal P în locul diodei." },
      },
      {
        wrong: { en: "Forgetting the switch-on surge of a large reservoir capacitor", ro: "Neglijarea curentului de șoc la conectare al unui condensator de filtrare mare" },
        right: { en: "Compare V_peak / R_winding with I_FSM. If it is too high, take a larger diode or add an NTC inrush limiter.", ro: "Raportul V_vârf / R_înfășurare se compară cu I_FSM. Dacă este prea mare, se alege o diodă mai mare sau se adaugă un termistor NTC pentru limitarea curentului de pornire." },
      },
    ],
    lessons: [
      { slug: "diode-rectifier", section: "Inside a real diode" },
      { slug: "diode-rectifier", section: "The 0.7 V model" },
      { slug: "diode-rectifier", section: "The half-wave rectifier" },
      { slug: "diode-rectifier", section: "The bridge rectifier" },
      { slug: "rl-circuit", section: "Switching off and the flyback diode" },
      { slug: "relays-motors-speakers", section: "The relay" },
    ],
  },
  zener: {
    params: [
      {
        name: { en: "Zener voltage at the test current", ro: "Tensiunea Zener la curentul de test" },
        sym: "V_Z at I_ZT",
        typical: { en: "2.4 V to 75 V in E24 steps; ±5 % (C suffix) or ±2 % (B suffix); I_ZT 5 mA (BZX55), 49 mA (1N4733A)", ro: "Între 2,4 V și 75 V, în trepte din seria E24; ±5 % (sufix C) sau ±2 % (sufix B); I_ZT 5 mA (BZX55), 49 mA (1N4733A)" },
        why: {
          en: "V_Z is only guaranteed at I_ZT. A BZX55C5V1 can be anywhere from 4.85 V to 5.36 V, and at 1 mA it sits lower still.",
          ro: "V_Z este garantată numai la curentul I_ZT. O diodă BZX55C5V1 (toleranță ±5 %) poate avea orice tensiune între circa 4,85 V și 5,36 V, iar la 1 mA tensiunea este și mai mică.",
        },
      },
      {
        name: { en: "Total power dissipation", ro: "Puterea disipată totală" },
        sym: "P_tot",
        typical: { en: "0.25 W to 0.3 W (SOT-23), 0.5 W (DO-35 glass), 1 W (DO-41), 5 W (larger axial)", ro: "0,25 W ... 0,3 W (SOT-23), 0,5 W (sticlă DO-35), 1 W (DO-41), 5 W (capsule axiale mai mari)" },
        why: {
          en: "It sets the largest current: I_ZM ≈ P_tot / V_Z, about 196 mA for a 1 W, 5.1 V part (the 1N4733A datasheet gives a more conservative 178 mA). The rating assumes short leads at 25 °C, so use half of it.",
          ro: "Puterea determină curentul maxim: I_ZM ≈ P_tot / V_Z, adică circa 196 mA pentru o diodă de 1 W și 5,1 V (foaia de catalog a diodei 1N4733A indică o valoare mai prudentă, 178 mA). Valoarea din catalog presupune terminale scurte și 25 °C, de aceea în practică se folosește doar jumătate din ea.",
        },
      },
      {
        name: { en: "Dynamic resistance", ro: "Rezistență dinamică" },
        sym: "r_Z (Z_ZT, Z_ZK)",
        typical: { en: "1N4733A: 7 Ω at 49 mA, up to 550 Ω at 1 mA; worst for parts below 4.7 V", ro: "1N4733A: 7 Ω la 49 mA, până la 550 Ω la 1 mA; valorile cele mai mari apar la diodele sub 4,7 V" },
        why: {
          en: "It sets how much the output moves: ΔV = r_Z × ΔI. At low current and low V_Z the knee is soft, so a 3.3 V Zener at 1 mA regulates poorly.",
          ro: "Rezistența dinamică determină variația tensiunii de ieșire: ΔV = r_Z × ΔI. La curent mic și la tensiuni Zener mici, cotul caracteristicii este rotunjit, așa că o diodă Zener de 3,3 V la 1 mA stabilizează slab.",
        },
      },
      {
        name: { en: "Temperature coefficient", ro: "Coeficient de temperatură" },
        sym: "α_VZ, S_Z",
        typical: { en: "About −2 mV/°C at 3.3 V, near 0 at 5.1 V to 5.6 V, about +8 mV/°C at 12 V", ro: "Circa −2 mV/°C la 3,3 V, aproape zero între 5,1 V și 5,6 V, circa +8 mV/°C la 12 V" },
        why: {
          en: "Below about 5 V the Zener effect falls with heat, above it the avalanche effect rises. A 12 V part moves about 0.4 V over 50 °C.",
          ro: "Sub circa 5 V predomină efectul Zener, a cărui tensiune scade cu temperatura, iar peste această valoare predomină efectul de avalanșă, a cărui tensiune crește. La o diodă de 12 V, tensiunea variază cu circa 0,4 V la o creștere de 50 °C.",
        },
      },
      {
        name: { en: "Knee current", ro: "Curentul de cot" },
        sym: "I_ZK",
        typical: { en: "0.25 mA to 1 mA on the datasheet; design for 5 mA or about 10 % of I_ZT", ro: "0,25 mA ... 1 mA în foaia de catalog; la proiectare se ia 5 mA sau circa 10 % din I_ZT" },
        why: {
          en: "Below the knee the voltage falls away from V_Z. The series resistor must still give this current at the lowest input and the highest load.",
          ro: "Sub cot, tensiunea scade mult sub V_Z. Rezistorul serie trebuie să asigure acest curent și la tensiunea minimă de intrare, cu sarcina maximă.",
        },
      },
      {
        name: { en: "Reverse leakage current", ro: "Curent invers" },
        sym: "I_R at V_R",
        typical: { en: "1N4733A: ≤ 10 µA at 1 V; tens of µA already flow at 80 % of V_Z in low-voltage parts", ro: "1N4733A: ≤ 10 µA la 1 V; la diodele de tensiune mică apar zeci de µA încă de la 80 % din V_Z" },
        why: {
          en: "As a clamp on a sensor or ADC input, this current loads the source before the clamp should act. Through a 10 kΩ source, 50 µA gives a 0.5 V error.",
          ro: "Când dioda limitează tensiunea pe intrarea unui senzor sau a unui convertor analog-numeric, acest curent încarcă sursa înainte ca limitarea să fie necesară. Cu o sursă având rezistența internă de 10 kΩ, un curent de 50 µA produce o eroare de 0,5 V.",
        },
      },
      {
        name: { en: "Package", ro: "Capsulă" },
        typical: { en: "DO-35 glass (BZX55, BZX79), DO-41 (1N47xx), SOT-23 (BZX84), SOD-123 (MMSZ)", ro: "Sticlă DO-35 (BZX55, BZX79), DO-41 (1N47xx), SOT-23 (BZX84), SOD-123 (MMSZ)" },
        why: {
          en: "The heat leaves through the leads or the copper. An SMD Zener on a small pad gets only part of its rated power.",
          ro: "Căldura se evacuează prin terminale sau prin cuprul plăcii. O diodă Zener SMD lipită pe un pad mic poate disipa doar o parte din puterea nominală.",
        },
      },
    ],
    choose: [
      {
        title: { en: "Pick V_Z and its tolerance", ro: "Alegerea tensiunii Zener și a toleranței" },
        text: {
          en: "Take the range V_Z × (1 ± tolerance) and check both ends against the load. A 5.1 V, 5 % part gives 4.85 V to 5.36 V.",
          ro: "Se calculează intervalul V_Z × (1 ± toleranța) și se verifică dacă sarcina acceptă ambele capete. O diodă de 5,1 V cu toleranța de 5 % dă între 4,85 V și 5,36 V.",
        },
      },
      {
        title: { en: "Size the resistor at the lowest input", ro: "Dimensionarea rezistorului la tensiunea minimă de intrare" },
        text: {
          en: "R = (V_in,min − V_Z,max) / (I_L,max + I_Z,min), with I_Z,min about 5 mA. Round R down to an E24 value.",
          ro: "R = (V_in,min − V_Z,max) / (I_L,max + I_Z,min), cu I_Z,min de circa 5 mA. Valoarea obținută se rotunjește în jos la o valoare din seria E24.",
        },
      },
      {
        title: { en: "Compute the Zener power at the highest input with no load", ro: "Calculul puterii pe dioda Zener la tensiunea maximă de intrare, în gol" },
        text: {
          en: "With the load gone, all the current flows into the Zener: P_Z = V_Z × (V_in,max − V_Z) / R. Pick P_tot at least twice that.",
          ro: "Fără sarcină, tot curentul trece prin dioda Zener: P_Z = V_Z × (V_in,max − V_Z) / R. P_tot se alege de cel puțin două ori mai mare.",
        },
      },
      {
        title: { en: "Compute the resistor power", ro: "Calculul puterii pe rezistor" },
        text: {
          en: "P_R = (V_in,max − V_Z,min)² / R. Give it a margin of 2 as well.",
          ro: "P_R = (V_in,max − V_Z,min)² / R. Și pentru rezistor se alege o putere nominală de cel puțin două ori mai mare.",
        },
      },
      {
        title: { en: "Check the output change", ro: "Verificarea variației tensiunii de ieșire" },
        text: {
          en: "ΔV_out ≈ r_Z × ΔI_Z for load changes and r_Z / (R + r_Z) × ΔV_in for input changes. If that, plus the tolerance and temperature drift, is too much, a Zener is the wrong part.",
          ro: "La variația sarcinii, ΔV_ieș ≈ r_Z × ΔI_Z, iar la variația intrării, ΔV_ieș ≈ r_Z / (R + r_Z) × ΔV_in. Dacă aceste variații, adunate cu toleranța și cu deriva termică, sunt prea mari, dioda Zener nu este componenta potrivită.",
        },
      },
      {
        title: { en: "Use a TL431 when you need a reference", ro: "Folosirea unui TL431 ca referință de tensiune" },
        text: {
          en: "A TL431A holds 2.495 V within 1 % from 1 mA, with about 0.2 Ω dynamic resistance. Two resistors set any voltage up to 36 V.",
          ro: "Un TL431A menține 2,495 V cu o precizie de 1 % la un curent catodic de cel puțin circa 1 mA, cu o rezistență dinamică de circa 0,2 Ω. Cu două rezistoare se poate stabili orice tensiune până la 36 V.",
        },
      },
    ],
    example: {
      title: { en: "A 5.1 V supply for a small sensor from a 12 V rail", ro: "Alimentarea la 5,1 V a unui senzor mic de la o linie de 12 V" },
      given: [
        { en: "Input 12 V ±10 %: 10.8 V to 13.2 V", ro: "Tensiunea de intrare 12 V ±10 %: între 10,8 V și 13,2 V" },
        { en: "Sensor current 5 mA, 0 mA when it is unplugged", ro: "Curentul senzorului 5 mA, respectiv 0 mA când senzorul este deconectat" },
        { en: "BZX55C5V1: 4.85 V to 5.36 V, 0.5 W, r_Z up to about 60 Ω at 5 mA", ro: "BZX55C5V1: între 4,85 V și 5,36 V, 0,5 W, r_Z de până la circa 60 Ω la 5 mA" },
        { en: "Minimum Zener current 5 mA", ro: "Curentul Zener minim: 5 mA" },
      ],
      steps: [
        { en: "R = (10.8 − 5.36) / (0.005 + 0.005) = 5.44 / 0.010 = 544 Ω. Round down to 510 Ω, so the current only rises.", ro: "R = (10,8 − 5,36) / (0,005 + 0,005) = 5,44 / 0,010 = 544 Ω. Se rotunjește în jos la 510 Ω, astfel încât curentul să nu scadă sub valoarea calculată." },
        { en: "Check at the lowest input: I = 5.44 / 510 = 10.7 mA. The sensor takes 5 mA, so 5.7 mA is left for the Zener.", ro: "Verificarea la tensiunea minimă de intrare: I = 5,44 / 510 = 10,7 mA. Senzorul consumă 5 mA, deci prin dioda Zener rămân 5,7 mA." },
        { en: "Worst Zener current, 13.2 V and no sensor: I = (13.2 − 4.85) / 510 = 16.4 mA. P_Z ≤ 5.36 V × 16.4 mA = 0.088 W, under a fifth of 0.5 W.", ro: "Curentul Zener în cazul cel mai defavorabil, la 13,2 V și fără senzor: I = (13,2 − 4,85) / 510 = 16,4 mA. P_Z ≤ 5,36 V × 16,4 mA = 0,088 W, sub o cincime din 0,5 W." },
        { en: "Resistor power: P_R = 8.35² / 510 = 0.137 W. A 0.25 W part gives a margin of only 1.8, so take 0.5 W.", ro: "Puterea pe rezistor: P_R = 8,35² / 510 = 0,137 W. Un rezistor de 0,25 W ar avea o rezervă de numai 1,8, de aceea se alege unul de 0,5 W." },
        { en: "Input change from 10.8 V to 13.2 V with the sensor on: ΔV_out = 2.4 × 60 / (510 + 60) = 0.25 V.", ro: "La variația intrării între 10,8 V și 13,2 V, cu senzorul conectat: ΔV_ieș = 2,4 × 60 / (510 + 60) = 0,25 V." },
        { en: "Load step from 5 mA to 0: the output resistance is R ∥ r_Z = 510 ∥ 60 ≈ 54 Ω, so the output rises about 54 × 0.005 = 0.27 V.", ro: "La saltul sarcinii de la 5 mA la 0, rezistența de ieșire este R ∥ r_Z = 510 ∥ 60 ≈ 54 Ω, deci tensiunea de ieșire crește cu circa 54 × 0,005 = 0,27 V." },
      ],
      result: {
        en: "A BZX55C5V1 with a 510 Ω, 0.5 W resistor. With the sensor on, the output stays between about 4.85 V and 5.65 V. If the sensor needs ±2 %, use a TL431 instead.",
        ro: "Se folosește o diodă BZX55C5V1 cu un rezistor de 510 Ω, 0,5 W. Cu senzorul conectat, tensiunea de ieșire rămâne între circa 4,85 V și 5,65 V. Dacă senzorul cere o precizie de ±2 %, se folosește în locul diodei un TL431.",
      },
    },
    parts: [
      {
        part: "BZX55C / BZX79C",
        kind: { en: "Small-signal Zener, DO-35 glass", ro: "Diodă Zener de mică putere, capsulă de sticlă DO-35" },
        specs: { en: "0.5 W, 2.4 V to 75 V, ±5 % (BZX79B: ±2 %), I_ZT 5 mA", ro: "0,5 W, între 2,4 V și 75 V, ±5 % (BZX79B: ±2 %), I_ZT 5 mA" },
        use: { en: "Clamps on inputs, small regulators, gate protection", ro: "Limitarea tensiunii pe intrări, stabilizatoare de mică putere, protecția grilei tranzistoarelor MOSFET" },
      },
      {
        part: "BZX84C",
        kind: { en: "Zener, SMD SOT-23", ro: "Diodă Zener SMD, SOT-23" },
        specs: { en: "0.25 W to 0.3 W, 2.4 V to 75 V, ±5 %", ro: "0,25 W ... 0,3 W, între 2,4 V și 75 V, ±5 %" },
        use: { en: "Input clamps and level shifts on SMD boards", ro: "Limitarea tensiunii pe intrări și translatarea nivelului pe plăci SMD" },
      },
      {
        part: "1N4728A to 1N4764A",
        kind: { en: "Power Zener, DO-41", ro: "Diodă Zener de putere, DO-41" },
        specs: { en: "1 W, 3.3 V to 100 V, ±5 %; 1N4733A: 5.1 V, 7 Ω at 49 mA", ro: "1 W, între 3,3 V și 100 V, ±5 %; 1N4733A: 5,1 V, 7 Ω la 49 mA" },
        use: { en: "Shunt regulators with tens of mA, overvoltage clamps", ro: "Stabilizatoare paralel pentru zeci de mA, protecție la supratensiune" },
      },
      {
        part: "TL431",
        kind: { en: "Adjustable shunt reference, TO-92, SOT-23, SO-8", ro: "Referință de tensiune paralel reglabilă, TO-92, SOT-23, SO-8" },
        specs: { en: "2.495 V to 36 V, ±0.5 %, ±1 % or ±2 %, 1 mA to 100 mA, 0.2 Ω", ro: "Între 2,495 V și 36 V, ±0,5 %, ±1 % sau ±2 %, între 1 mA și 100 mA, 0,2 Ω" },
        use: { en: "Precise references, feedback in switching supplies, battery monitors", ro: "Referințe de precizie, bucla de reacție a surselor în comutație, supravegherea bateriilor" },
      },
    ],
    mistakes: [
      {
        wrong: { en: "Connecting a Zener straight across a supply", ro: "Conectarea unei diode Zener direct la bornele sursei" },
        right: { en: "Nothing limits the current and it burns. Always put a series resistor or a current limit before it.", ro: "Curentul nu mai este limitat de nimic și dioda se distruge. În serie cu dioda se montează întotdeauna un rezistor sau un limitator de curent." },
      },
      {
        wrong: { en: "Sizing the resistor at the nominal input", ro: "Dimensionarea rezistorului la tensiunea nominală de intrare" },
        right: { en: "At the lowest input the Zener current falls below the knee and the output sags. Size R at V_in,min and I_L,max.", ro: "La tensiunea minimă de intrare, curentul Zener coboară sub cot și tensiunea de ieșire scade. R se dimensionează pentru V_in,min și I_L,max." },
      },
      {
        wrong: { en: "Computing the Zener power with the load connected", ro: "Calculul puterii pe dioda Zener cu sarcina conectată" },
        right: { en: "When the load is unplugged, the Zener takes the whole current. Compute P_Z at V_in,max with no load.", ro: "Când sarcina este deconectată, tot curentul trece prin dioda Zener. P_Z se calculează la V_in,max, fără sarcină." },
      },
      {
        wrong: { en: "Using a 3.3 V Zener as an ADC reference", ro: "Folosirea unei diode Zener de 3,3 V ca referință pentru convertorul analog-numeric" },
        right: { en: "It has 5 % tolerance, hundreds of ohms at low current and drifts with heat. Use a TL431 or a dedicated reference.", ro: "Dioda are toleranța de 5 %, o rezistență dinamică de sute de ohmi la curent mic și o derivă termică însemnată. Se folosește un TL431 sau un circuit integrat de referință." },
      },
    ],
    lessons: [
      { slug: "zener-led", section: "Breakdown in reverse" },
      { slug: "zener-led", section: "Inside the Zener diode" },
      { slug: "zener-led", section: "The shunt regulator" },
      { slug: "zener-led", section: "Sizing the series resistor" },
      { slug: "relays-motors-speakers", section: "The relay" },
    ],
  },
  led: {
    params: [
      {
        name: { en: "Forward voltage", ro: "Tensiune directă" },
        sym: "V_F",
        typical: { en: "At 20 mA: red 1.8 V to 2.4 V, yellow and yellow-green 2.0 V to 2.5 V, blue, white and true green 2.8 V to 3.6 V", ro: "La 20 mA: roșu între 1,8 V și 2,4 V, galben și galben-verde între 2,0 V și 2,5 V, albastru, alb și verde pur între 2,8 V și 3,6 V" },
        why: {
          en: "The datasheet gives a typical and a maximum, often 0.4 V to 0.6 V apart. On a 3.3 V supply a white LED at 3.2 V leaves 0.1 V for the resistor, so the current is out of control.",
          ro: "Foaia de catalog indică o valoare tipică și una maximă, între care sunt adesea 0,4 V până la 0,6 V. La o alimentare de 3,3 V, un LED alb cu 3,2 V lasă pe rezistor doar 0,1 V, iar curentul nu mai poate fi stabilit precis.",
        },
      },
      {
        name: { en: "Forward current, rated and absolute maximum", ro: "Curent direct nominal și maxim absolut" },
        sym: "I_F, I_FP",
        typical: { en: "Indicators: 20 mA test current, 25 mA to 30 mA DC max, 100 mA pulsed at 10 % duty; power LEDs 350 mA to 2 A", ro: "LED-uri indicatoare: curent de test 20 mA, maximum 25 mA ... 30 mA în c.c., 100 mA în impulsuri cu factor de umplere 10 %; LED-uri de putere: între 350 mA și 2 A" },
        why: {
          en: "20 mA is where the datasheet measures, not where you must run. A modern red or green indicator is clearly visible at 2 mA to 5 mA.",
          ro: "Valoarea de 20 mA este curentul la care se fac măsurătorile din catalog, nu curentul de funcționare obligatoriu. Un LED indicator modern, roșu sau verde, se vede clar la 2 mA până la 5 mA.",
        },
      },
      {
        name: { en: "Luminous intensity and luminous flux", ro: "Intensitate luminoasă și flux luminos" },
        sym: "I_V (mcd), Φ_V (lm)",
        typical: { en: "Indicators 10 mcd to 20 000 mcd at 20 mA; white power LEDs 100 lm to 500 lm; sorted into bins about 1.5 to 2 times apart", ro: "LED-uri indicatoare: între 10 mcd și 20 000 mcd la 20 mA; LED-uri albe de putere: între 100 lm și 500 lm; sortate pe clase (binning), cu un raport de circa 1,5 până la 2 între clase vecine" },
        why: {
          en: "Two LEDs of the same part number from different bins can differ 2 times in brightness. In a row of indicators, order one bin or buy from one reel.",
          ro: "Două LED-uri cu același cod, dar din clase diferite, pot avea luminozități care diferă de două ori. Pentru un șir de indicatoare se comandă o singură clasă sau se folosesc LED-uri de pe aceeași rolă.",
        },
      },
      {
        name: { en: "Viewing angle", ro: "Unghi de emisie" },
        sym: "2θ½",
        typical: { en: "15° to 30° for 5 mm clear lenses, 60° diffused, 120° to 140° for SMD chips", ro: "15° ... 30° la LED-urile de 5 mm cu lentilă transparentă, 60° la cele cu lentilă difuză, 120° ... 140° la LED-urile SMD" },
        why: {
          en: "mcd is measured on the axis. The same light in a cone half as wide gives about 4 times the mcd, so compare intensity only at the same angle.",
          ro: "Intensitatea luminoasă în mcd se măsoară pe axă. Același flux concentrat într-un con de două ori mai îngust dă o intensitate de circa 4 ori mai mare, de aceea intensitățile se compară numai la același unghi de emisie.",
        },
      },
      {
        name: { en: "Dominant and peak wavelength", ro: "Lungime de undă dominantă și lungime de undă de vârf" },
        sym: "λ_d, λ_p",
        typical: { en: "Red 620 nm to 630 nm, amber 590 nm, green 525 nm (InGaN) or 570 nm (GaP), blue 465 nm to 470 nm, IR 850 nm or 940 nm", ro: "Roșu 620 nm ... 630 nm, chihlimbar 590 nm, verde 525 nm (InGaN) sau 570 nm (GaP), albastru 465 nm ... 470 nm, infraroșu 850 nm sau 940 nm" },
        why: {
          en: "The eye sees a few nm of difference in green and yellow. An IR LED must match its receiver: a 940 nm module sees an 850 nm LED noticeably less well.",
          ro: "În zona verde și galbenă, ochiul sesizează diferențe de câțiva nm. Un LED IR trebuie ales după receptor: un modul de 940 nm detectează sensibil mai slab lumina unui LED de 850 nm.",
        },
      },
      {
        name: { en: "Reverse voltage", ro: "Tensiune inversă" },
        sym: "V_R",
        typical: { en: "5 V maximum, often given only as a leakage test", ro: "Maximum 5 V, adesea indicată doar drept condiție de măsurare a curentului invers" },
        why: {
          en: "An LED is not a rectifier. On AC or on a line that can go negative by more than 5 V, put an ordinary diode in antiparallel or in series.",
          ro: "LED-ul nu este o diodă redresoare. În curent alternativ sau pe o linie care poate deveni negativă cu mai mult de 5 V, se montează o diodă obișnuită în antiparalel sau în serie cu LED-ul.",
        },
      },
      {
        name: { en: "Current derating with temperature", ro: "Reducerea curentului admis cu temperatura" },
        typical: { en: "Full current up to about 25 °C to 50 °C, then falling linearly to zero near 85 °C to 100 °C", ro: "Curentul maxim este admis până la circa 25 °C ... 50 °C, apoi scade liniar până la zero în jur de 85 °C ... 100 °C" },
        why: {
          en: "Inside a hot enclosure the allowed current can be half the room-temperature value. Red AlInGaP LEDs also lose more light with heat than blue and white ones.",
          ro: "Într-o carcasă fierbinte, curentul admis poate scădea la jumătate față de valoarea de la temperatura camerei. În plus, LED-urile roșii din AlInGaP pierd cu temperatura mai multă lumină decât cele albastre și albe.",
        },
      },
      {
        name: { en: "Thermal resistance of power LEDs", ro: "Rezistența termică a LED-urilor de putere" },
        sym: "R_th(j-sp)",
        typical: { en: "2 K/W to 10 K/W junction to solder point; T_j max 135 °C to 150 °C", ro: "Între 2 K/W și 10 K/W de la joncțiune la punctul de lipire; T_j max între 135 °C și 150 °C" },
        why: {
          en: "A white LED turns about 60 % to 70 % of its power into heat. 3 W at 5 K/W adds 15 °C over the solder point, and the board adds its own rise, so it needs a metal-core board.",
          ro: "Un LED alb transformă în căldură circa 60 % până la 70 % din puterea absorbită. La 3 W și 5 K/W, joncțiunea este cu 15 °C mai caldă decât punctul de lipire, iar placa se încălzește și ea, de aceea este necesară o placă cu miez metalic.",
        },
      },
    ],
    choose: [
      {
        title: { en: "Check the colour against the supply", ro: "Verificarea culorii în raport cu tensiunea de alimentare" },
        text: {
          en: "Leave at least 1 V across the resistor at the maximum V_F. On 3.3 V this rules out blue and white driven straight from the supply.",
          ro: "Pe rezistor trebuie să rămână cel puțin 1 V la V_F maxim. La 3,3 V, această condiție exclude alimentarea directă a LED-urilor albastre și albe.",
        },
      },
      {
        title: { en: "Choose the current from the job", ro: "Alegerea curentului după aplicație" },
        text: {
          en: "Indoor indicator: 2 mA to 5 mA. Outdoor or panel lighting: 10 mA to 20 mA. Stay under 70 % of the derated maximum at your highest temperature.",
          ro: "Pentru un indicator folosit în interior sunt suficienți 2 mA până la 5 mA, iar pentru exterior sau pentru iluminarea panourilor, 10 mA până la 20 mA. Curentul nu trebuie să depășească 70 % din valoarea maximă redusă corespunzătoare temperaturii maxime de lucru.",
        },
      },
      {
        title: { en: "Compute the resistor and check both V_F ends", ro: "Calculul rezistorului și verificarea la ambele limite ale lui V_F" },
        text: {
          en: "R = (V_S − V_F,typ) / I. Then check the current at the lowest V_F and the highest V_S: it must stay under the maximum.",
          ro: "R = (V_S − V_F,tip) / I. Se verifică apoi curentul la V_F minim și V_S maxim, care trebuie să rămână sub valoarea maximă admisă.",
        },
      },
      {
        title: { en: "Compare brightness at the same angle", ro: "Compararea luminozității la același unghi de emisie" },
        text: {
          en: "A 20° LED with 5000 mcd and a 120° chip with 200 mcd can give similar total light. For indicators seen from the side, take 60° or wider.",
          ro: "Un LED de 20° cu 5000 mcd și un LED SMD de 120° cu 200 mcd pot emite un flux total apropiat. Pentru indicatoarele privite din lateral se aleg LED-uri cu unghiul de emisie de cel puțin 60°.",
        },
      },
      {
        title: { en: "Order one bin for matched LEDs", ro: "Comandarea unei singure clase pentru LED-uri uniforme" },
        text: {
          en: "Bins differ by up to 2 times in intensity and by about 5 nm in colour. Specify the intensity and colour bin, or buy from one reel.",
          ro: "Clasele diferă între ele de până la două ori ca intensitate și cu circa 5 nm ca lungime de undă. La comandă se precizează clasa de intensitate și de culoare sau se folosesc LED-uri de pe aceeași rolă.",
        },
      },
      {
        title: { en: "For power LEDs, use a current driver and a heatsink", ro: "Driver de curent și radiator pentru LED-urile de putere" },
        text: {
          en: "Above about 100 mA a resistor wastes too much. Use a constant-current driver and keep T_j = T_sp + P × R_th under 100 °C for a long life.",
          ro: "Peste circa 100 mA, pierderile pe rezistor devin prea mari. Se folosește un driver de curent constant, iar pentru o durată de viață lungă temperatura T_j = T_sp + P × R_th se menține sub 100 °C.",
        },
      },
    ],
    example: {
      title: { en: "Red and blue indicator LEDs on a 3.3 V microcontroller", ro: "LED-uri indicatoare roșu și albastru comandate de un microcontroler alimentat la 3,3 V" },
      given: [
        { en: "MCU on 3.3 V; a pin keeps V_OH ≥ 2.9 V up to 8 mA, about 3.1 V at 5 mA", ro: "Microcontroler alimentat la 3,3 V; un pin menține V_OH ≥ 2,9 V până la 8 mA și circa 3,1 V la 5 mA" },
        { en: "A 5 V rail is also on the board", ro: "Placa are și o linie de alimentare de 5 V" },
        { en: "Wanted current 5 mA for each LED", ro: "Curentul dorit: 5 mA prin fiecare LED" },
        { en: "Red: V_F 1.8 V to 2.1 V at 5 mA. Blue: V_F 2.7 V to 3.2 V at 5 mA", ro: "Roșu: V_F între 1,8 V și 2,1 V la 5 mA. Albastru: V_F între 2,7 V și 3,2 V la 5 mA" },
      ],
      steps: [
        { en: "Red from the pin: R = (3.1 − 1.9) / 0.005 = 240 Ω, an E24 value.", ro: "LED-ul roșu comandat direct de pin: R = (3,1 − 1,9) / 0,005 = 240 Ω, valoare din seria E24." },
        { en: "Spread for red: (3.1 − 1.8) / 240 = 5.4 mA and (3.1 − 2.1) / 240 = 4.2 mA. The eye does not see that difference, and both are under 8 mA.", ro: "Dispersia curentului la LED-ul roșu: (3,1 − 1,8) / 240 = 5,4 mA și (3,1 − 2,1) / 240 = 4,2 mA. Ochiul nu sesizează diferența, iar ambele valori sunt sub 8 mA." },
        { en: "Blue from the pin: only 3.1 − 2.95 = 0.15 V is left at a middle V_F. R = 0.15 / 0.005 = 30 Ω.", ro: "LED-ul albastru comandat direct de pin: la o valoare medie a lui V_F rămân doar 3,1 − 2,95 = 0,15 V. R = 0,15 / 0,005 = 30 Ω." },
        { en: "Spread for blue with 30 Ω: at 2.7 V, (3.1 − 2.7) / 30 = 13 mA, over the pin limit. At 3.2 V the LED stays dark. Direct drive does not work.", ro: "Dispersia la LED-ul albastru, cu 30 Ω: la 2,7 V, (3,1 − 2,7) / 30 = 13 mA, peste limita pinului. La 3,2 V, LED-ul rămâne stins. Comanda directă nu funcționează." },
        { en: "Blue from 5 V through a small N-MOSFET such as the 2N7002, switched by the pin: R = (5 − 2.95) / 0.005 = 410 Ω, take 430 Ω.", ro: "LED-ul albastru se alimentează de la 5 V printr-un tranzistor MOSFET cu canal N de mică putere, de exemplu 2N7002, comandat de pin: R = (5 − 2,95) / 0,005 = 410 Ω, se alege 430 Ω." },
        { en: "Spread for blue on 5 V: (5 − 2.7) / 430 = 5.3 mA and (5 − 3.2) / 430 = 4.2 mA. The pin now only drives the gate.", ro: "Dispersia la LED-ul albastru alimentat de la 5 V: (5 − 2,7) / 430 = 5,3 mA și (5 − 3,2) / 430 = 4,2 mA. Pinul comandă acum doar grila tranzistorului." },
      ],
      result: {
        en: "Red LED on the pin with 240 Ω. Blue LED on 5 V with 430 Ω, switched by a 2N7002. Both run at 4 mA to 5.5 mA whatever their bin.",
        ro: "LED-ul roșu se conectează la pin prin 240 Ω, iar LED-ul albastru la 5 V prin 430 Ω, comutat de un 2N7002. Ambele funcționează la 4 mA până la 5,5 mA, indiferent de clasă.",
      },
    },
    parts: [
      {
        part: "Kingbright L-53 series",
        kind: { en: "5 mm through-hole indicator LED", ro: "LED indicator de 5 mm, pentru montare prin găuri" },
        specs: { en: "Red: V_F about 2.0 V typical, 2.5 V max at 20 mA; I_F max 25 mA to 30 mA; V_R 5 V", ro: "Roșu: V_F tipic circa 2,0 V, maximum 2,5 V la 20 mA; I_F max 25 mA ... 30 mA; V_R 5 V" },
        use: { en: "Breadboard, front panels, learning", ro: "Montaje pe breadboard, panouri frontale, laboratoare didactice" },
      },
      {
        part: "Lite-On LTST-C191",
        kind: { en: "SMD chip LED, 0603", ro: "LED SMD, capsulă 0603" },
        specs: { en: "Many colours; I_F max about 20 mA to 30 mA by colour; wide angle, about 130°", ro: "Disponibil în multe culori; I_F max circa 20 mA ... 30 mA, în funcție de culoare; unghi de emisie larg, circa 130°" },
        use: { en: "Status indicators on printed boards", ro: "Indicatoare de stare pe plăci de circuit imprimat" },
      },
      {
        part: "Vishay TSAL6200",
        kind: { en: "Infrared LED, 5 mm", ro: "LED cu emisie în infraroșu, 5 mm" },
        specs: { en: "940 nm, ±17°, 100 mA DC, higher in short pulses", ro: "940 nm, ±17°, 100 mA în c.c., mai mult în impulsuri scurte" },
        use: { en: "Remote controls, light barriers", ro: "Telecomenzi, bariere optice" },
      },
      {
        part: "Cree XLamp XP-G3",
        kind: { en: "White power LED, SMD 3.45 mm × 3.45 mm", ro: "LED alb de putere, SMD 3,45 mm × 3,45 mm" },
        specs: { en: "About 3 V, up to 3 A, hundreds of lumens; needs a metal-core board", ro: "Circa 3 V, până la 3 A, sute de lumeni; necesită placă cu miez metalic" },
        use: { en: "Torches, lamps, lighting with a current driver", ro: "Lanterne, lămpi, corpuri de iluminat cu driver de curent" },
      },
      {
        part: "WS2812B",
        kind: { en: "RGB LED with built-in driver, 5050", ro: "LED RGB cu driver integrat, capsulă 5050" },
        specs: { en: "5 V, 24 bits per pixel over one 800 kbit/s data wire, about 12 mA per colour, so about 36 mA per pixel at full white (budget up to 60 mA for older or clone parts)", ro: "5 V, 24 de biți pe pixel transmiși pe un singur fir de date la 800 kbit/s; circa 12 mA pe culoare, deci circa 36 mA pe pixel la alb maxim (pentru versiunile mai vechi sau pentru clone se prevăd până la 60 mA)" },
        use: { en: "Addressable strips and matrices", ro: "Benzi și matrice de LED-uri adresabile" },
      },
    ],
    mistakes: [
      {
        wrong: { en: "Several LEDs in parallel on one resistor", ro: "Mai multe LED-uri în paralel cu un singur rezistor comun" },
        right: { en: "The LED with the lowest V_F takes most of the current and heats up. Give each LED, or each series string, its own resistor.", ro: "LED-ul cu V_F cel mai mic preia cea mai mare parte a curentului și se încălzește. Fiecare LED sau fiecare șir de LED-uri în serie trebuie să aibă propriul rezistor." },
      },
      {
        wrong: { en: "Running an indicator at 20 mA because the datasheet says so", ro: "Alimentarea unui LED indicator la 20 mA doar pentru că valoarea apare în foaia de catalog" },
        right: { en: "20 mA is the test current. 2 mA to 5 mA is enough indoors and saves the MCU pin budget.", ro: "20 mA este curentul de test. În interior sunt suficienți 2 mA până la 5 mA, iar curentul total pe care îl pot furniza pinii microcontrolerului rămâne disponibil pentru alte sarcini." },
      },
      {
        wrong: { en: "Comparing two LEDs by mcd alone", ro: "Compararea a două LED-uri numai după intensitatea în mcd" },
        right: { en: "mcd depends on the viewing angle. Compare at the same angle, or compare lumens.", ro: "Intensitatea în mcd depinde de unghiul de emisie. LED-urile se compară la același unghi sau după fluxul luminos, în lumeni." },
      },
      {
        wrong: { en: "Putting an LED on AC or on a signal that swings negative", ro: "Conectarea unui LED în curent alternativ sau la un semnal care devine negativ" },
        right: { en: "It survives only 5 V in reverse. Add a 1N4148 in antiparallel.", ro: "LED-ul suportă doar 5 V în sens invers. Se adaugă o diodă 1N4148 în antiparalel." },
      },
    ],
    lessons: [
      { slug: "active-components", section: "The LED" },
      { slug: "zener-led", section: "LEDs: colour and forward voltage" },
      { slug: "zener-led", section: "Inside the LED" },
      { slug: "zener-led", section: "Driving LEDs" },
      { slug: "mcu-peripherals", section: "GPIO output" },
      { slug: "circuit-playground", section: "An LED and its resistor" },
    ],
  },
  photodiode: {
    params: [
      {
        name: { en: "Spectral sensitivity (responsivity)", ro: "Sensibilitate spectrală" },
        sym: "S_λ",
        typical: { en: "Silicon: about 0.6 A/W at 850 nm to 950 nm, about 0.3 A/W at 550 nm", ro: "Siliciu: circa 0,6 A/W între 850 nm și 950 nm, circa 0,3 A/W la 550 nm" },
        why: {
          en: "It turns light power into current: I_ph = S_λ × P. 10 µW at 900 nm gives about 6 µA. Use the value at your source wavelength, not at the peak.",
          ro: "Sensibilitatea spectrală leagă puterea optică de fotocurent: I_ph = S_λ × P. O putere de 10 µW la 900 nm produce circa 6 µA. În calcul se folosește sensibilitatea la lungimea de undă a sursei, nu valoarea de vârf.",
        },
      },
      {
        name: { en: "Spectral range and peak wavelength", ro: "Domeniul spectral și lungimea de undă de vârf" },
        sym: "λ_p",
        typical: { en: "Plain silicon 400 nm to 1100 nm, peak 850 nm to 950 nm; daylight-filter types about 750 nm to 1100 nm", ro: "Siliciu fără filtru: între 400 nm și 1100 nm, cu vârful între 850 nm și 950 nm; variantele cu filtru pentru lumina zilei: circa 750 nm ... 1100 nm" },
        why: {
          en: "A black epoxy filter blocks visible light, so lamps and daylight add less current to an IR signal. For a light meter, take a part with an eye-response filter instead.",
          ro: "Capsula din rășină epoxidică neagră oprește lumina vizibilă, astfel încât lămpile și lumina zilei adaugă mai puțin curent peste semnalul IR. Pentru un luxmetru se alege în schimb o fotodiodă cu filtru adaptat la sensibilitatea ochiului.",
        },
      },
      {
        name: { en: "Dark current", ro: "Curent de întuneric" },
        sym: "I_D, I_R0",
        typical: { en: "1 nA to 2 nA typical, up to about 30 nA at 10 V reverse, at 25 °C", ro: "Tipic 1 nA ... 2 nA, până la circa 30 nA la 10 V tensiune inversă, la 25 °C" },
        why: {
          en: "It flows with no light and roughly doubles every 10 °C. At 0 V bias it almost vanishes, which is why precise light meters run the diode unbiased.",
          ro: "Curentul de întuneric există și în lipsa luminii și se dublează aproximativ la fiecare 10 °C. La polarizare 0 V aproape dispare, motiv pentru care luxmetrele de precizie folosesc fotodioda nepolarizată.",
        },
      },
      {
        name: { en: "Junction capacitance", ro: "Capacitatea joncțiunii" },
        sym: "C_D",
        typical: { en: "BPW34: about 70 pF at 0 V, 25 pF at 3 V. SFH 203: about 11 pF at 0 V", ro: "BPW34: circa 70 pF la 0 V și 25 pF la 3 V. SFH 203: circa 11 pF la 0 V" },
        why: {
          en: "It grows with area and falls with reverse bias. With a plain load resistor the bandwidth is 1 / (2π R C): 70 pF and 100 kΩ give only 23 kHz.",
          ro: "Capacitatea crește cu suprafața activă și scade cu tensiunea de polarizare inversă. Cu un simplu rezistor de sarcină, banda este 1 / (2π R C): cu 70 pF și 100 kΩ se obțin doar 23 kHz.",
        },
      },
      {
        name: { en: "Rise and fall time", ro: "Timp de creștere și timp de cădere" },
        sym: "t_r, t_f",
        typical: { en: "5 ns (SFH 203), about 100 ns (BPW34), both with 50 Ω to 1 kΩ load and reverse bias", ro: "5 ns (SFH 203), circa 100 ns (BPW34), ambele măsurate pe o sarcină de 50 Ω ... 1 kΩ, cu polarizare inversă" },
        why: {
          en: "The datasheet figure needs a small load. In your circuit the load or the amplifier sets the speed, often 100 times slower.",
          ro: "Valoarea din catalog se obține numai cu o rezistență de sarcină mică. În circuitul real, viteza este determinată de sarcină sau de amplificator și este adesea de 100 de ori mai mică.",
        },
      },
      {
        name: { en: "Radiant sensitive area", ro: "Suprafață activă" },
        sym: "A",
        typical: { en: "1 mm² (SFH 203) to 7.5 mm² (BPW34, BPW21R); large-area parts up to 100 mm²", ro: "Între 1 mm² (SFH 203) și 7,5 mm² (BPW34, BPW21R); fotodiodele de suprafață mare ajung la 100 mm²" },
        why: {
          en: "Seven times the area collects seven times the light, and has about seven times the capacitance. Choose a large area for signal, a small one for speed.",
          ro: "O suprafață de șapte ori mai mare captează de șapte ori mai multă lumină, dar are și o capacitate de circa șapte ori mai mare. Pentru semnal mare se alege o suprafață mare, iar pentru viteză, una mică.",
        },
      },
      {
        name: { en: "Noise equivalent power", ro: "Puterea echivalentă de zgomot" },
        sym: "NEP",
        typical: { en: "About 10⁻¹⁴ W/√Hz to 10⁻¹³ W/√Hz for small silicon photodiodes", ro: "Circa 10⁻¹⁴ W/√Hz ... 10⁻¹³ W/√Hz la fotodiodele mici din siliciu" },
        why: {
          en: "The smallest detectable light is NEP × √B. In 100 kHz that is a few pW to a few tens of pW. In practice the feedback resistor and the op-amp set a higher floor.",
          ro: "Puterea optică minimă detectabilă este NEP × √B, adică de la câțiva pW la câteva zeci de pW într-o bandă de 100 kHz. În practică, rezistorul de reacție și amplificatorul operațional impun un prag de zgomot mai ridicat.",
        },
      },
      {
        name: { en: "Package", ro: "Capsulă" },
        typical: { en: "Flat plastic DIL (BPW34), 5 mm lens (SFH 203), TO-5 metal can (BPW21R), SMD; clear or black daylight filter", ro: "Plastic plat DIL (BPW34), cu lentilă de 5 mm (SFH 203), capsulă metalică TO-5 (BPW21R), SMD; transparentă sau neagră, cu filtru pentru lumina zilei" },
        why: {
          en: "A lens narrows the field of view and raises the current from a source on the axis. A flat window accepts light from about ±65°.",
          ro: "Lentila îngustează câmpul vizual și mărește curentul produs de o sursă aflată pe axă. O fereastră plană primește lumină dintr-un unghi de circa ±65°.",
        },
      },
    ],
    choose: [
      {
        title: { en: "Match the wavelength and the filter", ro: "Potrivirea lungimii de undă și a filtrului" },
        text: {
          en: "For a 850 nm or 940 nm IR source, take a daylight-filter part. For visible light in lux, take an eye-response part such as the BPW21R.",
          ro: "Pentru o sursă IR de 850 nm sau 940 nm se alege o fotodiodă cu filtru pentru lumina zilei. Pentru măsurarea luminii vizibile în lucși se folosește o fotodiodă cu răspuns spectral apropiat de cel al ochiului, de exemplu BPW21R.",
        },
      },
      {
        title: { en: "Compute the photocurrent range", ro: "Calculul domeniului fotocurentului" },
        text: {
          en: "I_ph = S_λ × P at the lowest and highest light. The smallest signal should be at least 100 times the dark current at your highest temperature.",
          ro: "Se calculează I_ph = S_λ × P la iluminarea minimă și la cea maximă. Semnalul minim trebuie să fie de cel puțin 100 de ori mai mare decât curentul de întuneric la temperatura maximă de lucru.",
        },
      },
      {
        title: { en: "Choose the bias mode", ro: "Alegerea modului de polarizare" },
        text: {
          en: "0 V bias for precision and the least dark current. 3 V to 10 V reverse bias for speed: it cuts the capacitance about 2 to 5 times (BPW34: from 70 pF to 25 pF at 3 V).",
          ro: "Polarizarea 0 V se folosește pentru precizie și pentru un curent de întuneric minim. Polarizarea inversă de 3 V până la 10 V se folosește pentru viteză, deoarece reduce capacitatea de circa 2 până la 5 ori (la BPW34, de la 70 pF la 25 pF la 3 V).",
        },
      },
      {
        title: { en: "Trade area against speed", ro: "Compromisul între suprafața activă și viteză" },
        text: {
          en: "About 10 pF per mm² at 0 V for common parts. Above about 1 MHz, use 1 mm² or less and focus the light with a lens.",
          ro: "La fotodiodele obișnuite, capacitatea este de circa 10 pF pe mm² la 0 V. Peste circa 1 MHz se folosește o suprafață de cel mult 1 mm², iar lumina se concentrează cu o lentilă.",
        },
      },
      {
        title: { en: "Read it with a transimpedance amplifier", ro: "Citirea cu un amplificator transimpedanță" },
        text: {
          en: "R_f = V_out,max / I_ph,max. Use an op-amp with pA input bias current (CMOS or JFET input) and add a feedback capacitor C_f for stability.",
          ro: "R_f = V_ieș,max / I_ph,max. Se folosește un amplificator operațional cu curent de polarizare a intrării de ordinul pA (intrare CMOS sau JFET), iar pentru stabilitate se adaugă un condensator de reacție C_f.",
        },
      },
      {
        title: { en: "Consider a phototransistor or a receiver module", ro: "Alternativa cu fototranzistor sau modul receptor" },
        text: {
          en: "A phototransistor gives 100 to 1000 times more current but switches in about 10 µs and is not linear: good for on/off detection below a few kHz. For a 38 kHz remote, a TSOP module does it all.",
          ro: "Un fototranzistor dă un curent de 100 până la 1000 de ori mai mare, dar comută în circa 10 µs și nu este liniar, de aceea este potrivit pentru detecția de tip prezent/absent la frecvențe sub câțiva kHz. Pentru o telecomandă de 38 kHz, un modul TSOP38238 îndeplinește singur toate aceste funcții.",
        },
      },
    ],
    example: {
      title: { en: "Transimpedance amplifier for a 850 nm IR receiver", ro: "Amplificator transimpedanță pentru un receptor IR de 850 nm" },
      given: [
        { en: "Received light up to 20 µW at 850 nm", ro: "Puterea optică recepționată: până la 20 µW la 850 nm" },
        { en: "BPW34: about 0.55 A/W at 850 nm, 25 pF at 3 V reverse bias, dark current ≤ 30 nA", ro: "BPW34: circa 0,55 A/W la 850 nm, 25 pF la 3 V polarizare inversă, curent de întuneric ≤ 30 nA" },
        { en: "Wanted output 2 V at full light, signal bandwidth 100 kHz", ro: "Tensiunea de ieșire dorită: 2 V la iluminare maximă; banda semnalului: 100 kHz" },
        { en: "CMOS op-amp, GBW 10 MHz, input capacitance about 5 pF", ro: "Amplificator operațional CMOS, GBW 10 MHz, capacitate de intrare de circa 5 pF" },
      ],
      steps: [
        { en: "Largest photocurrent: I_ph = 0.55 × 20 µW = 11 µA.", ro: "Fotocurentul maxim: I_ph = 0,55 × 20 µW = 11 µA." },
        { en: "R_f = 2 V / 11 µA = 182 kΩ. Take 180 kΩ from E24: the output reaches 1.98 V.", ro: "R_f = 2 V / 11 µA = 182 kΩ. Se alege 180 kΩ din seria E24, iar tensiunea de ieșire ajunge la 1,98 V." },
        { en: "Dark current error: 30 nA × 180 kΩ = 5.4 mV, under 0.3 % of full scale.", ro: "Eroarea datorată curentului de întuneric: 30 nA × 180 kΩ = 5,4 mV, sub 0,3 % din capătul de scală." },
        { en: "Highest bandwidth the op-amp allows: f ≈ √(GBW / (2π R_f C_in)) = √(10 MHz / (2π × 180 kΩ × 30 pF)) ≈ 540 kHz. That is above 100 kHz, so the op-amp is fast enough.", ro: "Banda maximă pe care o permite amplificatorul operațional: f ≈ √(GBW / (2π R_f C_in)) = √(10 MHz / (2π × 180 kΩ × 30 pF)) ≈ 540 kHz. Valoarea depășește 100 kHz, deci amplificatorul este suficient de rapid." },
        { en: "C_f sets the bandwidth: C_f ≤ 1 / (2π × 180 kΩ × 100 kHz) = 8.8 pF. Take 6.8 pF: f = 1 / (2π × 180 kΩ × 6.8 pF) ≈ 130 kHz.", ro: "Banda este stabilită de C_f: C_f ≤ 1 / (2π × 180 kΩ × 100 kHz) = 8,8 pF. Se alege 6,8 pF, pentru care f = 1 / (2π × 180 kΩ × 6,8 pF) ≈ 130 kHz." },
        { en: "Stability check: C_f must be at least √(C_in / (2π R_f GBW)) = √(30 pF / (2π × 180 kΩ × 10 MHz)) ≈ 1.6 pF. 6.8 pF is four times that, so there is no ringing.", ro: "Verificarea stabilității: C_f trebuie să fie de cel puțin √(C_in / (2π R_f GBW)) = √(30 pF / (2π × 180 kΩ × 10 MHz)) ≈ 1,6 pF. Valoarea de 6,8 pF este de patru ori mai mare, deci răspunsul nu prezintă oscilații amortizate." },
      ],
      result: {
        en: "A BPW34 at 3 V reverse bias into a CMOS op-amp with 180 kΩ and 6.8 pF in feedback. It gives 2 V at 20 µW with a 130 kHz bandwidth. For a plain 38 kHz remote, a TSOP38238 module is simpler.",
        ro: "Se folosește o fotodiodă BPW34 polarizată invers la 3 V, conectată la un amplificator operațional CMOS cu 180 kΩ și 6,8 pF în reacție. Circuitul dă 2 V la 20 µW, cu o bandă de 130 kHz. Pentru o simplă telecomandă de 38 kHz, soluția mai simplă este un modul TSOP38238.",
      },
    },
    parts: [
      {
        part: "Vishay BPW34",
        kind: { en: "PIN photodiode, flat plastic DIL", ro: "Fotodiodă PIN, capsulă plată din plastic DIL" },
        specs: { en: "7.5 mm², peak about 900 nm, 70 pF at 0 V, dark current 2 nA typical, 60 V max reverse", ro: "7,5 mm², vârf la circa 900 nm, 70 pF la 0 V, curent de întuneric tipic 2 nA, tensiune inversă maximă 60 V" },
        use: { en: "General light sensing, IR receivers, learning", ro: "Detecția luminii în general, receptoare IR, laboratoare didactice" },
      },
      {
        part: "Osram SFH 203 / SFH 203 FA",
        kind: { en: "PIN photodiode, 5 mm lens (FA with daylight filter)", ro: "Fotodiodă PIN, cu lentilă de 5 mm (FA cu filtru pentru lumina zilei)" },
        specs: { en: "1 mm², 11 pF at 0 V, rise time about 5 ns; FA version 750 nm to 1100 nm", ro: "1 mm², 11 pF la 0 V, timp de creștere de circa 5 ns; varianta FA între 750 nm și 1100 nm" },
        use: { en: "Fast IR links, light barriers", ro: "Legături IR rapide, bariere optice" },
      },
      {
        part: "Vishay BPW21R",
        kind: { en: "Photodiode with eye-response filter, TO-5 metal can", ro: "Fotodiodă cu filtru adaptat la sensibilitatea ochiului, capsulă metalică TO-5" },
        specs: { en: "7.5 mm², range about 420 nm to 675 nm, peak about 565 nm", ro: "7,5 mm², domeniu spectral de circa 420 nm ... 675 nm, vârf la circa 565 nm" },
        use: { en: "Light meters and lux measurement", ro: "Luxmetre și măsurarea iluminării" },
      },
      {
        part: "Vishay TSOP38238",
        kind: { en: "IR receiver module: photodiode, amplifier, 38 kHz filter and demodulator", ro: "Modul receptor IR care conține fotodiodă, amplificator, filtru de 38 kHz și demodulator" },
        specs: { en: "Peak 940 nm, 2.5 V to 5.5 V supply, digital output active low", ro: "Vârf la 940 nm, alimentare între 2,5 V și 5,5 V, ieșire digitală activă pe nivel jos" },
        use: { en: "TV-style remote controls on any MCU", ro: "Telecomenzi de tipul celor pentru televizoare, cu orice microcontroler" },
      },
      {
        part: "Osram SFH 309 / SFH 309 FA",
        kind: { en: "NPN phototransistor, 3 mm (FA with daylight filter)", ro: "Fototranzistor NPN, 3 mm (FA cu filtru pentru lumina zilei)" },
        specs: { en: "Peak about 860 nm (FA about 900 nm), switching time around 10 µs", ro: "Vârf la circa 860 nm (FA: circa 900 nm), timp de comutare de circa 10 µs" },
        use: { en: "Slot sensors, encoders, simple light switches", ro: "Senzori cu fantă, traductoare incrementale (encodere), comutatoare crepusculare simple" },
      },
    ],
    mistakes: [
      {
        wrong: { en: "Reading the diode with a 1 MΩ load resistor to get a large voltage", ro: "Citirea fotodiodei pe un rezistor de sarcină de 1 MΩ, pentru a obține o tensiune mare" },
        right: { en: "With 70 pF the bandwidth is only 2.3 kHz, and above about 0.3 V the diode stops being linear. Use a transimpedance amplifier.", ro: "Cu 70 pF, banda este de numai 2,3 kHz, iar peste circa 0,3 V fotodioda nu mai are un răspuns liniar. Se folosește un amplificator transimpedanță." },
      },
      {
        wrong: { en: "Leaving out the feedback capacitor of the transimpedance amplifier", ro: "Omiterea condensatorului de reacție al amplificatorului transimpedanță" },
        right: { en: "The diode capacitance at the input makes it ring or oscillate. Add a few pF across R_f.", ro: "Din cauza capacității fotodiodei de la intrare, amplificatorul prezintă oscilații amortizate sau chiar întreținute. Se montează câțiva pF în paralel cu R_f." },
      },
      {
        wrong: { en: "Using an op-amp with nA input bias current, such as the LM358", ro: "Folosirea unui amplificator operațional cu curent de polarizare a intrării de ordinul nA, de exemplu LM358" },
        right: { en: "Tens of nA are as large as a weak photocurrent. Use a CMOS or JFET input with pA bias current.", ro: "Câteva zeci de nA sunt comparabile cu un fotocurent slab. Se folosește un amplificator cu intrare CMOS sau JFET, cu curent de polarizare de ordinul pA." },
      },
      {
        wrong: { en: "Ignoring daylight", ro: "Neglijarea luminii zilei" },
        right: { en: "Sunlight can give 100 times more current than the signal and saturate the amplifier. Use a daylight filter, a modulated source and AC coupling.", ro: "Lumina soarelui poate produce un curent de 100 de ori mai mare decât semnalul util și poate satura amplificatorul. Se folosesc un filtru pentru lumina zilei, o sursă de lumină modulată și cuplaj în curent alternativ." },
      },
    ],
    lessons: [
      { slug: "sensors-transducers", section: "Light and position" },
      { slug: "op-amp-amplifiers", section: "The inverting amplifier" },
      { slug: "op-amp-amplifiers", section: "Clipping and bandwidth" },
      { slug: "noise-snr", section: "Where noise comes from" },
    ],
  },
};
