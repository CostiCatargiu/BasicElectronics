import type { LessonExtra } from "./types";

const extra: LessonExtra = {
  summary: {
    en: "Multiplexers, decoders, encoders and adders built from gates, two's complement for negative numbers and subtraction, and the propagation delay that limits how fast they work.",
    ro: "Multiplexoare, decodoare, codificatoare și sumatoare construite din porți, complementul față de doi pentru numere negative și scădere, și timpul de propagare care limitează cât de repede lucrează.",
  },
  minutes: 40,
  level: "intermediate",
  emoji: "➕",
  objectives: [
    {
      en: "Explain how a multiplexer, a decoder and an encoder route and translate bits",
      ro: "Explici cum un multiplexor, un decodor și un codificator dirijează și traduc biții",
    },
    {
      en: "Wire a 74HC138 address decoder and a one-chip multiplexer function from a truth table",
      ro: "Legi un decodor de adrese cu 74HC138 și realizezi o funcție cu un singur multiplexor pornind de la tabelul de adevăr",
    },
    {
      en: "Build a ripple-carry adder from full adders, subtract in two's complement and tell carry from overflow",
      ro: "Construiești un sumator cu transport succesiv din sumatoare complete, scazi în complement față de doi și deosebești transportul de depășire",
    },
    {
      en: "Estimate the worst-case delay of an adder from the propagation delay of its gates",
      ro: "Estimezi întârzierea maximă a unui sumator din timpul de propagare al porților lui",
    },
  ],
  glossary: [
    {
      id: "multiplexer",
      term: { en: "Multiplexer (mux)", ro: "Multiplexor (MUX)" },
      definition: {
        en: "A block that copies one of 2^n data inputs to its output, chosen by n select lines.",
        ro: "Un bloc care copiază la ieșire una dintre 2^n intrări de date, aleasă de n linii de selecție.",
      },
    },
    {
      id: "decoder",
      term: { en: "Decoder", ro: "Decodor" },
      definition: {
        en: "A block that turns an n-bit number into one active output out of 2^n.",
        ro: "Un bloc care transformă un număr de n biți într-o singură ieșire activă dintre 2^n.",
      },
    },
    {
      id: "encoder",
      term: { en: "Encoder", ro: "Codificator" },
      definition: {
        en: "The reverse of a decoder: it outputs the number of the active input. A priority encoder reports the highest active input.",
        ro: "Inversul unui decodor: dă la ieșire numărul intrării active. Un codificator cu prioritate o raportează pe cea mai mare.",
      },
    },
    {
      id: "half-adder",
      term: { en: "Half adder", ro: "Semisumator" },
      definition: {
        en: "Adds two bits: sum S = A XOR B and carry C = A AND B.",
        ro: "Adună doi biți: suma S = A XOR B și transportul C = A AND B.",
      },
    },
    {
      id: "full-adder",
      term: { en: "Full adder", ro: "Sumator complet" },
      definition: {
        en: "Adds two bits and an incoming carry, giving a sum bit and a carry out.",
        ro: "Adună doi biți și un transport de intrare și dă un bit de sumă și un transport de ieșire.",
      },
    },
    {
      id: "ripple-carry-adder",
      term: { en: "Ripple-carry adder", ro: "Sumator cu transport succesiv" },
      definition: {
        en: "An n-bit adder made of n full adders in a chain, each passing its carry to the next.",
        ro: "Un sumator pe n biți făcut din n sumatoare complete legate în lanț, fiecare trimițând transportul celui următor.",
      },
    },
    {
      id: "twos-complement",
      term: { en: "Two's complement", ro: "Complement față de doi" },
      definition: {
        en: "The usual code for signed integers: the top bit weighs −2^(n−1). To negate, invert every bit and add 1.",
        ro: "Codul obișnuit pentru întregi cu semn: bitul de sus valorează −2^(n−1). Schimbi semnul inversând toți biții și adunând 1.",
      },
    },
    {
      id: "propagation-delay",
      term: { en: "Propagation delay", ro: "Timp de propagare" },
      definition: {
        en: "The time from an input change to the matching output change of a gate, about 10 ns for 74HC logic.",
        ro: "Timpul de la schimbarea unei intrări până la schimbarea corespunzătoare a ieșirii unei porți, circa 10 ns la logica 74HC.",
      },
    },
  ],
};

export default extra;
