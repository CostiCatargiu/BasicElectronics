import type { Locale } from "@/i18n/config";
import { keyOf, nodeColor, terminals, type BoardPart, type GridPt } from "./board";
import { num, q, type Focus, type Step } from "./explain";
import { eng } from "./physics";
import { LAMP_R, NMOS_K, NMOS_VTH, solveLinear, sourceR, type Kind, type SimResult } from "./solver";

// The classic methods of circuit analysis, worked on the circuit that is on the board: nodal analysis,
// mesh analysis, Thévenin's and Norton's theorems, superposition (and Millman's theorem when there is a
// single unknown node). They work on the DC circuit: resistors, lamps, batteries and current sources.
// Closed switches, fuses, ammeters and coils (in DC) are wires; open switches, voltmeters and capacitors
// (in DC) are gaps. Every battery keeps its internal resistance r, as in the simulation, so the results
// match the readings on the board.
//
// Diodes and transistors are not linear. Each one is replaced by its DC model at the operating point the
// simulation found: a conducting diode by a threshold E_D in series with its dynamic resistance r_D, an NPN
// in the active region by E_BE + r_BE between base and emitter and a current source β·I_B from collector to
// emitter, a MOSFET in saturation by a current source I_D. Each model is the tangent to the part's
// characteristic at that point, so the linear calculation gives exactly the values on the board.

export type Method = "nodal" | "mesh" | "thevenin" | "norton" | "superposition";

/**
 * One branch of the linear network. R: a resistor. E: a battery, − at a, + at b, with internal resistance R.
 * J: a current source pushing J from a to b. D: a junction model, a voltage drop E + R·I from a to b (anode or
 * base at a). F: a current-controlled current source, gain × the current of element `ctrl`, from a to b.
 * `dev` marks the branches that model a diode or a transistor.
 */
type Elem = {
  id: string;
  name: string;
  type: "R" | "E" | "J" | "D" | "F";
  a: number;
  b: number;
  R: number;
  E: number;
  J: number;
  pa: GridPt;
  pb: GridPt;
  dev?: "diode" | "be" | "ce" | "ds" | "on";
  ctrl?: number;
  gain?: number;
};

/** A diode or transistor on the board, with its state at the operating point. */
type Device = {
  id: string;
  name: string;
  kind: Kind;
  state: "on" | "off" | "zener" | "active" | "sat" | "ohmic";
  /** Diode: V_AK and I_AK. NPN: V_CE and I_C. MOSFET: V_DS and I_D. */
  v: number;
  i: number;
  vbe?: number;
  ib?: number;
  beta?: number;
  vgs?: number;
  vth?: number;
  k?: number;
  /** The terminals: diode [anode, cathode]; transistor [base or gate, collector or drain, emitter or source]. */
  pins: GridPt[];
};

/** Thermal voltage, as in the simulator. */
const VT = 0.025852;

type Net = {
  nodes: string[];
  ground: number;
  elems: Elem[];
  nodeOf: (g: GridPt) => number;
  merges: string[];
  opened: string[];
  shorted: string[];
  blocked: string[];
  ac: string[];
  edges: { a: GridPt; b: GridPt; e: number }[];
  devices: Device[];
  /** Diodes and transistors that need the operating point, when there is none yet. */
  needOp: string[];
};

const TXT = {
  en: {
    blocked: "These methods apply to linear circuits. {list} is not linear: select it to see its own calculation, or remove it.",
    ac: "{list} gives an alternating voltage. These methods are shown here for DC; for AC use impedances and phasors (lesson on AC and impedance).",
    noSource: "Add a battery or a current source: without a source every current is zero.",
    noElems: "Add resistors or lamps and a source to analyse the circuit.",
    pick: "Select a part on the board (a resistor, a lamp, a diode or a voltmeter): the theorem is applied at its terminals. Select a transistor for its base current (Thévenin at the base).",
    pickWire: "Select a part with two terminals or a transistor, not a wire.",
    simplify: "Simplify the circuit for DC",
    simplifyNote: "Closed switches, fuses, ammeters and coils act as wires; open switches, voltmeters and capacitors as gaps. Each battery keeps its internal resistance r.",
    wires: "wires: {list}",
    gaps: "gaps: {list}",
    same: "same node: {list}",
    reference: "Choose the reference node and the unknowns",
    referenceNote: "{n} nodes, so {m} unknown potentials. Every other node is measured from N0.",
    kclNode: "Kirchhoff's current law at {n}: the currents leaving through the branches equal the source currents entering",
    kclNote: "A branch with a battery carries (V_node − V_other ∓ E) / r: E counts with + if the node is at the − terminal.",
    matrix: "The same equations as a matrix: G · V = I",
    matrixNote: "G holds the conductances: the sum of the conductances at each node on the diagonal, minus those between two nodes elsewhere.",
    big: "The system has {m} equations; it is solved the same way.",
    solved: "Solve the system: the node potentials",
    branch: "Branch currents from the potentials (Ohm's law on each branch)",
    balance: "Check: the power the sources give equals the power taken by the resistors",
    millman: "One unknown node: Millman's theorem gives it directly",
    meshCount: "Independent meshes: one mesh current in each window of the circuit",
    meshCountNote: "B = {b} branches and N = {n} nodes give B − N + 1 = {m} meshes. Every mesh current turns clockwise; the purple arrows on the board show them.",
    meshEq: "Kirchhoff's voltage law around mesh {m}",
    meshEqNote: "The resistances of the mesh times its own current, minus each shared resistance times the neighbour's current, equal the EMFs of the mesh (+ if the mesh current enters at −).",
    meshJ: "Mesh {m} contains {j} on the outside: its current is fixed by the source",
    meshSuper: "The current sources {j} close a loop of meshes, so the mesh equations are not independent. Use node potentials for this circuit.",
    meshCon: "{j} sits between meshes {m} and {n}: it fixes the difference of their currents (the supermesh constraint)",
    meshSuperEq: "Kirchhoff's voltage law around the supermesh {m}, going around the current source",
    meshSuperNote: "The voltage across a current source is not known, so the two mesh equations are added: it appears in them with opposite signs and cancels. Together with the constraint this gives as many equations as unknowns.",
    meshMatrix: "The same equations as a matrix: R · I = E",
    meshSolved: "Solve the system: the mesh currents",
    meshBranch: "Branch currents: the sum of the mesh currents that pass through each branch",
    noMesh: "The circuit has no closed loop with a part in it.",
    thRemove: "Take {p} out and look into its terminals",
    thRemoveNote: "A is the terminal at {a}, B the terminal at {b}. What is left is replaced by one source and one resistor.",
    thVoc: "Open-circuit voltage between A and B (nodal analysis without {p})",
    thOff: "Switch the sources off and find the resistance seen from A–B",
    thOffNote: "A battery becomes its internal resistance r (an ideal one a wire); a current source becomes a gap.",
    thOffNone: "There are no sources to switch off.",
    thEq: "Thévenin's equivalent circuit: a source V_th in series with R_th",
    thLoad: "Put {p} back: the current through it and its voltage",
    thLoadNote: "The simulation shows {sim} through {p}.",
    thMax: "Maximum power transfer: a load equal to R_th takes the most power",
    nrEq: "Norton's equivalent circuit: a current source I_N in parallel with R_N = R_th",
    nrEqNote: "I_N is the current that would flow through a wire between A and B.",
    nrLoad: "Put {p} back: the current divider gives its current",
    shorted: "A and B are joined by wires: the part is short-circuited, so V_th = 0 and R_th = 0.",
    infinite: "Once the sources are off there is no path between A and B: R_th is infinite, and Norton's equivalent does not exist.",
    notConnected: "A terminal of {p} is not connected to the rest of the circuit.",
    spSources: "Take the sources one at a time",
    spSourcesNote: "Sources: {list}. For each one, the others are switched off (battery → its r, current source → gap). The contributions add up because the circuit is linear.",
    spOne: "Only {s} active",
    spSum: "Add the contributions",
    spSumNote: "The full nodal analysis gives the same {v}.",
    spNeed: "Superposition needs at least two sources: add a second battery or a current source.",
    spTargetV: "the voltage across {p}",
    singular: "The equations have no unique solution: a part of the circuit is floating or only wires form a loop with a source.",
    kclF: "The collector branch is a controlled source: β times the base current {ib} = (V_B − V_E − {c}) / {r}.",
    kclD: "A diode or base–emitter branch carries (V_anode − V_cathode − E) / r: the drop E counts with − at the anode, + at the cathode.",
    opNeed: "Run the simulation: the state of {list} (conducting, blocked, active, saturated) is read from the operating point on the board.",
    devices: "Diodes and transistors: their state at the operating point and their DC model",
    devicesNote:
      "The state comes from the operating point on the board. Each part is replaced by the straight line that touches its characteristic at that point (the linearised model), so the rest is a linear circuit and the result is exactly the reading on the board. Textbooks often round to V_BE ≈ 0.7 V and V_D ≈ 0.7 V (1.8 to 3 V for an LED).",
    st: { on: "conducts", off: "blocked: a gap", zener: "reverse breakdown (Zener)", active: "forward active", sat: "saturated", ohmic: "fully on (ohmic region)", offQ: "cut off: B, C and E isolated", offM: "cut off: a gap", satM: "saturation: a current source" },
    check: "Check each transistor: base current, collector current and operating region",
    checkNote: "Forward active: V_CE above about 0.2 V and I_C = β·I_B. Saturated: V_CE ≈ 0.05 to 0.2 V and I_C below β·I_B, the collector circuit limits it.",
    spDevices: "Superposition holds only for linear circuits. {list} is not linear: use node potentials or mesh currents, which replace it with its model at the operating point.",
    linearNote: "Diodes and transistors are replaced by their model at the operating point (see the first step), so the equivalent holds near this point.",
    qOpen: "Take {p} out and look into its base, emitter and collector",
    qOpenNote: "Each terminal sees a Thévenin equivalent of the rest of the circuit: a voltage and a resistance to N0. B = {b}, C = {c}, E = {e}.",
    mOpen: "Take {p} out and look into its gate, source and drain",
    mOpenNote: "Each terminal sees a Thévenin equivalent of the rest of the circuit: a voltage and a resistance to N0. G = {b}, D = {c}, S = {e}.",
    qDiode: "The collector of {p} is joined to its base or emitter (a diode connection, as in a current mirror), so it cannot be taken out on its own: use node potentials, which include the transistor model.",
    qMirror: "Current mirror: {q} is connected as a diode and gives {p} the same V_BE",
    qMirrorNote: "Two identical transistors with the same V_BE carry the same collector current. The reference current flows through {q}; {p} copies it into its own collector circuit.",
    qRef: "The reference current: the rest of the circuit seen from the common base node (both transistors out)",
    qMirrorIc: "At the common node the reference current splits into I_C and the two base currents",
    qStiff: "The base of {p} is held by a junction: only millivolts are left across R_B, so the base formula is too sensitive here. Use node potentials, which include the transistor model.",
    qBase: "Thévenin at the base: the bias network seen from the base",
    qEmitter: "Thévenin at the emitter",
    qCollector: "Thévenin at the collector",
    qLoop: "Kirchhoff's voltage law around the base–emitter loop gives the base current",
    qLoopNote: "The emitter current (β + 1)·I_B flows through R_E, so seen from the base R_E looks β + 1 times larger. V_BE = {vbe} at this operating point (textbooks: 0.7 V).",
    qIc: "Collector and emitter currents (forward active: I_C = β·I_B)",
    qVce: "Collector–emitter voltage and the operating region",
    qActive: "V_CE > 0.2 V: forward active, as assumed. The simulation shows I_B = {ib}, I_C = {ic}.",
    qSat: "V_CE would fall below 0.2 V: the transistor is saturated, so I_C < β·I_B. The simulation shows I_C = {ic}, V_CE = {vce}.",
    qCut: "V_BB − V_EE is below the threshold of the base–emitter junction: no base current, the transistor is cut off.",
    qCoupled: "{p} has a resistor between its collector and its base or emitter (feedback), so the base cannot be treated on its own: use node potentials, which include the transistor model.",
    mGate: "Thévenin at the gate: no current flows into the gate, so V_G = V_GG",
    mSource: "Thévenin at the source",
    mDrain: "Thévenin at the drain",
    mLaw: "Saturation: I_D = k/2 · (V_GS − V_th)², with V_GS = V_G − V_S",
    mLawNote: "With a source resistor V_S = V_SS + R_S·I_D, so the equation is quadratic in I_D; the smaller root keeps V_GS above V_th. k = {k}, V_th = {vth}.",
    mVds: "Drain–source voltage and the operating region",
    mSatOk: "V_DS ≥ V_GS − V_th: saturation, as assumed. The simulation shows I_D = {id}.",
    mOhmic: "V_DS < V_GS − V_th: the MOSFET is fully on (ohmic region) and the drain circuit limits the current. The simulation shows I_D = {id}.",
    mOff: "V_GS ≤ V_th: the MOSFET is off, I_D = 0.",
    dLoad: "Put {p} back: the load line meets the diode's characteristic",
    dLoadNote: "With the diode model V_D = E_D + r_D·I_D. The simulation shows {sim}.",
  },
  ro: {
    blocked: "Aceste metode se aplică circuitelor liniare. {list} nu este liniar: selectează-l ca să vezi calculul lui sau scoate-l din circuit.",
    ac: "{list} dă o tensiune alternativă. Metodele sunt arătate aici în curent continuu; în alternativ se folosesc impedanțe și fazori (lecția despre impedanță).",
    noSource: "Adaugă o baterie sau o sursă de curent: fără sursă toți curenții sunt zero.",
    noElems: "Adaugă rezistoare sau becuri și o sursă ca să analizezi circuitul.",
    pick: "Selectează o componentă pe placă (un rezistor, un bec, o diodă sau un voltmetru): teorema se aplică la bornele ei. Selectează un tranzistor pentru curentul lui de bază (Thévenin în bază).",
    pickWire: "Selectează o componentă cu două borne sau un tranzistor, nu un fir.",
    simplify: "Simplifică circuitul pentru curent continuu",
    simplifyNote: "Întrerupătoarele închise, siguranțele, ampermetrele și bobinele sunt fire; întrerupătoarele deschise, voltmetrele și condensatoarele sunt întreruperi. Fiecare baterie își păstrează rezistența internă r.",
    wires: "fire: {list}",
    gaps: "întreruperi: {list}",
    same: "același nod: {list}",
    reference: "Alege nodul de referință și necunoscutele",
    referenceNote: "{n} noduri, deci {m} potențiale necunoscute. Celelalte noduri se măsoară față de N0.",
    kclNode: "Prima teoremă a lui Kirchhoff în {n}: curenții care ies prin laturi sunt egali cu curenții surselor care intră",
    kclNote: "O latură cu baterie are curentul (V_nod − V_celălalt ∓ E) / r: E apare cu + dacă nodul este la borna −.",
    matrix: "Aceleași ecuații sub formă matriceală: G · V = I",
    matrixNote: "G conține conductanțele: pe diagonală suma conductanțelor din fiecare nod, în rest minus cele dintre două noduri.",
    big: "Sistemul are {m} ecuații; se rezolvă la fel.",
    solved: "Rezolvă sistemul: potențialele nodurilor",
    branch: "Curenții din laturi, din potențiale (legea lui Ohm pe fiecare latură)",
    balance: "Verificare: puterea dată de surse este egală cu puterea consumată de rezistoare (bilanțul puterilor)",
    millman: "Un singur nod necunoscut: teorema lui Millman îl dă direct",
    meshCount: "Ochiuri independente: câte un curent de ochi în fiecare fereastră a circuitului",
    meshCountNote: "L = {b} laturi și N = {n} noduri dau L − N + 1 = {m} ochiuri. Fiecare curent de ochi se rotește în sens orar; săgețile mov de pe placă îi arată.",
    meshEq: "A doua teoremă a lui Kirchhoff pe ochiul {m}",
    meshEqNote: "Rezistențele ochiului înmulțite cu curentul lui, minus fiecare rezistență comună înmulțită cu curentul vecinului, sunt egale cu t.e.m. din ochi (+ dacă curentul de ochi intră pe la −).",
    meshJ: "Ochiul {m} conține pe contur {j}: curentul lui este impus de sursă",
    meshSuper: "Sursele de curent {j} închid o buclă de ochiuri, deci ecuațiile de ochi nu sunt independente. Folosește potențialele la noduri pentru acest circuit.",
    meshCon: "{j} se află între ochiurile {m} și {n}: fixează diferența curenților lor (constrângerea superochiului)",
    meshSuperEq: "A doua teoremă a lui Kirchhoff pe superochiul {m}, ocolind sursa de curent",
    meshSuperNote: "Tensiunea pe o sursă de curent nu se cunoaște, deci cele două ecuații de ochi se adună: în ele apare cu semne opuse și se anulează. Împreună cu constrângerea, rezultă tot atâtea ecuații câte necunoscute.",
    meshMatrix: "Aceleași ecuații sub formă matriceală: R · I = E",
    meshSolved: "Rezolvă sistemul: curenții de ochi",
    meshBranch: "Curenții din laturi: suma curenților de ochi care trec prin fiecare latură",
    noMesh: "Circuitul nu are nicio buclă închisă care să conțină o componentă.",
    thRemove: "Scoate {p} și privește circuitul de la bornele lui",
    thRemoveNote: "A este borna din {a}, B borna din {b}. Restul circuitului se înlocuiește cu o sursă și un rezistor.",
    thVoc: "Tensiunea de mers în gol între A și B (potențialele nodurilor fără {p})",
    thOff: "Pasivizează sursele și află rezistența văzută între A și B",
    thOffNote: "O baterie se înlocuiește cu rezistența ei internă r (una ideală cu un fir); o sursă de curent cu o întrerupere.",
    thOffNone: "Nu există surse de pasivizat.",
    thEq: "Generatorul echivalent de tensiune (Thévenin): o sursă V_th în serie cu R_th",
    thLoad: "Pune {p} la loc: curentul prin el și tensiunea lui",
    thLoadNote: "Simularea arată {sim} prin {p}.",
    thMax: "Transferul maxim de putere: o sarcină egală cu R_th primește cea mai mare putere",
    nrEq: "Generatorul echivalent de curent (Norton): o sursă de curent I_N în paralel cu R_N = R_th",
    nrEqNote: "I_N este curentul care ar trece printr-un fir pus între A și B (curentul de scurtcircuit).",
    nrLoad: "Pune {p} la loc: divizorul de curent dă curentul lui",
    shorted: "A și B sunt legate prin fire: componenta este scurtcircuitată, deci V_th = 0 și R_th = 0.",
    infinite: "Cu sursele pasivizate nu există niciun drum între A și B: R_th este infinită, iar generatorul Norton nu există.",
    notConnected: "O bornă a lui {p} nu este legată la restul circuitului.",
    spSources: "Ia sursele pe rând",
    spSourcesNote: "Surse: {list}. Pentru fiecare, celelalte se pasivizează (bateria → r, sursa de curent → întrerupere). Contribuțiile se adună pentru că circuitul este liniar.",
    spOne: "Doar {s} activă",
    spSum: "Adună contribuțiile",
    spSumNote: "Metoda potențialelor la noduri dă aceeași valoare, {v}.",
    spNeed: "Superpoziția are nevoie de cel puțin două surse: adaugă încă o baterie sau o sursă de curent.",
    spTargetV: "tensiunea pe {p}",
    singular: "Ecuațiile nu au soluție unică: o parte a circuitului este izolată sau doar fire formează o buclă cu o sursă.",
    kclF: "Latura de colector este o sursă comandată: β ori curentul de bază {ib} = (V_B − V_E − {c}) / {r}.",
    kclD: "O latură cu diodă sau joncțiune bază–emitor are curentul (V_anod − V_catod − E) / r: căderea E apare cu − la anod și cu + la catod.",
    opNeed: "Pornește simularea: starea lui {list} (conduce, blocat, activ, saturat) se ia din punctul de funcționare de pe placă.",
    devices: "Diode și tranzistoare: regimul lor în punctul static de funcționare și modelul de curent continuu",
    devicesNote:
      "Regimul vine din punctul de funcționare de pe placă. Fiecare componentă se înlocuiește cu dreapta tangentă la caracteristica ei în acel punct (modelul liniarizat), așa că restul este un circuit liniar, iar rezultatul este exact valoarea de pe placă. În manuale se rotunjește adesea V_BE ≈ 0,7 V și V_D ≈ 0,7 V (1,8–3 V la un LED).",
    st: { on: "conduce", off: "blocată: întrerupere", zener: "în străpungere inversă (Zener)", active: "regim activ normal (RAN)", sat: "saturat", ohmic: "complet deschis (regiunea liniară)", offQ: "blocat: B, C și E izolate", offM: "blocat: întrerupere", satM: "saturație: sursă de curent" },
    check: "Verifică fiecare tranzistor: curentul de bază, curentul de colector și regimul de funcționare",
    checkNote: "Regim activ normal: V_CE peste circa 0,2 V și I_C = β·I_B. Saturație: V_CE ≈ 0,05–0,2 V și I_C sub β·I_B, curentul e limitat de circuitul de colector.",
    spDevices: "Superpoziția este valabilă doar în circuite liniare. {list} nu este liniar: folosește potențialele la noduri sau curenții de ochi, care îl înlocuiesc cu modelul lui în punctul static.",
    linearNote: "Diodele și tranzistoarele sunt înlocuite cu modelul lor în punctul static (vezi primul pas), deci echivalentul e valabil în jurul acestui punct.",
    qOpen: "Scoate {p} și privește circuitul din bază, emitor și colector",
    qOpenNote: "Fiecare bornă vede un generator Thévenin al restului circuitului: o tensiune și o rezistență față de N0. B = {b}, C = {c}, E = {e}.",
    mOpen: "Scoate {p} și privește circuitul din grilă, sursă și drenă",
    mOpenNote: "Fiecare bornă vede un generator Thévenin al restului circuitului: o tensiune și o rezistență față de N0. G = {b}, D = {c}, S = {e}.",
    qDiode: "Colectorul lui {p} este legat la bază sau la emitor (conectat ca diodă, ca într-o oglindă de curent), deci nu poate fi scos singur: folosește potențialele la noduri, care includ modelul tranzistorului.",
    qMirror: "Oglindă de curent: {q} este conectat ca diodă și îi dă lui {p} aceeași V_BE",
    qMirrorNote: "Două tranzistoare identice cu aceeași V_BE au același curent de colector. Curentul de referință trece prin {q}; {p} îl copiază în circuitul lui de colector.",
    qRef: "Curentul de referință: restul circuitului văzut din nodul comun al bazelor (fără cele două tranzistoare)",
    qMirrorIc: "În nodul comun, curentul de referință se împarte în I_C și cei doi curenți de bază",
    qStiff: "Baza lui {p} este ținută de o joncțiune: pe R_B rămân doar câțiva milivolți, deci formula din bază este prea sensibilă aici. Folosește potențialele la noduri, care includ modelul tranzistorului.",
    qBase: "Thévenin în bază: circuitul de polarizare văzut din bază",
    qEmitter: "Thévenin în emitor",
    qCollector: "Thévenin în colector",
    qLoop: "A doua teoremă a lui Kirchhoff pe ochiul bază–emitor dă curentul de bază",
    qLoopNote: "Prin R_E trece curentul de emitor (β + 1)·I_B, deci văzută din bază R_E pare de β + 1 ori mai mare. În acest punct V_BE = {vbe} (în manuale 0,7 V).",
    qIc: "Curenții de colector și de emitor (în RAN: I_C = β·I_B)",
    qVce: "Tensiunea colector–emitor și regimul de funcționare",
    qActive: "V_CE > 0,2 V: regim activ normal, cum am presupus. Simularea arată I_B = {ib}, I_C = {ic}.",
    qSat: "V_CE ar coborî sub 0,2 V: tranzistorul este saturat, deci I_C < β·I_B. Simularea arată I_C = {ic}, V_CE = {vce}.",
    qCut: "V_BB − V_EE este sub pragul joncțiunii bază–emitor: nu există curent de bază, tranzistorul este blocat.",
    qCoupled: "{p} are un rezistor între colector și bază sau emitor (reacție), deci baza nu se poate trata separat: folosește potențialele la noduri, care includ modelul tranzistorului.",
    mGate: "Thévenin în grilă: în grilă nu intră curent, deci V_G = V_GG",
    mSource: "Thévenin în sursă",
    mDrain: "Thévenin în drenă",
    mLaw: "Saturație: I_D = k/2 · (V_GS − V_th)², cu V_GS = V_G − V_S",
    mLawNote: "Cu rezistor în sursă V_S = V_SS + R_S·I_D, deci ecuația este de gradul doi în I_D; rădăcina mai mică păstrează V_GS peste V_th. k = {k}, V_th = {vth}.",
    mVds: "Tensiunea drenă–sursă și regimul de funcționare",
    mSatOk: "V_DS ≥ V_GS − V_th: saturație, cum am presupus. Simularea arată I_D = {id}.",
    mOhmic: "V_DS < V_GS − V_th: MOSFET-ul este complet deschis (regiunea liniară) și curentul e limitat de circuitul de drenă. Simularea arată I_D = {id}.",
    mOff: "V_GS ≤ V_th: MOSFET-ul este blocat, I_D = 0.",
    dLoad: "Pune {p} la loc: dreapta de sarcină intersectează caracteristica diodei",
    dLoadNote: "Cu modelul diodei V_D = E_D + r_D·I_D. Simularea arată {sim}.",
  },
};

const fill = (s: string, vars: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? `{${k}}`));
const BR = "\\\\";
const aligned = (rows: string[]) => (rows.length === 1 ? rows[0].replace(/&/g, "") : `\\begin{aligned}${rows.join(BR)}\\end{aligned}`);
const digits = (name: string) => name.replace(/^[A-Z]+/, "");

/**
 * Builds the linear DC network of the board. `open` takes one part out (the load, for Thévenin and Norton).
 * `op` is the operating point the simulation found; diodes and transistors are modelled from it.
 */
function build(parts: readonly BoardPart[], broken: ReadonlySet<string>, names: Record<string, string>, nets: Map<string, string>, open?: string | string[], op?: SimResult | null): Net {
  const out = new Set(Array.isArray(open) ? open : open ? [open] : []);
  const root = new Map<string, string>();
  const find = (k: string): string => {
    const r = root.get(k);
    if (r === undefined || r === k) return k;
    const top = find(r);
    root.set(k, top);
    return top;
  };
  const union = (a: GridPt, b: GridPt) => {
    const ra = find(keyOf(a));
    const rb = find(keyOf(b));
    if (ra !== rb) root.set(ra, rb);
  };
  const raw: Omit<Elem, "a" | "b">[] = [];
  const edges: Net["edges"] = [];
  const opened: string[] = [];
  const shorted: string[] = [];
  const blocked: string[] = [];
  const ac: string[] = [];
  const devices: Device[] = [];
  const needOp: string[] = [];
  const zero = (p: BoardPart, note = true) => {
    union(p.a, p.b);
    edges.push({ a: p.a, b: p.b, e: -1 });
    if (note) shorted.push(names[p.id]);
  };
  /** Joins two grid points inside a transistor (its centre and its emitter or source). */
  const inner = (a: GridPt, b: GridPt) => {
    union(a, b);
    edges.push({ a, b, e: -1 });
  };
  const volt = (g: GridPt) => op?.v.get(keyOf(g)) ?? 0;
  for (const p of parts) {
    if (out.has(p.id)) continue;
    const name = names[p.id] ?? "";
    switch (p.kind) {
      case "wire":
        zero(p, false);
        break;
      case "switch":
      case "button":
        if (p.closed) zero(p);
        else opened.push(name);
        break;
      case "fuse":
        if (broken.has(p.id)) opened.push(name);
        else zero(p);
        break;
      case "ammeter":
      case "inductor":
        zero(p);
        break;
      case "voltmeter":
      case "capacitor":
        opened.push(name);
        break;
      case "resistor":
      case "lamp":
        if (broken.has(p.id)) opened.push(name);
        else raw.push({ id: p.id, name, type: "R", R: p.kind === "lamp" ? LAMP_R : Math.max(p.value, 1e-3), E: 0, J: 0, pa: p.a, pb: p.b });
        break;
      case "battery":
        raw.push({ id: p.id, name, type: "E", R: sourceR(p), E: p.value, J: 0, pa: p.a, pb: p.b });
        break;
      case "isrc":
        raw.push({ id: p.id, name, type: "J", R: Infinity, E: 0, J: p.value, pa: p.a, pb: p.b });
        break;
      case "ac":
        ac.push(name);
        break;
      case "diode":
      case "led": {
        if (broken.has(p.id)) {
          opened.push(name);
          break;
        }
        const r = op?.parts.get(p.id);
        if (!r) {
          needOp.push(name);
          break;
        }
        const on = Math.abs(r.i) > 1e-6;
        devices.push({ id: p.id, name, kind: p.kind, state: !on ? "off" : r.i > 0 ? "on" : "zener", v: r.v, i: r.i, pins: [p.a, p.b] });
        if (on) {
          // The tangent to the characteristic: r_D = n·V_T / I_D, and E_D where it meets the voltage axis.
          const rd = ((p.kind === "led" ? 2 : 1) * VT) / Math.abs(r.i);
          raw.push({ id: p.id, name, type: "D", dev: "diode", R: rd, E: r.v - rd * r.i, J: 0, pa: p.a, pb: p.b });
        }
        break;
      }
      case "npn": {
        const [tb, tc, te] = terminals(p);
        const r = op?.parts.get(p.id);
        if (broken.has(p.id)) {
          opened.push(name);
          break;
        }
        if (!r?.terms) {
          needOp.push(name);
          break;
        }
        const [ib, ic] = r.terms;
        const beta = Math.max(p.value, 1);
        const vbe = volt(tb) - volt(te);
        const off = Math.abs(ib) < 1e-8 && Math.abs(ic) < 1e-7;
        const active = !off && r.v > 0 && ic >= 0.98 * beta * ib;
        devices.push({ id: p.id, name, kind: p.kind, state: off ? "off" : active ? "active" : "sat", v: r.v, i: ic, vbe, ib, beta, pins: [tb, tc, te] });
        if (off) break;
        // Base and collector meet the emitter at the centre of the symbol.
        inner(p.a, te);
        const rbe = VT / Math.max(Math.abs(ib), 1e-9);
        raw.push({ id: p.id, name, type: "D", dev: "be", R: rbe, E: vbe - rbe * ib, J: 0, pa: tb, pb: p.a });
        const ctrl = raw.length - 1;
        if (active) raw.push({ id: p.id, name, type: "F", dev: "ce", R: Infinity, E: 0, J: 0, gain: beta, ctrl, pa: tc, pb: p.a });
        else {
          const rce = Math.max(0.01, VT / Math.max(Math.abs(ic), 1e-9));
          raw.push({ id: p.id, name, type: "D", dev: "ce", R: rce, E: r.v - rce * ic, J: 0, pa: tc, pb: p.a });
        }
        break;
      }
      case "nmos": {
        const [tg, td, ts] = terminals(p);
        const r = op?.parts.get(p.id);
        if (broken.has(p.id)) {
          opened.push(name);
          break;
        }
        if (!r?.terms) {
          needOp.push(name);
          break;
        }
        const id = r.terms[1];
        const vth = p.vth ?? NMOS_VTH;
        const vgs = volt(tg) - volt(ts);
        const off = Math.abs(id) < 1e-6;
        const sat = !off && r.v >= vgs - vth - 1e-3;
        devices.push({ id: p.id, name, kind: p.kind, state: off ? "off" : sat ? "active" : "ohmic", v: r.v, i: id, vgs, vth, k: p.k ?? NMOS_K, pins: [tg, td, ts] });
        if (off) break;
        inner(p.a, ts);
        if (sat || Math.abs(r.v) < 1e-9) raw.push({ id: p.id, name, type: "J", dev: "ds", R: Infinity, E: 0, J: id, pa: td, pb: p.a });
        else raw.push({ id: p.id, name, type: "R", dev: "on", R: r.v / id, E: 0, J: 0, pa: td, pb: p.a });
        break;
      }
      default:
        if (broken.has(p.id)) opened.push(name);
        else blocked.push(name);
    }
  }
  // One analysis node per group of joined points that touches a resistor or a source.
  const roots: string[] = [];
  for (const e of raw) for (const g of [e.pa, e.pb]) if (!roots.includes(find(keyOf(g)))) roots.push(find(keyOf(g)));
  const members = new Map<string, Set<string>>();
  for (const [k, n] of nets) {
    const r = find(k);
    if (!members.has(r)) members.set(r, new Set());
    members.get(r)!.add(n);
  }
  const numOf = (n: string) => Number(n.slice(1));
  const nameOf = (r: string) => [...(members.get(r) ?? [])].sort((x, y) => numOf(x) - numOf(y))[0] ?? "N?";
  roots.sort((x, y) => numOf(nameOf(x)) - numOf(nameOf(y)));
  const nodes = roots.map(nameOf);
  const merges = roots.map((r) => [...(members.get(r) ?? [])].sort((x, y) => numOf(x) - numOf(y))).filter((s) => s.length > 1).map((s) => s.join(" = "));
  const index = new Map(roots.map((r, k) => [r, k]));
  const elems: Elem[] = raw.map((e) => ({ ...e, a: index.get(find(keyOf(e.pa)))!, b: index.get(find(keyOf(e.pb)))! }));
  elems.forEach((e, k) => edges.push({ a: e.pa, b: e.pb, e: k }));
  let ground = nodes.indexOf("N0");
  if (ground < 0) {
    const s = elems.find((e) => e.type !== "R");
    ground = s ? s.a : 0;
  }
  return { nodes, ground, elems, nodeOf: (g) => index.get(find(keyOf(g))) ?? -1, merges, opened, shorted, blocked, ac, edges, devices, needOp };
}

type Solution = { V: number[]; G: number[][]; I: number[]; unknowns: number[] };

/** Nodal analysis. `active` says which sources are on; `inject` pushes a test current into node a and out of node b. */
function solve(net: Net, active: (e: Elem) => boolean, inject?: { a: number; b: number; I: number }): Solution | null {
  const g = net.ground;
  const unknowns = net.nodes.map((_, k) => k).filter((k) => k !== g);
  const M = unknowns.length;
  if (M === 0) return { V: net.nodes.map(() => 0), G: [], I: [], unknowns };
  const idx = (k: number) => unknowns.indexOf(k);
  const A = new Float64Array(M * M);
  const b = new Float64Array(M);
  const stamp = (x: number, y: number, G: number) => {
    if (x !== g) A[idx(x) * M + idx(x)] += G;
    if (y !== g) A[idx(y) * M + idx(y)] += G;
    if (x !== g && y !== g) {
      A[idx(x) * M + idx(y)] -= G;
      A[idx(y) * M + idx(x)] -= G;
    }
  };
  const inj = (x: number, I: number) => {
    if (x !== g) b[idx(x)] += I;
  };
  const put = (row: number, col: number, v: number) => {
    if (row !== g && col !== g) A[idx(row) * M + idx(col)] += v;
  };
  for (const e of net.elems) {
    if (e.a === e.b) continue;
    if (e.type === "R") stamp(e.a, e.b, 1 / e.R);
    else if (e.type === "E") {
      stamp(e.a, e.b, 1 / e.R);
      const v = active(e) ? e.E : 0;
      inj(e.b, v / e.R);
      inj(e.a, -v / e.R);
    } else if (e.type === "D") {
      // (V_a − V_b − E) / R leaves a: the conductance, and E / R moved to the right-hand side.
      stamp(e.a, e.b, 1 / e.R);
      const v = active(e) ? e.E : 0;
      inj(e.a, v / e.R);
      inj(e.b, -v / e.R);
    } else if (e.type === "F") {
      // gain · (V_ca − V_cb − E_c) / R_c leaves a and enters b: a transconductance in the matrix.
      const c = net.elems[e.ctrl!];
      const gm = e.gain! / c.R;
      put(e.a, c.a, gm);
      put(e.a, c.b, -gm);
      put(e.b, c.a, -gm);
      put(e.b, c.b, gm);
      const v = active(c) ? c.E : 0;
      inj(e.a, gm * v);
      inj(e.b, -gm * v);
    } else {
      const j = active(e) ? e.J : 0;
      inj(e.b, j);
      inj(e.a, -j);
    }
  }
  if (inject) {
    inj(inject.a, inject.I);
    inj(inject.b, -inject.I);
  }
  const G = Array.from({ length: M }, (_, r) => Array.from({ length: M }, (_, c) => A[r * M + c]));
  const I = Array.from(b);
  for (let i = 0; i < M; i++) A[i * M + i] += 1e-12;
  const x = solveLinear(A, b, M);
  if (!x || x.some((v) => !Number.isFinite(v))) return null;
  return { V: net.nodes.map((_, k) => (k === g ? 0 : x[idx(k)])), G, I, unknowns };
}

/** Current through an element from terminal a to terminal b (inside a source: from − to +). `all` resolves a controlled source. */
const elemCurrent = (e: Elem, V: number[], on = true, all: Elem[] = []): number =>
  e.type === "R"
    ? (V[e.a] - V[e.b]) / e.R
    : e.type === "E"
      ? ((on ? e.E : 0) - (V[e.b] - V[e.a])) / e.R
      : e.type === "D"
        ? (V[e.a] - V[e.b] - (on ? e.E : 0)) / e.R
        : e.type === "F"
          ? all[e.ctrl!]
            ? e.gain! * elemCurrent(all[e.ctrl!], V, on, all)
            : 0
          : on
            ? e.J
            : 0;

type Ctx = {
  locale: Locale;
  parts: readonly BoardPart[];
  broken: ReadonlySet<string>;
  names: Record<string, string>;
  nets: Map<string, string>;
  /** The operating point of the simulation: the state of every diode and transistor comes from it. */
  op?: SimResult | null;
};
type Board = { parts: readonly BoardPart[]; nets: Map<string, string> };

export type MeshMark = { x: number; y: number; label: string; /** The loop around the window, in grid points, clockwise. */ path?: GridPt[]; current?: number };

/**
 * What the method puts on the board, so the reader sees on the circuit what the steps write:
 * the current of every branch with its direction, the nodes where KCL is written (the reference
 * node marked), the meshes with their direction, and the A–B terminals of a theorem.
 */
export type Overlay = {
  /** One arrow per branch, from `from` to `to` (the way the current really flows), with its value. */
  currents: { id: string; name: string; from: GridPt; to: GridPt; i: number; color: string }[];
  /** The nodes the equations are written for; `ground` is the reference (0 V). */
  nodes: { name: string; at: GridPt; v: number; ground: boolean; kcl: boolean }[];
  meshes: MeshMark[];
  /** Thévenin, Norton: the two terminals the circuit is seen from. */
  terminals?: { a: GridPt; b: GridPt };
};

export type Analysis = { steps: Step[]; problem?: string; meshes?: MeshMark[]; overlay?: Overlay };

/** Which kinds of marks to draw on the circuit when no step is picked. */
export type OverlayLayers = { nodes: boolean; currents: boolean; meshes: boolean };
export const DEFAULT_LAYERS: OverlayLayers = { nodes: true, currents: false, meshes: true };

/**
 * The part of the drawing to show. With a step picked, only what that step uses (its nodes, the currents of its
 * parts, its meshes); otherwise the layers the reader switched on. A and B of a theorem always stay.
 */
export function viewOverlay(o: Overlay, layers: OverlayLayers, focus?: Focus | null): Overlay {
  if (focus)
    return {
      currents: o.currents.filter((c) => focus.parts?.includes(c.id)),
      nodes: o.nodes.filter((n) => focus.nodes?.includes(n.name)),
      meshes: o.meshes.filter((m) => focus.meshes?.includes(m.label)),
      terminals: o.terminals,
    };
  return { currents: layers.currents ? o.currents : [], nodes: layers.nodes ? o.nodes : [], meshes: layers.meshes ? o.meshes : [], terminals: o.terminals };
}

const BRANCH_COLORS = ["#fbbf24", "#34d399", "#f472b6", "#60a5fa", "#fb923c", "#a78bfa", "#22d3ee", "#f87171"];

/** The arrows of every branch current and the nodes of the circuit, from a solved set of node potentials. */
function overlayOf(net: Net, V: number[], kclNodes: number[], parts: readonly BoardPart[], nets: Map<string, string>): Overlay {
  const currents = net.elems
    .filter((e) => e.a !== e.b)
    .map((e, k) => {
      const i = elemCurrent(e, V, true, net.elems);
      // Through a resistor the current goes a → b when positive; through a source, from − (a) to + (b).
      const fwd = i >= 0;
      // A transistor has two branches: name them by their current, I_B,Q1 and I_C,Q1 (I_D,Q1 for a MOSFET).
      const name = e.dev && e.dev !== "diode" ? `${e.dev === "be" ? "B" : e.dev === "ce" ? "C" : "D"},${e.name}` : e.name;
      return { id: e.id, name, from: fwd ? e.pa : e.pb, to: fwd ? e.pb : e.pa, i: Math.abs(i), color: BRANCH_COLORS[k % BRANCH_COLORS.length] };
    });
  // One label per node, at its top-left grid point (as the node badges on the board).
  const first = new Map<string, GridPt>();
  for (const p of parts)
    for (const t of [p.a, p.b]) {
      const n = nets.get(keyOf(t));
      if (!n) continue;
      const f = first.get(n);
      if (!f || t[1] < f[1] || (t[1] === f[1] && t[0] < f[0])) first.set(n, t);
    }
  const nodes = net.nodes
    .map((name, k) => ({ name, at: first.get(name), v: V[k], ground: k === net.ground, kcl: kclNodes.includes(k) }))
    .filter((n): n is Overlay["nodes"][number] => !!n.at);
  return { currents, nodes, meshes: [] };
}

/** Formatting helpers shared by the methods. */
function fmt(net: Net, locale: Locale) {
  const Q = (v: number, u: string) => q(v, u, locale);
  const VN = (k: number) => `\\textcolor{${nodeColor(net.nodes[k])}}{V_{${net.nodes[k]}}}`;
  // A diode is D1; the branches of a transistor carry its name: r_BE,Q1, I_C,Q1, β_Q1.
  const tag = (pre: string, e: Elem) => `${pre}_{\\text{${e.dev === "diode" ? e.name : `${{ be: "BE", ce: "CE", ds: "DS", on: "DS" }[e.dev!]},${e.name}`}}}`;
  const sym = (e: Elem) =>
    e.dev
      ? e.dev === "on"
        ? tag("R", e)
        : tag("r", e)
      : e.type === "R"
        ? e.name.startsWith("R")
          ? `R_{${digits(e.name)}}`
          : `R_{\\text{${e.name}}}`
        : e.type === "E"
          ? `r_{${digits(e.name)}}`
          : "";
  const emf = (e: Elem) =>
    e.dev === "ce" && e.type === "F"
      ? `\\beta_{\\text{${e.name}}}`
      : e.dev === "ds"
        ? `I_{\\text{D,${e.name}}}`
        : e.dev
          ? tag("E", e)
          : e.type === "E"
            ? `E_{${digits(e.name)}}`
            : `J_{${digits(e.name)}}`;
  const cur = (e: Elem) =>
    e.dev === "be" ? `I_{\\text{B,${e.name}}}` : e.dev === "ce" ? `I_{\\text{C,${e.name}}}` : e.dev === "ds" || e.dev === "on" ? `I_{\\text{D,${e.name}}}` : `I_{\\text{${e.name}}}`;
  return { Q, VN, sym, emf, cur };
}

/** An independent source: a battery or a current source on the board, not part of a device model. */
const isSource = (e: Elem) => (e.type === "E" || e.type === "J") && !e.dev;

/** The first step when the circuit has diodes or transistors: the state of each and the model that replaces it. */
function devicesStep(net: Net, x: (typeof TXT)["en"], locale: Locale): Step | null {
  if (!net.devices.length) return null;
  const { Q, sym, emf } = fmt(net, locale);
  const st = (s: string) => `\\text{${s}}`;
  const rows = net.devices.map((d) => {
    const own = net.elems.filter((e) => e.id === d.id);
    const be = own.find((e) => e.dev === "be");
    const ce = own.find((e) => e.dev === "ce");
    const head = `\\text{${d.name}} &: `;
    if (d.kind === "diode" || d.kind === "led") {
      const e = own[0];
      if (!e) return `${head}${st(x.st.off)}`;
      return `${head}${st(d.state === "zener" ? x.st.zener : x.st.on)},\\ V_D = ${Q(d.v, "V")},\\ I_D = ${Q(d.i, "A")}${BR}&\\Rightarrow\\; V_D = ${emf(e)} + ${sym(e)}\\,I_D,\\ ${emf(e)} = ${Q(e.E, "V")},\\ ${sym(e)} = ${Q(e.R, "Ω")}`;
    }
    if (d.kind === "npn") {
      if (d.state === "off" || !be) return `${head}${st(x.st.offQ)},\\ V_{BE} = ${Q(d.vbe ?? 0, "V")}`;
      const base = `V_{BE} = ${Q(d.vbe ?? 0, "V")},\\ V_{CE} = ${Q(d.v, "V")}${BR}&\\Rightarrow\\; V_{BE} = ${emf(be)} + ${sym(be)}\\,I_B,\\ ${emf(be)} = ${Q(be.E, "V")},\\ ${sym(be)} = ${Q(be.R, "Ω")}`;
      if (d.state === "active") return `${head}${st(x.st.active)},\\ ${base},\\ I_C = \\beta\\,I_B,\\ \\beta = ${num(d.beta ?? 100, locale)}`;
      return `${head}${st(x.st.sat)},\\ ${base},\\ V_{CE} = ${ce ? `${emf(ce)} + ${sym(ce)}\\,I_C` : "0"}`;
    }
    if (d.state === "off") return `${head}${st(x.st.offM)},\\ V_{GS} = ${Q(d.vgs ?? 0, "V")} < V_{th} = ${Q(d.vth ?? 2, "V")}`;
    const vov = (d.vgs ?? 0) - (d.vth ?? 2);
    const head2 = `${head}V_{GS} = ${Q(d.vgs ?? 0, "V")},\\ V_{DS} = ${Q(d.v, "V")},\\ V_{GS} - V_{th} = ${Q(vov, "V")}${BR}&\\Rightarrow\\; `;
    if (d.state === "active") return `${head2}${st(x.st.satM)}\\ I_D = \\tfrac{k}{2}(V_{GS} - V_{th})^2 = ${Q(d.i, "A")}`;
    return `${head2}${st(x.st.ohmic)},\\ R_{DS} = \\tfrac{V_{DS}}{I_D} = ${Q(own[0]?.R ?? 0, "Ω")}`;
  });
  const pinNodes = net.devices.flatMap((d) => d.pins.map((p) => net.nodeOf(p)).filter((k) => k >= 0).map((k) => net.nodes[k]));
  return { title: x.devices, tex: aligned(rows.flatMap((r) => r.split(BR))), note: x.devicesNote, focus: { parts: net.devices.map((d) => d.id), nodes: pinNodes } };
}

/** The last step when the circuit has transistors: I_B, I_C = β·I_B and V_CE from the solved potentials. */
function checkStep(net: Net, V: number[], x: (typeof TXT)["en"], locale: Locale): Step | null {
  const qs = net.devices.filter((d) => d.kind === "npn" || d.kind === "nmos");
  if (!qs.length) return null;
  const { Q } = fmt(net, locale);
  const rows = qs.map((d) => {
    const own = net.elems.filter((e) => e.id === d.id);
    const pot = (k: number) => (V[net.nodeOf(d.pins[k])] ?? 0);
    const head = `\\text{${d.name}} &: `;
    if (d.kind === "npn") {
      const be = own.find((e) => e.dev === "be");
      const ce = own.find((e) => e.dev === "ce");
      if (!be || !ce) return `${head}I_B = 0,\\ I_C = 0 \\;\\Rightarrow\\; \\text{${x.st.offQ}}`;
      const ib = elemCurrent(be, V, true, net.elems);
      const ic = elemCurrent(ce, V, true, net.elems);
      const vce = pot(1) - pot(2);
      const beta = d.beta ?? 100;
      if (ce.type === "F") return `${head}I_B = ${Q(ib, "A")},\\ I_C = \\beta I_B = ${num(beta, locale)} \\cdot ${Q(ib, "A")} = ${Q(ic, "A")},\\ V_{CE} = ${Q(vce, "V")} > ${locale === "ro" ? "0{,}2" : "0.2"}\\,\\text{V} \\;\\Rightarrow\\; \\text{${x.st.active}}`;
      return `${head}I_B = ${Q(ib, "A")},\\ I_C = ${Q(ic, "A")} < \\beta I_B = ${Q(beta * ib, "A")},\\ V_{CE} = ${Q(vce, "V")} \\;\\Rightarrow\\; \\text{${x.st.sat}}`;
    }
    const e = own[0];
    const id = e ? elemCurrent(e, V, true, net.elems) : 0;
    const vgs = pot(0) - pot(2);
    const vds = pot(1) - pot(2);
    return `${head}V_{GS} = ${Q(vgs, "V")},\\ V_{DS} = ${Q(vds, "V")},\\ I_D = ${Q(id, "A")} \\;\\Rightarrow\\; \\text{${d.state === "off" ? x.st.offM : d.state === "active" ? x.st.satM : x.st.ohmic}}`;
  });
  const pinNodes = qs.flatMap((d) => d.pins.map((p) => net.nodeOf(p)).filter((k) => k >= 0).map((k) => net.nodes[k]));
  return { title: x.check, tex: aligned(rows.map((r) => (qs.length === 1 ? r.replace("&", "") : r))), note: x.checkNote, focus: { parts: qs.map((d) => d.id), nodes: pinNodes } };
}

function preamble(net: Net, x: (typeof TXT)["en"]): Step | null {
  const bits: string[] = [];
  if (net.shorted.length) bits.push(fill(x.wires, { list: net.shorted.join(", ") }));
  if (net.opened.length) bits.push(fill(x.gaps, { list: net.opened.join(", ") }));
  if (net.merges.length) bits.push(fill(x.same, { list: net.merges.join("; ") }));
  if (!bits.length) return null;
  return { title: x.simplify, tex: `\\text{${bits.join(" \\quad ").replace(/_/g, "\\_")}}`, note: x.simplifyNote };
}

function problemOf(net: Net, x: (typeof TXT)["en"]) {
  if (net.needOp.length) return fill(x.opNeed, { list: net.needOp.join(", ") });
  if (net.blocked.length) return fill(x.blocked, { list: net.blocked.join(", ") });
  if (net.ac.length) return fill(x.ac, { list: net.ac.join(", ") });
  if (!net.elems.length) return x.noElems;
  if (!net.elems.some(isSource)) return x.noSource;
  return null;
}

function nodal(net: Net, x: (typeof TXT)["en"], locale: Locale, board: Board): Analysis {
  const { Q, VN, sym, emf, cur } = fmt(net, locale);
  const sol = solve(net, () => true);
  if (!sol) return { steps: [], problem: x.singular };
  const steps: Step[] = [];
  const pre = preamble(net, x);
  if (pre) steps.push(pre);
  const dev = devicesStep(net, x, locale);
  if (dev) steps.push(dev);
  const g = net.ground;
  steps.push({
    title: x.reference,
    tex: `${VN(g)} = 0 \\qquad ${sol.unknowns.map(VN).join(",\\ ")} = \\;?`,
    note: fill(x.referenceNote, { n: net.nodes.length, m: sol.unknowns.length }),
    focus: { nodes: [...net.nodes] },
  });
  // Millman: one unknown node, every branch between it and the reference.
  const only = sol.unknowns.length === 1 ? sol.unknowns[0] : -1;
  if (only >= 0 && net.elems.every((e) => e.type !== "F" && ((e.a === only && e.b === g) || (e.b === only && e.a === g) || e.a === e.b))) {
    const upper: string[] = [];
    const upperN: string[] = [];
    const lower: string[] = [];
    const lowerN: string[] = [];
    for (const e of net.elems) {
      if (e.a === e.b) continue;
      const s = e.type === "D" ? (e.a === only ? 1 : -1) : e.b === only ? 1 : -1;
      if (e.type === "J") {
        upper.push(`${s > 0 ? "+" : "-"} ${emf(e)}`);
        upperN.push(`${s > 0 ? "+" : "-"} ${Q(e.J, "A")}`);
        continue;
      }
      lower.push(`\\frac{1}{${sym(e)}}`);
      lowerN.push(`\\frac{1}{${Q(e.R, "Ω")}}`);
      if (e.type === "E" || e.type === "D") {
        upper.push(`${s > 0 ? "+" : "-"} \\frac{${emf(e)}}{${sym(e)}}`);
        upperN.push(`${s > 0 ? "+" : "-"} \\frac{${Q(e.E, "V")}}{${Q(e.R, "Ω")}}`);
      }
    }
    const clean = (l: string[]) => (l.length ? l.join(" ").replace(/^\+ /, "") : "0");
    steps.push({
      title: x.millman,
      tex: aligned([`${VN(only)} &= \\frac{${clean(upper)}}{${lower.join(" + ")}}`, `&= \\frac{${clean(upperN)}}{${lowerN.join(" + ")}} = ${Q(sol.V[only], "V")}`]),
      focus: { nodes: [...net.nodes], parts: net.elems.map((e) => e.id) },
    });
  }
  for (const n of sol.unknowns) {
    const terms: string[] = [];
    const termsN: string[] = [];
    const rhs: string[] = [];
    const rhsN: string[] = [];
    for (const e of net.elems) {
      if (e.a === e.b || (e.a !== n && e.b !== n)) continue;
      const m = e.a === n ? e.b : e.a;
      const base = m === g ? VN(n) : `${VN(n)} - ${VN(m)}`;
      if (e.type === "R") {
        terms.push(`\\frac{${base}}{${sym(e)}}`);
        termsN.push(`\\frac{${base}}{${Q(e.R, "Ω")}}`);
      } else if (e.type === "E" || e.type === "D") {
        const sign = (e.type === "E" ? n === e.b : n === e.a) ? "-" : "+";
        terms.push(`\\frac{${base} ${sign} ${emf(e)}}{${sym(e)}}`);
        termsN.push(`\\frac{${base} ${sign} ${Q(e.E, "V")}}{${Q(e.R, "Ω")}}`);
      } else if (e.type === "F") {
        const c = net.elems[e.ctrl!];
        const sign = n === e.a ? "" : "-";
        terms.push(`${sign}${emf(e)}\\,${cur(c)}`);
        termsN.push(`${sign}${num(e.gain!, locale)}\\,${cur(c)}`);
      } else {
        rhs.push(`${n === e.b ? "+" : "-"} ${emf(e)}`);
        rhsN.push(`${n === e.b ? "+" : "-"} ${Q(e.J, "A")}`);
      }
    }
    const side = (l: string[]) => (l.length ? l.join(" ").replace(/^\+ /, "") : "0");
    const lhs = (l: string[]) => (l.join(" + ") || "0").replace(/\+ -/g, "- ");
    const touches = (t: Elem["type"]) => net.elems.some((e) => e.type === t && (e.a === n || e.b === n));
    const f = net.elems.find((e) => e.type === "F" && (e.a === n || e.b === n));
    const fc = f ? net.elems[f.ctrl!] : undefined;
    steps.push({
      title: fill(x.kclNode, { n: net.nodes[n] }),
      tex: aligned([`${lhs(terms)} &= ${side(rhs)}`, `${lhs(termsN)} &= ${side(rhsN)}`]),
      // The node, its neighbours and the branches that meet in it.
      focus: {
        nodes: [net.nodes[n], ...net.elems.filter((e) => e.a !== e.b && (e.a === n || e.b === n)).map((e) => net.nodes[e.a === n ? e.b : e.a])],
        parts: net.elems.filter((e) => e.a !== e.b && (e.a === n || e.b === n)).map((e) => e.id),
      },
      note:
        [touches("E") ? x.kclNote : "", touches("D") ? x.kclD : "", f && fc ? fill(x.kclF, { ib: `I_B,${f.name}`, c: `E_BE,${f.name}`, r: `r_BE,${f.name}` }) : ""].filter(Boolean).join(" ") || undefined,
    });
  }
  const M = sol.unknowns.length;
  if (M >= 2 && M <= 5) {
    const mat = `\\begin{bmatrix}${sol.G.map((r) => r.map((v) => Q(v, "S")).join(" & ")).join(BR)}\\end{bmatrix}`;
    const vec = `\\begin{bmatrix}${sol.unknowns.map(VN).join(BR)}\\end{bmatrix}`;
    const rhs = `\\begin{bmatrix}${sol.I.map((v) => Q(v, "A")).join(BR)}\\end{bmatrix}`;
    steps.push({ title: x.matrix, tex: `${mat}\\,${vec} = ${rhs}`, note: x.matrixNote });
  } else if (M > 5) steps.push({ title: x.matrix, tex: "G \\cdot V = I", note: fill(x.big, { m: M }) });
  steps.push({ title: x.solved, tex: aligned(sol.unknowns.map((k) => `${VN(k)} &= ${Q(sol.V[k], "V")}`)), focus: { nodes: [...net.nodes] } });
  steps.push({ title: x.branch, tex: branchRows(net, sol.V, locale), focus: { parts: net.elems.map((e) => e.id) } });
  const chk = checkStep(net, sol.V, x, locale);
  if (chk) steps.push(chk);
  steps.push(balance(net, sol.V, x, locale));
  return { steps, overlay: overlayOf(net, sol.V, sol.unknowns, board.parts, board.nets) };
}

/** One row per branch: its current from the node potentials, written in the direction it flows. */
function branchRows(net: Net, V: number[], locale: Locale) {
  const { Q, VN, sym, emf, cur } = fmt(net, locale);
  const rows = net.elems.map((e) => {
    const i = elemCurrent(e, V, true, net.elems);
    if (e.type === "J") return e.dev ? `${cur(e)} &= ${Q(e.J, "A")}` : `${cur(e)} &= ${emf(e)} = ${Q(e.J, "A")}`;
    if (e.type === "F") {
      const c = net.elems[e.ctrl!];
      return `${cur(e)} &= ${emf(e)}\\,${cur(c)} = ${num(e.gain!, locale)} \\cdot ${Q(elemCurrent(c, V, true, net.elems), "A")} = ${Q(i, "A")}`;
    }
    const [hi, lo] = e.type === "R" ? (i >= 0 ? [e.a, e.b] : [e.b, e.a]) : e.type === "D" ? [e.a, e.b] : [e.b, e.a];
    const diff = `${VN(hi)} - ${VN(lo)}`;
    const diffN = `${Q(V[hi], "V")} - ${Q(V[lo], "V")}`;
    if (e.type === "R") return `${cur(e)} &= \\frac{${diff}}{${sym(e)}} = \\frac{${diffN}}{${Q(e.R, "Ω")}} = ${Q(Math.abs(i), "A")}`;
    if (e.type === "D") return `${cur(e)} &= \\frac{${diff} - ${emf(e)}}{${sym(e)}} = \\frac{${diffN} - ${Q(e.E, "V")}}{${Q(e.R, "Ω")}} = ${Q(i, "A")}`;
    return `${cur(e)} &= \\frac{${emf(e)} - (${diff})}{${sym(e)}} = \\frac{${Q(e.E, "V")} - (${diffN})}{${Q(e.R, "Ω")}} = ${Q(i, "A")}`;
  });
  return aligned(rows);
}

function balance(net: Net, V: number[], x: (typeof TXT)["en"], locale: Locale): Step {
  const { Q } = fmt(net, locale);
  let given = 0;
  let taken = 0;
  let devices = 0;
  for (const e of net.elems) {
    const i = elemCurrent(e, V, true, net.elems);
    if (e.dev) devices += (V[e.a] - V[e.b]) * i;
    else if (e.type === "R") taken += i * i * e.R;
    else if (e.type === "E") {
      given += e.E * i;
      taken += i * i * e.R;
    } else given += e.J * (V[e.b] - V[e.a]);
  }
  const dev = net.elems.some((e) => e.dev);
  return {
    title: x.balance,
    tex: `\\sum P_{\\text{gen}} = \\sum E\\,I + \\sum J\\,U = ${Q(given, "W")} \\qquad \\sum P_{\\text{cons}} = \\sum R\\,I^2${dev ? " + \\sum U_{\\text{dev}} I_{\\text{dev}}" : ""} = ${dev ? `${Q(taken, "W")} + ${Q(devices, "W")} = ${Q(taken + devices, "W")}` : Q(taken, "W")}`,
  };
}

/** The windows of the circuit as drawn on the grid: each one is a mesh. */
function faces(net: Net) {
  const live = net.edges.map((_, k) => k);
  const keep = new Set(live);
  // Branches that end in the air (a meter lead, a wire stub) carry no mesh current: prune them.
  for (let changed = true; changed; ) {
    changed = false;
    const deg = new Map<string, number>();
    for (const k of keep) for (const g of [net.edges[k].a, net.edges[k].b]) deg.set(keyOf(g), (deg.get(keyOf(g)) ?? 0) + 1);
    for (const k of [...keep]) {
      const e = net.edges[k];
      if (deg.get(keyOf(e.a)) === 1 || deg.get(keyOf(e.b)) === 1) {
        keep.delete(k);
        changed = true;
      }
    }
  }
  const at = new Map<string, number>();
  for (const k of keep) {
    const e = net.edges[k];
    at.set(`${keyOf(e.a)}>${keyOf(e.b)}`, k);
    at.set(`${keyOf(e.b)}>${keyOf(e.a)}`, k);
  }
  const has = (u: GridPt, v: GridPt) => at.has(`${keyOf(u)}>${keyOf(v)}`);
  const seen = new Set<string>();
  const out: { pts: GridPt[]; darts: { u: GridPt; v: GridPt; k: number }[]; area: number; cx: number; cy: number }[] = [];
  for (const k0 of keep) {
    const e0 = net.edges[k0];
    for (const [s, t] of [
      [e0.a, e0.b],
      [e0.b, e0.a],
    ] as [GridPt, GridPt][]) {
      if (seen.has(`${keyOf(s)}>${keyOf(t)}`)) continue;
      const pts: GridPt[] = [];
      const darts: { u: GridPt; v: GridPt; k: number }[] = [];
      let u = s;
      let v = t;
      for (let guard = 0; guard < 4 * net.edges.length + 8; guard++) {
        const key = `${keyOf(u)}>${keyOf(v)}`;
        if (seen.has(key)) break;
        seen.add(key);
        pts.push(u);
        darts.push({ u, v, k: at.get(key)! });
        // Keep the face on the right: the sharpest right turn first (screen coordinates, y down).
        const d = [v[0] - u[0], v[1] - u[1]];
        const turns = [
          [-d[1], d[0]],
          [d[0], d[1]],
          [d[1], -d[0]],
          [-d[0], -d[1]],
        ];
        const next = turns.map((o) => [v[0] + o[0], v[1] + o[1]] as GridPt).find((w) => has(v, w));
        if (!next) break;
        u = v;
        v = next;
      }
      let a2 = 0;
      let cx = 0;
      let cy = 0;
      for (let i = 0; i < pts.length; i++) {
        const [x0, y0] = pts[i];
        const [x1, y1] = pts[(i + 1) % pts.length];
        const c = x0 * y1 - x1 * y0;
        a2 += c;
        cx += (x0 + x1) * c;
        cy += (y0 + y1) * c;
      }
      if (a2 > 0.2) out.push({ pts, darts, area: a2 / 2, cx: cx / (3 * a2), cy: cy / (3 * a2) });
    }
  }
  return out;
}

function mesh(net: Net, x: (typeof TXT)["en"], locale: Locale, board: Board): Analysis {
  const { Q, sym, emf, cur } = fmt(net, locale);
  // c[m][e]: how many times mesh m passes through element e from a to b (minus b to a).
  const all = faces(net)
    .map((f) => {
      const c = new Map<number, number>();
      for (const d of f.darts) {
        const ei = net.edges[d.k].e;
        if (ei < 0) continue;
        const el = net.elems[ei];
        const fwd = keyOf(d.u) === keyOf(el.pa) && keyOf(d.v) === keyOf(el.pb);
        c.set(ei, (c.get(ei) ?? 0) + (fwd ? 1 : -1));
      }
      for (const [k, v] of c) if (v === 0) c.delete(k);
      return { ...f, c };
    })
    .filter((f) => f.c.size > 0)
    .sort((a, b) => a.cy - b.cy || a.cx - b.cx);
  if (!all.length) return { steps: [], problem: x.noMesh };
  const M = all.length;
  const label = (m: number) => `M${m + 1}`;
  const IM = (m: number) => `I_{\\text{${label(m)}}}`;
  const marks: MeshMark[] = all.map((f, m) => ({ x: f.cx, y: f.cy, label: label(m), path: f.pts }));
  // Current sources (and the collector source β·I_B of a transistor) do not give a voltage equation: their voltage
  // is unknown. Each one gives a constraint on the mesh currents instead. One on the outside of a mesh fixes that
  // mesh current; one between two meshes fixes the difference of the two, and the two meshes become a supermesh,
  // whose voltage equation goes around the source (the sum of the two mesh equations, where its voltage cancels).
  type Constraint = { e: Elem; inside: { m: number; c: number }[]; row: number[]; rhs: number };
  const cons: Constraint[] = [];
  const root = all.map((_, m) => m);
  const top = (m: number): number => (root[m] === m ? m : (root[m] = top(root[m])));
  for (const [ei, e] of net.elems.entries()) {
    if (e.type !== "J" && e.type !== "F") continue;
    const inside = all.map((f, m) => ({ m, c: f.c.get(ei) ?? 0 })).filter((z) => z.c !== 0);
    if (!inside.length) continue;
    const row = new Array<number>(M).fill(0);
    for (const z of inside) row[z.m] += z.c;
    if (e.type === "F") all.forEach((f, j) => (row[j] -= e.gain! * (f.c.get(e.ctrl!) ?? 0)));
    cons.push({ e, inside, row, rhs: e.type === "J" ? e.J : 0 });
    if (inside.length === 2) root[top(inside[0].m)] = top(inside[1].m);
  }
  const R = Array.from({ length: M }, () => new Array<number>(M).fill(0));
  const Ev = new Array<number>(M).fill(0);
  for (const [ei, e] of net.elems.entries()) {
    if (e.type === "J" || e.type === "F") continue;
    for (let i = 0; i < M; i++) {
      const ci = all[i].c.get(ei) ?? 0;
      if (!ci) continue;
      // A battery raises the potential from a to b; a diode drops it.
      if (e.type === "E") Ev[i] += ci * e.E;
      if (e.type === "D") Ev[i] -= ci * e.E;
      for (let j = 0; j < M; j++) R[i][j] += ci * (all[j].c.get(ei) ?? 0) * e.R;
    }
  }
  // One voltage equation per group of meshes joined by current sources, unless a source on its outside fixes it.
  const groups = new Map<number, number[]>();
  all.forEach((_, m) => groups.set(top(m), [...(groups.get(top(m)) ?? []), m]));
  const fixedOutside = new Set(cons.filter((c) => c.inside.length === 1).map((c) => top(c.inside[0].m)));
  type Row = { kind: "kvl"; meshes: number[]; row: number[]; rhs: number } | { kind: "con"; con: Constraint; row: number[]; rhs: number };
  const rows: Row[] = [];
  for (const [g, ms] of groups) {
    if (fixedOutside.has(g)) continue;
    rows.push({ kind: "kvl", meshes: ms, row: all.map((_, j) => ms.reduce((s, m) => s + R[m][j], 0)), rhs: ms.reduce((s, m) => s + Ev[m], 0) });
  }
  for (const con of cons) rows.push({ kind: "con", con, row: con.row, rhs: con.rhs });
  const first = (r: Row) => (r.kind === "kvl" ? r.meshes[0] : Math.min(...r.con.inside.map((z) => z.m)));
  rows.sort((p, q) => first(p) - first(q) || (p.kind === "kvl" ? -1 : 1));
  if (rows.length !== M) return { steps: [], problem: fill(x.meshSuper, { j: cons.map((c) => c.e.name).join(", ") }), meshes: marks };
  const A = new Float64Array(M * M);
  const b = new Float64Array(M);
  rows.forEach((r, i) => {
    r.row.forEach((v, j) => (A[i * M + j] = v));
    b[i] = r.rhs;
  });
  const sol = solveLinear(A, b, M);
  if (!sol || sol.some((v) => !Number.isFinite(v))) return { steps: [], problem: x.singular, meshes: marks };
  const steps: Step[] = [];
  const pre = preamble(net, x);
  if (pre) steps.push(pre);
  const dev = devicesStep(net, x, locale);
  if (dev) steps.push(dev);
  const B = net.elems.filter((e) => e.a !== e.b).length;
  const used = new Set(net.elems.flatMap((e) => [e.a, e.b]));
  steps.push({ title: x.meshCount, tex: `${all.map((_, m) => IM(m)).join(",\\ ")} = \\;?`, note: fill(x.meshCountNote, { b: B, n: used.size, m: M }), focus: { meshes: all.map((_, m) => label(m)) } });
  const signed = (terms: { m: number; c: number }[]) => terms.map((z, k) => `${z.c > 0 ? (k ? "+ " : "") : "- "}${Math.abs(z.c) !== 1 ? `${Math.abs(z.c)}\\,` : ""}${IM(z.m)}`).join(" ") || "0";
  const meshSum = (ei: number) => signed(all.map((f, m) => ({ m, c: f.c.get(ei) ?? 0 })).filter((z) => z.c));
  /** A row of the system written out: Σ coefficient · I_M = right-hand side. */
  const numeric = (row: number[], unit: string) =>
    row
      .map((v, j) => ({ v, j }))
      .filter((z) => Math.abs(z.v) > 1e-12)
      .map((z, k) => `${z.v < 0 ? "- " : k ? "+ " : ""}${unit ? `${Q(Math.abs(z.v), unit)} \\cdot ` : Math.abs(z.v) !== 1 ? `${num(Math.abs(z.v), locale)}\\,` : ""}${IM(z.j)}`)
      .join(" ") || "0";
  const kvlStep = (i: number) => {
    const own = net.elems.map((e, ei) => ({ e, ci: all[i].c.get(ei) ?? 0 })).filter((z) => z.ci && z.e.type !== "J" && z.e.type !== "F");
    const lhs = [`(${own.map((z) => sym(z.e)).join(" + ")})\\,${IM(i)}`];
    const lhsN = [`${Q(R[i][i], "Ω")} \\cdot ${IM(i)}`];
    for (let j = 0; j < M; j++) {
      if (j === i || Math.abs(R[i][j]) < 1e-12) continue;
      const shared = net.elems.filter((e, ei) => e.type !== "J" && e.type !== "F" && (all[i].c.get(ei) ?? 0) && (all[j].c.get(ei) ?? 0));
      const sign = R[i][j] < 0 ? "-" : "+";
      lhs.push(`${sign} ${shared.length > 1 ? `(${shared.map(sym).join(" + ")})` : sym(shared[0])}\\,${IM(j)}`);
      lhsN.push(`${sign} ${Q(Math.abs(R[i][j]), "Ω")} \\cdot ${IM(j)}`);
    }
    const srcs = net.elems
      .map((e, ei) => ({ e, ci: (all[i].c.get(ei) ?? 0) * (e.type === "D" ? -1 : 1) }))
      .filter((z) => z.ci && (z.e.type === "E" || z.e.type === "D"));
    const rhs = srcs.length ? srcs.map((z, k) => `${z.ci > 0 ? (k ? "+ " : "") : "- "}${emf(z.e)}`).join(" ") : "0";
    const rhsN = srcs.length ? srcs.map((z, k) => `${z.ci > 0 ? (k ? "+ " : "") : "- "}${Q(z.e.E, "V")}`).join(" ") : "0";
    return [`${lhs.join(" ")} &= ${rhs}`, `${lhsN.join(" ")} &= ${rhsN}`];
  };
  for (const r of rows) {
    if (r.kind === "kvl" && r.meshes.length === 1) {
      const i = r.meshes[0];
      steps.push({ title: fill(x.meshEq, { m: label(i) }), tex: aligned(kvlStep(i)), note: i === 0 ? x.meshEqNote : undefined, focus: { meshes: [label(i)] } });
    } else if (r.kind === "kvl") {
      // The supermesh: the equations of its meshes added, so the voltage of the current source between them cancels.
      const parts = r.meshes.map((m) => `(\\text{${label(m)}})`).join(" + ");
      const across = (m: number) =>
        cons
          .filter((c) => c.inside.length === 2 && c.inside.some((z) => z.m === m))
          .map((c) => {
            const z = c.inside.find((z) => z.m === m)!;
            return ` ${z.c > 0 ? "+" : "-"} U_{\\text{${c.e.type === "F" ? `CE,${c.e.name}` : c.e.name}}}`;
          })
          .join("");
      steps.push({
        title: fill(x.meshSuperEq, { m: r.meshes.map(label).join(" + ") }),
        tex: aligned([
          ...r.meshes.flatMap((m) => kvlStep(m).slice(1).map((l) => `\\text{${label(m)}}:\\ ${l.replace(" &=", `${across(m)} &=`)}`)),
          `${parts}:\\ ${numeric(r.row, "Ω")} &= ${Q(r.rhs, "V")}`,
        ]),
        note: x.meshSuperNote,
        focus: { meshes: r.meshes.map(label) },
      });
    } else {
      const { e, inside } = r.con;
      const one = inside.length === 1;
      const title = e.type === "F" ? fill(one ? x.meshJ : x.meshCon, { m: label(inside[0].m), n: label(inside[1]?.m ?? 0), j: `β·I_B (${e.name})` }) : fill(one ? x.meshJ : x.meshCon, { m: label(inside[0].m), n: label(inside[1]?.m ?? 0), j: e.name });
      const lhs = signed(inside);
      const tex =
        e.type === "J"
          ? `${lhs} = ${emf(e)} = ${Q(e.J, "A")}`
          : aligned([`${lhs} &= ${emf(e)}\\,${cur(net.elems[e.ctrl!])} = ${num(e.gain!, locale)}\\,(${meshSum(e.ctrl!)})`, `${numeric(r.row, "")} &= 0`]);
      steps.push({ title, tex, focus: { meshes: inside.map((z) => label(z.m)), parts: [e.id] } });
    }
  }
  if (M >= 2 && M <= 5) {
    const mat = `\\begin{bmatrix}${rows.map((r) => r.row.map((v) => (r.kind === "kvl" ? Q(v, "Ω") : num(v, locale))).join(" & ")).join(BR)}\\end{bmatrix}`;
    const vec = `\\begin{bmatrix}${all.map((_, m) => IM(m)).join(BR)}\\end{bmatrix}`;
    const rhs = `\\begin{bmatrix}${rows.map((r) => Q(r.rhs, r.kind === "kvl" ? "V" : "A")).join(BR)}\\end{bmatrix}`;
    steps.push({ title: x.meshMatrix, tex: `${mat}\\,${vec} = ${rhs}` });
  }  steps.push({ title: x.meshSolved, tex: aligned(all.map((_, m) => `${IM(m)} &= ${Q(sol[m], "A")}`)), focus: { meshes: all.map((_, m) => label(m)) } });
  const branches = net.elems.map((e, ei) => {
    const parts = all.map((f, m) => ({ m, c: f.c.get(ei) ?? 0 })).filter((z) => z.c);
    const i = parts.reduce((s, z) => s + z.c * sol[z.m], 0);
    const expr = parts.map((z, k) => `${z.c > 0 ? (k ? "+ " : "") : "- "}${IM(z.m)}`).join(" ") || "0";
    return `${cur(e)} &= ${expr} = ${Q(i, "A")}`;
  });
  steps.push({ title: x.meshBranch, tex: aligned(branches), focus: { parts: net.elems.map((e) => e.id) }, note: locale === "ro" ? "Semnul arată sensul: + de la prima bornă a componentei spre a doua (la o baterie de la − la +)." : "The sign gives the direction: + from the part's first terminal to its second (for a battery from − to +)." });
  const V = solve(net, () => true)?.V;
  const chk = V ? checkStep(net, V, x, locale) : null;
  if (chk) steps.push(chk);
  if (V) steps.push(balance(net, V, x, locale));
  const withCurrent = marks.map((m, k) => ({ ...m, current: sol[k] }));
  const overlay = V ? { ...overlayOf(net, V, [], board.parts, board.nets), meshes: withCurrent } : undefined;
  return { steps, meshes: withCurrent, overlay };
}

function theorem(kind: "thevenin" | "norton", ctx: Ctx, target: BoardPart, x: (typeof TXT)["en"], result: { i: number } | undefined): Analysis {
  const { locale, parts, broken, names, nets } = ctx;
  const name = names[target.id] ?? "";
  const net = build(parts, broken, names, nets, target.id, ctx.op);
  const problem = problemOf(net, x);
  if (problem && problem !== x.noElems) return { steps: [], problem };
  const { Q, sym, emf } = fmt(net, locale);
  const A = net.nodeOf(target.a);
  const B = net.nodeOf(target.b);
  const steps: Step[] = [];
  const pre = preamble(net, x);
  if (pre) steps.push(pre);
  const dev = devicesStep(net, x, locale);
  if (dev) steps.push(dev);
  const na = nets.get(keyOf(target.a)) ?? "?";
  const nb = nets.get(keyOf(target.b)) ?? "?";
  steps.push({ title: fill(x.thRemove, { p: name }), tex: `A = ${na},\\quad B = ${nb}`, note: fill(x.thRemoveNote, { a: na, b: nb }) });
  if (A < 0 || B < 0) return { steps, problem: fill(x.notConnected, { p: name }) };
  if (A === B) return { steps, problem: x.shorted };
  const open = solve(net, () => true);
  const test = solve(net, () => false, { a: A, b: B, I: 1 });
  if (!open || !test) return { steps, problem: x.singular };
  const vth = open.V[A] - open.V[B];
  const rth = test.V[A] - test.V[B];
  const { VN } = fmt(net, locale);
  steps.push({ title: fill(x.thVoc, { p: name }), tex: `V_{th} = V_{AB} = ${VN(A)} - ${VN(B)} = ${Q(open.V[A], "V")} - ${Q(open.V[B], "V")} = ${Q(vth, "V")}` });
  const off = net.elems.filter((e) => e.type !== "R");
  const offTex = off
    .map((e) =>
      e.type === "F"
        ? `${emf(e)}\\,I_B\\ \\text{(${locale === "ro" ? "rămâne" : "stays"})}`
        : e.type === "E" && !e.dev
          ? `E_{${digits(e.name)}} \\to r_{${digits(e.name)}} = ${Q(e.R, "Ω")}`
          : e.type === "E" || e.type === "D"
            ? `${emf(e)} \\to ${sym(e)}`
            : `${emf(e)} \\to \\infty`,
    )
    .join(",\\ ");
  if (rth > 1e9) return { steps, problem: x.infinite };
  steps.push({ title: x.thOff, tex: `${offTex ? `${offTex} \\;\\Rightarrow\\; ` : ""}R_{th} = R_{AB} = ${Q(rth, "Ω")}`, note: [off.length ? x.thOffNote : x.thOffNone, net.devices.length ? x.linearNote : ""].filter(Boolean).join(" ") });
  const iN = rth > 1e-9 ? vth / rth : Infinity;
  if (kind === "thevenin") steps.push({ title: x.thEq, tex: `V_{th} = ${Q(vth, "V")},\\quad R_{th} = ${Q(rth, "Ω")}` });
  else steps.push({ title: x.nrEq, tex: `I_N = \\frac{V_{th}}{R_{th}} = \\frac{${Q(vth, "V")}}{${Q(rth, "Ω")}} = ${Q(iN, "A")},\\quad R_N = ${Q(rth, "Ω")}`, note: x.nrEqNote });
  // A diode put back: where the load line I = (V_th − V_D) / R_th meets its characteristic.
  const op = ctx.op?.parts.get(target.id);
  if ((target.kind === "diode" || target.kind === "led") && op) {
    const sim = fill(x.dLoadNote, { sim: `I = ${plain(op.i, "A", locale)}, V = ${plain(op.v, "V", locale)}` });
    const D = `\\text{${name}}`;
    if (Math.abs(op.i) <= 1e-6)
      steps.push({ title: fill(x.dLoad, { p: name }), tex: `V_{th} = ${Q(vth, "V")} < V_{${D}} \\;\\Rightarrow\\; I_{${D}} \\approx 0`, note: sim });
    else {
      const rd = ((target.kind === "led" ? 2 : 1) * VT) / Math.abs(op.i);
      const ed = op.v - rd * op.i;
      const i = (vth - ed) / (rth + rd);
      steps.push({
        title: fill(x.dLoad, { p: name }),
        tex: aligned([
          `I_{${D}} &= \\frac{V_{th} - E_{${D}}}{R_{th} + r_{${D}}} = \\frac{${Q(vth, "V")} - ${Q(ed, "V")}}{${Q(rth, "Ω")} + ${Q(rd, "Ω")}} = ${Q(i, "A")}`,
          `V_{${D}} &= E_{${D}} + r_{${D}}\\,I_{${D}} = ${Q(ed + rd * i, "V")}`,
        ]),
        note: sim,
      });
    }
  }
  const rl = target.kind === "resistor" ? Math.max(target.value, 1e-3) : target.kind === "lamp" ? LAMP_R : null;
  if (rl !== null) {
    const i = vth / (rth + rl);
    const RL = target.kind === "resistor" ? `R_{${digits(name)}}` : `R_{\\text{${name}}}`;
    const note = result ? fill(x.thLoadNote, { sim: plain(Math.abs(result.i), "A", locale), p: name }) : undefined;
    if (kind === "thevenin")
      steps.push({
        title: fill(x.thLoad, { p: name }),
        tex: aligned([
          `I &= \\frac{V_{th}}{R_{th} + ${RL}} = \\frac{${Q(vth, "V")}}{${Q(rth, "Ω")} + ${Q(rl, "Ω")}} = ${Q(i, "A")}`,
          `V_{\\text{${name}}} &= I \\cdot ${RL} = ${Q(i * rl, "V")}, \\quad P = I^2 ${RL} = ${Q(i * i * rl, "W")}`,
        ]),
        note,
      });
    else
      steps.push({
        title: fill(x.nrLoad, { p: name }),
        tex: `I = I_N \\cdot \\frac{R_N}{R_N + ${RL}} = ${Q(iN, "A")} \\cdot \\frac{${Q(rth, "Ω")}}{${Q(rth, "Ω")} + ${Q(rl, "Ω")}} = ${Q(i, "A")}`,
        note,
      });
  }
  if (rth > 1e-9) steps.push({ title: x.thMax, tex: `R_L = R_{th} = ${Q(rth, "Ω")} \\;\\Rightarrow\\; P_{\\max} = \\frac{V_{th}^2}{4 R_{th}} = ${Q((vth * vth) / (4 * rth), "W")}` });
  // On the board: the currents with the load taken out (the open-circuit state V_th is computed in), and A, B.
  const overlay = { ...overlayOf(net, open.V, [A, B].filter((n) => n !== net.ground), parts, nets), terminals: { a: target.a, b: target.b } };
  return { steps, overlay };
}

/** A value with its unit as plain text, for notes: 4.7 mA, or 4,7 mA in Romanian. */
function plain(v: number, unit: string, locale: Locale) {
  const s = eng(Math.abs(v) < 1e-12 ? 0 : v, unit);
  return locale === "ro" ? s.replace(".", ",") : s;
}

function superposition(ctx: Ctx, target: BoardPart, x: (typeof TXT)["en"]): Analysis {
  const { locale, parts, broken, names, nets } = ctx;
  const net = build(parts, broken, names, nets, undefined, ctx.op);
  const nonlinear = [...net.devices.map((d) => d.name), ...net.needOp];
  if (nonlinear.length) return { steps: [], problem: fill(x.spDevices, { list: nonlinear.join(", ") }) };
  const problem = problemOf(net, x);
  if (problem) return { steps: [], problem };
  const { Q, emf } = fmt(net, locale);
  const sources = net.elems.filter(isSource);
  if (sources.length < 2) return { steps: [], problem: x.spNeed };
  const name = names[target.id] ?? "";
  const el = net.elems.find((e) => e.id === target.id);
  const A = net.nodeOf(target.a);
  const B = net.nodeOf(target.b);
  if (!el && (A < 0 || B < 0)) return { steps: [], problem: fill(x.notConnected, { p: name }) };
  // The quantity: the current through a resistor or source, otherwise the voltage across the part.
  const quantity = (V: number[], on: boolean) => (el ? elemCurrent(el, V, on, net.elems) : V[A] - V[B]);
  const unit = el ? "A" : "V";
  const symb = el ? `I_{\\text{${name}}}` : `V_{\\text{${name}}}`;
  const steps: Step[] = [];
  const pre = preamble(net, x);
  if (pre) steps.push(pre);
  steps.push({ title: x.spSources, tex: `${symb} = ${sources.map((s) => `${symb}^{(${emf(s)})}`).join(" + ")}`, note: fill(x.spSourcesNote, { list: sources.map((s) => s.name).join(", ") }) });
  const parts_: number[] = [];
  for (const s of sources) {
    const sol = solve(net, (e) => e.id === s.id);
    if (!sol) return { steps, problem: x.singular };
    const v = quantity(sol.V, !el || el.id === s.id);
    parts_.push(v);
    const off = sources.filter((o) => o.id !== s.id).map((o) => (o.type === "E" ? `${emf(o)} \\to r` : `${emf(o)} \\to \\infty`));
    steps.push({ title: fill(x.spOne, { s: s.name }), tex: `${off.join(",\\ ")} \\;\\Rightarrow\\; ${symb}^{(${emf(s)})} = ${Q(v, unit)}` });
  }
  const full = solve(net, () => true);
  const total = parts_.reduce((a, b) => a + b, 0);
  steps.push({
    title: x.spSum,
    tex: `${symb} = ${parts_.map((v) => Q(v, unit)).join(" + ")} = ${Q(total, unit)}`,
    note: full ? fill(x.spSumNote, { v: plain(quantity(full.V, true), unit, locale) }) : undefined,
  });
  return { steps, overlay: full ? overlayOf(net, full.V, [], parts, nets) : undefined };
}

/**
 * The textbook way to the operating point of one transistor. Take it out and replace what each of its terminals
 * sees by a Thévenin equivalent to N0. For an NPN the base–emitter loop then gives I_B, and I_C = β·I_B and V_CE
 * follow; for a MOSFET no current enters the gate, and the square law gives I_D.
 */
function transistorTheorem(ctx: Ctx, target: BoardPart, x: (typeof TXT)["en"]): Analysis {
  const { locale, parts, broken, names, nets } = ctx;
  const name = names[target.id] ?? "";
  const net = build(parts, broken, names, nets, target.id, ctx.op);
  const problem = problemOf(net, x);
  if (problem && problem !== x.noElems) return { steps: [], problem };
  const r = ctx.op?.parts.get(target.id);
  if (!r?.terms) return { steps: [], problem: fill(x.opNeed, { list: name }) };
  const { Q } = fmt(net, locale);
  const pins = terminals(target);
  const ids = pins.map(net.nodeOf);
  const labels = pins.map((p) => nets.get(keyOf(p)) ?? "?");
  const mos = target.kind === "nmos";
  const steps: Step[] = [];
  const pre = preamble(net, x);
  if (pre) steps.push(pre);
  const dev = devicesStep(net, x, locale);
  if (dev) steps.push(dev);
  steps.push({
    title: fill(mos ? x.mOpen : x.qOpen, { p: name }),
    tex: mos ? `G = ${labels[0]},\\quad D = ${labels[1]},\\quad S = ${labels[2]}` : `B = ${labels[0]},\\quad C = ${labels[1]},\\quad E = ${labels[2]}`,
    note: fill(mos ? x.mOpenNote : x.qOpenNote, { b: labels[0], c: labels[1], e: labels[2] }),
  });
  if (ids[0] < 0) return { steps, problem: fill(x.notConnected, { p: name }) };
  if (!mos && (ids[0] === ids[1] || ids[2] === ids[1])) return { steps, problem: fill(x.qDiode, { p: name }) };
  const g = net.ground;
  const open = solve(net, () => true);
  if (!open) return { steps, problem: x.singular };
  // The Thévenin equivalent at each terminal, and how much a current into one moves the others (feedback).
  const tests = ids.map((n) => (n >= 0 && n !== g ? solve(net, () => false, { a: n, b: g, I: 1 }) : null));
  const th = ids.map((n, k) => ({ v: n >= 0 ? open.V[n] : 0, r: n >= 0 && n !== g ? (tests[k]?.V[n] ?? 0) : 0 }));
  // Feedback: a current into one terminal that moves the voltage at another (a resistor from the collector to the
  // base, say). It is ignored when the error it makes at the base or the emitter stays below 2 % of the drive.
  const into = r.terms.map(Math.abs);
  const err = (j: number) => ids.reduce((s, _, k) => (k !== j && tests[k] && ids[j] >= 0 && ids[j] !== g ? s + Math.abs(tests[k]!.V[ids[j]]) * into[k] : s), 0);
  const drive = Math.abs(th[0].v - th[2].v - (mos ? (target.vth ?? NMOS_VTH) : 0.65));
  const coupled = err(0) + err(2) > 0.02 * Math.max(0.05, drive);
  if (coupled && !mos) return { steps, problem: fill(x.qCoupled, { p: name }) };
  const [B, C, E] = th;
  const sub = mos ? ["GG", "DD", "SS"] : ["BB", "CC", "EE"];
  const rs = mos ? ["G", "D", "S"] : ["B", "C", "E"];
  const thRow = (k: number) =>
    ids[k] === g
      ? `V_{${sub[k]}} = 0,\\ R_${rs[k]} = 0\\ \\text{(N0)}`
      : ids[k] < 0 || th[k].r > 1e9
        ? `R_${rs[k]} = \\infty\\ \\text{(${locale === "ro" ? "neconectat" : "not connected"})}`
        : `V_{${sub[k]}} = ${Q(th[k].v, "V")},\\quad R_${rs[k]} = ${Q(th[k].r, "Ω")}`;
  const simText = (ib: number, ic: number) => ({ ib: plain(ib, "A", locale), ic: plain(ic, "A", locale), vce: plain(r.v, "V", locale), id: plain(ic, "A", locale) });
  // The full circuit, transistor included, for the currents drawn on the board.
  const fullNet = build(parts, broken, names, nets, undefined, ctx.op);
  const full = solve(fullNet, () => true);
  const overlay = full ? overlayOf(fullNet, full.V, [], parts, nets) : undefined;

  if (!mos) {
    const beta = Math.max(target.value, 1);
    const vbe = (ctx.op?.v.get(keyOf(pins[0])) ?? 0) - (ctx.op?.v.get(keyOf(pins[2])) ?? 0);
    // A current mirror: another NPN with its base and collector on this base, and the same emitter node.
    const twin = net.devices.find((d) => d.kind === "npn" && d.state !== "off" && net.nodeOf(d.pins[0]) === ids[0] && net.nodeOf(d.pins[1]) === ids[0] && net.nodeOf(d.pins[2]) === ids[2]);
    if (twin) {
      const ref = build(parts, broken, names, nets, [target.id, twin.id], ctx.op);
      const n = ref.nodeOf(pins[0]);
      const e = ref.nodeOf(pins[2]);
      const o = solve(ref, () => true);
      const t = n >= 0 && n !== ref.ground ? solve(ref, () => false, { a: n, b: ref.ground, I: 1 }) : null;
      if (o && t && n >= 0) {
        const vref = o.V[n] - (e >= 0 ? o.V[e] : 0);
        const rref = t.V[n] - (e >= 0 ? t.V[e] : 0);
        const iref = (vref - vbe) / rref;
        const ic = (iref * beta) / (beta + 2);
        steps.push({ title: fill(x.qMirror, { q: twin.name, p: name }), tex: `V_{BE,\\text{${twin.name}}} = V_{BE,\\text{${name}}} = ${Q(vbe, "V")} \\;\\Rightarrow\\; I_{C,\\text{${twin.name}}} = I_{C,\\text{${name}}} = I_C,\\quad I_B = I_C / \\beta`, note: fill(x.qMirrorNote, { q: twin.name, p: name }) });
        steps.push({ title: x.qRef, tex: `I_{ref} = \\frac{V_{th} - V_{BE}}{R_{th}} = \\frac{${Q(vref, "V")} - ${Q(vbe, "V")}}{${Q(rref, "Ω")}} = ${Q(iref, "A")}` });
        steps.push({
          title: x.qMirrorIc,
          tex: aligned([`I_{ref} &= I_C + 2\\,I_B = I_C\\left(1 + \\frac{2}{\\beta}\\right)`, `I_C &= I_{ref}\\,\\frac{\\beta}{\\beta + 2} = ${Q(iref, "A")} \\cdot \\frac{${num(beta, locale)}}{${num(beta + 2, locale)}} = ${Q(ic, "A")},\\quad I_B = ${Q(ic / beta, "A")}`]),
        });
        const vc = C.v - C.r * ic;
        const vce = vc - E.v - E.r * ic * (1 + 1 / beta);
        const ok = vce > 0.2;
        steps.push({
          title: x.qVce,
          tex: `V_{CE} = V_{CC} - R_C\\,I_C = ${Q(C.v, "V")} - ${Q(C.r, "Ω")} \\cdot ${Q(ic, "A")} = ${Q(vce, "V")} ${ok ? ">" : "<"} ${locale === "ro" ? "0{,}2" : "0.2"}\\,\\text{V}`,
          note: fill(ok ? x.qActive : x.qSat, simText(r.terms[0], r.terms[1])),
        });
        return { steps, overlay };
      }
    }
    steps.push({ title: x.qBase, tex: thRow(0), focus: { nodes: [labels[0]] } });
    steps.push({ title: x.qEmitter, tex: thRow(2), focus: { nodes: [labels[2]] } });
    steps.push({ title: x.qCollector, tex: thRow(1), focus: { nodes: [labels[1]] } });
    const den = B.r + (beta + 1) * E.r;
    const ib = (B.v - vbe - E.v) / Math.max(den, 1e-9);
    const b1 = num(beta + 1, locale);
    if (ib <= 0) {
      steps.push({ title: x.qLoop, tex: `V_{BB} - V_{EE} = ${Q(B.v - E.v, "V")} < V_{BE} \\;\\Rightarrow\\; I_B = 0,\\ I_C = 0`, note: x.qCut });
      return { steps, overlay };
    }
    // A base held by a junction (only millivolts left across R_B): the formula is too sensitive to be useful.
    if (B.v - vbe - E.v < 0.02) return { steps, overlay, problem: fill(x.qStiff, { p: name }) };
    steps.push({
      title: x.qLoop,
      tex: aligned([
        `V_{BB} &= R_B\\,I_B + V_{BE} + R_E\\,(\\beta + 1)\\,I_B + V_{EE}`,
        `I_B &= \\frac{V_{BB} - V_{BE} - V_{EE}}{R_B + (\\beta + 1)\\,R_E} = \\frac{${Q(B.v, "V")} - ${Q(vbe, "V")} - ${Q(E.v, "V")}}{${Q(B.r, "Ω")} + ${b1} \\cdot ${Q(E.r, "Ω")}} = ${Q(ib, "A")}`,
      ]),
      note: fill(x.qLoopNote, { vbe: plain(vbe, "V", locale) }),
      focus: { nodes: [labels[0], labels[2]], parts: [target.id] },
    });
    const ic = beta * ib;
    const ie = (beta + 1) * ib;
    steps.push({ title: x.qIc, focus: { parts: [target.id] }, tex: `I_C = \\beta\\,I_B = ${num(beta, locale)} \\cdot ${Q(ib, "A")} = ${Q(ic, "A")},\\qquad I_E = (\\beta + 1)\\,I_B = ${Q(ie, "A")}` });
    const ve = E.v + E.r * ie;
    const vc = C.v - C.r * ic;
    const vce = vc - ve;
    const ok = vce > 0.2;
    steps.push({
      title: x.qVce,
      tex: aligned([
        `V_E &= V_{EE} + R_E\\,I_E = ${Q(ve, "V")},\\qquad V_C = V_{CC} - R_C\\,I_C = ${Q(C.v, "V")} - ${Q(C.r, "Ω")} \\cdot ${Q(ic, "A")} = ${Q(vc, "V")}`,
        `V_{CE} &= V_C - V_E = ${Q(vce, "V")} ${ok ? ">" : "<"} ${locale === "ro" ? "0{,}2" : "0.2"}\\,\\text{V}`,
      ]),
      note: fill(ok ? x.qActive : x.qSat, simText(r.terms[0], r.terms[1])),
    });
    return { steps, overlay };
  }

  const k = target.k ?? NMOS_K;
  const vth = target.vth ?? NMOS_VTH;
  const [G, D, S] = th;
  steps.push({ title: x.mGate, tex: `V_G = V_{GG} = ${Q(G.v, "V")}`, focus: { nodes: [labels[0]] } });
  steps.push({ title: x.mSource, tex: thRow(2), focus: { nodes: [labels[2]] } });
  steps.push({ title: x.mDrain, tex: thRow(1), focus: { nodes: [labels[1]] } });
  const u = G.v - S.v - vth;
  if (u <= 0) {
    steps.push({ title: x.mLaw, tex: `V_{GS} = ${Q(G.v - S.v, "V")} \\le V_{th} = ${Q(vth, "V")} \\;\\Rightarrow\\; I_D = 0`, note: x.mOff });
    return { steps, overlay };
  }
  const rsv = S.r;
  const id = rsv < 1e-9 ? (k / 2) * u * u : (k * rsv * u + 1 - Math.sqrt((k * rsv * u + 1) ** 2 - k * k * rsv * rsv * u * u)) / (k * rsv * rsv);
  const vgs = G.v - S.v - rsv * id;
  const kq = `${num(k / 2, locale)}\\,\\text{A/V}^2`;
  steps.push({
    title: x.mLaw,
    tex: aligned(
      rsv < 1e-9
        ? [`I_D &= \\tfrac{k}{2}\\,(V_{GG} - V_{SS} - V_{th})^2 = ${kq} \\cdot (${Q(G.v, "V")} - ${Q(S.v, "V")} - ${Q(vth, "V")})^2 = ${Q(id, "A")}`]
        : [
            `I_D &= \\tfrac{k}{2}\\,(V_{GG} - V_{SS} - R_S\\,I_D - V_{th})^2`,
            `I_D &= ${kq} \\cdot (${Q(u, "V")} - ${Q(rsv, "Ω")} \\cdot I_D)^2 \\;\\Rightarrow\\; I_D = ${Q(id, "A")},\\quad V_{GS} = ${Q(vgs, "V")}`,
          ],
    ),
    note: fill(x.mLawNote, { k: plain(k, "A/V²", locale), vth: plain(vth, "V", locale) }),
  });
  const vds = D.v - D.r * id - (S.v + rsv * id);
  const sat = vds >= vgs - vth;
  steps.push({
    title: x.mVds,
    tex: `V_{DS} = V_{DD} - R_D\\,I_D - (V_{SS} + R_S\\,I_D) = ${Q(vds, "V")} ${sat ? "\\ge" : "<"} V_{GS} - V_{th} = ${Q(vgs - vth, "V")}`,
    note: fill(sat ? x.mSatOk : x.mOhmic, simText(0, r.terms[1])),
  });
  return { steps, overlay };
}

/** Works one method on the circuit on the board. `target` is the selected part, for the theorems. */
export function analyse(method: Method, ctx: Ctx, target: BoardPart | null, reading?: { i: number }): Analysis {
  const x = TXT[ctx.locale];
  if (method === "nodal" || method === "mesh") {
    const net = build(ctx.parts, ctx.broken, ctx.names, ctx.nets, undefined, ctx.op);
    const problem = problemOf(net, x);
    if (problem) return { steps: [], problem };
    const board = { parts: ctx.parts, nets: ctx.nets };
    return method === "nodal" ? nodal(net, x, ctx.locale, board) : mesh(net, x, ctx.locale, board);
  }
  if (!target) return { steps: [], problem: x.pick };
  if (target.kind === "wire") return { steps: [], problem: x.pickWire };
  if (method === "superposition") return superposition(ctx, target, x);
  if (target.kind === "npn" || target.kind === "nmos") return transistorTheorem(ctx, target, x);
  return theorem(method, ctx, target, x, reading);
}
