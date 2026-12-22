import type { LessonExtra } from "./types";

const extra: LessonExtra = {
  summary: {
    en: "Describe a sine by its amplitude, frequency, phase and RMS value, turn it into a rotating phasor, and compute the complex impedance of resistors, coils and capacitors, by hand and in Python.",
    ro: "Descrie o sinusoidă prin amplitudine, frecvență, fază și valoare efectivă, transform-o într-un fazor care se rotește și calculează impedanța complexă a rezistoarelor, bobinelor și condensatoarelor, de mână și în Python.",
  },
  minutes: 45,
  level: "intermediate",
  emoji: "🌊",
  objectives: [
    {
      en: "Read the amplitude, frequency, period, phase and RMS value of a sinusoidal signal",
      ro: "Citești amplitudinea, frecvența, perioada, faza și valoarea efectivă a unui semnal sinusoidal",
    },
    {
      en: "Represent sines as phasors and add them as complex numbers",
      ro: "Reprezinți sinusoidele prin fazori și le aduni ca numere complexe",
    },
    {
      en: "Compute the impedance, magnitude and phase angle of series RC and RL circuits with Python's complex numbers",
      ro: "Calculezi impedanța, modulul și unghiul de fază ale circuitelor RC și RL serie cu numerele complexe din Python",
    },
    {
      en: "Size a real part from its impedance: a tweeter capacitor, a PWM filter or a power factor capacitor",
      ro: "Dimensionezi o componentă reală din impedanța ei: condensatorul unui difuzor, un filtru PWM sau un condensator de compensare",
    },
  ],
  glossary: [
    {
      id: "angular-frequency",
      term: { en: "Angular frequency (ω)", ro: "Pulsație (ω)" },
      definition: {
        en: "ω = 2π f, the frequency in radians per second. A full cycle is 2π radians, so the 50 Hz mains has ω = 314 rad/s.",
        ro: "ω = 2π f, frecvența exprimată în radiani pe secundă. Un ciclu complet are 2π radiani, deci rețeaua de 50 Hz are ω = 314 rad/s.",
      },
    },
    {
      id: "phase-angle",
      term: { en: "Phase", ro: "Fază" },
      definition: {
        en: "Where in its cycle a sine is at a given time, as an angle. A phase difference φ between two sines of the same frequency is a time shift φ / ω.",
        ro: "Locul din ciclu în care se află o sinusoidă la un moment dat, exprimat ca unghi. Un defazaj φ între două sinusoide de aceeași frecvență este o deplasare în timp φ / ω.",
      },
    },
    {
      id: "rms-value",
      term: { en: "RMS value", ro: "Valoare efectivă (RMS)" },
      definition: {
        en: "The root mean square of a signal: the DC value that would heat a resistor just as much. For a sine it is the peak divided by √2, so 230 V RMS has a peak of 325 V.",
        ro: "Rădăcina mediei pătratelor unui semnal: valoarea continuă care ar încălzi un rezistor la fel de mult. Pentru o sinusoidă este valoarea de vârf împărțită la √2, deci 230 V efectiv au un vârf de 325 V.",
      },
    },
    {
      id: "phasor",
      term: { en: "Phasor", ro: "Fazor" },
      definition: {
        en: "A sine drawn as an arrow that turns once per period; its length is the amplitude and its angle the phase. Written as a complex number, V = Vp · e^(jφ).",
        ro: "O sinusoidă desenată ca o săgeată care face o rotație pe perioadă; lungimea ei este amplitudinea, iar unghiul este faza. Scris ca număr complex, V = Vp · e^(jφ).",
      },
    },
    {
      id: "impedance",
      term: { en: "Impedance", ro: "Impedanță" },
      definition: {
        en: "The complex ratio of voltage to current for a sine, Z = V / I, in ohms. R for a resistor, jωL for a coil, 1/(jωC) for a capacitor.",
        ro: "Raportul complex dintre tensiune și curent în regim sinusoidal, Z = V / I, în ohmi. R pentru un rezistor, jωL pentru o bobină, 1/(jωC) pentru un condensator.",
      },
    },
    {
      id: "reactance",
      term: { en: "Reactance", ro: "Reactanță" },
      definition: {
        en: "The imaginary part of an impedance: +ωL for a coil, −1/(ωC) for a capacitor. Its size limits an AC current without turning energy into heat.",
        ro: "Partea imaginară a unei impedanțe: +ωL pentru o bobină, −1/(ωC) pentru un condensator. Mărimea ei limitează un curent alternativ fără să transforme energia în căldură.",
      },
    },
  ],
};

export default extra;
