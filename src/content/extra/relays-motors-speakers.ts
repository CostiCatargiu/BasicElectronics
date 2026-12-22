import type { LessonExtra } from "./types";

const extra: LessonExtra = {
  summary: {
    en: "Three actuators that turn a current into force through a magnetic field: the relay with its transistor driver and flyback diode, the DC motor with back-EMF and PWM speed control, and the loudspeaker with its 4 or 8 Ω voice coil.",
    ro: "Trei elemente de execuție care transformă un curent în forță prin intermediul unui câmp magnetic: releul cu tranzistorul de comandă și dioda de descărcare, motorul de curent continuu cu tensiunea contraelectromotoare și reglajul de turație prin PWM, și difuzorul cu bobina mobilă de 4 sau 8 Ω.",
  },
  minutes: 45,
  level: "intermediate",
  emoji: "⚙️",
  objectives: [
    {
      en: "Drive a relay coil from a microcontroller pin with a transistor, a base resistor and a flyback diode",
      ro: "Comanzi bobina unui releu de la un pin de microcontroler cu un tranzistor, un rezistor de bază și o diodă de descărcare",
    },
    {
      en: "Compute the current, torque and speed of a DC motor from V = I · R + k · ω",
      ro: "Calculezi curentul, cuplul și turația unui motor de curent continuu din V = I · R + k · ω",
    },
    {
      en: "Find the average voltage of PWM and the power a loudspeaker takes from P = V² / Z",
      ro: "Afli tensiunea medie a unui semnal PWM și puterea pe care o ia un difuzor din P = V² / Z",
    },
    {
      en: "Size the switch, supply and fuse of a motor for its stall current, and choose a PWM frequency from the winding's L / R",
      ro: "Dimensionezi comutatorul, sursa și siguranța unui motor pentru curentul de blocare și alegi frecvența PWM din L / R al înfășurării",
    },
  ],
  glossary: [
    {
      id: "actuator",
      term: { en: "Actuator", ro: "Element de execuție (actuator)" },
      definition: {
        en: "The part of a system that acts on the world: it turns an electrical signal into movement, force, heat or sound. Relays, motors and loudspeakers are actuators.",
        ro: "Partea unui sistem care acționează asupra lumii: transformă un semnal electric în mișcare, forță, căldură sau sunet. Releele, motoarele și difuzoarele sunt elemente de execuție.",
      },
    },
    {
      id: "electromagnet",
      term: { en: "Electromagnet", ro: "Electromagnet" },
      definition: {
        en: "A coil of wire, usually around an iron core, that acts as a magnet while a current flows in it and loses almost all its magnetism when the current stops.",
        ro: "O bobină de sârmă, de obicei pe un miez de fier, care se comportă ca un magnet cât timp trece curent prin ea și își pierde aproape tot magnetismul când curentul se oprește.",
      },
    },
    {
      id: "relay",
      term: { en: "Relay", ro: "Releu" },
      definition: {
        en: "A switch moved by an electromagnet. The common contact (COM) touches the normally closed contact (NC) with the coil off, and the normally open contact (NO) with the coil on.",
        ro: "Un întrerupător acționat de un electromagnet. Contactul comun (COM) atinge contactul normal închis (NC) când bobina nu este alimentată și contactul normal deschis (NO) când este alimentată.",
      },
    },
    {
      id: "back-emf",
      term: { en: "Back-EMF", ro: "Tensiune contraelectromotoare" },
      definition: {
        en: "The voltage a turning motor makes against its supply, E = k · ω, proportional to the speed. It is why a motor takes less current as it speeds up.",
        ro: "Tensiunea pe care un motor care se rotește o produce împotriva alimentării, E = k · ω, proporțională cu turația. Din cauza ei un motor ia mai puțin curent pe măsură ce turația crește.",
      },
    },
    {
      id: "stall-current",
      term: { en: "Stall current", ro: "Curent de blocare" },
      definition: {
        en: "The current a motor takes when its shaft cannot turn: with no back-EMF, it is the supply voltage divided by the winding resistance, V / R.",
        ro: "Curentul pe care îl ia un motor când axul nu se poate roti: fără tensiune contraelectromotoare, este tensiunea de alimentare împărțită la rezistența înfășurării, V / R.",
      },
    },
    {
      id: "pwm",
      term: { en: "PWM (pulse-width modulation)", ro: "PWM (modulație în durată a impulsurilor)" },
      definition: {
        en: "Switching a supply fully on and off at a fixed frequency and changing how long it stays on in each period. The load responds to the average voltage, the duty cycle times the supply voltage.",
        ro: "Alimentarea este conectată și deconectată complet la o frecvență fixă, iar comanda modifică durata cât rămâne conectată. Sarcina răspunde la tensiunea medie, egală cu factorul de umplere înmulțit cu tensiunea de alimentare.",
      },
    },
    {
      id: "duty-cycle",
      term: { en: "Duty cycle", ro: "Factor de umplere" },
      definition: {
        en: "The fraction of each period that a PWM signal is on, from 0 to 100 %. At 25 % on 12 V, the average voltage is 3 V.",
        ro: "Fracțiunea din fiecare perioadă în care un semnal PWM este activ, de la 0 la 100 %. La 25 % din 12 V, tensiunea medie este 3 V.",
      },
    },
    {
      id: "voice-coil",
      term: { en: "Voice coil", ro: "Bobină mobilă" },
      definition: {
        en: "The coil of a loudspeaker, fixed to the cone and placed in a magnet gap. The audio current moves it back and forth. Its nominal impedance is usually 4 or 8 Ω.",
        ro: "Bobina unui difuzor, prinsă de membrană și așezată în întrefierul unui magnet. Curentul audio o mișcă înainte și înapoi. Impedanța ei nominală este de obicei 4 sau 8 Ω.",
      },
    },
  ],
};

export default extra;
