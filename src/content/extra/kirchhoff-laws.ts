import type { LessonExtra } from "./types";

const extra: LessonExtra = {
  summary: {
    en: "Current is never lost at a node and voltage always adds up to zero round a loop. Use these two rules to write one equation per node and let numpy solve any resistor network.",
    ro: "Curentul nu se pierde într-un nod, iar tensiunile pe o buclă se adună mereu la zero. Cu aceste două reguli scrii câte o ecuație pentru fiecare nod și lași numpy să rezolve orice rețea de rezistoare.",
  },
  minutes: 45,
  level: "intermediate",
  emoji: "🕸️",
  objectives: [
    {
      en: "Apply Kirchhoff's current and voltage laws with consistent signs",
      ro: "Aplici legile lui Kirchhoff pentru curenți și tensiuni cu semne consecvente",
    },
    {
      en: "Write the node equations of a circuit with a ground node and solve them with np.linalg.solve",
      ro: "Scrii ecuațiile de noduri ale unui circuit cu un nod de masă și le rezolvi cu np.linalg.solve",
    },
    {
      en: "Find the output of a Wheatstone bridge and the condition for balance",
      ro: "Afli ieșirea unei punți Wheatstone și condiția de echilibru",
    },
  ],
  glossary: [
    {
      id: "circuit-node",
      term: { en: "Node", ro: "Nod" },
      definition: {
        en: "A point where two or more parts of a circuit connect. All the wire between parts with nothing else on it counts as one node, at one voltage.",
        ro: "Un punct în care se leagă două sau mai multe componente ale unui circuit. Toată porțiunea de fir dintre componente, fără altceva pe ea, este un singur nod, cu o singură tensiune.",
      },
    },
    {
      id: "kirchhoff-current-law",
      term: { en: "Kirchhoff's current law (KCL)", ro: "Legea lui Kirchhoff pentru curenți (prima lege)" },
      definition: {
        en: "The currents entering a node add up to the currents leaving it. With currents in counted positive and currents out negative, their sum is zero.",
        ro: "Suma curenților care intră într-un nod este egală cu suma celor care ies. Dacă cei care intră se iau cu plus și cei care ies cu minus, suma lor este zero.",
      },
    },
    {
      id: "kirchhoff-voltage-law",
      term: { en: "Kirchhoff's voltage law (KVL)", ro: "Legea lui Kirchhoff pentru tensiuni (a doua lege)" },
      definition: {
        en: "Going once round any closed loop, the voltage rises and drops add up to zero.",
        ro: "Parcurgând o dată orice buclă închisă, creșterile și căderile de tensiune se adună la zero.",
      },
    },
    {
      id: "ground-node",
      term: { en: "Ground (reference node)", ro: "Masă (nod de referință)" },
      definition: {
        en: "The node chosen as 0 V. Every other node voltage is measured from it.",
        ro: "Nodul ales ca 0 V. Toate celelalte tensiuni de nod se măsoară față de el.",
      },
    },
    {
      id: "node-voltage",
      term: { en: "Node voltage", ro: "Potențialul unui nod" },
      definition: {
        en: "The voltage of a node measured from ground. The voltage across a part is the difference of the node voltages at its two ends.",
        ro: "Tensiunea unui nod măsurată față de masă. Tensiunea pe o componentă este diferența potențialelor nodurilor de la capetele ei.",
      },
    },
    {
      id: "conductance",
      term: { en: "Conductance", ro: "Conductanță" },
      definition: {
        en: "How easily a part lets current through: G = 1 / R, measured in siemens (S). A 1 kΩ resistor has 1 mS.",
        ro: "Cât de ușor lasă o componentă curentul să treacă: G = 1 / R, măsurată în siemens (S). Un rezistor de 1 kΩ are 1 mS.",
      },
    },
    {
      id: "nodal-analysis",
      term: { en: "Node analysis", ro: "Analiza nodală" },
      definition: {
        en: "A method that writes Kirchhoff's current law at every node except ground, with the currents expressed through the node voltages, and solves the resulting linear equations.",
        ro: "O metodă care scrie legea lui Kirchhoff pentru curenți în fiecare nod în afară de masă, cu curenții exprimați prin potențialele nodurilor, și rezolvă sistemul liniar obținut.",
      },
    },
    {
      id: "wheatstone-bridge",
      term: { en: "Wheatstone bridge", ro: "Punte Wheatstone" },
      definition: {
        en: "Two voltage dividers fed by the same source, with a meter between their midpoints. The meter reads zero when R1 / R2 = R3 / R4, so a small change of one resistor shows up as a small voltage.",
        ro: "Două divizoare de tensiune alimentate de aceeași sursă, cu un instrument între punctele lor de mijloc. Instrumentul arată zero când R1 / R2 = R3 / R4, așa că o mică schimbare a unui rezistor apare ca o tensiune mică.",
      },
    },
  ],
};

export default extra;
