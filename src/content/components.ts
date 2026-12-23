import type { L10n } from "@/i18n/config";

export type ComponentGroup = "passive" | "active" | "sources" | "electromechanical" | "sensors";

/** The drawing used for the card. Each value has an SVG symbol in the site. */
export type ComponentSymbol =
  | "resistor" | "potentiometer" | "capacitor" | "electrolytic" | "inductor" | "transformer" | "fuse" | "crystal"
  | "diode" | "zener" | "led" | "photodiode" | "npn" | "pnp" | "nmos" | "opamp" | "regulator" | "ic"
  | "battery" | "ac" | "solar"
  | "switch" | "button" | "relay" | "speaker" | "motor"
  | "thermistor" | "ldr";

export type ComponentCard = {
  id: string;                 // same as the symbol
  group: ComponentGroup;
  symbol: ComponentSymbol;
  name: L10n;                 // "Resistor" / "Rezistor"
  letter: string;             // reference designator on schematics: "R", "C", "L", "T", "F", "Y", "D", "Q", "U", "BT", "V", "S", "K", "LS", "M", "RT", "LDR"...
  quantity: L10n;             // the main quantity: "Resistance" / "Rezistență"
  unit: string;               // "Ω", "F", "H", "V", "A", "Hz", "W" ... (symbol only; "" if none)
  unitName: L10n;             // "ohm" / "ohm", "farad" / "farad"...
  formula?: string;           // ONE key LaTeX formula, short, KaTeX-compatible, e.g. "V = I \\cdot R" (remember to escape backslashes in TS strings)
  formulaNote?: L10n;         // max 10 words explaining the symbols in the formula
  principle: L10n;            // how it works, 18 to 32 words, plain and concrete
  uses: L10n[];               // 3 or 4 uses, each 1 to 4 words, e.g. "LED current limit"
  values: L10n;               // typical values or ratings, max 14 words, with numbers
  tip?: L10n;                 // one practical tip, max 18 words
  lesson?: string;            // slug of a file in src/content/lessons/{en,ro}
  playground?: boolean;       // true only for: resistor, capacitor, inductor, fuse, diode, led, npn, nmos, battery, ac, switch, button
};

export const componentGroups: { id: ComponentGroup; title: L10n; summary: L10n; color: string; icon: string }[] = [
  {
    id: "passive",
    title: { en: "Passive components", ro: "Componente pasive" },
    summary: {
      en: "Parts that cannot amplify or add energy to a circuit. They resist current, store energy or give it back.",
      ro: "Componente care nu pot amplifica semnale și nu introduc energie în circuit. Se opun trecerii curentului, înmagazinează energie sau o cedează înapoi circuitului.",
    },
    color: "#a78bfa",
    icon: "🧩",
  },
  {
    id: "active",
    title: { en: "Active components", ro: "Componente active" },
    summary: {
      en: "Parts that can control a larger current or power with a small signal, using energy from a supply.",
      ro: "Componente care, folosind energia unei surse de alimentare, comandă cu un semnal mic un curent sau o putere mai mare.",
    },
    color: "#22d3ee",
    icon: "💡",
  },
  {
    id: "sources",
    title: { en: "Sources", ro: "Surse" },
    summary: {
      en: "Parts that supply the energy for a circuit, as a steady DC voltage or an alternating one.",
      ro: "Componente care furnizează energia necesară circuitului, sub formă de tensiune continuă sau alternativă.",
    },
    color: "#fbbf24",
    icon: "🔋",
  },
  {
    id: "electromechanical",
    title: { en: "Electromechanical", ro: "Componente electromecanice" },
    summary: {
      en: "Parts with moving pieces that switch contacts, or turn current into motion and sound.",
      ro: "Componente cu părți mobile, care închid și deschid contacte sau transformă energia electrică în mișcare și sunet.",
    },
    color: "#f472b6",
    icon: "⚙️",
  },
  {
    id: "sensors",
    title: { en: "Sensors", ro: "Senzori" },
    summary: {
      en: "Parts whose resistance changes with temperature or light, so a circuit can measure them.",
      ro: "Componente a căror rezistență variază cu temperatura sau cu intensitatea luminii, ceea ce permite măsurarea acestor mărimi.",
    },
    color: "#34d399",
    icon: "🌡️",
  },
];

export const components: ComponentCard[] = [
  // Passive
  {
    id: "resistor",
    group: "passive",
    symbol: "resistor",
    name: { en: "Resistor", ro: "Rezistor" },
    letter: "R",
    quantity: { en: "Resistance", ro: "Rezistență" },
    unit: "Ω",
    unitName: { en: "ohm", ro: "ohm" },
    formula: "V = I \\cdot R",
    formulaNote: { en: "V voltage, I current, R resistance", ro: "V tensiune, I curent, R rezistență" },
    principle: {
      en: "A resistor holds back current by a fixed amount. The voltage across it is proportional to the current through it, and the power it takes turns into heat.",
      ro: "Rezistorul este componenta pasivă care se opune trecerii curentului electric. Tensiunea la bornele lui este proporțională cu curentul care îl străbate, iar puterea disipată se transformă în căldură.",
    },
    uses: [
      { en: "LED current limit", ro: "Limitarea curentului prin LED" },
      { en: "Voltage divider", ro: "Divizor de tensiune" },
      { en: "Pull-up on inputs", ro: "Rezistență de pull-up" },
      { en: "Current sensing", ro: "Măsurarea curentului" },
    ],
    values: {
      en: "1 Ω to 10 MΩ, 0.25 W or 0.5 W, tolerance 1 % or 5 %",
      ro: "1 Ω până la 10 MΩ, 0,25 W sau 0,5 W, toleranță 1 % sau 5 %",
    },
    tip: {
      en: "Check the power: I²R must stay well under the rating, ideally at most half of it.",
      ro: "Puterea disipată I²R trebuie să rămână mult sub puterea nominală, de preferință la cel mult jumătate din aceasta.",
    },
    lesson: "ohms-law",
    playground: true,
  },
  {
    id: "potentiometer",
    group: "passive",
    symbol: "potentiometer",
    name: { en: "Potentiometer", ro: "Potențiometru" },
    letter: "RV",
    quantity: { en: "Resistance", ro: "Rezistență" },
    unit: "Ω",
    unitName: { en: "ohm", ro: "ohm" },
    formula: "V_{\\text{out}} = \\alpha \\cdot V_{\\text{in}}",
    formulaNote: { en: "α wiper position, from 0 to 1", ro: "α poziția cursorului, de la 0 la 1" },
    principle: {
      en: "A resistive track with a sliding wiper. The resistance between the two ends is fixed, and the wiper picks off any voltage between the two end voltages.",
      ro: "Potențiometrul are în interior un strat cu rezistență electrică, numit pistă, pe care alunecă un contact mobil, numit cursor. Rezistența dintre capetele pistei este fixă. Cursorul o împarte în două, astfel încât tensiunea lui poate fi reglată la orice valoare cuprinsă între tensiunile celor două capete.",
    },
    uses: [
      { en: "Volume control", ro: "Reglajul volumului" },
      { en: "Adjustable divider", ro: "Divizor de tensiune reglabil" },
      { en: "Circuit calibration", ro: "Calibrarea circuitelor" },
      { en: "Joystick position", ro: "Citirea poziției unui joystick" },
    ],
    values: {
      en: "1 kΩ to 1 MΩ, often 10 kΩ, linear (B) or logarithmic (A) track",
      ro: "1 kΩ până la 1 MΩ, frecvent 10 kΩ, cu pistă liniară (B) sau logaritmică (A)",
    },
    tip: {
      en: "Use a logarithmic track for audio volume, because the ear hears loudness on a log scale.",
      ro: "Pentru reglajul volumului se folosește pista logaritmică, deoarece urechea percepe intensitatea sunetului după o scară logaritmică.",
    },
    lesson: "passive-components",
  },
  {
    id: "capacitor",
    group: "passive",
    symbol: "capacitor",
    name: { en: "Capacitor", ro: "Condensator" },
    letter: "C",
    quantity: { en: "Capacitance", ro: "Capacitate" },
    unit: "F",
    unitName: { en: "farad", ro: "farad" },
    formula: "Q = C \\cdot V",
    formulaNote: { en: "Q charge, C capacitance, V voltage", ro: "Q sarcină, C capacitate, V tensiune" },
    principle: {
      en: "Two plates separated by an insulator store charge when a voltage is applied. It passes changing signals and blocks steady direct current once it is charged.",
      ro: "Condensatorul este format din două armături conductoare separate de un dielectric și înmagazinează sarcină electrică atunci când i se aplică o tensiune. După încărcare, condensatorul blochează curentul continuu, dar permite trecerea semnalelor variabile.",
    },
    uses: [
      { en: "Supply decoupling", ro: "Decuplarea alimentării" },
      { en: "RC timing", ro: "Temporizare RC" },
      { en: "Filters", ro: "Filtrarea semnalelor" },
      { en: "DC blocking", ro: "Blocarea componentei continue" },
    ],
    values: {
      en: "1 pF to 10 µF ceramic, 100 nF next to every IC",
      ro: "1 pF până la 10 µF la cele ceramice, 100 nF lângă fiecare circuit integrat",
    },
    tip: {
      en: "Place the 100 nF decoupling capacitor as close as possible to the supply pins of the IC.",
      ro: "Condensatorul de decuplare de 100 nF se montează cât mai aproape de pinii de alimentare ai circuitului integrat.",
    },
    lesson: "rc-circuit",
    playground: true,
  },
  {
    id: "electrolytic",
    group: "passive",
    symbol: "electrolytic",
    name: { en: "Electrolytic capacitor", ro: "Condensator electrolitic" },
    letter: "C",
    quantity: { en: "Capacitance", ro: "Capacitate" },
    unit: "F",
    unitName: { en: "farad", ro: "farad" },
    formula: "W = \\frac{1}{2} C V^2",
    formulaNote: { en: "W stored energy, C capacitance, V voltage", ro: "W energie stocată, C capacitate, V tensiune" },
    principle: {
      en: "A very thin oxide layer on aluminium foil is the insulator, so it gives a large capacitance in a small can. It is polarised: the plus lead must stay at the higher voltage.",
      ro: "Condensatorul electrolitic are ca dielectric un strat foarte subțire de oxid format electrochimic pe o folie de aluminiu, de aceea are o capacitate mare într-un volum mic. Este polarizat: borna pozitivă trebuie să fie mereu la un potențial mai mare decât cea negativă.",
    },
    uses: [
      { en: "Rectifier smoothing", ro: "Filtrarea după redresor" },
      { en: "Supply reservoir", ro: "Condensator-rezervor pe alimentare" },
      { en: "Audio coupling", ro: "Cuplajul etajelor audio" },
    ],
    values: {
      en: "1 µF to 10 000 µF, rated from 6.3 V to 450 V",
      ro: "1 µF până la 10 000 µF, cu tensiuni nominale de la 6,3 V la 450 V",
    },
    tip: {
      en: "Choose a voltage rating at least 1.25 times the highest working voltage. Never connect it reversed.",
      ro: "Tensiunea nominală se alege de cel puțin 1,25 ori mai mare decât tensiunea maximă de lucru. Condensatorul nu se conectează niciodată cu polaritatea inversată.",
    },
    lesson: "passive-components",
  },
  {
    id: "inductor",
    group: "passive",
    symbol: "inductor",
    name: { en: "Inductor (coil)", ro: "Bobină" },
    letter: "L",
    quantity: { en: "Inductance", ro: "Inductanță" },
    unit: "H",
    unitName: { en: "henry", ro: "henry" },
    formula: "v = L \\frac{di}{dt}",
    formulaNote: { en: "v voltage, L inductance, di/dt rate of current change", ro: "v tensiune, L inductanță, di/dt viteza de variație a curentului" },
    principle: {
      en: "Current through the coil builds a magnetic field that stores energy. The coil opposes any change of its current, so it smooths current and resists fast signals.",
      ro: "Bobina înmagazinează energie în câmpul magnetic creat de curentul care o străbate. Bobina se opune oricărei variații a curentului, de aceea netezește curentul și atenuează semnalele de frecvență mare.",
    },
    uses: [
      { en: "Switching regulators", ro: "Surse în comutație" },
      { en: "LC filters", ro: "Filtre LC" },
      { en: "Noise chokes", ro: "Bobine de șoc antiparazitare" },
      { en: "Tuned circuits", ro: "Circuite acordate" },
    ],
    values: {
      en: "1 µH to 100 mH, saturation current from 0.1 A to 20 A",
      ro: "1 µH până la 100 mH, curent de saturație de la 0,1 A la 20 A",
    },
    tip: {
      en: "Keep the peak current under the saturation rating, or the inductance drops sharply.",
      ro: "Curentul de vârf trebuie să rămână sub curentul de saturație, altfel inductanța scade brusc.",
    },
    lesson: "passive-components",
    playground: true,
  },
  {
    id: "transformer",
    group: "passive",
    symbol: "transformer",
    name: { en: "Transformer", ro: "Transformator" },
    letter: "T",
    quantity: { en: "Turns ratio", ro: "Raport de transformare" },
    unit: "",
    unitName: { en: "no unit", ro: "fără unitate" },
    formula: "\\frac{V_{\\text{s}}}{V_{\\text{p}}} = \\frac{N_{\\text{s}}}{N_{\\text{p}}}",
    formulaNote: { en: "V voltage, N turns, p primary, s secondary", ro: "V tensiune, N spire, p primar, s secundar" },
    principle: {
      en: "Alternating current in the primary coil makes a changing magnetic flux in the core. The flux induces a voltage in the secondary coil, scaled by the turns ratio.",
      ro: "Transformatorul este format din două înfășurări pe un miez magnetic comun. Curentul alternativ din primar produce în miez un flux variabil, care induce în secundar o tensiune proporțională cu raportul numerelor de spire.",
    },
    uses: [
      { en: "Mains adapters", ro: "Alimentatoare de rețea" },
      { en: "Galvanic isolation", ro: "Separare galvanică" },
      { en: "Impedance matching", ro: "Adaptarea impedanțelor" },
      { en: "Switching supplies", ro: "Surse în comutație" },
    ],
    values: {
      en: "Mains transformers, for example 230 V to 12 V, from 1 VA to 1 kVA",
      ro: "Transformatoare de rețea, de exemplu 230 V / 12 V, de la 1 VA la 1 kVA",
    },
    tip: {
      en: "It works only with AC. A DC voltage on the primary only heats the winding.",
      ro: "Funcționează numai în curent alternativ. O tensiune continuă aplicată primarului nu se transmite în secundar și doar încălzește înfășurarea.",
    },
    lesson: "passive-components",
  },
  {
    id: "fuse",
    group: "passive",
    symbol: "fuse",
    name: { en: "Fuse", ro: "Siguranță fuzibilă" },
    letter: "F",
    quantity: { en: "Rated current", ro: "Curent nominal" },
    unit: "A",
    unitName: { en: "ampere", ro: "amper" },
    principle: {
      en: "A thin wire or strip heats up with the current through it. If the current stays well above the rating, it melts and opens the circuit.",
      ro: "Siguranța fuzibilă conține un fir sau o lamelă subțire care se încălzește la trecerea curentului. Dacă curentul depășește cu mult valoarea nominală un timp suficient de lung, elementul fuzibil se topește și întrerupe circuitul.",
    },
    uses: [
      { en: "Overcurrent protection", ro: "Protecție la supracurent" },
      { en: "Short-circuit protection", ro: "Protecție la scurtcircuit" },
      { en: "Car wiring", ro: "Instalația electrică auto" },
    ],
    values: {
      en: "100 mA to 30 A, fast (F) or slow (T); 5 × 20 mm glass up to about 16 A, blade fuses above",
      ro: "100 mA până la 30 A, rapidă (F) sau lentă (T); în tub de sticlă de 5 × 20 mm până la circa 16 A, peste această valoare cu lamele",
    },
    tip: {
      en: "Replace a blown fuse with the same rating. A larger one no longer protects the wiring.",
      ro: "O siguranță arsă se înlocuiește numai cu una de aceeași valoare. O siguranță mai mare nu mai protejează conductoarele.",
    },
    lesson: "passive-components",
    playground: true,
  },
  {
    id: "crystal",
    group: "passive",
    symbol: "crystal",
    name: { en: "Quartz crystal", ro: "Cristal de cuarț" },
    letter: "Y",
    quantity: { en: "Frequency", ro: "Frecvență" },
    unit: "Hz",
    unitName: { en: "hertz", ro: "hertz" },
    formula: "\\frac{32\\,768\\ \\text{Hz}}{2^{15}} = 1\\ \\text{Hz}",
    formulaNote: { en: "a watch divides the crystal frequency by 2¹⁵", ro: "un ceas împarte frecvența cristalului la 2¹⁵" },
    principle: {
      en: "A thin slice of quartz bends slightly under voltage and vibrates at one exact mechanical frequency. In an oscillator circuit it sets the clock frequency very precisely.",
      ro: "Cristalul de cuarț este o plăcuță subțire de cuarț care se deformează sub acțiunea tensiunii (efect piezoelectric) și vibrează la o frecvență mecanică foarte exactă. Montat într-un oscilator, cristalul stabilește cu mare precizie frecvența de tact.",
    },
    uses: [
      { en: "Microcontroller clock", ro: "Semnal de tact pentru microcontroler" },
      { en: "Watches", ro: "Ceasuri de mână" },
      { en: "Radio frequency reference", ro: "Referință de frecvență în radiocomunicații" },
    ],
    values: {
      en: "32.768 kHz for watches, 8 MHz to 25 MHz for microcontrollers",
      ro: "32,768 kHz pentru ceasuri, 8 MHz până la 25 MHz pentru microcontrolere",
    },
    tip: {
      en: "Use the load capacitors the datasheet gives, often 10 pF to 22 pF, close to the pins.",
      ro: "Condensatoarele de sarcină, de obicei de 10 pF până la 22 pF, se calculează din capacitatea de sarcină C_L din foaia de catalog a cristalului și se montează lângă pini.",
    },
    lesson: "passive-components",
  },

  // Active
  {
    id: "diode",
    group: "active",
    symbol: "diode",
    name: { en: "Diode", ro: "Diodă" },
    letter: "D",
    quantity: { en: "Forward voltage", ro: "Tensiune directă" },
    unit: "V",
    unitName: { en: "volt", ro: "volt" },
    formula: "I = I_S \\left(e^{V / (n V_T)} - 1\\right)",
    formulaNote: { en: "I_S saturation current, V_T about 26 mV", ro: "I_S curent de saturație, V_T circa 26 mV" },
    principle: {
      en: "A PN junction lets current flow from anode to cathode once the voltage passes about 0.7 V for silicon, and blocks it the other way.",
      ro: "Dioda este o joncțiune pn care conduce curentul de la anod la catod când tensiunea directă ajunge la circa 0,6 ... 0,7 V, la siliciu. La polarizare inversă, dioda blochează curentul.",
    },
    uses: [
      { en: "Rectifiers", ro: "Redresoare" },
      { en: "Reverse polarity protection", ro: "Protecție la inversarea polarității" },
      { en: "Relay flyback", ro: "Diodă de regim liber (flyback) pentru releu" },
      { en: "Signal clamping", ro: "Limitarea amplitudinii semnalelor" },
    ],
    values: {
      en: "1N4148: signal diode, 150 mA to 200 mA depending on the maker. 1N4007: 1 A, 1000 V.",
      ro: "1N4148: diodă de semnal, 100 V, 150 ... 200 mA, în funcție de producător. 1N4007: diodă redresoare, 1 A, 1000 V.",
    },
    tip: {
      en: "A diode cannot amplify. It is listed with active parts only because it is a semiconductor.",
      ro: "Dioda nu poate amplifica. Este trecută la componentele active doar pentru că este un dispozitiv semiconductor.",
    },
    lesson: "diode-rectifier",
    playground: true,
  },
  {
    id: "zener",
    group: "active",
    symbol: "zener",
    name: { en: "Zener diode", ro: "Diodă Zener" },
    letter: "D",
    quantity: { en: "Zener voltage", ro: "Tensiune Zener" },
    unit: "V",
    unitName: { en: "volt", ro: "volt" },
    formula: "R = \\frac{V_{\\text{in}} - V_Z}{I_Z + I_L}",
    formulaNote: { en: "V_Z Zener voltage, I_Z Zener current, I_L load current", ro: "V_Z tensiune Zener, I_Z curent Zener, I_L curent de sarcină" },
    principle: {
      en: "A diode made to break down at a set reverse voltage without damage. In reverse, it holds that voltage almost constant while its current changes.",
      ro: "Dioda Zener este construită să intre în străpungere, fără să se distrugă, la o tensiune inversă bine definită. La polarizare inversă menține tensiunea la borne aproape constantă, chiar dacă curentul prin ea variază.",
    },
    uses: [
      { en: "Voltage reference", ro: "Referință de tensiune" },
      { en: "Simple regulators", ro: "Stabilizatoare simple" },
      { en: "Overvoltage clamp", ro: "Protecție la supratensiune" },
    ],
    values: {
      en: "2.4 V to 33 V, such as 5.1 V, rated 0.5 W or 1 W",
      ro: "Între 2,4 V și 33 V, de exemplu 5,1 V, cu puterea nominală de 0,5 W sau 1 W",
    },
    tip: {
      en: "Connect it in reverse, cathode to plus, always with a series resistor to limit its current.",
      ro: "Se conectează polarizată invers, cu catodul la plus, întotdeauna în serie cu un rezistor care îi limitează curentul.",
    },
    lesson: "zener-led",
  },
  {
    id: "led",
    group: "active",
    symbol: "led",
    name: { en: "LED", ro: "LED" },
    letter: "D",
    quantity: { en: "Forward voltage", ro: "Tensiune directă" },
    unit: "V",
    unitName: { en: "volt", ro: "volt" },
    formula: "R = \\frac{V_S - V_F}{I}",
    formulaNote: { en: "V_S supply, V_F LED voltage, I LED current", ro: "V_S alimentare, V_F tensiunea LED-ului, I curentul LED-ului" },
    principle: {
      en: "A diode whose junction gives off light when current flows through it. The colour sets the forward voltage, and the current sets the brightness.",
      ro: "LED-ul este o diodă a cărei joncțiune emite lumină atunci când este polarizată direct. Tensiunea directă depinde de culoare, iar intensitatea luminii depinde de curent.",
    },
    uses: [
      { en: "Indicator lights", ro: "Indicatoare luminoase" },
      { en: "Lighting", ro: "Iluminat" },
      { en: "Displays", ro: "Afișaje" },
      { en: "Optocouplers", ro: "Optocuploare" },
    ],
    values: {
      en: "1.8 V red to about 3 V blue or white, 5 mA to 20 mA",
      ro: "Tensiune directă de la circa 1,8 V (roșu) la circa 3 V (albastru sau alb), curent de 5 mA până la 20 mA",
    },
    tip: {
      en: "Always use a series resistor. From 5 V, 150 Ω gives a red LED about 20 mA.",
      ro: "LED-ul se alimentează întotdeauna printr-un rezistor serie. La 5 V, un rezistor de 150 Ω stabilește prin LED-ul roșu circa 20 mA.",
    },
    lesson: "active-components",
    playground: true,
  },
  {
    id: "photodiode",
    group: "active",
    symbol: "photodiode",
    name: { en: "Photodiode", ro: "Fotodiodă" },
    letter: "D",
    quantity: { en: "Photocurrent", ro: "Fotocurent" },
    unit: "A",
    unitName: { en: "ampere", ro: "amper" },
    formula: "I_{\\text{ph}} = R_\\lambda \\cdot P",
    formulaNote: { en: "R_λ responsivity in A/W, P light power", ro: "R_λ sensibilitate în A/W, P puterea luminii" },
    principle: {
      en: "Light that reaches the PN junction frees electrons and holes. With reverse bias, they flow as a current proportional to the light power, fast and linear.",
      ro: "În fotodiodă, lumina care ajunge în joncțiunea pn generează perechi electron-gol. La polarizare inversă, acestea produc un curent proporțional cu puterea luminii, cu răspuns rapid și liniar.",
    },
    uses: [
      { en: "Remote control receivers", ro: "Receptoare pentru telecomandă" },
      { en: "Optical fibre links", ro: "Transmisii prin fibră optică" },
      { en: "Light meters", ro: "Luxmetre" },
    ],
    values: {
      en: "Silicon: about 0.5 A/W near infrared, response in nanoseconds to microseconds",
      ro: "La siliciu, circa 0,5 ... 0,6 A/W în infraroșul apropiat, timp de răspuns de la nanosecunde la microsecunde",
    },
    tip: {
      en: "Turn its tiny current into a voltage with an op-amp and a feedback resistor.",
      ro: "Curentul foarte mic al fotodiodei se transformă în tensiune cu un amplificator operațional și un rezistor de reacție.",
    },
    lesson: "active-components",
  },
  {
    id: "npn",
    group: "active",
    symbol: "npn",
    name: { en: "NPN transistor", ro: "Tranzistor NPN" },
    letter: "Q",
    quantity: { en: "Collector current", ro: "Curent de colector" },
    unit: "A",
    unitName: { en: "ampere", ro: "amper" },
    formula: "I_C = \\beta \\cdot I_B",
    formulaNote: { en: "I_C collector current, I_B base current, β current gain", ro: "I_C curent de colector, I_B curent de bază, β factor de amplificare în curent" },
    principle: {
      en: "A small current into the base, with about 0.7 V from base to emitter, lets a current about β times larger flow from collector to emitter, until the transistor saturates.",
      ro: "Tranzistorul bipolar NPN se deschide când tensiunea bază-emitor ajunge la circa 0,7 V. Un curent mic de bază comandă atunci un curent de colector de circa β ori mai mare, până la intrarea tranzistorului în saturație.",
    },
    uses: [
      { en: "LED and relay switch", ro: "Comanda LED-urilor și releelor" },
      { en: "Small-signal amplifier", ro: "Amplificator de semnal mic" },
      { en: "Current source", ro: "Sursă de curent" },
    ],
    values: {
      en: "BC547 up to 100 mA, β 110 to 800 by gain group; 2N2222 up to 600 mA, β about 100 to 300",
      ro: "BC547 până la 100 mA, β între 110 și 800, după grupa de sortare; 2N2222 până la 600 mA, β între circa 100 și 300",
    },
    tip: {
      en: "As a switch, give it a base current of at least one tenth of the collector current.",
      ro: "În regim de comutație, curentul de bază trebuie să fie de cel puțin o zecime din curentul de colector.",
    },
    lesson: "active-components",
    playground: true,
  },
  {
    id: "pnp",
    group: "active",
    symbol: "pnp",
    name: { en: "PNP transistor", ro: "Tranzistor PNP" },
    letter: "Q",
    quantity: { en: "Collector current", ro: "Curent de colector" },
    unit: "A",
    unitName: { en: "ampere", ro: "amper" },
    formula: "I_E = I_B + I_C",
    formulaNote: { en: "emitter current is base plus collector current", ro: "curentul de emitor este suma curenților de bază și colector" },
    principle: {
      en: "The complement of the NPN. The emitter goes to the positive side, and pulling current out of the base, with the base about 0.7 V below the emitter, turns it on.",
      ro: "Tranzistorul PNP este complementarul tranzistorului NPN. Emitorul se conectează la plus, iar tranzistorul se deschide când baza coboară cu circa 0,7 V sub emitor și din bază iese un curent.",
    },
    uses: [
      { en: "High-side switch", ro: "Comutarea sarcinii pe plus" },
      { en: "Push-pull outputs", ro: "Etaje de ieșire în contratimp" },
      { en: "Current mirrors", ro: "Oglinzi de curent" },
    ],
    values: {
      en: "BC557 up to 100 mA, β about 125 to 800 by gain group; 2N2907 up to 600 mA, β about 100 to 300",
      ro: "BC557 până la 100 mA, β între circa 125 și 800, după grupa de sortare; 2N2907 până la 600 mA, β între circa 100 și 300",
    },
    tip: {
      en: "To turn it off, pull the base up to the emitter voltage with a resistor.",
      ro: "Pentru blocarea tranzistorului, baza se aduce la potențialul emitorului printr-un rezistor.",
    },
    lesson: "active-components",
  },
  {
    id: "nmos",
    group: "active",
    symbol: "nmos",
    name: { en: "N-channel MOSFET", ro: "Tranzistor MOS cu canal N" },
    letter: "Q",
    quantity: { en: "Drain current", ro: "Curent de drenă" },
    unit: "A",
    unitName: { en: "ampere", ro: "amper" },
    formula: "I_D = \\frac{k}{2} \\left(V_{GS} - V_{th}\\right)^2",
    formulaNote: { en: "k device parameter, V_th threshold voltage", ro: "k parametrul tranzistorului, V_th tensiune de prag" },
    principle: {
      en: "The gate is insulated from the channel. A gate-to-source voltage above the threshold forms the channel, and drain current flows with almost no gate current.",
      ro: "La tranzistorul MOS, grila este izolată de canal printr-un strat de oxid. Când tensiunea grilă-sursă depășește tensiunea de prag, se formează canalul, iar curentul de drenă circulă fără curent de grilă în regim static. Pentru conducția completă, V_GS trebuie să depășească mult tensiunea de prag.",
    },
    uses: [
      { en: "Motor and LED drivers", ro: "Comanda motoarelor și LED-urilor" },
      { en: "Switching regulators", ro: "Surse în comutație" },
      { en: "Load switches", ro: "Comutatoare de sarcină" },
      { en: "Digital logic", ro: "Logică digitală" },
    ],
    values: {
      en: "2N7000 up to 200 mA, IRLZ44N up to 47 A, threshold 1 V to 4 V",
      ro: "2N7000 până la 200 mA, IRLZ44N până la 47 A, tensiune de prag între 1 V și 4 V",
    },
    tip: {
      en: "From a 3.3 V pin, choose a logic-level MOSFET whose on-resistance is specified at VGS = 2.5 V.",
      ro: "La comanda de la un pin de 3,3 V se alege un MOSFET cu comandă la nivel logic (logic-level), cu rezistența în conducție garantată la V_GS = 2,5 V.",
    },
    lesson: "active-components",
    playground: true,
  },
  {
    id: "opamp",
    group: "active",
    symbol: "opamp",
    name: { en: "Operational amplifier", ro: "Amplificator operațional" },
    letter: "U",
    quantity: { en: "Voltage gain", ro: "Amplificare în tensiune" },
    unit: "",
    unitName: { en: "no unit (V/V)", ro: "fără unitate (V/V)" },
    formula: "V_{\\text{out}} = -\\frac{R_f}{R_{\\text{in}}} V_{\\text{in}}",
    formulaNote: { en: "inverting amplifier, R_f feedback resistor", ro: "amplificator inversor, R_f rezistor de reacție" },
    principle: {
      en: "It amplifies the voltage difference between its two inputs by a factor of 100 000 or more. Negative feedback through resistors sets an exact, smaller gain.",
      ro: "Amplificatorul operațional amplifică diferența de tensiune dintre cele două intrări de 100 000 de ori sau mai mult. Reacția negativă realizată cu rezistoare fixează o amplificare mai mică și precisă.",
    },
    uses: [
      { en: "Sensor amplifiers", ro: "Amplificatoare pentru senzori" },
      { en: "Active filters", ro: "Filtre active" },
      { en: "Comparators", ro: "Comparatoare" },
      { en: "Buffers", ro: "Repetoare de tensiune" },
    ],
    values: {
      en: "LM358 or TL072, open-loop gain about 100 dB, supply up to 30 V",
      ro: "LM358 sau TL072, amplificare în buclă deschisă de circa 100 dB, alimentare totală de până la circa 30 V",
    },
    tip: {
      en: "Many op-amps cannot swing the output to the supply rails. Pick a rail-to-rail type for 3.3 V.",
      ro: "Multe amplificatoare operaționale nu pot aduce ieșirea până la tensiunile de alimentare. La 3,3 V se alege un tip rail-to-rail.",
    },
    lesson: "op-amp-ideal",
  },
  {
    id: "regulator",
    group: "active",
    symbol: "regulator",
    name: { en: "Voltage regulator", ro: "Stabilizator de tensiune" },
    letter: "U",
    quantity: { en: "Output voltage", ro: "Tensiune de ieșire" },
    unit: "V",
    unitName: { en: "volt", ro: "volt" },
    formula: "P = \\left(V_{\\text{in}} - V_{\\text{out}}\\right) \\cdot I",
    formulaNote: { en: "heat in a linear regulator, I load current", ro: "căldura într-un stabilizator liniar, I curent de sarcină" },
    principle: {
      en: "A linear regulator compares its output with an internal reference and drops the extra input voltage across a transistor, so the output stays fixed while input and load change.",
      ro: "Stabilizatorul liniar compară tensiunea de ieșire cu o referință internă, iar surplusul de tensiune de la intrare cade pe un tranzistor serie. Astfel, tensiunea de ieșire rămâne constantă la variațiile tensiunii de intrare sau ale sarcinii.",
    },
    uses: [
      { en: "Microcontroller supply", ro: "Alimentarea microcontrolerelor" },
      { en: "Sensor supply", ro: "Alimentarea senzorilor" },
      { en: "Clean analog supply", ro: "Alimentare analogică fără zgomot" },
    ],
    values: {
      en: "7805: 5 V, 1 A, input at least 7 V. LM1117-3.3: 3.3 V, 0.8 A.",
      ro: "7805: 5 V, 1 A, tensiune de intrare de cel puțin 7 V. LM1117-3.3: 3,3 V, 0,8 A.",
    },
    tip: {
      en: "From 12 V to 5 V at 0.5 A, a 7805 turns 3.5 W into heat. Add a heatsink.",
      ro: "Un 7805 alimentat la 12 V, cu 5 V și 0,5 A la ieșire, disipă 3,5 W sub formă de căldură. Este necesar un radiator.",
    },
    lesson: "active-components",
  },
  {
    id: "ic",
    group: "active",
    symbol: "ic",
    name: { en: "Integrated circuit", ro: "Circuit integrat" },
    letter: "U",
    quantity: { en: "Supply voltage", ro: "Tensiune de alimentare" },
    unit: "V",
    unitName: { en: "volt", ro: "volt" },
    principle: {
      en: "Many transistors, resistors and capacitors built on one silicon chip and sealed in a package. A dot or a notch marks pin 1; seen from above, the pins count anticlockwise from it.",
      ro: "Circuitul integrat reunește pe un singur cip de siliciu, închis într-o capsulă, un număr mare de tranzistoare, rezistoare și condensatoare. Pinul 1 este marcat cu un punct sau o crestătură, iar privind capsula de sus, pinii se numără de la el în sens invers acelor de ceasornic.",
    },
    uses: [
      { en: "Microcontrollers", ro: "Microcontrolere" },
      { en: "Logic gates", ro: "Porți logice" },
      { en: "555 timers", ro: "Temporizatoare 555" },
      { en: "Memories", ro: "Memorii" },
    ],
    values: {
      en: "Supply 1.8 V, 3.3 V or 5 V, from 8 pins to over 100",
      ro: "Alimentare la 1,8 V, 3,3 V sau 5 V, capsule de la 8 pini la peste 100",
    },
    tip: {
      en: "Read the datasheet first: the absolute maximum ratings, the pinout and the typical application circuit.",
      ro: "Înainte de utilizare se consultă foaia de catalog: valorile maxime absolute, configurația pinilor și schema de aplicație tipică.",
    },
    lesson: "active-components",
  },

  // Sources
  {
    id: "battery",
    group: "sources",
    symbol: "battery",
    name: { en: "Battery", ro: "Baterie" },
    letter: "BT",
    quantity: { en: "Voltage", ro: "Tensiune" },
    unit: "V",
    unitName: { en: "volt", ro: "volt" },
    formula: "t = \\frac{Q}{I}",
    formulaNote: { en: "t runtime in h, Q capacity in Ah, I current in A", ro: "t durata de funcționare în h, Q capacitatea în Ah, I curentul în A" },
    principle: {
      en: "Chemical reactions between two electrodes push electrons out of the negative terminal. It gives a nearly constant DC voltage until the stored charge runs low.",
      ro: "Bateria transformă energia chimică în energie electrică prin reacțiile care au loc între doi electrozi. Furnizează o tensiune continuă aproape constantă, până când se apropie de descărcarea completă.",
    },
    uses: [
      { en: "Portable devices", ro: "Aparate portabile" },
      { en: "Backup power", ro: "Alimentare de rezervă" },
      { en: "Real-time clocks", ro: "Ceasuri de timp real" },
    ],
    values: {
      en: "AA cell 1.5 V, CR2032 3 V, Li-ion 3.7 V nominal, car battery 12 V",
      ro: "Element AA 1,5 V, CR2032 3 V, Li-ion 3,7 V nominal, acumulator auto 12 V",
    },
    tip: {
      en: "A 2000 mAh battery at 100 mA lasts about 20 hours, less at high currents.",
      ro: "Descărcată cu 100 mA, o baterie de 2000 mAh funcționează circa 20 de ore. La curenți mari, durata este mai mică.",
    },
    lesson: "ohms-law",
    playground: true,
  },
  {
    id: "ac",
    group: "sources",
    symbol: "ac",
    name: { en: "AC source", ro: "Sursă de curent alternativ" },
    letter: "V",
    quantity: { en: "Voltage", ro: "Tensiune" },
    unit: "V",
    unitName: { en: "volt", ro: "volt" },
    formula: "v(t) = V_p \\sin(2 \\pi f t)",
    formulaNote: { en: "V_p peak voltage, f frequency, t time", ro: "V_p tensiune de vârf, f frecvență, t timp" },
    principle: {
      en: "The voltage swings as a sine wave and changes polarity many times per second. Transformers can step it up or down, which is why mains power uses AC.",
      ro: "Sursa de curent alternativ furnizează o tensiune sinusoidală, care își schimbă polaritatea de mai multe ori pe secundă. Tensiunea alternativă poate fi ridicată sau coborâtă cu transformatoare, motiv pentru care rețeaua electrică funcționează în curent alternativ.",
    },
    uses: [
      { en: "Mains supply", ro: "Rețeaua electrică" },
      { en: "Signal generators", ro: "Generatoare de semnal" },
      { en: "Transformer circuits", ro: "Circuite cu transformator" },
    ],
    values: {
      en: "Mains in Romania and the EU: 230 V RMS, 50 Hz, about 325 V peak",
      ro: "Rețeaua din România și din UE: 230 V valoare efectivă, 50 Hz, circa 325 V la vârf",
    },
    tip: {
      en: "Meters show the RMS value. For a sine the peak is √2 times larger, so 230 V mains peaks at about 325 V.",
      ro: "Aparatele de măsură indică valoarea efectivă. La o sinusoidă, valoarea de vârf este de √2 ori mai mare, deci tensiunea rețelei, de 230 V, atinge la vârf circa 325 V.",
    },
    lesson: "diode-rectifier",
    playground: true,
  },
  {
    id: "solar",
    group: "sources",
    symbol: "solar",
    name: { en: "Solar cell", ro: "Celulă solară" },
    letter: "PV",
    quantity: { en: "Power", ro: "Putere" },
    unit: "W",
    unitName: { en: "watt", ro: "watt" },
    formula: "P = V_{\\text{mp}} \\cdot I_{\\text{mp}}",
    formulaNote: { en: "voltage and current at the maximum power point", ro: "tensiunea și curentul în punctul de putere maximă" },
    principle: {
      en: "Light hitting a large silicon PN junction frees charges, and the junction field pushes them out as a current. The current grows with the light, the voltage stays nearly constant.",
      ro: "Celula solară este o joncțiune pn de siliciu cu suprafață mare. Lumina generează în ea purtători de sarcină, pe care câmpul joncțiunii îi separă, producând un curent. Curentul crește cu intensitatea luminii, în timp ce tensiunea rămâne aproape constantă.",
    },
    uses: [
      { en: "Garden lights", ro: "Lămpi de grădină" },
      { en: "Off-grid power", ro: "Alimentare independentă de rețea" },
      { en: "Pocket calculators", ro: "Calculatoare de buzunar" },
      { en: "Battery charging", ro: "Încărcarea bateriilor" },
    ],
    values: {
      en: "One silicon cell gives about 0.6 V open circuit and about 0.5 V at maximum power. A 36-cell panel charges 12 V batteries.",
      ro: "O celulă de siliciu are circa 0,6 V în gol și circa 0,5 V în punctul de putere maximă. Un panou cu 36 de celule încarcă acumulatoare de 12 V.",
    },
    tip: {
      en: "Charge a battery through a diode or a charge controller, so it cannot discharge through the panel at night.",
      ro: "Acumulatorul se încarcă printr-o diodă sau printr-un regulator de încărcare, pentru ca noaptea să nu se descarce prin panou.",
    },
  },

  // Electromechanical
  {
    id: "switch",
    group: "electromechanical",
    symbol: "switch",
    name: { en: "Switch", ro: "Întrerupător" },
    letter: "S",
    quantity: { en: "Rated current", ro: "Curent nominal" },
    unit: "A",
    unitName: { en: "ampere", ro: "amper" },
    principle: {
      en: "A lever moves metal contacts together or apart. Closed, it has almost zero resistance. Open, it breaks the circuit. It stays where you leave it.",
      ro: "Întrerupătorul închide sau deschide un circuit prin deplasarea unor contacte metalice acționate de o pârghie. În poziția închis are o rezistență aproape nulă, iar în poziția deschis întrerupe circuitul. Rămâne în ultima poziție în care a fost comutat.",
    },
    uses: [
      { en: "Power on and off", ro: "Pornire și oprire" },
      { en: "Mode selection", ro: "Selectarea regimului de lucru" },
      { en: "Limit switches", ro: "Limitatoare de cursă" },
    ],
    values: {
      en: "Contacts rated 0.5 A to 16 A, at 12 V to 250 V",
      ro: "Contacte pentru 0,5 A până la 16 A, la tensiuni de 12 V până la 250 V",
    },
    tip: {
      en: "On a microcontroller input, add a pull-up resistor so the open switch reads a defined level.",
      ro: "La intrarea unui microcontroler se adaugă o rezistență de pull-up, pentru ca intrarea să aibă un nivel logic definit când întrerupătorul este deschis.",
    },
    lesson: "circuit-playground",
    playground: true,
  },
  {
    id: "button",
    group: "electromechanical",
    symbol: "button",
    name: { en: "Push button", ro: "Buton" },
    letter: "S",
    quantity: { en: "Rated current", ro: "Curent nominal" },
    unit: "A",
    unitName: { en: "ampere", ro: "amper" },
    principle: {
      en: "A spring keeps the contacts apart. Pressing closes them and releasing opens them again. The contacts bounce for a few milliseconds when they close.",
      ro: "La buton, un arc menține contactele depărtate. Contactele se închid cât timp butonul este apăsat și se deschid la eliberare. La închidere apare vibrația contactelor, care durează câteva milisecunde.",
    },
    uses: [
      { en: "User input", ro: "Introducerea comenzilor" },
      { en: "Reset buttons", ro: "Butoane de resetare" },
      { en: "Keypads", ro: "Tastaturi" },
    ],
    values: {
      en: "Tactile 6 × 6 mm, 50 mA at 12 V, bounce 1 ms to 10 ms",
      ro: "Buton tactil de 6 × 6 mm, 50 mA la 12 V, vibrația contactelor de 1 ms până la 10 ms",
    },
    tip: {
      en: "Debounce it: ignore changes for about 20 ms in software, or add an RC filter.",
      ro: "Efectul vibrației contactelor se elimină în program, ignorând schimbările timp de circa 20 ms, sau cu un filtru RC.",
    },
    lesson: "circuit-playground",
    playground: true,
  },
  {
    id: "relay",
    group: "electromechanical",
    symbol: "relay",
    name: { en: "Relay", ro: "Releu" },
    letter: "K",
    quantity: { en: "Coil voltage", ro: "Tensiunea bobinei" },
    unit: "V",
    unitName: { en: "volt", ro: "volt" },
    formula: "I = \\frac{V}{R_{\\text{coil}}}",
    formulaNote: { en: "coil current from coil voltage and resistance", ro: "curentul bobinei din tensiunea și rezistența ei" },
    principle: {
      en: "Current in a coil makes an electromagnet that pulls a metal armature and moves separate contacts. A small control circuit, isolated from the contacts, can switch a large load, even mains.",
      ro: "Releul este un comutator acționat electromagnetic. Curentul prin bobina releului creează un câmp magnetic care atrage o armătură mobilă, iar aceasta închide sau deschide contactele. Astfel, un circuit de comandă de putere mică, separat galvanic de contacte, poate comuta o sarcină mare, inclusiv una alimentată de la rețea.",
    },
    uses: [
      { en: "Mains load switching", ro: "Comutarea sarcinilor de rețea" },
      { en: "Car electrics", ro: "Instalația electrică auto" },
      { en: "Galvanic isolation", ro: "Separare galvanică" },
    ],
    values: {
      en: "Coils of 5 V, 12 V or 24 V, contacts 10 A at 250 V AC",
      ro: "Bobine de 5 V, 12 V sau 24 V; contacte de 10 A la 250 V c.a.",
    },
    tip: {
      en: "Drive the coil through a transistor and put a flyback diode across it.",
      ro: "Bobina releului se comandă printr-un tranzistor și are în paralel o diodă de descărcare (flyback).",
    },
    lesson: "relays-motors-speakers",
  },
  {
    id: "speaker",
    group: "electromechanical",
    symbol: "speaker",
    name: { en: "Loudspeaker", ro: "Difuzor" },
    letter: "LS",
    quantity: { en: "Impedance", ro: "Impedanță" },
    unit: "Ω",
    unitName: { en: "ohm", ro: "ohm" },
    formula: "P = \\frac{V_{\\text{rms}}^2}{Z}",
    formulaNote: { en: "P power, Z speaker impedance, often 8 Ω", ro: "P putere, Z impedanța difuzorului, de obicei 8 Ω" },
    principle: {
      en: "Current in a coil fixed to a cone moves the coil in the field of a permanent magnet. The cone pushes the air and turns the signal into sound.",
      ro: "Difuzorul are o bobină mobilă, fixată de o membrană și așezată în câmpul unui magnet permanent. Curentul prin bobină o deplasează împreună cu membrana, care pune aerul în mișcare și transformă semnalul electric în sunet.",
    },
    uses: [
      { en: "Audio output", ro: "Redarea sunetului" },
      { en: "Alarms", ro: "Avertizoare sonore" },
      { en: "Voice prompts", ro: "Mesaje vocale" },
    ],
    values: {
      en: "4 Ω or 8 Ω, from 0.25 W to 100 W",
      ro: "4 Ω sau 8 Ω, de la 0,25 W la 100 W",
    },
    tip: {
      en: "Do not drive it straight from a microcontroller pin. Use an amplifier, or a transistor for beeps.",
      ro: "Difuzorul nu se conectează direct la pinul unui microcontroler. Se comandă printr-un amplificator sau, pentru semnale sonore simple, printr-un tranzistor.",
    },
    lesson: "relays-motors-speakers",
  },
  {
    id: "motor",
    group: "electromechanical",
    symbol: "motor",
    name: { en: "DC motor", ro: "Motor de curent continuu" },
    letter: "M",
    quantity: { en: "Mechanical power", ro: "Putere mecanică" },
    unit: "W",
    unitName: { en: "watt", ro: "watt" },
    formula: "P = \\tau \\cdot \\omega",
    formulaNote: { en: "τ torque in N·m, ω speed in rad/s", ro: "τ cuplu în N·m, ω viteză unghiulară în rad/s" },
    principle: {
      en: "Current in coils placed in a magnetic field creates a force that turns the rotor. In a brushed DC motor, speed follows the voltage and torque follows the current.",
      ro: "În motorul de curent continuu, curentul prin înfășurările aflate în câmp magnetic produce o forță care rotește rotorul. La motorul cu perii, turația este aproximativ proporțională cu tensiunea, iar cuplul este proporțional cu curentul.",
    },
    uses: [
      { en: "Fans", ro: "Ventilatoare" },
      { en: "Toys and robots", ro: "Jucării și roboți" },
      { en: "Pumps", ro: "Pompe" },
      { en: "Car power windows", ro: "Geamuri electrice auto" },
    ],
    values: {
      en: "Small brushed motors: 3 V to 12 V, 100 mA to 2 A running",
      ro: "Motoare mici cu perii: 3 V până la 12 V, 100 mA până la 2 A în funcționare normală",
    },
    tip: {
      en: "At start or when stalled it draws several times its running current. Size the driver for that.",
      ro: "La pornire sau cu rotorul blocat, motorul consumă curentul de blocare, de câteva ori mai mare decât curentul nominal. Etajul de comandă se dimensionează pentru acest curent.",
    },
    lesson: "relays-motors-speakers",
  },

  // Sensors
  {
    id: "thermistor",
    group: "sensors",
    symbol: "thermistor",
    name: { en: "Thermistor", ro: "Termistor" },
    letter: "RT",
    quantity: { en: "Resistance", ro: "Rezistență" },
    unit: "Ω",
    unitName: { en: "ohm", ro: "ohm" },
    formula: "\\frac{1}{T} = \\frac{1}{T_0} + \\frac{1}{B} \\ln \\frac{R}{R_0}",
    formulaNote: { en: "T in kelvin, R_0 at T_0 = 25 °C, B constant", ro: "T în kelvin, R_0 la T_0 = 25 °C, B constantă" },
    principle: {
      en: "Its resistance changes strongly with temperature. In an NTC type the resistance falls when it gets hot. In a PTC type it rises.",
      ro: "Termistorul este un rezistor a cărui rezistență variază puternic cu temperatura. La termistoarele NTC, rezistența scade când temperatura crește, iar la cele PTC rezistența crește.",
    },
    uses: [
      { en: "Temperature measurement", ro: "Măsurarea temperaturii" },
      { en: "Battery pack monitoring", ro: "Supravegherea acumulatoarelor" },
      { en: "Inrush current limit", ro: "Limitarea curentului de pornire" },
    ],
    values: {
      en: "NTC 10 kΩ at 25 °C, B about 3950 K, −40 °C to 125 °C",
      ro: "NTC 10 kΩ la 25 °C, B circa 3950 K, −40 °C până la 125 °C",
    },
    tip: {
      en: "Put it in a divider with a 10 kΩ resistor and read the midpoint with an ADC.",
      ro: "Termistorul se montează într-un divizor de tensiune cu un rezistor de 10 kΩ, iar tensiunea din punctul median se citește cu un convertor analog-numeric.",
    },
    lesson: "sensors-transducers",
  },
  {
    id: "ldr",
    group: "sensors",
    symbol: "ldr",
    name: { en: "Light-dependent resistor (LDR)", ro: "Fotorezistor" },
    letter: "LDR",
    quantity: { en: "Resistance", ro: "Rezistență" },
    unit: "Ω",
    unitName: { en: "ohm", ro: "ohm" },
    principle: {
      en: "A track of cadmium sulfide whose resistance falls as light frees more charge carriers. It reacts in tens of milliseconds, so it suits slow light changes.",
      ro: "Fotorezistorul are un strat de sulfură de cadmiu a cărui rezistență scade când lumina generează mai mulți purtători de sarcină. Răspunde în zeci de milisecunde, deci este potrivit pentru variații lente ale luminii.",
    },
    uses: [
      { en: "Twilight switches", ro: "Comutatoare crepusculare" },
      { en: "Night lights", ro: "Lămpi de veghe" },
      { en: "Light level sensing", ro: "Sesizarea nivelului de lumină" },
    ],
    values: {
      en: "About 1 MΩ in the dark, a few kΩ in room light",
      ro: "Circa 1 MΩ la întuneric, câțiva kΩ la lumina din cameră",
    },
    tip: {
      en: "Most LDRs contain cadmium, restricted in the EU by RoHS. A phototransistor is a common replacement.",
      ro: "Majoritatea fotorezistoarelor conțin cadmiu, restricționat în UE prin RoHS. Un fototranzistor este un înlocuitor obișnuit.",
    },
    lesson: "sensors-transducers",
  },
];
