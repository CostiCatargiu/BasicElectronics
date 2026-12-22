import type { LessonExtra } from "./types";

const extra: LessonExtra = {
  summary: {
    en: "A converter only sees a signal at its sampling instants. Learn why the sampling rate must be more than twice the highest frequency, what aliasing looks like, and how many bits a sample needs.",
    ro: "Un convertor vede semnalul doar în momentele de eșantionare. Afli de ce frecvența de eșantionare trebuie să fie mai mare decât dublul celei mai mari frecvențe, cum arată aliasing-ul și de câți biți are nevoie un eșantion.",
  },
  minutes: 40,
  level: "intermediate",
  emoji: "🎚️",
  objectives: [
    {
      en: "Choose a sampling rate with the Nyquist-Shannon theorem and size the anti-aliasing filter",
      ro: "Alegi o frecvență de eșantionare cu teorema Nyquist-Shannon și dimensionezi filtrul anti-aliasing",
    },
    {
      en: "Compute the alias frequency |f − k fs| of a sine sampled too slowly",
      ro: "Calculezi frecvența alias |f − k fs| a unei sinusoide eșantionate prea rar",
    },
    {
      en: "Relate the number of bits to the quantisation step and to the SNR of about 6.02 N + 1.76 dB",
      ro: "Legi numărul de biți de pasul de cuantizare și de raportul semnal-zgomot de circa 6,02 N + 1,76 dB",
    },
    {
      en: "Recognise an alias on a real bench: mains hum on a slow logger, a false trace on an oscilloscope",
      ro: "Recunoști un alias pe masa de lucru: brumul rețelei pe un înregistrator lent, o urmă falsă pe osciloscop",
    },
  ],
  glossary: [
    {
      id: "sampling-rate",
      term: { en: "Sampling rate", ro: "Frecvență de eșantionare" },
      definition: {
        en: "The number of samples taken per second, fs, in hertz. The time between samples is Ts = 1 / fs.",
        ro: "Numărul de eșantioane luate pe secundă, fs, în herți. Timpul dintre eșantioane este Ts = 1 / fs.",
      },
    },
    {
      id: "nyquist-frequency",
      term: { en: "Nyquist frequency", ro: "Frecvență Nyquist" },
      definition: {
        en: "Half the sampling rate, fs / 2. A sampled signal can only represent frequencies below it without ambiguity.",
        ro: "Jumătate din frecvența de eșantionare, fs / 2. Un semnal eșantionat poate reprezenta fără ambiguitate doar frecvențe sub ea.",
      },
    },
    {
      id: "sampling-theorem",
      term: { en: "Nyquist-Shannon sampling theorem", ro: "Teorema eșantionării Nyquist-Shannon" },
      definition: {
        en: "A signal with no content at or above B hertz can be rebuilt exactly from its samples if the sampling rate is more than 2B.",
        ro: "Un semnal fără componente la B herți sau peste poate fi reconstruit exact din eșantioane dacă frecvența de eșantionare este mai mare decât 2B.",
      },
    },
    {
      id: "aliasing",
      term: { en: "Aliasing", ro: "Aliasing (suprapunere spectrală)" },
      definition: {
        en: "The effect in which a component above fs / 2 gives the same samples as a lower frequency |f − k fs|, so after sampling the two cannot be told apart.",
        ro: "Efectul prin care o componentă de peste fs / 2 dă aceleași eșantioane ca o frecvență mai mică |f − k fs|, așa că după eșantionare cele două nu mai pot fi deosebite.",
      },
    },
    {
      id: "anti-aliasing-filter",
      term: { en: "Anti-aliasing filter", ro: "Filtru anti-aliasing" },
      definition: {
        en: "A low-pass filter before the converter that weakens the frequencies above fs / 2, so they cannot fold down into the band.",
        ro: "Un filtru trece-jos pus înaintea convertorului, care atenuează frecvențele de peste fs / 2 ca să nu se plieze în bandă.",
      },
    },
    {
      id: "quantisation",
      term: { en: "Quantisation", ro: "Cuantizare" },
      definition: {
        en: "Rounding each sample to the nearest of 2^N levels of an N-bit converter. The rounding error behaves like noise.",
        ro: "Rotunjirea fiecărui eșantion la cel mai apropiat dintre cele 2^N niveluri ale unui convertor pe N biți. Eroarea de rotunjire se comportă ca un zgomot.",
      },
    },
  ],
};

export default extra;
