import type { LessonExtra } from "./types";

const extra: LessonExtra = {
  summary: {
    en: "Look inside the NPN transistor, find its three regions on the load line, and use it as a saturated switch and as a common-emitter amplifier.",
    ro: "Privește în interiorul tranzistorului NPN, găsește cele trei regiuni pe dreapta de sarcină și folosește-l ca întrerupător saturat și ca amplificator cu emitor comun.",
  },
  minutes: 45,
  level: "intermediate",
  emoji: "🎛️",
  objectives: [
    {
      en: "Explain how an NPN transistor works and tell cut-off, active and saturation apart",
      ro: "Explici cum funcționează un tranzistor NPN și deosebești blocarea, regiunea activă și saturația",
    },
    {
      en: "Use the load line to tell which region a transistor is in from its measured voltages and currents",
      ro: "Folosești dreapta de sarcină ca să afli, din tensiunile și curenții măsurați, în ce regiune este un tranzistor",
    },
    {
      en: "Choose the base resistor of a transistor switch with an overdrive factor",
      ro: "Alegi rezistorul de bază al unui tranzistor folosit ca întrerupător, cu un factor de suprasaturare",
    },
    {
      en: "Find the operating point on the load line and the gain of a common-emitter amplifier",
      ro: "Găsești punctul static pe dreapta de sarcină și amplificarea unui etaj cu emitor comun",
    },
  ],
  glossary: [
    {
      id: "cutoff-region",
      term: { en: "Cut-off region", ro: "Regiune de blocare" },
      definition: {
        en: "The state of a transistor with too little base-emitter voltage to conduct: almost no collector current flows, like an open switch.",
        ro: "Starea unui tranzistor cu o tensiune bază-emitor prea mică pentru conducție: aproape nu trece curent de colector, ca printr-un întrerupător deschis.",
      },
    },
    {
      id: "active-region",
      term: { en: "Active region", ro: "Regiune activă" },
      definition: {
        en: "The state of a bipolar transistor with the base-emitter junction forward and the base-collector junction reverse biased. Here Ic = β · Ib and the transistor amplifies.",
        ro: "Starea unui tranzistor bipolar cu joncțiunea bază-emitor polarizată direct și joncțiunea bază-colector polarizată invers. Aici Ic = β · Ib și tranzistorul amplifică.",
      },
    },
    {
      id: "saturation-region",
      term: { en: "Saturation region", ro: "Regiune de saturație" },
      definition: {
        en: "The state of a bipolar transistor with both junctions forward biased. Vce falls to about 0.2 V and the collector circuit, not β, sets the current: a closed switch.",
        ro: "Starea unui tranzistor bipolar cu ambele joncțiuni polarizate direct. Vce scade la circa 0,2 V, iar curentul este stabilit de circuitul de colector, nu de β: un întrerupător închis.",
      },
    },
    {
      id: "load-line",
      term: { en: "Load line", ro: "Dreaptă de sarcină" },
      definition: {
        en: "The straight line of all collector current and voltage pairs the external circuit allows, Vce = Vcc − Ic · (Rc + Re).",
        ro: "Dreapta tuturor perechilor de curent și tensiune de colector permise de circuitul exterior, Vce = Vcc − Ic · (Rc + Re).",
      },
    },
    {
      id: "operating-point",
      term: { en: "Operating point (Q point)", ro: "Punct static de funcționare (punctul Q)" },
      definition: {
        en: "The DC current and voltage of a transistor with no signal applied. An amplifier puts it near the middle of the load line.",
        ro: "Curentul și tensiunea continue ale unui tranzistor fără semnal aplicat. Un amplificator îl plasează pe la mijlocul dreptei de sarcină.",
      },
    },
    {
      id: "common-emitter",
      term: { en: "Common-emitter amplifier", ro: "Amplificator cu emitor comun" },
      definition: {
        en: "A transistor stage with the input on the base and the output on the collector. With an emitter resistor its gain is about −Rc / Re, inverted.",
        ro: "Un etaj cu tranzistor cu intrarea pe bază și ieșirea pe colector. Cu rezistor de emitor, amplificarea lui este circa −Rc / Re, cu inversare.",
      },
    },
  ],
};

export default extra;
