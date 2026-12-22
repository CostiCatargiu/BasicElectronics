import type { LessonExtra } from "./types";

const extra: LessonExtra = {
  summary: {
    en: "Set a stable operating point with voltage-divider bias and an emitter resistor, then linearise the transistor around it with g_m and r_π to find the gain of a common-emitter amplifier.",
    ro: "Stabilești un punct de funcționare stabil cu polarizare prin divizor și rezistor în emitor, apoi liniarizezi tranzistorul în jurul lui cu g_m și r_π ca să afli amplificarea unui etaj cu emitor comun.",
  },
  minutes: 40,
  level: "intermediate",
  emoji: "🎚️",
  objectives: [
    {
      en: "Compute the Q point of a voltage-divider biased stage and explain why the emitter resistor makes it stable against β",
      ro: "Calculezi punctul Q al unui etaj polarizat cu divizor și explici de ce rezistorul din emitor îl face stabil la variațiile lui β",
    },
    {
      en: "Derive the small-signal parameters g_m = I_C / V_T, r_π = β / g_m and g_m = 2 I_D / (V_GS − V_th)",
      ro: "Deduci parametrii de semnal mic g_m = I_C / V_T, r_π = β / g_m și g_m = 2 I_D / (V_GS − V_th)",
    },
    {
      en: "Find the gain of a common-emitter amplifier and size its coupling and bypass capacitors",
      ro: "Afli amplificarea unui etaj cu emitor comun și dimensionezi condensatoarele de cuplaj și de decuplare",
    },
  ],
  glossary: [
    {
      id: "operating-point",
      term: { en: "Operating point (Q point)", ro: "Punct de funcționare (punctul Q)" },
      definition: {
        en: "The DC voltages and currents of a transistor with no signal applied, such as V_CE and I_C. The signal moves the transistor around this point.",
        ro: "Tensiunile și curenții continui ai unui tranzistor fără semnal aplicat, de exemplu V_CE și I_C. Semnalul mișcă tranzistorul în jurul acestui punct.",
      },
    },
    {
      id: "emitter-degeneration",
      term: { en: "Emitter degeneration", ro: "Degenerare în emitor" },
      definition: {
        en: "Negative feedback from a resistor in the emitter: a rising collector current raises the emitter voltage and lowers V_BE. It stabilises the bias and, when R_E is not bypassed, sets the gain near −R_C / R_E.",
        ro: "Reacția negativă dată de un rezistor în emitor: un curent de colector care crește ridică tensiunea emitorului și micșorează V_BE. Stabilizează polarizarea și, când R_E nu este decuplat, aduce amplificarea aproape de −R_C / R_E.",
      },
    },
    {
      id: "thermal-voltage",
      term: { en: "Thermal voltage", ro: "Tensiune termică" },
      definition: {
        en: "V_T = kT/q, about 26 mV at room temperature. It sets how steeply the current of a junction rises with its voltage.",
        ro: "V_T = kT/q, circa 26 mV la temperatura camerei. Stabilește cât de abrupt crește curentul unei joncțiuni cu tensiunea ei.",
      },
    },
    {
      id: "transconductance",
      term: { en: "Transconductance (g_m)", ro: "Transconductanță (g_m)" },
      definition: {
        en: "The change of output current per volt of input voltage around the operating point, in siemens. For a bipolar transistor g_m = I_C / V_T.",
        ro: "Variația curentului de ieșire pe volt de tensiune de intrare în jurul punctului de funcționare, în siemens. La un tranzistor bipolar g_m = I_C / V_T.",
      },
    },
    {
      id: "small-signal-model",
      term: { en: "Small-signal model", ro: "Model de semnal mic" },
      definition: {
        en: "A linear circuit that replaces a transistor for small changes around its operating point: r_π between base and emitter and a current source g_m · v_be.",
        ro: "Un circuit liniar care înlocuiește un tranzistor pentru variații mici în jurul punctului de funcționare: r_π între bază și emitor și o sursă de curent g_m · v_be.",
      },
    },
    {
      id: "coupling-capacitor",
      term: { en: "Coupling capacitor", ro: "Condensator de cuplaj" },
      definition: {
        en: "A capacitor in series with a signal path that passes the AC signal and blocks DC, so one stage cannot shift the operating point of the next.",
        ro: "Un condensator în serie pe calea semnalului, care lasă să treacă semnalul alternativ și blochează componenta continuă, ca un etaj să nu mute punctul de funcționare al următorului.",
      },
    },
    {
      id: "bypass-capacitor",
      term: { en: "Bypass capacitor", ro: "Condensator de decuplare" },
      definition: {
        en: "A capacitor across a resistor, often the emitter resistor, that shorts it for the signal but leaves it in place for DC.",
        ro: "Un condensator în paralel cu un rezistor, de obicei cel din emitor, care îl scurtcircuitează pentru semnal, dar îl lasă în circuit în curent continuu.",
      },
    },
  ],
};

export default extra;
