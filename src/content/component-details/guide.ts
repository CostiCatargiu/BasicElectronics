import type { L10n } from "@/i18n/config";

/** One topic of the general guide "How to choose a real component". Plain text, same rules as types.ts. */
export type GuideTopic = {
  id: string;
  icon: string;
  title: L10n;
  /** Two to four sentences. */
  text: L10n;
  /** Short rules, one per item. */
  points: L10n[];
  /** A small example with numbers. */
  example?: L10n;
};

/** A derating rule: the share of a rating a design should use, so the part lasts. */
export type DeratingRow = { part: L10n; quantity: L10n; rule: L10n };

export const selectionGuide: { intro: L10n; topics: GuideTopic[]; derating: DeratingRow[]; deratingNote: L10n } = {
  intro: {
    en: "A schematic says \"10 kΩ\" or \"NPN transistor\". To build the circuit you need an exact part that you can order, with ratings that cover the worst case. The same seven checks apply to every component. Each card below then lists the parameters, steps and real parts for that component.",
    ro: "Pe schemă scrie doar „10 kΩ” sau „tranzistor NPN”. Pentru realizarea practică a circuitului este nevoie de o piesă concretă, cu un cod de comandă precis, ale cărei valori nominale acoperă cazul cel mai defavorabil de funcționare. Verificările de mai jos sunt aceleași pentru orice componentă. Fișele componentelor detaliază apoi parametrii, pașii de alegere și piesele uzuale pentru fiecare tip în parte.",
  },
  topics: [
    {
      id: "requirements",
      icon: "📋",
      title: { en: "Start from the requirements", ro: "Stabilirea cerințelor" },
      text: {
        en: "Write down what the part will see before you open a catalogue: the highest voltage, the highest current, the power, the temperature and how long it must last. Most failures come from a condition nobody wrote down, such as a 14.4 V car supply instead of 12 V.",
        ro: "Înainte de a căuta în cataloage, se notează solicitările la care va fi supusă piesa: tensiunea maximă, curentul maxim, puterea disipată, temperatura de lucru și durata de viață cerută. Cele mai multe defecte apar dintr-o condiție de funcționare care nu a fost luată în calcul, de exemplu cei 14,4 V ai instalației unei mașini cu motorul pornit, în loc de 12 V.",
      },
      points: [
        { en: "Supply range, with spikes: a 12 V car supply sees 9 V to 16 V, and short pulses far above", ro: "Plaja tensiunii de alimentare, inclusiv vârfurile: în instalația de 12 V a unui autoturism tensiunea variază între 9 V și 16 V, cu impulsuri scurte mult mai mari" },
        { en: "Ambient temperature: 0 °C to 40 °C indoors, −40 °C to 85 °C in a car cabin or outdoors", ro: "Temperatura mediului: între 0 °C și 40 °C în interior, între −40 °C și 85 °C în habitaclul unui autoturism sau în exterior" },
        { en: "Lifetime and duty: hours per day, number of switchings, years", ro: "Durata de viață și regimul de lucru: ore de funcționare pe zi, număr de comutări, ani de exploatare" },
        { en: "Limits of size, cost and assembly: breadboard, hand soldering or machine assembly", ro: "Restricțiile de gabarit, de cost și de montaj: placă de test, lipire manuală sau montaj automat" },
      ],
    },
    {
      id: "datasheet",
      icon: "📄",
      title: { en: "Read the datasheet in the right order", ro: "Citirea corectă a foii de catalog" },
      text: {
        en: "A datasheet has three tables that mean different things. Absolute maximum ratings are the limits that destroy the part, not values to design for. Recommended operating conditions are where it works as specified. Electrical characteristics give min, typ and max values, each under stated test conditions.",
        ro: "O foaie de catalog conține trei categorii de date, cu semnificații diferite. Valorile maxime absolute sunt limitele peste care piesa se distruge și nu sunt valori de proiectare. Condițiile de funcționare recomandate delimitează domeniul în care piesa respectă specificațiile. Caracteristicile electrice dau valorile minime, tipice și maxime, fiecare măsurată în condiții de test precizate.",
      },
      points: [
        { en: "Design with the min or max column, never with typ alone: typ is the average part at 25 °C", ro: "Proiectarea se face cu valorile minime sau maxime, niciodată numai cu cele tipice: valoarea tipică descrie un exemplar mediu, la 25 °C" },
        { en: "Read the test conditions next to each value: R_DS(on) at V_GS = 10 V says little about a 3.3 V gate", ro: "Fiecare valoare este însoțită de condițiile de test: o rezistență R_DS(on) dată la V_GS = 10 V nu spune aproape nimic despre comanda grilei cu 3,3 V" },
        { en: "Look at the graphs: they show how a value changes with temperature, current and voltage", ro: "Graficele arată cum variază un parametru cu temperatura, cu curentul și cu tensiunea, informație care lipsește din tabele" },
        { en: "Copy the typical application circuit first, then change it", ro: "Punctul de plecare este schema de aplicație tipică din foaia de catalog, care se adaptează apoi cerințelor proprii" },
      ],
      example: {
        en: "A BC547B datasheet gives h_FE from 200 to 450 at 2 mA. Design for 200. A circuit that needs exactly 300 will not work with every part.",
        ro: "Pentru BC547B, foaia de catalog dă h_FE între 200 și 450 la 2 mA. Calculul se face cu valoarea minimă, 200. Un circuit care funcționează doar dacă h_FE este exact 300 nu va funcționa cu orice exemplar.",
      },
    },
    {
      id: "derating",
      icon: "🛡️",
      title: { en: "Keep a margin: derating", ro: "Păstrarea unei rezerve: reducerea solicitării" },
      text: {
        en: "A part that runs at its rating works, but not for long. Derating means using only a share of each rating: the part runs cooler and lasts years longer. The table below gives common rules for general designs. Automotive and aerospace rules are stricter.",
        ro: "O piesă încărcată la valoarea nominală funcționează, dar durata ei de viață scade mult. Reducerea solicitării (derating) înseamnă folosirea doar a unei fracțiuni din fiecare valoare nominală, astfel încât piesa să se încălzească mai puțin și să funcționeze mai mulți ani. Tabelul de mai jos dă regulile uzuale pentru aparatura de uz general. În industria auto și în cea aerospațială, regulile sunt mai stricte.",
      },
      points: [
        { en: "Apply the margin to the worst case, not to the nominal value", ro: "Rezerva se aplică solicitării din cazul cel mai defavorabil, nu valorii nominale" },
        { en: "Ratings fall with temperature: check the derating curve at your highest ambient", ro: "Valorile nominale scad odată cu temperatura, de aceea curba de reducere se citește la temperatura maximă a mediului" },
      ],
      example: {
        en: "An electrolytic capacitor on a 12 V rail that reaches 16 V: 16 V × 1.25 = 20 V, so take a 25 V part.",
        ro: "Un condensator electrolitic montat pe o linie de 12 V care poate urca până la 16 V: 16 V × 1,25 = 20 V, deci se alege un condensator de 25 V.",
      },
    },
    {
      id: "tolerance",
      icon: "🎯",
      title: { en: "Add up the tolerances", ro: "Cumularea toleranțelor" },
      text: {
        en: "Each value has an initial tolerance, a drift with temperature and a drift with age. Together they set how far the circuit can be from the design. For a quick bound, add the worst cases. For many parts, a root-sum-square estimate is closer to what you will measure.",
        ro: "Fiecare parametru are o toleranță inițială, o variație cu temperatura și o derivă în timp. Împreună, acestea stabilesc cât se poate abate circuitul real de la valorile calculate. Pentru o estimare acoperitoare se adună abaterile maxime. Când în circuit sunt multe componente, estimarea prin rădăcina sumei pătratelor este mai apropiată de rezultatul măsurat.",
      },
      points: [
        { en: "Initial tolerance: ±5 % or ±1 % for resistors, ±10 % or ±20 % for capacitors", ro: "Toleranța inițială: ±5 % sau ±1 % la rezistoare, ±10 % sau ±20 % la condensatoare" },
        { en: "Temperature: coefficient × temperature range, for example 100 ppm/°C × 60 °C = 0.6 %", ro: "Variația cu temperatura: coeficientul de temperatură înmulțit cu domeniul de temperatură, de exemplu 100 ppm/°C × 60 °C = 0,6 %" },
        { en: "Ageing: electrolytics lose capacitance, crystals drift a few ppm per year", ro: "Îmbătrânirea: condensatoarele electrolitice își pierd treptat din capacitate, iar frecvența cristalelor de cuarț derivă cu câțiva ppm pe an" },
      ],
      example: {
        en: "An RC timer with a ±5 % resistor and a ±10 % capacitor: τ can be off by up to about 15 %. If you need 2 %, trim it or use a crystal.",
        ro: "La un temporizator RC realizat cu un rezistor de ±5 % și un condensator de ±10 %, constanta de timp τ poate diferi cu până la circa 15 % de valoarea calculată. Pentru o precizie de 2 % este nevoie de un element reglabil sau de un oscilator cu cuarț.",
      },
    },
    {
      id: "thermal",
      icon: "🌡️",
      title: { en: "Check the temperature of the part", ro: "Verificarea încălzirii" },
      text: {
        en: "Every watt a part dissipates raises its temperature. The thermal resistance R_th, in °C per watt, says by how much. Semiconductors have a maximum junction temperature, usually 150 °C or 175 °C. Stay at least 25 °C below it.",
        ro: "Puterea disipată într-o piesă îi ridică temperatura, iar rezistența termică R_th, exprimată în °C/W, arată cu câte grade crește temperatura pentru fiecare watt. Joncțiunea semiconductoarelor are o temperatură maximă admisă, de obicei 150 °C sau 175 °C. În proiectare se păstrează o rezervă de cel puțin 25 °C față de această limită.",
      },
      points: [
        { en: "Junction temperature: T_j = T_a + P × R_thJA", ro: "Temperatura joncțiunii: T_j = T_a + P × R_thJA" },
        { en: "R_thJA depends on the copper around the part: the datasheet value is for a stated board", ro: "R_thJA depinde de suprafața de cupru din jurul piesei: valoarea din foaia de catalog este valabilă doar pentru placa de test descrisă acolo" },
        { en: "Above about 1 W in a small package, plan a heatsink or a large copper area", ro: "Peste circa 1 W disipat într-o capsulă mică este nevoie de radiator sau de o suprafață mare de cupru pe placă" },
      ],
      example: {
        en: "A 7805 in TO-220 with no heatsink has an R_thJA of about 50 °C/W to 65 °C/W, depending on the maker. Dropping 7 V at 0.3 A it dissipates 2.1 W, so at 40 °C ambient T_j = 40 + 2.1 × 65 ≈ 177 °C, above its thermal shutdown. Add a heatsink or use a switching regulator.",
        ro: "Un stabilizator 7805 în capsulă TO-220, fără radiator, are R_thJA între circa 50 °C/W și 65 °C/W, după producător. Dacă preia 7 V la 0,3 A, disipă 2,1 W, iar la 40 °C ambiant joncțiunea ajunge la 40 + 2,1 × 65 ≈ 177 °C, peste pragul protecției termice, care îl va opri. Soluția este un radiator sau un stabilizator în comutație.",
      },
    },
    {
      id: "package",
      icon: "📦",
      title: { en: "Choose the package and the assembly", ro: "Alegerea capsulei și a tehnologiei de montaj" },
      text: {
        en: "The same chip or value comes in several packages. The package sets the power it can shed, the voltage it can hold and how you solder it. Through-hole parts fit a breadboard. SMD parts are smaller, cheaper and what boards are made of today.",
        ro: "Același circuit sau aceeași valoare se fabrică în mai multe capsule. Capsula determină puterea pe care piesa o poate disipa, tensiunea pe care o suportă și modul în care se lipește. Piesele cu terminale se pot monta pe plăci de test. Piesele SMD sunt mai mici și mai ieftine și reprezintă astăzi standardul pentru plăcile produse în serie.",
      },
      points: [
        { en: "Hand soldering: SMD 0805 and 1206, SOIC and SOT-23 are easy; QFN and 0402 need practice; BGA needs a reflow oven or a hot-air station", ro: "Lipirea manuală: capsulele SMD 0805 și 1206, SOIC și SOT-23 se lipesc ușor; QFN și 0402 cer experiență; BGA se lipește în cuptor de retopire (reflow) sau cu stație de aer cald" },
        { en: "Power packages: SOT-223, DPAK and TO-220 shed heat through a tab soldered to copper or bolted to a heatsink", ro: "Capsulele de putere SOT-223, DPAK și TO-220 cedează căldura printr-o placă metalică lipită pe cupru sau fixată pe radiator" },
        { en: "Size codes: imperial 0805 is 2.0 × 1.25 mm, the same as metric 2012", ro: "Codurile de dimensiune: 0805 în sistem imperial înseamnă 2,0 × 1,25 mm, adică 2012 în sistem metric" },
      ],
    },
    {
      id: "sourcing",
      icon: "🛒",
      title: { en: "Check availability and find a second source", ro: "Verificarea disponibilității și a unei surse alternative" },
      text: {
        en: "A perfect part that nobody stocks stops a project. Search with the parametric filters of a distributor such as Mouser, Digi-Key, Farnell, TME or LCSC. Then check the lifecycle status and whether another maker sells a compatible part.",
        ro: "O piesă ideală din punct de vedere tehnic, dar care nu se găsește în stoc, poate bloca un proiect. Căutarea se face cu filtrele parametrice ale distribuitorilor, de exemplu Mouser, Digi-Key, Farnell, TME sau LCSC. Se verifică apoi stadiul piesei în ciclul de viață și dacă un alt producător oferă o variantă compatibilă.",
      },
      points: [
        { en: "Lifecycle: \"Active\" is fine, \"NRND\" (not recommended for new designs) and \"EOL\" are not", ro: "Ciclul de viață: „Active” înseamnă piesă în producție curentă; „NRND” (nerecomandată pentru proiecte noi) și „EOL” (sfârșitul producției) trebuie evitate" },
        { en: "Prefer common values and parts: 10 kΩ, 100 nF, BC847, AO3400 cost cents and are stocked everywhere", ro: "Se preferă valorile și piesele uzuale: 10 kΩ, 100 nF, BC847 sau AO3400 costă câțiva cenți și se găsesc la orice distribuitor" },
        { en: "For cars, look for AEC-Q100 (chips), AEC-Q101 (diodes and transistors) or AEC-Q200 (passives) qualification", ro: "Pentru aplicațiile auto se cer piese calificate AEC-Q100 (circuite integrate), AEC-Q101 (diode și tranzistoare) sau AEC-Q200 (componente pasive)" },
        { en: "Write the full order code in the bill of materials, not only the value", ro: "În lista de materiale se trece codul complet de comandă, nu doar valoarea" },
      ],
    },
  ],
  derating: [
    { part: { en: "Resistor", ro: "Rezistor" }, quantity: { en: "Power", ro: "Putere" }, rule: { en: "≤ 50 % of the rating at the highest ambient", ro: "≤ 50 % din puterea nominală, la temperatura maximă a mediului" } },
    { part: { en: "Ceramic capacitor (X7R)", ro: "Condensator ceramic (X7R)" }, quantity: { en: "Voltage", ro: "Tensiune" }, rule: { en: "≤ 50 %, and check the capacitance left at that DC bias", ro: "≤ 50 %, cu verificarea capacității rămase la tensiunea continuă de lucru" } },
    { part: { en: "Electrolytic capacitor", ro: "Condensator electrolitic" }, quantity: { en: "Voltage, ripple current", ro: "Tensiune, curent de ondulație" }, rule: { en: "≤ 80 % of the voltage, ≤ 70 % of the ripple current", ro: "≤ 80 % din tensiunea nominală, ≤ 70 % din curentul de ondulație admis" } },
    { part: { en: "Diode", ro: "Diodă" }, quantity: { en: "Reverse voltage, current", ro: "Tensiune inversă, curent" }, rule: { en: "≤ 70 % of V_RRM, ≤ 50 % to 70 % of I_F(AV)", ro: "≤ 70 % din V_RRM, ≤ 50 % până la 70 % din I_F(AV)" } },
    { part: { en: "Transistor, MOSFET", ro: "Tranzistor, MOSFET" }, quantity: { en: "Voltage, junction temperature", ro: "Tensiune, temperatura joncțiunii" }, rule: { en: "≤ 75 % of V_CEO or V_DS, T_j at least 25 °C below the maximum", ro: "≤ 75 % din V_CEO sau V_DS, iar T_j cu cel puțin 25 °C sub valoarea maximă" } },
    { part: { en: "Inductor", ro: "Bobină" }, quantity: { en: "Peak current", ro: "Curent de vârf" }, rule: { en: "Peak current ≤ 80 % of I_sat, RMS current ≤ I_rms", ro: "Curent de vârf ≤ 80 % din I_sat, curent efectiv ≤ I_rms" } },
    { part: { en: "Relay, switch contacts", ro: "Contactele releelor și întrerupătoarelor" }, quantity: { en: "Current", ro: "Curent" }, rule: { en: "≤ 50 % for motors and lamps, which draw a large inrush", ro: "≤ 50 % la motoare și becuri, din cauza curentului mare de pornire" } },
    { part: { en: "Fuse", ro: "Siguranță fuzibilă" }, quantity: { en: "Continuous current", ro: "Curent permanent" }, rule: { en: "≤ 75 % of the rating at 25 °C, less when hot", ro: "≤ 75 % din curentul nominal la 25 °C și mai puțin la temperaturi mai mari" } },
  ],
  deratingNote: {
    en: "Typical rules for general electronics. Company and industry standards may ask for more margin.",
    ro: "Reguli uzuale pentru aparatura electronică de uz general. Standardele unor firme sau ale unor ramuri industriale pot cere rezerve mai mari.",
  },
};
