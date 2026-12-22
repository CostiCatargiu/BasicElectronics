import type { LessonExtra } from "./types";

const extra: LessonExtra = {
  summary: {
    en: "Build the RC low-pass and high-pass filters, find their cut-off frequency f_c = 1/(2πRC), and read gain and phase on a Bode plot.",
    ro: "Construiește filtrele RC trece-jos și trece-sus, găsește frecvența lor de tăiere f_c = 1/(2πRC) și citește câștigul și faza pe o diagramă Bode.",
  },
  minutes: 45,
  level: "intermediate",
  emoji: "📉",
  objectives: [
    {
      en: "Compute the cut-off frequency, the gain and the phase of an RC low-pass and high-pass filter",
      ro: "Calculezi frecvența de tăiere, câștigul și faza unui filtru RC trece-jos și trece-sus",
    },
    {
      en: "Read a Bode plot: gain in dB, the −3 dB point, the slope of 20 dB per decade and the phase",
      ro: "Citești o diagramă Bode: câștigul în dB, punctul de −3 dB, panta de 20 dB pe decadă și faza",
    },
    {
      en: "Combine a high-pass and a low-pass into a band-pass filter and explain the loading between stages",
      ro: "Combini un trece-sus și un trece-jos într-un filtru trece-bandă și explici încărcarea dintre etaje",
    },
    {
      en: "Choose R and C for a real job, such as PWM smoothing, a coupling capacitor or an ADC input filter, and check the ripple, the loss and the settling time",
      ro: "Alegi R și C pentru o aplicație reală, cum ar fi netezirea PWM, un condensator de cuplaj sau filtrul de la intrarea unui ADC, și verifici ondulația, pierderea și timpul de stabilizare",
    },
  ],
  glossary: [
    {
      id: "transfer-function",
      term: { en: "Transfer function", ro: "Funcție de transfer" },
      definition: {
        en: "The ratio of the output to the input of a linear circuit as a function of frequency, H(jω). Its magnitude is the gain and its angle is the phase shift.",
        ro: "Raportul dintre ieșirea și intrarea unui circuit liniar în funcție de frecvență, H(jω). Modulul lui este câștigul, iar argumentul este defazajul.",
      },
    },
    {
      id: "low-pass-filter",
      term: { en: "Low-pass filter", ro: "Filtru trece-jos" },
      definition: {
        en: "A filter that passes frequencies below its cut-off frequency and attenuates those above it. The RC version takes the output across the capacitor.",
        ro: "Un filtru care lasă să treacă frecvențele de sub frecvența de tăiere și le atenuează pe cele de peste ea. Varianta RC ia ieșirea pe condensator.",
      },
    },
    {
      id: "high-pass-filter",
      term: { en: "High-pass filter", ro: "Filtru trece-sus" },
      definition: {
        en: "A filter that passes frequencies above its cut-off frequency and attenuates those below it. The RC version takes the output across the resistor.",
        ro: "Un filtru care lasă să treacă frecvențele de peste frecvența de tăiere și le atenuează pe cele de sub ea. Varianta RC ia ieșirea pe rezistor.",
      },
    },
    {
      id: "band-pass-filter",
      term: { en: "Band-pass filter", ro: "Filtru trece-bandă" },
      definition: {
        en: "A filter that passes a band of frequencies between a lower and an upper edge and attenuates the rest, for example a high-pass followed by a low-pass.",
        ro: "Un filtru care lasă să treacă o bandă de frecvențe între o margine de jos și una de sus și le atenuează pe celelalte, de exemplu un trece-sus urmat de un trece-jos.",
      },
    },
    {
      id: "cutoff-frequency",
      term: { en: "Cut-off frequency", ro: "Frecvență de tăiere" },
      definition: {
        en: "The frequency where the gain of a filter has fallen to 0.707 of its passband value, or −3 dB. For an RC filter it is f_c = 1/(2πRC).",
        ro: "Frecvența la care câștigul unui filtru a scăzut la 0,707 din valoarea din banda de trecere, adică −3 dB. Pentru un filtru RC este f_c = 1/(2πRC).",
      },
    },
    {
      id: "decibel",
      term: { en: "Decibel (dB)", ro: "Decibel (dB)" },
      definition: {
        en: "A log unit for a ratio. A voltage gain |H| is 20·log10|H| dB: 0.1 is −20 dB, 0.707 is −3 dB, 10 is +20 dB.",
        ro: "O unitate logaritmică pentru un raport. Un câștig în tensiune |H| înseamnă 20·log10|H| dB: 0,1 este −20 dB, 0,707 este −3 dB, 10 este +20 dB.",
      },
    },
    {
      id: "bode-plot",
      term: { en: "Bode plot", ro: "Diagramă Bode" },
      definition: {
        en: "Two graphs of a transfer function against frequency on a log axis: the gain in dB and the phase in degrees.",
        ro: "Două grafice ale unei funcții de transfer în funcție de frecvență, pe o axă logaritmică: câștigul în dB și faza în grade.",
      },
    },
    {
      id: "decade",
      term: { en: "Decade", ro: "Decadă" },
      definition: {
        en: "A factor of 10 in frequency, for example from 1 kHz to 10 kHz. Filter slopes are given in dB per decade.",
        ro: "Un factor de 10 în frecvență, de exemplu de la 1 kHz la 10 kHz. Pantele filtrelor se dau în dB pe decadă.",
      },
    },
  ],
};

export default extra;
