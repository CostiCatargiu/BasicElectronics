import type { LessonExtra } from "./types";

const extra: LessonExtra = {
  summary: {
    en: "Continuous and discrete signals, the step and the impulse, energy and power, and the tests that decide whether a system is linear, time-invariant, causal and stable. The RC circuit becomes your first LTI system.",
    ro: "Semnale continue și discrete, treapta și impulsul, energie și putere, și testele care decid dacă un sistem este liniar, invariant în timp, cauzal și stabil. Circuitul RC devine primul tău sistem LTI.",
  },
  minutes: 40,
  level: "intermediate",
  emoji: "📈",
  objectives: [
    {
      en: "Describe continuous and discrete signals, compute their energy or power, and shift, scale and reverse them",
      ro: "Descrii semnale continue și discrete, le calculezi energia sau puterea și le deplasezi, scalezi și inversezi",
    },
    {
      en: "Test whether a system is linear, time-invariant, causal and stable",
      ro: "Verifici dacă un sistem este liniar, invariant în timp, cauzal și stabil",
    },
    {
      en: "Explain why the impulse response describes an LTI system, and read causality and stability from it",
      ro: "Explici de ce răspunsul la impuls descrie un sistem LTI și citești din el cauzalitatea și stabilitatea",
    },
    {
      en: "Find the impulse and step response of the RC circuit and of its sampled version, and use them on real circuits",
      ro: "Găsești răspunsul la impuls și la treaptă al circuitului RC și al variantei lui eșantionate și le folosești pe circuite reale",
    },
  ],
  glossary: [
    {
      id: "discrete-time-signal",
      term: { en: "Discrete-time signal", ro: "Semnal în timp discret" },
      definition: {
        en: "A signal x[n] that has a value only at whole-number indices n, often samples x(nTs) of a continuous signal taken every Ts seconds.",
        ro: "Un semnal x[n] care are valori doar pentru indici întregi n, adesea eșantioane x(nTs) ale unui semnal continuu luate la fiecare Ts secunde.",
      },
    },
    {
      id: "unit-step",
      term: { en: "Unit step", ro: "Treaptă unitate" },
      definition: {
        en: "The signal u(t) that is 0 before t = 0 and 1 after it. It models a switch closing at t = 0.",
        ro: "Semnalul u(t), egal cu 0 înainte de t = 0 și cu 1 după. Modelează un întrerupător care se închide la t = 0.",
      },
    },
    {
      id: "unit-impulse",
      term: { en: "Unit impulse", ro: "Impuls unitate" },
      definition: {
        en: "In discrete time, δ[n] is 1 at n = 0 and 0 elsewhere. In continuous time, δ(t) is an infinitely short pulse with area 1.",
        ro: "În timp discret, δ[n] este 1 la n = 0 și 0 în rest. În timp continuu, δ(t) este un impuls infinit de scurt, cu aria 1.",
      },
    },
    {
      id: "lti-system",
      term: { en: "LTI system", ro: "Sistem LTI" },
      definition: {
        en: "A linear time-invariant system: it obeys superposition, and a delayed input gives the same output, delayed. Its impulse response describes it completely.",
        ro: "Un sistem liniar invariant în timp: respectă superpoziția, iar o intrare întârziată dă aceeași ieșire, întârziată. Răspunsul la impuls îl descrie complet.",
      },
    },
    {
      id: "causal-system",
      term: { en: "Causal system", ro: "Sistem cauzal" },
      definition: {
        en: "A system whose output depends only on the present and past input. An LTI system is causal when h[n] = 0 for n less than 0.",
        ro: "Un sistem a cărui ieșire depinde doar de intrarea prezentă și de cea trecută. Un sistem LTI este cauzal când h[n] = 0 pentru n mai mic decât 0.",
      },
    },
    {
      id: "bibo-stability",
      term: { en: "BIBO stability", ro: "Stabilitate BIBO" },
      definition: {
        en: "Bounded input, bounded output: every input that stays within limits gives an output that stays within limits. An LTI system has it when the sum of |h[n]| is finite.",
        ro: "Intrare mărginită, ieșire mărginită: orice intrare care rămâne între limite dă o ieșire care rămâne între limite. Un sistem LTI o are când suma valorilor |h[n]| este finită.",
      },
    },
    {
      id: "impulse-response",
      term: { en: "Impulse response", ro: "Răspuns la impuls" },
      definition: {
        en: "The output h of an LTI system when the input is the unit impulse. From it you can compute the output for any input.",
        ro: "Ieșirea h a unui sistem LTI când intrarea este impulsul unitate. Din ea se poate calcula ieșirea pentru orice intrare.",
      },
    },
    {
      id: "step-response",
      term: { en: "Step response", ro: "Răspuns la treaptă" },
      definition: {
        en: "The output of a system when the input is the unit step. For an LTI system it is the running sum, or integral, of the impulse response.",
        ro: "Ieșirea unui sistem când intrarea este treapta unitate. Pentru un sistem LTI este suma cumulată, sau integrala, răspunsului la impuls.",
      },
    },
  ],
};

export default extra;
