import type { LessonExtra } from "./types";

const extra: LessonExtra = {
  summary: {
    en: "Use a Zener diode and a resistor to hold a voltage steady, then choose the resistor for LEDs of any colour, alone or in a series string.",
    ro: "Folosește o diodă Zener și un rezistor ca să ții o tensiune constantă, apoi alege rezistorul pentru LED-uri de orice culoare, singure sau într-un șir serie.",
  },
  minutes: 45,
  level: "intermediate",
  emoji: "⚡",
  objectives: [
    {
      en: "Explain reverse breakdown and model a Zener diode with its Zener voltage and dynamic resistance",
      ro: "Explici străpungerea inversă și modelezi o diodă Zener prin tensiunea Zener și rezistența dinamică",
    },
    {
      en: "Size the series resistor of a Zener shunt regulator and check its line regulation, load regulation and power",
      ro: "Dimensionezi rezistorul serie al unui stabilizator paralel cu diodă Zener și verifici stabilizarea la variația intrării, stabilizarea la variația sarcinii și puterea",
    },
    {
      en: "Relate an LED's colour to its photon energy and forward voltage",
      ro: "Legi culoarea unui LED de energia fotonului și de tensiunea lui directă",
    },
    {
      en: "Choose the resistor and estimate the efficiency for one LED or a series string of LEDs",
      ro: "Alegi rezistorul și estimezi randamentul pentru un LED sau pentru un șir de LED-uri în serie",
    },
  ],
  glossary: [
    {
      id: "zener-diode",
      term: { en: "Zener diode", ro: "Diodă Zener" },
      definition: {
        en: "A diode made to break down in reverse at a precise voltage without damage. Used in reverse, it holds that voltage across itself.",
        ro: "O diodă construită să intre în străpungere inversă la o tensiune precisă, fără să se distrugă. Folosită în sens invers, menține acea tensiune la bornele ei.",
      },
    },
    {
      id: "zener-voltage",
      term: { en: "Zener voltage", ro: "Tensiune Zener" },
      definition: {
        en: "The reverse voltage at which a Zener diode starts to conduct strongly, for example 5.1 V. It is printed on the part.",
        ro: "Tensiunea inversă la care o diodă Zener începe să conducă puternic, de exemplu 5,1 V. Este marcată pe componentă.",
      },
    },
    {
      id: "dynamic-resistance",
      term: { en: "Dynamic resistance", ro: "Rezistență dinamică" },
      definition: {
        en: "The slope of a diode's voltage against its current at the working point, ΔV / ΔI. A Zener diode has a few ohms to a few tens of ohms.",
        ro: "Panta tensiunii unei diode în funcție de curent în punctul de lucru, ΔV / ΔI. O diodă Zener are de la câțiva ohmi la câteva zeci de ohmi.",
      },
    },
    {
      id: "shunt-regulator",
      term: { en: "Shunt regulator", ro: "Stabilizator paralel" },
      definition: {
        en: "A regulator that holds its output voltage by taking the extra current through a part in parallel with the load, such as a Zener diode fed through a series resistor.",
        ro: "Un stabilizator care își menține tensiunea de ieșire preluând curentul în plus printr-o componentă în paralel cu sarcina, de exemplu o diodă Zener alimentată printr-un rezistor serie.",
      },
    },
    {
      id: "line-regulation",
      term: { en: "Line regulation", ro: "Stabilizare la variația intrării" },
      definition: {
        en: "How much a regulator's output changes when its input voltage changes, often given as the output change divided by the input change.",
        ro: "Cât se schimbă ieșirea unui stabilizator când se schimbă tensiunea de intrare, dată adesea ca raportul dintre variația ieșirii și variația intrării.",
      },
    },
    {
      id: "load-regulation",
      term: { en: "Load regulation", ro: "Stabilizare la variația sarcinii" },
      definition: {
        en: "How much a regulator's output changes when the load current changes, for example from no load to full load.",
        ro: "Cât se schimbă ieșirea unui stabilizator când se schimbă curentul de sarcină, de exemplu de la gol la sarcină maximă.",
      },
    },
    {
      id: "forward-voltage",
      term: { en: "Forward voltage", ro: "Tensiune directă" },
      definition: {
        en: "The voltage across a conducting diode or LED, about 0.7 V for silicon and 1.8 to 3.3 V for LEDs depending on the colour.",
        ro: "Tensiunea pe o diodă sau un LED în conducție, circa 0,7 V pentru siliciu și 1,8 până la 3,3 V pentru LED-uri, în funcție de culoare.",
      },
    },
  ],
};

export default extra;
