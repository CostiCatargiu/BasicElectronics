import type { LessonExtra } from "./types";

const extra: LessonExtra = {
  summary: {
    en: "Two gates that feed each other store one bit. The lesson covers the SR latch, the edge-triggered D flip-flop, setup and hold time, JK and T flip-flops and shift registers.",
    ro: "Două porți legate în reacție stochează un bit. Lecția prezintă latch-ul SR, bistabilul D comandat pe front, timpii de setup și hold, bistabilele JK și T și registrele de deplasare.",
  },
  minutes: 40,
  level: "intermediate",
  emoji: "🔂",
  objectives: [
    {
      en: "Explain how feedback in an SR latch stores a bit, and why S = R = 1 is not allowed",
      ro: "Explici cum reacția dintr-un latch SR stochează un bit și de ce S = R = 1 este interzis",
    },
    {
      en: "Tell a transparent D latch from an edge-triggered D flip-flop on a timing diagram, and compute the maximum clock frequency from setup time and delays",
      ro: "Deosebești pe o diagramă de timp un latch D transparent de un bistabil D comandat pe front și calculezi frecvența maximă de ceas din timpul de setup și din întârzieri",
    },
    {
      en: "Use the JK and T equations, and build a divide-by-2 and a debouncer from real chips",
      ro: "Folosești ecuațiile bistabilelor JK și T și construiești un divizor cu 2 și un circuit antivibrații din circuite integrate reale",
    },
    {
      en: "Size a shift-register LED driver and a UART receiver, and simulate a shift register in Python",
      ro: "Dimensionezi o comandă de LED-uri cu registru de deplasare și un receptor UART și simulezi un registru de deplasare în Python",
    },
  ],
  glossary: [
    {
      id: "latch",
      term: { en: "Latch", ro: "Latch" },
      definition: {
        en: "A one-bit memory built from gates with feedback. An SR latch is set by S and reset by R; a D latch copies D while its enable input is 1.",
        ro: "Memorie de un bit construită din porți cu reacție. Un latch SR se setează cu S și se resetează cu R; un latch D copiază D cât timp intrarea de validare este 1.",
      },
    },
    {
      id: "clock-signal",
      term: { en: "Clock signal", ro: "Semnal de ceas" },
      definition: {
        en: "A square wave with a fixed frequency that tells all the flip-flops of a digital circuit when to update, usually on its rising edge.",
        ro: "Semnal dreptunghiular cu frecvență fixă care le spune tuturor bistabilelor unui circuit digital când să se actualizeze, de obicei pe frontul crescător.",
      },
    },
    {
      id: "flip-flop",
      term: { en: "Flip-flop", ro: "Bistabil" },
      definition: {
        en: "A one-bit memory that changes only at a clock edge. A D flip-flop stores the value D has at the rising edge of the clock.",
        ro: "Memorie de un bit care se schimbă doar pe un front de ceas. Un bistabil D memorează valoarea pe care D o are pe frontul crescător al ceasului.",
      },
    },
    {
      id: "edge-triggered",
      term: { en: "Edge-triggered", ro: "Comandat pe front" },
      definition: {
        en: "Reacting only at the instant the clock changes, for example from 0 to 1, and ignoring the inputs the rest of the time.",
        ro: "Care reacționează doar în momentul în care ceasul se schimbă, de exemplu din 0 în 1, și ignoră intrările în restul timpului.",
      },
    },
    {
      id: "setup-hold-time",
      term: { en: "Setup and hold time", ro: "Timp de setup și de hold" },
      definition: {
        en: "How long the data input of a flip-flop must stay steady before (setup) and after (hold) the clock edge for the value to be stored reliably.",
        ro: "Cât timp trebuie să rămână stabilă intrarea de date a unui bistabil înainte (setup) și după (hold) frontul de ceas, ca valoarea să fie memorată sigur.",
      },
    },
    {
      id: "register",
      term: { en: "Register", ro: "Registru" },
      definition: {
        en: "A group of flip-flops with a common clock that stores a word of several bits, for example 8 bits for a byte.",
        ro: "Grup de bistabile cu ceas comun care stochează un cuvânt de mai mulți biți, de exemplu 8 biți pentru un octet.",
      },
    },
    {
      id: "shift-register",
      term: { en: "Shift register", ro: "Registru de deplasare" },
      definition: {
        en: "A chain of flip-flops where each one takes the value of the one before it on every clock edge, so the bits move one place per clock.",
        ro: "Lanț de bistabile în care fiecare preia valoarea celui dinaintea lui la fiecare front de ceas, deci biții se mută cu o poziție pe tact.",
      },
    },
  ],
};

export default extra;
