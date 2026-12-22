import type { ComponentOverview } from "./types";

export const passiveOverview: Record<string, ComponentOverview> = {
  resistor: {
    definition: {
      en: "A resistor is a two-terminal part that sets a fixed ratio between the voltage across it and the current through it: R = V / I. It is the only basic component that turns electrical energy into heat on purpose. Circuits use it to set currents, to make voltages from currents and to split voltages.",
      ro: "",
    },
    how: [
      {
        en: "Inside, a thin layer of carbon, a metal alloy or a metal oxide forms a narrow path for the electrons. The electrons collide with the atoms of the layer, so pushing a current through it takes a voltage. The value depends on the material and on the shape: R = ρ × L / A. Makers trim a spiral groove into the layer with a laser until the value is right, which is why a film resistor is precise to 1 % or 0.1 %.",
        ro: "",
      },
      {
        en: "In a circuit it is linear: double the voltage and the current doubles, in either direction and at any frequency up to tens of MHz. All the power it takes, P = V × I = I²R, becomes heat. A 0.25 W axial resistor at full power runs about 100 °C above the air around it, so designers use it at half its rating or less.",
        ro: "",
      },
      {
        en: "A real resistor is not only a resistance. Its leads add about 10 nH of inductance and its body about 0.1 pF to 0.5 pF of capacitance. Above a few hundred MHz this changes its behaviour, and a wirewound resistor, which is a coil, behaves as an inductor already at kHz. Every resistor also makes thermal noise, √(4kTRB): a 10 kΩ resistor gives about 1.8 µV over 20 kHz at room temperature.",
        ro: "",
      },
    ],
    types: [
      {
        name: { en: "Carbon film", ro: "" },
        text: {
          en: "The cheapest axial type, usually beige with four colour bands. Tolerance ±5 %, temperature coefficient about −300 ppm/°C. Fine for LED and pull-up resistors.",
          ro: "",
        },
      },
      {
        name: { en: "Metal film", ro: "" },
        text: {
          en: "Usually blue with five bands. ±1 %, ±50 ppm/°C and less noise than carbon. The default for dividers, op-amp gain and audio.",
          ro: "",
        },
      },
      {
        name: { en: "Thick-film SMD", ro: "" },
        text: {
          en: "The small black rectangles on every modern board, marked with a 3- or 4-digit code. Sizes 0402 to 2512, ±1 % or ±5 %, a fraction of a cent each.",
          ro: "",
        },
      },
      {
        name: { en: "Thin-film precision", ro: "" },
        text: {
          en: "Sputtered metal film down to ±0.01 % and ±2 ppm/°C. Used in measuring instruments, ADC references and precision dividers.",
          ro: "",
        },
      },
      {
        name: { en: "Wirewound and power", ro: "" },
        text: {
          en: "Resistance wire wound on a ceramic core, often in a cement or aluminium body, from 2 W to hundreds of watts. Withstands surges but is inductive.",
          ro: "",
        },
      },
      {
        name: { en: "Shunt (current sense)", ro: "" },
        text: {
          en: "A metal strip from 0.1 mΩ to 100 mΩ, often with four terminals so the voltage is measured right at the resistive part, not across the solder joints.",
          ro: "",
        },
      },
    ],
    uses: [
      {
        title: { en: "Limit the current of an LED", ro: "" },
        text: {
          en: "An LED has almost no resistance once it conducts, so without a resistor the current would rise until it burns. The resistor takes the difference between the supply and the LED voltage.",
          ro: "",
        },
        example: { en: "5 V supply, red LED at 2.0 V, 10 mA: R = 3.0 V / 10 mA = 300 Ω, take 330 Ω.", ro: "" },
      },
      {
        title: { en: "Divide a voltage", ro: "" },
        text: {
          en: "Two resistors in series give a fixed fraction of a voltage. This is how an ADC measures a battery voltage higher than its reference. It works only for signals: a load draws current and pulls the output down.",
          ro: "",
        },
        example: { en: "12.6 V battery to a 3.3 V ADC: 100 kΩ and 27 kΩ give 12.6 × 27 / 127 = 2.68 V.", ro: "" },
      },
      {
        title: { en: "Pull-up and pull-down", ro: "" },
        text: {
          en: "An input connected to nothing floats and reads random values. A resistor of 4.7 kΩ to 100 kΩ to the supply or to ground gives it a defined level when a button or an open-drain output is released.",
          ro: "",
        },
        example: { en: "I²C bus at 400 kHz with 100 pF of wiring: 2.2 kΩ pull-ups give rise times of about 0.2 µs.", ro: "" },
      },
      {
        title: { en: "Measure a current", ro: "" },
        text: {
          en: "A small resistor in series turns the current into a voltage that an amplifier reads. The value is a trade-off: larger gives more signal but wastes more power and drops more voltage.",
          ro: "",
        },
        example: { en: "10 A motor, 5 mΩ shunt: 50 mV signal and 0.5 W of heat.", ro: "" },
      },
      {
        title: { en: "Set gain and time", ro: "" },
        text: {
          en: "In an op-amp stage the ratio of two resistors sets the gain, and with a capacitor a resistor sets a time constant τ = RC or a cut-off frequency 1 / (2πRC).",
          ro: "",
        },
        example: { en: "10 kΩ and 100 nF: τ = 1 ms, low-pass cut-off at 159 Hz.", ro: "" },
      },
      {
        title: { en: "Terminate a fast line", ro: "" },
        text: {
          en: "A signal on a long trace or cable reflects at the end unless a resistor equal to the line impedance absorbs it. CAN uses 120 Ω at each end, video and RF use 50 Ω or 75 Ω.",
          ro: "",
        },
      },
      {
        title: { en: "Limit inrush and discharge capacitors", ro: "" },
        text: {
          en: "A power resistor in series charges a large capacitor slowly at switch-on. A high-value bleeder across a mains capacitor empties it after power-off, so the plug pins are safe to touch.",
          ro: "",
        },
      },
    ],
    properties: [
      {
        title: { en: "Only certain values exist", ro: "" },
        text: {
          en: "Values follow the E series: E12 has 12 values per decade (10, 12, 15, 18, 22...), E96 has 96. Each step is about one tolerance wide, so every resistor made falls on some value.",
          ro: "",
        },
      },
      {
        title: { en: "Power falls with temperature", ro: "" },
        text: {
          en: "The rating holds up to about 70 °C ambient and falls linearly to zero at 155 °C. In a closed box at 85 °C a 0.25 W part is good for only about 0.2 W.",
          ro: "",
        },
      },
      {
        title: { en: "Voltage limit, not only power", ro: "" },
        text: {
          en: "A small SMD resistor can hold only 50 V to 200 V. A 10 MΩ, 0603 resistor on 400 V dissipates just 16 mW, far under its rating, yet it can arc between its ends.",
          ro: "",
        },
      },
      {
        title: { en: "It makes noise", ro: "" },
        text: {
          en: "Thermal noise grows with √R and cannot be avoided. Thick-film and carbon resistors add current noise on top. In a microphone preamplifier, choose low values and metal film.",
          ro: "",
        },
      },
      {
        title: { en: "A failed resistor usually opens", ro: "" },
        text: {
          en: "Overloaded film resistors burn open, often with a brown mark, rather than short. Fusible resistors are made to do this at a known overload, so they protect like a fuse.",
          ro: "",
        },
      },
    ],
    watch: [
      { en: "Value from the E series and the tolerance the circuit needs: 5 % for LEDs and pull-ups, 1 % or better for measurement", ro: "" },
      { en: "Worst-case power at the highest supply, at most half the rating at your highest ambient", ro: "" },
      { en: "Working voltage of the package, important above about 50 V", ro: "" },
      { en: "Temperature coefficient for anything that measures", ro: "" },
      { en: "Pulse rating for inrush, snubber and gate resistors", ro: "" },
    ],
  },
};
