import type { LessonExtra } from "./types";

const extra: LessonExtra = {
  summary: {
    en: "An op-amp multiplies the difference between its inputs by about 100 000. Negative feedback turns it into an amplifier whose gain two resistors set, and two simple rules solve its circuits.",
    ro: "Un amplificator operațional înmulțește diferența dintre intrări cu circa 100 000. Reacția negativă îl transformă într-un amplificator a cărui amplificare o stabilesc două rezistoare, iar două reguli simple îi rezolvă circuitele.",
  },
  minutes: 40,
  level: "intermediate",
  emoji: "🔺",
  objectives: [
    {
      en: "Explain why an op-amp without feedback works as a comparator and drives its output to a supply rail.",
      ro: "Explici de ce un amplificator operațional fără reacție lucrează ca un comparator și își duce ieșirea la o limită de alimentare.",
    },
    {
      en: "Derive the closed-loop gain A / (1 + Aβ) and show why it tends to 1/β.",
      ro: "Deduci amplificarea în buclă închisă A / (1 + Aβ) și arăți de ce tinde spre 1/β.",
    },
    {
      en: "Apply the virtual short and the zero input current to the voltage follower, and estimate the limits set by the rails, the gain-bandwidth product and the slew rate.",
      ro: "Aplici scurtcircuitul virtual și curentul de intrare nul la repetorul de tensiune și estimezi limitele date de alimentare, de produsul amplificare-bandă și de viteza de variație.",
    },
  ],
  glossary: [
    {
      id: "open-loop-gain",
      term: { en: "Open-loop gain", ro: "Amplificare în buclă deschisă" },
      definition: {
        en: "The gain A of an op-amp with no feedback: the output divided by the difference between the inputs. Typically 100 000 to 1 000 000 at low frequency.",
        ro: "Amplificarea A a unui amplificator operațional fără reacție: ieșirea împărțită la diferența dintre intrări. De obicei între 100 000 și 1 000 000 la frecvențe joase.",
      },
    },
    {
      id: "voltage-comparator",
      term: { en: "Comparator", ro: "Comparator" },
      definition: {
        en: "A circuit, often an op-amp without feedback, whose output goes to the positive rail when the + input is higher and to the negative rail when it is lower.",
        ro: "Un circuit, adesea un amplificator operațional fără reacție, a cărui ieșire trece la limita pozitivă când intrarea + este mai sus și la limita negativă când este mai jos.",
      },
    },
    {
      id: "negative-feedback",
      term: { en: "Negative feedback", ro: "Reacție negativă" },
      definition: {
        en: "Feeding a fraction β of the output back so that it opposes the input. It lowers the gain to about 1/β and makes it almost independent of the amplifier's own gain A.",
        ro: "Aducerea înapoi a unei fracțiuni β din ieșire astfel încât să se opună intrării. Scade amplificarea la circa 1/β și o face aproape independentă de amplificarea proprie A a amplificatorului.",
      },
    },
    {
      id: "closed-loop-gain",
      term: { en: "Closed-loop gain", ro: "Amplificare în buclă închisă" },
      definition: {
        en: "The gain of an amplifier with its feedback connected: G = A / (1 + Aβ), close to 1/β when the loop gain Aβ is large.",
        ro: "Amplificarea unui amplificator cu reacția conectată: G = A / (1 + Aβ), apropiată de 1/β când amplificarea pe buclă Aβ este mare.",
      },
    },
    {
      id: "virtual-short",
      term: { en: "Virtual short", ro: "Scurtcircuit virtual" },
      definition: {
        en: "With negative feedback, the two inputs of an op-amp sit at the same voltage, to within microvolts, although no wire connects them.",
        ro: "Cu reacție negativă, cele două intrări ale unui amplificator operațional au aceeași tensiune, cu o abatere de microvolți, deși niciun fir nu le leagă.",
      },
    },
    {
      id: "voltage-follower",
      term: { en: "Voltage follower", ro: "Repetor de tensiune" },
      definition: {
        en: "An op-amp with its output wired to its inverting input. The gain is 1, the input takes almost no current, and the output can drive a load.",
        ro: "Un amplificator operațional cu ieșirea legată la intrarea inversoare. Amplificarea este 1, intrarea aproape nu absoarbe curent, iar ieșirea poate comanda o sarcină.",
      },
    },
    {
      id: "gain-bandwidth",
      term: { en: "Gain-bandwidth product", ro: "Produs amplificare-bandă" },
      definition: {
        en: "For an op-amp, the gain times the frequency stays about constant, for example 1 MHz. A closed-loop gain of 10 then works up to about 100 kHz.",
        ro: "La un amplificator operațional, amplificarea înmulțită cu frecvența rămâne aproximativ constantă, de exemplu 1 MHz. O amplificare în buclă închisă de 10 funcționează atunci până la circa 100 kHz.",
      },
    },
    {
      id: "slew-rate",
      term: { en: "Slew rate", ro: "Viteză de variație (slew rate)" },
      definition: {
        en: "The fastest the output of an op-amp can change, in volts per microsecond. A sine of peak Vp and frequency f needs 2πf·Vp.",
        ro: "Cea mai mare viteză cu care se poate schimba ieșirea unui amplificator operațional, în volți pe microsecundă. O sinusoidă cu vârful Vp și frecvența f cere 2πf·Vp.",
      },
    },
  ],
};

export default extra;
