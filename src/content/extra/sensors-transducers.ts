import type { LessonExtra } from "./types";

const extra: LessonExtra = {
  summary: {
    en: "Turn temperature, light and position into numbers: an NTC thermistor or a photoresistor in a voltage divider, read by a 10-bit ADC. Choose the fixed resistor for the best sensitivity and convert the code back to degrees.",
    ro: "Transformă temperatura, lumina și poziția în numere: un termistor NTC sau un fotorezistor într-un divizor de tensiune, citit de un ADC de 10 biți. Alegi rezistorul fix pentru cea mai bună sensibilitate și transformi codul înapoi în grade.",
  },
  minutes: 45,
  level: "intermediate",
  emoji: "🌡️",
  objectives: [
    {
      en: "Compute the resistance of an NTC thermistor with the Beta equation",
      ro: "Calculezi rezistența unui termistor NTC cu ecuația Beta",
    },
    {
      en: "Turn a sensor resistance into a voltage with a divider and into a 10-bit ADC code, and back",
      ro: "Transformi rezistența unui senzor într-o tensiune cu un divizor și într-un cod ADC de 10 biți, și invers",
    },
    {
      en: "Choose the fixed resistor that gives the highest sensitivity in the range you need",
      ro: "Alegi rezistorul fix care dă cea mai mare sensibilitate în domeniul de care ai nevoie",
    },
    {
      en: "Decide when a thermocouple, strain gauge or microphone needs an amplifier, and size its gain for the ADC",
      ro: "Decizi când un termocuplu, o marcă tensometrică sau un microfon are nevoie de un amplificator și îi alegi câștigul pentru ADC",
    },
  ],
  glossary: [
    {
      id: "sensor",
      term: { en: "Sensor", ro: "Senzor" },
      definition: {
        en: "A part that measures a physical quantity, such as temperature, light, force or position, and gives an electrical signal that depends on it.",
        ro: "O componentă care măsoară o mărime fizică, de exemplu temperatura, lumina, forța sau poziția, și dă un semnal electric care depinde de ea.",
      },
    },
    {
      id: "transducer",
      term: { en: "Transducer", ro: "Traductor" },
      definition: {
        en: "A part that converts energy from one form to another, for example sound into a voltage (a microphone) or a voltage into sound (a loudspeaker).",
        ro: "O componentă care transformă energia dintr-o formă în alta, de exemplu sunetul în tensiune (microfonul) sau tensiunea în sunet (difuzorul).",
      },
    },
    {
      id: "ntc-thermistor",
      term: { en: "NTC thermistor", ro: "Termistor NTC" },
      definition: {
        en: "A resistor whose resistance falls as it warms, about 4 % per degree near room temperature. It follows the Beta equation R = R0 · e^(B(1/T − 1/T0)).",
        ro: "Un rezistor a cărui rezistență scade când se încălzește, cu circa 4 % pe grad în jurul temperaturii camerei. Urmează ecuația Beta R = R0 · e^(B(1/T − 1/T0)).",
      },
    },
    {
      id: "photoresistor",
      term: { en: "Photoresistor (LDR)", ro: "Fotorezistor (LDR)" },
      definition: {
        en: "A light-dependent resistor: its resistance falls as light frees electrons in it, from about a megaohm in the dark to a few hundred ohms in daylight.",
        ro: "Un rezistor dependent de lumină: rezistența lui scade când lumina eliberează electroni în material, de la circa un megaohm la întuneric la câteva sute de ohmi la lumina zilei.",
      },
    },
    {
      id: "adc",
      term: { en: "ADC (analog-to-digital converter)", ro: "ADC (convertor analog-numeric)" },
      definition: {
        en: "A circuit that turns a voltage into a whole number. A 10-bit ADC with a 3.3 V reference gives codes from 0 to 1023, about 3.2 mV per code.",
        ro: "Un circuit care transformă o tensiune într-un număr întreg. Un ADC de 10 biți cu referință de 3,3 V dă coduri de la 0 la 1023, circa 3,2 mV pe cod.",
      },
    },
    {
      id: "sensor-sensitivity",
      term: { en: "Sensitivity", ro: "Sensibilitate" },
      definition: {
        en: "The change of a sensor circuit's output for one unit of change of the input, for example millivolts per degree Celsius.",
        ro: "Variația ieșirii unui circuit cu senzor pentru o unitate de variație a mărimii măsurate, de exemplu milivolți pe grad Celsius.",
      },
    },
    {
      id: "thermocouple",
      term: { en: "Thermocouple", ro: "Termocuplu" },
      definition: {
        en: "Two different metals joined at one end. A temperature difference between the ends makes a small voltage, about 41 µV per degree for type K.",
        ro: "Două metale diferite unite la un capăt. O diferență de temperatură între capete produce o tensiune mică, circa 41 µV pe grad la tipul K.",
      },
    },
    {
      id: "strain-gauge",
      term: { en: "Strain gauge", ro: "Marcă tensometrică" },
      definition: {
        en: "A thin metal pattern glued to a part. When the part stretches, its resistance rises: ΔR / R is about 2 times the strain.",
        ro: "Un traseu metalic subțire lipit pe o piesă. Când piesa se alungește, rezistența lui crește: ΔR / R este de circa 2 ori deformația specifică.",
      },
    },
  ],
};

export default extra;
