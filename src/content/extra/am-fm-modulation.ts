import type { LessonExtra } from "./types";

const extra: LessonExtra = {
  summary: {
    en: "Why a message rides on a carrier, how AM and FM put it there, what their spectra look like, and why FM radio sounds cleaner but needs 20 times the bandwidth.",
    ro: "De ce un mesaj călătorește pe o purtătoare, cum îl pun acolo AM și FM, cum arată spectrele lor și de ce radioul FM sună mai curat, dar are nevoie de 20 de ori mai multă bandă.",
  },
  minutes: 45,
  level: "intermediate",
  emoji: "📻",
  objectives: [
    {
      en: "Explain why a message is moved onto a carrier, with the antenna size and the sharing of the spectrum",
      ro: "Explici de ce un mesaj este mutat pe o purtătoare, cu dimensiunea antenei și împărțirea spectrului",
    },
    {
      en: "Read the modulation index from an oscilloscope and compute the bandwidth, the sideband power and the efficiency of an AM signal",
      ro: "Citești indicele de modulație pe osciloscop și calculezi banda, puterea benzilor laterale și randamentul unui semnal AM",
    },
    {
      en: "Choose R and C for an envelope detector from the carrier and the highest audio frequency",
      ro: "Alegi R și C pentru un detector de anvelopă din frecvența purtătoarei și cea mai înaltă frecvență audio",
    },
    {
      en: "Find the deviation, the modulation index and the Carson bandwidth of an FM signal and check its spectrum in Python",
      ro: "Afli deviația, indicele de modulație și banda Carson ale unui semnal FM și îi verifici spectrul în Python",
    },
  ],
  glossary: [
    {
      id: "carrier",
      term: { en: "Carrier", ro: "Purtătoare" },
      definition: {
        en: "A high-frequency sine whose amplitude, frequency or phase is changed to carry a message.",
        ro: "O sinusoidă de frecvență mare căreia i se schimbă amplitudinea, frecvența sau faza ca să ducă un mesaj.",
      },
    },
    {
      id: "modulation",
      term: { en: "Modulation", ro: "Modulație" },
      definition: {
        en: "Changing one property of a carrier, such as its amplitude or its frequency, in step with a message.",
        ro: "Schimbarea unei mărimi a purtătoarei, de exemplu amplitudinea sau frecvența, în ritmul unui mesaj.",
      },
    },
    {
      id: "envelope",
      term: { en: "Envelope", ro: "Anvelopă" },
      definition: {
        en: "The slow curve that joins the peaks of a modulated carrier. In AM it has the shape of the message.",
        ro: "Curba lentă care unește vârfurile unei purtătoare modulate. În AM are forma mesajului.",
      },
    },
    {
      id: "modulation-index",
      term: { en: "Modulation index", ro: "Indice de modulație" },
      definition: {
        en: "How strongly the message changes the carrier. In AM, m is the relative swing of the envelope and should stay at most 1. In FM, β = Δf / fm.",
        ro: "Cât de puternic schimbă mesajul purtătoarea. În AM, m este variația relativă a anvelopei și trebuie să rămână cel mult 1. În FM, β = Δf / fm.",
      },
    },
    {
      id: "sideband",
      term: { en: "Sideband", ro: "Bandă laterală" },
      definition: {
        en: "The copy of the message spectrum that modulation places just above or just below the carrier frequency.",
        ro: "Copia spectrului mesajului pe care modulația o așază imediat deasupra sau dedesubtul frecvenței purtătoare.",
      },
    },
    {
      id: "envelope-detector",
      term: { en: "Envelope detector", ro: "Detector de anvelopă" },
      definition: {
        en: "A diode followed by a parallel RC that follows the peaks of an AM carrier and so recovers the message.",
        ro: "O diodă urmată de un grup RC paralel, care urmărește vârfurile unei purtătoare AM și astfel recuperează mesajul.",
      },
    },
    {
      id: "frequency-deviation",
      term: { en: "Frequency deviation", ro: "Deviație de frecvență" },
      definition: {
        en: "In FM, the largest change of the carrier frequency from its rest value, set by the amplitude of the message. Broadcast FM uses 75 kHz.",
        ro: "În FM, cea mai mare abatere a frecvenței purtătoarei de la valoarea de repaus, stabilită de amplitudinea mesajului. Radiodifuziunea FM folosește 75 kHz.",
      },
    },
    {
      id: "carsons-rule",
      term: { en: "Carson's rule", ro: "Regula lui Carson" },
      definition: {
        en: "The bandwidth that holds about 98 % of the power of an FM signal: B ≈ 2(Δf + fm).",
        ro: "Banda care conține circa 98 % din puterea unui semnal FM: B ≈ 2(Δf + fm).",
      },
    },
  ],
};

export default extra;
