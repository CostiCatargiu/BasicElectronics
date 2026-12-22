import type { LessonExtra } from "./types";

const extra: LessonExtra = {
  summary: {
    en: "How an LTI system builds its output from shifted, scaled copies of its impulse response. Compute the convolution sum by flip, shift, multiply and sum, then the integral for the RC circuit.",
    ro: "Cum construiește un sistem LTI ieșirea din copii deplasate și scalate ale răspunsului la impuls. Calculezi suma de convoluție prin oglindire, deplasare, înmulțire și adunare, apoi integrala pentru circuitul RC.",
  },
  minutes: 40,
  level: "intermediate",
  emoji: "🌀",
  objectives: [
    {
      en: "Explain why the output of an LTI system is the convolution of the input with the impulse response",
      ro: "Explici de ce ieșirea unui sistem LTI este convoluția intrării cu răspunsul la impuls",
    },
    {
      en: "Compute a discrete convolution by hand with flip, shift, multiply and sum",
      ro: "Calculezi de mână o convoluție discretă prin oglindire, deplasare, înmulțire și adunare",
    },
    {
      en: "Use the convolution integral and np.convolve to find the RC response to a pulse",
      ro: "Folosești integrala de convoluție și np.convolve ca să găsești răspunsul circuitului RC la un impuls dreptunghiular",
    },
    {
      en: "Combine systems in cascade and in parallel, and estimate the cost of a direct convolution on a microcontroller",
      ro: "Combini sisteme în cascadă și în paralel și estimezi costul unei convoluții directe pe un microcontroler",
    },
  ],
  glossary: [
    {
      id: "convolution",
      term: { en: "Convolution", ro: "Convoluție" },
      definition: {
        en: "The operation x * h that gives the output of an LTI system: each input sample adds a copy of h, scaled by the sample and shifted to its time.",
        ro: "Operația x * h care dă ieșirea unui sistem LTI: fiecare eșantion de intrare adaugă o copie a lui h, scalată cu eșantionul și deplasată la momentul lui.",
      },
    },
    {
      id: "convolution-sum",
      term: { en: "Convolution sum", ro: "Sumă de convoluție" },
      definition: {
        en: "The discrete form y[n] = Σ x[k] h[n − k]. For one n: flip h, shift it by n, multiply by x and add the products.",
        ro: "Forma discretă y[n] = Σ x[k] h[n − k]. Pentru un n: oglindești h, îl deplasezi cu n, îl înmulțești cu x și aduni produsele.",
      },
    },
    {
      id: "convolution-integral",
      term: { en: "Convolution integral", ro: "Integrală de convoluție" },
      definition: {
        en: "The continuous form y(t) = ∫ x(λ) h(t − λ) dλ. It takes the area of the product instead of a sum.",
        ro: "Forma continuă y(t) = ∫ x(λ) h(t − λ) dλ. Ia aria produsului în loc de o sumă.",
      },
    },
    {
      id: "sifting-property",
      term: { en: "Sifting property", ro: "Proprietatea de selecție" },
      definition: {
        en: "Any signal is a sum of scaled, shifted impulses: x[n] = Σ x[k] δ[n − k]. The impulse δ[n − k] picks out the sample x[k].",
        ro: "Orice semnal este o sumă de impulsuri scalate și deplasate: x[n] = Σ x[k] δ[n − k]. Impulsul δ[n − k] alege eșantionul x[k].",
      },
    },
    {
      id: "moving-average",
      term: { en: "Moving average", ro: "Medie mobilă" },
      definition: {
        en: "A filter whose output is the mean of the last M input samples. Its impulse response is 1/M for n = 0 to M − 1.",
        ro: "Un filtru a cărui ieșire este media ultimelor M eșantioane de intrare. Răspunsul lui la impuls este 1/M pentru n = 0 până la M − 1.",
      },
    },
  ],
};

export default extra;
