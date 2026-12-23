import type { ComponentOverview } from "./types";

export const transistorOverview: Record<string, ComponentOverview> = {
  npn: {
    definition: {
      en: "An NPN transistor is a three-terminal silicon part in which a small current into the base controls a current about 100 times larger from collector to emitter. It is a current amplifier and a switch in one part. Unlike a MOSFET, it needs a steady base current to stay on, and in return it gives the highest gain per milliampere of any common transistor.",
      ro: "",
    },
    how: [
      {
        en: "The chip is three layers: a heavily doped N emitter, a thin P base, about 1 µm or less, and an N collector. With about 0.65 V from base to emitter, the emitter injects electrons into the base. The base is so thin that about 99 % of them cross it before they recombine, and the reverse-biased collector junction sweeps them out. The remaining 1 % forms the base current, which is why I_C ≈ β × I_B with β around 100.",
        ro: "",
      },
      {
        en: "The real control is the base-emitter voltage, through an exponential law: I_C = I_S × e^(V_BE / V_T), with V_T ≈ 26 mV at room temperature. Every 18 mV more on V_BE doubles the collector current, and every 60 mV multiplies it by 10. The transconductance is g_m = I_C / 26 mV, so 38 mA/V at 1 mA. β is only the ratio that comes out of the physics, and it varies 3 to 7 times between parts of the same type.",
        ro: "",
      },
      {
        en: "A transistor works in three regions. In cutoff, V_BE is under about 0.5 V and only nanoamperes flow. In the active region the base-emitter junction is forward biased, the base-collector junction is reverse biased (collector above the base), and I_C follows the base, which is how amplifiers use it. In saturation the base gets more current than I_C / β needs, the collector drops to 0.1 V to 0.3 V above the emitter, and the transistor acts as a closed switch.",
        ro: "",
      },
    ],
    types: [
      {
        name: { en: "Small-signal", ro: "" },
        text: {
          en: "TO-92 or SOT-23, 100 mA to 600 mA, 40 V to 60 V, f_T around 300 MHz. BC547, 2N3904, 2N2222A. Used for switching small loads and in amplifier stages.",
          ro: "",
        },
      },
      {
        name: { en: "Power", ro: "" },
        text: {
          en: "TO-126, TO-220, TO-247 or TO-3, from 1 A to 15 A and more. The large chip lowers β to 20 to 70 at several amperes and f_T to a few MHz. Used in linear audio outputs and series regulators.",
          ro: "",
        },
      },
      {
        name: { en: "Darlington", ro: "" },
        text: {
          en: "Two transistors in one package, the first feeding the base of the second. β reaches 1000 or more, but V_BE is about 1.2 V to 1.4 V and the drop when on never goes under about 0.7 V.",
          ro: "",
        },
      },
      {
        name: { en: "RF", ro: "" },
        text: {
          en: "A very thin base and small chip give f_T of 5 GHz and more, at currents of 10 mA to 50 mA. Used in antenna amplifiers and oscillators, in SOT-23 or smaller packages.",
          ro: "",
        },
      },
      {
        name: { en: "Pre-biased (digital)", ro: "" },
        text: {
          en: "The base resistor and a base-emitter resistor are built in, for example 10 kΩ and 10 kΩ. A logic pin drives the base directly, which saves two parts per switch.",
          ro: "",
        },
      },
      {
        name: { en: "Arrays", ro: "" },
        text: {
          en: "Several transistors on one chip. The ULN2003 holds seven Darlingtons for 50 V and 500 mA each, with base resistors and flyback diodes, for relays, stepper motors and lamp banks.",
          ro: "",
        },
      },
    ],
    uses: [
      {
        title: { en: "Switch a load from a logic pin", ro: "" },
        text: {
          en: "A GPIO pin gives 10 mA to 20 mA. An NPN on the low side lets it switch a load ten times larger, on a supply higher than the logic. The base is overdriven so the transistor saturates and wastes little power.",
          ro: "",
        },
        example: { en: "5 V buzzer at 30 mA from a 3.3 V pin: I_B = 3 mA, R_B = (3.3 − 0.8) / 3 mA ≈ 830 Ω, take 820 Ω.", ro: "" },
      },
      {
        title: { en: "Common-emitter amplifier", ro: "" },
        text: {
          en: "The input goes to the base, the output is taken at the collector. It gives voltage gain and inverts the signal. A resistor in the emitter sets the gain to about R_C / R_E, almost independent of β.",
          ro: "",
        },
        example: { en: "12 V, I_C = 1 mA, R_C = 4.7 kΩ, R_E = 470 Ω: gain ≈ −4700 / (470 + 26) ≈ −9.5.", ro: "" },
      },
      {
        title: { en: "Emitter follower (buffer)", ro: "" },
        text: {
          en: "The output at the emitter follows the base, 0.65 V lower, with a voltage gain just under 1. The input sees the load multiplied by β, so a weak source can drive a heavy load.",
          ro: "",
        },
        example: { en: "β = 100 and a 1 kΩ emitter load: the base sees about 100 kΩ.", ro: "" },
      },
      {
        title: { en: "Constant-current source", ro: "" },
        text: {
          en: "Hold the base at a fixed voltage and put a resistor in the emitter. The emitter voltage, and so the current, stays fixed whatever the collector voltage does, within the compliance range.",
          ro: "",
        },
        example: { en: "Base at 2.5 V from a reference, R_E = 180 Ω: I = (2.5 − 0.65) / 180 ≈ 10 mA for an LED string.", ro: "" },
      },
      {
        title: { en: "Current mirror and differential pair", ro: "" },
        text: {
          en: "Two matched transistors with the same V_BE carry the same current, so one current copies another. Two transistors sharing one emitter current split it by the difference of their base voltages. These two cells are the core of every op-amp and comparator.",
          ro: "",
        },
        example: { en: "A pair with a 1 mA tail current moves almost all of it to one side with only about ±100 mV between the bases.", ro: "" },
      },
      {
        title: { en: "Measure temperature", ro: "" },
        text: {
          en: "At a constant current, V_BE falls by about 2 mV/°C. Many temperature sensor ICs and the internal sensors of microcontrollers measure the V_BE difference at two currents, which is exactly proportional to absolute temperature.",
          ro: "",
        },
        example: { en: "Currents in a 10:1 ratio give ΔV_BE = V_T × ln 10 ≈ 59 mV at 25 °C, changing by 0.2 mV/°C.", ro: "" },
      },
      {
        title: { en: "Oscillators", ro: "" },
        text: {
          en: "Two transistors that switch each other through capacitors form an astable multivibrator, the classic LED blinker. One transistor with an LC or crystal network forms a Colpitts oscillator from kHz up to hundreds of MHz.",
          ro: "",
        },
        example: { en: "Astable with 47 kΩ and 10 µF on each side: T ≈ 1.39 × RC = 0.65 s, about 1.5 Hz.", ro: "" },
      },
    ],
    properties: [
      {
        title: { en: "Heat makes it conduct more", ro: "" },
        text: {
          en: "At a fixed V_BE the current roughly doubles for every 10 °C. A hot transistor draws more, heats more, and can run away. An emitter resistor with 0.1 V to 1 V across it stops this, because more current lowers V_BE.",
          ro: "",
        },
      },
      {
        title: { en: "The collector is not an ideal current source", ro: "" },
        text: {
          en: "Higher V_CE narrows the base and raises I_C slightly. This Early effect is given as V_A, 50 V to 100 V for small parts. The output resistance is V_A / I_C, so 100 kΩ at 1 mA, and a single stage can give at most about V_A / 26 mV ≈ 3000 of gain.",
          ro: "",
        },
      },
      {
        title: { en: "Saturation slows the turn-off", ro: "" },
        text: {
          en: "A saturated base stores extra charge, which must leave before the collector current falls. The storage time is up to about 200 ns for a 2N3904 and several µs for power parts. Schottky-clamped and MOSFET switches avoid it.",
          ro: "",
        },
      },
      {
        title: { en: "The base-emitter junction breaks at 5 V to 6 V reverse", ro: "" },
        text: {
          en: "Pulling the base more than about 6 V below the emitter makes it act as a Zener. Even short breakdowns lower β for good, so circuits with large negative swings on the base add a diode.",
          ro: "",
        },
      },
      {
        title: { en: "Power alone does not set the limit", ro: "" },
        text: {
          en: "At high V_CE, current crowds into hot spots of the chip, called second breakdown. The SOA graph of a power transistor at 50 V may allow only a third of the current that P_tot / V_CE suggests.",
          ro: "",
        },
      },
    ],
    watch: [
      { en: "V_CEO with margin over the highest supply, including the spikes from coils", ro: "" },
      { en: "Minimum β at your collector current, not the typical value at the best current", ro: "" },
      { en: "Power and junction temperature in the package you use, from R_thJA", ro: "" },
      { en: "f_T for amplifiers and the storage time for fast switching", ro: "" },
      { en: "Bias stability: an emitter resistor where the transistor works in the active region", ro: "" },
      { en: "Above about 0.5 A from a logic pin, compare with a logic-level MOSFET", ro: "" },
    ],
  },
  pnp: {
    definition: {
      en: "A PNP transistor is the mirror image of the NPN: the same three layers with the doping reversed, P emitter, N base and P collector. Current flows from emitter to collector when a small current is pulled out of the base, with the base about 0.65 V below the emitter. Its job is to switch or control from the positive side, so circuits use it where the load must stay connected to ground.",
      ro: "",
    },
    how: [
      {
        en: "In a PNP the emitter injects holes, not electrons, into the base. Everything else is the same physics as in an NPN, with every voltage and current reversed: I_C = I_S × e^(V_EB / V_T), the same 26 mV and the same 60 mV per decade. Datasheets therefore print V_CEO, I_C and V_CE(sat) as negative numbers.",
        ro: "",
      },
      {
        en: "Holes move about 2 to 3 times slower than electrons in silicon. For the same chip size a PNP has somewhat lower β, lower f_T and a little more saturation voltage than its NPN twin. Makers enlarge the PNP chip of a complementary pair so the two match within about 20 to 30 %.",
        ro: "",
      },
      {
        en: "The control is easiest to remember as a rule: the PNP is off when its base is at the emitter voltage, and on when the base is pulled about 0.7 V or more below it. As a high-side switch the emitter sits on the supply, so the base must be pulled down for on and pulled up to that same supply for off. A logic pin can do this only if its high level reaches the emitter voltage.",
        ro: "",
      },
    ],
    types: [
      {
        name: { en: "Small-signal", ro: "" },
        text: {
          en: "TO-92 or SOT-23, −100 mA to −600 mA, −40 V to −60 V. BC557, 2N3906, 2N2907A, each the complement of a common NPN. Used for high-side switches up to a few hundred mA and in analog stages.",
          ro: "",
        },
      },
      {
        name: { en: "Power and complementary pairs", ro: "" },
        text: {
          en: "BD140, TIP42, MJ2955 and others, sold as matched partners of NPN power parts. Used in push-pull audio outputs and motor drivers, where each half of the signal needs one device.",
          ro: "",
        },
      },
      {
        name: { en: "Darlington PNP", ro: "" },
        text: {
          en: "Two PNP stages in one package, such as the TIP125, with β of 1000 or more. The base sits 1.2 V to 1.4 V below the emitter when on, and the drop stays above about 0.7 V.",
          ro: "",
        },
      },
      {
        name: { en: "Low-saturation", ro: "" },
        text: {
          en: "Chips designed for a drop of 50 mV to 150 mV at 1 A, in SOT-23 or SOT-89. Used where a PNP must waste little voltage, such as battery switches and charger paths.",
          ro: "",
        },
      },
      {
        name: { en: "Matched pairs and pre-biased", ro: "" },
        text: {
          en: "Two PNPs on one chip match V_BE within a few mV, for precise current mirrors. Pre-biased PNPs have the base resistors built in, as with the NPN versions.",
          ro: "",
        },
      },
    ],
    uses: [
      {
        title: { en: "High-side switch", ro: "" },
        text: {
          en: "The PNP sits between the supply and the load, so the load keeps its ground. This matters for sensors and modules that share ground and data lines with the MCU. A low-side switch would lift their ground and corrupt the signals.",
          ro: "",
        },
        example: { en: "3.3 V GPS module at 30 mA, on the same 3.3 V rail as the MCU: pin low turns it on, I_B ≈ 3 mA through 820 Ω.", ro: "" },
      },
      {
        title: { en: "Push-pull output stage", ro: "" },
        text: {
          en: "An NPN pushes current into the load on the positive half and a PNP pulls it out on the negative half. Each emitter follows the input. Two diodes or a V_BE multiplier between the bases keep both slightly on, which removes the crossover distortion around zero, called class AB.",
          ro: "",
        },
        example: { en: "BD139 and BD140 with 0.47 Ω emitter resistors and 20 mA of idle current drive an 8 Ω speaker to a few watts on ±12 V.", ro: "" },
      },
      {
        title: { en: "Current mirror on the positive rail", ro: "" },
        text: {
          en: "Current mirrors that source current into a load from the positive supply are built with PNPs. Op-amps use them as the active load of the input pair, which gives a stage gain of a few thousand.",
          ro: "",
        },
        example: { en: "Two BC557s and a 4.7 kΩ resistor from 5 V to ground set about (5 − 0.65) / 4700 ≈ 0.93 mA in both branches.", ro: "" },
      },
      {
        title: { en: "Pass element of a regulator", ro: "" },
        text: {
          en: "In an LDO the pass transistor is a PNP or a P-channel MOSFET, so it can stay saturated with the input only a little above the output. An NPN follower would need its base above the output by 0.7 V plus the driver headroom.",
          ro: "",
        },
        example: { en: "The LM2940 uses a PNP pass element and drops about 0.5 V at 1 A, against 2 V for the NPN-based 7805.", ro: "" },
      },
      {
        title: { en: "Level shifting", ro: "" },
        text: {
          en: "A PNP with its emitter on a higher rail turns a signal referred to that rail into one referred to ground. It reads current-sense voltages on the high side and drives the gates of P-channel MOSFETs.",
          ro: "",
        },
      },
      {
        title: { en: "Reverse-battery and power-path switches", ro: "" },
        text: {
          en: "A saturated low-drop PNP can choose between a USB supply and a battery, or switch a battery to the load with 0.1 V of loss. P-channel MOSFETs have taken most of this job above a few hundred mA.",
          ro: "",
        },
      },
    ],
    properties: [
      {
        title: { en: "A 3.3 V pin cannot turn off a 5 V PNP", ro: "" },
        text: {
          en: "With the emitter at 5 V, a pin at logic 1 still leaves the base 1.7 V below it, so the PNP stays on. Worse, current flows from the 5 V rail through the base into the pin's protection diode. Add an NPN or N-channel MOSFET to pull the base down.",
          ro: "",
        },
      },
      {
        title: { en: "The logic is inverted", ro: "" },
        text: {
          en: "Pin low means load on. At reset a pin floats or is pulled low, which can switch the load on for a moment. A 10 kΩ to 100 kΩ resistor from base to emitter keeps it off until the firmware takes control.",
          ro: "",
        },
      },
      {
        title: { en: "Emitter and collector are not interchangeable", ro: "" },
        text: {
          en: "The transistor still works reversed, but β falls to about 5 to 10. A swapped part on a board often seems to work at low current and then heats at full load.",
          ro: "",
        },
      },
      {
        title: { en: "Complementary is not identical", ro: "" },
        text: {
          en: "Even matched pairs differ by tens of percent in β and f_T. In a push-pull stage this makes the positive and negative halves slightly different, which shows up as even-order distortion until negative feedback corrects it.",
          ro: "",
        },
      },
      {
        title: { en: "Its drop comes off the load supply", ro: "" },
        text: {
          en: "On the high side, every 0.1 V of V_CE(sat) is 0.1 V less at the load. A 3.3 V device behind a PNP that drops 0.3 V gets 3.0 V, often near its minimum. A P-channel MOSFET of 50 mΩ drops 5 mV at 100 mA.",
          ro: "",
        },
      },
    ],
    watch: [
      { en: "The magnitude of V_CEO and I_C, read past the minus sign, with the same margins as for an NPN", ro: "" },
      { en: "Whether the driver's high level reaches the emitter voltage, or a pull-down transistor is needed", ro: "" },
      { en: "V_CE(sat) at your current, compared with the voltage the load needs", ro: "" },
      { en: "A base-emitter resistor so the load stays off at reset", ro: "" },
      { en: "For push-pull stages, the complementary partner the maker lists", ro: "" },
    ],
  },
  nmos: {
    definition: {
      en: "An N-channel MOSFET is a transistor whose gate voltage, not a current, controls the current between drain and source. The gate is insulated by a glass-like oxide, so at DC it draws only picoamperes. When fully on it behaves like a small resistor, from ohms down to about 1 mΩ, which makes it the standard switch of power electronics and the building block of all CMOS logic.",
      ro: "",
    },
    how: [
      {
        en: "The gate, the oxide and the P-type silicon under it form a capacitor. A positive gate voltage pushes the holes away and pulls electrons to the surface. Above the threshold voltage V_th, typically 1 V to 4 V, the electrons form a thin N-type layer, the inversion channel, that connects the N-type source and drain. The higher V_GS rises above V_th, the more electrons the channel holds and the lower its resistance.",
        ro: "",
      },
      {
        en: "With a small V_DS the channel is a resistor set by the gate: this is the triode or ohmic region, where switches work. When V_DS exceeds V_GS − V_th the channel pinches off near the drain and the current stops rising: this is saturation, where amplifiers work. There the current follows a square law, I_D = (k/2) × (V_GS − V_th)², so the transconductance is g_m = 2 × I_D / (V_GS − V_th). At equal current a MOSFET has several times less g_m than a bipolar transistor.",
        ro: "",
      },
      {
        en: "A power MOSFET is built vertically: thousands to millions of small cells in parallel, with the source and gate on top and the drain on the back of the chip. The trench types etch the gates into the silicon to pack more cells per mm². This structure also forms a P-N junction from source to drain, the body diode, which conducts when the drain goes below the source. So a single MOSFET blocks voltage in one direction only.",
        ro: "",
      },
    ],
    types: [
      {
        name: { en: "Small-signal", ro: "" },
        text: {
          en: "2N7000, BSS138: TO-92 or SOT-23, 50 V to 60 V, about 200 mA, a few ohms when on. Used for level shifters, logic inverters and switching LEDs.",
          ro: "",
        },
      },
      {
        name: { en: "Logic-level power", ro: "" },
        text: {
          en: "R_DS(on) is specified at V_GS = 2.5 V or 4.5 V, so a microcontroller pin turns it fully on. From SOT-23 parts with tens of mΩ to packages with under 1 mΩ.",
          ro: "",
        },
      },
      {
        name: { en: "Standard-gate power", ro: "" },
        text: {
          en: "Specified at V_GS = 10 V, with V_th up to 4 V, such as the IRF540N. Driven by a gate driver from a 10 V to 15 V supply, in converters and motor drives.",
          ro: "",
        },
      },
      {
        name: { en: "P-channel", ro: "" },
        text: {
          en: "The complement: on when the gate is pulled below the source. Holes are slower, so for the same size R_DS(on) is about 2 to 3 times higher. Used as high-side switches and for reverse-polarity protection.",
          ro: "",
        },
      },
      {
        name: { en: "Depletion-mode", ro: "" },
        text: {
          en: "The channel exists at V_GS = 0 and a negative gate voltage turns it off. Rare, used as start-up current sources in mains power supplies.",
          ro: "",
        },
      },
      {
        name: { en: "SiC and GaN", ro: "" },
        text: {
          en: "Silicon carbide MOSFETs block 650 V to 1700 V with low loss, for electric car inverters and chargers. GaN transistors switch at MHz with very low gate charge, for small USB-C chargers. Both need careful gate drive.",
          ro: "",
        },
      },
    ],
    uses: [
      {
        title: { en: "Low-side switch", ro: "" },
        text: {
          en: "The source goes to ground, the drain to the load, and the gate to a logic pin. Because the gate draws no DC current, one pin can switch amperes. The loss is only I² × R_DS(on).",
          ro: "",
        },
        example: { en: "2 A solenoid, R_DS(on) = 30 mΩ: P = 2² × 0.03 = 0.12 W, a rise of about 12 °C in SOT-23 on copper.", ro: "" },
      },
      {
        title: { en: "PWM for motors and LEDs", ro: "" },
        text: {
          en: "Switched on and off at kHz, the MOSFET sets the average power by the duty cycle. It is almost always fully on or fully off, so it loses little power in either state.",
          ro: "",
        },
        example: { en: "12 V fan at 25 kHz and 40 % duty: average 4.8 V, with the switching edges above the audible range.", ro: "" },
      },
      {
        title: { en: "Switching converters", ro: "" },
        text: {
          en: "Buck, boost and flyback converters chop the input with a MOSFET at 100 kHz to a few MHz. Synchronous converters replace the diode with a second MOSFET, which drops millivolts instead of 0.4 V.",
          ro: "",
        },
        example: { en: "At 3 A a 0.4 V Schottky loses 1.2 W, while a 10 mΩ MOSFET loses 0.09 W.", ro: "" },
      },
      {
        title: { en: "H-bridge", ro: "" },
        text: {
          en: "Four MOSFETs around a DC motor let current flow either way, so the motor runs forward, backward or brakes. The body diodes carry the motor current during the dead time when all four are off.",
          ro: "",
        },
        example: { en: "A dead time of 200 ns to 1 µs keeps the two MOSFETs of one leg from conducting together and shorting the supply.", ro: "" },
      },
      {
        title: { en: "CMOS logic and analog switches", ro: "" },
        text: {
          en: "An N-channel and a P-channel MOSFET in series form an inverter that draws current only while it switches. Billions of such pairs make processors and memories. The same pair in parallel makes an analog switch that passes signals in both directions.",
          ro: "",
        },
      },
      {
        title: { en: "Ideal diode and reverse-polarity protection", ro: "" },
        text: {
          en: "A MOSFET placed so that its body diode points the right way conducts with the channel when the supply is correct, and blocks when the battery is reversed. It drops millivolts instead of the 0.7 V of a series diode.",
          ro: "",
        },
        example: { en: "5 A from a 12 V battery: a series diode loses 3.5 W, a 5 mΩ MOSFET 0.125 W.", ro: "" },
      },
      {
        title: { en: "Load switch", ro: "" },
        text: {
          en: "A P-channel MOSFET, or an N-channel one with a charge pump, cuts the supply of a whole block, such as a sensor or radio, while the device sleeps. Integrated load switches add soft start and current limit.",
          ro: "",
        },
      },
    ],
    properties: [
      {
        title: { en: "The gate is a capacitor, not an open circuit", ro: "" },
        text: {
          en: "Switching means moving the gate charge Q_g, from 1 nC to over 100 nC. During the edge V_GS stays flat on the Miller plateau while the drain voltage swings. A pin with 20 mA needs about 2.5 µs to move 50 nC, which is why fast converters use gate drivers of 1 A to 4 A.",
          ro: "",
        },
      },
      {
        title: { en: "R_DS(on) rises with temperature", ro: "" },
        text: {
          en: "It goes up about 1.5 to 2 times from 25 °C to 125 °C. A hot part takes less current, so MOSFETs share current when placed in parallel, unlike bipolar transistors. In linear operation at low V_GS the opposite holds and hot spots can form.",
          ro: "",
        },
      },
      {
        title: { en: "The oxide breaks easily", ro: "" },
        text: {
          en: "The gate oxide is tens of nanometres thick, and the V_GS rating is only ±8 V to ±20 V. A static discharge from a finger of 1 kV or more can destroy a bare gate. Handle parts with ESD care and never exceed the V_GS rating, not even with a short spike.",
          ro: "",
        },
      },
      {
        title: { en: "A floating gate keeps its state", ro: "" },
        text: {
          en: "With no path to discharge, the gate holds its charge for seconds or minutes, or picks up noise and sits half on. A half-on power MOSFET can overheat in seconds. A 10 kΩ to 100 kΩ resistor from gate to source sets a defined off state.",
          ro: "",
        },
      },
      {
        title: { en: "Higher voltage costs resistance", ro: "" },
        text: {
          en: "For silicon, R_DS(on) at a given chip area grows about with V_DS raised to the power 2.5. A 600 V part has hundreds of times the resistance of a 30 V part of the same size, which is why SiC and GaN exist.",
          ro: "",
        },
      },
    ],
    watch: [
      { en: "R_DS(on) specified at the gate voltage you really have, not only at 10 V", ro: "" },
      { en: "V_DS with 1.5 to 2 times margin over the supply and its spikes", ro: "" },
      { en: "Heat from I² × R_DS(on) at 125 °C and the copper area under the package", ro: "" },
      { en: "Gate charge against the drive current and the PWM frequency", ro: "" },
      { en: "Maximum V_GS, and a gate-source resistor for a defined off state", ro: "" },
      { en: "Body diode direction and an external flyback diode for inductive loads", ro: "" },
    ],
  },
  opamp: {
    definition: {
      en: "An operational amplifier is an integrated circuit that amplifies the voltage difference between its two inputs by 100 000 times or more. On its own that gain is too large and too uncertain to use. With negative feedback through a few resistors it becomes an amplifier, filter or buffer whose behaviour is set by those resistors, not by the chip.",
      ro: "",
    },
    how: [
      {
        en: "Inside there are usually three stages. A differential pair of bipolar, JFET or MOS transistors senses the difference between the + and − inputs. A high-gain stage turns that into a large voltage swing, and a push-pull output stage supplies the load current. The total open-loop gain is 10⁵ to 10⁶, so 1 V at the output needs only 1 µV to 10 µV between the inputs.",
        ro: "",
      },
      {
        en: "With negative feedback, part of the output goes back to the − input. The output then moves until the two inputs are equal, within those microvolts. This gives the two working rules: the inputs draw no current, and with feedback the voltage between them is zero. From these two rules you can work out almost any op-amp circuit, such as the non-inverting gain G = 1 + R_f / R_g.",
        ro: "",
      },
      {
        en: "The gain falls with frequency. Makers add an internal capacitor, the compensation, so the gain drops by 20 dB per decade and the loop stays stable even at a gain of 1. The product of gain and bandwidth is constant: a 1 MHz op-amp gives a gain of 10 up to about 100 kHz. The output also cannot change faster than the slew rate, 0.3 V/µs to thousands of V/µs, which limits large fast signals.",
        ro: "",
      },
    ],
    types: [
      {
        name: { en: "General purpose", ro: "" },
        text: {
          en: "LM358, LM324, TL072: cheap, 1 MHz to 3 MHz, offset of a few mV. Fine for gains under about 20 and signals under about 10 kHz.",
          ro: "",
        },
      },
      {
        name: { en: "Rail-to-rail CMOS", ro: "" },
        text: {
          en: "Run from 1.8 V to 5.5 V, with inputs and output that reach within tens of mV of both rails, and pA of bias current. The usual choice next to a 3.3 V microcontroller.",
          ro: "",
        },
      },
      {
        name: { en: "Precision and zero-drift", ro: "" },
        text: {
          en: "Trimmed bipolar parts reach 25 µV of offset. Zero-drift, or chopper, parts correct themselves continuously to under 10 µV and 0.05 µV/°C. Used for shunts, strain gauges and thermocouples.",
          ro: "",
        },
      },
      {
        name: { en: "Low-noise and audio", ro: "" },
        text: {
          en: "NE5532 and similar bipolar parts, 1 nV/√Hz to 5 nV/√Hz, able to drive 600 Ω. Used in microphone preamps, mixers and DAC output stages.",
          ro: "",
        },
      },
      {
        name: { en: "High-speed", ro: "" },
        text: {
          en: "GBW of 100 MHz to several GHz and slew rates of hundreds of V/µs. Used for video, ADC drivers and photodiode receivers. They need careful layout and often a minimum gain.",
          ro: "",
        },
      },
      {
        name: { en: "Instrumentation amplifier", ro: "" },
        text: {
          en: "Three op-amps and laser-trimmed resistors on one chip, with gain set by one resistor. Both inputs are high-impedance and common-mode rejection is 90 dB to 120 dB. Used for bridges and sensors with small differential signals on a large common voltage.",
          ro: "",
        },
      },
    ],
    uses: [
      {
        title: { en: "Buffer (voltage follower)", ro: "" },
        text: {
          en: "Output tied to the − input, signal to the + input: gain practically equal to 1. The input loads the source with picoamperes, the output can give milliamperes. It isolates a divider or a sensor from the load.",
          ro: "",
        },
        example: { en: "A 100 kΩ potentiometer into an ADC with 5 pF sampling capacitor: buffered, the reading settles in microseconds instead of drooping.", ro: "" },
      },
      {
        title: { en: "Non-inverting and inverting amplifiers", ro: "" },
        text: {
          en: "Two resistors set the gain: 1 + R_f / R_g non-inverting, −R_f / R_in inverting. The accuracy is that of the resistors, so 1 % resistors give about 2 % gain error regardless of the chip.",
          ro: "",
        },
        example: { en: "Inverting, R_in = 10 kΩ, R_f = 47 kΩ: gain −4.7, input resistance 10 kΩ.", ro: "" },
      },
      {
        title: { en: "Summing and difference amplifiers", ro: "" },
        text: {
          en: "Several inputs into the − node through resistors add up, as in an audio mixer. Four resistors give V_out = (R2 / R1) × (V+ − V−), which measures a current shunt or removes a common offset.",
          ro: "",
        },
        example: { en: "10 mΩ shunt, 2 A, R2 / R1 = 100 kΩ / 1 kΩ: 20 mV becomes 2.0 V.", ro: "" },
      },
      {
        title: { en: "Active filters", ro: "" },
        text: {
          en: "Resistors and capacitors around an op-amp make low-pass, high-pass and band-pass filters with gain and a low output impedance, without inductors. A Sallen-Key stage gives two poles, 40 dB per decade, per op-amp.",
          ro: "",
        },
        example: { en: "Anti-alias filter before a 10 kHz sampling ADC: two Sallen-Key stages with f_c = 2 kHz cut 5 kHz by about 30 dB.", ro: "" },
      },
      {
        title: { en: "Integrator and transimpedance amplifier", ro: "" },
        text: {
          en: "A capacitor in the feedback path makes the output the integral of the input, used in PID controllers and waveform generators. A resistor in the feedback, with a current at the − input, turns current into voltage: V_out = −I × R_f. This is how photodiodes are read.",
          ro: "",
        },
        example: { en: "Photodiode at 1 µA with R_f = 1 MΩ: 1 V out. A JFET or CMOS input is needed, because 100 nA of bias would be a 10 % error.", ro: "" },
      },
      {
        title: { en: "Precision rectifier and peak detector", ro: "" },
        text: {
          en: "A diode inside the feedback loop loses its 0.6 V drop, because the op-amp raises its output until the result is right. This rectifies or holds the peak of millivolt signals.",
          ro: "",
        },
        example: { en: "A 50 mV audio signal, which a plain diode would not pass at all, gives a clean 50 mV half-wave.", ro: "" },
      },
      {
        title: { en: "Oscillators and Schmitt triggers", ro: "" },
        text: {
          en: "Positive feedback through two resistors gives hysteresis, so a noisy input switches cleanly. Adding an RC network makes a square-wave oscillator, and a Wien bridge makes a low-distortion sine. For fast edges a real comparator is the better part.",
          ro: "",
        },
        example: { en: "Wien bridge with 10 kΩ and 16 nF: f = 1 / (2πRC) ≈ 1 kHz.", ro: "" },
      },
    ],
    properties: [
      {
        title: { en: "The output cannot reach the rails", ro: "" },
        text: {
          en: "Older parts stop 1 V to 2 V from each rail. On a single 5 V supply an LM358 output tops out at about 3.5 V. Even rail-to-rail outputs stop 10 mV to 100 mV short, more at higher load current.",
          ro: "",
        },
      },
      {
        title: { en: "Offset is amplified too", ro: "" },
        text: {
          en: "Every op-amp behaves as if a small voltage source, 10 µV to 5 mV, sat in series with one input. The circuit multiplies it by its noise gain, 1 + R_f / R_g, so a gain-of-1000 stage can turn 2 mV into 2 V of error.",
          ro: "",
        },
      },
      {
        title: { en: "Input technology sets the bias current", ro: "" },
        text: {
          en: "Bipolar inputs draw 10 nA to 1 µA, JFET inputs tens of pA, CMOS inputs about 1 pA at room temperature. JFET and CMOS bias currents double every 10 °C, so at 85 °C they are about 60 times higher than at 25 °C.",
          ro: "",
        },
      },
      {
        title: { en: "Capacitive loads cause oscillation", ro: "" },
        text: {
          en: "The output resistance and a load capacitance add a delay inside the feedback loop. A few hundred pF, such as a cable, can make a buffer ring or oscillate. A series resistor of 20 Ω to 100 Ω at the output fixes it.",
          ro: "",
        },
      },
      {
        title: { en: "Some parts invert outside the input range", ro: "" },
        text: {
          en: "Driving the inputs beyond the common-mode range can flip the output to the opposite rail, called phase reversal, on some JFET parts such as the TL07x. In a control loop this turns negative feedback into positive feedback and locks the system.",
          ro: "",
        },
      },
    ],
    watch: [
      { en: "Supply voltage and whether the part works on a single supply", ro: "" },
      { en: "Input common-mode range and output swing at your load, especially near ground", ro: "" },
      { en: "GBW at least 10 times gain × highest frequency, and enough slew rate", ro: "" },
      { en: "Offset, drift and bias current multiplied by the gain, against the accuracy you need", ro: "" },
      { en: "Noise for small signals and supply current for batteries", ro: "" },
      { en: "A comparator, not an op-amp, for threshold decisions", ro: "" },
    ],
  },
  regulator: {
    definition: {
      en: "A voltage regulator is a circuit, usually one IC, that keeps its output at a fixed voltage while the input voltage and the load current change. A linear regulator does this by burning the extra voltage as heat in a transistor. A switching regulator chops the input with transistors and smooths it with an inductor and capacitors, so it wastes far less power but adds ripple and noise.",
      ro: "",
    },
    how: [
      {
        en: "A linear regulator has three parts: a voltage reference, usually a bandgap of 1.2 V, an error amplifier, and a pass transistor between input and output. A divider feeds a fraction of the output back to the amplifier, which drives the pass transistor until that fraction equals the reference. The output is V_ref × (1 + R1 / R2). If the load takes more current, the output dips by millivolts and the amplifier opens the transistor further within microseconds.",
        ro: "",
      },
      {
        en: "The input current of a linear regulator equals the output current, so its efficiency is at best V_out / V_in and the loss is (V_in − V_out) × I. The input must stay above the output by the dropout voltage. A 7805 with an NPN pass stage needs about 2 V. An LDO with a PNP or P-channel pass element needs 0.1 V to 0.5 V. Below dropout the output simply follows the input down.",
        ro: "",
      },
      {
        en: "A switching regulator stores energy in an inductor. In a buck, a transistor connects the inductor to the input for part of each cycle, then a diode or second transistor lets the current continue to the output. The output is about V_in × duty cycle, at 100 kHz to a few MHz. Power, not current, is conserved: input current is lower than output current, and efficiency is typically 85 % to 95 %.",
        ro: "",
      },
    ],
    types: [
      {
        name: { en: "Standard linear", ro: "" },
        text: {
          en: "78xx and 79xx series, LM317: NPN pass stage, 2 V to 3 V dropout, input up to 35 V or 40 V, robust protection. Good for 12 V to 5 V at under about 100 mA to 200 mA without a heatsink.",
          ro: "",
        },
      },
      {
        name: { en: "LDO", ro: "" },
        text: {
          en: "Low-dropout regulators, 0.1 V to 0.5 V of headroom, often with a 6 V input limit. They run a 3.3 V rail from a Li-ion cell or from 5 V USB, with quiescent currents from about 1 µA to a few mA.",
          ro: "",
        },
      },
      {
        name: { en: "Buck (step-down)", ro: "" },
        text: {
          en: "Lowers the voltage at 85 % to 95 % efficiency. The standard way to make 5 V or 3.3 V from 12 V or 24 V. Needs an inductor, input and output capacitors, and a careful layout of the switching loop.",
          ro: "",
        },
      },
      {
        name: { en: "Boost and buck-boost", ro: "" },
        text: {
          en: "A boost raises the voltage, for example one 1.2 V cell to 3.3 V or 5 V to 12 V. A buck-boost gives a fixed output whether the input is above or below it, such as 3.3 V from a Li-ion cell that falls from 4.2 V to 3.0 V.",
          ro: "",
        },
      },
      {
        name: { en: "Shunt references", ro: "" },
        text: {
          en: "The TL431 acts like a programmable Zener from 2.5 V to 36 V, sinking current to hold its voltage. It sets the output of most mains adapters through an optocoupler, and gives references accurate to 0.5 % to 1 %.",
          ro: "",
        },
      },
      {
        name: { en: "Charge pumps", ro: "" },
        text: {
          en: "Capacitors switched by transistors double, halve or invert a voltage without an inductor. Good for tens of mA, such as −5 V for an op-amp or the gate drive of a high-side MOSFET.",
          ro: "",
        },
      },
    ],
    uses: [
      {
        title: { en: "Microcontroller supply", ro: "" },
        text: {
          en: "A microcontroller needs a steady 3.3 V or 5 V within about ±5 %, and it draws current in short bursts. The regulator holds the rail while the load jumps, with its output capacitor covering the first microseconds.",
          ro: "",
        },
        example: { en: "ESP32 from 5 V USB: LDO loss (5 − 3.3) × 0.25 A = 0.43 W at Wi-Fi peaks, fine in SOT-223.", ro: "" },
      },
      {
        title: { en: "Step down from 12 V or 24 V", ro: "" },
        text: {
          en: "Industrial and car supplies are far above logic voltages. A linear regulator would waste most of the power, so a buck does the large step and the board stays cool.",
          ro: "",
        },
        example: { en: "24 V to 5 V at 1 A: linear loses 19 W, a buck at 90 % about 0.56 W.", ro: "" },
      },
      {
        title: { en: "Clean supply for analog circuits", ro: "" },
        text: {
          en: "A buck leaves 10 mV to 50 mV of ripple at its switching frequency. A low-noise LDO after it, with 0.3 V to 0.5 V of headroom, removes most of the ripple for an ADC, a sensor or an audio stage, at little extra loss.",
          ro: "",
        },
        example: { en: "12 V to 3.8 V with a buck, then 3.3 V with an LDO: the LDO loses only 0.5 V × I.", ro: "" },
      },
      {
        title: { en: "Battery devices", ro: "" },
        text: {
          en: "A sensor that sleeps 99.9 % of the time is limited by the regulator's quiescent current. LDOs with 1 µA or switching regulators with under 1 µA keep coin cells and AA batteries alive for years.",
          ro: "",
        },
        example: { en: "2000 mAh AA pair, 10 µA average plus a 1 µA LDO: 2000 mAh / 11 µA, about 20 years in theory, limited by self-discharge.", ro: "" },
      },
      {
        title: { en: "Automotive 12 V", ro: "" },
        text: {
          en: "The car battery line swings from about 6 V at cold crank to 14.4 V when charging, with transients of tens of volts. Automotive regulators withstand 40 V or more and survive reverse battery, usually with a TVS diode in front for load dump.",
          ro: "",
        },
      },
      {
        title: { en: "Adjustable bench and current sources", ro: "" },
        text: {
          en: "An LM317 keeps 1.25 V between its output and adjust pin. Two resistors set any voltage from 1.25 V to about 37 V. One resistor alone between output and adjust makes a current source of 1.25 V / R.",
          ro: "",
        },
        example: { en: "LM317 with 240 Ω and 720 Ω: 1.25 × (1 + 720 / 240) = 5.0 V. With 12 Ω alone: 104 mA.", ro: "" },
      },
    ],
    properties: [
      {
        title: { en: "Ripple rejection fades with frequency", ro: "" },
        text: {
          en: "An LDO may reject 60 dB to 80 dB at 100 Hz but only 20 dB to 40 dB at 100 kHz to 1 MHz, where its amplifier runs out of gain. Behind a buck it filters much less than the low-frequency figure promises.",
          ro: "",
        },
      },
      {
        title: { en: "The output capacitor is part of the loop", ro: "" },
        text: {
          en: "The regulator's feedback loop is stable only with the capacitance and ESR range in the datasheet. Older LDOs need tantalum with 0.1 Ω to a few ohms of ESR. A ceramic capacitor with milliohms can make them oscillate.",
          ro: "",
        },
      },
      {
        title: { en: "A buck draws less input current than it gives", ro: "" },
        text: {
          en: "From 12 V to 3.3 V at 1 A, a buck at 90 % draws only about 0.31 A. A linear regulator draws the full 1 A. This matters for the size of the main supply and of the input fuse.",
          ro: "",
        },
      },
      {
        title: { en: "Switching makes interference", ro: "" },
        text: {
          en: "Edges of a few ns at hundreds of kHz spread energy up to hundreds of MHz. A poor layout of the input capacitor and switch loop radiates and can fail EMC tests. Modules with a shielded inductor and a tested layout avoid most of this.",
          ro: "",
        },
      },
      {
        title: { en: "Protection is built in, but not against everything", ro: "" },
        text: {
          en: "Most regulators limit current and shut down near 150 °C. Few survive an input above their maximum or a reverse voltage. If the output can stay charged while the input drops to 0 V, a diode from output to input may be needed.",
          ro: "",
        },
      },
    ],
    watch: [
      { en: "Linear loss (V_in − V_out) × I first: above about 1 W, use a switching regulator", ro: "" },
      { en: "Maximum input voltage with spikes, and the lowest input against V_out + dropout", ro: "" },
      { en: "Quiescent current for battery devices", ro: "" },
      { en: "Output capacitor type and ESR the datasheet requires", ro: "" },
      { en: "Ripple and noise at the frequencies your analog circuits care about", ro: "" },
      { en: "Junction temperature at the highest ambient, from R_thJA and the copper area", ro: "" },
    ],
  },
  ic: {
    definition: {
      en: "An integrated circuit is a complete circuit, from a few transistors to tens of billions, built on one piece of silicon and sealed in a package with pins. It does a whole function, such as a logic gate, an amplifier, a regulator or a computer, that would otherwise take thousands of discrete parts. Because all its parts are made together, they match closely and cost almost nothing each, which is why nearly all modern electronics is ICs plus a few passive parts.",
      ro: "",
    },
    how: [
      {
        en: "The circuit is built on a silicon wafer of 200 mm or 300 mm by repeating three steps: light through a mask defines a pattern, then the silicon is doped, oxidised or etched, then metal layers connect the parts. A modern chip has 5 to 15 metal layers. The wafer is cut into dies, from under 1 mm² for a logic gate to several cm² for a processor.",
        ro: "",
      },
      {
        en: "Each die is glued to a lead frame or substrate, and gold or copper bond wires of about 25 µm connect its pads to the pins. Larger chips use solder bumps instead of wires. Plastic is moulded around it. The package carries the heat away, mostly through the pins, an exposed pad or the balls underneath.",
        ro: "",
      },
      {
        en: "On a chip, resistors are inaccurate, ±20 % or worse, and capacitors are limited to tens of pF. But two neighbouring transistors match within 1 % or better and track each other with temperature. IC design therefore relies on ratios and matched pairs, not absolute values, and leaves large capacitors, inductors and precise resistors outside the chip.",
        ro: "",
      },
    ],
    types: [
      {
        name: { en: "Digital logic", ro: "" },
        text: {
          en: "Gates, flip-flops, counters and shift registers, such as the 74HC, 74HCT and 74LVC families. They differ in supply range, input thresholds and drive current. Used as glue between larger chips.",
          ro: "",
        },
      },
      {
        name: { en: "Analog", ro: "" },
        text: {
          en: "Op-amps, comparators, voltage references, timers such as the 555, and analog switches. They handle continuous signals and their datasheets are mostly about offsets, noise and bandwidth.",
          ro: "",
        },
      },
      {
        name: { en: "Mixed-signal", ro: "" },
        text: {
          en: "ADCs, DACs, codecs and sensor interfaces join analog inputs to digital outputs. They need separate attention to analog and digital supplies and grounds.",
          ro: "",
        },
      },
      {
        name: { en: "Microcontrollers and processors", ro: "" },
        text: {
          en: "A CPU, flash, RAM, timers, ADCs and communication ports on one chip. From 8-bit parts at a few cents to 32-bit chips with Wi-Fi. Their behaviour is set by software, so the same chip does thousands of different jobs.",
          ro: "",
        },
      },
      {
        name: { en: "Memory", ro: "" },
        text: {
          en: "EEPROM and flash keep data without power, for configuration and firmware. SRAM and DRAM are fast working memory. Serial parts on I²C or SPI come in 8-pin packages.",
          ro: "",
        },
      },
      {
        name: { en: "Interface and power", ro: "" },
        text: {
          en: "CAN, RS-485 and USB transceivers, level shifters, gate drivers, motor drivers, regulators and battery chargers. They meet the outside world, so they carry higher ESD ratings and wider voltage ranges.",
          ro: "",
        },
      },
    ],
    uses: [
      {
        title: { en: "Replace a discrete circuit with one part", ro: "" },
        text: {
          en: "A function that is tested, specified and matched inside the chip saves board space, assembly cost and design time. The datasheet gives guaranteed limits that a home-made discrete circuit would need weeks of testing to reach.",
          ro: "",
        },
        example: { en: "An LM358 holds two op-amps of about 20 transistors each in an 8-pin package.", ro: "" },
      },
      {
        title: { en: "Control with a microcontroller", ro: "" },
        text: {
          en: "One microcontroller reads buttons and sensors, keeps time, drives displays and talks to other chips. Changing the firmware changes the product without changing the board.",
          ro: "",
        },
        example: { en: "A thermostat: one 8-pin MCU, a temperature sensor, a relay driver and a few passive parts.", ro: "" },
      },
      {
        title: { en: "Glue logic and level shifting", ro: "" },
        text: {
          en: "Single gates and buffers combine signals, add an inverter or translate between 1.8 V, 3.3 V and 5 V. Single-gate packages in SOT-23 add one function without a second microcontroller pin.",
          ro: "",
        },
        example: { en: "A 74LVC1G08 AND gate enables a motor driver only when both the MCU and a hardware watchdog agree.", ro: "" },
      },
      {
        title: { en: "Timing without software", ro: "" },
        text: {
          en: "A 555 with one or two resistors and a capacitor makes a delay, a blinker or a PWM signal. It works from power-up, without firmware, which suits simple or safety-related circuits.",
          ro: "",
        },
        example: { en: "Monostable with 100 kΩ and 10 µF: t = 1.1 × RC = 1.1 s.", ro: "" },
      },
      {
        title: { en: "Communication buses", ro: "" },
        text: {
          en: "Transceiver ICs turn logic signals into the differential voltages of CAN, RS-485 or Ethernet. They withstand faults on the cable and protect the microcontroller behind them.",
          ro: "",
        },
        example: { en: "A CAN transceiver survives its bus lines shorted to a 12 V or 24 V battery, often to ±40 V or more.", ro: "" },
      },
    ],
    properties: [
      {
        title: { en: "Every pin has protection diodes", ro: "" },
        text: {
          en: "Most pins have a diode to V_CC and one to ground against static discharge. A signal above V_CC + 0.5 V pushes current through them and can power the whole chip through an input, even with its supply off. Keep the injected current under the 1 mA to 10 mA the datasheet allows.",
          ro: "",
        },
      },
      {
        title: { en: "Latch-up can short the supply", ro: "" },
        text: {
          en: "Inside every CMOS chip, parasitic NPN and PNP structures form a thyristor. Enough current injected into a pin can trigger it, and it then shorts V_CC to ground until the power is removed. It can burn the chip in a second.",
          ro: "",
        },
      },
      {
        title: { en: "Fast edges need local capacitors", ro: "" },
        text: {
          en: "A CMOS chip draws current mostly while it switches, in spikes of tens to hundreds of mA lasting nanoseconds. The supply trace has inductance, so a 100 nF capacitor within a few millimetres of each supply pin provides that charge.",
          ro: "",
        },
      },
      {
        title: { en: "Absolute maximum is not a working point", ro: "" },
        text: {
          en: "The absolute maximum table gives the limits beyond which the chip may be damaged. The specs are guaranteed only inside the recommended operating conditions. A part run at its absolute maximum may work on the bench and fail in the field.",
          ro: "",
        },
      },
      {
        title: { en: "Parts disappear", ro: "" },
        text: {
          en: "Makers stop production after 5 to 20 years, and some specialised parts have only one source. Common functions such as the 555, the LM358 or 74HC gates are made by several makers with the same pinout, which protects a design from shortages.",
          ro: "",
        },
      },
    ],
    watch: [
      { en: "Supply range and logic levels against every chip it connects to", ro: "" },
      { en: "Absolute maximum ratings, especially inputs above V_CC or below ground", ro: "" },
      { en: "Temperature grade: commercial, industrial or automotive", ro: "" },
      { en: "A package you can solder and inspect, and the heat it can carry", ro: "" },
      { en: "Pin 1, the pinout and the typical application circuit in the datasheet", ro: "" },
      { en: "Lifecycle status and second sources before you lay out the board", ro: "" },
    ],
  },
};
