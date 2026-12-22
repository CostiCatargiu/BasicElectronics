import type { L10n } from "@/i18n/config";
import { lessonExtras } from "./extra";

// Learning objectives shown in each lesson's header ("In this lesson you will").
const firstObjectives: Record<string, L10n[]> = {
  "ohms-law": [
    {
      en: "Explain current, voltage and resistance, and compute a wire's resistance from R = ρL/A",
      ro: "Explici curentul, tensiunea și rezistența și calculezi rezistența unui fir din R = ρL/A",
    },
    {
      en: "Use V = I · R and P = V · I = I²R = V²/R to pick a standard resistor and its power rating",
      ro: "Folosești V = I · R și P = V · I = I²R = V²/R ca să alegi un rezistor standard și puterea lui nominală",
    },
    {
      en: "Combine resistors in series and in parallel, and design a voltage divider whose output barely changes when the load is connected",
      ro: "Combini rezistoare în serie și în paralel și proiectezi un divizor de tensiune a cărui ieșire se schimbă puțin când conectezi sarcina",
    },
    {
      en: "Size an LED resistor, a pull-up and an ADC divider, and say what to measure to check each one",
      ro: "Dimensionezi rezistorul unui LED, un pull-up și un divizor pentru ADC și știi ce să măsori ca să le verifici",
    },
  ],
  "rc-circuit": [
    {
      en: "Describe how the current and the voltage change while a capacitor charges",
      ro: "Descrii cum se schimbă curentul și tensiunea cât timp se încarcă un condensator",
    },
    { en: "Compute the time constant τ = R · C and read it off a charging curve", ro: "Calculezi constanta de timp τ = R · C și o citești pe curba de încărcare" },
    {
      en: "Write the charging curve v(t) = V(1 − e^(−t/τ)) and check it in Python",
      ro: "Scrii curba de încărcare v(t) = V(1 − e^(−t/τ)) și o verifici în Python",
    },
    {
      en: "Find how long a capacitor takes to charge or discharge to a given voltage",
      ro: "Afli cât durează până când un condensator se încarcă sau se descarcă la o anumită tensiune",
    },
  ],
  "diode-rectifier": [
    {
      en: "Explain how a PN junction conducts under forward bias and blocks current under reverse bias",
      ro: "Explici cum conduce o joncțiune PN în polarizare directă și cum blochează curentul în polarizare inversă",
    },
    {
      en: "Find the current in a diode and resistor circuit with the 0.7 V model",
      ro: "Afli curentul într-un circuit cu diodă și rezistor cu modelul de 0,7 V",
    },
    {
      en: "Size the smoothing capacitor of a half-wave or bridge rectifier from the load current and the allowed ripple",
      ro: "Dimensionezi condensatorul de filtrare al unui redresor monoalternanță sau în punte din curentul sarcinii și ondulația admisă",
    },
    {
      en: "Choose the diodes by their reverse voltage rating and the capacitors by the no-load output voltage",
      ro: "Alegi diodele după tensiunea inversă maximă și condensatoarele după tensiunea de ieșire în gol",
    },
  ],
  "passive-components": [
    {
      en: "Tell passive components from active ones, and say why the diode is a borderline case",
      ro: "Deosebești componentele pasive de cele active și spui de ce dioda este un caz la limită",
    },
    {
      en: "Read a 4-, 5- or 6-band colour code and an SMD code, and pick an E-series value with the right power rating",
      ro: "Citești un cod al culorilor cu 4, 5 sau 6 benzi și un cod SMD și alegi o valoare din seria E cu puterea potrivită",
    },
    {
      en: "Explain how a capacitor and a coil store energy, why one blocks steady current and the other resists changes of current, and compute stored energy and reactance",
      ro: "Explici cum stochează energie un condensator și o bobină, de ce unul blochează curentul continuu, iar cealaltă se opune variațiilor de curent, și calculezi energia stocată și reactanța",
    },
    {
      en: "Size a transformer's turns ratio, its primary current and its fuse",
      ro: "Dimensionezi raportul de spire al unui transformator, curentul din primar și siguranța lui",
    },
  ],
  "active-components": [
    {
      en: "Find the current through a diode and a resistor, and choose an LED's series resistor with R = (Vs − Vf) / I",
      ro: "Afli curentul printr-o diodă și un rezistor și alegi rezistorul serie al unui LED cu R = (Vs − Vf) / I",
    },
    {
      en: "Size the base resistor of an NPN transistor so it saturates as a switch",
      ro: "Dimensionezi rezistorul de bază al unui tranzistor NPN ca să intre în saturație când lucrează ca întrerupător",
    },
    {
      en: "Compare the bipolar transistor and the MOSFET, and pick a logic-level MOSFET from its on-resistance",
      ro: "Compari tranzistorul bipolar cu tranzistorul MOS și alegi un MOSFET logic-level după rezistența lui în conducție",
    },
    {
      en: "Say what an integrated circuit and an op-amp are, and compute G = 1 + Rf/Rg",
      ro: "Spui ce sunt un circuit integrat și un amplificator operațional și calculezi G = 1 + Rf/Rg",
    },
  ],
  "circuit-playground": [
    {
      en: "Build and simulate a circuit with the circuit builder, and read the voltage, current and power of each part",
      ro: "Construiești și simulezi un circuit în editorul de circuite și citești tensiunea, curentul și puterea fiecărei componente",
    },
    {
      en: "Predict what happens to an LED without a resistor and to lamps in series and in parallel, then check it",
      ro: "Prezici ce se întâmplă cu un LED fără rezistor și cu becuri în serie și în paralel, apoi verifici",
    },
    {
      en: "Watch a capacitor charge and compare the timing with τ = RC",
      ro: "Urmărești cum se încarcă un condensator și compari durata cu τ = RC",
    },
    {
      en: "Explain the voltage spike of a coil and why relays carry a flyback diode",
      ro: "Explici vârful de tensiune al unei bobine și de ce releele au o diodă de descărcare",
    },
  ],
};

export const objectives: Record<string, L10n[]> = {
  ...firstObjectives,
  ...Object.fromEntries(Object.entries(lessonExtras).map(([slug, e]) => [slug, e.objectives])),
};
