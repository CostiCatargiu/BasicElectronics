import type { LessonExtra } from "./types";

const extra: LessonExtra = {
  summary: {
    en: "The golden rules give the gain of the inverting amplifier, −Rf / Rin, and of the non-inverting one, 1 + Rf / Rg. From them come the summing and difference amplifiers and the integrator, all limited by the rails and the gain-bandwidth product.",
    ro: "Regulile de aur dau amplificarea inversorului, −Rf / Rin, și a neinversorului, 1 + Rf / Rg. Din ele se construiesc sumatorul, amplificatorul diferențial și integratorul, toate limitate de alimentare și de produsul amplificare-bandă.",
  },
  minutes: 45,
  level: "intermediate",
  emoji: "🎚️",
  objectives: [
    {
      en: "Derive the gain and the input resistance of the inverting and non-inverting amplifiers from the two golden rules.",
      ro: "Deduci amplificarea și rezistența de intrare ale amplificatoarelor inversor și neinversor din cele două reguli de aur.",
    },
    {
      en: "Design a summing amplifier for an audio mixer and a difference amplifier for a current shunt.",
      ro: "Proiectezi un sumator pentru un mixer audio și un amplificator diferențial pentru un șunt de curent.",
    },
    {
      en: "Predict when the output clips at the rails and how much bandwidth is left at a given gain.",
      ro: "Prevezi când ieșirea este limitată de tensiunile de alimentare și câtă bandă rămâne la o amplificare dată.",
    },
  ],
  glossary: [
    {
      id: "inverting-amplifier",
      term: { en: "Inverting amplifier", ro: "Amplificator inversor" },
      definition: {
        en: "An op-amp circuit with the signal through Rin into the inverting input and Rf from the output back to it. Its gain is −Rf / Rin.",
        ro: "Un circuit cu amplificator operațional în care semnalul intră prin Rin în intrarea inversoare, iar Rf aduce ieșirea înapoi la ea. Amplificarea este −Rf / Rin.",
      },
    },
    {
      id: "virtual-ground",
      term: { en: "Virtual ground", ro: "Masă virtuală" },
      definition: {
        en: "The inverting input of an inverting amplifier: held at 0 V by the feedback, although it is not connected to ground.",
        ro: "Intrarea inversoare a unui amplificator inversor: ținută la 0 V de reacție, deși nu este legată la masă.",
      },
    },
    {
      id: "non-inverting-amplifier",
      term: { en: "Non-inverting amplifier", ro: "Amplificator neinversor" },
      definition: {
        en: "An op-amp circuit with the signal into the + input and a divider Rf, Rg from the output to the − input. Its gain is 1 + Rf / Rg, in phase.",
        ro: "Un circuit cu amplificator operațional în care semnalul intră pe intrarea +, iar un divizor Rf, Rg duce ieșirea la intrarea −. Amplificarea este 1 + Rf / Rg, în fază.",
      },
    },
    {
      id: "summing-amplifier",
      term: { en: "Summing amplifier", ro: "Sumator" },
      definition: {
        en: "An inverting amplifier with several input resistors into the virtual ground. The output is −Rf times the sum of the input currents.",
        ro: "Un amplificator inversor cu mai multe rezistoare de intrare spre masa virtuală. Ieșirea este −Rf înmulțit cu suma curenților de intrare.",
      },
    },
    {
      id: "difference-amplifier",
      term: { en: "Difference amplifier", ro: "Amplificator diferențial" },
      definition: {
        en: "An op-amp with four resistors whose output is (R2 / R1)(v2 − v1). It amplifies the difference and rejects the voltage common to both inputs.",
        ro: "Un amplificator operațional cu patru rezistoare a cărui ieșire este (R2 / R1)(v2 − v1). Amplifică diferența și respinge tensiunea comună celor două intrări.",
      },
    },
    {
      id: "common-mode-voltage",
      term: { en: "Common-mode voltage", ro: "Tensiune de mod comun" },
      definition: {
        en: "The part of two input voltages that they share, their average. A good difference amplifier passes almost none of it to the output.",
        ro: "Partea pe care două tensiuni de intrare o au în comun, media lor. Un amplificator diferențial bun nu transmite aproape nimic din ea la ieșire.",
      },
    },
    {
      id: "op-amp-integrator",
      term: { en: "Integrator", ro: "Integrator" },
      definition: {
        en: "An inverting amplifier with a capacitor as feedback. Its output is −1/(RC) times the integral of the input, so a steady input gives a ramp.",
        ro: "Un amplificator inversor cu un condensator în reacție. Ieșirea este −1/(RC) înmulțit cu integrala intrării, deci o intrare constantă dă o rampă.",
      },
    },
    {
      id: "output-clipping",
      term: { en: "Clipping", ro: "Limitare (clipping)" },
      definition: {
        en: "When an amplifier's output would need more than the supply, it stops at the rail and the tops of the waveform are cut flat.",
        ro: "Când ieșirea unui amplificator ar avea nevoie de mai mult decât alimentarea, se oprește la limită, iar vârfurile formei de undă sunt tăiate drept.",
      },
    },
  ],
};

export default extra;
