import type { LessonExtra } from "./types";

const extra: LessonExtra = {
  summary: {
    en: "Add an op-amp to RC filters for gain and steeper Sallen-Key edges, then turn feedback into oscillation with the Wien bridge, the relaxation oscillator and the 555.",
    ro: "Adaugă un amplificator operațional filtrelor RC pentru amplificare și pante Sallen-Key mai abrupte, apoi transformă reacția în oscilație cu puntea Wien, oscilatorul de relaxare și circuitul 555.",
  },
  minutes: 45,
  level: "intermediate",
  emoji: "〰️",
  objectives: [
    {
      en: "Design a unity-gain Sallen-Key low-pass for a given frequency and Q, and compare it with first-order filters",
      ro: "Proiectezi un filtru Sallen-Key trece-jos cu amplificare unitară pentru o frecvență și un Q date și îl compari cu filtrele de ordinul 1",
    },
    {
      en: "Apply the Barkhausen criterion to explain why a Wien-bridge oscillator needs a gain of 3",
      ro: "Aplici condiția Barkhausen ca să explici de ce un oscilator cu punte Wien are nevoie de amplificarea 3",
    },
    {
      en: "Calculate the period of an op-amp relaxation oscillator and of a 555 astable circuit",
      ro: "Calculezi perioada unui oscilator de relaxare cu amplificator operațional și a unui circuit 555 astabil",
    },
    {
      en: "Pick standard part values for a real filter or oscillator and estimate the error that the values and the tolerances bring",
      ro: "Alegi valori standard de componente pentru un filtru sau un oscilator real și estimezi eroarea pe care o aduc valorile și toleranțele",
    },
  ],
  glossary: [
    {
      id: "active-filter",
      term: { en: "Active filter", ro: "Filtru activ" },
      definition: {
        en: "A filter built from an op-amp, resistors and capacitors. It can have gain above 1, a low output impedance and a second-order response without inductors.",
        ro: "Un filtru construit dintr-un amplificator operațional, rezistoare și condensatoare. Poate avea amplificare peste 1, impedanță de ieșire mică și răspuns de ordinul 2 fără bobine.",
      },
    },
    {
      id: "quality-factor",
      term: { en: "Quality factor (Q)", ro: "Factor de calitate (Q)" },
      definition: {
        en: "A number that sets the shape of a second-order response near f₀. For a second-order low-pass the gain at f₀ equals Q: 0.5 is soft, 0.707 is flat, above 0.707 there is a peak.",
        ro: "Un număr care stabilește forma unui răspuns de ordinul 2 în jurul lui f₀. La un trece-jos de ordinul 2, amplificarea la f₀ este egală cu Q: 0,5 este moale, 0,707 este plat, peste 0,707 apare un vârf.",
      },
    },
    {
      id: "sallen-key-filter",
      term: { en: "Sallen-Key filter", ro: "Filtru Sallen-Key" },
      definition: {
        en: "A second-order active filter with two resistors, two capacitors and an op-amp, published in 1955. The capacitor to the output gives the positive feedback that sharpens the knee.",
        ro: "Un filtru activ de ordinul 2 cu două rezistoare, două condensatoare și un amplificator operațional, publicat în 1955. Condensatorul legat la ieșire dă reacția pozitivă care ascute cotul.",
      },
    },
    {
      id: "butterworth-response",
      term: { en: "Butterworth response", ro: "Răspuns Butterworth" },
      definition: {
        en: "The filter response with the flattest passband. A second-order Butterworth filter has Q = 0.707 and is at −3 dB at its cut-off frequency.",
        ro: "Răspunsul de filtru cu banda de trecere cea mai plată. Un filtru Butterworth de ordinul 2 are Q = 0,707 și este la −3 dB la frecvența de tăiere.",
      },
    },
    {
      id: "barkhausen-criterion",
      term: { en: "Barkhausen criterion", ro: "Condiția Barkhausen" },
      definition: {
        en: "The condition for steady oscillation: the loop gain Aβ is 1 in magnitude with a phase of 0° (or 360°) at the oscillation frequency.",
        ro: "Condiția pentru o oscilație stabilă: amplificarea pe buclă Aβ are modulul 1 și faza 0° (sau 360°) la frecvența de oscilație.",
      },
    },
    {
      id: "wien-bridge-oscillator",
      term: { en: "Wien-bridge oscillator", ro: "Oscilator cu punte Wien" },
      definition: {
        en: "A sine-wave oscillator whose feedback network is a series RC and a parallel RC. It oscillates at f₀ = 1/(2πRC), where the network passes 1/3, so the amplifier needs a gain of 3.",
        ro: "Un oscilator sinusoidal a cărui rețea de reacție este un grup RC serie și un grup RC paralel. Oscilează la f₀ = 1/(2πRC), unde rețeaua lasă să treacă 1/3, deci amplificatorul are nevoie de amplificarea 3.",
      },
    },
    {
      id: "relaxation-oscillator",
      term: { en: "Relaxation oscillator", ro: "Oscilator de relaxare" },
      definition: {
        en: "An oscillator that charges a capacitor up to a threshold and then switches, giving a square or sawtooth wave. The RC and the thresholds set the period.",
        ro: "Un oscilator care încarcă un condensator până la un prag și apoi comută, dând un semnal dreptunghiular sau dinte de fierăstrău. Grupul RC și pragurile stabilesc perioada.",
      },
    },
    {
      id: "schmitt-trigger",
      term: { en: "Schmitt trigger", ro: "Trigger Schmitt" },
      definition: {
        en: "A comparator with positive feedback, so it has two thresholds: it switches up at the higher one and down at the lower one. The gap between them is the hysteresis.",
        ro: "Un comparator cu reacție pozitivă, care are deci două praguri: comută în sus la cel mai înalt și în jos la cel mai coborât. Distanța dintre ele este histerezisul.",
      },
    },
  ],
};

export default extra;
