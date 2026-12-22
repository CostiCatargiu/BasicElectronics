import type { LessonExtra } from "./types";

const extra: LessonExtra = {
  summary: {
    en: "A coil holds back changes of current. Watch the current climb with the time constant L / R, find the energy stored in the magnetic field, and see why switching a coil off needs a flyback diode.",
    ro: "O bobină frânează schimbările curentului. Urmărește cum crește curentul cu constanta de timp L / R, află energia stocată în câmpul magnetic și vezi de ce deconectarea unei bobine are nevoie de o diodă de descărcare.",
  },
  minutes: 40,
  level: "intermediate",
  emoji: "🌀",
  objectives: [
    {
      en: "Use v = L · di/dt to explain why the current in a coil cannot jump",
      ro: "Folosești v = L · di/dt ca să explici de ce curentul printr-o bobină nu poate face salturi",
    },
    {
      en: "Compute the time constant τ = L / R and the current i(t) after a coil is switched on",
      ro: "Calculezi constanta de timp τ = L / R și curentul i(t) după conectarea unei bobine",
    },
    {
      en: "Find the energy 1/2 · L · I² stored in a coil and choose a flyback diode to absorb it at switch-off",
      ro: "Afli energia 1/2 · L · I² stocată într-o bobină și alegi o diodă de descărcare care s-o preia la deconectare",
    },
    {
      en: "Estimate the voltage kick at switch-off and the release time of a relay with a diode or a Zener clamp",
      ro: "Estimezi supratensiunea de deconectare și timpul de revenire al unui releu cu diodă sau cu limitare Zener",
    },
  ],
  glossary: [
    {
      id: "self-induction",
      term: { en: "Self-induction", ro: "Autoinducție" },
      definition: {
        en: "A changing current in a coil changes its magnetic field, and that induces a voltage in the same coil that opposes the change: v = L · di/dt.",
        ro: "Un curent variabil printr-o bobină îi schimbă câmpul magnetic, iar acesta induce în aceeași bobină o tensiune care se opune schimbării: v = L · di/dt.",
      },
    },
    {
      id: "rl-time-constant",
      term: { en: "Time constant of an RL circuit", ro: "Constanta de timp a unui circuit RL" },
      definition: {
        en: "τ = L / R. After one τ the current in a coil switched on through R has reached 63 % of V / R, and after 5 τ it is within 1 %.",
        ro: "τ = L / R. După un τ, curentul printr-o bobină conectată prin R a ajuns la 63 % din V / R, iar după 5 τ este la mai puțin de 1 % de această valoare.",
      },
    },
    {
      id: "magnetic-energy",
      term: { en: "Energy in a coil", ro: "Energia unei bobine" },
      definition: {
        en: "The energy stored in the magnetic field of a coil that carries a current I: W = 1/2 · L · I². The coil gives it back when the current falls.",
        ro: "Energia stocată în câmpul magnetic al unei bobine parcurse de curentul I: W = 1/2 · L · I². Bobina o cedează înapoi când curentul scade.",
      },
    },
    {
      id: "inductive-kick",
      term: { en: "Inductive kick", ro: "Supratensiune de deconectare" },
      definition: {
        en: "The large voltage spike, of reversed polarity, that a coil makes when its current is cut off quickly. It can reach hundreds or thousands of volts.",
        ro: "Vârful mare de tensiune, cu polaritate inversată, pe care îl produce o bobină când curentul ei este întrerupt brusc. Poate ajunge la sute sau mii de volți.",
      },
    },
  ],
};

export default extra;
