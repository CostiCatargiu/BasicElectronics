import type { ComponentOverview } from "./types";

export const diodeOverview: Record<string, ComponentOverview> = {
  diode: {
    definition: {
      en: "A diode is a two-terminal semiconductor part that conducts current in one direction, from anode to cathode, and blocks it in the other. It is a PN junction, or a metal-semiconductor junction in a Schottky diode, whose current grows exponentially with the forward voltage. Circuits use it to rectify, to steer currents, to clamp voltages and to protect other parts.",
      ro: "",
    },
    how: [
      {
        en: "The silicon crystal is doped with boron on one side (P, with free holes) and with phosphorus on the other (N, with free electrons). Where they meet, electrons and holes recombine and leave a thin layer with no free carriers, the depletion region, 0.1 µm to a few µm wide. The fixed ions in this layer make a built-in voltage of about 0.7 V that stops further diffusion. A forward voltage, plus on the anode, narrows the layer and lets carriers cross. A reverse voltage widens it, and only a small leakage current flows.",
        ro: "",
      },
      {
        en: "The forward current follows the Shockley law I = I_S × (e^(V / nV_T) − 1), with V_T ≈ 26 mV at 25 °C. For an ideal junction (n = 1) every 60 mV more multiplies the current by 10, so there is no sharp threshold. Real small diodes need 60 mV to 120 mV per decade: a 1N4148 passes about 1 mA at 0.6 V and 10 mA at about 0.75 V. At constant current V_F falls about 2 mV/°C, and the reverse leakage roughly doubles every 10 °C. Past the breakdown voltage the reverse current rises sharply by avalanche, and an ordinary diode is destroyed unless something limits the power.",
        ro: "",
      },
      {
        en: "While it conducts, a PN diode stores charge as minority carriers near the junction. When the voltage reverses, this charge must be removed first, so the diode conducts backwards for the reverse recovery time t_rr: about 4 ns in a 1N4148, microseconds in a 1N4007. When it blocks, the depletion region acts as a capacitor of a few pF to hundreds of pF, which falls as the reverse voltage rises. A Schottky diode has a metal-semiconductor junction with no minority carriers, so it has almost no recovery and a V_F of 0.3 V to 0.5 V, but 100 to 1000 times more leakage.",
        ro: "",
      },
    ],
    types: [
      {
        name: { en: "Rectifier and bridge", ro: "" },
        text: {
          en: "Silicon PN diodes for 50 Hz and 60 Hz, such as the 1N4001 to 1N4007 (1 A, 50 V to 1000 V). About 1 V at rated current and slow recovery. A bridge puts four of them in one package for full-wave rectification.",
          ro: "",
        },
      },
      {
        name: { en: "Fast and ultrafast recovery", ro: "" },
        text: {
          en: "PN diodes made with a shorter carrier lifetime: t_rr of 150 ns to 500 ns (fast) or 25 ns to 75 ns (ultrafast), at the cost of a higher V_F, up to about 1.7 V. Used in switching supplies and snubbers above about 100 V, where a silicon Schottky cannot block enough.",
          ro: "",
        },
      },
      {
        name: { en: "Small-signal", ro: "" },
        text: {
          en: "Small glass or SMD diodes such as the 1N4148: 100 V, 150 mA average, about 4 pF and 4 ns. Used in logic, clamps, detectors and flyback paths of small relays.",
          ro: "",
        },
      },
      {
        name: { en: "Schottky", ro: "" },
        text: {
          en: "Metal on N-type silicon. V_F 0.3 V to 0.5 V and no recovery charge, but leakage from µA to mA that rises about 10 times from 25 °C to 100 °C. Silicon types go up to about 200 V. Silicon carbide Schottky diodes reach 600 V to 1700 V and are used in power factor correction stages.",
          ro: "",
        },
      },
      {
        name: { en: "TVS (transient voltage suppressor)", ro: "" },
        text: {
          en: "An avalanche diode with a large junction, made to absorb a short surge. It is rated in peak watts, such as 400 W or 600 W for a 10/1000 µs pulse. It sits across a line and conducts only above its breakdown voltage. Bidirectional types protect lines that swing both ways.",
          ro: "",
        },
      },
      {
        name: { en: "Varactor (varicap)", ro: "" },
        text: {
          en: "A diode always used in reverse, made so that its junction capacitance changes strongly with voltage. A tuning varactor can change its capacitance 5 to 15 times between about 1 V and 25 V. It tunes oscillators (VCO) and filters in radios and PLLs.",
          ro: "",
        },
      },
    ],
    uses: [
      {
        title: { en: "Rectify AC", ro: "" },
        text: {
          en: "One diode lets only one half-wave through. A bridge of four passes both halves with the same polarity. A capacitor then holds the peak, and the output is the peak minus one diode drop (half-wave) or two (bridge).",
          ro: "",
        },
        example: { en: "9 V rms transformer: peak 12.7 V. A bridge drops 2 × 0.9 V, so the capacitor charges to about 10.9 V with no load.", ro: "" },
      },
      {
        title: { en: "Flyback and freewheeling", ro: "" },
        text: {
          en: "When a transistor switches off a coil, the coil keeps its current and its voltage jumps until something conducts, easily to 100 V or more. A reversed diode across the coil gives the current a path and holds the spike at about 0.7 V above the supply. In a buck converter the same kind of diode carries the inductor current while the switch is off.",
          ro: "",
        },
        example: { en: "12 V relay with a 30 mA coil: without the diode the transistor sees 100 V and more. With a 1N4148 it sees 12.7 V. The relay releases a few ms later, because the current decays slowly through the diode.", ro: "" },
      },
      {
        title: { en: "Reverse-polarity protection", ro: "" },
        text: {
          en: "A diode in series with the supply blocks the current if the battery is connected the wrong way. The price is V_F × I of heat and V_F less for the circuit. A diode across the input, after a fuse, does the opposite: it conducts on reverse polarity and blows the fuse.",
          ro: "",
        },
        example: { en: "1 A load on 12 V: a 1N4007 loses about 0.9 V and 0.9 W, a Schottky about 0.45 V and 0.45 W, a P-MOSFET with 50 mΩ only 0.05 W.", ro: "" },
      },
      {
        title: { en: "OR-ing two supplies", ro: "" },
        text: {
          en: "Two sources joined through two diodes power a load from whichever is higher, and neither can feed current back into the other. This is the simplest battery backup and the usual way to join redundant supplies.",
          ro: "",
        },
        example: { en: "USB 5 V and a 3.7 V Li-ion cell through two Schottky diodes: on USB the load gets about 4.6 V and the cell gives nothing. Unplugged, the load gets about 3.3 V from the cell.", ro: "" },
      },
      {
        title: { en: "Clamp signals and absorb ESD", ro: "" },
        text: {
          en: "Two diodes from a signal line to the supply and to ground keep the line between about −0.7 V and V_DD + 0.7 V. Every CMOS input has such diodes inside, rated for a few mA only. A series resistor limits the current into them.",
          ro: "",
        },
        example: { en: "A 24 V fault on a 3.3 V input through 10 kΩ pushes about 2 mA into the clamp, within the few mA most microcontrollers allow. Without the resistor the pin burns.", ro: "" },
      },
      {
        title: { en: "Detect a radio signal", ro: "" },
        text: {
          en: "A diode followed by an RC holds the peaks of a high-frequency signal and gives its envelope. This is the AM radio detector and the simplest RF power meter. Schottky and germanium diodes conduct at a lower voltage, so they detect weaker signals.",
          ro: "",
        },
        example: { en: "AM carrier at 1 MHz with audio up to 5 kHz: 10 kΩ and 2.2 nF give τ = 22 µs, long against the 1 µs carrier period and short against the 200 µs audio period.", ro: "" },
      },
      {
        title: { en: "Measure temperature", ro: "" },
        text: {
          en: "At a fixed current V_F falls about 2 mV/°C, almost linearly. Microcontrollers, processors and power ICs measure their own chip temperature this way. Comparing V_F at two currents gives a difference proportional to absolute temperature that does not depend on I_S.",
          ro: "",
        },
        example: { en: "Currents in a ratio of 10: ΔV = (kT/q) × ln 10 = 59 mV at 25 °C, changing by 0.2 mV per °C.", ro: "" },
      },
      {
        title: { en: "Diode logic and key matrices", ro: "" },
        text: {
          en: "Diodes and one resistor make simple OR and AND gates that need no supply of their own. In a keyboard matrix a diode in series with each key stops ghost keys when three or more keys are pressed at once.",
          ro: "",
        },
        example: { en: "Two 1N4148 diodes and a 10 kΩ pull-down: either of two 5 V signals gives about 4.3 V at the output.", ro: "" },
      },
    ],
    properties: [
      {
        title: { en: "There is no fixed 0.7 V", ro: "" },
        text: {
          en: "V_F depends on the current: a 1N4148 shows about 0.4 V at 10 µA and close to 1 V at 100 mA. The 0.7 V rule holds only for small diodes in the mA range.",
          ro: "",
        },
      },
      {
        title: { en: "Heat lowers V_F and raises leakage", ro: "" },
        text: {
          en: "At constant current V_F drops 2 mV/°C, so a hot diode conducts more. Leakage doubles about every 10 °C: a diode with 25 nA at 25 °C can leak about 25 µA at 125 °C.",
          ro: "",
        },
      },
      {
        title: { en: "Diodes in parallel do not share current", ro: "" },
        text: {
          en: "The warmer diode has a lower V_F, takes more current and heats further, so one of two parallel rectifiers can carry most of the current. Parallel only diodes on one chip or in one package, or give each its own small series resistor.",
          ro: "",
        },
      },
      {
        title: { en: "Recovery makes interference", ro: "" },
        text: {
          en: "In some diodes the reverse current at turn-off ends with a sharp snap. That edge rings with the wiring inductance and radiates interference in the MHz range. Soft-recovery and Schottky diodes avoid it.",
          ro: "",
        },
      },
      {
        title: { en: "Glass diodes see light", ro: "" },
        text: {
          en: "The DO-35 glass body is transparent. Under a lamp the leakage of a 1N4148 rises many times, which matters in high-impedance circuits such as sample-and-hold stages. SMD and black-painted parts avoid it.",
          ro: "",
        },
      },
      {
        title: { en: "A failed diode usually shorts", ro: "" },
        text: {
          en: "An overloaded junction melts into a short circuit, unlike a resistor that opens. A shorted bridge diode shorts the transformer winding every other half-cycle and blows the fuse.",
          ro: "",
        },
      },
    ],
    watch: [
      { en: "Reverse voltage V_RRM at least twice the highest reverse voltage, spikes included", ro: "" },
      { en: "Average and surge current, and the loss V_F × I at your real current and temperature", ro: "" },
      { en: "Recovery speed: standard for 50 Hz, ultrafast or Schottky for switching above about 20 kHz", ro: "" },
      { en: "Schottky leakage at the highest temperature, for battery-powered and high-impedance circuits", ro: "" },
      { en: "Capacitance for fast signals and RF: a 1N4148 adds about 4 pF, a 1N4007 tens of pF", ro: "" },
      { en: "Package and copper area, because the heat leaves through the leads and pads", ro: "" },
    ],
  },
  zener: {
    definition: {
      en: "A Zener diode is a diode made to work in reverse breakdown without damage. Once the reverse voltage reaches its Zener voltage V_Z, it conducts and holds that voltage almost constant over a wide range of current. In the forward direction it behaves like an ordinary diode, with about 0.7 V.",
      ro: "",
    },
    how: [
      {
        en: "Both sides of the junction are doped much more heavily than in a rectifier, so the depletion region is very thin and the electric field in it is very high. Two effects can then start a reverse current. Below about 5 V the field, around 100 V per µm, pulls electrons straight through the barrier by quantum tunnelling: this is the true Zener effect. Above about 6 V the region is wider, and carriers accelerated by the field knock out new electron-hole pairs, which knock out more: this is avalanche breakdown. Between 5 V and 6 V both act together. All these parts are sold as Zener diodes.",
        ro: "",
      },
      {
        en: "The two effects drift in opposite directions with heat. Tunnelling gets easier as the silicon warms, so low-voltage parts lose about 2 mV/°C. Avalanche needs a higher field when the crystal vibrates more, so high-voltage parts gain voltage, about +8 mV/°C at 12 V. The drift passes through zero near 5.1 V to 5.6 V. A 6.2 V avalanche junction at about +2 mV/°C in series with a forward diode at −2 mV/°C cancels the drift; temperature-compensated references such as the 1N821 to 1N829 series are built this way.",
        ro: "",
      },
      {
        en: "In a circuit the Zener needs a current set from outside, usually by a series resistor. Above the knee its voltage changes only by the dynamic resistance r_Z times the change in current: a few ohms for a 1 W part at tens of mA, hundreds of ohms near the knee. Parts around 6 V to 8 V have the sharpest knee and the lowest r_Z. Below about 4 V the knee is so soft that the diode already leaks noticeable current at half its rated voltage.",
        ro: "",
      },
    ],
    types: [
      {
        name: { en: "Small-signal Zener", ro: "" },
        text: {
          en: "0.25 W to 0.5 W in DO-35 glass or SOT-23, 2.4 V to 75 V in E24 steps, ±5 % or ±2 %. Used for clamps, biasing and small regulators up to about 20 mA.",
          ro: "",
        },
      },
      {
        name: { en: "Power Zener", ro: "" },
        text: {
          en: "1 W in DO-41 (1N47xx) up to 5 W and more in larger axial or stud packages. Lower r_Z, used in shunt regulators and overvoltage clamps that carry tens to hundreds of mA.",
          ro: "",
        },
      },
      {
        name: { en: "Temperature-compensated reference", ro: "" },
        text: {
          en: "An avalanche junction near 6.2 V with a forward diode in series, run at a fixed current such as 7.5 mA. The best grades drift about 5 ppm/°C. Buried Zeners inside an IC, such as the LM399 and LTZ1000, reach under 1 ppm/°C and are used in 6.5- to 8.5-digit voltmeters and calibrators.",
          ro: "",
        },
      },
      {
        name: { en: "Bidirectional Zener", ro: "" },
        text: {
          en: "Two Zeners back to back in one package. It clamps both polarities at V_Z + 0.7 V and is used on AC signals and on lines that swing negative.",
          ro: "",
        },
      },
      {
        name: { en: "TVS diode, the surge cousin", ro: "" },
        text: {
          en: "Also an avalanche diode, but with a junction tens of times larger, rated for hundreds of watts during 1 ms. It does not regulate: its clamping voltage at full surge current is about 1.3 to 1.6 times its breakdown voltage.",
          ro: "",
        },
      },
      {
        name: { en: "TL431 and bandgap references", ro: "" },
        text: {
          en: "Integrated circuits that act like a better Zener. A bandgap adds a falling V_BE to a rising voltage proportional to temperature and gets about 1.2 V with little drift. Shunt types such as the LM4040 give 2.5 V or 4.096 V within 0.1 % to 1 % from under 100 µA. The TL431 is adjustable from 2.5 V to 36 V with two resistors.",
          ro: "",
        },
      },
    ],
    uses: [
      {
        title: { en: "Simple shunt regulator", ro: "" },
        text: {
          en: "A resistor from the input and a Zener to ground give a fixed voltage for a load of a few mA. The resistor takes the difference, and the Zener takes whatever current the load does not. It wastes power at no load, so it suits small, fixed loads.",
          ro: "",
        },
        example: { en: "A 9.1 V Zener and 1 kΩ from 24 V: 14.9 mA in total. A 5 mA load leaves about 10 mA in the Zener, which dissipates 0.09 W.", ro: "" },
      },
      {
        title: { en: "Reference for a transistor regulator", ro: "" },
        text: {
          en: "A Zener on the base of an emitter follower gives an output of V_Z − 0.7 V with much more current, because the Zener only supplies the base current. This was the standard regulator before three-terminal ICs.",
          ro: "",
        },
        example: { en: "5.6 V Zener and a BD139 with a gain of 50: about 4.9 V out at 250 mA, with only 5 mA of base current.", ro: "" },
      },
      {
        title: { en: "Protect a MOSFET gate", ro: "" },
        text: {
          en: "Most MOSFET gates survive only ±20 V between gate and source. A Zener of 12 V to 18 V from gate to source clamps spikes coupled through the drain-gate capacitance and overvoltage from the driver.",
          ro: "",
        },
        example: { en: "Gate driven from a 24 V rail through a divider: a 15 V Zener keeps V_GS at most 15 V even if the lower divider resistor fails open.", ro: "" },
      },
      {
        title: { en: "Fast relay release", ro: "" },
        text: {
          en: "A plain flyback diode holds the coil at 0.7 V, so its current decays slowly and the contacts open late. A Zener in series with that diode lets the coil voltage rise to V_Z, and the energy is gone several times faster. The transistor must then block V_supply + V_Z.",
          ro: "",
        },
        example: { en: "12 V relay with a 24 V Zener in the flyback path: the transistor sees about 36.7 V, so take a 60 V part.", ro: "" },
      },
      {
        title: { en: "Clamp an input", ro: "" },
        text: {
          en: "A Zener after a series resistor stops an input from rising above V_Z. Its leakage below V_Z adds an error, so on a 3.3 V ADC input many designers use clamp diodes to the supply instead.",
          ro: "",
        },
        example: { en: "24 V sensor line into a 5 V input: 10 kΩ in series and a 4.7 V Zener. A 30 V fault puts 2.5 mA and 12 mW into the Zener.", ro: "" },
      },
      {
        title: { en: "Shift a level or set a threshold", ro: "" },
        text: {
          en: "A Zener in series drops a fixed voltage. In the base of a transistor it makes a simple voltage detector that switches only when the input passes V_Z + 0.7 V.",
          ro: "",
        },
        example: { en: "A 10 V Zener and an NPN switch an LED on when a 12 V battery passes about 10.7 V. The threshold drifts with the Zener tempco and the −2 mV/°C of the base.", ro: "" },
      },
      {
        title: { en: "Overvoltage crowbar", ro: "" },
        text: {
          en: "A Zener drives the gate of a thyristor across the supply output. If the regulator fails and the output passes V_Z, the thyristor shorts the rail and blows the fuse before the load is damaged.",
          ro: "",
        },
        example: { en: "5 V logic rail: a 6.2 V Zener fires the thyristor at about 6.8 V, under the 7 V absolute maximum of most 5 V logic.", ro: "" },
      },
      {
        title: { en: "Noise source", ro: "" },
        text: {
          en: "Avalanche breakdown happens in random bursts, so a Zener above about 7 V at a small current makes broadband noise of tens of µV to mV. Amplified, it is used to test filters and as a hardware random number source.",
          ro: "",
        },
      },
    ],
    properties: [
      {
        title: { en: "Drift changes sign near 5.6 V", ro: "" },
        text: {
          en: "A 3.3 V Zener falls about 2 mV/°C, a 12 V Zener rises about 8 mV/°C. For the least drift without compensation, pick 5.1 V to 5.6 V.",
          ro: "",
        },
      },
      {
        title: { en: "It heats itself and drifts", ro: "" },
        text: {
          en: "A DO-35 Zener has about 300 K/W to the air. At 0.25 W it runs 75 °C warmer, and a 12 V part rises about 0.6 V while it warms up. Run references at a low, fixed current.",
          ro: "",
        },
      },
      {
        title: { en: "It is noisy", ro: "" },
        text: {
          en: "Avalanche Zeners make far more noise than a resistor of the same r_Z, often 10 µV to 1 mV over the audio band. A capacitor of 10 µF to 100 µF across the Zener filters it, together with the series resistor.",
          ro: "",
        },
      },
      {
        title: { en: "Large capacitance", ro: "" },
        text: {
          en: "The heavily doped junction has tens to hundreds of pF, most at low V_Z. On a fast data line a Zener clamp rounds the edges, so data lines use low-capacitance ESD arrays of about 1 pF instead.",
          ro: "",
        },
      },
      {
        title: { en: "A failed Zener usually shorts", ro: "" },
        text: {
          en: "Overloaded, the junction melts into a short. As a clamp this fails safe for the protected part, but it pulls the rail down and loads the source.",
          ro: "",
        },
      },
    ],
    watch: [
      { en: "V_Z and its tolerance at the current you will really use, not only at I_ZT", ro: "" },
      { en: "Power at the highest input with the load removed, at most half of P_tot", ro: "" },
      { en: "Dynamic resistance and knee current: below about 4.7 V the regulation is weak", ro: "" },
      { en: "Temperature coefficient, lowest near 5.6 V, and self-heating", ro: "" },
      { en: "Leakage below V_Z and capacitance when it clamps a signal", ro: "" },
      { en: "A TL431 or a bandgap reference when the circuit needs better than ±2 %", ro: "" },
    ],
  },
  led: {
    definition: {
      en: "An LED (light-emitting diode) is a diode whose junction turns electrical energy directly into light. The semiconductor material sets the colour and, with it, the forward voltage: about 1.8 V for red and about 3 V for blue and white. The current sets the brightness, so an LED is always driven at a controlled current, never straight from a voltage.",
      ro: "",
    },
    how: [
      {
        en: "In forward bias, electrons from the N side and holes from the P side meet in a thin active layer and recombine. Each recombination releases the bandgap energy E_g. In a direct-bandgap semiconductor such as GaAs, AlInGaP or InGaN, this energy leaves as a photon. Silicon has an indirect bandgap and turns it mostly into heat, which is why there are no silicon LEDs. The photon energy sets the wavelength, λ ≈ 1240 / E_g in nm with E_g in eV, and the forward voltage is close to that energy: V_F ≈ hc / (λe), about 1.9 V at 650 nm and 2.7 V at 460 nm, plus a few tenths of a volt lost in the series resistance.",
        ro: "",
      },
      {
        en: "Red, orange and yellow LEDs use AlInGaP on a GaAs base. Blue, true green and white LEDs use InGaN on sapphire or silicon carbide. A white LED is a blue chip at about 450 nm coated with a yellow phosphor: part of the blue passes, the rest becomes yellow, and the mix looks white. More red in the phosphor gives warm white of 2700 K to 3000 K, less gives cool white of 5000 K to 6500 K. The light leaves in a narrow band, 20 nm to 30 nm wide for a coloured LED.",
        ro: "",
      },
      {
        en: "Like any diode, the current rises exponentially with voltage, so 0.1 V more can double the current. A series resistor or a constant-current driver sets the current, and the light is close to proportional to it. A good white LED gives 150 lm/W to 200 lm/W, against about 15 lm/W for an incandescent bulb. Still, about 60 % to 70 % of the input becomes heat in the chip. At high current and high temperature the efficiency falls (droop), and the light fades slowly over tens of thousands of hours.",
        ro: "",
      },
    ],
    types: [
      {
        name: { en: "Indicator, 3 mm and 5 mm", ro: "" },
        text: {
          en: "Through-hole epoxy lens, 20 mA test current, 15° to 60° beam. The longer lead is the anode, and the flat side of the rim marks the cathode. Used on front panels and breadboards.",
          ro: "",
        },
      },
      {
        name: { en: "SMD chip LED", ro: "" },
        text: {
          en: "0402 to 1206 chips, and 2835, 3528 or 5050 packages for strips. 120° to 140° beam, a few mA to about 150 mA. The standard status light on every board.",
          ro: "",
        },
      },
      {
        name: { en: "High-power and COB", ro: "" },
        text: {
          en: "1 W to 10 W chips at 350 mA to 3 A on a ceramic base, soldered to a metal-core board. COB (chip on board) puts dozens of chips under one phosphor layer, from 10 W to over 100 W, for lamps and floodlights.",
          ro: "",
        },
      },
      {
        name: { en: "RGB and addressable", ro: "" },
        text: {
          en: "Three chips, red, green and blue, in one package, mixed by PWM. Addressable LEDs such as the WS2812B add a driver chip and take colour data over one wire, so hundreds can be chained on one microcontroller pin.",
          ro: "",
        },
      },
      {
        name: { en: "Infrared and ultraviolet", ro: "" },
        text: {
          en: "IR LEDs at 850 nm or 940 nm (GaAs, AlGaAs) for remotes, light barriers and night cameras; they are invisible but run at 1.2 V to 1.6 V and accept pulses of 1 A. UV LEDs from 365 nm to 405 nm cure resins and check banknotes. Deep UV below 280 nm disinfects but harms skin and eyes.",
          ro: "",
        },
      },
      {
        name: { en: "Laser diode", ro: "" },
        text: {
          en: "An LED junction between two mirrors, so the light is amplified by stimulated emission above a threshold current. It gives a narrow, coherent beam, 1 nm wide or less. It needs a driver that tightly limits the current, because a few % over the limit destroys the mirrors. Used in fibre links, barcode readers, lidar and laser pointers.",
          ro: "",
        },
      },
    ],
    uses: [
      {
        title: { en: "Status indication", ro: "" },
        text: {
          en: "An LED on a microcontroller pin through a resistor shows power, activity or faults. Modern LEDs are bright enough at a few mA, so the pin and the supply hardly notice it.",
          ro: "",
        },
        example: { en: "Green SMD LED at 2 mA from 3.3 V: (3.3 − 2.0) / 0.002 = 650 Ω, take 680 Ω. It draws 6.6 mW.", ro: "" },
      },
      {
        title: { en: "General lighting", ro: "" },
        text: {
          en: "White LEDs have replaced bulbs and fluorescent tubes because they give 5 to 10 times more light per watt than a bulb and last 25 000 h to 50 000 h. A lamp uses many LEDs in series, fed by a constant-current driver.",
          ro: "",
        },
        example: { en: "A 9 W bulb replacement gives about 800 lm, as much as a 60 W incandescent bulb.", ro: "" },
      },
      {
        title: { en: "Dimming with PWM", ro: "" },
        text: {
          en: "Lowering the current also shifts the colour slightly. Switching the full current on and off fast keeps the colour, and the eye sees the average. Above about 200 Hz there is no visible flicker, and above about 1 kHz cameras do not show bands either.",
          ro: "",
        },
        example: { en: "20 mA at 25 % duty cycle gives the light of about 5 mA steady, with the colour of 20 mA.", ro: "" },
      },
      {
        title: { en: "Displays", ro: "" },
        text: {
          en: "Seven-segment displays, dot matrices and video walls are LED arrays. A multiplexed display lights one digit or row at a time, fast enough that all seem on, so 4 digits need 12 pins instead of 32.",
          ro: "",
        },
        example: { en: "4 digits multiplexed at 200 Hz: each digit is on 1.25 ms out of 5 ms, so it needs about 4 times the peak current for the same brightness.", ro: "" },
      },
      {
        title: { en: "Optocouplers", ro: "" },
        text: {
          en: "An IR LED and a phototransistor face each other in one package, separated by a plastic gap. The signal crosses as light, so the two sides can be thousands of volts apart. Used in mains supplies and on industrial inputs.",
          ro: "",
        },
        example: { en: "PC817: 5000 V rms isolation, 5 mA in the LED gives 2.5 mA to 30 mA at the transistor, depending on the gain grade.", ro: "" },
      },
      {
        title: { en: "Infrared remote and data links", ro: "" },
        text: {
          en: "An IR LED flashed at 36 kHz to 40 kHz sends codes to a receiver module that ignores steady light. Because the pulses are short, the LED takes several times its DC rating. LEDs and laser diodes also carry data in plastic and glass fibre.",
          ro: "",
        },
        example: { en: "940 nm LED at 300 mA peak with 1/3 duty during each burst: a range of about 10 m to a TSOP receiver.", ro: "" },
      },
      {
        title: { en: "Sensing with light", ro: "" },
        text: {
          en: "An LED is the source in light barriers, smoke detectors, pulse oximeters and optical encoders. Pulse oximeters use red at about 660 nm and IR at about 940 nm, because blood with and without oxygen absorbs them differently.",
          ro: "",
        },
      },
    ],
    properties: [
      {
        title: { en: "Brightness follows current, not voltage", ro: "" },
        text: {
          en: "Near the operating point, 0.1 V more can double the current. Two LEDs of the same type can differ by 0.2 V, so on a fixed voltage one may be dark and the other burn. Set the current, never the voltage.",
          ro: "",
        },
      },
      {
        title: { en: "Heat costs light and life", ro: "" },
        text: {
          en: "A red AlInGaP LED loses about 30 % to 40 % of its light from 25 °C to 85 °C, a white one about 10 %. Lifetime is given as L70, the hours until the light falls to 70 %: often 50 000 h at a stated temperature, much less if the junction runs hotter.",
          ro: "",
        },
      },
      {
        title: { en: "The eye is not linear", ro: "" },
        text: {
          en: "The eye sees brightness roughly on a logarithmic scale. Going from 10 mA to 20 mA doubles the light but looks only a little brighter. PWM dimming needs a gamma curve, or the low steps look like big jumps.",
          ro: "",
        },
      },
      {
        title: { en: "Colour and light vary from part to part", ro: "" },
        text: {
          en: "LEDs are sorted after production into bins of intensity, colour and V_F. White LEDs are sold by colour temperature and CRI, the colour rendering index: CRI 80 is usual, 90 and above is chosen for shops, museums and photography.",
          ro: "",
        },
      },
      {
        title: { en: "An LED also detects light", ro: "" },
        text: {
          en: "Lit by light of its own colour or shorter, an LED gives a small photocurrent and a voltage of up to about its V_F. Some designs use one LED both to show light and to sense ambient light.",
          ro: "",
        },
      },
    ],
    watch: [
      { en: "Forward voltage range against the supply: leave at least 1 V for the resistor at the maximum V_F", ro: "" },
      { en: "Current from the job, a few mA for indicators, under 70 % of the derated maximum", ro: "" },
      { en: "Viewing angle together with mcd, or lumens for lighting", ro: "" },
      { en: "Colour or wavelength, and for white LEDs the colour temperature and CRI", ro: "" },
      { en: "Junction temperature and heatsinking for anything over about 0.2 W", ro: "" },
      { en: "Bin for LEDs that sit side by side and must look the same", ro: "" },
    ],
  },
  photodiode: {
    definition: {
      en: "A photodiode is a diode whose junction is open to light and turns absorbed light into a current. The photocurrent is proportional to the light power over 6 to 9 decades, so it is the standard part for measuring light, not only for detecting it. It is the reverse of an LED: an LED turns current into light, a photodiode turns light into current.",
      ro: "",
    },
    how: [
      {
        en: "A photon with more energy than the bandgap, 1.12 eV for silicon, can free an electron and leave a hole behind. If this happens in or near the depletion region, the built-in field pulls the electron to the N side and the hole to the P side, and a current flows in the outer circuit, in the reverse direction of the diode. Each absorbed photon gives at most one electron, so the current is I_ph = S_λ × P, with S_λ the responsivity in A/W. For silicon it peaks at about 0.6 A/W near 900 nm.",
        ro: "",
      },
      {
        en: "The wavelength range comes from the material. Above about 1100 nm the photon energy is under the silicon bandgap and the light passes through. Blue light under about 400 nm is absorbed so close to the surface that many carriers recombine before they reach the junction. Near-IR light at 900 nm penetrates about 30 µm, so it needs a thick absorbing layer. For 1300 nm and 1550 nm in fibre links, germanium and InGaAs photodiodes are used instead of silicon.",
        ro: "",
      },
      {
        en: "It works in two modes. At zero bias, photovoltaic mode, it has almost no dark current and the lowest noise, which suits precise light meters, but its full junction capacitance makes it slow. With a reverse bias of a few volts to tens of volts, photoconductive mode, the depletion region widens, the capacitance falls 2 to 5 times and the response gets faster, at the cost of more dark current. In both modes a transimpedance amplifier holds the diode voltage constant and turns the current into a voltage: V_out = I_ph × R_f.",
        ro: "",
      },
    ],
    types: [
      {
        name: { en: "PN photodiode", ro: "" },
        text: {
          en: "A plain junction with a thin depletion region. Low dark current and good linearity, but higher capacitance and slower IR response. Common in light meters and in colour and ambient light sensor ICs.",
          ro: "",
        },
      },
      {
        name: { en: "PIN photodiode", ro: "" },
        text: {
          en: "A thick undoped (intrinsic) layer between P and N makes a wide depletion region. It absorbs more IR, has less capacitance and responds in ns. The usual part for IR receivers and data links, such as the BPW34.",
          ro: "",
        },
      },
      {
        name: { en: "Avalanche photodiode (APD)", ro: "" },
        text: {
          en: "Biased close to breakdown, 100 V to 400 V for silicon, so each photo-electron starts an avalanche with an internal gain of 10 to 100 or more. It sees weaker light than a PIN diode, but the gain changes strongly with temperature, so the bias must follow it. Used in lidar, laser rangefinders and long fibre links.",
          ro: "",
        },
      },
      {
        name: { en: "Phototransistor", ro: "" },
        text: {
          en: "A transistor whose base-collector junction is the photodiode. The transistor gain of 100 to 1000 multiplies the photocurrent, so it can drive a pull-up resistor directly. It is slower, around 10 µs, and less linear. Used in slot sensors, encoders and optocouplers.",
          ro: "",
        },
      },
      {
        name: { en: "IR receiver module", ro: "" },
        text: {
          en: "A PIN photodiode with an amplifier, automatic gain control, a band-pass filter at 36 kHz to 56 kHz and a demodulator, under a black daylight filter. It outputs clean logic pulses and ignores sunlight and lamps. The usual receiver for remote controls.",
          ro: "",
        },
      },
      {
        name: { en: "Position-sensitive, arrays and solar cells", ro: "" },
        text: {
          en: "A quadrant or lateral-effect photodiode gives the position of a light spot from the ratio of its currents, to µm. Linear arrays and camera sensors put thousands to millions of photodiodes on one chip. A solar cell is a very large photodiode used at zero bias to deliver power: about 0.5 V to 0.6 V per silicon cell.",
          ro: "",
        },
      },
    ],
    uses: [
      {
        title: { en: "Remote control receivers", ro: "" },
        text: {
          en: "The photodiode in a receiver module sees the 38 kHz bursts of an IR LED across a room. The band-pass filter rejects steady light and the 100 Hz flicker of lamps, which can be thousands of times stronger than the signal.",
          ro: "",
        },
      },
      {
        title: { en: "Optical fibre links", ro: "" },
        text: {
          en: "A small, fast PIN or APD at the end of a fibre turns light pulses back into data. A small area keeps the capacitance under 1 pF, which allows rates of Gbit/s.",
          ro: "",
        },
        example: { en: "InGaAs PIN at 1550 nm with about 0.9 A/W: 10 µW of received light gives 9 µA.", ro: "" },
      },
      {
        title: { en: "Smoke detectors", ro: "" },
        text: {
          en: "An IR LED and a photodiode look into a dark chamber at an angle, so normally no light reaches the diode. Smoke particles scatter some light towards it, and the photocurrent rises from almost zero.",
          ro: "",
        },
      },
      {
        title: { en: "Pulse oximeters and heart rate", ro: "" },
        text: {
          en: "A photodiode measures red and IR light passing through a finger. Each heartbeat changes the blood volume and the light by about 1 % to 2 %. The ratio of the two colours gives the oxygen saturation.",
          ro: "",
        },
        example: { en: "A DC photocurrent of 1 µA carries a pulse of only 10 nA to 20 nA, which is why the amplifier removes the DC part before the gain.", ro: "" },
      },
      {
        title: { en: "Lidar and rangefinders", ro: "" },
        text: {
          en: "A laser sends a short pulse and an APD catches the faint echo. The time of flight gives the distance: light travels 30 cm per ns, there and back, so each ns is 15 cm of range.",
          ro: "",
        },
        example: { en: "Echo after 667 ns: the object is 100 m away.", ro: "" },
      },
      {
        title: { en: "Light meters and ambient light sensors", ro: "" },
        text: {
          en: "A photodiode with a filter that copies the eye response measures illuminance in lux. Phones and displays use the same idea to set screen brightness. Because the current is linear over many decades, one diode covers moonlight to sunlight.",
          ro: "",
        },
        example: { en: "Moonlight is about 0.1 lx, direct sunlight about 100 000 lx: a range of 10⁶, which needs a switched or logarithmic gain.", ro: "" },
      },
      {
        title: { en: "Encoders, barcodes and light barriers", ro: "" },
        text: {
          en: "A photodiode or phototransistor sees a beam interrupted by a slotted disc, a printed bar or an object. Counting the pulses gives position, speed or a code.",
          ro: "",
        },
        example: { en: "A disc with 500 slots on a motor at 3000 rpm gives 25 000 pulses per second, so the sensor must respond well under 40 µs.", ro: "" },
      },
    ],
    properties: [
      {
        title: { en: "Linear over a huge range", ro: "" },
        text: {
          en: "Read with a transimpedance amplifier, the current stays proportional to light from pA to mA. With only a load resistor it stops being linear once the voltage across it reaches about 0.3 V, because the diode starts to conduct forward.",
          ro: "",
        },
      },
      {
        title: { en: "Dark current doubles every 10 °C", ro: "" },
        text: {
          en: "A diode with 1 nA at 25 °C has about 64 nA at 85 °C. That sets the weakest light you can measure in a hot device. Zero bias removes most of it.",
          ro: "",
        },
      },
      {
        title: { en: "Capacitance limits the speed", ro: "" },
        text: {
          en: "Capacitance grows with area, about 10 pF per mm² at zero bias for common parts. A large area collects more light but responds slower. The speed in a real circuit is set by this capacitance together with the amplifier, not by the diode alone.",
          ro: "",
        },
      },
      {
        title: { en: "Sunlight is the biggest noise", ro: "" },
        text: {
          en: "Direct sunlight brings about 1 mW per mm² onto a bare diode, far more than a typical IR signal. Daylight filters, a modulated source and AC coupling separate the signal from it.",
          ro: "",
        },
      },
      {
        title: { en: "Any diode is a photodiode", ro: "" },
        text: {
          en: "Glass diodes, LEDs and even chips in clear packages react to light. A wafer-level package without a black coating can reset when a camera flash hits it.",
          ro: "",
        },
      },
    ],
    watch: [
      { en: "Spectral range and filter matched to the light source: daylight filter for IR, eye-response filter for lux", ro: "" },
      { en: "Responsivity at your wavelength, to know the photocurrent range", ro: "" },
      { en: "Area against capacitance: large for weak light, small for speed", ro: "" },
      { en: "Dark current at the highest temperature, against the weakest signal", ro: "" },
      { en: "Bias mode and an amplifier with pA input current", ro: "" },
      { en: "A phototransistor or a receiver module when you only need on and off", ro: "" },
    ],
  },
};
