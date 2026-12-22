import type { LessonExtra } from "./types";

const extra: LessonExtra = {
  summary: {
    en: "Turn bits into symbols with ASK, FSK, PSK, QPSK and 16-QAM, and see how noise in the constellation becomes a bit error rate.",
    ro: "Transformă biții în simboluri cu ASK, FSK, PSK, QPSK și 16-QAM și vezi cum zgomotul din constelație devine rată de erori de bit.",
  },
  minutes: 45,
  level: "intermediate",
  emoji: "📡",
  objectives: [
    {
      en: "Compute the bit rate and the occupied bandwidth from the symbol rate, the number of symbols and the roll-off",
      ro: "Calculezi debitul binar și banda ocupată din viteza de simbol, numărul de simboluri și factorul de rotunjire",
    },
    {
      en: "Compare ASK, FSK and PSK by receiver, envelope and energy per bit",
      ro: "Compari ASK, FSK și PSK după receptor, anvelopă și energia pe bit",
    },
    {
      en: "Read BPSK, QPSK and 16-QAM constellations, their decision regions and their Gray-coded labels",
      ro: "Citești constelațiile BPSK, QPSK și 16-QAM, regiunile lor de decizie și etichetele în cod Gray",
    },
    {
      en: "Estimate the bit error rate from Eb/N0 with the formula and with a noise simulation",
      ro: "Estimezi rata erorilor de bit din Eb/N0, cu formula și printr-o simulare cu zgomot",
    },
  ],
  glossary: [
    {
      id: "symbol-rate",
      term: { en: "Symbol rate (baud)", ro: "Viteză de simbol (baud)" },
      definition: {
        en: "The number of symbols a transmitter sends per second. The bit rate is the symbol rate times the bits per symbol.",
        ro: "Numărul de simboluri trimise de emițător pe secundă. Debitul binar este viteza de simbol înmulțită cu numărul de biți pe simbol.",
      },
    },
    {
      id: "constellation-diagram",
      term: { en: "Constellation diagram", ro: "Diagrama constelației" },
      definition: {
        en: "A plot of the symbols of a modulation as points in the I-Q plane. The distance from the origin is the amplitude and the angle is the phase.",
        ro: "Reprezentarea simbolurilor unei modulații ca puncte în planul I-Q. Distanța față de origine este amplitudinea, iar unghiul este faza.",
      },
    },
    {
      id: "qam",
      term: { en: "QAM (quadrature amplitude modulation)", ro: "QAM (modulație de amplitudine în cuadratură)" },
      definition: {
        en: "A modulation that sets both the cosine part I and the sine part Q of the carrier to one of several levels. 16-QAM has a 4 by 4 grid and carries 4 bits per symbol.",
        ro: "Modulație care fixează atât componenta cosinus I, cât și componenta sinus Q a purtătoarei la unul din mai multe niveluri. 16-QAM are o rețea de 4 pe 4 și duce 4 biți pe simbol.",
      },
    },
    {
      id: "gray-code",
      term: { en: "Gray code", ro: "Cod Gray" },
      definition: {
        en: "A way of numbering in which neighbouring values differ by one bit, for example 00, 01, 11, 10. On a constellation it makes most symbol errors cost a single bit.",
        ro: "Un mod de numerotare în care valorile vecine diferă printr-un singur bit, de exemplu 00, 01, 11, 10. Pe o constelație face ca majoritatea erorilor de simbol să coste un singur bit.",
      },
    },
    {
      id: "eb-n0",
      term: { en: "Eb/N0", ro: "Eb/N0" },
      definition: {
        en: "The energy per bit divided by the noise power per hertz, usually in dB. It compares modulations with different numbers of bits per symbol on equal terms.",
        ro: "Energia pe bit împărțită la puterea zgomotului pe hertz, de obicei în dB. Permite compararea corectă a modulațiilor cu număr diferit de biți pe simbol.",
      },
    },
    {
      id: "bit-error-rate",
      term: { en: "Bit error rate (BER)", ro: "Rata erorilor de bit (BER)" },
      definition: {
        en: "The fraction of received bits that are wrong. BPSK in Gaussian noise has a BER of about 1e-5 at an Eb/N0 of 9.6 dB.",
        ro: "Fracțiunea de biți recepționați greșit. BPSK în zgomot gaussian are un BER de circa 1e-5 la un Eb/N0 de 9,6 dB.",
      },
    },
  ],
};

export default extra;
