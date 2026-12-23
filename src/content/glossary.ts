import type { L10n, Locale } from "@/i18n/config";
import { lessonExtras } from "./extra";

type RawTerm = { id: string; term: L10n; definition: L10n; lesson?: string };

export type GlossaryTerm = { id: string; term: string; definition: string; lesson?: string };

// Keep definitions short and plain: they also appear as hover tooltips in lessons (<Term id="...">).
const firstTerms: RawTerm[] = [
  {
    id: "charge",
    term: { en: "Electric charge", ro: "Sarcină electrică" },
    definition: {
      en: "The property of particles such as electrons and protons that makes them attract or repel each other. It is measured in coulombs (C). An electron carries a charge of about −1.6 × 10⁻¹⁹ C.",
      ro: "Proprietatea unor particule, ca electronii și protonii, prin care se atrag sau se resping. Se măsoară în coulombi (C). Un electron are o sarcină de aproximativ −1,6 × 10⁻¹⁹ C.",
    },
    lesson: "ohms-law",
  },
  {
    id: "current",
    term: { en: "Current", ro: "Curent electric" },
    definition: {
      en: "The amount of charge that passes through a cross-section of a wire each second. It is measured in amperes (A): 1 A is 1 coulomb per second.",
      ro: "Cantitatea de sarcină care trece prin secțiunea unui fir în fiecare secundă. Se măsoară în amperi (A): 1 A înseamnă 1 coulomb pe secundă.",
    },
    lesson: "ohms-law",
  },
  {
    id: "conventional-current",
    term: { en: "Conventional current", ro: "Sensul convențional al curentului" },
    definition: {
      en: "The direction we draw current: from the positive terminal of a source, through the circuit, back to the negative terminal. Electrons in a metal move the opposite way.",
      ro: "Sensul în care desenăm curentul: de la borna pozitivă a unei surse, prin circuit, înapoi la borna negativă. Electronii dintr-un metal se mișcă în sens invers.",
    },
    lesson: "ohms-law",
  },
  {
    id: "voltage",
    term: { en: "Voltage", ro: "Tensiune electrică" },
    definition: {
      en: "The energy that each coulomb of charge gains or loses when it moves between two points, measured in volts (V). A voltage across a closed circuit drives a current through it. 1 V is 1 joule per coulomb.",
      ro: "Energia pe care o primește sau o pierde fiecare coulomb de sarcină când trece între două puncte, măsurată în volți (V). O tensiune aplicată unui circuit închis produce un curent prin el. 1 V este 1 joule pe coulomb.",
    },
    lesson: "ohms-law",
  },
  {
    id: "resistance",
    term: { en: "Resistance", ro: "Rezistență electrică" },
    definition: {
      en: "How strongly a part holds back current, measured in ohms (Ω). With a given voltage, a larger resistance means a smaller current.",
      ro: "Cât de tare frânează o componentă curentul. Se măsoară în ohmi (Ω). La o tensiune dată, o rezistență mai mare înseamnă un curent mai mic.",
    },
    lesson: "ohms-law",
  },
  {
    id: "ohms-law",
    term: { en: "Ohm's law", ro: "Legea lui Ohm" },
    definition: {
      en: "For a resistor, the voltage across it equals the current through it times its resistance: V = I · R.",
      ro: "Pentru un rezistor, tensiunea la bornele lui este egală cu curentul prin el înmulțit cu rezistența: V = I · R.",
    },
    lesson: "ohms-law",
  },
  {
    id: "power",
    term: { en: "Electric power", ro: "Putere electrică" },
    definition: {
      en: "The energy a part uses or gives off each second, in watts (W): P = V · I. In a resistor all of it turns into heat.",
      ro: "Energia pe care o consumă sau o cedează o componentă în fiecare secundă, în wați (W): P = V · I. Într-un rezistor, toată se transformă în căldură.",
    },
    lesson: "ohms-law",
  },
  {
    id: "series-circuit",
    term: { en: "Series circuit", ro: "Circuit serie" },
    definition: {
      en: "Parts connected one after another along a single path. The same current flows through all of them, and their voltages add up to the source voltage.",
      ro: "Componente legate una după alta pe un singur drum. Prin toate trece același curent, iar tensiunile lor se adună și dau tensiunea sursei.",
    },
    lesson: "ohms-law",
  },
  {
    id: "parallel-circuit",
    term: { en: "Parallel circuit", ro: "Circuit paralel" },
    definition: {
      en: "Parts connected between the same two nodes. Each one has the same voltage, and the currents through them add up to the total current.",
      ro: "Componente legate între aceleași două noduri. Fiecare are aceeași tensiune, iar curenții prin ele se adună și dau curentul total.",
    },
    lesson: "ohms-law",
  },
  {
    id: "voltage-divider",
    term: { en: "Voltage divider", ro: "Divizor de tensiune" },
    definition: {
      en: "Two resistors in series across a source. With no load connected, the voltage across one of them is the source voltage times its share of the total resistance.",
      ro: "Două rezistoare în serie la bornele unei surse. Fără sarcină, tensiunea pe unul dintre ele este tensiunea sursei înmulțită cu partea lui din rezistența totală.",
    },
    lesson: "ohms-law",
  },
  {
    id: "capacitor",
    term: { en: "Capacitor", ro: "Condensator" },
    definition: {
      en: "A part with two plates separated by an insulator. It stores energy in the electric field between the plates, and it blocks steady direct current.",
      ro: "O componentă cu două armături separate de un izolator. Stochează energie în câmpul electric dintre armături și blochează curentul continuu constant.",
    },
    lesson: "rc-circuit",
  },
  {
    id: "capacitance",
    term: { en: "Capacitance", ro: "Capacitate electrică" },
    definition: {
      en: "How much charge a capacitor stores per volt: C = Q / V. It is measured in farads (F). Real parts are usually microfarads (µF) or smaller.",
      ro: "Câtă sarcină stochează un condensator pe volt: C = Q / V. Se măsoară în farazi (F). Componentele reale sunt de obicei de ordinul microfarazilor (µF) sau mai mici.",
    },
    lesson: "rc-circuit",
  },
  {
    id: "time-constant",
    term: { en: "Time constant", ro: "Constantă de timp" },
    definition: {
      en: "For an RC circuit, τ = R · C. After one τ a charging capacitor has reached 63 % of its final voltage, and after 5 τ it is within 1 %.",
      ro: "Pentru un circuit RC, τ = R · C. După un τ, un condensator care se încarcă a ajuns la 63 % din tensiunea finală, iar după 5 τ este la mai puțin de 1 % de ea.",
    },
    lesson: "rc-circuit",
  },
  {
    id: "transient",
    term: { en: "Transient", ro: "Regim tranzitoriu" },
    definition: {
      en: "The change of voltages and currents between one steady state and the next, for example after a switch closes.",
      ro: "Schimbarea tensiunilor și a curenților între o stare staționară și următoarea, de exemplu după închiderea unui întrerupător.",
    },
    lesson: "rc-circuit",
  },
  {
    id: "semiconductor",
    term: { en: "Semiconductor", ro: "Semiconductor" },
    definition: {
      en: "A material, such as silicon, that conducts better than an insulator and worse than a metal. Adding tiny amounts of other atoms (doping) sets how it conducts.",
      ro: "Un material, cum este siliciul, care conduce mai bine decât un izolator și mai slab decât un metal. Adăugarea unor cantități mici de alți atomi (dopare) stabilește cum conduce.",
    },
    lesson: "diode-rectifier",
  },
  {
    id: "pn-junction",
    term: { en: "PN junction", ro: "Joncțiune PN" },
    definition: {
      en: "The boundary between p-type silicon (many holes) and n-type silicon (many free electrons). A diode is one PN junction with two leads.",
      ro: "Granița dintre siliciul de tip p (multe goluri) și cel de tip n (mulți electroni liberi). O diodă este o joncțiune PN cu două terminale.",
    },
    lesson: "diode-rectifier",
  },
  {
    id: "depletion-region",
    term: { en: "Depletion region", ro: "Regiune de sarcină spațială" },
    definition: {
      en: "The thin zone around a PN junction that has almost no free carriers. Its built-in electric field stops more electrons and holes from crossing the junction.",
      ro: "Zona subțire din jurul unei joncțiuni PN, aproape lipsită de purtători liberi. Câmpul electric intern al acestei zone oprește trecerea altor electroni și goluri prin joncțiune.",
    },
    lesson: "diode-rectifier",
  },
  {
    id: "diode",
    term: { en: "Diode", ro: "Diodă" },
    definition: {
      en: "A two-terminal part that lets current flow from its anode to its cathode and blocks it the other way.",
      ro: "O componentă cu două borne care lasă curentul să treacă de la anod la catod și îl blochează în sens invers.",
    },
    lesson: "diode-rectifier",
  },
  {
    id: "forward-bias",
    term: { en: "Forward bias", ro: "Polarizare directă" },
    definition: {
      en: "Positive voltage on the anode relative to the cathode. The depletion region shrinks and the diode conducts once the voltage passes about 0.7 V (silicon).",
      ro: "Tensiune pozitivă pe anod față de catod. Regiunea de sarcină spațială se micșorează, iar dioda conduce când tensiunea depășește circa 0,7 V (siliciu).",
    },
    lesson: "diode-rectifier",
  },
  {
    id: "reverse-bias",
    term: { en: "Reverse bias", ro: "Polarizare inversă" },
    definition: {
      en: "Negative voltage on the anode relative to the cathode. The depletion region widens and, below the breakdown voltage, only a tiny leakage current flows.",
      ro: "Tensiune negativă pe anod față de catod. Regiunea de sarcină spațială se lărgește și, sub tensiunea de străpungere, trece doar un curent de scurgere foarte mic.",
    },
    lesson: "diode-rectifier",
  },
  {
    id: "rectifier",
    term: { en: "Rectifier", ro: "Redresor" },
    definition: {
      en: "A circuit that turns alternating current into current that flows one way only, usually with diodes.",
      ro: "Un circuit care transformă curentul alternativ într-un curent care curge într-un singur sens, de obicei cu diode.",
    },
    lesson: "diode-rectifier",
  },
  {
    id: "ripple",
    term: { en: "Ripple", ro: "Ondulație" },
    definition: {
      en: "The small periodic rise and fall of the output voltage of a rectifier with a smoothing capacitor.",
      ro: "Variația mică și periodică a tensiunii de ieșire a unui redresor cu condensator de filtrare.",
    },
    lesson: "diode-rectifier",
  },
  {
    id: "passive-component",
    term: { en: "Passive component", ro: "Componentă pasivă" },
    definition: {
      en: "A part that cannot add energy to a circuit or amplify a signal. It only resists the current, stores energy or gives it back. Resistors, capacitors and coils are passive.",
      ro: "O componentă care nu poate adăuga energie într-un circuit și nu poate amplifica un semnal. Doar se opune curentului, stochează energie sau o cedează. Rezistoarele, condensatoarele și bobinele sunt pasive.",
    },
    lesson: "passive-components",
  },
  {
    id: "active-component",
    term: { en: "Active component", ro: "Componentă activă" },
    definition: {
      en: "A part that can control a larger current with a small signal, or amplify, using energy from a supply. Transistors and most integrated circuits are active.",
      ro: "O componentă care poate comanda un curent mai mare cu un semnal mic, sau poate amplifica, folosind energia unei surse. Tranzistoarele și majoritatea circuitelor integrate sunt active.",
    },
    lesson: "passive-components",
  },
  {
    id: "inductor",
    term: { en: "Inductor (coil)", ro: "Bobină" },
    definition: {
      en: "A wire wound in turns, often on an iron or ferrite core. It stores energy in a magnetic field and opposes any change of its current.",
      ro: "Un conductor înfășurat în spire, de multe ori pe un miez de fier sau de ferită. Stochează energie într-un câmp magnetic și se opune oricărei schimbări a curentului ei.",
    },
    lesson: "passive-components",
  },
  {
    id: "inductance",
    term: { en: "Inductance", ro: "Inductanță" },
    definition: {
      en: "How strongly a coil opposes a change of current: v = L · di/dt. It is measured in henries (H). With 1 V across 1 H, the current grows by 1 A each second.",
      ro: "Cât de tare se opune o bobină unei schimbări a curentului: v = L · di/dt. Se măsoară în henry (H). Cu 1 V pe 1 H, curentul crește cu 1 A în fiecare secundă.",
    },
    lesson: "passive-components",
  },
  {
    id: "potentiometer",
    term: { en: "Potentiometer", ro: "Potențiometru" },
    definition: {
      en: "A resistor with a third terminal, the wiper, that slides along the resistive track. It works as an adjustable resistor or an adjustable voltage divider.",
      ro: "Un rezistor cu trei borne. Două sunt la capetele stratului rezistiv, numit pistă, iar a treia este legată la cursor, un contact care alunecă pe pistă. Funcționează ca rezistor reglabil sau ca divizor de tensiune reglabil.",
    },
    lesson: "passive-components",
  },
  {
    id: "transformer",
    term: { en: "Transformer", ro: "Transformator" },
    definition: {
      en: "Two coils on a shared core. An alternating current in the first coil induces a voltage in the second. The two voltages are in the ratio of the numbers of turns. It works only with AC.",
      ro: "Două bobine pe un miez comun. Un curent alternativ în prima bobină induce o tensiune în a doua. Raportul celor două tensiuni este egal cu raportul numerelor de spire. Funcționează doar în curent alternativ.",
    },
    lesson: "passive-components",
  },
  {
    id: "fuse",
    term: { en: "Fuse", ro: "Siguranță fuzibilă" },
    definition: {
      en: "A thin wire or strip that melts when the current stays above its rating, and so opens the circuit before the cables overheat.",
      ro: "Un fir sau o lamelă subțire care se topește când curentul rămâne peste valoarea nominală și astfel deschide circuitul înainte să se supraîncălzească cablurile.",
    },
    lesson: "passive-components",
  },
  {
    id: "led",
    term: { en: "LED (light-emitting diode)", ro: "LED (diodă electroluminescentă)" },
    definition: {
      en: "A diode that gives off light when it conducts. Its colour sets its forward voltage, from about 1.8 V for red to about 3 V for blue. It always needs something to limit its current, usually a series resistor.",
      ro: "O diodă care emite lumină când conduce. Culoarea îi stabilește tensiunea directă, de la circa 1,8 V pentru roșu la circa 3 V pentru albastru. Are întotdeauna nevoie de ceva care să-i limiteze curentul, de obicei un rezistor serie.",
    },
    lesson: "active-components",
  },
  {
    id: "transistor",
    term: { en: "Transistor", ro: "Tranzistor" },
    definition: {
      en: "A semiconductor part with three terminals in which a small current or voltage controls a larger current. It works as a switch or as an amplifier.",
      ro: "O componentă semiconductoare cu trei borne, în care un curent sau o tensiune mică comandă un curent mai mare. Funcționează ca întrerupător sau ca amplificator.",
    },
    lesson: "active-components",
  },
  {
    id: "bjt",
    term: { en: "Bipolar transistor (BJT)", ro: "Tranzistor bipolar" },
    definition: {
      en: "A transistor of three layers, NPN or PNP, with a base, a collector and an emitter. In the active region, a small base current controls a collector current about β times larger.",
      ro: "Un tranzistor din trei straturi, NPN sau PNP, cu bază, colector și emitor. În regiunea activă, un curent de bază mic comandă un curent de colector de circa β ori mai mare.",
    },
    lesson: "active-components",
  },
  {
    id: "mosfet",
    term: { en: "MOSFET", ro: "Tranzistor MOS (MOSFET)" },
    definition: {
      en: "A field-effect transistor with a gate, a drain and a source. The gate is insulated, so a gate voltage controls the drain current and no steady gate current flows.",
      ro: "Un tranzistor cu efect de câmp, cu grilă, drenă și sursă. Grila este izolată, deci tensiunea de grilă comandă curentul de drenă și nu trece curent constant prin grilă.",
    },
    lesson: "active-components",
  },
  {
    id: "current-gain",
    term: { en: "Current gain (β)", ro: "Factor de amplificare în curent (β)" },
    definition: {
      en: "The ratio of the collector current to the base current of a bipolar transistor, β = Ic / Ib, often between 100 and a few hundred for small-signal transistors. It holds in the active region; in saturation Ic is smaller than β · Ib.",
      ro: "Raportul dintre curentul de colector și curentul de bază al unui tranzistor bipolar, β = Ic / Ib, de obicei între 100 și câteva sute la tranzistoarele de semnal mic. Relația este valabilă în regiunea activă; în saturație, Ic este mai mic decât β · Ib.",
    },
    lesson: "active-components",
  },
  {
    id: "threshold-voltage",
    term: { en: "Threshold voltage", ro: "Tensiune de prag" },
    definition: {
      en: "The gate-to-source voltage above which a MOSFET forms a conducting channel and drain current starts to flow. It is often between 1 and 4 V.",
      ro: "Tensiunea grilă-sursă peste care un tranzistor MOS formează un canal conductor și începe să treacă curent de drenă. De obicei este între 1 și 4 V.",
    },
    lesson: "active-components",
  },
  {
    id: "integrated-circuit",
    term: { en: "Integrated circuit (IC)", ro: "Circuit integrat" },
    definition: {
      en: "Many transistors, resistors and capacitors made together on one piece of silicon, a chip. A modern processor holds billions of transistors.",
      ro: "Multe tranzistoare, rezistoare și condensatoare fabricate împreună pe o singură bucată de siliciu, un cip. Un procesor modern are miliarde de tranzistoare.",
    },
    lesson: "active-components",
  },
  {
    id: "op-amp",
    term: { en: "Operational amplifier (op-amp)", ro: "Amplificator operațional" },
    definition: {
      en: "An integrated circuit with two inputs and one output that amplifies the difference between the inputs by a very large factor. With feedback it becomes a precise amplifier or filter.",
      ro: "Un circuit integrat cu două intrări și o ieșire, care amplifică diferența dintre intrări cu un factor foarte mare. Cu reacție devine un amplificator sau un filtru precis.",
    },
    lesson: "active-components",
  },
  {
    id: "flyback-diode",
    term: { en: "Flyback diode", ro: "Diodă de descărcare (flyback)" },
    definition: {
      en: "A diode across a coil, such as a relay coil, connected so that it does not conduct in normal operation. When the current is switched off, it gives the coil current a path to die away, so no high voltage spike appears.",
      ro: "O diodă la bornele unei bobine, de exemplu bobina unui releu, legată astfel încât să nu conducă în funcționarea normală. Când curentul este întrerupt, îi dă curentului bobinei un drum pe care să scadă, așa că nu apare un vârf mare de tensiune.",
    },
    lesson: "circuit-playground",
  },
];

// The words of the added lessons; the first lesson to define an id keeps it.
const raw: RawTerm[] = [...firstTerms];
for (const [lesson, e] of Object.entries(lessonExtras))
  for (const t of e.glossary) if (!raw.some((r) => r.id === t.id)) raw.push({ ...t, lesson });

export function getGlossary(locale: Locale): GlossaryTerm[] {
  return raw.map((t) => ({ id: t.id, term: t.term[locale], definition: t.definition[locale], lesson: t.lesson }));
}

export function getTerm(id: string, locale: Locale): GlossaryTerm | undefined {
  const t = raw.find((x) => x.id === id);
  return t ? { id: t.id, term: t.term[locale], definition: t.definition[locale], lesson: t.lesson } : undefined;
}
