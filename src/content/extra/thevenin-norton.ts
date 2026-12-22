import type { LessonExtra } from "./types";

const extra: LessonExtra = {
  summary: {
    en: "Seen from two terminals, any network of sources and resistors acts like one source and one resistor. Find that pair, switch between the Thevenin and Norton forms, and see which load takes the most power.",
    ro: "Văzută de la două borne, orice rețea de surse și rezistoare se poartă ca o singură sursă cu un singur rezistor. Găsește această pereche, treci între formele Thevenin și Norton și vezi ce sarcină primește cea mai mare putere.",
  },
  minutes: 40,
  level: "intermediate",
  emoji: "🔁",
  objectives: [
    {
      en: "Find the Thevenin voltage and resistance of a circuit from its open-circuit voltage and short-circuit current, or by turning the sources off",
      ro: "Afli tensiunea și rezistența Thevenin ale unui circuit din tensiunea în gol și curentul de scurtcircuit, sau pasivizând sursele",
    },
    {
      en: "Convert between the Thevenin and Norton forms with a source transformation",
      ro: "Treci între formele Thevenin și Norton printr-o transformare de surse",
    },
    {
      en: "Predict the voltage a real load gets, such as a starter motor, a sensor module or a multimeter",
      ro: "Prezici tensiunea pe care o primește o sarcină reală, cum ar fi un demaror, un modul cu senzor sau un multimetru",
    },
    {
      en: "Show that a load takes the most power when its resistance equals the Thevenin resistance, at 50 % efficiency, and plot it in Python",
      ro: "Arăți că o sarcină primește puterea maximă când rezistența ei este egală cu rezistența Thevenin, cu randament de 50 %, și o reprezinți grafic în Python",
    },
  ],
  glossary: [
    {
      id: "thevenin-equivalent",
      term: { en: "Thevenin equivalent", ro: "Echivalentul Thevenin" },
      definition: {
        en: "A voltage source V_th in series with a resistor R_th that gives any load the same voltage and current as the original circuit.",
        ro: "O sursă de tensiune V_th în serie cu un rezistor R_th, care dă oricărei sarcini aceeași tensiune și același curent ca circuitul inițial.",
      },
    },
    {
      id: "norton-equivalent",
      term: { en: "Norton equivalent", ro: "Echivalentul Norton" },
      definition: {
        en: "A current source I_N in parallel with a resistor R_N. It has I_N = V_th / R_th and R_N = R_th.",
        ro: "O sursă de curent I_N în paralel cu un rezistor R_N. Are I_N = V_th / R_th și R_N = R_th.",
      },
    },
    {
      id: "open-circuit-voltage",
      term: { en: "Open-circuit voltage", ro: "Tensiune de mers în gol" },
      definition: {
        en: "The voltage between two terminals with nothing connected to them. It equals V_th.",
        ro: "Tensiunea dintre două borne la care nu este legat nimic. Este egală cu V_th.",
      },
    },
    {
      id: "short-circuit-current",
      term: { en: "Short-circuit current", ro: "Curent de scurtcircuit" },
      definition: {
        en: "The current that flows through a wire placed straight across two terminals. It equals V_th / R_th.",
        ro: "Curentul care trece printr-un fir pus direct între două borne. Este egal cu V_th / R_th.",
      },
    },
    {
      id: "thevenin-resistance",
      term: { en: "Thevenin resistance", ro: "Rezistența Thevenin" },
      definition: {
        en: "The resistance seen between two terminals with every independent source turned off: voltage sources replaced by wires, current sources removed.",
        ro: "Rezistența văzută între două borne cu toate sursele independente pasivizate: sursele de tensiune înlocuite cu fire, sursele de curent scoase.",
      },
    },
    {
      id: "source-transformation",
      term: { en: "Source transformation", ro: "Transformarea surselor" },
      definition: {
        en: "Replacing a voltage source V in series with R by a current source V / R in parallel with the same R, or the other way round. The outside circuit sees no difference.",
        ro: "Înlocuirea unei surse de tensiune V în serie cu R printr-o sursă de curent V / R în paralel cu același R, sau invers. Circuitul din exterior nu vede nicio diferență.",
      },
    },
    {
      id: "maximum-power-transfer",
      term: { en: "Maximum power transfer", ro: "Transferul maxim de putere" },
      definition: {
        en: "A load takes the most power from a source when its resistance equals R_th. That power is V_th² / (4 R_th), and the source wastes as much again in R_th.",
        ro: "O sarcină primește cea mai mare putere de la o sursă când rezistența ei este egală cu R_th. Puterea este V_th² / (4 R_th), iar sursa pierde tot atât în R_th.",
      },
    },
  ],
};

export default extra;
