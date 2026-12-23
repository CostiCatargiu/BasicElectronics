import type { ComponentDetail } from "./types";

export const transistorDetails: Record<string, ComponentDetail> = {
  npn: {
    params: [
      {
        name: { en: "Collector-emitter voltage, base open", ro: "Tensiune colector-emitor maximă, cu baza în gol" },
        sym: "V_CEO",
        typical: { en: "40 V (2N3904), 45 V (BC547), 80 V (BD139), 60 V (TIP120)", ro: "40 V (2N3904), 45 V (BC547), 80 V (BD139), 60 V (TIP120)" },
        why: {
          en: "Take the highest voltage the collector can see, including spikes from a coil. Keep it under 70 % of V_CEO, so a 24 V load needs at least 35 V.",
          ro: "Se ia în calcul tensiunea maximă care poate apărea pe colector, inclusiv vârfurile produse de o bobină. Această tensiune trebuie să rămână sub 70 % din V_CEO, așa că o sarcină alimentată la 24 V cere un tranzistor de cel puțin 35 V.",
        },
      },
      {
        name: { en: "Collector current, continuous", ro: "Curent de colector maxim, în regim continuu" },
        sym: "I_C",
        typical: { en: "100 mA (BC547), 200 mA (2N3904), 600 mA (2N2222A), 1.5 A (BD139)", ro: "100 mA (BC547), 200 mA (2N3904), 600 mA (2N2222A; 800 mA la unii producători), 1,5 A (BD139)" },
        why: {
          en: "It is an absolute limit, not a working point. Near I_C max the gain falls and V_CE(sat) rises, so design for half of it.",
          ro: "Este o limită absolută, nu un punct de funcționare. În apropierea lui I_C maxim, factorul de amplificare scade și V_CE(sat) crește, de aceea circuitul se proiectează pentru cel mult jumătate din această valoare.",
        },
      },
      {
        name: { en: "Total power dissipation", ro: "Putere disipată maximă" },
        sym: "P_tot",
        typical: { en: "0.5 to 0.625 W in TO-92, about 0.3 W in SOT-23, 12.5 W for BD139 with the case at 25 °C", ro: "Între 0,5 și 0,625 W în TO-92, circa 0,3 W în SOT-23, 12,5 W la BD139 cu capsula menținută la 25 °C" },
        why: {
          en: "Power ratings of power transistors assume a perfect heatsink. In free air a BD139 handles only about 1.25 W.",
          ro: "Puterea din catalog a tranzistoarelor de putere presupune un radiator ideal. Fără radiator, un BD139 disipă doar circa 1,25 W.",
        },
      },
      {
        name: { en: "DC current gain", ro: "Factor de amplificare în curent continuu" },
        sym: "h_FE",
        typical: { en: "BC547: 110 to 800 at 2 mA. 2N3904: 100 to 300 at 10 mA, only 30 minimum at 100 mA.", ro: "BC547: între 110 și 800 la 2 mA, sortat pe grupe (A: 110 ... 220, B: 200 ... 450, C: 420 ... 800). 2N3904: între 100 și 300 la 10 mA, dar minimum 30 la 100 mA." },
        why: {
          en: "The spread is 3 to 7 times between parts, and the gain falls at high current. Design with the minimum at your own collector current.",
          ro: "De la un exemplar la altul, valoarea variază de 3 până la 7 ori și scade la curenți mari. Calculul se face cu valoarea minimă, citită la curentul de colector din aplicație.",
        },
      },
      {
        name: { en: "Collector-emitter saturation voltage", ro: "Tensiune de saturație colector-emitor" },
        sym: "V_CE(sat)",
        typical: { en: "0.2 V at 10 mA, 0.3 V at 50 mA, 0.6 V at 100 mA, all at I_C/I_B = 10 or 20", ro: "0,2 V la 10 mA, 0,3 V la 50 mA, 0,6 V la 100 mA, toate la I_C/I_B = 10 sau 20" },
        why: {
          en: "It is guaranteed only with the base current the datasheet states, usually one tenth of I_C. With less base current the transistor stays half on and heats.",
          ro: "Valoarea este garantată numai la curentul de bază indicat în foaia de catalog, de regulă o zecime din I_C. La un curent de bază mai mic, tranzistorul nu intră complet în saturație și se încălzește.",
        },
      },
      {
        name: { en: "Base-emitter voltage", ro: "Tensiune bază-emitor" },
        sym: "V_BE",
        typical: { en: "0.6 to 0.7 V at a few mA, up to 0.9 V in saturation at 50 mA or more, −2 mV/°C", ro: "Între 0,6 și 0,7 V la câțiva mA, până la 0,9 V în saturație la 50 mA sau mai mult, −2 mV/°C" },
        why: {
          en: "From a 3.3 V pin, 0.9 V instead of 0.7 V changes the base current by 8 %. Use the saturation value when you size the base resistor.",
          ro: "La comanda de la un pin de 3,3 V, o tensiune V_BE de 0,9 V în loc de 0,7 V modifică curentul de bază cu 8 %. La dimensionarea rezistorului de bază se folosește valoarea din saturație.",
        },
      },
      {
        name: { en: "Transition frequency", ro: "Frecvență de tranziție" },
        sym: "f_T",
        typical: { en: "About 300 MHz for BC547 and 2N3904, a few MHz for Darlingtons such as the TIP120", ro: "Circa 300 MHz la BC547 și 2N3904, câțiva MHz la tranzistoarele Darlington, de exemplu TIP120" },
        why: {
          en: "At f_T the current gain has fallen to 1. An amplifier with a gain of 100 works up to about f_T/100, so 3 MHz for a 2N3904.",
          ro: "La frecvența f_T, factorul de amplificare în curent a scăzut la 1. Un amplificator cu amplificarea 100 funcționează până la circa f_T/100, adică 3 MHz în cazul unui 2N3904.",
        },
      },
      {
        name: { en: "Thermal resistance and safe operating area", ro: "Rezistența termică și aria de funcționare sigură" },
        sym: "R_thJA, SOA",
        typical: { en: "About 200 °C/W in TO-92, 100 °C/W in TO-126, 62 °C/W in TO-220. T_j max 150 °C.", ro: "Circa 200 °C/W în TO-92, 100 °C/W în TO-126, 62 °C/W în TO-220. T_j maxim 150 °C." },
        why: {
          en: "The temperature rise is P × R_thJA: 0.3 W in TO-92 is 60 °C above ambient. At high V_CE the SOA graph allows less current than P_tot alone suggests.",
          ro: "Creșterea temperaturii este P × R_thJA: 0,3 W disipați într-o capsulă TO-92 înseamnă 60 °C peste temperatura ambiantă. La V_CE mare, graficul SOA admite un curent mai mic decât ar rezulta numai din P_tot.",
        },
      },
    ],
    choose: [
      {
        title: { en: "Find the load current and voltage", ro: "Determinarea curentului și a tensiunii sarcinii" },
        text: {
          en: "Take the largest current and the highest supply, including coil spikes. Pick I_C max at least 2 times the current and V_CEO at least 1.5 times the voltage.",
          ro: "Se pornește de la curentul maxim al sarcinii și de la tensiunea maximă de alimentare, inclusiv vârfurile produse de bobine. Se alege un tranzistor cu I_C maxim de cel puțin 2 ori mai mare decât acest curent și cu V_CEO de cel puțin 1,5 ori mai mare decât această tensiune.",
        },
      },
      {
        title: { en: "Force the gain for a switch", ro: "Impunerea raportului I_C / I_B în regim de comutație" },
        text: {
          en: "As a switch, set I_B = I_C / 10, the condition under which the datasheet gives V_CE(sat). Never design with the typical h_FE.",
          ro: "În regim de comutație se impune I_B = I_C / 10, condiția în care foaia de catalog garantează V_CE(sat). Valoarea tipică a lui h_FE nu se folosește niciodată în calcul.",
        },
      },
      {
        title: { en: "Check what the driver can give", ro: "Verificarea curentului disponibil la comandă" },
        text: {
          en: "A GPIO pin gives about 10 to 20 mA. If I_C / 10 is more than that, use a Darlington or a logic-level MOSFET.",
          ro: "Un pin GPIO poate furniza circa 10 până la 20 mA. Dacă I_C / 10 depășește această valoare, se folosește un tranzistor Darlington sau un MOSFET cu comandă la nivel logic.",
        },
      },
      {
        title: { en: "Compute the heat", ro: "Calculul încălzirii" },
        text: {
          en: "In saturation P = V_CE(sat) × I_C + V_BE × I_B. Multiply by R_thJA and keep the junction under about 125 °C at the highest ambient.",
          ro: "În saturație, P = V_CE(sat) × I_C + V_BE × I_B. Puterea se înmulțește cu R_thJA, iar temperatura joncțiunii trebuie să rămână sub circa 125 °C la temperatura ambiantă maximă.",
        },
      },
      {
        title: { en: "Check speed only if it matters", ro: "Verificarea vitezei, doar când este necesară" },
        text: {
          en: "For relays and LEDs any part is fast enough. For an amplifier, f_T should be at least about 10 times the gain-bandwidth you need.",
          ro: "Pentru comanda releelor și a LED-urilor, orice tranzistor este suficient de rapid. La un amplificator, f_T trebuie să fie de cel puțin circa 10 ori mai mare decât produsul amplificare-bandă cerut.",
        },
      },
      {
        title: { en: "Check the pinout of the exact part", ro: "Verificarea terminalelor piesei folosite" },
        text: {
          en: "A BC547 is C-B-E and a 2N3904 is E-B-C, both in TO-92. Read the pinout from the datasheet of the part you bought.",
          ro: "BC547 are terminalele în ordinea C-B-E, iar 2N3904 în ordinea E-B-C, deși ambele sunt în capsulă TO-92. Ordinea terminalelor se citește din foaia de catalog a piesei cumpărate.",
        },
      },
    ],
    example: {
      title: { en: "Low-side switch for a 12 V relay from a 3.3 V pin", ro: "Comanda pe minus a unui releu de 12 V de la un pin de 3,3 V" },
      given: [
        { en: "Relay coil: 12 V, 70 mA (about 170 Ω)", ro: "Bobina releului: 12 V, 70 mA (circa 170 Ω)" },
        { en: "ESP32 GPIO: 3.3 V high, keep the pin under 10 mA", ro: "Pin GPIO al ESP32: 3,3 V în starea 1, curentul prin pin trebuie să rămână sub 10 mA" },
        { en: "Ambient up to 50 °C", ro: "Temperatură ambiantă până la 50 °C" },
        { en: "Candidate: 2N3904, 40 V, 200 mA, TO-92, 200 °C/W", ro: "Tranzistorul propus: 2N3904, 40 V, 200 mA, TO-92, 200 °C/W" },
      ],
      steps: [
        { en: "Ratings: 70 mA is 35 % of 200 mA, and 12 V is 30 % of 40 V. The flyback diode keeps the spike near 12.7 V.", ro: "Valorile limită: 70 mA reprezintă 35 % din 200 mA, iar 12 V reprezintă 30 % din 40 V. Dioda de descărcare limitează vârful de tensiune la circa 12,7 V." },
        { en: "Forced gain 10: I_B = 70 / 10 = 7 mA. The minimum h_FE of 100 at 10 mA does not matter, the base is overdriven on purpose.", ro: "Cu raportul impus I_C / I_B = 10: I_B = 70 / 10 = 7 mA. Valoarea minimă h_FE = 100 la 10 mA nu mai intervine, deoarece baza este comandată intenționat cu un curent mai mare decât cel necesar." },
        { en: "Base resistor with V_BE(sat) = 0.85 V: R_B = (3.3 − 0.85) / 0.007 = 350 Ω. Take 330 Ω: I_B = 2.45 / 330 = 7.4 mA, under the 10 mA pin limit.", ro: "Rezistorul de bază, cu V_BE(sat) = 0,85 V: R_B = (3,3 − 0,85) / 0,007 = 350 Ω. Se alege valoarea de 330 Ω, care dă I_B = 2,45 / 330 = 7,4 mA, sub limita de 10 mA a pinului." },
        { en: "Heat: V_CE(sat) is at most 0.3 V at 50 mA, so take 0.3 V. P = 0.3 × 0.070 + 0.85 × 0.0074 = 21 + 6 = 27 mW.", ro: "Puterea disipată: V_CE(sat) este de cel mult 0,3 V la 50 mA, așa că în calcul se ia 0,3 V. P = 0,3 × 0,070 + 0,85 × 0,0074 = 21 + 6 = 27 mW." },
        { en: "Temperature: 0.027 W × 200 °C/W = 5.4 °C rise, so the junction stays near 56 °C at 50 °C ambient.", ro: "Temperatura: 0,027 W × 200 °C/W înseamnă o creștere de 5,4 °C, deci la o temperatură ambiantă de 50 °C joncțiunea ajunge la circa 56 °C." },
        { en: "Add a 1N4148 across the coil, cathode to +12 V, and a 100 kΩ from base to ground so the relay stays off while the pin floats at reset.", ro: "În paralel cu bobina se montează o diodă 1N4148, cu catodul la +12 V, iar între bază și masă un rezistor de 100 kΩ, care ține releul neacționat cât timp pinul este în gol, la reset." },
      ],
      result: {
        en: "A 2N3904 with a 330 Ω base resistor, a 100 kΩ pull-down and a 1N4148 flyback diode. It drops 0.3 V at most and warms by about 5 °C.",
        ro: "Un 2N3904 cu rezistor de bază de 330 Ω, rezistor de 100 kΩ spre masă și diodă de descărcare 1N4148. Căderea de tensiune pe tranzistor este de cel mult 0,3 V, iar încălzirea este de circa 5 °C.",
      },
    },
    parts: [
      {
        part: "BC547B",
        kind: { en: "Small-signal NPN, TO-92 (C-B-E)", ro: "NPN de semnal mic, TO-92 (C-B-E)" },
        specs: { en: "45 V, 100 mA, 0.5 W, h_FE 200 to 450 at 2 mA", ro: "45 V, 100 mA, 0,5 W, h_FE 200 până la 450 la 2 mA (grupa B)" },
        use: { en: "Audio preamps, LED switches up to about 50 mA", ro: "Preamplificatoare audio, comanda LED-urilor până la circa 50 mA" },
      },
      {
        part: "2N3904",
        kind: { en: "Small-signal NPN, TO-92 (E-B-C)", ro: "NPN de semnal mic, TO-92 (E-B-C)" },
        specs: { en: "40 V, 200 mA, 0.625 W, h_FE 100 to 300 at 10 mA, f_T 300 MHz", ro: "40 V, 200 mA, 0,625 W, h_FE 100 până la 300 la 10 mA, f_T 300 MHz" },
        use: { en: "General switching of relays and small loads", ro: "Comutație de uz general pentru relee și sarcini mici" },
      },
      {
        part: "MMBT3904",
        kind: { en: "2N3904 die in SOT-23, SMD", ro: "Același cip ca 2N3904, în capsulă SMD SOT-23" },
        specs: { en: "40 V, 200 mA, about 0.3 W", ro: "40 V, 200 mA, circa 0,3 W" },
        use: { en: "The same jobs on a printed board", ro: "Aceleași aplicații, pe cablaj imprimat" },
      },
      {
        part: "2N2222A",
        kind: { en: "Medium-current NPN, TO-92 or TO-18 metal can", ro: "NPN de curent mediu, TO-92 sau capsulă metalică TO-18" },
        specs: { en: "40 V, 600 mA, h_FE 100 to 300 at 150 mA, V_CE(sat) 0.3 V at 150 mA", ro: "40 V, 600 mA (800 mA la unii producători), h_FE 100 până la 300 la 150 mA, V_CE(sat) maxim 0,3 V la 150 mA" },
        use: { en: "Loads of 100 to 400 mA: small motors, lamps, buzzers", ro: "Sarcini de 100 până la 400 mA: motoare mici, becuri, buzzere" },
      },
      {
        part: "BD139",
        kind: { en: "Medium-power NPN, TO-126; complement BD140", ro: "NPN de putere medie, TO-126; complementar BD140" },
        specs: { en: "80 V, 1.5 A, 12.5 W with the case at 25 °C, h_FE 40 to 250 at 150 mA", ro: "80 V, 1,5 A, 12,5 W cu capsula la 25 °C, h_FE 40 până la 250 la 150 mA" },
        use: { en: "Push-pull output stages, drivers up to about 1 A", ro: "Etaje de ieșire în contratimp, etaje de comandă până la circa 1 A" },
      },
      {
        part: "TIP120",
        kind: { en: "NPN Darlington, TO-220", ro: "Darlington NPN, TO-220" },
        specs: { en: "60 V, 5 A, h_FE at least 1000 at 3 A, V_CE(sat) up to 2 V at 3 A", ro: "60 V, 5 A, h_FE cel puțin 1000 la 3 A, V_CE(sat) până la 2 V la 3 A" },
        use: { en: "Old designs and kits. A logic-level MOSFET wastes far less power.", ro: "Scheme vechi și kituri. Un MOSFET cu comandă la nivel logic disipă mult mai puțină putere." },
      },
    ],
    mistakes: [
      {
        wrong: { en: "Computing the base resistor with the typical h_FE of 300", ro: "Calculul rezistorului de bază cu valoarea tipică h_FE = 300" },
        right: { en: "A part with h_FE = 100 then stays half on and heats. Use a forced gain of 10 to 20.", ro: "Un exemplar cu h_FE = 100 nu mai intră complet în saturație și se încălzește. Se lucrează cu un raport impus I_C / I_B între 10 și 20." },
      },
      {
        wrong: { en: "Leaving out the flyback diode on a relay or motor", ro: "Omiterea diodei de descărcare la un releu sau la un motor" },
        right: { en: "The coil spike can pass 100 V and break down a 40 V transistor. Put a diode across every coil.", ro: "Vârful de tensiune produs de bobină poate depăși 100 V și străpunge un tranzistor de 40 V. Fiecare bobină trebuie prevăzută cu o diodă montată în paralel." },
      },
      {
        wrong: { en: "Driving the base straight from a pin without a resistor", ro: "Comanda bazei direct de la un pin, fără rezistor" },
        right: { en: "The base-emitter junction is a diode, so the current is limited only by the pin. Always put a resistor in series with the base.", ro: "Joncțiunea bază-emitor se comportă ca o diodă, așa că singurul element care limitează curentul este pinul. În serie cu baza se montează întotdeauna un rezistor." },
      },
      {
        wrong: { en: "Reading P_tot of a power transistor as its free-air rating", ro: "Interpretarea lui P_tot al unui tranzistor de putere ca putere admisă fără radiator" },
        right: { en: "P_tot assumes the case at 25 °C. Compute the rise from R_thJA, or add a heatsink.", ro: "P_tot este dată pentru capsula menținută la 25 °C. Încălzirea se calculează din R_thJA, iar dacă este prea mare se adaugă un radiator." },
      },
    ],
    lessons: [
      { slug: "active-components", section: "The bipolar transistor" },
      { slug: "bjt-transistor", section: "Inside the BC547" },
      { slug: "bjt-transistor", section: "Three regions and the load line" },
      { slug: "bjt-transistor", section: "The transistor as a switch" },
      { slug: "small-signal", section: "Voltage-divider bias" },
      { slug: "relays-motors-speakers", section: "The relay" },
    ],
  },
  pnp: {
    params: [
      {
        name: { en: "Collector-emitter voltage, base open", ro: "Tensiune colector-emitor maximă, cu baza în gol" },
        sym: "V_CEO",
        typical: { en: "−40 V (2N3906), −45 V (BC557), −60 V (2N2907A), −80 V (BD140)", ro: "−40 V (2N3906), −45 V (BC557), −60 V (2N2907A), −80 V (BD140)" },
        why: {
          en: "Datasheets give PNP values as negative numbers because the collector sits below the emitter. Compare the magnitude with your supply, with the same 1.5 times margin as for an NPN.",
          ro: "La tranzistoarele PNP, foile de catalog dau valorile cu semn minus, deoarece colectorul are potențial mai mic decât emitorul. Valoarea absolută se compară cu tensiunea de alimentare, cu aceeași rezervă de 1,5 ori ca la NPN.",
        },
      },
      {
        name: { en: "Collector current, continuous", ro: "Curent de colector maxim, în regim continuu" },
        sym: "I_C",
        typical: { en: "−100 mA (BC557), −200 mA (2N3906), −600 mA (2N2907A), −1.5 A (BD140)", ro: "−100 mA (BC557), −200 mA (2N3906), −600 mA (2N2907A), −1,5 A (BD140)" },
        why: {
          en: "A high-side switch carries the whole load current, often a sensor or a module of 20 to 300 mA. Design for half of I_C max.",
          ro: "Un comutator pe plus conduce întregul curent al sarcinii, de obicei un senzor sau un modul care consumă între 20 și 300 mA. Circuitul se proiectează pentru cel mult jumătate din I_C maxim.",
        },
      },
      {
        name: { en: "DC current gain", ro: "Factor de amplificare în curent continuu" },
        sym: "h_FE",
        typical: { en: "2N3906: 100 to 300 at 10 mA, 30 minimum at 100 mA. BC557B: 200 to 450 at 2 mA.", ro: "2N3906: între 100 și 300 la 10 mA, minimum 30 la 100 mA. BC557B: între 200 și 450 la 2 mA." },
        why: {
          en: "Holes move about 2 to 3 times slower than electrons, so a PNP has a little less gain and speed than its NPN twin. Use the minimum at your current.",
          ro: "Mobilitatea golurilor este de circa 2 până la 3 ori mai mică decât a electronilor, de aceea un PNP are un factor de amplificare și o viteză ceva mai mici decât tranzistorul NPN complementar. În calcul se folosește valoarea minimă la curentul de colector din aplicație.",
        },
      },
      {
        name: { en: "Collector-emitter saturation voltage", ro: "Tensiune de saturație colector-emitor" },
        sym: "V_CE(sat)",
        typical: { en: "2N3906: −0.25 V at 10 mA, −0.4 V at 50 mA, at I_C/I_B = 10", ro: "2N3906: −0,25 V la 10 mA, −0,4 V la 50 mA, la I_C/I_B = 10" },
        why: {
          en: "On the high side this drop comes off the load supply. A 5 V sensor behind 0.4 V gets only 4.6 V, which may be under its minimum.",
          ro: "La comutarea pe plus, această cădere de tensiune se scade din tensiunea care ajunge la sarcină. Un senzor alimentat la 5 V printr-un tranzistor cu 0,4 V cădere primește doar 4,6 V, posibil sub tensiunea lui minimă de funcționare.",
        },
      },
      {
        name: { en: "Base-emitter voltage", ro: "Tensiune bază-emitor" },
        sym: "V_BE",
        typical: { en: "−0.65 to −0.85 V when on. It turns on once the base is about 0.5 V below the emitter.", ro: "Între −0,65 și −0,85 V în conducție. Tranzistorul începe să conducă atunci când baza coboară cu circa 0,5 V sub emitor." },
        why: {
          en: "With the emitter at 5 V, a 3.3 V pin at logic 1 still leaves the base 1.7 V below the emitter. The transistor never turns off.",
          ro: "Cu emitorul la 5 V, un pin de 3,3 V aflat în starea 1 ține baza tot cu 1,7 V sub emitor, așa că tranzistorul nu se blochează niciodată.",
        },
      },
      {
        name: { en: "Thermal resistance and package", ro: "Rezistența termică și capsula" },
        sym: "R_thJA",
        typical: { en: "About 200 °C/W in TO-92, 350 to 400 °C/W in SOT-23, 100 °C/W in TO-126", ro: "Circa 200 °C/W în TO-92, între 350 și 400 °C/W în SOT-23, 100 °C/W în TO-126" },
        why: {
          en: "A SOT-23 at 0.2 W rises 70 to 80 °C. Above about 0.3 W move to SOT-89, TO-126 or a P-channel MOSFET.",
          ro: "O capsulă SOT-23 care disipă 0,2 W se încălzește cu 70 până la 80 °C. Peste circa 0,3 W se trece la o capsulă SOT-89 sau TO-126 ori la un MOSFET cu canal P.",
        },
      },
      {
        name: { en: "Complementary pair", ro: "Pereche complementară" },
        typical: { en: "BC547/BC557, 2N3904/2N3906, 2N2222A/2N2907A, BD139/BD140, TIP120/TIP125", ro: "BC547/BC557, 2N3904/2N3906, 2N2222A/2N2907A, BD139/BD140, TIP120/TIP125" },
        why: {
          en: "Push-pull stages need an NPN and a PNP with matching ratings. Take the pair the maker lists, so the two halves of the signal see the same gain and speed.",
          ro: "Etajele în contratimp au nevoie de un NPN și un PNP cu valori limită apropiate. Se folosește perechea indicată de producător, astfel încât ambele alternanțe ale semnalului să aibă aceeași amplificare și aceeași viteză.",
        },
      },
    ],
    choose: [
      {
        title: { en: "Decide if you need the high side", ro: "Necesitatea comutării pe plus" },
        text: {
          en: "Use a PNP when the load must keep its ground, such as a sensor that shares a bus with the MCU. For a relay or LED a low-side NPN is simpler.",
          ro: "Un PNP se folosește atunci când sarcina trebuie să rămână legată la masă, de exemplu un senzor conectat pe aceeași magistrală cu microcontrolerul. Pentru un releu sau un LED, comutarea pe minus cu un NPN este mai simplă.",
        },
      },
      {
        title: { en: "Compare the emitter with the drive voltage", ro: "Compararea tensiunii emitorului cu tensiunea de comandă" },
        text: {
          en: "If the emitter sits more than 0.5 V above the pin's high level, add a small NPN to pull the base down. A 3.3 V pin can drive a PNP directly only on a 3.3 V supply.",
          ro: "Dacă emitorul se află cu mai mult de 0,5 V peste nivelul 1 al pinului, se adaugă un NPN de semnal mic care aduce baza la masă. Un pin de 3,3 V poate comanda direct un PNP numai dacă emitorul acestuia este tot la 3,3 V.",
        },
      },
      {
        title: { en: "Force the gain", ro: "Impunerea raportului I_C / I_B" },
        text: {
          en: "Set the base current to I_C / 10, as for an NPN. Size the base resistor from the voltage across it: emitter minus V_BE minus the driver's low level.",
          ro: "Curentul de bază se stabilește la I_C / 10, ca la NPN. Rezistorul de bază se dimensionează din tensiunea la bornele lui: tensiunea emitorului minus V_BE minus nivelul 0 al circuitului de comandă.",
        },
      },
      {
        title: { en: "Add a base-emitter resistor", ro: "Rezistorul bază-emitor" },
        text: {
          en: "10 kΩ to 100 kΩ from base to emitter turns the PNP off while the driver floats. It takes about 0.7 V / 10 kΩ = 0.07 mA from the base drive.",
          ro: "Un rezistor de 10 kΩ până la 100 kΩ între bază și emitor ține tranzistorul blocat cât timp ieșirea de comandă este în gol. El preia din curentul de bază circa 0,7 V / 10 kΩ = 0,07 mA.",
        },
      },
      {
        title: { en: "Check the voltage left for the load", ro: "Verificarea tensiunii care ajunge la sarcină" },
        text: {
          en: "Subtract the worst V_CE(sat) from the supply and compare with the load's minimum. If the margin is under 0.2 V, use a P-channel MOSFET with R_DS(on) under 1 Ω.",
          ro: "Din tensiunea de alimentare se scade V_CE(sat) în cazul cel mai defavorabil, iar rezultatul se compară cu tensiunea minimă a sarcinii. Dacă rezerva este sub 0,2 V, se folosește un MOSFET cu canal P cu R_DS(on) sub 1 Ω.",
        },
      },
      {
        title: { en: "Compute the heat", ro: "Calculul încălzirii" },
        text: {
          en: "P = V_CE(sat) × I_C. Multiply by R_thJA and keep the junction under 125 °C.",
          ro: "P = V_CE(sat) × I_C. Puterea se înmulțește cu R_thJA, iar temperatura joncțiunii trebuie să rămână sub 125 °C.",
        },
      },
    ],
    example: {
      title: { en: "High-side switch for a 5 V sensor from a 3.3 V MCU", ro: "Alimentarea comutată pe plus a unui senzor de 5 V, comandată de un microcontroler de 3,3 V" },
      given: [
        { en: "Sensor: 5 V supply, 40 mA, works down to 4.5 V", ro: "Senzor: alimentare 5 V, consum 40 mA, funcționează corect de la 4,5 V în sus" },
        { en: "MCU pin: 3.3 V high, 0 V low", ro: "Pin microcontroler: 3,3 V în starea 1, 0 V în starea 0" },
        { en: "Candidates: 2N3906 as the switch, 2N3904 as the driver", ro: "Tranzistoarele propuse: 2N3906 ca element de comutație, 2N3904 pentru comandă" },
      ],
      steps: [
        { en: "Direct drive fails: with the pin at 3.3 V the base is 1.7 V below the 5 V emitter, so the PNP stays on. A 2N3904 pulls the base down instead.", ro: "Comanda directă nu funcționează: cu pinul la 3,3 V, baza rămâne cu 1,7 V sub emitorul aflat la 5 V, deci PNP-ul nu se blochează. De aceea baza este adusă la masă printr-un 2N3904." },
        { en: "Base current with forced gain 10: I_B = 40 / 10 = 4 mA.", ro: "Curentul de bază, cu raportul impus I_C / I_B = 10: I_B = 40 / 10 = 4 mA." },
        { en: "Base resistor: R_B = (5 − 0.8 − 0.2) / 0.004 = 1000 Ω, where 0.8 V is V_BE and 0.2 V the driver's V_CE(sat). Take 1 kΩ.", ro: "Rezistorul de bază: R_B = (5 − 0,8 − 0,2) / 0,004 = 1000 Ω, unde 0,8 V este V_BE, iar 0,2 V este V_CE(sat) al tranzistorului de comandă. Se alege valoarea de 1 kΩ." },
        { en: "Driver base: 10 kΩ from the pin gives (3.3 − 0.7) / 10 000 = 0.26 mA, a forced gain of 4 / 0.26 = 15 for the 2N3904.", ro: "Baza tranzistorului de comandă: un rezistor de 10 kΩ legat la pin dă (3,3 − 0,7) / 10 000 = 0,26 mA, adică un raport impus I_C / I_B de 4 / 0,26 ≈ 15 pentru 2N3904." },
        { en: "Voltage at the sensor: 2N3906 V_CE(sat) is at most 0.4 V at 50 mA, so the sensor gets at least 4.6 V, above its 4.5 V minimum.", ro: "Tensiunea la senzor: V_CE(sat) al lui 2N3906 este de cel mult 0,4 V la 50 mA, deci senzorul primește cel puțin 4,6 V, peste minimul de 4,5 V." },
        { en: "Heat: 0.4 × 0.040 = 16 mW, a rise of about 3 °C in TO-92. Add 10 kΩ from base to emitter so the switch stays off at reset.", ro: "Puterea disipată: 0,4 × 0,040 = 16 mW, adică o încălzire de circa 3 °C în capsulă TO-92. Între bază și emitor se adaugă un rezistor de 10 kΩ, care ține tranzistorul blocat la reset." },
      ],
      result: {
        en: "A 2N3906 switch with a 1 kΩ base resistor and a 10 kΩ base-emitter resistor, driven by a 2N3904 with 10 kΩ from the pin. The margin is only 0.1 V, so for a tighter sensor use a P-channel MOSFET such as the AO3401.",
        ro: "Un 2N3906 ca element de comutație, cu rezistor de bază de 1 kΩ și rezistor de 10 kΩ între bază și emitor, comandat de un 2N3904 cu 10 kΩ în bază, legat la pin. Rezerva de tensiune este de numai 0,1 V, așa că pentru un senzor cu toleranță mai strânsă se folosește un MOSFET cu canal P, de exemplu AO3401.",
      },
    },
    parts: [
      {
        part: "BC557B",
        kind: { en: "Small-signal PNP, TO-92 (C-B-E); complement BC547B", ro: "PNP de semnal mic, TO-92 (C-B-E); complementar BC547B" },
        specs: { en: "−45 V, −100 mA, 0.5 W, h_FE 200 to 450 at 2 mA", ro: "−45 V, −100 mA, 0,5 W, h_FE 200 până la 450 la 2 mA" },
        use: { en: "Current mirrors, audio stages, small high-side switches", ro: "Oglinzi de curent, etaje audio, comutatoare mici pe plus" },
      },
      {
        part: "2N3906",
        kind: { en: "Small-signal PNP, TO-92 (E-B-C); complement 2N3904", ro: "PNP de semnal mic, TO-92 (E-B-C); complementar 2N3904" },
        specs: { en: "−40 V, −200 mA, 0.625 W, h_FE 100 to 300 at 10 mA", ro: "−40 V, −200 mA, 0,625 W, h_FE 100 până la 300 la 10 mA" },
        use: { en: "High-side switching of sensors and LEDs up to about 100 mA", ro: "Comutarea pe plus a senzorilor și LED-urilor până la circa 100 mA" },
      },
      {
        part: "MMBT3906",
        kind: { en: "2N3906 die in SOT-23, SMD", ro: "Același cip ca 2N3906, în capsulă SMD SOT-23" },
        specs: { en: "−40 V, −200 mA, about 0.3 W", ro: "−40 V, −200 mA, circa 0,3 W" },
        use: { en: "The same jobs on a printed board", ro: "Aceleași aplicații, pe cablaj imprimat" },
      },
      {
        part: "2N2907A",
        kind: { en: "Medium-current PNP, TO-92 or TO-18; complement 2N2222A", ro: "PNP de curent mediu, TO-92 sau TO-18; complementar 2N2222A" },
        specs: { en: "−60 V, −600 mA, h_FE 100 to 300 at 150 mA", ro: "−60 V, −600 mA, h_FE 100 până la 300 la 150 mA" },
        use: { en: "High-side loads of 100 to 400 mA", ro: "Sarcini pe plus de 100 până la 400 mA" },
      },
      {
        part: "BD140",
        kind: { en: "Medium-power PNP, TO-126; complement BD139", ro: "PNP de putere medie, TO-126; complementar BD139" },
        specs: { en: "−80 V, −1.5 A, 12.5 W with the case at 25 °C", ro: "−80 V, −1,5 A, 12,5 W cu capsula la 25 °C" },
        use: { en: "Push-pull audio outputs, motor drivers up to about 1 A", ro: "Etaje de ieșire audio în contratimp, comanda motoarelor până la circa 1 A" },
      },
    ],
    mistakes: [
      {
        wrong: { en: "Driving a PNP on a 5 V or 12 V rail straight from a 3.3 V pin", ro: "Comanda directă, de la un pin de 3,3 V, a unui PNP cu emitorul la 5 V sau 12 V" },
        right: { en: "The base never gets close enough to the emitter, so the load never turns off. Add an NPN or N-channel MOSFET to pull the base down.", ro: "Potențialul bazei nu urcă niciodată destul de aproape de cel al emitorului, așa că sarcina nu poate fi oprită. Baza trebuie adusă la masă printr-un NPN sau un MOSFET cu canal N." },
      },
      {
        wrong: { en: "Swapping emitter and collector", ro: "Inversarea emitorului cu colectorul" },
        right: { en: "The emitter goes to the supply. Reversed, the gain falls to about 5 to 10 and the drop rises. Check the pinout of the exact part.", ro: "Emitorul se leagă la alimentare. În conexiune inversă, factorul de amplificare scade la circa 5 până la 10, iar căderea de tensiune crește. Ordinea terminalelor se verifică în foaia de catalog a piesei folosite." },
      },
      {
        wrong: { en: "Leaving out the base-emitter resistor", ro: "Omiterea rezistorului bază-emitor" },
        right: { en: "While the driver is off or floating, leakage can half-open the PNP. 10 kΩ to 100 kΩ from base to emitter holds it off.", ro: "Cât timp comanda este oprită sau în gol, curenții de scurgere pot deschide parțial PNP-ul. Un rezistor de 10 kΩ până la 100 kΩ între bază și emitor îl ține blocat." },
      },
      {
        wrong: { en: "Using a PNP where the 0.2 to 0.4 V drop eats the margin", ro: "Folosirea unui PNP acolo unde căderea de 0,2 până la 0,4 V consumă toată rezerva de tensiune" },
        right: { en: "For a 3.3 V load or currents above 200 mA, a P-channel MOSFET with R_DS(on) of 50 mΩ drops only 10 mV at 200 mA.", ro: "Pentru o sarcină de 3,3 V sau pentru curenți de peste 200 mA, un MOSFET cu canal P cu R_DS(on) de 50 mΩ are o cădere de numai 10 mV la 200 mA." },
      },
    ],
    lessons: [
      { slug: "active-components", section: "The bipolar transistor" },
      { slug: "active-components", section: "What is inside a bipolar transistor" },
      { slug: "bjt-transistor", section: "The transistor as a switch" },
      { slug: "bjt-transistor", section: "Three regions and the load line" },
    ],
  },
  nmos: {
    params: [
      {
        name: { en: "Drain-source voltage", ro: "Tensiune drenă-sursă maximă" },
        sym: "V_DS",
        typical: { en: "20 to 30 V (SOT-23 parts), 55 to 100 V (TO-220), 60 V (2N7000)", ro: "Între 20 și 30 V (piese în SOT-23), între 55 și 100 V (TO-220), 60 V (2N7000)" },
        why: {
          en: "Pick at least 1.5 to 2 times the supply. A 12 V car or LED supply wants 30 V parts, because of spikes and cable inductance.",
          ro: "Se alege o valoare de cel puțin 1,5 până la 2 ori tensiunea de alimentare. La o alimentare de 12 V, în autovehicul sau pentru benzi LED, se folosesc piese de 30 V, din cauza vârfurilor de tensiune și a inductanței cablurilor.",
        },
      },
      {
        name: { en: "Continuous drain current", ro: "Curent de drenă maxim, în regim continuu" },
        sym: "I_D",
        typical: { en: "0.2 A (2N7000), about 5 A (SOT-23 power parts), 47 A (IRLZ44N with the case at 25 °C)", ro: "0,2 A (2N7000), circa 5 A (piese de putere în SOT-23), 47 A (IRLZ44N cu capsula la 25 °C)" },
        why: {
          en: "The headline value assumes the case held at 25 °C by an ideal heatsink. In free air an IRLZ44N can lose about 2 W, so √(2 / 0.025) = 9 A at most, less when hot.",
          ro: "Valoarea afișată pe prima pagină a foii de catalog presupune capsula menținută la 25 °C de un radiator ideal. Fără radiator, un IRLZ44N poate disipa circa 2 W, ceea ce înseamnă cel mult √(2 / 0,025) = 9 A, și chiar mai puțin la temperatură ridicată.",
        },
      },
      {
        name: { en: "Drain-source on-resistance", ro: "Rezistența în conducție drenă-sursă" },
        sym: "R_DS(on)",
        typical: { en: "IRLZ44N: 25 mΩ max at V_GS = 5 V, 35 mΩ at 4 V. IRLML6344: 29 mΩ at 4.5 V, 37 mΩ at 2.5 V.", ro: "IRLZ44N: 25 mΩ maxim la V_GS = 5 V, 35 mΩ la 4 V. IRLML6344: 29 mΩ la 4,5 V, 37 mΩ la 2,5 V." },
        why: {
          en: "It is valid only at the V_GS printed next to it, and it rises about 1.5 times at a junction of 125 °C. Use the maximum at your gate voltage and multiply by 1.5.",
          ro: "Valoarea este valabilă numai la tensiunea V_GS indicată alături și crește de circa 1,5 ori când joncțiunea ajunge la 125 °C. În calcul se ia valoarea maximă la tensiunea de grilă din aplicație, înmulțită cu 1,5.",
        },
      },
      {
        name: { en: "Gate threshold voltage", ro: "Tensiune de prag grilă-sursă" },
        sym: "V_GS(th)",
        typical: { en: "0.8 to 3 V (2N7000), 2 to 4 V (IRF540N), measured at I_D = 250 µA or 1 mA", ro: "Între 0,8 și 3 V (2N7000), între 2 și 4 V (IRF540N), măsurată la I_D = 250 µA sau 1 mA" },
        why: {
          en: "At the threshold only 0.25 mA flows. It is where the MOSFET starts to conduct, not where it is fully on. A gate at V_th + 1 V is still far from the R_DS(on) figure.",
          ro: "La tensiunea de prag, curentul de drenă este de numai 0,25 mA: tranzistorul abia începe să conducă, nu este complet deschis. Cu grila la V_th + 1 V, rezistența este încă mult peste valoarea R_DS(on) din catalog.",
        },
      },
      {
        name: { en: "Gate-source voltage, maximum", ro: "Tensiune grilă-sursă maximă" },
        sym: "V_GS",
        typical: { en: "±20 V for 10 V parts, ±16 V (IRLZ44N), ±12 V or ±8 V for small logic-level parts", ro: "±20 V la piesele comandate cu 10 V, ±16 V (IRLZ44N), ±12 V sau ±8 V la piesele mici cu comandă la nivel logic" },
        why: {
          en: "The gate oxide is only tens of nanometres thick, and once it breaks down the damage is permanent. Driving a ±12 V part with 15 V can destroy it or shorten its life. A Zener from gate to source, rated below the V_GS limit (for example 15 V for a ±20 V part), protects it.",
          ro: "Oxidul de grilă are o grosime de numai câteva zeci de nanometri, iar străpungerea lui este definitivă. O piesă de ±12 V comandată cu 15 V se poate distruge sau își scurtează durata de viață. O diodă Zener montată între grilă și sursă, cu tensiunea sub limita V_GS (de exemplu 15 V pentru o piesă de ±20 V), protejează grila.",
        },
      },
      {
        name: { en: "Total gate charge and input capacitance", ro: "Sarcina totală a grilei și capacitatea de intrare" },
        sym: "Q_g, C_iss",
        typical: { en: "Q_g: under 2 nC (2N7000), about 5 to 10 nC (SOT-23 power), 48 nC max (IRLZ44N). C_iss: 20 pF to 2 nF.", ro: "Q_g: sub 2 nC (2N7000), circa 5 până la 10 nC (piese de putere în SOT-23), maxim 48 nC (IRLZ44N). C_iss: între 20 pF și 2 nF." },
        why: {
          en: "Switching time is about Q_g / I_gate. A pin that gives 20 mA moves 48 nC in 2.4 µs. That is fine at 1 kHz, but a 100 kHz converter needs a gate driver.",
          ro: "Timpul de comutare este aproximativ Q_g / I_grilă. Un pin care furnizează 20 mA transferă 48 nC în 2,4 µs. Durata este acceptabilă la 1 kHz, dar un convertor de 100 kHz are nevoie de un circuit de comandă a grilei (gate driver).",
        },
      },
      {
        name: { en: "Body diode and avalanche rating", ro: "Dioda internă și energia de avalanșă admisă" },
        sym: "V_SD, E_AS",
        typical: { en: "V_SD about 0.8 to 1.3 V. E_AS given in mJ for one pulse.", ro: "V_SD de circa 0,8 până la 1,3 V. E_AS se dă în mJ, pentru un singur impuls." },
        why: {
          en: "The body diode conducts from source to drain, so a MOSFET blocks only one direction. E_AS says how much coil energy it survives without a flyback diode, but always fit the diode.",
          ro: "Dioda internă conduce de la sursă spre drenă, de aceea un MOSFET blochează tensiunea într-un singur sens. E_AS arată ce energie acumulată într-o bobină suportă tranzistorul fără diodă de descărcare, dar dioda se montează oricum.",
        },
      },
      {
        name: { en: "Thermal resistance and package", ro: "Rezistența termică și capsula" },
        sym: "R_thJA",
        typical: { en: "About 100 °C/W (SOT-23 on 1 inch² copper), 50 °C/W (DPAK on copper), 62 °C/W (TO-220 in free air)", ro: "Circa 100 °C/W (SOT-23 pe 6,5 cm² de cupru), 50 °C/W (DPAK pe suprafață de cupru), 62 °C/W (TO-220 fără radiator)" },
        why: {
          en: "Small parts rely on board copper. With the minimum pad a SOT-23 reaches 200 °C/W or more, so 0.5 W would heat it by 100 °C.",
          ro: "Piesele mici își disipă căldura prin cuprul cablajului. Cu pad de dimensiune minimă, o capsulă SOT-23 ajunge la 200 °C/W sau mai mult, deci 0,5 W ar încălzi-o cu 100 °C.",
        },
      },
    ],
    choose: [
      {
        title: { en: "Start from your gate voltage", ro: "Tensiunea de comandă a grilei ca punct de plecare" },
        text: {
          en: "Find a part whose R_DS(on) is specified at or below your drive voltage: 2.5 V for a 3.3 V MCU, 4.5 V for a 5 V MCU. These are the logic-level types.",
          ro: "Se caută o piesă la care R_DS(on) este garantată la tensiunea de comandă disponibilă sau la una mai mică: 2,5 V pentru un microcontroler de 3,3 V, 4,5 V pentru unul de 5 V. Acestea sunt tipurile cu comandă la nivel logic.",
        },
      },
      {
        title: { en: "Pick V_DS with margin", ro: "Alegerea tensiunii V_DS cu rezervă" },
        text: {
          en: "Take 1.5 to 2 times the highest supply. Higher voltage parts have higher R_DS(on) for the same size, so do not overshoot by 5 times.",
          ro: "Se alege o valoare de 1,5 până la 2 ori tensiunea maximă de alimentare. La aceeași dimensiune a cipului, piesele de tensiune mai mare au R_DS(on) mai mare, de aceea o rezervă de 5 ori nu se justifică.",
        },
      },
      {
        title: { en: "Compute the conduction loss", ro: "Calculul pierderilor în conducție" },
        text: {
          en: "P = I² × R_DS(on) × 1.5 for a hot chip. Multiply by R_thJA and keep the junction under about 125 °C at the highest ambient.",
          ro: "P = I² × R_DS(on) × 1,5, factorul 1,5 ținând seama de încălzirea cipului. Puterea se înmulțește cu R_thJA, iar temperatura joncțiunii trebuie să rămână sub circa 125 °C la temperatura ambiantă maximă.",
        },
      },
      {
        title: { en: "Check the gate drive time", ro: "Verificarea timpului de încărcare a grilei" },
        text: {
          en: "t ≈ Q_g / I_gate. Keep both edges under 1 % of the PWM period, or add a gate driver.",
          ro: "t ≈ Q_g / I_grilă. Ambele fronturi trebuie să dureze mai puțin de 1 % din perioada PWM; altfel se adaugă un circuit de comandă a grilei.",
        },
      },
      {
        title: { en: "Add the two gate resistors", ro: "Cele două rezistoare de grilă" },
        text: {
          en: "100 Ω to 470 Ω in series limits the pin current and ringing. 10 kΩ to 100 kΩ from gate to source keeps the MOSFET off while the pin floats at reset.",
          ro: "Un rezistor de 100 Ω până la 470 Ω, montat în serie, limitează curentul pinului și amortizează oscilațiile. Un rezistor de 10 kΩ până la 100 kΩ între grilă și sursă ține MOSFET-ul blocat cât timp pinul este în gol, la reset.",
        },
      },
      {
        title: { en: "Use a P-channel part for the high side", ro: "Comutarea pe plus cu un MOSFET cu canal P" },
        text: {
          en: "A P-channel MOSFET between supply and load turns on when its gate is pulled 2.5 to 10 V below the source. Above the MCU supply, pull its gate down with a small N-channel MOSFET.",
          ro: "Un MOSFET cu canal P montat între alimentare și sarcină se deschide când grila coboară cu 2,5 până la 10 V sub potențialul sursei. Dacă sursa este la o tensiune mai mare decât alimentarea microcontrolerului, grila se aduce la masă printr-un MOSFET mic cu canal N.",
        },
      },
    ],
    example: {
      title: { en: "Switching a 12 V, 3 A LED strip from a 3.3 V PWM pin", ro: "Comutarea unei benzi LED de 12 V și 3 A de la un pin PWM de 3,3 V" },
      given: [
        { en: "Load: 12 V LED strip, 3 A at full brightness", ro: "Sarcina: bandă LED de 12 V, 3 A la luminozitate maximă" },
        { en: "Drive: ESP32 pin, 3.3 V, PWM at 1 kHz", ro: "Comanda: pin al ESP32, 3,3 V, PWM la 1 kHz" },
        { en: "Ambient up to 40 °C, small board with a copper pour", ro: "Temperatură ambiantă până la 40 °C, cablaj mic, cu suprafață de cupru pentru disipare" },
      ],
      steps: [
        { en: "Reject the IRLZ44N: its R_DS(on) is given only down to 4 V. Reject the IRF540N: it is specified at 10 V. Take the IRLML6344: 30 V, R_DS(on) 37 mΩ max at 2.5 V.", ro: "IRLZ44N nu convine, deoarece R_DS(on) este garantată doar până la 4 V. Nici IRF540N nu convine, fiind specificat la 10 V. Se alege IRLML6344: 30 V, R_DS(on) maxim 37 mΩ la 2,5 V." },
        { en: "Conduction loss at 100 % duty: P = 3² × 0.037 = 0.33 W. Hot chip, times 1.5: 0.50 W.", ro: "Pierderile în conducție la factor de umplere 100 %: P = 3² × 0,037 = 0,33 W. Cu factorul 1,5 pentru cipul încălzit: 0,50 W." },
        { en: "Temperature: 0.50 W × 100 °C/W = 50 °C rise, so the junction reaches 90 °C at 40 °C ambient. That needs the 1 inch² copper the datasheet assumes.", ro: "Temperatura: 0,50 W × 100 °C/W înseamnă o creștere de 50 °C, deci la 40 °C temperatură ambiantă joncțiunea ajunge la 90 °C. Rezultatul este valabil numai cu suprafața de 6,5 cm² de cupru considerată în foaia de catalog." },
        { en: "Gate drive: a 220 Ω series resistor gives 3.3 / 220 = 15 mA. With Q_g about 7 nC, each edge takes 7 / 15 = 0.47 µs.", ro: "Comanda grilei: un rezistor serie de 220 Ω limitează curentul la 3,3 / 220 = 15 mA. Cu Q_g de circa 7 nC, fiecare front durează 7 / 15 = 0,47 µs." },
        { en: "Switching loss: 2 × (12 × 3 × 0.47 µs / 6) × 1000 Hz = 5.6 mW, small next to 0.5 W.", ro: "Pierderile în comutație: 2 × (12 × 3 × 0,47 µs / 6) × 1000 Hz = 5,6 mW, neglijabile față de 0,5 W." },
        { en: "Add 100 kΩ from gate to source so the strip stays dark while the ESP32 boots.", ro: "Între grilă și sursă se adaugă un rezistor de 100 kΩ, care ține banda stinsă cât timp ESP32 pornește." },
      ],
      result: {
        en: "An IRLML6344 with 220 Ω in the gate, 100 kΩ to ground and a copper pour on the drain. For a hotter box or 5 A, move to a logic-level DPAK part on more copper.",
        ro: "Un IRLML6344 cu 220 Ω în serie cu grila, 100 kΩ spre masă și o suprafață de cupru pe drenă. Pentru o temperatură mai mare în carcasă sau pentru 5 A se trece la o piesă cu comandă la nivel logic în capsulă DPAK, pe o suprafață de cupru mai mare.",
      },
    },
    parts: [
      {
        part: "2N7000",
        kind: { en: "Small-signal N-channel, TO-92", ro: "MOSFET cu canal N de semnal mic, TO-92" },
        specs: { en: "60 V, 200 mA, V_th 0.8 to 3 V, R_DS(on) 5.3 Ω max at 4.5 V", ro: "60 V, 200 mA, V_th 0,8 până la 3 V, R_DS(on) maxim 5,3 Ω la 4,5 V" },
        use: { en: "Small loads from a 5 V pin, logic inverters", ro: "Sarcini mici de la un pin de 5 V, inversoare logice" },
      },
      {
        part: "BSS138",
        kind: { en: "Small-signal N-channel, SOT-23", ro: "MOSFET cu canal N de semnal mic, SOT-23" },
        specs: { en: "50 V, about 200 mA, V_th 0.8 to 1.5 V, a few ohms on", ro: "50 V, circa 200 mA, V_th 0,8 până la 1,5 V, câțiva ohmi în conducție" },
        use: { en: "I2C level shifters between 3.3 V and 5 V", ro: "Translatoare de nivel I2C între 3,3 V și 5 V" },
      },
      {
        part: "AO3400A",
        kind: { en: "Logic-level N-channel, SOT-23", ro: "MOSFET cu canal N, cu comandă la nivel logic, SOT-23" },
        specs: { en: "30 V, about 5.7 A, about 30 mΩ at 4.5 V, at most about 50 mΩ at 2.5 V", ro: "30 V, circa 5,7 A, circa 30 mΩ la 4,5 V, cel mult circa 50 mΩ la 2,5 V" },
        use: { en: "Cheap low-side switch for 1 to 2 A from a 3.3 V pin", ro: "Comutator ieftin pe minus pentru 1 până la 2 A de la un pin de 3,3 V" },
      },
      {
        part: "IRLML6344",
        kind: { en: "Logic-level N-channel, SOT-23", ro: "MOSFET cu canal N, cu comandă la nivel logic, SOT-23" },
        specs: { en: "30 V, 5 A, 29 mΩ at 4.5 V, 37 mΩ at 2.5 V", ro: "30 V, 5 A, 29 mΩ la 4,5 V, 37 mΩ la 2,5 V" },
        use: { en: "LED strips and motors up to about 3 A from 3.3 V", ro: "Benzi LED și motoare până la circa 3 A de la 3,3 V" },
      },
      {
        part: "IRLZ44N",
        kind: { en: "Logic-level N-channel, TO-220", ro: "MOSFET cu canal N, cu comandă la nivel logic, TO-220" },
        specs: { en: "55 V, 47 A at 25 °C case, 25 mΩ at 5 V, Q_g 48 nC max", ro: "55 V, 47 A cu capsula la 25 °C, 25 mΩ la 5 V, Q_g maxim 48 nC" },
        use: { en: "Motors and lamps from a 5 V Arduino, with a heatsink above about 5 A", ro: "Motoare și becuri de la un Arduino de 5 V, cu radiator peste circa 5 A" },
      },
      {
        part: "AO3401A",
        kind: { en: "P-channel, SOT-23", ro: "MOSFET cu canal P, SOT-23" },
        specs: { en: "−30 V, about −4 A, at most 60 mΩ at V_GS = −4.5 V", ro: "−30 V, circa −4 A, cel mult 60 mΩ la V_GS = −4,5 V" },
        use: { en: "High-side load switch and reverse-polarity protection", ro: "Comutator de sarcină pe plus și protecție la inversarea polarității" },
      },
    ],
    mistakes: [
      {
        wrong: { en: "Driving an IRF540N or IRFZ44N from a 3.3 V or 5 V pin", ro: "Comanda unui IRF540N sau IRFZ44N de la un pin de 3,3 V sau 5 V" },
        right: { en: "Their R_DS(on) is given at 10 V and V_th can reach 4 V. Pick a logic-level part specified at your pin voltage.", ro: "La aceste piese R_DS(on) este garantată la 10 V, iar V_th poate ajunge la 4 V. Se alege o piesă cu comandă la nivel logic, specificată la tensiunea pinului de comandă." },
      },
      {
        wrong: { en: "Reading V_GS(th) as the voltage that turns it on", ro: "Interpretarea lui V_GS(th) ca tensiune de deschidere completă" },
        right: { en: "At V_th only 0.25 to 1 mA flows. Use the R_DS(on) line for your gate voltage.", ro: "La V_th curentul de drenă este de numai 0,25 până la 1 mA. Se folosește valoarea R_DS(on) dată pentru tensiunea de grilă din aplicație." },
      },
      {
        wrong: { en: "Leaving the gate floating", ro: "Grila lăsată în gol" },
        right: { en: "A floating gate picks up charge and leaves the MOSFET half on and hot. Fit 10 kΩ to 100 kΩ from gate to source.", ro: "O grilă în gol acumulează sarcini, iar MOSFET-ul rămâne parțial deschis și se încălzește. Între grilă și sursă se montează un rezistor de 10 kΩ până la 100 kΩ." },
      },
      {
        wrong: { en: "Trusting the headline I_D of 47 A", ro: "Luarea în calcul a curentului I_D de 47 A de pe prima pagină a foii de catalog" },
        right: { en: "It assumes a case at 25 °C. Compute I² × R_DS(on) and the temperature rise from R_thJA.", ro: "Valoarea presupune capsula menținută la 25 °C. Se calculează puterea I² × R_DS(on) și încălzirea rezultată din R_thJA." },
      },
    ],
    lessons: [
      { slug: "active-components", section: "The MOSFET" },
      { slug: "mos-transistor", section: "Inside a real MOSFET" },
      { slug: "mos-transistor", section: "The three regions" },
      { slug: "mos-transistor", section: "The MOSFET as a switch" },
      { slug: "relays-motors-speakers", section: "Speed control with PWM" },
      { slug: "mcu-peripherals", section: "GPIO output" },
    ],
  },
  opamp: {
    params: [
      {
        name: { en: "Supply voltage range", ro: "Domeniul tensiunii de alimentare" },
        sym: "V_S",
        typical: { en: "3 to 32 V (LM358), ±5 to ±18 V (TL072), 1.8 to 5.5 V or 6 V (CMOS rail-to-rail types)", ro: "3 până la 32 V (LM358), ±5 până la ±18 V (TL072), 1,8 până la 5,5 V sau 6 V (tipurile CMOS rail-to-rail)" },
        why: {
          en: "Dual-supply parts such as the TL072 need about 10 V in total and do not work from 3.3 V. On a single supply, check that the part is specified for it.",
          ro: "Amplificatoarele pentru alimentare dublă, de exemplu TL072, au nevoie de circa 10 V în total și nu funcționează la 3,3 V. La alimentare simplă trebuie verificat că piesa este specificată pentru acest regim.",
        },
      },
      {
        name: { en: "Input common-mode voltage range", ro: "Domeniul tensiunii de mod comun la intrare" },
        sym: "V_CM",
        typical: { en: "LM358: from 0 V to V+ − 1.5 V. TL072: about 3 to 4 V inside each rail, and never down to V−. Rail-to-rail input: 0.3 V beyond each rail.", ro: "LM358: de la 0 V până la V+ − 1,5 V. TL072: până la circa 3 ... 4 V față de fiecare tensiune de alimentare, fără să ajungă la tensiunea negativă. Intrare rail-to-rail: până la 0,3 V dincolo de fiecare tensiune de alimentare." },
        why: {
          en: "Outside this range the op-amp stops working, and a TL072 can even invert its output. A single-supply circuit that senses near 0 V needs an input range that includes ground.",
          ro: "În afara acestui domeniu amplificatorul nu mai funcționează corect, iar la TL072 ieșirea își poate chiar inversa sensul. Un circuit cu alimentare simplă care măsoară tensiuni apropiate de 0 V are nevoie de un domeniu de intrare care include masa.",
        },
      },
      {
        name: { en: "Output voltage swing", ro: "Excursia tensiunii de ieșire" },
        sym: "V_OH, V_OL",
        typical: { en: "LM358: up to V+ − 1.5 V, down to about 20 mV light load. Rail-to-rail output: within 10 to 100 mV of each rail.", ro: "LM358: până la V+ − 1,5 V și, în jos, până la circa 20 mV la sarcină mică. Ieșire rail-to-rail: la 10 până la 100 mV de fiecare tensiune de alimentare." },
        why: {
          en: "On 3.3 V an LM358 reaches only about 1.8 V, half of the ADC range. The swing shrinks as the load current grows, so read it at your load.",
          ro: "Alimentat la 3,3 V, un LM358 ajunge la ieșire doar la circa 1,8 V, adică jumătate din domeniul convertorului analog-numeric. Excursia scade când crește curentul de sarcină, de aceea valoarea se citește pentru sarcina reală.",
        },
      },
      {
        name: { en: "Gain-bandwidth product and slew rate", ro: "Produsul amplificare-bandă și viteza de variație a tensiunii de ieșire" },
        sym: "GBW, SR",
        typical: { en: "LM358: 1 MHz, 0.3 V/µs. TL072: 3 MHz, 13 V/µs. NE5532: 10 MHz, 9 V/µs. OPA2333: 350 kHz.", ro: "LM358: 1 MHz, 0,3 V/µs. TL072: 3 MHz, 13 V/µs. NE5532: 10 MHz, 9 V/µs. OPA2333: 350 kHz." },
        why: {
          en: "The bandwidth is about GBW divided by the gain: 1 MHz at a gain of 100 leaves 10 kHz. A full 10 V swing at 20 kHz needs SR ≥ 2π × 20 kHz × 5 V = 0.63 V/µs.",
          ro: "Banda este aproximativ GBW împărțit la amplificare: un GBW de 1 MHz la amplificarea 100 dă o bandă de 10 kHz. O excursie completă de 10 V la 20 kHz cere SR ≥ 2π × 20 kHz × 5 V = 0,63 V/µs.",
        },
      },
      {
        name: { en: "Input offset voltage and drift", ro: "Tensiune de decalaj la intrare și deriva ei" },
        sym: "V_OS",
        typical: { en: "2 mV typical, 7 mV max (LM358), up to 4.5 mV (MCP6002), 10 µV max with 0.05 µV/°C (zero-drift OPA2333)", ro: "Tipic 2 mV, maxim 7 mV (LM358), până la 4,5 mV (MCP6002), maxim 10 µV cu 0,05 µV/°C (OPA2333, cu derivă zero)" },
        why: {
          en: "The offset is multiplied by the noise gain. 5 mV at a gain of 100 puts 0.5 V of error on the output, the size of 600 steps of a 12-bit ADC at 3.3 V.",
          ro: "Tensiunea de decalaj se înmulțește cu amplificarea de zgomot a circuitului. La amplificarea 100, 5 mV produc la ieșire o eroare de 0,5 V, cât 600 de trepte ale unui convertor de 12 biți cu referință de 3,3 V.",
        },
      },
      {
        name: { en: "Input bias current", ro: "Curent de polarizare a intrărilor" },
        sym: "I_B",
        typical: { en: "Bipolar: 20 to 500 nA (LM358, NE5532). JFET: about 50 pA (TL072). CMOS: about 1 pA (MCP6002).", ro: "Intrare bipolară: între 20 și 500 nA (LM358, NE5532). Intrare JFET: circa 50 pA (TL072). Intrare CMOS: circa 1 pA (MCP6002)." },
        why: {
          en: "The bias current flows through the source resistance. 100 nA through 1 MΩ is 100 mV of error, so pH probes, photodiodes and high-value dividers need JFET or CMOS inputs.",
          ro: "Curentul de polarizare trece prin rezistența internă a sursei de semnal. Un curent de 100 nA printr-o rezistență de 1 MΩ produce o eroare de 100 mV, de aceea sondele de pH, fotodiodele și divizoarele cu rezistențe mari cer amplificatoare cu intrare JFET sau CMOS.",
        },
      },
      {
        name: { en: "Input voltage noise density", ro: "Densitatea spectrală a zgomotului de tensiune la intrare" },
        sym: "e_n",
        typical: { en: "5 nV/√Hz (NE5532), 18 nV/√Hz (TL072), about 30 to 60 nV/√Hz (low-power CMOS)", ro: "5 nV/√Hz (NE5532), 18 nV/√Hz (TL072), circa 30 până la 60 nV/√Hz (amplificatoare CMOS cu consum mic)" },
        why: {
          en: "Over 20 kHz, 18 nV/√Hz gives 18 × √20 000 = 2.5 µV at the input. It matters for microphones and strain gauges, not for a thermistor read once a second.",
          ro: "Într-o bandă de 20 kHz, o densitate de 18 nV/√Hz dă 18 × √20 000 = 2,5 µV la intrare. Zgomotul contează la microfoane și la mărcile tensometrice, nu la un termistor citit o dată pe secundă.",
        },
      },
      {
        name: { en: "Output current and capacitive load", ro: "Curent de ieșire și sarcină capacitivă" },
        sym: "I_O, C_L",
        typical: { en: "Short-circuit current 20 to 40 mA. Many parts are stable only up to 100 pF to 1 nF of load.", ro: "Curent de scurtcircuit între 20 și 40 mA. Multe piese rămân stabile doar până la o sarcină capacitivă de 100 pF, cel mult 1 nF." },
        why: {
          en: "A shielded cable of 1 m has about 100 pF and can make a buffer oscillate. Put 50 Ω to 100 Ω in series with the output to isolate the cable.",
          ro: "Un cablu ecranat de 1 m are circa 100 pF și poate face un repetor să oscileze. Un rezistor de 50 Ω până la 100 Ω montat în serie cu ieșirea separă capacitatea cablului de amplificator.",
        },
      },
    ],
    choose: [
      {
        title: { en: "Start from the supply", ro: "Alimentarea ca punct de plecare" },
        text: {
          en: "Write down the supply and whether it is single or dual. On 3.3 V or 5 V single supply, look only at rail-to-rail CMOS parts rated for 1.8 to 5.5 V.",
          ro: "Se stabilește tensiunea de alimentare și dacă alimentarea este simplă sau dublă. La alimentare simplă de 3,3 V sau 5 V intră în discuție doar piesele CMOS rail-to-rail specificate pentru 1,8 până la 5,5 V.",
        },
      },
      {
        title: { en: "Check input and output ranges", ro: "Verificarea domeniilor de intrare și de ieșire" },
        text: {
          en: "Every input voltage must sit inside V_CM, and every output inside the swing at your load. Leave 50 to 100 mV from each rail even for rail-to-rail types.",
          ro: "Orice tensiune de intrare trebuie să se încadreze în domeniul V_CM, iar orice tensiune de ieșire în excursia garantată pentru sarcina reală. Chiar și la tipurile rail-to-rail se păstrează o rezervă de 50 până la 100 mV față de fiecare tensiune de alimentare.",
        },
      },
      {
        title: { en: "Budget the DC error", ro: "Estimarea erorii în curent continuu" },
        text: {
          en: "Output error ≈ gain × (V_OS + I_B × R_source). Keep it under one ADC step, or under the accuracy the job needs.",
          ro: "Eroarea la ieșire ≈ amplificarea × (V_OS + I_B × R_sursă). Ea trebuie să rămână sub o treaptă a convertorului analog-numeric sau sub precizia cerută de aplicație.",
        },
      },
      {
        title: { en: "Check bandwidth and slew rate", ro: "Verificarea benzii și a vitezei de variație" },
        text: {
          en: "GBW must be at least 10 times gain × highest signal frequency, so the gain stays accurate. Then check SR ≥ 2π × f × V_peak.",
          ro: "Pentru ca amplificarea să rămână exactă, GBW trebuie să fie de cel puțin 10 ori mai mare decât produsul dintre amplificare și frecvența maximă a semnalului. Apoi se verifică dacă SR ≥ 2π × f × V_vârf.",
        },
      },
      {
        title: { en: "Use a comparator for on/off decisions", ro: "Comparatorul pentru detecția de prag" },
        text: {
          en: "An op-amp used open loop is slow to come out of saturation, often 10 µs or more. A comparator such as the LM393 is built for that job and has an open-collector output for any logic level.",
          ro: "Un amplificator operațional în buclă deschisă iese greu din saturație, adesea în 10 µs sau mai mult. Un comparator, de exemplu LM393, este proiectat pentru acest regim și are ieșire cu colector în gol, compatibilă cu orice nivel logic.",
        },
      },
      {
        title: { en: "Look at quiescent current for batteries", ro: "Curentul de repaus la alimentarea din baterii" },
        text: {
          en: "Supply current runs from about 1 µA to 10 mA per channel. On a coin cell, 100 µA alone empties 220 mAh in about 3 months.",
          ro: "Curentul consumat variază între circa 1 µA și 10 mA pe canal. Numai acest consum, dacă este de 100 µA, descarcă o baterie pastilă de 220 mAh în circa 3 luni.",
        },
      },
    ],
    example: {
      title: { en: "Amplifying a 0 to 50 mV sensor for a 3.3 V ADC", ro: "Amplificarea semnalului de 0 până la 50 mV al unui senzor pentru un convertor analog-numeric de 3,3 V" },
      given: [
        { en: "Sensor output: 0 to 50 mV, source resistance 1 kΩ, changes slower than 100 Hz", ro: "Ieșirea senzorului: 0 până la 50 mV, rezistență internă 1 kΩ, semnal cu frecvență sub 100 Hz" },
        { en: "Single supply 3.3 V, no negative rail", ro: "Alimentare simplă de 3,3 V, fără tensiune negativă" },
        { en: "12-bit ADC with a 3.3 V reference: one step is 3.3 / 4096 = 0.81 mV", ro: "Convertor analog-numeric de 12 biți cu referință de 3,3 V: o treaptă are 3,3 / 4096 = 0,81 mV" },
      ],
      steps: [
        { en: "Leave room below the rail: aim for 3.0 V at full scale. Gain = 3.0 / 0.050 = 60.", ro: "Se păstrează o rezervă sub tensiunea de alimentare, cu 3,0 V la capăt de scală. Amplificarea = 3,0 / 0,050 = 60." },
        { en: "Non-inverting stage: G = 1 + R_f / R_g. With R_g = 1.00 kΩ, R_f = 59.0 kΩ, an E96 value, both 0.1 %.", ro: "Etaj neinversor: G = 1 + R_f / R_g. Cu R_g = 1,00 kΩ rezultă R_f = 59,0 kΩ, valoare din seria E96, ambele rezistoare cu toleranța de 0,1 %." },
        { en: "Offset with an MCP6002: 4.5 mV max × 60 = 270 mV, which is 270 / 0.81 = 330 ADC steps. Too much.", ro: "Decalajul cu un MCP6002: maxim 4,5 mV × 60 = 270 mV, adică 270 / 0,81 = 330 de trepte ale convertorului. Eroarea este prea mare." },
        { en: "Offset with a zero-drift OPA2333: 10 µV max × 60 = 0.6 mV, under one ADC step. The bias current of a few hundred pA through 1 kΩ adds well under 1 µV.", ro: "Decalajul cu un OPA2333, cu derivă zero: maxim 10 µV × 60 = 0,6 mV, sub o treaptă a convertorului. Curentul de polarizare, de câteva sute de pA, adaugă pe rezistența de 1 kΩ mult sub 1 µV." },
        { en: "Bandwidth: 350 kHz / 60 = 5.8 kHz, 58 times the 100 Hz signal.", ro: "Banda: 350 kHz / 60 = 5,8 kHz, de 58 de ori mai mare decât frecvența semnalului, de 100 Hz." },
        { en: "Swing: the output gets to within about 70 mV of ground, so inputs under 70 / 60 = 1.2 mV read as 1.2 mV. Accept this or bias the sensor slightly above 0 V.", ro: "Excursia: ieșirea coboară până la circa 70 mV față de masă, deci tensiunile de intrare sub 70 / 60 = 1,2 mV se citesc ca 1,2 mV. Eroarea se acceptă sau senzorul se polarizează puțin peste 0 V." },
      ],
      result: {
        en: "An OPA2333 as a non-inverting amplifier with 59.0 kΩ and 1.00 kΩ, gain 60. A 1 kΩ and 1 µF RC filter before the ADC removes noise above 160 Hz.",
        ro: "Un OPA2333 în montaj neinversor, cu 59,0 kΩ și 1,00 kΩ, amplificare 60. Un filtru RC de 1 kΩ și 1 µF plasat înaintea convertorului elimină zgomotul de peste 160 Hz.",
      },
    },
    parts: [
      {
        part: "LM358",
        kind: { en: "Dual bipolar op-amp, single supply", ro: "Amplificator operațional dublu bipolar, alimentare simplă" },
        specs: { en: "3 to 32 V, 1 MHz, 0.3 V/µs, input range includes ground, output up to V+ − 1.5 V", ro: "3 până la 32 V, 1 MHz, 0,3 V/µs, domeniul de intrare include masa, ieșirea până la V+ − 1,5 V" },
        use: { en: "Cheap DC stages on 5 to 24 V, current sensing on the low side", ro: "Etaje ieftine de curent continuu alimentate la 5 până la 24 V, măsurarea curentului pe minus" },
      },
      {
        part: "TL072",
        kind: { en: "Dual JFET-input op-amp, dual supply", ro: "Amplificator operațional dublu cu intrare JFET, alimentare dublă" },
        specs: { en: "±5 to ±18 V, 3 MHz, 13 V/µs, I_B about 50 pA, 18 nV/√Hz", ro: "±5 până la ±18 V, 3 MHz, 13 V/µs, I_B circa 50 pA, 18 nV/√Hz" },
        use: { en: "Audio and active filters on ±12 V or ±15 V", ro: "Etaje audio și filtre active alimentate la ±12 V sau ±15 V" },
      },
      {
        part: "NE5532",
        kind: { en: "Dual low-noise bipolar op-amp", ro: "Amplificator operațional dublu bipolar, cu zgomot mic" },
        specs: { en: "±3 to ±20 V, 10 MHz, 9 V/µs, 5 nV/√Hz, drives 600 Ω", ro: "±3 până la ±20 V, 10 MHz, 9 V/µs, 5 nV/√Hz, poate debita pe 600 Ω" },
        use: { en: "Microphone preamps and audio line drivers", ro: "Preamplificatoare de microfon și etaje de linie audio" },
      },
      {
        part: "MCP6002",
        kind: { en: "Dual CMOS rail-to-rail input and output", ro: "Amplificator operațional dublu CMOS, cu intrare și ieșire rail-to-rail" },
        specs: { en: "1.8 to 6 V, 1 MHz, 100 µA per channel, I_B about 1 pA, V_OS up to 4.5 mV", ro: "1,8 până la 6 V, 1 MHz, 100 µA pe canal, I_B circa 1 pA, V_OS până la 4,5 mV" },
        use: { en: "Buffers and low-gain stages next to a 3.3 V MCU", ro: "Repetoare și etaje cu amplificare mică lângă un microcontroler de 3,3 V" },
      },
      {
        part: "OPA2333",
        kind: { en: "Dual zero-drift CMOS, rail-to-rail", ro: "Amplificator operațional dublu CMOS cu derivă zero, rail-to-rail" },
        specs: { en: "1.8 to 5.5 V, V_OS 10 µV max, 0.05 µV/°C, 350 kHz, 17 µA", ro: "1,8 până la 5,5 V, V_OS maxim 10 µV, 0,05 µV/°C, 350 kHz, 17 µA" },
        use: { en: "High-gain sensor and shunt amplifiers, battery devices", ro: "Amplificarea mare a semnalelor de la senzori și șunturi, aparate alimentate din baterii" },
      },
      {
        part: "LM393",
        kind: { en: "Dual comparator, open-collector output", ro: "Comparator dublu, ieșire cu colector în gol" },
        specs: { en: "2 to 36 V, input range includes ground, needs a pull-up resistor", ro: "2 până la 36 V, domeniul de intrare include masa, are nevoie de un rezistor de pull-up" },
        use: { en: "Threshold detectors, with the pull-up tied to 3.3 V or 5 V logic", ro: "Detectoare de prag, cu rezistorul de pull-up legat la alimentarea logicii de 3,3 V sau 5 V" },
      },
    ],
    mistakes: [
      {
        wrong: { en: "Using an LM358 or TL072 on a 3.3 V supply and expecting 0 to 3.3 V out", ro: "Folosirea unui LM358 sau TL072 la 3,3 V, în așteptarea unei ieșiri de 0 până la 3,3 V" },
        right: { en: "The LM358 stops 1.5 V below V+ and the TL072 does not run at all. Use a rail-to-rail CMOS part.", ro: "Ieșirea lui LM358 nu urcă mai sus de V+ − 1,5 V, iar TL072 nu funcționează deloc la această tensiune. Se folosește o piesă CMOS rail-to-rail." },
      },
      {
        wrong: { en: "Using an op-amp as a comparator", ro: "Folosirea unui amplificator operațional drept comparator" },
        right: { en: "It is slow out of saturation and may oscillate at the threshold. Use a comparator with 5 to 50 mV of hysteresis.", ro: "Amplificatorul iese greu din saturație și poate oscila în jurul pragului. Se folosește un comparator cu histerezis de 5 până la 50 mV." },
      },
      {
        wrong: { en: "Forgetting the 100 nF decoupling capacitor", ro: "Omiterea condensatorului de decuplare de 100 nF" },
        right: { en: "Supply ringing feeds back into the output. Put 100 nF next to every supply pin.", ro: "Oscilațiile de pe linia de alimentare ajung, prin reacție, la ieșire. Lângă fiecare pin de alimentare se montează un condensator de 100 nF." },
      },
      {
        wrong: { en: "Leaving the inputs of an unused channel open", ro: "Intrările unui canal nefolosit lăsate în gol" },
        right: { en: "A floating channel can oscillate and draw extra current. Wire it as a follower with its + input at mid-supply.", ro: "Un canal cu intrările în gol poate oscila și consumă curent suplimentar. Canalul se conectează ca repetor, cu intrarea + la jumătatea tensiunii de alimentare." },
      },
    ],
    lessons: [
      { slug: "active-components", section: "Integrated circuits and the op-amp" },
      { slug: "op-amp-ideal", section: "Without feedback: the comparator" },
      { slug: "op-amp-ideal", section: "Real limits" },
      { slug: "op-amp-amplifiers", section: "The non-inverting amplifier" },
      { slug: "op-amp-amplifiers", section: "Clipping and bandwidth" },
      { slug: "active-filters-oscillators", section: "Why put an op-amp in a filter" },
    ],
  },
  regulator: {
    params: [
      {
        name: { en: "Output voltage and accuracy", ro: "Tensiunea de ieșire și precizia ei" },
        sym: "V_OUT",
        typical: { en: "Fixed 1.8, 3.3, 5 V or adjustable. ±4 % (7805 over temperature), ±1 to ±2 % (modern LDOs)", ro: "Fixă 1,8, 3,3, 5 V sau reglabilă. ±4 % (7805 în tot domeniul de temperatură), ±1 până la ±2 % (LDO moderne)" },
        why: {
          en: "When the supply is also the ADC reference, its error goes straight into every reading. A 3.3 V ±2 % part can give 3.23 V to 3.37 V.",
          ro: "Când tensiunea de alimentare servește și ca referință pentru convertorul analog-numeric, eroarea ei se regăsește direct în fiecare citire. Un stabilizator de 3,3 V ±2 % poate furniza între 3,23 V și 3,37 V.",
        },
      },
      {
        name: { en: "Dropout voltage", ro: "Cădere minimă de tensiune (dropout)" },
        sym: "V_DO",
        typical: { en: "2 V (7805), 1.1 to 1.3 V (LM1117, AMS1117), 0.2 to 0.3 V at full load (MCP1700, AP2112)", ro: "2 V (7805), între 1,1 și 1,3 V (LM1117, AMS1117), între 0,2 și 0,3 V la sarcină maximă (MCP1700, AP2112)" },
        why: {
          en: "The input must stay at V_OUT + V_DO or above. A Li-ion cell at 3.6 V cannot feed an AMS1117-3.3, but it can feed an AP2112-3.3 down to about 3.55 V.",
          ro: "Tensiunea de intrare trebuie să fie cel puțin V_OUT + V_DO. O celulă Li-ion de 3,6 V nu poate alimenta un AMS1117-3.3, dar poate alimenta un AP2112-3.3 până când se descarcă la circa 3,55 V.",
        },
      },
      {
        name: { en: "Maximum input voltage and output current", ro: "Tensiunea maximă de intrare și curentul maxim de ieșire" },
        sym: "V_IN(max), I_OUT",
        typical: { en: "7805: 35 V, 1 A. AMS1117: 15 V, 1 A. MCP1700: 6 V, 250 mA. AP2112: 6 V, 600 mA. LM2596: 40 V, 3 A.", ro: "7805: 35 V, 1 A. AMS1117: 15 V, 1 A. MCP1700: 6 V, 250 mA. AP2112: 6 V, 600 mA. LM2596: 40 V, 3 A." },
        why: {
          en: "Many low-power LDOs stop at 6 V and die on 12 V. A linear regulator usually reaches its heat limit long before its current limit.",
          ro: "Multe stabilizatoare LDO cu consum mic acceptă cel mult 6 V la intrare și se distrug la 12 V. Un stabilizator liniar atinge de obicei limita termică mult înainte de limita de curent.",
        },
      },
      {
        name: { en: "Quiescent current", ro: "Curent de repaus" },
        sym: "I_Q",
        typical: { en: "About 5 mA (7805, AMS1117), 55 µA (AP2112), 1.6 µA (MCP1700)", ro: "Circa 5 mA (7805, AMS1117), 55 µA (AP2112), 1,6 µA (MCP1700)" },
        why: {
          en: "On a battery it flows even while the MCU sleeps. 5 mA empties 3000 mAh in 25 days. 1.6 µA would take more than 200 years by itself.",
          ro: "La alimentarea din baterie, acest curent circulă și cât timp microcontrolerul este în modul de repaus. Un consum de 5 mA descarcă un acumulator de 3000 mAh în 25 de zile, pe când un consum de 1,6 µA l-ar descărca, singur, abia în peste 200 de ani.",
        },
      },
      {
        name: { en: "Power dissipation and thermal resistance", ro: "Puterea disipată și rezistența termică" },
        sym: "P_D, R_thJA",
        typical: { en: "P = (V_IN − V_OUT) × I. About 50 °C/W (TO-220, no heatsink), 60 to 100 °C/W (SOT-223), 200 °C/W or more (SOT-23)", ro: "P = (V_IN − V_OUT) × I. Circa 50 °C/W (TO-220 fără radiator), între 60 și 100 °C/W (SOT-223), 200 °C/W sau mai mult (SOT-23)" },
        why: {
          en: "Thermal shutdown acts near 150 °C. A SOT-223 at 1 W and 90 °C/W rises 90 °C, so on a 40 °C board it is already at its limit.",
          ro: "Protecția termică acționează în jur de 150 °C. O capsulă SOT-223 cu 90 °C/W, care disipă 1 W, se încălzește cu 90 °C, deci pe o placă aflată la 40 °C ajunge deja la limită.",
        },
      },
      {
        name: { en: "Output capacitor and ESR range", ro: "Condensatorul de ieșire și domeniul ESR" },
        sym: "C_OUT, ESR",
        typical: { en: "7805: 0.1 µF optional. LM1117 and AMS1117: 10 to 22 µF tantalum, ESR in a window. MCP1700, AP2112: 1 µF ceramic.", ro: "7805: 0,1 µF, opțional. LM1117 și AMS1117: 10 până la 22 µF cu tantal, cu ESR între anumite limite. MCP1700, AP2112: 1 µF ceramic." },
        why: {
          en: "Older LDOs need some ESR to stay stable. A ceramic capacitor with a few mΩ can make them oscillate. Use exactly the type the datasheet asks for.",
          ro: "Stabilizatoarele LDO mai vechi au nevoie de un ESR minim ca să rămână stabile, iar un condensator ceramic, cu ESR de câțiva mΩ, le poate face să oscileze. Se folosește exact tipul de condensator cerut în foaia de catalog.",
        },
      },
      {
        name: { en: "Ripple rejection, line and load regulation", ro: "Rejecția variațiilor tensiunii de alimentare, stabilizarea față de intrare și față de sarcină" },
        sym: "PSRR",
        typical: { en: "PSRR 60 to 80 dB at 120 Hz for a 7805, falling to 20 to 40 dB at 100 kHz. Load regulation 10 to 50 mV.", ro: "La 7805, PSRR este de 60 până la 80 dB la 120 Hz și scade la 20 până la 40 dB la 100 kHz. Variația cu sarcina: 10 până la 50 mV." },
        why: {
          en: "60 dB turns 1 V of mains ripple into 1 mV. At the 500 kHz of a buck converter the LDO filters little, so add an LC filter.",
          ro: "O rejecție de 60 dB reduce la 1 mV o ondulație de 1 V provenită de la rețea. La frecvența de 500 kHz a unui stabilizator coborâtor (buck), LDO-ul atenuează puțin, de aceea se adaugă un filtru LC.",
        },
      },
      {
        name: { en: "Switching regulator: efficiency, frequency and ripple", ro: "Stabilizator în comutație: randament, frecvență și ondulație" },
        sym: "η, f_SW",
        typical: { en: "Efficiency 80 to 95 %. f_SW 150 kHz (LM2596) to 1.5 MHz (MP1584) or more. Output ripple 10 to 50 mV.", ro: "Randament între 80 și 95 %. f_SW de la 150 kHz (LM2596) până la 1,5 MHz (MP1584) sau mai mult. Ondulația la ieșire între 10 și 50 mV." },
        why: {
          en: "A buck turns little power into heat, but adds ripple and EMI. A higher frequency allows a smaller inductor, but costs switching loss.",
          ro: "Un stabilizator coborâtor transformă în căldură o parte mică din putere, dar introduce ondulație și perturbații electromagnetice. O frecvență mai mare permite o bobină mai mică, în schimb crește pierderile în comutație.",
        },
      },
    ],
    choose: [
      {
        title: { en: "Compute the linear loss first", ro: "Calculul pierderilor stabilizatorului liniar" },
        text: {
          en: "P = (V_IN,max − V_OUT) × I_max. Under about 0.5 W a linear regulator in SOT-223 is fine. Above 1 to 2 W, use a buck converter.",
          ro: "P = (V_IN,max − V_OUT) × I_max. Sub circa 0,5 W, un stabilizator liniar în capsulă SOT-223 este potrivit. Peste 1 până la 2 W se folosește un stabilizator coborâtor (buck).",
        },
      },
      {
        title: { en: "Check the input range at both ends", ro: "Verificarea ambelor limite ale tensiunii de intrare" },
        text: {
          en: "The highest input, with spikes, must stay under V_IN max. The lowest input must stay above V_OUT + V_DO at full load.",
          ro: "Tensiunea maximă de intrare, inclusiv vârfurile, trebuie să rămână sub V_IN maxim. Tensiunea minimă de intrare trebuie să rămână peste V_OUT + V_DO la sarcină maximă.",
        },
      },
      {
        title: { en: "Check the junction temperature", ro: "Verificarea temperaturii joncțiunii" },
        text: {
          en: "T_j = T_ambient + P × R_thJA. Keep it under about 125 °C. Use the R_thJA for the copper area you will really have.",
          ro: "T_j = T_ambiant + P × R_thJA, care trebuie să rămână sub circa 125 °C. Se folosește valoarea R_thJA corespunzătoare suprafeței de cupru prevăzute efectiv pe cablaj.",
        },
      },
      {
        title: { en: "Match I_Q to the battery life", ro: "Corelarea curentului de repaus cu durata de funcționare pe baterie" },
        text: {
          en: "Battery life in hours = capacity / (I_Q + sleep current). For devices that sleep, take I_Q under 10 µA.",
          ro: "Durata de funcționare în ore = capacitatea / (I_Q + curentul în modul de repaus). La aparatele care stau mult timp în repaus se alege un stabilizator cu I_Q sub 10 µA.",
        },
      },
      {
        title: { en: "Fit the capacitors the datasheet asks for", ro: "Condensatoarele cerute de foaia de catalog" },
        text: {
          en: "Use the capacitance, type and ESR range from the datasheet, placed within about 5 mm of the pins. Add 0.1 to 1 µF on the input.",
          ro: "Se respectă capacitatea, tipul și domeniul ESR din foaia de catalog, iar condensatoarele se plasează la cel mult circa 5 mm de pini. La intrare se adaugă 0,1 până la 1 µF.",
        },
      },
      {
        title: { en: "Filter a buck for analog loads", ro: "Filtrarea ieșirii unui buck pentru circuite analogice" },
        text: {
          en: "For an ADC or audio stage, follow the buck with a low-noise LDO at 0.3 to 0.5 V of headroom, or an LC filter.",
          ro: "Pentru un convertor analog-numeric sau un etaj audio, după buck se montează un LDO cu zgomot mic, care lucrează cu o rezervă de 0,3 până la 0,5 V, sau un filtru LC.",
        },
      },
    ],
    example: {
      title: { en: "3.3 V at 300 mA from a 12 V supply", ro: "Obținerea a 3,3 V la 300 mA dintr-o alimentare de 12 V" },
      given: [
        { en: "Input 12 V, up to 13 V", ro: "Tensiunea de intrare: 12 V nominal, până la 13 V" },
        { en: "Load: ESP32 module, 300 mA peaks during Wi-Fi", ro: "Sarcina: modul ESP32, cu vârfuri de 300 mA în timpul transmisiei Wi-Fi" },
        { en: "Closed box, ambient up to 50 °C", ro: "Carcasă închisă, temperatură ambiantă până la 50 °C" },
      ],
      steps: [
        { en: "Linear loss: (13 − 3.3) × 0.3 = 2.9 W. Efficiency only 3.3 / 13 = 25 %.", ro: "Pierderile unui stabilizator liniar: (13 − 3,3) × 0,3 = 2,9 W, cu un randament de numai 3,3 / 13 = 25 %." },
        { en: "AMS1117 in SOT-223 at about 90 °C/W: rise 2.9 × 90 = 260 °C. It would shut down at once.", ro: "AMS1117 în SOT-223, cu circa 90 °C/W: creșterea de temperatură ar fi 2,9 × 90 = 260 °C, deci protecția termică l-ar opri imediat." },
        { en: "A linear part in TO-220 at 50 °C/W: rise 145 °C, so 195 °C. It needs a heatsink of about 20 °C/W in a closed box, and still wastes 75 % of the input power.", ro: "Un stabilizator liniar în TO-220, cu 50 °C/W: creșterea ar fi de 145 °C, deci joncțiunea ar ajunge la 195 °C. Ar fi nevoie de un radiator de circa 20 °C/W în carcasa închisă, iar 75 % din puterea de intrare s-ar pierde oricum în căldură." },
        { en: "Buck at 85 %: output 3.3 × 0.3 = 0.99 W, input 0.99 / 0.85 = 1.16 W, loss 0.17 W.", ro: "Stabilizator buck cu randament de 85 %: puterea de ieșire 3,3 × 0,3 = 0,99 W, puterea de intrare 0,99 / 0,85 = 1,16 W, pierderi 0,17 W." },
        { en: "Input current: 1.16 / 12 = 97 mA with the buck, against 300 mA with any linear regulator.", ro: "Curentul de intrare: 1,16 / 12 = 97 mA cu stabilizatorul buck, față de 300 mA cu orice stabilizator liniar." },
        { en: "An MP1584 module set to 3.3 V takes up to 28 V at its input. Its 3 A rating is the switch current limit; for continuous use about 1.5 A to 2 A is safe, still five times the 0.3 A needed.", ro: "Un modul MP1584 reglat la 3,3 V acceptă la intrare până la 28 V. Valoarea de 3 A din foaia de catalog este limita de curent a comutatorului; în regim permanent sunt sigure circa 1,5 ... 2 A, de cinci ori mai mult decât cei 0,3 A necesari." },
      ],
      result: {
        en: "An MP1584 buck module set to 3.3 V, with 22 µF ceramic on its output and 100 nF at the ESP32. It loses 0.17 W instead of 2.9 W.",
        ro: "Un modul buck MP1584 reglat la 3,3 V, cu un condensator ceramic de 22 µF la ieșire și 100 nF lângă ESP32. Pierderile sunt de 0,17 W în loc de 2,9 W.",
      },
    },
    parts: [
      {
        part: "LM7805",
        kind: { en: "Linear, fixed 5 V, TO-220", ro: "Stabilizator liniar fix de 5 V, TO-220" },
        specs: { en: "Input up to 35 V, 1 A, dropout 2 V, I_Q about 5 mA", ro: "Intrare până la 35 V, 1 A (1,5 A la unii producători), cădere minimă circa 2 V, I_Q circa 5 mA" },
        use: { en: "Simple 5 V rails from 9 to 12 V at under 200 mA", ro: "Alimentări simple de 5 V din 9 până la 12 V, pentru curenți sub 200 mA" },
      },
      {
        part: "AMS1117-3.3",
        kind: { en: "Linear LDO, SOT-223", ro: "Stabilizator liniar LDO, SOT-223" },
        specs: { en: "Input up to 15 V, 1 A, dropout about 1.1 to 1.3 V, I_Q about 5 mA, needs 22 µF tantalum", ro: "Intrare până la 15 V, 1 A, cădere minimă circa 1,1 până la 1,3 V, I_Q circa 5 mA, cere 22 µF tantal" },
        use: { en: "5 V USB to 3.3 V on development boards", ro: "Obținerea tensiunii de 3,3 V din cei 5 V de la USB, pe plăcile de dezvoltare" },
      },
      {
        part: "MCP1700-3302",
        kind: { en: "Low-I_Q LDO, SOT-23 or TO-92", ro: "LDO cu curent de repaus mic, SOT-23 sau TO-92" },
        specs: { en: "Input up to 6 V, 250 mA, I_Q 1.6 µA, dropout about 180 mV at 250 mA, 1 µF ceramic", ro: "Intrare până la 6 V, 250 mA, I_Q 1,6 µA, cădere minimă circa 180 mV la 250 mA, 1 µF ceramic" },
        use: { en: "Battery sensors that sleep most of the time", ro: "Senzori alimentați din baterie, care stau aproape tot timpul în repaus" },
      },
      {
        part: "AP2112K-3.3",
        kind: { en: "CMOS LDO, SOT-23-5, with enable pin", ro: "LDO CMOS, SOT-23-5, cu pin de activare" },
        specs: { en: "Input up to 6 V, 600 mA, dropout 250 mV at 600 mA, I_Q 55 µA", ro: "Intrare până la 6 V, 600 mA, cădere minimă 250 mV la 600 mA, I_Q 55 µA" },
        use: { en: "ESP32 boards fed from USB or one Li-ion cell", ro: "Plăci ESP32 alimentate din USB sau dintr-o celulă Li-ion" },
      },
      {
        part: "LM2596",
        kind: { en: "Buck converter, TO-220 or TO-263, often sold as a module", ro: "Stabilizator coborâtor (buck), TO-220 sau TO-263, des întâlnit sub formă de modul" },
        specs: { en: "Input up to 40 V, 3 A, 150 kHz, efficiency about 75 to 90 %", ro: "Intrare până la 40 V, 3 A, 150 kHz, randament circa 75 până la 90 %" },
        use: { en: "12 or 24 V to 5 V at 1 to 2 A", ro: "Obținerea a 5 V la 1 până la 2 A din 12 sau 24 V" },
      },
      {
        part: "MP1584",
        kind: { en: "Buck converter, SOIC-8, small modules", ro: "Stabilizator coborâtor (buck), SOIC-8, folosit în module mici" },
        specs: { en: "Input 4.5 to 28 V, 3 A switch limit (about 2 A continuous in practice), up to 1.5 MHz", ro: "Intrare 4,5 ... 28 V, limită de curent a comutatorului 3 A (în practică circa 2 A în regim permanent), până la 1,5 MHz" },
        use: { en: "Compact 3.3 V or 5 V rails from 12 V", ro: "Alimentări compacte de 3,3 V sau 5 V din 12 V" },
      },
    ],
    mistakes: [
      {
        wrong: { en: "Dropping 12 V to 3.3 V with an AMS1117 at a few hundred mA", ro: "Coborârea tensiunii de la 12 V la 3,3 V cu un AMS1117, la câteva sute de mA" },
        right: { en: "At 300 mA it must lose 2.6 W and shuts down. Use a buck, or a buck to 5 V followed by an LDO.", ro: "La 300 mA ar trebui să disipe 2,6 W, așa că protecția termică îl oprește. Se folosește un stabilizator buck sau un buck de 5 V urmat de un LDO." },
      },
      {
        wrong: { en: "Putting a ceramic capacitor on an old LDO that needs tantalum", ro: "Condensator ceramic la un LDO vechi care cere condensator cu tantal" },
        right: { en: "With ESR too low it can oscillate. Check the ESR window, or pick an LDO rated stable with ceramics.", ro: "Cu un ESR prea mic, stabilizatorul poate oscila. Se verifică domeniul ESR admis sau se alege un LDO declarat stabil cu condensatoare ceramice." },
      },
      {
        wrong: { en: "Running a battery device from a regulator with 5 mA of I_Q", ro: "Alimentarea unui aparat pe baterie printr-un stabilizator cu I_Q de 5 mA" },
        right: { en: "The regulator alone empties the cell in weeks. Use one with I_Q under 10 µA, such as the MCP1700.", ro: "Numai consumul stabilizatorului descarcă bateria în câteva săptămâni. Se folosește un stabilizator cu I_Q sub 10 µA, de exemplu MCP1700." },
      },
      {
        wrong: { en: "Feeding 12 V into an LDO rated 6 V", ro: "Aplicarea a 12 V la intrarea unui LDO de maximum 6 V" },
        right: { en: "MCP1700 and AP2112 accept 6 V at most. Read V_IN max before the output current.", ro: "MCP1700 și AP2112 acceptă la intrare cel mult 6 V. În foaia de catalog se verifică întâi V_IN maxim și abia apoi curentul de ieșire." },
      },
    ],
    lessons: [
      { slug: "zener-led", section: "The shunt regulator" },
      { slug: "zener-led", section: "Sizing the series resistor" },
      { slug: "diode-rectifier", section: "The bridge rectifier" },
      { slug: "microcontroller-intro", section: "Power and clock" },
      { slug: "microcontroller-intro", section: "Sleep modes" },
    ],
  },
  ic: {
    params: [
      {
        name: { en: "Absolute maximum ratings", ro: "Valori maxime absolute" },
        typical: { en: "Supply 7 V (74HC), 6.5 V (74LVC), 6 V (ATmega328P). 74HC inputs from −0.5 V to V_CC + 0.5 V.", ro: "Tensiunea de alimentare: 7 V (74HC), 6,5 V (74LVC), 6 V (ATmega328P). Intrările circuitelor 74HC: de la −0,5 V până la V_CC + 0,5 V." },
        why: {
          en: "These are limits for damage, not for operation. A 5 V signal on a 3.3 V chip is 1.2 V above V_CC + 0.5 V and pushes current through the input clamp diodes.",
          ro: "Acestea sunt limitele peste care circuitul se poate distruge, nu limite de funcționare. Un semnal de 5 V aplicat unui circuit alimentat la 3,3 V depășește cu 1,2 V valoarea V_CC + 0,5 V și forțează un curent prin diodele de protecție ale intrării.",
        },
      },
      {
        name: { en: "Recommended operating conditions", ro: "Condiții de funcționare recomandate" },
        sym: "V_CC",
        typical: { en: "2 to 6 V (74HC), 4.5 to 5.5 V (74HCT), 1.65 to 3.6 V (74LVC), 1.8 to 5.5 V (ATmega328P)", ro: "Între 2 și 6 V (74HC), între 4,5 și 5,5 V (74HCT), între 1,65 și 3,6 V (74LVC), între 1,8 și 5,5 V (ATmega328P)" },
        why: {
          en: "Only inside this table are the electrical specs guaranteed. The ATmega328P runs at 20 MHz only from 4.5 V, and at 3.3 V about 13 MHz at most.",
          ro: "Parametrii electrici sunt garantați numai în condițiile din acest tabel. ATmega328P funcționează la 20 MHz numai de la 4,5 V în sus, iar la 3,3 V cel mult la circa 13 MHz.",
        },
      },
      {
        name: { en: "Input and output logic levels", ro: "Praguri logice de intrare și niveluri de ieșire" },
        sym: "V_IH, V_IL, V_OH, V_OL",
        typical: { en: "74HC at 5 V: V_IH 3.5 V (0.7 × V_CC), V_IL 1.5 V. 74HCT at 5 V and 74LVC at 3.3 V: V_IH 2.0 V, V_IL 0.8 V. CMOS V_OH near V_CC.", ro: "74HC la 5 V: V_IH 3,5 V (0,7 × V_CC), V_IL 1,5 V. 74HCT la 5 V și 74LVC la 3,3 V: V_IH 2,0 V, V_IL 0,8 V. La ieșirile CMOS, V_OH este aproape de V_CC." },
        why: {
          en: "The driver's V_OH must be above the receiver's V_IH, and its V_OL below V_IL. A 3.3 V output into a 74HC at 5 V fails, because 3.3 V is under 3.5 V. A 74HCT accepts it.",
          ro: "V_OH al circuitului care transmite trebuie să fie peste V_IH al circuitului care recepționează, iar V_OL sub V_IL. O ieșire de 3,3 V legată la un 74HC alimentat la 5 V nu funcționează, deoarece 3,3 V este sub 3,5 V. Un 74HCT acceptă acest nivel.",
        },
      },
      {
        name: { en: "Output drive current", ro: "Curentul de ieșire" },
        sym: "I_OH, I_OL",
        typical: { en: "±4 mA (74HC at 4.5 V), ±24 mA (74LVC at 3 V), 20 mA recommended per pin (ATmega328P), up to 200 mA (NE555)", ro: "±4 mA (74HC la 4,5 V), ±24 mA (74LVC la 3 V), 20 mA recomandat pe pin (ATmega328P), până la 200 mA (NE555)" },
        why: {
          en: "V_OH and V_OL are guaranteed only at this current. Above it the output sags. Check the limit on the total current through the supply pin as well.",
          ro: "V_OH și V_OL sunt garantate numai până la acest curent; peste el, nivelul ieșirii se abate de la valoarea garantată. Trebuie verificată și limita curentului total prin pinul de alimentare.",
        },
      },
      {
        name: { en: "Temperature grade", ro: "Clasa de temperatură" },
        sym: "T_A",
        typical: { en: "Commercial 0 to 70 °C, industrial −40 to 85 °C, automotive AEC-Q100 −40 to 125 °C", ro: "Clasa comercială între 0 și 70 °C, clasa industrială între −40 și 85 °C, clasa auto, calificată AEC-Q100 gradul 1, între −40 și 125 °C" },
        why: {
          en: "A commercial part in a car or outdoors is outside its spec in winter. The grade is usually one letter in the order code, so read the full part number.",
          ro: "O piesă din clasa comercială montată într-un autovehicul sau în exterior lucrează iarna în afara specificației. Clasa de temperatură este indicată de obicei printr-o literă din codul de comandă, de aceea trebuie citit codul complet al piesei.",
        },
      },
      {
        name: { en: "Package", ro: "Capsulă" },
        typical: { en: "DIP 2.54 mm pitch, SOIC 1.27 mm, TSSOP 0.65 mm, QFN 0.4 to 0.5 mm, BGA with balls under the body", ro: "DIP cu pas de 2,54 mm, SOIC 1,27 mm, TSSOP 0,65 mm, QFN 0,4 până la 0,5 mm, BGA cu bile sub capsulă" },
        why: {
          en: "DIP fits a breadboard. SOIC is easy to solder by hand. QFN needs paste and hot air for its center pad, and BGA needs a reflow oven and X-ray to inspect.",
          ro: "Capsula DIP se montează direct pe placa de test (breadboard). SOIC se lipește ușor manual. QFN cere pastă de lipit și aer cald pentru padul central, iar BGA cere cuptor de lipire și inspecție cu raze X.",
        },
      },
      {
        name: { en: "ESD rating", ro: "Rezistență la descărcări electrostatice" },
        sym: "HBM, CDM",
        typical: { en: "Human body model 2 kV typical, up to 8 kV or 15 kV on interface chips such as USB and RS-485 transceivers", ro: "Tipic 2 kV după modelul corpului uman, până la 8 kV sau 15 kV la circuitele de interfață, de exemplu la transceiverele USB și RS-485" },
        why: {
          en: "2 kV covers careful handling, not a pin wired to a connector. A touch can reach 8 kV, so add a TVS diode on every line that leaves the board.",
          ro: "Valoarea de 2 kV acoperă manipularea atentă, nu și un pin legat la un conector. O atingere poate produce 8 kV, de aceea fiecare linie care iese de pe placă se protejează cu o diodă TVS.",
        },
      },
      {
        name: { en: "Lifecycle and second sources", ro: "Ciclul de viață al produsului și sursele alternative" },
        typical: { en: "Active, NRND (not recommended for new designs), EOL or obsolete. 74HC and 555: many makers. Most MCUs: one maker.", ro: "Activ, NRND (nerecomandat pentru proiecte noi), EOL (sfârșit de producție) sau scos din fabricație. 74HC și 555 au mulți producători, majoritatea microcontrolerelor un singur producător." },
        why: {
          en: "An NRND part may be gone in 1 to 2 years. Check the status at the maker and two distributors before you lay out the board.",
          ro: "O piesă NRND poate dispărea de pe piață în 1 până la 2 ani. Înainte de proiectarea cablajului, stadiul piesei se verifică la producător și la doi distribuitori.",
        },
      },
    ],
    choose: [
      {
        title: { en: "Fix the supply and the logic levels", ro: "Stabilirea alimentării și a nivelurilor logice" },
        text: {
          en: "List every voltage the chip touches. For each link check V_OH ≥ V_IH + 0.4 V and V_OL ≤ V_IL − 0.4 V, so a noise margin of 0.4 V is left.",
          ro: "Se inventariază toate tensiunile la care este conectat circuitul. Pentru fiecare legătură se verifică V_OH ≥ V_IH + 0,4 V și V_OL ≤ V_IL − 0,4 V, astfel încât să rămână o margine de zgomot de 0,4 V.",
        },
      },
      {
        title: { en: "Pick the logic family", ro: "Alegerea familiei logice" },
        text: {
          en: "74HC for 2 to 6 V with CMOS levels. 74HCT at 5 V to accept 3.3 V inputs. 74LVC at 3.3 V, whose inputs tolerate 5.5 V.",
          ro: "Familia 74HC se folosește între 2 și 6 V, cu praguri CMOS. Familia 74HCT, la 5 V, acceptă intrări de 3,3 V. Familia 74LVC, la 3,3 V, are intrări care suportă 5,5 V.",
        },
      },
      {
        title: { en: "Check the drive current", ro: "Verificarea curentului de ieșire" },
        text: {
          en: "Add up what each output feeds: LEDs, pull-ups, cables. Keep it under the I_OH and I_OL the levels are specified at, and under the total for the package.",
          ro: "Se însumează curenții ceruți de tot ce comandă fiecare ieșire: LED-uri, rezistoare de pull-up, cabluri. Suma trebuie să rămână sub curenții I_OH și I_OL la care sunt garantate nivelurile și sub curentul total admis pe capsulă.",
        },
      },
      {
        title: { en: "Match the temperature grade", ro: "Alegerea clasei de temperatură" },
        text: {
          en: "Indoors 0 to 70 °C is enough. Outdoors and in industry take −40 to 85 °C. In a car take AEC-Q100 to 125 °C.",
          ro: "Pentru aparatele de interior este suficientă clasa comercială, de la 0 la 70 °C. În exterior și în mediu industrial se alege clasa de la −40 la 85 °C, iar în autovehicule o piesă calificată AEC-Q100, de obicei de gradul 1, până la 125 °C.",
        },
      },
      {
        title: { en: "Pick a package you can build", ro: "Alegerea unei capsule compatibile cu mijloacele de montaj" },
        text: {
          en: "Use DIP for a breadboard and SOIC or TSSOP for a hand-soldered board. Choose QFN or BGA only if you have paste and a reflow oven.",
          ro: "Pe placa de test se folosește capsula DIP, iar pe un cablaj lipit manual capsulele SOIC sau TSSOP. Capsulele QFN și BGA se aleg numai dacă sunt disponibile pastă de lipit și cuptor de lipire.",
        },
      },
      {
        title: { en: "Check stock and status", ro: "Verificarea stocului și a stadiului de producție" },
        text: {
          en: "Choose an active part with stock at two or more distributors. Prefer a function that several makers sell under the same pinout.",
          ro: "Se alege o piesă în producție curentă, aflată în stoc la cel puțin doi distribuitori. Sunt de preferat funcțiile oferite de mai mulți producători, cu aceeași dispunere a pinilor.",
        },
      },
    ],
    example: {
      title: { en: "Connecting a 5 V sensor output to a 3.3 V MCU", ro: "Conectarea ieșirii unui senzor de 5 V la un microcontroler de 3,3 V" },
      given: [
        { en: "Sensor: 5 V supply, push-pull data output, V_OH ≥ 4.4 V, signal up to 4 MHz", ro: "Senzor: alimentare 5 V, ieșire de date push-pull, V_OH ≥ 4,4 V, semnal până la 4 MHz" },
        { en: "MCU: ESP32 at 3.3 V, V_IH = 0.75 × 3.3 = 2.48 V, pins take at most 3.6 V", ro: "Microcontroler: ESP32 alimentat la 3,3 V, V_IH = 0,75 × 3,3 = 2,48 V, tensiunea maximă pe pini 3,6 V" },
        { en: "Pin and trace capacitance about 10 pF", ro: "Capacitatea pinului și a traseului: circa 10 pF" },
      ],
      steps: [
        { en: "Direct link: 4.4 V on a 3.6 V pin forces current through the clamp diode. Rejected.", ro: "Legătura directă: 4,4 V aplicați unui pin de maximum 3,6 V forțează un curent prin dioda de protecție. Varianta se exclude." },
        { en: "Divider 10 kΩ and 20 kΩ: 5 × 20 / 30 = 3.33 V. Source resistance 6.7 kΩ, so τ = 6.7 kΩ × 10 pF = 67 ns.", ro: "Divizor cu 10 kΩ și 20 kΩ: 5 × 20 / 30 = 3,33 V. Rezistența echivalentă a sursei este 6,7 kΩ, deci τ = 6,7 kΩ × 10 pF = 67 ns." },
        { en: "Rising to 2.48 V is 74 % of 3.33 V, which takes 1.36 τ = 91 ns. Half a 4 MHz period is 125 ns, so too little margin.", ro: "Până la 2,48 V, adică 74 % din 3,33 V, tensiunea crește în 1,36 τ = 91 ns. O semiperioadă la 4 MHz durează 125 ns, deci rezerva este prea mică." },
        { en: "A 74HC buffer at 3.3 V: its inputs clamp to V_CC, like the ESP32. Rejected.", ro: "Un buffer 74HC alimentat la 3,3 V: intrările lui au diode de protecție spre V_CC, ca și ESP32. Varianta se exclude." },
        { en: "A 74LVC1T45 with V_CCA = 5 V and V_CCB = 3.3 V: the A input needs 0.7 × 5 = 3.5 V and gets 4.4 V. The B output swings to 3.3 V, above the 2.48 V V_IH.", ro: "Un 74LVC1T45 cu V_CCA = 5 V și V_CCB = 3,3 V: intrarea A cere 0,7 × 5 = 3,5 V și primește 4,4 V. Ieșirea B urcă până la 3,3 V, peste pragul V_IH de 2,48 V." },
        { en: "Tie DIR to V_CCA for the A to B direction, and put 100 nF on each supply pin.", ro: "Pinul DIR se leagă la V_CCA, pentru sensul de la A spre B, iar pe fiecare pin de alimentare se montează un condensator de 100 nF." },
      ],
      result: {
        en: "A 74LVC1T45 in SOT-23-6, fixed in the A to B direction. It adds a few nanoseconds of delay, against 91 ns for the divider.",
        ro: "Un 74LVC1T45 în capsulă SOT-23-6, cu sensul fixat de la A spre B. Întârzierea introdusă este de câteva nanosecunde, față de 91 ns în cazul divizorului.",
      },
    },
    parts: [
      {
        part: "NE555",
        kind: { en: "Bipolar timer, DIP-8 or SOIC-8", ro: "Temporizator bipolar, DIP-8 sau SOIC-8" },
        specs: { en: "4.5 to 16 V, output up to 200 mA, supply current a few mA", ro: "4,5 până la 16 V, ieșire până la 200 mA, curent de alimentare de câțiva mA" },
        use: { en: "Oscillators, delays and PWM without software. The CMOS TLC555 runs from 2 V.", ro: "Oscilatoare, temporizări și PWM fără program. Varianta CMOS, TLC555, funcționează de la 2 V." },
      },
      {
        part: "74HC00",
        kind: { en: "Quad 2-input NAND, CMOS levels", ro: "Patru porți ȘI-NU (NAND) cu 2 intrări, praguri CMOS" },
        specs: { en: "2 to 6 V, V_IH 0.7 × V_CC, ±4 mA, about 10 ns at 5 V", ro: "2 până la 6 V, V_IH 0,7 × V_CC, ±4 mA, circa 10 ns la 5 V" },
        use: { en: "Glue logic on one supply rail", ro: "Logică auxiliară de interconectare, pe o singură tensiune de alimentare" },
      },
      {
        part: "74HCT00",
        kind: { en: "Quad 2-input NAND, TTL input levels", ro: "Patru porți ȘI-NU (NAND) cu 2 intrări, praguri de intrare TTL" },
        specs: { en: "4.5 to 5.5 V, V_IH 2.0 V, outputs swing to 5 V", ro: "4,5 până la 5,5 V, V_IH 2,0 V, ieșirile ajung la 5 V" },
        use: { en: "3.3 V signals into a 5 V system", ro: "Transmiterea semnalelor de 3,3 V către un sistem de 5 V" },
      },
      {
        part: "74LVC1T45",
        kind: { en: "One-bit dual-supply level translator, SOT-23-6", ro: "Translator de nivel pe un bit, cu alimentare dublă, SOT-23-6" },
        specs: { en: "Each side 1.65 to 5.5 V, direction pin, up to 24 mA at 3 V", ro: "Fiecare parte între 1,65 și 5,5 V, pin de direcție, până la 24 mA la 3 V" },
        use: { en: "Fast push-pull signals between 5 V and 3.3 V", ro: "Semnale push-pull rapide între 5 V și 3,3 V" },
      },
      {
        part: "TXS0108E",
        kind: { en: "8-bit auto-direction level translator, TSSOP-20", ro: "Translator de nivel pe 8 biți, cu detecția automată a sensului, TSSOP-20" },
        specs: { en: "A side 1.2 to 3.6 V, B side 1.65 to 5.5 V, weak drive, no direction pin", ro: "Partea A între 1,2 și 3,6 V, partea B între 1,65 și 5,5 V, curent de ieșire mic, fără pin de direcție" },
        use: { en: "Many lines into light loads. Not for heavy pull-ups or long cables.", ro: "Multe linii cu sarcini mici. Nu este potrivit pentru rezistoare de pull-up de valoare mică sau pentru cabluri lungi." },
      },
      {
        part: "ATmega328P",
        kind: { en: "8-bit AVR microcontroller, DIP-28, TQFP-32 or QFN-32", ro: "Microcontroler AVR de 8 biți, DIP-28, TQFP-32 sau QFN-32" },
        specs: { en: "1.8 to 5.5 V, up to 20 MHz, 32 kB flash, 2 kB RAM, 40 mA max per pin", ro: "Între 1,8 și 5,5 V, până la 20 MHz, 32 kB flash, 2 kB RAM, maximum 40 mA pe pin" },
        use: { en: "Arduino Uno and simple 5 V control boards", ro: "Arduino Uno și plăci simple de comandă la 5 V" },
      },
    ],
    mistakes: [
      {
        wrong: { en: "Designing to the absolute maximum ratings", ro: "Proiectarea la valorile maxime absolute" },
        right: { en: "Stay inside the recommended operating conditions. At the absolute limits nothing is guaranteed.", ro: "Circuitul trebuie să lucreze în condițiile de funcționare recomandate. La valorile maxime absolute niciun parametru nu mai este garantat." },
      },
      {
        wrong: { en: "Leaving unused CMOS inputs floating", ro: "Intrări CMOS nefolosite lăsate în gol" },
        right: { en: "A floating input sits near mid-supply, both output transistors conduct and the chip draws mA. Tie every unused input to V_CC or ground.", ro: "O intrare în gol ajunge în jurul jumătății tensiunii de alimentare, ambele tranzistoare ale etajului conduc simultan, iar circuitul consumă câțiva mA. Fiecare intrare nefolosită se leagă la V_CC sau la masă." },
      },
      {
        wrong: { en: "Feeding a 3.3 V output into a 74HC at 5 V", ro: "Conectarea unei ieșiri de 3,3 V la un 74HC alimentat la 5 V" },
        right: { en: "The 74HC needs 3.5 V for a 1. Use a 74HCT, whose V_IH is 2.0 V.", ro: "Un 74HC cere cel puțin 3,5 V pentru nivelul 1. Se folosește un 74HCT, care are V_IH de 2,0 V." },
      },
      {
        wrong: { en: "Leaving out the 100 nF decoupling capacitor", ro: "Omiterea condensatorului de decuplare de 100 nF" },
        right: { en: "Each edge pulls a current spike from the supply. Put 100 nF within a few millimetres of every supply pin.", ro: "La fiecare front, circuitul consumă din alimentare un vârf de curent. La câțiva milimetri de fiecare pin de alimentare se montează un condensator de 100 nF." },
      },
    ],
    lessons: [
      { slug: "active-components", section: "Integrated circuits and the op-amp" },
      { slug: "boolean-logic", section: "Bits and logic levels" },
      { slug: "boolean-logic", section: "Inside a logic gate" },
      { slug: "microcontroller-intro", section: "Inside the chip" },
      { slug: "mcu-peripherals", section: "GPIO input" },
      { slug: "active-filters-oscillators", section: "Relaxation oscillators and the 555" },
    ],
  },
};
