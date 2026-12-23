/**
 * The key terms marked in the overview text of each component, in each language, the most important first.
 * "*" stands for any ending ("joncțiun*" finds "joncțiune" and "joncțiunii"). Each term is marked once in a
 * paragraph; a long term wins over a shorter one inside it. Formulas and values need no entry: Rich.tsx finds them.
 */
const L = (s: string) => s.split("|").map((x) => x.trim());

export const componentKeywords: Record<string, { en: string[]; ro: string[] }> = {
  resistor: {
    en: L("sets a fixed ratio|electrical energy into heat|noise|two-terminal|resistance|thermal noise|tolerance|temperature coefficient|thin layer|spiral groove|linear|inductance|capacitance|divider*|pull-up|shunt*|wirewound|heat"),
    ro: L("componenta pasivă|limitează curentul|proporțional cu tensiunea|împarte tensiunea|autoinductanț*|peliculă|rezistența electrică|legii lui Ohm|căder* de tensiune|căldură|zgomot* termic|puter* nominal*|toleranț*|coeficient* de temperatură|liniar*|inductanț*|divizor*|pull-up|șunt*|bobinat*"),
  },
  potentiometer: {
    en: L("adjustable voltage divider|third terminal|audio|wiper|track|voltage divider|variable resistor|rheostat|source resistance|taper|contact resistance|end resistance|trimmer*|linear|log*|crackle"),
    ro: L("rezistor reglabil|trei terminale|divizor de tensiune reglabil|zgomot|lamele elastice|două rezistoare legate în serie|cursor*|pist*|divizor* de tensiune|rezistor variabil|reostat*|rezistență internă|caracteristic*|rezistența de contact|rezistență reziduală|liniar*|logaritmic*|calibr*"),
  },
  capacitor: {
    en: L("stores energy|resists fast changes of voltage|passes AC|insulator|dielectric|electric field|capacitance|blocks steady DC|time constant|permittivity|stored energy|impedance|self-resonant frequency|series resistance|series inductance|ESR|ESL|decoupling|C0G|X7R|MLCC|low-pass"),
    ro: L("componentă pasivă|înmagazinează energie|se opune variațiilor rapide de tensiune|curentului alternativ|frecvenț*|dielectric*|câmp* electric|capacitat* electric*|blochează curentul continuu|constant* de timp|permitivitat*|energi* înmagazinat*|impedanț*|autorezonanț*|rezistență serie|inductanță serie|ESR|ESL|decuplar*|C0G|X7R|MLCC|armătur*"),
  },
  electrolytic: {
    en: L("10 to 100 times more capacitance|high series resistance|surface|polarity|oxide layer|oxide|anode|cathode|electrolyte|ESR|ripple current|leakage current|limited life|vent|life doubles|forming|tantalum|reverse voltage"),
    ro: L("condensator polarizat|polaritatea corectă|rezistență serie mare|durată de viață limitată|suprafață reală foarte mare|polarizat|polaritat*|strat* de oxid|oxid*|anod*|catod*|electrolit*|ESR|curent* de ondulație|curent* de fugă|durat* de viață|supap*|formare|tantal|tensiune inversă"),
  },
  inductor: {
    en: L("coil of wire|stores energy|holds a current steady|lets DC through|magnetic field|inductance|Lenz's law|stored energy|impedance|saturat*|air gap|DC resistance|self-resonant frequency|flux|resists fast changes of current|permeability|buck converter"),
    ro: L("componentă pasivă|conductor înfășurat|înmagazinează energie|miez* magnetic*|variațiilor curentului|câmpul magnetic|inductanț*|legii lui Lenz|energi* înmagazinat*|impedanț*|satur*|întrefier*|autorezonanț*|flux*|se opune variațiilor rapide de curent|permeabilitat*|convertor* coborâtor*"),
  },
  transformer: {
    en: L("transfer AC power|no electrical connection|losses|ratio of voltages|windings|magnetic core|magnetic flux|galvanic isolation|ratio of turns|turns ratio|primary|secondary|magnetising current|eddy currents|hysteresis|leakage inductance|saturates|regulation"),
    ro: L("curent alternativ|nu există legătură electrică|pierder*|raportul tensiunilor|înfășurăr*|miez* magnetic|flux*|separar* galvanică|raport* de transformare|curent* de magnetizare|curenți* turbionari*|histerezis*|inductanț* de scăpări|satur*|inducției electromagnetice"),
  },
  fuse: {
    en: L("deliberately weak link|opens the circuit|zero crossing|must be replaced|element|melts|overload|melting integral|time-lag|fast|arc|breaking capacity|rated current|protects the wiring|inrush"),
    ro: L("element de protecție|întrerupe circuitul|punctul cel mai slab|supraîncălzir*|curent* alternativ|curent* continuu|element* fuzibil*|topi*|suprasarcin*|integral* de topire|lent*|rapid*|arc* electric|capacitat* de rupere|curent* nominal|protejează conductoarele|scurtcircuit*|curent* de pornire"),
  },
  crystal: {
    en: L("vibrates mechanically|oscillator|feedback path|piezoelectric effect|piezoelectric|resonant circuit|clock frequency|quality factor|series resonance|parallel resonance|Pierce oscillator|load capacitance|ppm|overtone|AT-cut|stray capacitance"),
    ro: L("rezonator piezoelectric|vibrează mecanic|oscilator*|frecvenț* de rezonanță|efect* piezoelectric|piezoelectric*|circuit rezonant|frecvenț* de ceas|factor* de calitate|rezonanț* serie|rezonanț* paralel|oscilator* Pierce|capacitat* de sarcină|ppm|armonic*|tăietur* AT|capacitat* parazit*"),
  },
  diode: {
    en: L("forward bias*|conducts current in one direction|protect other parts|exponentially|minority carriers|one direction|anode|cathode|PN junction|forward voltage|reverse voltage|depletion region|leakage current|Shockley law|breakdown voltage|reverse recovery time|Schottky|rectify|avalanche"),
    ro: L("un singur sens|joncțiun* pn|joncțiune metal-semiconductor|crește exponențial|limitează tensiunile|purtător* minoritari*|anod*|catod*|joncțiun*|polarizare directă|polarizare inversă|tensiun* direct*|regiun* de golire|curent* invers|străpunger*|timp* de revenire|Schottky|redres*|avalanș*|TVS"),
  },
  zener: {
    en: L("holds that voltage almost constant|heavily|temperature|reverse breakdown|Zener voltage|Zener effect|avalanche breakdown|avalanche|dynamic resistance|knee|series resistor|reference|drift|depletion region|TL431"),
    ro: L("regim de străpungere inversă|tensiune aproape constantă|joncțiun*|supratensiun*|tunel*|străpungere inversă|străpunger*|tensiun* Zener|efect* Zener|avalanș*|rezistenț* dinamică|cot*|rezistor* serie|referinț*|deriv* termic*|stabiliz*|TL431"),
  },
  led: {
    en: L("controlled current|turns electrical energy directly into light|colour of light|heat|forward voltage|colour|recombine|bandgap|photon*|wavelength|series resistor|constant-current driver|phosphor|efficiency|brightness|PWM"),
    ro: L("curent controlat|diodă semiconductoare|emite lumină|joncțiun* pn|căldură|electroluminescenț*|polarizată direct|tensiun* direct*|culoar*|recombin*|benzii interzise|foton*|lungim* de undă|rezistor serie|luminofor*|intensitat* luminoasă|unghi* de emisie|PWM"),
  },
  photodiode: {
    en: L("turns absorbed light into a current|measuring light|electron|response|photocurrent|proportional|bandgap|responsivity|reverse bias|dark current|photovoltaic mode|photoconductive mode|junction capacitance|transimpedance amplifier|depletion region|wavelength|PIN"),
    ro: L("transformă radiația luminoasă|puterea radiației|joncțiun*|măsurarea luminii|electron-gol|fotocurent*|proporțional*|benzii interzise|sensibilitat* spectral*|polarizare inversă|polarizată invers|curent* de întuneric|regim* fotovoltaic|regim* fotoconductiv|capacitat* joncțiunii|amplificator* transimpedanță|lungim* de undă|PIN"),
  },
  npn: {
    en: L("three-terminal|small current into the base|about 100 times larger|steady base current|three layers|base-emitter junction|base-collector junction|reverse biased|forward biased|closed switch|cutoff|active region|saturation|base current|emitter|base|collector|current amplifier|base-emitter voltage|exponential law|transconductance|Darlington"),
    ro: L("dispozitiv semiconductor activ|joncțiun* pn|un curent mic|factorul de amplificare|amplifica|100 de ori mai mare|curent de bază permanent|trei regiuni|joncțiun* bază-emitor|joncțiun* bază-colector|polarizată direct|polarizată invers|electroni*|blocare|regiun* activă|saturați*|curent* de bază|curent* de colector|emitor*|baz*|colector*|tensiunea bază-emitor|lege exponențială|transconductanț*|întrerupător comandat|Darlington"),
  },
  pnp: {
    en: L("small current is pulled out|doping reversed|connected to ground|2 to 3 times slower|same physics|off when|on when|mirror image|emitter to collector|pulled out of the base|holes|positive side|high-side switch|complementary pair|emitter|base|collector|saturation|push-pull"),
    ro: L("dispozitiv semiconductor|joncțiun* pn|succesiune pnp|tipurile de dopare inversate|de la emitor la colector|un curent mic|mobilitat*|se deschide|se blochează|joncțiun* emitor-bază|emitor*|colector*|baz*|goluri*|linia pozitivă|perech* complementar*|conectată la masă|saturați*|contratimp|blocat*"),
  },
  nmos: {
    en: L("not a current|standard switch|CMOS logic|electrons|resistor set by the gate|threshold voltage|inversion channel|triode or ohmic region|saturation|body diode|gate voltage|gate|drain|source|insulated|square law|transconductance|R_DS(on)|logic-level|gate charge|small resistor"),
    ro: L("electroni|electronii|dispozitiv semiconductor activ|nu de un curent|strat subțire de oxid|comutatorul de bază|logica CMOS|tensiunea grilă-sursă|tensiun* de prag|regiun* liniar*|saturați*|diod* intern*|tensiunea aplicată pe grilă|gril*|dren*|surs*|izolat*|canal*|transconductanț*|R_DS(on)|nivel logic|sarcin* grilei|rezistență mică"),
  },
  opamp: {
    en: L("100 000 times|set by those resistors|draw no current|integrated circuit|voltage difference|negative feedback|open-loop gain|differential pair|compensation|gain and bandwidth|slew rate|rail-to-rail|offset|non-inverting|inverting|buffer|comparator"),
    ro: L("circuit integrat analogic|amplificare în buclă deschisă|stabilită de aceste rezistoare|curent* de intrare|diferența de tensiune|reacți* negativ*|buclă deschisă|etaj* diferențial|compens*|produsul amplificare-bandă|vitez* de variație|rail-to-rail|tensiun* de decalaj|curent* de polarizare|intrar* neinversoare|intrar* inversoare|repetor*|comparator*"),
  },
  regulator: {
    en: L("fixed voltage|far less power|input voltage|linear regulator|switching regulator|voltage reference|error amplifier|pass transistor|dropout voltage|dropout|LDO|efficiency|heat|buck|ripple|quiescent current|inductor|duty cycle"),
    ro: L("tensiune constantă|tensiunea de intrare|curentul de sarcină|transformă în căldură|mult mai puțină putere|bobin*|stabilizator* liniar*|stabilizator* în comutație|referinț*|amplificator* de eroare|tranzistor* serie|căder* minim*|LDO|randament*|căldură|coborâtor*|ondulați*|curent* de repaus|factor* de umplere"),
  },
  ic: {
    en: L("complete circuit|whole function|transistors|cheap|silicon|one piece of silicon|package|pins|wafer|mask|bond wires|match|ratios|die*|metal layers|exposed pad"),
    ro: L("componente active și pasive|numărul de tranzistoare|o funcție întreagă|parametri foarte apropiați|siliciu*|o singură pastilă|capsul*|plachet*|mască|fire de conexiune|cip*|decuplar*|straturi de metal|straturi metalice|terminale"),
  },
  battery: {
    en: L("DC voltage|chemical form|energy is limited|voltage falls|charger|electrochemical cells|electrolyte|anode|cathode|cell voltage|capacity|internal resistance|CC/CV|BMS|balancing|self-discharge|thermal runaway|Li-ion|NiMH|LiFePO4"),
    ro: L("sursă electrochimică|energia chimică|autonomă|energia ei este limitată|tensiunea la borne scade|încărcător*|elemente galvanice|electrolit*|anod*|catod*|tensiunea elementului|capacitat*|rezistenț* intern*|CC/CV|BMS|echilibr*|autodescărcar*|ambalare* termică|Li-ion|NiMH|LiFePO4"),
  },
  ac: {
    en: L("changes direction periodically|test signals|losses|grid|sine wave|amplitude|frequency|phase|RMS|peak|three-phase|function generator|transformer|harmonic*|50 Ω|neutral|synchronous generators"),
    ro: L("tensiune periodică|polaritate se inversează|valoare medie|rețeaua electrică|pierder*|sinusoid*|amplitudin*|frecvenț*|faz*|valoare* efectiv*|valoarea de vârf|trifazat*|generator* de funcții|transformator*|armonic*|impedanț* de ieșire|nul|generatoare sincrone"),
  },
  solar: {
    en: L("light directly into a DC current|stores nothing|in series|proportional to the light falling on it|temperature|PN junction|photovoltaic effect|current source|open circuit|maximum power point|fill factor|MPPT|PWM|irradiance|proportional to the light|bypass diode*|band gap|I_sc|V_oc"),
    ro: L("joncțiun* pn|energia luminii|curent proporțional cu iluminarea|nu stochează energie|în serie|temperatur*|joncțiun*|efect* fotovoltaic|sursă de curent|mers în gol|punct* de putere maximă|factor* de umplere|MPPT|PWM|iradianț*|proporțional cu iluminarea|diode* de ocolire|benzii interzise|I_sc|V_oc"),
  },
  switch: {
    en: L("stays in that position|on or off|air gap|zero|pole|throw|SPST|SPDT|DPDT|break-before-make|make-before-break|arc|wetting current|gold|silver|metal contacts|bounce"),
    ro: L("închide sau deschide un circuit|rămâne apoi în poziția|poziția închis|poziția deschis|trec* prin zero|contacte metalice|pol*|cale|SPST|SPDT|DPDT|deschidere înainte de închidere|închidere înainte de deschidere|arc* electric*|curent* de umezire|rezistenț* de contact|aur*|argint|vibr*"),
  },
  button: {
    en: L("spring|logic input|electrical event|rebound|momentary switch|normally open|normally closed|bounce|debouncing|RC filter|Schmitt|pull-up|matrix|tactile|ghosting|domed steel disc"),
    ro: L("un arc menține|eveniment electric|intrare logică|starea de repaus|întrerupător*|ricoș*|fără reținere|normal deschis|normal închis|vibrați* contactelor|debouncing|filtru RC|Schmitt|pull-up|matrice*|tactil*|tastă fantomă|disc bombat"),
  },
  relay: {
    en: L("electromagnet|small logic signal|large load|coil|armature|contacts|isolat*|normally open|normally closed|hold*|inrush|snubber|arc"),
    ro: L("aparat de comutație comandat electric|semnal logic de putere mică|sarcină de putere mare|electromagnetic|bobin*|armătur*|câmp magnetic|contacte*|izol* galvanic*|izolate galvanic|diod* de descărcare|normal deschis|normal închis|tensiun* de menținere|tensiun* de acționare|releu* static*|snubber|arc* electric"),
  },
  speaker: {
    en: L("vibrations|efficiency|voice coil|cone|permanent magnet|impedance|resonan*|sensitivity|crossover|baffle|force|tweeter|woofer|piezo*"),
    ro: L("traductor electroacustic|semnalul electric|în ritmul semnalului|1 % din puterea|putere*|undă|bobin* mobilă|membran*|magnet permanent|impedanț*|rezonanț*|sensibilitat*|incint*|filtru* separator|forța electromagnetică|tweeter|woofer|piezoelectric*|opoziție de fază"),
  },
  motor: {
    en: L("electrical energy into|proportional to voltage|proportional to current|heat|torque|speed|back EMF|commutator|brushes|rotor|stator|stall current|stall torque|flyback|H-bridge|PWM|gearbox|BLDC|stepper|efficiency|generator"),
    ro: L("energie mecanică|proporțională cu tensiunea|cuplul cu curentul|generator|încălz*|cuplul*|turați*|contraelectromotoare|colectorul|perii*|rotor*|stator*|curent* de blocare|cuplul de blocare|diod* de descărcare|punt* H|PWM|reductor*|BLDC|pas cu pas|randament*|generator*"),
  },
  thermistor: {
    en: L("strongly and predictably|4 % of its resistance|resettable fuse|sensor|NTC|PTC|B equation|Steinhart-Hart|Curie point|dissipation constant|charge carriers|exponentially|voltage divider|divider|semiconductor"),
    ro: L("variază puternic și previzibil|coeficient de temperatură negativ|coeficient de temperatură pozitiv|siguranță resetabilă|ceramic*|NTC*|PTC*|constanta B|Steinhart-Hart|punct* Curie|constant* de disipare|purtătorilor de sarcină|exponențial|divizor*|constant* de timp|semiconductoare|semiconductor"),
  },
  ldr: {
    en: L("light-dependent resistor|no polarity|much as the eye does|imprecise|resistance falls|cadmium|photon|carriers|power law|illuminance|slow*|dark|RoHS|threshold|conduction band|divider"),
    ro: L("scade când crește iluminarea|nu are polaritate|sensibilitate spectrală|imprecis|rezistență scade|efect* fotoconductiv|cadmiu*|foton*|purtător*|lege de putere|iluminar*|efect* de memorie|lent|RoHS|prag*|banda de conducție|divizor*|întuneric"),
  },
};

/**
 * The words that name a terminal, by its `id` in component-circuits.ts: they get the colour that the terminal has on
 * the drawing. Only the parts whose text speaks of their terminals.
 */
const diodePins = { en: { A: L("anode"), K: L("cathode") }, ro: { A: L("anod|anodul|anodului"), K: L("catod|catodul|catodului") } };
const bipolarPins = {
  en: { B: L("base"), C: L("collector"), E: L("emitter") },
  ro: { B: L("bază|baza|bazei"), C: L("colector|colectorul|colectorului"), E: L("emitor|emitorul|emitorului") },
};
export const terminalWords: Record<string, { en: Record<string, string[]>; ro: Record<string, string[]> }> = {
  npn: bipolarPins,
  pnp: bipolarPins,
  nmos: {
    en: { G: L("gate"), D: L("drain"), S: L("source") },
    ro: { G: L("grilă|grila|grilei"), D: L("drenă|drena|drenei"), S: L("sursă|sursa|sursei") },
  },
  diode: diodePins,
  zener: diodePins,
  led: diodePins,
  photodiode: diodePins,
  electrolytic: { en: { "+": L("anode"), "−": L("cathode") }, ro: { "+": L("anod|anodul|anodului"), "−": L("catod|catodul|catodului") } },
  potentiometer: { en: { "2": L("wiper") }, ro: { "2": L("cursor|cursorul|cursorului") } },
  transformer: { en: { P1: L("primary"), S1: L("secondary") }, ro: { P1: L("primar|primarul|primarului|primare"), S1: L("secundar|secundarul|secundarului|secundară") } },
  opamp: {
    en: { "+": L("non-inverting input"), "−": L("inverting input") },
    ro: { "+": L("intrarea neinversoare|intrării neinversoare"), "−": L("intrarea inversoare|intrării inversoare") },
  },
  relay: { en: { NO: L("normally open"), NC: L("normally closed") }, ro: { NO: L("normal deschis"), NC: L("normal închis") } },
};
