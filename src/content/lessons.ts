import type { L10n, Locale } from "@/i18n/config";
import { addedLessons, lessonExtras } from "./extra";

export type Level = "beginner" | "intermediate";

type RawLesson = {
  slug: string;
  title: L10n;
  summary: L10n;
  minutes: number;
  level: Level;
  emoji: string;
  module: string;
};

type RawModule = {
  id: string;
  title: L10n;
  summary: L10n;
  color: string;
  icon: string;
  /** Lessons planned for this module, shown until their lesson is written. */
  planned: L10n[];
};

export type Lesson = Omit<RawLesson, "title" | "summary"> & {
  title: string;
  summary: string;
  /** Position in the course, starting at 1. Computed from the order below. */
  week: number;
};

export type Module = Omit<RawModule, "title" | "summary" | "planned"> & {
  title: string;
  summary: string;
  planned: string[];
};

const rawModules: RawModule[] = [
  {
    id: "circuits",
    icon: "🔌",
    color: "#7c5cff",
    title: { en: "Circuit basics", ro: "Bazele circuitelor" },
    summary: {
      en: "Voltage, current and resistance, Ohm's and Kirchhoff's laws, power, Thevenin and Norton equivalents, RC and RL circuits, and impedance in AC. Watch the current move in every circuit.",
      ro: "Tensiune, curent și rezistență, legea lui Ohm și legile lui Kirchhoff, puterea, echivalentele Thevenin și Norton, circuitele RC și RL și impedanța în curent alternativ. Vezi cum circulă curentul în fiecare circuit.",
    },
    planned: [],
  },
  {
    id: "components",
    icon: "🧩",
    color: "#a78bfa",
    title: { en: "Electronic components", ro: "Componente electronice" },
    summary: {
      en: "The parts circuits are made of, passive and active: how a resistor, a capacitor, a coil, a diode and a transistor work and where they are used. Then sensors, relays, motors and loudspeakers, and a playground to build your own circuits.",
      ro: "Componentele din care se fac circuitele, pasive și active: cum funcționează un rezistor, un condensator, o bobină, o diodă și un tranzistor și unde se folosesc. Apoi senzori, relee, motoare și difuzoare și un atelier în care îți construiești propriile circuite.",
    },
    planned: [],
  },
  {
    id: "devices",
    icon: "💡",
    color: "#22d3ee",
    title: { en: "Semiconductor devices", ro: "Dispozitive semiconductoare" },
    summary: {
      en: "How a PN junction works, the diode and its circuits, Zener diodes and LEDs, the bipolar and MOS transistors, and biasing with the small-signal model.",
      ro: "Cum funcționează joncțiunea PN, dioda și circuitele ei, diodele Zener și LED-urile, tranzistoarele bipolare și MOS, polarizarea și modelul de semnal mic.",
    },
    planned: [],
  },
  {
    id: "analog",
    icon: "📈",
    color: "#f472b6",
    title: { en: "Analog circuits", ro: "Circuite analogice" },
    summary: {
      en: "Operational amplifiers and negative feedback, filters and Bode plots, and oscillators.",
      ro: "Amplificatoare operaționale și reacție negativă, filtre și diagrame Bode, oscilatoare.",
    },
    planned: [],
  },
  {
    id: "digital",
    icon: "🔢",
    color: "#fbbf24",
    title: { en: "Digital electronics", ro: "Electronică digitală" },
    summary: {
      en: "Boolean algebra, logic gates, combinational blocks, flip-flops, counters and state machines.",
      ro: "Algebră booleană, porți logice, blocuri combinaționale, bistabile, numărătoare și automate cu stări finite.",
    },
    planned: [],
  },
  {
    id: "mcu",
    icon: "🧠",
    color: "#38bdf8",
    title: { en: "Microcontrollers", ro: "Microcontrolere" },
    summary: {
      en: "The small computer inside almost every device: what it is made of, how a program runs on it, and how its pins read sensors and drive LEDs, motors and displays.",
      ro: "Calculatorul mic din aproape orice aparat: din ce este făcut, cum rulează un program pe el și cum citește senzori și comandă LED-uri, motoare și afișaje prin pinii lui.",
    },
    planned: [],
  },
  {
    id: "signals",
    icon: "〰️",
    color: "#34d399",
    title: { en: "Signals and systems", ro: "Semnale și sisteme" },
    summary: {
      en: "Signals, linear time-invariant systems, convolution, the Fourier series and transform, and sampling.",
      ro: "Semnale, sisteme liniare invariante în timp, convoluție, seria și transformata Fourier, eșantionare.",
    },
    planned: [],
  },
  {
    id: "telecom",
    icon: "📡",
    color: "#fb923c",
    title: { en: "Telecommunications", ro: "Telecomunicații" },
    summary: {
      en: "Amplitude and frequency modulation, noise, digital modulation, bandwidth and the radio link budget.",
      ro: "Modulația în amplitudine și în frecvență, zgomotul, modulații digitale, banda de frecvență și bilanțul unei legături radio.",
    },
    planned: [],
  },
];

// The first six lessons. ORDER below sets the course order and the lesson numbers.
// To add a lesson: create src/content/lessons/en/<slug>.mdx and src/content/lessons/ro/<slug>.mdx, add it
// to src/content/extra (its own file and index.ts), add its slug to ORDER, and import both files in lesson-content.ts.
const firstLessons: RawLesson[] = [
  {
    slug: "ohms-law",
    title: { en: "Voltage, current and Ohm's law", ro: "Tensiune, curent și legea lui Ohm" },
    summary: {
      en: "What flows in a wire, what pushes it, and what holds it back. Change the source and the resistor and watch the current follow Ohm's law, then see how current and voltage divide in series and parallel circuits.",
      ro: "Ce curge într-un fir, ce îl împinge și ce îl frânează. Schimbă sursa și rezistorul și vezi cum curentul urmează legea lui Ohm, apoi cum se împart curentul și tensiunea în circuitele serie și paralel.",
    },
    minutes: 40,
    level: "beginner",
    emoji: "⚡",
    module: "circuits",
  },
  {
    slug: "rc-circuit",
    title: { en: "The RC circuit: charging a capacitor", ro: "Circuitul RC: încărcarea unui condensator" },
    summary: {
      en: "A capacitor stores charge, and the resistor sets how fast it charges. Watch the current shrink as the voltage rises, find the time constant, and compute it in Python.",
      ro: "Un condensator stochează sarcină, iar rezistorul stabilește cât de repede se încarcă. Urmărește cum scade curentul pe măsură ce crește tensiunea, află constanta de timp și calculeaz-o în Python.",
    },
    minutes: 40,
    level: "beginner",
    emoji: "🔋",
    module: "circuits",
  },
  {
    slug: "passive-components",
    title: { en: "Passive components: resistor, capacitor, coil", ro: "Componente pasive: rezistor, condensator, bobină" },
    summary: {
      en: "What makes a component passive or active, then the three basic passive parts: how each one works, its unit and typical values, and where it is used.",
      ro: "Ce face o componentă să fie pasivă sau activă, apoi cele trei componente pasive de bază: cum funcționează fiecare, unitatea de măsură, valorile obișnuite și unde se folosește.",
    },
    minutes: 45,
    level: "beginner",
    emoji: "🧱",
    module: "components",
  },
  {
    slug: "active-components",
    title: { en: "Active components: diode, LED, transistor", ro: "Componente active: diodă, LED, tranzistor" },
    summary: {
      en: "Semiconductor parts that steer and control current: the diode, the LED, the bipolar transistor and the MOSFET. Watch a small current or voltage control a larger current.",
      ro: "Componente semiconductoare care dirijează și controlează curentul: dioda, LED-ul, tranzistorul bipolar și MOSFET-ul. Vezi cum un curent sau o tensiune mică controlează un curent mai mare.",
    },
    minutes: 40,
    level: "beginner",
    emoji: "🔺",
    module: "components",
  },
  {
    slug: "circuit-playground",
    title: { en: "Build your own circuits", ro: "Construiește-ți propriile circuite" },
    summary: {
      en: "A circuit builder in the browser: pick components, wire them together and watch the current flow through every part. Challenges guide you from a lamp to a transistor switch.",
      ro: "Un constructor de circuite în browser: alegi componente, le legi între ele și vezi curentul trecând prin fiecare piesă. Provocările te duc de la un bec la un tranzistor folosit ca întrerupător.",
    },
    minutes: 35,
    level: "beginner",
    emoji: "🛠️",
    module: "components",
  },
  {
    slug: "diode-rectifier",
    title: { en: "The diode and the rectifier", ro: "Dioda și redresorul" },
    summary: {
      en: "See charge carriers cross a PN junction, why current flows only one way, and how a diode turns alternating current into a pulsing direct current.",
      ro: "Vezi purtătorii de sarcină traversând o joncțiune PN, de ce curentul trece într-un singur sens și cum transformă o diodă curentul alternativ într-un curent continuu pulsatoriu.",
    },
    minutes: 40,
    level: "beginner",
    emoji: "🔽",
    module: "devices",
  },
];

// The lessons added later keep their summary, length, level and emoji next to their objectives and glossary words.
const added: RawLesson[] = addedLessons.map((l) => {
  const e = lessonExtras[l.slug];
  return { ...l, summary: e.summary, minutes: e.minutes, level: e.level, emoji: e.emoji };
});

const ORDER = [
  "what-is-electricity",
  "ohms-law",
  "kirchhoff-laws",
  "thevenin-norton",
  "rc-circuit",
  "rl-circuit",
  "ac-impedance",
  "passive-components",
  "active-components",
  "circuit-playground",
  "sensors-transducers",
  "relays-motors-speakers",
  "diode-rectifier",
  "zener-led",
  "bjt-transistor",
  "mos-transistor",
  "small-signal",
  "op-amp-ideal",
  "op-amp-amplifiers",
  "rc-filters-bode",
  "active-filters-oscillators",
  "boolean-logic",
  "combinational-blocks",
  "flip-flops",
  "counters-fsm",
  "microcontroller-intro",
  "mcu-peripherals",
  "signals-lti",
  "convolution",
  "fourier-series",
  "sampling-aliasing",
  "am-fm-modulation",
  "noise-snr",
  "digital-modulation",
  "link-budget",
];
const bySlug = new Map([...firstLessons, ...added].map((l) => [l.slug, l]));
const course: RawLesson[] = ORDER.map((s) => bySlug.get(s)).filter((l): l is RawLesson => !!l);

const lessonsRaw = course.map((l, i) => ({ ...l, week: i + 1 }));

export const lessonSlugs: string[] = course.map((l) => l.slug);

const localLesson = (l: (typeof lessonsRaw)[number], locale: Locale): Lesson => ({
  ...l,
  title: l.title[locale],
  summary: l.summary[locale],
});

export function getLessons(locale: Locale): Lesson[] {
  return lessonsRaw.map((l) => localLesson(l, locale));
}

export function getLesson(slug: string, locale: Locale): Lesson | undefined {
  const l = lessonsRaw.find((x) => x.slug === slug);
  return l ? localLesson(l, locale) : undefined;
}

export function lessonNumber(slug: string) {
  return course.findIndex((l) => l.slug === slug) + 1;
}

export function getNeighbours(slug: string, locale: Locale) {
  const all = getLessons(locale);
  const i = all.findIndex((l) => l.slug === slug);
  return {
    prev: i > 0 ? all[i - 1] : undefined,
    next: i >= 0 && i < all.length - 1 ? all[i + 1] : undefined,
  };
}

const localModule = (m: RawModule, locale: Locale): Module => ({
  ...m,
  title: m.title[locale],
  summary: m.summary[locale],
  planned: m.planned.map((p) => p[locale]),
});

export function getModules(locale: Locale): Module[] {
  return rawModules.map((m) => localModule(m, locale));
}

export function getModule(id: string, locale: Locale): Module | undefined {
  const m = rawModules.find((x) => x.id === id);
  return m ? localModule(m, locale) : undefined;
}
