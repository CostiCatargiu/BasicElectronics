import type { ComponentDetail } from "./types";

export const passiveDetails: Record<string, ComponentDetail> = {
  resistor: {
    params: [
      {
        name: { en: "Resistance", ro: "Rezistență" },
        sym: "R",
        typical: { en: "1 Ω to 10 MΩ, from the E12, E24 or E96 series", ro: "1 Ω până la 10 MΩ, din seriile E12, E24 sau E96" },
        why: {
          en: "Only standard values exist. Compute the exact value, then take the nearest one from the series and check the result again.",
          ro: "Se fabrică doar valori standard. Se calculează valoarea exactă, se alege cea mai apropiată valoare din serie și se reverifică rezultatul.",
        },
      },
      {
        name: { en: "Tolerance", ro: "Toleranță" },
        typical: { en: "±5 % carbon film, ±1 % metal film, ±0.1 % precision", ro: "±5 % peliculă de carbon, ±1 % peliculă metalică, ±0,1 % precizie" },
        why: {
          en: "A 10 kΩ ±5 % part can be anywhere from 9.5 kΩ to 10.5 kΩ. In a divider that feeds an ADC this error shifts the ratio, and with it every reading.",
          ro: "Un rezistor de 10 kΩ ±5 % poate avea orice valoare între 9,5 kΩ și 10,5 kΩ. Într-un divizor conectat la intrarea unui ADC, această eroare modifică raportul de divizare și, odată cu el, fiecare valoare citită.",
        },
      },
      {
        name: { en: "Power rating", ro: "Putere nominală" },
        sym: "P",
        typical: { en: "0.063 W (0402), 0.125 W (0805), 0.25 W (0207 axial), 0.5 W to 5 W", ro: "0,063 W (0402), 0,125 W (0805), 0,25 W (0207 axial), 0,5 W până la 5 W" },
        why: {
          en: "The rating is given at 70 °C ambient. Above that it falls, often to zero at 155 °C, so a hot board needs a larger part.",
          ro: "Puterea nominală este specificată la o temperatură ambiantă de 70 °C. Peste această temperatură, puterea admisibilă scade, de obicei până la zero la 155 °C, deci pe o placă fierbinte este necesar un rezistor de dimensiuni mai mari.",
        },
      },
      {
        name: { en: "Maximum working voltage", ro: "Tensiune maximă de lucru" },
        sym: "V_max",
        typical: { en: "50 V (0402), 150 V (0805), 250 V (0207 axial), 500 V and more for high-voltage types", ro: "50 V (0402), 150 V (0805), 250 V (0207 axial), 500 V și peste la tipurile de înaltă tensiune" },
        why: {
          en: "A 10 MΩ resistor at 400 V takes only 16 mW, yet it can arc over. Check the voltage as well as the power.",
          ro: "Un rezistor de 10 MΩ la 400 V disipă doar 16 mW, dar între terminalele lui se poate amorsa un arc electric. Pe lângă putere, trebuie verificată și tensiunea.",
        },
      },
      {
        name: { en: "Temperature coefficient", ro: "Coeficient de temperatură" },
        sym: "TCR",
        typical: { en: "About −200 to −500 ppm/°C carbon film, ±50 ppm/°C metal film, ±10 ppm/°C precision", ro: "Circa −200 până la −500 ppm/°C peliculă de carbon, ±50 ppm/°C peliculă metalică, ±10 ppm/°C precizie" },
        why: {
          en: "At 100 ppm/°C a 50 °C rise moves the value by 0.5 %. For measurements, the TCR can matter more than the tolerance, because tolerance can be calibrated out.",
          ro: "La 100 ppm/°C, o creștere a temperaturii cu 50 °C modifică valoarea cu 0,5 %. În circuitele de măsură, coeficientul de temperatură poate conta mai mult decât toleranța, deoarece eroarea datorată toleranței se poate elimina prin calibrare.",
        },
      },
      {
        name: { en: "Package", ro: "Capsulă" },
        typical: { en: "SMD 0402, 0603, 0805, 1206; through-hole 0207 (6 mm long) and 0414", ro: "SMD 0402, 0603, 0805, 1206; cu terminale 0207 (6 mm lungime) și 0414" },
        why: {
          en: "The package sets the power and voltage rating. 0603 and 0805 are easy to solder by hand. 0402 is not.",
          ro: "Capsula determină puterea nominală și tensiunea maximă de lucru. Capsulele 0603 și 0805 se lipesc ușor manual, capsula 0402 nu.",
        },
      },
      {
        name: { en: "Pulse and surge capability", ro: "Rezistență la impulsuri" },
        typical: { en: "Thin film: weak. Thick film: medium. Wirewound and pulse-proof types: strong.", ro: "Peliculă subțire: redusă. Peliculă groasă: medie. Bobinate și tipuri construite special pentru impulsuri: ridicată." },
        why: {
          en: "An inrush limiter or a gate resistor sees short pulses many times its average power. Check the pulse curve in the datasheet, not only the rating.",
          ro: "Un rezistor de limitare a curentului de pornire sau un rezistor de grilă suportă impulsuri scurte cu o putere de multe ori mai mare decât puterea medie. Pe lângă puterea nominală, trebuie verificată și curba de impuls din foaia de catalog.",
        },
      },
    ],
    choose: [
      {
        title: { en: "Compute the exact value", ro: "Calculul valorii exacte" },
        text: {
          en: "Use Ohm's law or the divider formula with the real voltages. For an LED: R = (V_S − V_F) / I.",
          ro: "Valoarea se calculează cu legea lui Ohm sau cu formula divizorului, folosind tensiunile reale din circuit. Pentru un LED: R = (V_S − V_F) / I.",
        },
      },
      {
        title: { en: "Round to a standard value", ro: "Rotunjirea la o valoare standard" },
        text: {
          en: "Pick from E24 (5 %) or E96 (1 %). Round in the safe direction: for a current limit, round the resistance up.",
          ro: "Se alege o valoare din seria E24 (5 %) sau E96 (1 %). Rotunjirea se face în sensul acoperitor: la limitarea curentului, rezistența se rotunjește în sus.",
        },
      },
      {
        title: { en: "Compute the worst-case power", ro: "Calculul puterii în cazul cel mai defavorabil" },
        text: {
          en: "Use the highest supply voltage: P = V²/R or I²R. Then pick a rating at least twice that, so the part runs cool and lasts.",
          ro: "Puterea se calculează la tensiunea maximă de alimentare: P = V²/R sau I²R. Se alege apoi o putere nominală cel puțin dublă, astfel încât rezistorul să se încălzească puțin și să aibă o durată de viață mare.",
        },
      },
      {
        title: { en: "Check the voltage", ro: "Verificarea tensiunii" },
        text: {
          en: "The voltage across the part must stay under its working voltage. For mains or high voltage, put two or three resistors in series.",
          ro: "Tensiunea la bornele rezistorului trebuie să rămână sub tensiunea maximă de lucru. La tensiunea rețelei sau la tensiuni înalte se montează două sau trei rezistoare în serie.",
        },
      },
      {
        title: { en: "Choose tolerance and TCR from the job", ro: "Alegerea toleranței și a coeficientului de temperatură în funcție de aplicație" },
        text: {
          en: "Pull-ups and LED resistors: 5 % is fine. Dividers, gain setting and current sensing: 1 % or better, 50 ppm/°C or better.",
          ro: "Pentru rezistențele de pull-up și pentru LED-uri este suficientă toleranța de 5 %. Divizoarele, rezistoarele care stabilesc amplificarea și șunturile de măsurare a curentului cer o toleranță de cel mult 1 % și un coeficient de temperatură de cel mult 50 ppm/°C.",
        },
      },
      {
        title: { en: "Pick the package", ro: "Alegerea capsulei" },
        text: {
          en: "Take the smallest package whose power and voltage ratings, after derating, still fit. For a breadboard use 0207 axial.",
          ro: "Se alege cea mai mică capsulă a cărei putere și tensiune nominală, după reducerea solicitării (derating), acoperă încă cerințele. Pe breadboard se folosește capsula axială 0207.",
        },
      },
    ],
    example: {
      title: { en: "Resistor for a white LED on a car's 12 V supply", ro: "Rezistorul unui LED alb alimentat de la instalația de 12 V a unui autoturism" },
      given: [
        { en: "Supply 12 V nominal, up to 14.4 V while the engine runs", ro: "Tensiune de alimentare nominală 12 V, până la 14,4 V cu motorul în funcțiune" },
        { en: "White LED: V_F = 3.0 V, wanted current 10 mA", ro: "LED alb: V_F = 3,0 V, curent dorit 10 mA" },
        { en: "Absolute maximum LED current: 30 mA", ro: "Curent maxim absolut al LED-ului: 30 mA" },
        { en: "Ambient up to 85 °C inside the dashboard", ro: "Temperatură ambiantă până la 85 °C în interiorul bordului" },
      ],
      steps: [
        { en: "Design at the nominal supply: R = (12 − 3.0) / 0.010 = 900 Ω.", ro: "Calculul se face la tensiunea nominală: R = (12 − 3,0) / 0,010 = 900 Ω." },
        { en: "The nearest E24 values are 820 Ω and 910 Ω. Take 910 Ω, the larger one, so the current only goes down.", ro: "Cele mai apropiate valori din seria E24 sunt 820 Ω și 910 Ω. Se alege valoarea mai mare, 910 Ω, astfel încât abaterea să reducă curentul, nu să-l mărească." },
        { en: "Worst case at 14.4 V: I = (14.4 − 3.0) / 910 = 12.5 mA. That is well under the 30 mA limit.", ro: "În cazul cel mai defavorabil, la 14,4 V: I = (14,4 − 3,0) / 910 = 12,5 mA, mult sub limita de 30 mA." },
        { en: "Power at 14.4 V: P = 11.4 V × 12.5 mA = 0.14 W.", ro: "Puterea la 14,4 V: P = 11,4 V × 12,5 mA = 0,14 W." },
        {
          en: "A 0805 is rated 0.125 W at 70 °C, and less at 85 °C: too small. A 1206 is rated 0.25 W, about 0.21 W at 85 °C. That leaves a margin of 1.5, which is acceptable but tight.",
          ro: "Capsula 0805 are puterea nominală de 0,125 W la 70 °C și mai puțin la 85 °C, deci este prea mică. Capsula 1206 are 0,25 W, adică circa 0,21 W la 85 °C. Rezultă o marjă de 1,5, acceptabilă, dar mică.",
        },
        {
          en: "Better: split it into two 1206 resistors of 470 Ω in series, 940 Ω in total. Each takes about 0.07 W, a third of its rating at 85 °C.",
          ro: "O soluție mai bună este împărțirea rezistenței în două rezistoare 1206 de 470 Ω montate în serie, 940 Ω în total. Fiecare disipă circa 0,07 W, o treime din puterea admisă la 85 °C.",
        },
      ],
      result: {
        en: "Two 470 Ω, 5 %, 1206 thick-film resistors in series. The LED gets 9.6 mA at 12 V and 12.1 mA at 14.4 V, and each resistor stays cool.",
        ro: "Două rezistoare de 470 Ω, 5 %, peliculă groasă, capsulă 1206, în serie. Curentul prin LED este de 9,6 mA la 12 V și de 12,1 mA la 14,4 V, iar fiecare rezistor se încălzește puțin.",
      },
    },
    parts: [
      {
        part: "Yageo CFR-25",
        kind: { en: "Carbon film, axial 0207", ro: "Peliculă de carbon, axial 0207" },
        specs: { en: "0.25 W, ±5 %, 250 V, −450 ppm/°C", ro: "0,25 W, ±5 %, 250 V, −450 ppm/°C" },
        use: { en: "Breadboard, LED and pull-up resistors", ro: "Breadboard, rezistoare pentru LED și pull-up" },
      },
      {
        part: "Vishay MBB0207",
        kind: { en: "Metal film, axial 0207", ro: "Peliculă metalică, axial 0207" },
        specs: { en: "0.4 W, ±1 %, a few hundred volts working voltage, ±50 ppm/°C", ro: "0,4 W, ±1 %, tensiune maximă de lucru de câteva sute de volți, ±50 ppm/°C" },
        use: { en: "Dividers, op-amp gain, audio", ro: "Divizoare, stabilirea amplificării amplificatoarelor operaționale, audio" },
      },
      {
        part: "Yageo RC0805",
        kind: { en: "Thick film, SMD 0805", ro: "Peliculă groasă, SMD 0805" },
        specs: { en: "0.125 W, ±1 % or ±5 %, 150 V, ±100 ppm/°C", ro: "0,125 W, ±1 % sau ±5 %, 150 V, ±100 ppm/°C" },
        use: { en: "General use on printed boards", ro: "Uz general pe plăci imprimate" },
      },
      {
        part: "Susumu RG2012",
        kind: { en: "Thin film, SMD 0805", ro: "Peliculă subțire, SMD 0805" },
        specs: { en: "±0.1 %, ±25 ppm/°C, low noise", ro: "±0,1 %, ±25 ppm/°C, zgomot mic" },
        use: { en: "Precision dividers and ADC references", ro: "Divizoare de precizie și referințe pentru ADC" },
      },
      {
        part: "Vishay WSL2512",
        kind: { en: "Metal strip shunt, SMD 2512", ro: "Șunt din bandă metalică, SMD 2512" },
        specs: { en: "1 mΩ to 100 mΩ, 1 W, ±1 %, 4-terminal options", ro: "1 mΩ până la 100 mΩ, 1 W, ±1 %, variante cu 4 terminale" },
        use: { en: "Current sensing in supplies and motor drives", ro: "Măsurarea curentului în surse și drivere de motor" },
      },
      {
        part: "Vishay AC05",
        kind: { en: "Wirewound, cemented, axial", ro: "Bobinat, cimentat, axial" },
        specs: { en: "5 W, ±5 %, withstands surges", ro: "5 W, ±5 %, suportă impulsuri" },
        use: { en: "Power loads, inrush limiting, bleeders", ro: "Sarcini de putere, limitarea curentului de pornire, descărcarea condensatoarelor" },
      },
    ],
    mistakes: [
      {
        wrong: { en: "Running a resistor at its full power rating", ro: "Încărcarea rezistorului la întreaga putere nominală" },
        right: { en: "At full rating it reaches about 150 °C on its surface. Stay at half or less.", ro: "La puterea nominală, suprafața rezistorului ajunge la circa 150 °C. Puterea disipată se limitează la cel mult jumătate din cea nominală." },
      },
      {
        wrong: { en: "Using a 5 % resistor in an ADC divider and expecting 1 % accuracy", ro: "Folosirea rezistoarelor de 5 % într-un divizor pentru ADC, în așteptarea unei precizii de 1 %" },
        right: { en: "Two 5 % parts can put the ratio off by up to almost 10 %, depending on the ratio: about 5 % for a 1:2 divider, about 8 % for 100 kΩ and 27 kΩ. Use 1 % or better.", ro: "Cu două rezistoare de 5 %, raportul divizorului poate avea o eroare de până la aproape 10 %, în funcție de raportul de divizare: circa 5 % la un divizor 1:2 și circa 8 % la 100 kΩ cu 27 kΩ. Se folosesc rezistoare de 1 % sau mai precise." },
      },
      {
        wrong: { en: "Checking power and forgetting voltage on a high-value resistor", ro: "Verificarea puterii, fără verificarea tensiunii, la un rezistor de valoare mare" },
        right: { en: "A 1206 is rated about 200 V. On 230 V mains use several in series.", ro: "Capsula 1206 are o tensiune maximă de lucru de circa 200 V. La rețeaua de 230 V se montează mai multe rezistoare în serie." },
      },
      {
        wrong: { en: "Reading 0402 or 0603 SMD parts as solderable by hand on a first board", ro: "Alegerea capsulelor SMD 0402 sau 0603 pentru o primă placă lipită manual" },
        right: { en: "Start with 0805 or 1206: they fit a normal soldering iron tip.", ro: "Pentru început sunt potrivite capsulele 0805 sau 1206, care se lipesc cu un vârf obișnuit de ciocan de lipit." },
      },
    ],
    lessons: [
      { slug: "ohms-law", section: "Ohm's law" },
      { slug: "ohms-law", section: "The voltage divider" },
      { slug: "passive-components", section: "The resistor" },
      { slug: "passive-components", section: "Reading the colour code" },
      { slug: "passive-components", section: "Why only some values exist" },
      { slug: "passive-components", section: "Codes on SMD resistors" },
      { slug: "noise-snr", section: "Noise in a resistor" },
    ],
  },
};
