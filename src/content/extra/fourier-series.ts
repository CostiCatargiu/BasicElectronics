import type { LessonExtra } from "./types";

const extra: LessonExtra = {
  summary: {
    en: "Any periodic signal is a sum of sines at multiples of one frequency. Build a square wave from its harmonics, see the Gibbs overshoot, and read a spectrum with the FFT.",
    ro: "Orice semnal periodic este o sumă de sinusoide la multipli ai unei frecvențe. Construiești o undă dreptunghiulară din armonici, vezi supracreșterea Gibbs și citești un spectru cu FFT.",
  },
  minutes: 40,
  level: "intermediate",
  emoji: "🎼",
  objectives: [
    {
      en: "Write a periodic signal as a sum of harmonics and compute the coefficients of a square and a sawtooth wave",
      ro: "Scrii un semnal periodic ca sumă de armonici și calculezi coeficienții unei unde dreptunghiulare și ai unui dinte de fierăstrău",
    },
    {
      en: "Explain the Gibbs overshoot of about 9 % next to every jump",
      ro: "Explici supracreșterea Gibbs de circa 9 % de lângă fiecare salt",
    },
    {
      en: "Read the amplitude spectrum of a sampled signal with np.fft.rfft",
      ro: "Citești spectrul de amplitudine al unui semnal eșantionat cu np.fft.rfft",
    },
    {
      en: "Predict which harmonics of a real square wave a filter, a scope FFT or an FM receiver will see",
      ro: "Prezici ce armonici ale unei unde dreptunghiulare reale vor vedea un filtru, FFT-ul unui osciloscop sau un receptor FM",
    },
  ],
  glossary: [
    {
      id: "fourier-series",
      term: { en: "Fourier series", ro: "Serie Fourier" },
      definition: {
        en: "A way to write a periodic signal as a sum of sines and cosines whose frequencies are whole multiples of the signal's fundamental frequency.",
        ro: "Scrierea unui semnal periodic ca sumă de sinusuri și cosinusuri ale căror frecvențe sunt multipli întregi ai frecvenței fundamentale a semnalului.",
      },
    },
    {
      id: "harmonic",
      term: { en: "Harmonic", ro: "Armonică" },
      definition: {
        en: "A sine component at n times the fundamental frequency f₀. The fundamental is the first harmonic; 3 f₀ is the third harmonic.",
        ro: "O componentă sinusoidală la de n ori frecvența fundamentală f₀. Fundamentala este armonica întâi, iar 3 f₀ este armonica a treia.",
      },
    },
    {
      id: "fundamental-frequency",
      term: { en: "Fundamental frequency", ro: "Frecvență fundamentală" },
      definition: {
        en: "The repetition rate of a periodic signal, f₀ = 1 / T, where T is its period.",
        ro: "Frecvența cu care se repetă un semnal periodic, f₀ = 1 / T, unde T este perioada lui.",
      },
    },
    {
      id: "amplitude-spectrum",
      term: { en: "Amplitude spectrum", ro: "Spectru de amplitudine" },
      definition: {
        en: "A plot of the amplitude of each sine component of a signal against its frequency.",
        ro: "Graficul amplitudinii fiecărei componente sinusoidale a unui semnal în funcție de frecvența ei.",
      },
    },
    {
      id: "gibbs-phenomenon",
      term: { en: "Gibbs phenomenon", ro: "Fenomenul Gibbs" },
      definition: {
        en: "The ripple of a truncated Fourier series next to a jump. Its first peak overshoots by about 9 % of the jump, however many terms you add.",
        ro: "Oscilația unei serii Fourier trunchiate lângă un salt. Primul ei vârf depășește cu circa 9 % din salt, oricâți termeni ai adăuga.",
      },
    },
    {
      id: "fourier-transform",
      term: { en: "Fourier transform", ro: "Transformata Fourier" },
      definition: {
        en: "The extension of the Fourier series to signals that do not repeat: the spectrum becomes a continuous function of frequency instead of separate lines.",
        ro: "Extinderea seriei Fourier la semnale care nu se repetă: spectrul devine o funcție continuă de frecvență, nu linii separate.",
      },
    },
    {
      id: "fft",
      term: { en: "FFT (fast Fourier transform)", ro: "FFT (transformata Fourier rapidă)" },
      definition: {
        en: "A fast algorithm for the discrete Fourier transform of N samples. It takes about N log₂ N operations instead of N².",
        ro: "Un algoritm rapid pentru transformata Fourier discretă a N eșantioane. Are nevoie de circa N log₂ N operații în loc de N².",
      },
    },
  ],
};

export default extra;
