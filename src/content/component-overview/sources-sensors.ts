import type { ComponentOverview } from "./types";

export const sourceSensorOverview: Record<string, ComponentOverview> = {
  battery: {
    definition: {
      en: "A battery is one or more electrochemical cells that store energy in chemical form and give it back as a DC voltage. The voltage of each cell is fixed by the pair of materials inside it, from 1.2 V for NiMH to 3.7 V for Li-ion. Unlike a mains supply it carries its energy with it, but that energy is limited and the voltage falls as the battery empties.",
      ro: "",
    },
    how: [
      {
        en: "A cell has a negative electrode (the anode during discharge), a positive electrode (the cathode), an electrolyte that carries ions and a porous separator that keeps the two electrodes apart. The anode material gives up electrons, which flow through the outside circuit to the cathode, while ions cross the electrolyte inside the cell to close the loop. The cell voltage is the difference in electrochemical potential of the two materials: zinc and manganese dioxide give 1.5 V, graphite and a lithium metal oxide about 3.7 V. The capacity, in Ah, depends on how much active material the cell holds, so a larger cell of the same chemistry has more mAh but the same voltage.",
        ro: "",
      },
      {
        en: "The voltage is not constant during discharge. An alkaline cell slopes almost linearly from 1.55 V to 0.9 V. A Li-ion cell falls quickly from 4.2 V to a long plateau at 3.6 V to 3.7 V, then drops fast below about 3.4 V. A LiFePO4 cell stays near 3.2 V for most of its charge. Every cell also has an internal resistance, so its terminal voltage sags by I × R_i under load and recovers when the load stops. At high current and in the cold the ions move more slowly, and the usable capacity falls: a 12 V, 7 Ah lead-acid battery gives about 60 % of its rating when emptied in one hour, and a Li-ion cell at −20 °C gives roughly 60 % of its room-temperature capacity.",
        ro: "",
      },
      {
        en: "In a secondary cell, the accumulator, a charger pushes current backwards and the reaction runs in reverse. Li-ion and LiFePO4 use CC/CV charging: a constant current, often 0.5C, until the cell reaches 4.20 V or 3.65 V, then a constant voltage while the current tapers to about 0.05C. Above about 4.3 V or below about 2.5 V a Li-ion cell is damaged, so every pack has a protection circuit or a BMS that watches each cell. Cells in series must stay at the same charge: the charger sees only the total voltage, so a BMS bleeds the fullest cells, a process called balancing.",
        ro: "",
      },
    ],
    types: [
      {
        name: { en: "Alkaline (primary)", ro: "" },
        text: {
          en: "Zinc and manganese dioxide, 1.5 V, about 100 Wh/kg to 150 Wh/kg. Cheap, stores for 5 to 10 years, but weak at high current and below −10 °C. Remotes, clocks, toys.",
          ro: "",
        },
      },
      {
        name: { en: "NiMH (rechargeable)", ro: "" },
        text: {
          en: "1.2 V, the same sizes as alkaline, 60 Wh/kg to 120 Wh/kg. Lower internal resistance than alkaline, so it holds up better in cameras and motors. Low self-discharge types keep their charge for years.",
          ro: "",
        },
      },
      {
        name: { en: "Li-ion and LiPo", ro: "" },
        text: {
          en: "3.6 V to 3.7 V nominal, 4.2 V full, 150 Wh/kg to 270 Wh/kg, the highest of the rechargeables. Cylindrical cells such as 18650 and 21700, or flat pouch cells called LiPo. Phones, laptops, tools, EVs. Needs protection and careful charging.",
          ro: "",
        },
      },
      {
        name: { en: "LiFePO4", ro: "" },
        text: {
          en: "Lithium iron phosphate, 3.2 V, 90 Wh/kg to 160 Wh/kg. Less energy than Li-ion, but 2000 or more cycles and far less prone to thermal runaway. Four cells in series give 12.8 V, a drop-in replacement for 12 V lead-acid.",
          ro: "",
        },
      },
      {
        name: { en: "Lithium primary: coin cells and Li-SOCl2", ro: "" },
        text: {
          en: "Coin cells such as CR2032 give 3 V and about 225 mAh at a few mA at most. Lithium thionyl chloride gives 3.6 V, about 500 Wh/kg, under 1 % self-discharge per year and works from −55 °C. Both are for µA loads that must run for years.",
          ro: "",
        },
      },
      {
        name: { en: "Lead-acid", ro: "" },
        text: {
          en: "2 V per cell, 12 V from six cells, only 30 Wh/kg to 40 Wh/kg. Heavy, but cheap, easy to charge and able to give hundreds of amperes. Sealed AGM types need no maintenance. Car starters, UPS, alarm panels.",
          ro: "",
        },
      },
    ],
    uses: [
      {
        title: { en: "Power portable devices", ro: "" },
        text: {
          en: "A single Li-ion cell powers most phones and handheld devices. A DC-DC converter makes the 1.8 V, 3.3 V and other rails, so the electronics do not care that the cell goes from 4.2 V down to 3.4 V.",
          ro: "",
        },
        example: { en: "Phone cell of 5000 mAh at 3.85 V stores 19 Wh. At 1 W average use it lasts about 19 h.", ro: "" },
      },
      {
        title: { en: "Keep a real-time clock running", ro: "" },
        text: {
          en: "When the main supply is off, a coin cell keeps the clock chip and a few bytes of memory alive. The load is so small that the cell's shelf life, not its capacity, sets how long it lasts.",
          ro: "",
        },
        example: { en: "CR2032 of 225 mAh at 3 µA: 75 000 h, about 8.5 years.", ro: "" },
      },
      {
        title: { en: "Start an engine", ro: "" },
        text: {
          en: "A starter motor needs hundreds of amperes for a few seconds. A 12 V lead-acid battery does it because its internal resistance is only a few mΩ. During cranking its voltage drops to about 10 V, which the car electronics must survive.",
          ro: "",
        },
        example: { en: "300 A of cranking current through 5 mΩ inside: 1.5 V lost, 12.6 V becomes about 11 V at the terminals.", ro: "" },
      },
      {
        title: { en: "Bridge a mains failure", ro: "" },
        text: {
          en: "A UPS keeps computers and alarm panels running for minutes, long enough to save data or wait for a generator. It uses sealed lead-acid or LiFePO4 kept on float charge, and an inverter makes 230 V from it.",
          ro: "",
        },
        example: { en: "One 12 V, 7 Ah battery stores 84 Wh. A 300 W load through an 85 % inverter draws about 29 A, a rate at which lead-acid gives less than half its energy, so it runs about 5 min to 7 min.", ro: "" },
      },
      {
        title: { en: "Run a sensor node for a decade", ro: "" },
        text: {
          en: "Water and gas meters sleep most of the time and wake up to measure and send. A lithium primary cell with very low self-discharge covers their whole life without a battery change.",
          ro: "",
        },
        example: { en: "C-size Li-SOCl2 cell of about 8 Ah over 12 years (105 000 h) allows an average of about 75 µA.", ro: "" },
      },
      {
        title: { en: "Drive an electric vehicle", ro: "" },
        text: {
          en: "Thousands of Li-ion or LiFePO4 cells in series and parallel make a pack of 400 V or 800 V. The BMS measures every cell group, balances them and controls the cooling, because the pack must stay between about 15 °C and 40 °C for long life.",
          ro: "",
        },
        example: { en: "96 cell groups in series at 3.7 V give 355 V. A 60 kWh pack at 150 Wh/km gives about 400 km.", ro: "" },
      },
    ],
    properties: [
      {
        title: { en: "mAh is not energy", ro: "" },
        text: {
          en: "Energy is capacity times voltage. An AA NiMH of 2500 mAh at 1.2 V stores 3 Wh, while an 18650 Li-ion of 3000 mAh at 3.6 V stores 10.8 Wh, more than three times as much.",
          ro: "",
        },
      },
      {
        title: { en: "A dead battery can read full", ro: "" },
        text: {
          en: "With no load, an almost empty alkaline cell can still read 1.3 V on a multimeter, because no current flows through its internal resistance. Under 500 mA it collapses below 1 V. Test a battery under load.",
          ro: "",
        },
      },
      {
        title: { en: "Voltage does not show the charge of every chemistry", ro: "" },
        text: {
          en: "A LiFePO4 cell changes by only about 0.1 V between 20 % and 80 % charge. Its fuel gauge must count the charge in and out, in coulombs, instead of reading the voltage.",
          ro: "",
        },
      },
      {
        title: { en: "Lithium cells can run away thermally", ro: "" },
        text: {
          en: "Above about 150 °C, from a short, an overcharge or a crush, the separator melts and the electrodes react with each other. The cell heats itself above 600 °C, vents flammable gas and can ignite its neighbours. It needs no outside air, so it cannot be smothered.",
          ro: "",
        },
      },
      {
        title: { en: "A supercapacitor is not a battery", ro: "" },
        text: {
          en: "It stores only 5 Wh/kg to 10 Wh/kg, about 30 times less than Li-ion, and its voltage falls linearly to zero as it empties. In return it gives about 10 times more power per kilogram, charges in seconds and lasts 500 000 cycles. It covers pulses and short gaps, not hours.",
          ro: "",
        },
      },
    ],
    watch: [
      { en: "Chemistry and voltage window: the circuit must work from the full voltage down to the cut-off", ro: "" },
      { en: "Capacity at your current and your lowest temperature, not the label value", ro: "" },
      { en: "Peak current against the internal resistance", ro: "" },
      { en: "Self-discharge and shelf life for anything that must run for years", ro: "" },
      { en: "For lithium: the right CC/CV charger, a charge window of 0 °C to 45 °C, a protection circuit or BMS", ro: "" },
      { en: "Size, terminals and holder, and the transport rules for lithium cells", ro: "" },
    ],
  },
  ac: {
    definition: {
      en: "An AC source gives a voltage that changes direction periodically, most often as a sine wave. It is described by its amplitude, its frequency and its phase. It is the form in which the grid delivers power, and the form of the test signals used to measure filters, amplifiers and other circuits.",
      ro: "",
    },
    how: [
      {
        en: "A sine voltage is v(t) = V_p × sin(2πft + φ). V_p is the peak, f the frequency in Hz and φ the phase, which says where the wave starts compared with another one. The value that heats a resistor as much as a DC voltage is the RMS value, V_p / √2 for a sine. So 230 V RMS mains peaks at 325 V and swings 650 V from peak to peak, 50 times per second. Meters and labels give RMS, but insulation and capacitors see the peak.",
        ro: "",
      },
      {
        en: "The grid uses AC because a transformer can change its voltage with about 98 % efficiency and no moving parts. Transmission losses are I²R, so carrying the same power at 400 kV instead of 400 V cuts the current 1000 times and the losses a million times. Power stations make it with synchronous generators turning at a fixed speed, which sets 50 Hz in Europe and 60 Hz in North America. Low-voltage distribution is three-phase: three sines 120° apart, 230 V from each phase to neutral and 400 V between phases.",
        ro: "",
      },
      {
        en: "In the lab the AC source is a function generator. A DDS chip computes the waveform digitally and a DAC and an amplifier make it, with sine, square, triangle and arbitrary shapes from µHz to tens of MHz. Its output has a 50 Ω resistor in series, so it matches 50 Ω coaxial cable. The display assumes a 50 Ω load; into a high impedance the voltage is twice what it shows. No real source is a pure sine: the mains has 2 % to 5 % harmonic distortion from rectifier loads, and a good generator about 0.1 %.",
        ro: "",
      },
    ],
    types: [
      {
        name: { en: "Mains grid", ro: "" },
        text: {
          en: "230 V RMS, 50 Hz ±1 %, three-phase 400 V, in Romania and the EU. Very low output impedance, so a short draws hundreds or thousands of amperes until the breaker trips. Never connect it directly to a breadboard.",
          ro: "",
        },
      },
      {
        name: { en: "Mains transformer", ro: "" },
        text: {
          en: "Steps 230 V down to 6 V to 24 V RMS and isolates the output from the grid. The usual start of a linear power supply, and a safe way to get low-voltage AC for experiments.",
          ro: "",
        },
      },
      {
        name: { en: "Isolation transformer", ro: "" },
        text: {
          en: "1:1, 230 V in, 230 V out, with no connection to earth on the output. Touching one output wire then gives no path to ground. Used to repair mains equipment and to measure with an earthed scope.",
          ro: "",
        },
      },
      {
        name: { en: "Function generator", ro: "" },
        text: {
          en: "Sine, square, triangle, pulse and arbitrary waves, 50 Ω output, up to 10 Vpp into 50 Ω. The test source for filters, amplifiers and sensors.",
          ro: "",
        },
      },
      {
        name: { en: "Inverter", ro: "" },
        text: {
          en: "Makes 230 V AC from a battery or a solar panel by switching transistors. Pure sine types make a clean wave by PWM and filtering. Cheap modified sine types make a stepped square wave that runs lamps and heaters, but can hum or overheat motors and some power supplies.",
          ro: "",
        },
      },
    ],
    uses: [
      {
        title: { en: "Distribute power", ro: "" },
        text: {
          en: "Transformers raise the voltage for long lines and lower it near the consumers. Every step changes the current in the opposite direction, so thin wires can carry large power over hundreds of kilometres.",
          ro: "",
        },
        example: { en: "10 kW at 230 V is 43 A. At 20 kV the same power is 0.5 A, so the I²R loss on the same wire is about 7500 times smaller.", ro: "" },
      },
      {
        title: { en: "Turn motors", ro: "" },
        text: {
          en: "Three-phase AC makes a rotating magnetic field by itself, so an induction motor needs no brushes and no electronics. Its speed follows the mains frequency, and a variable-frequency drive changes the speed by changing the frequency.",
          ro: "",
        },
        example: { en: "A 4-pole motor at 50 Hz: field at 1500 rpm, the rotor at about 1450 rpm under load.", ro: "" },
      },
      {
        title: { en: "Measure a filter or an amplifier", ro: "" },
        text: {
          en: "A sine at one frequency enters the circuit, and the scope compares the output amplitude and phase with the input. Repeating this across frequencies gives the Bode plot. A square wave shows the step response and the ringing in one picture.",
          ro: "",
        },
        example: { en: "RC low-pass at 1.6 kHz: at 16 kHz the output is about 10 times smaller and lags by about 84°.", ro: "" },
      },
      {
        title: { en: "Carry audio", ro: "" },
        text: {
          en: "Sound is pressure that varies in time, so a microphone gives an AC voltage and a loudspeaker needs one. Audio covers 20 Hz to 20 kHz, and its levels are given in RMS.",
          ro: "",
        },
        example: { en: "Line level about 1.2 V RMS (+4 dBu). 50 W into 8 Ω is 20 V RMS, 28 V peak.", ro: "" },
      },
      {
        title: { en: "Heat or charge without contact", ro: "" },
        text: {
          en: "A coil driven with high-frequency AC makes a changing magnetic field. In a metal pot it induces eddy currents that heat it. In a second coil, as in a phone on a charging pad, it induces a voltage that is rectified to charge the battery.",
          ro: "",
        },
        example: { en: "Induction hob: 20 kHz to 100 kHz. Qi wireless charging: about 100 kHz to 200 kHz.", ro: "" },
      },
    ],
    properties: [
      {
        title: { en: "Touching one wire is enough", ro: "" },
        text: {
          en: "The neutral is connected to earth at the transformer station. The phase wire is therefore 230 V above the ground you stand on, and a current flows through your body to earth. A few tens of mA through the chest can make the heart fibrillate, which is why residual-current breakers trip at 30 mA.",
          ro: "",
        },
      },
      {
        title: { en: "RMS holds only for a sine", ro: "" },
        text: {
          en: "V_p / √2 is a property of the sine. A square wave has RMS equal to its peak, a triangle V_p / √3. A cheap meter that assumes a sine can be 30 % or more off on the current of a rectifier load; use a true-RMS meter there.",
          ro: "",
        },
      },
      {
        title: { en: "Frequency changes what a part looks like", ro: "" },
        text: {
          en: "A capacitor's impedance is 1 / (2πfC) and an inductor's 2πfL. A 100 nF capacitor is 32 kΩ at 50 Hz and 1.6 Ω at 1 MHz, so the same circuit behaves differently at every frequency.",
          ro: "",
        },
      },
      {
        title: { en: "Every non-sine wave is a sum of sines", ro: "" },
        text: {
          en: "A square wave contains its fundamental plus odd harmonics at 1/3, 1/5, 1/7 of the amplitude. A filter acts on each harmonic separately, which is why a square wave through an RC low-pass comes out rounded.",
          ro: "",
        },
      },
      {
        title: { en: "Mains frequency shows the grid balance", ro: "" },
        text: {
          en: "When consumption exceeds production the generators slow down and the frequency falls. The European grid holds it within ±0.2 Hz, and automatic load shedding starts at about 49 Hz.",
          ro: "",
        },
      },
    ],
    watch: [
      { en: "RMS or peak: rate insulation, diodes and capacitors from the peak plus 10 % mains tolerance", ro: "" },
      { en: "Isolation from mains: work only behind a safety transformer or a certified adapter", ro: "" },
      { en: "Output impedance and the 50 Ω or High-Z setting of a generator", ro: "" },
      { en: "Frequency range and waveform: the sine limit, and a lower limit for square waves", ro: "" },
      { en: "Distortion and waveform purity for audio and motor loads, pure sine for inverters", ro: "" },
      { en: "Earth connection of the generator and the scope before you clip on a ground lead", ro: "" },
    ],
  },
  solar: {
    definition: {
      en: "A solar cell is a large-area semiconductor PN junction that turns light directly into a DC current. One silicon cell gives about 0.6 V open circuit and a current proportional to the light falling on it. Cells are wired in series into panels to reach useful voltages, and unlike a battery a panel stores nothing: its output follows the light from second to second.",
      ro: "",
    },
    how: [
      {
        en: "A photon with enough energy, more than the 1.12 eV band gap of silicon, frees an electron and leaves a hole. The electric field of the junction pulls the electron to the N side and the hole to the P side, so the cell drives a current into an outside load. This is the photovoltaic effect. Sunlight carries about 1000 W/m² at noon, and a 156 mm silicon cell then gives about 9 A to 10 A. Half the light gives half the current, so I_sc is a direct measure of irradiance.",
        ro: "",
      },
      {
        en: "Electrically, a cell is a current source in parallel with a diode. At low voltage almost all the photocurrent goes to the load, so the cell behaves as a current source. As the voltage rises the diode starts to conduct and takes more of the current, until at V_oc, about 0.6 V to 0.7 V, it takes all of it. Power is V × I, so it is zero at both ends and has one maximum, the maximum power point, at about 80 % of V_oc and 90 % to 95 % of I_sc. The ratio P_max / (V_oc × I_sc) is the fill factor, 0.75 to 0.83 for a good silicon cell.",
        ro: "",
      },
      {
        en: "The maximum power point moves with light and temperature. Heat lowers the voltage by about 2 mV/°C per cell, and a panel in sun runs 20 °C to 35 °C above the air. A charge controller sets where on the curve the panel works. A PWM controller simply connects the panel to the battery, so the panel runs at battery voltage. An MPPT controller is a DC-DC converter that searches for the best voltage continuously and converts the surplus voltage into extra current.",
        ro: "",
      },
    ],
    types: [
      {
        name: { en: "Monocrystalline silicon", ro: "" },
        text: {
          en: "Cut from a single crystal, uniform dark colour, cells with cut corners. Module efficiency 20 % to 23 %. The standard for roofs and for small panels where area matters.",
          ro: "",
        },
      },
      {
        name: { en: "Polycrystalline silicon", ro: "" },
        text: {
          en: "Cast from many crystals, blue with a visible grain pattern. 15 % to 18 %, cheaper to make, now mostly replaced by mono.",
          ro: "",
        },
      },
      {
        name: { en: "Thin film (CdTe, CIGS)", ro: "" },
        text: {
          en: "A few µm of semiconductor deposited on glass or foil. 12 % to 19 %, loses less power in heat, and can be flexible. Large solar farms and curved surfaces.",
          ro: "",
        },
      },
      {
        name: { en: "Amorphous silicon", ro: "" },
        text: {
          en: "Brownish strips, 6 % to 9 % in sun, but it works well under indoor fluorescent and LED light. Calculators, watches and indoor sensors that need only µW.",
          ro: "",
        },
      },
      {
        name: { en: "Multi-junction (III-V)", ro: "" },
        text: {
          en: "Stacks of gallium arsenide and related junctions, each tuned to a part of the spectrum. Over 30 % efficiency, but very expensive. Satellites and space probes.",
          ro: "",
        },
      },
    ],
    uses: [
      {
        title: { en: "Off-grid power", ro: "" },
        text: {
          en: "A panel, a charge controller and a battery power a cabin, a weather station or a camera where there is no grid. The battery covers the night and cloudy days, the panel refills it.",
          ro: "",
        },
        example: { en: "100 W panel in a Romanian July: about 5.5 sun hours, so roughly 400 Wh per day after losses.", ro: "" },
      },
      {
        title: { en: "Garden and street lights", ro: "" },
        text: {
          en: "A small panel charges a cell by day. The same panel also tells the circuit when it is dark: when its voltage drops near zero, the LED switches on.",
          ro: "",
        },
        example: { en: "2 V, 0.1 W panel and one 600 mAh NiMH cell: the LED driver draws about 20 mA from the cell for 6 h to 8 h, about 140 mAh per night.", ro: "" },
      },
      {
        title: { en: "Calculators and watches", ro: "" },
        text: {
          en: "An LCD calculator needs only a few µW, so a strip of amorphous cells under room light runs it with no battery.",
          ro: "",
        },
        example: { en: "4 cells in series, about 2 V, a few µA at 200 lux.", ro: "" },
      },
      {
        title: { en: "Energy harvesting for IoT nodes", ro: "" },
        text: {
          en: "A wireless sensor that sleeps at a few µA can live on a small cell indoors or outdoors. A harvesting IC with a built-in MPPT stores the energy in a supercapacitor or a small Li-ion cell.",
          ro: "",
        },
        example: { en: "5 cm × 5 cm amorphous panel at 500 lux indoors: roughly 100 µW to 250 µW, several times the 30 µW of a node averaging 10 µA at 3 V.", ro: "" },
      },
      {
        title: { en: "Satellites", ro: "" },
        text: {
          en: "In orbit there is no fuel to refill, and sunlight is about 1360 W/m², with no clouds. Multi-junction cells on deployable wings power almost every satellite, with batteries for the passes through Earth's shadow.",
          ro: "",
        },
      },
      {
        title: { en: "Grid-tied systems", ro: "" },
        text: {
          en: "Strings of panels at 300 V to 800 V DC feed an inverter that tracks the maximum power point and pushes AC into the grid in phase with it. The inverter must disconnect within a fraction of a second if the grid fails, to protect the line workers.",
          ro: "",
        },
        example: { en: "A 5 kW roof system in Romania makes roughly 6000 kWh per year.", ro: "" },
      },
    ],
    properties: [
      {
        title: { en: "Short circuit does not harm it", ro: "" },
        text: {
          en: "Because the cell is a current source, a short only draws I_sc, about 10 % above the working current. The power then is zero and the cell is safe. An open circuit is safe too, but gives the highest voltage.",
          ro: "",
        },
      },
      {
        title: { en: "One shaded cell limits a whole string", ro: "" },
        text: {
          en: "Cells in series carry the same current, so a leaf on one cell limits all of them. The shaded cell can even be driven in reverse and heat into a hot spot. Bypass diodes across groups of about 20 cells let the current go around a shaded group.",
          ro: "",
        },
      },
      {
        title: { en: "Cold makes more voltage", ro: "" },
        text: {
          en: "At −20 °C a cell has about 0.09 V more V_oc than at 25 °C. A 60-cell panel then gives about 5 V more, which can exceed the input rating of a controller sized from the label.",
          ro: "",
        },
      },
      {
        title: { en: "The voltage holds up in weak light", ro: "" },
        text: {
          en: "V_oc depends on the logarithm of the light. At 10 % of full sun the current drops 10 times, but V_oc falls by only about 60 mV per cell. A panel shows almost full voltage on a cloudy day while giving little power.",
          ro: "",
        },
      },
      {
        title: { en: "Panels age slowly", ro: "" },
        text: {
          en: "Silicon panels lose about 0.5 % of their power per year. Makers typically guarantee 80 % to 85 % after 25 years.",
          ro: "",
        },
      },
    ],
    watch: [
      { en: "Power at STC and the real output at your temperature and light", ro: "" },
      { en: "V_mp and cell count for the battery voltage: 36 cells for 12 V with PWM", ro: "" },
      { en: "V_oc at the coldest temperature against the controller input limit", ro: "" },
      { en: "PWM or MPPT controller, and a block against reverse current at night", ro: "" },
      { en: "Shading at the mounting place and the bypass diodes of the panel", ro: "" },
      { en: "Cell type for the light: crystalline for sun, amorphous for indoor light", ro: "" },
    ],
  },
  thermistor: {
    definition: {
      en: "A thermistor is a resistor made to change its resistance strongly and predictably with temperature. An NTC type loses about 4 % of its resistance per °C as it warms, about ten times the change of a platinum sensor. A PTC type does the opposite: above a set temperature its resistance jumps by orders of magnitude, so it works as a switch or a resettable fuse rather than as a sensor.",
      ro: "",
    },
    how: [
      {
        en: "An NTC is a sintered ceramic of metal oxides, usually of manganese, nickel and cobalt. It is a semiconductor: heat frees more charge carriers, so the resistance falls exponentially with temperature. Near room temperature the change is −3 %/°C to −5 %/°C, and a 10 kΩ part goes from about 33 kΩ at 0 °C to about 0.7 kΩ at 100 °C. The B equation, R = R25 × exp(B × (1/T − 1/298.15 K)) with T in kelvin, fits it within about 1 °C over a range of 50 °C. For better accuracy over a wide range, the Steinhart-Hart equation, 1/T = A + B × ln R + C × (ln R)³, fits within about 0.1 °C.",
        ro: "",
      },
      {
        en: "A ceramic PTC is made of doped barium titanate. Below its Curie point, chosen by the doping between about 60 °C and over 200 °C, it has a low resistance that hardly changes. Above it, the grain boundaries become insulating and the resistance rises 1000 to 10 000 times within 20 °C to 30 °C. A polymer PTC fuse works differently: carbon particles in a plastic form a conducting chain, and when overcurrent heats the plastic it expands and breaks the chain. After cooling, both kinds return to low resistance.",
        ro: "",
      },
      {
        en: "To read an NTC, a circuit passes a current through it, and that current heats it. The dissipation constant δ, in mW/°C, says how much: a small bead with 1.5 mW/°C that takes 1.5 mW reads 1 °C too high. The NTC curve is steep at low temperatures and flat at high ones. A fixed resistor in series, equal to the NTC at mid-range, makes the divider output close to linear over about 50 °C, at the cost of some sensitivity.",
        ro: "",
      },
    ],
    types: [
      {
        name: { en: "NTC epoxy bead and SMD", ro: "" },
        text: {
          en: "The common measuring type, −40 °C to 125 °C or 150 °C, usually 10 kΩ at 25 °C. Small, cheap and fast, from 1 s to 10 s in air. Board, air and battery temperature.",
          ro: "",
        },
      },
      {
        name: { en: "NTC glass-encapsulated and probe", ro: "" },
        text: {
          en: "Sealed in glass up to about 250 °C to 300 °C, or mounted in a stainless tube with a cable. Ovens, 3D printer hot ends, water and pipe temperature.",
          ro: "",
        },
      },
      {
        name: { en: "NTC power (inrush limiter)", ro: "" },
        text: {
          en: "A large disc of a few Ω cold that heats itself to a fraction of an ohm while it carries the load current. It limits the switch-on surge of power supplies and motors.",
          ro: "",
        },
      },
      {
        name: { en: "Ceramic PTC", ro: "" },
        text: {
          en: "Barium titanate with a sharp step at its Curie point. Overtemperature sensors in motor windings, self-regulating heaters, and degaussing in old CRT televisions.",
          ro: "",
        },
      },
      {
        name: { en: "Polymer PTC (resettable fuse)", ro: "" },
        text: {
          en: "Rated by a hold current and a trip current, about 2 times the hold. Trips in milliseconds to seconds and resets after the fault is removed. USB ports, battery packs, loudspeaker protection.",
          ro: "",
        },
      },
    ],
    uses: [
      {
        title: { en: "Measure temperature", ro: "" },
        text: {
          en: "An NTC in a divider with a fixed resistor gives a voltage that an ADC reads directly, with no amplifier, because the change is about 4 % per °C. Software turns the reading into °C with the B equation or a table.",
          ro: "",
        },
        example: { en: "10 kΩ NTC and 10 kΩ on 3.3 V: about 1.65 V at 25 °C, changing by about 35 mV per °C.", ro: "" },
      },
      {
        title: { en: "Protect a battery pack", ro: "" },
        text: {
          en: "Lithium cells may be charged only between about 0 °C and 45 °C. An NTC taped to the cells goes to the TS pin of the charger IC, which stops the charge outside that window.",
          ro: "",
        },
        example: { en: "Laptop and phone packs have a third wire for a 10 kΩ NTC, besides plus and minus.", ro: "" },
      },
      {
        title: { en: "Limit inrush current", ro: "" },
        text: {
          en: "At switch-on, the empty filter capacitors of a power supply look like a short. A cold power NTC in series limits the surge. Its own current then heats it, and its resistance falls so it wastes little power in normal operation.",
          ro: "",
        },
        example: { en: "5 Ω cold on 325 V peak: surge under 65 A instead of hundreds of A. Hot at 1 A: about 0.3 Ω, 0.3 W.", ro: "" },
      },
      {
        title: { en: "Protect a motor winding", ro: "" },
        text: {
          en: "Three PTC sensors in series are built into the windings of industrial motors. Their resistance stays low until the winding reaches the rated temperature, then jumps, and a relay switches the motor off.",
          ro: "",
        },
        example: { en: "Cold string under about 750 Ω, trip above about 3.6 kΩ, a common threshold in motor protection relays.", ro: "" },
      },
      {
        title: { en: "Self-regulating heater", ro: "" },
        text: {
          en: "A ceramic PTC on a fixed voltage heats until it nears its Curie point. Its resistance then rises and the power falls, so it holds its own temperature with no thermostat and cannot overheat.",
          ro: "",
        },
        example: { en: "Fan heaters, car seat heaters, mirror defrosters and hot glue guns.", ro: "" },
      },
      {
        title: { en: "Compensate temperature drift", ro: "" },
        text: {
          en: "An NTC in a resistor network cancels a positive drift elsewhere in the circuit. It corrects the bias of transistor amplifiers, the frequency of crystal oscillators in TCXOs and the contrast voltage of LCDs, which need more voltage in the cold.",
          ro: "",
        },
      },
    ],
    properties: [
      {
        title: { en: "It measures itself, not the object", ro: "" },
        text: {
          en: "The thermistor reads its own temperature. A probe in a steel tube needs 10 s to 60 s to follow a change, and an SMD part on a board reads the copper, often 5 °C to 20 °C above the air.",
          ro: "",
        },
      },
      {
        title: { en: "Self-heating is the main error", ro: "" },
        text: {
          en: "ΔT = P / δ. With δ of 1 mW/°C, 1 mW in the part gives 1 °C of error, more than the tolerance of a 1 % part. Keep the current low or power the divider only while reading.",
          ro: "",
        },
      },
      {
        title: { en: "An inrush NTC does not work when hot", ro: "" },
        text: {
          en: "It takes about a minute to cool down after power-off. Switch the device off and on again within a few seconds, and the NTC is still at a fraction of an ohm, so the surge is barely limited. High-power supplies bypass it with a relay after start-up.",
          ro: "",
        },
      },
      {
        title: { en: "Compared with other sensors", ro: "" },
        text: {
          en: "A Pt100 changes only +0.385 %/°C but is linear and interchangeable to ±0.3 °C from −200 °C to 600 °C. A thermocouple reaches over 1000 °C but gives only about 41 µV/°C. A silicon sensor IC gives a calibrated 10 mV/°C or a digital value, but only from about −55 °C to 150 °C. The NTC gives the largest signal for the lowest price in that same range.",
          ro: "",
        },
      },
      {
        title: { en: "Values are not universal", ro: "" },
        text: {
          en: "Two 10 kΩ NTCs from different makers can have B of 3380 K and 3950 K. They agree at 25 °C and differ by about 9 °C at 80 °C. The R-T table belongs to one exact part number.",
          ro: "",
        },
      },
    ],
    watch: [
      { en: "NTC for measuring, ceramic PTC for switching and heating, polymer PTC for overcurrent", ro: "" },
      { en: "R25 and B, with their tolerances, from the datasheet of the exact part", ro: "" },
      { en: "Temperature range of the package: epoxy to about 125 °C, glass above", ro: "" },
      { en: "Dissipation constant and the power your circuit puts into it", ro: "" },
      { en: "Thermal contact and time constant: how it touches what you measure", ro: "" },
      { en: "For inrush NTCs: cold resistance, maximum steady current and energy rating", ro: "" },
    ],
  },
  ldr: {
    definition: {
      en: "A light-dependent resistor, or photoresistor, is a resistor whose resistance falls as light falls on it, from about 1 MΩ in the dark to a few kΩ in room light. It has no polarity and no junction: the whole body of the material conducts more when lit. It is simple and sees light much as the eye does, but it is slow, imprecise and contains cadmium.",
      ro: "",
    },
    how: [
      {
        en: "The sensitive layer is cadmium sulfide (CdS) or cadmium selenide (CdSe), a semiconductor with very few free carriers in the dark. A photon absorbed in it lifts an electron into the conduction band, and the material conducts better while that electron stays free. More light means more carriers and a lower resistance. The layer is laid as a zigzag track between two comb electrodes, a long and narrow path that gives a usable resistance in a 5 mm disc.",
        ro: "",
      },
      {
        en: "The resistance follows a power law, R ∝ E^(−γ), with E the illuminance in lux and γ between 0.5 and 0.9. On log-log paper this is a straight line. With γ = 0.7, ten times more light divides the resistance by 5, so one part covers from moonlight to sunlight, about six decades of light, with a resistance change of about four decades.",
        ro: "",
      },
      {
        en: "The carriers live long before they recombine, which gives the high sensitivity but also the slowness. When light comes on, the resistance falls in about 10 ms to 30 ms. When it goes off, it rises over tens of ms at first, and needs seconds to reach the full dark value. The material also remembers: a cell kept in bright light has a higher resistance at the same light level than one kept in the dark, for minutes to hours.",
        ro: "",
      },
    ],
    types: [
      {
        name: { en: "CdS photoresistor", ro: "" },
        text: {
          en: "The common 5 mm to 12 mm disc with an orange zigzag track. Peak sensitivity near 540 nm, close to the eye's 555 nm. Twilight switches, night lights, kits.",
          ro: "",
        },
      },
      {
        name: { en: "CdSe photoresistor", ro: "" },
        text: {
          en: "Peak near 700 nm, in the red and near infrared, and somewhat faster than CdS. Used with incandescent lamps and red LEDs, as in optocouplers.",
          ro: "",
        },
      },
      {
        name: { en: "Vactrol (LED or lamp plus LDR)", ro: "" },
        text: {
          en: "An LED and an LDR sealed together in a light-tight package. The LED current sets a resistance from about 100 Ω to over 1 MΩ, isolated from the control side and with very low distortion. Audio compressors, guitar effects, remote volume controls.",
          ro: "",
        },
      },
      {
        name: { en: "Infrared photoconductors (PbS, PbSe)", ro: "" },
        text: {
          en: "Lead sulfide and lead selenide work the same way in the 1 µm to 5 µm infrared. Flame detectors, gas analysers and spectrometers.",
          ro: "",
        },
      },
    ],
    uses: [
      {
        title: { en: "Twilight switches", ro: "" },
        text: {
          en: "An LDR in a divider with a comparator or a transistor switches a lamp on at dusk and off at dawn. Its slowness helps here, because it ignores the 100 Hz flicker of lamps and short flashes.",
          ro: "",
        },
        example: { en: "Street lighting switches at about 10 lux to 50 lux, where a typical 5 mm cell is around 5 kΩ to 20 kΩ.", ro: "" },
      },
      {
        title: { en: "Night lights", ro: "" },
        text: {
          en: "A plug-in night light uses the LDR to turn its LED off in daylight. It needs no precision: the lamp only has to know if the room is dark.",
          ro: "",
        },
      },
      {
        title: { en: "Exposure meters in older cameras", ro: "" },
        text: {
          en: "From the 1960s, CdS cells replaced selenium cells in light meters, because a small battery-powered CdS cell works in much dimmer light. Their spectral match with the eye and with film gave correct exposures.",
          ro: "",
        },
      },
      {
        title: { en: "Audio compressors and vactrols", ro: "" },
        text: {
          en: "The LDR acts as a variable resistor in the audio path while the LED is driven from the signal level. The slow attack and the even slower release of the LDR give a smooth, program-dependent gain change that studios still look for.",
          ro: "",
        },
        example: { en: "Classic optical compressors use an electroluminescent panel and an LDR, with release times from about 60 ms to several seconds.", ro: "" },
      },
      {
        title: { en: "Toys, kits and teaching", ro: "" },
        text: {
          en: "Line-following robots, light-seeking toys and first Arduino projects use LDRs, because a divider and an ADC are all it takes to read one.",
          ro: "",
        },
        example: { en: "GL5528 to +5 V and 10 kΩ to ground: about 0.05 V in the dark (1 MΩ) and about 4.2 V to 4.5 V under a desk lamp of 300 lx to 500 lx (1 kΩ to 2 kΩ).", ro: "" },
      },
    ],
    properties: [
      {
        title: { en: "It is too slow for signals", ro: "" },
        text: {
          en: "Tens of ms to change and seconds to recover rule out IR remotes, data links and flicker measurement. A photodiode responds in ns to µs, a phototransistor in µs.",
          ro: "",
        },
      },
      {
        title: { en: "Two parts of the same type differ a lot", ro: "" },
        text: {
          en: "The resistance at 10 lux spreads by a factor of 2 within one type, and γ varies too. The LDR suits thresholds with a trimmer or a calibration, not lux measurement.",
          ro: "",
        },
      },
      {
        title: { en: "It works on AC as well as DC", ro: "" },
        text: {
          en: "With no junction it has no polarity and no offset voltage. It can sit directly in an audio path or switch a small AC signal, which a phototransistor cannot do.",
          ro: "",
        },
      },
      {
        title: { en: "It contains cadmium", ro: "" },
        text: {
          en: "Cadmium is toxic and restricted by RoHS to 0.01 % by weight. New products for the EU use a phototransistor, a photodiode or an ambient light sensor IC that reads lux directly.",
          ro: "",
        },
      },
      {
        title: { en: "Its resistance drifts with temperature and history", ro: "" },
        text: {
          en: "The light history can shift the reading by tens of percent for hours, and the resistance also changes with temperature. A threshold set on a summer afternoon may switch at a different light on a winter night.",
          ro: "",
        },
      },
    ],
    watch: [
      { en: "RoHS: allowed for hobby and repair, not for a new product sold in the EU", ro: "" },
      { en: "Resistance at your threshold light level, from R10 and γ", ro: "" },
      { en: "Dark resistance, which sets how far the divider swings", ro: "" },
      { en: "Response and recovery time against how fast the light changes", ro: "" },
      { en: "Spectral peak against the light source: CdS for daylight, CdSe for red and lamps", ro: "" },
      { en: "Maximum voltage and power, with a series resistor for bright light", ro: "" },
    ],
  },
};
