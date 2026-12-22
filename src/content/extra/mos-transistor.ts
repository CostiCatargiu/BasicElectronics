import type { LessonExtra } from "./types";

const extra: LessonExtra = {
  summary: {
    en: "How a gate voltage creates a channel in an n-MOS transistor, its cut-off, triode and saturation regions with the square-law model, the load line, and the MOSFET as a switch and in a CMOS inverter.",
    ro: "Cum creează tensiunea de grilă un canal într-un tranzistor n-MOS, regiunile de blocare, triodă și saturație cu modelul pătratic, dreapta de sarcină, apoi MOSFET-ul ca întrerupător și în inversorul CMOS.",
  },
  minutes: 45,
  level: "intermediate",
  emoji: "🔲",
  objectives: [
    {
      en: "Explain how the gate oxide and a gate voltage above the threshold form the channel of an n-MOS transistor",
      ro: "Explici cum oxidul de grilă și o tensiune de grilă peste prag formează canalul unui tranzistor n-MOS",
    },
    {
      en: "Find the region and the drain current with the square-law model I_D = k/2 · (V_GS − V_th)²",
      ro: "Afli regiunea și curentul de drenă cu modelul pătratic I_D = k/2 · (V_GS − V_th)²",
    },
    {
      en: "Find the operating point on the load line by guessing saturation and checking V_DS",
      ro: "Găsești punctul de funcționare pe dreapta de sarcină presupunând saturație și verificând V_DS",
    },
    {
      en: "Size a MOSFET switch from R_DS(on) and the gate charge, and compute the switching power of CMOS logic",
      ro: "Dimensionezi un MOSFET folosit ca întrerupător din R_DS(on) și sarcina de grilă și calculezi puterea de comutare a logicii CMOS",
    },
  ],
  glossary: [
    {
      id: "gate-oxide",
      term: { en: "Gate oxide", ro: "Oxid de grilă" },
      definition: {
        en: "The thin insulating layer of silicon dioxide, a few nanometres thick, between the gate and the channel of a MOS transistor. It stops any steady gate current.",
        ro: "Stratul izolator subțire de dioxid de siliciu, gros de câțiva nanometri, dintre grila și canalul unui tranzistor MOS. El oprește orice curent continuu prin grilă.",
      },
    },
    {
      id: "enhancement-mosfet",
      term: { en: "Enhancement-mode MOSFET", ro: "MOSFET cu canal indus" },
      definition: {
        en: "A MOSFET with no channel at zero gate voltage. It is normally off and conducts only when the gate-source voltage passes the threshold.",
        ro: "Un MOSFET fără canal la tensiune de grilă zero. Este normal blocat și conduce doar când tensiunea grilă-sursă depășește pragul.",
      },
    },
    {
      id: "triode-region",
      term: { en: "Triode region", ro: "Regiunea de triodă" },
      definition: {
        en: "The region of a MOSFET where V_GS is above the threshold and V_DS is below V_GS − V_th. The channel reaches the drain and acts as a resistor set by the gate voltage.",
        ro: "Regiunea unui MOSFET în care V_GS este peste prag, iar V_DS este sub V_GS − V_th. Canalul ajunge până la drenă și se comportă ca un rezistor stabilit de tensiunea de grilă.",
      },
    },
    {
      id: "mos-saturation",
      term: { en: "Saturation region (MOSFET)", ro: "Regiunea de saturație (MOSFET)" },
      definition: {
        en: "The region of a MOSFET where V_DS is at least V_GS − V_th. The channel is pinched off near the drain and the current, k/2 · (V_GS − V_th)², hardly depends on V_DS.",
        ro: "Regiunea unui MOSFET în care V_DS este cel puțin V_GS − V_th. Canalul este strangulat lângă drenă, iar curentul, k/2 · (V_GS − V_th)², aproape nu depinde de V_DS.",
      },
    },
    {
      id: "load-line",
      term: { en: "Load line", ro: "Dreaptă de sarcină" },
      definition: {
        en: "The straight line V_DS = V_DD − I_D · R_D (or V_CE = V_CC − I_C · R_C) drawn over the output characteristics. Where it crosses the transistor's curve is the operating point.",
        ro: "Dreapta V_DS = V_DD − I_D · R_D (sau V_CE = V_CC − I_C · R_C) desenată peste caracteristicile de ieșire. Punctul în care taie curba tranzistorului este punctul de funcționare.",
      },
    },
    {
      id: "rds-on",
      term: { en: "On-resistance R_DS(on)", ro: "Rezistența în conducție R_DS(on)" },
      definition: {
        en: "The resistance between drain and source of a MOSFET that is fully on, at a stated gate voltage. A power MOSFET can have a few milliohms.",
        ro: "Rezistența dintre drenă și sursă a unui MOSFET complet deschis, la o tensiune de grilă precizată. Un MOSFET de putere poate avea câțiva miliohmi.",
      },
    },
    {
      id: "gate-charge",
      term: { en: "Gate charge", ro: "Sarcina de grilă" },
      definition: {
        en: "The charge Q_g a driver must put on the gate of a MOSFET to turn it fully on. The switching time is about Q_g divided by the drive current.",
        ro: "Sarcina Q_g pe care un driver trebuie să o pună pe grila unui MOSFET ca să-l deschidă complet. Timpul de comutare este circa Q_g împărțit la curentul de comandă.",
      },
    },
    {
      id: "cmos",
      term: { en: "CMOS", ro: "CMOS" },
      definition: {
        en: "Complementary MOS: logic built from pairs of n-MOS and p-MOS transistors, so that one of each pair is off and no current flows except while switching.",
        ro: "MOS complementar: logică făcută din perechi de tranzistoare n-MOS și p-MOS, astfel încât unul din fiecare pereche este blocat și nu trece curent decât la comutare.",
      },
    },
  ],
};

export default extra;
