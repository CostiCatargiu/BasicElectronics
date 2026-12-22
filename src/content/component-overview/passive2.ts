import type { ComponentOverview } from "./types";

export const passive2Overview: Record<string, ComponentOverview> = {
  potentiometer: {
    definition: {
      en: "A potentiometer is a resistor with a third terminal, the wiper, that slides along its resistive track. With all three terminals used it is an adjustable voltage divider; with only the wiper and one end it is a variable resistor, a rheostat. It is the standard way to let a person, or a technician in the factory, set a value in an analogue circuit.",
      ro: "",
    },
    how: [
      {
        en: "The track is a strip of carbon, cermet, conductive plastic or resistance wire, bent into an arc of about 270° or laid straight in a slider. Its two ends are fixed terminals, so the resistance between them stays the same, for example 10 kΩ. A metal wiper with several spring fingers presses on the track and divides it into two parts. With no load, the wiper voltage is V_out = α × V_in, where α goes from 0 to 1 with the position.",
        ro: "",
      },
      {
        en: "The wiper is a source with a resistance, not an ideal voltage. Its source resistance is the two halves of the track in parallel, highest at mid travel: R_T / 4. Any load on the wiper forms a second divider and bends the straight line into a curve. The taper is set by the track itself: a log (A) track is usually made of two or three linear sections of different resistivity, so it only approximates a real logarithmic law.",
        ro: "",
      },
      {
        en: "The sliding contact is the weak point. Its contact resistance changes as it moves, which adds noise when a current flows through the wiper, heard as crackle in audio. Dust, oxide and wear on the track make it worse with time. The ends of the track also have a few ohms to a few percent of R_T of end resistance, so the wiper never reaches exactly 0 or exactly V_in.",
        ro: "",
      },
    ],
    types: [
      {
        name: { en: "Carbon track", ro: "" },
        text: {
          en: "Carbon mixed with a binder, printed on a phenolic or ceramic base. Cheap, ±20 %, about 10 000 to 30 000 cycles. The usual front-panel knob in consumer devices.",
          ro: "",
        },
      },
      {
        name: { en: "Cermet", ro: "" },
        text: {
          en: "Ceramic and metal particles fired onto a ceramic base. Stable with temperature, about ±100 ppm/°C, and handles 0.5 W in a small trimmer. The usual material for trimmers set once in the factory.",
          ro: "",
        },
      },
      {
        name: { en: "Conductive plastic", ro: "" },
        text: {
          en: "Carbon-loaded polymer with a smooth surface. Low wiper noise and a life of 1 million cycles or more. Used in studio faders and as position sensors in machines.",
          ro: "",
        },
      },
      {
        name: { en: "Wirewound", ro: "" },
        text: {
          en: "Resistance wire wound on a former. Handles 1 W to tens of watts and drifts little, but the wiper jumps from turn to turn, so the setting moves in small steps. Used as rheostats and in 10-turn precision pots.",
          ro: "",
        },
      },
      {
        name: { en: "Trimmer and multi-turn trimmer", ro: "" },
        text: {
          en: "A small pot set with a screwdriver, single-turn or with a lead screw of 10 to 25 turns. Made for a few hundred adjustments in its life, not for daily use.",
          ro: "",
        },
      },
      {
        name: { en: "Digital potentiometer", ro: "" },
        text: {
          en: "An IC with a chain of resistors and analogue switches, set over SPI or I²C in 32 to 1024 steps. No wear and no noise from a sliding contact, but the terminals must stay between ground and the IC supply, and the current is limited to a few milliamperes.",
          ro: "",
        },
      },
    ],
    uses: [
      {
        title: { en: "Audio volume control", ro: "" },
        text: {
          en: "Used as a divider between the source and the amplifier input. A log track gives an even change of loudness over the whole turn, because the ear hears level in decibels.",
          ro: "",
        },
        example: { en: "A-taper pot at mid travel gives about 10 % to 15 % of the input: about −17 dB to −20 dB.", ro: "" },
      },
      {
        title: { en: "Set the output of a regulator", ro: "" },
        text: {
          en: "In the feedback divider of an adjustable regulator, a pot sets the output voltage. A fixed resistor in series limits the range, so a slip of the screwdriver cannot set a voltage that damages the load.",
          ro: "",
        },
        example: { en: "LM317 with R1 = 240 Ω and a 5 kΩ pot: V_out = 1.25 × (1 + R2 / 240) goes from 1.25 V to about 27 V.", ro: "" },
      },
      {
        title: { en: "Sense a position or an angle", ro: "" },
        text: {
          en: "With the ends on a reference voltage, the wiper gives a voltage proportional to the shaft angle. A hobby servo compares this voltage with the command, and a joystick uses two pots, one per axis.",
          ro: "",
        },
        example: { en: "Joystick with 10 kΩ pots on 5 V: 2.5 V at rest, 0 V to 5 V at the ends of each axis.", ro: "" },
      },
      {
        title: { en: "Calibrate in production", ro: "" },
        text: {
          en: "A trimmer removes the tolerance of other parts: the offset of an op-amp, the gain of a sensor amplifier, the threshold of a comparator. It is set once against a reference instrument and often sealed with lacquer.",
          ro: "",
        },
      },
      {
        title: { en: "Vary a time or a frequency", ro: "" },
        text: {
          en: "Used as a rheostat in an RC timer, the pot changes the time constant. A fixed resistor in series keeps a minimum value, so the timer still works at the end of the travel.",
          ro: "",
        },
        example: { en: "555 astable, R1 = 1 kΩ, R2 = 1 kΩ + 100 kΩ pot, C = 1 µF: f = 1.44 / ((R1 + 2R2) × C) goes from about 480 Hz down to about 7 Hz.", ro: "" },
      },
      {
        title: { en: "Adjust from software", ro: "" },
        text: {
          en: "A digital pot replaces a trimmer when a microcontroller must set or correct a value: automatic calibration, LCD contrast, gain of a sensor stage. The setting can be stored in its own non-volatile memory.",
          ro: "",
        },
        example: { en: "A 10 kΩ, 7-bit digital pot has 128 steps of about 78 Ω each.", ro: "" },
      },
    ],
    properties: [
      {
        title: { en: "The wiper is the weak spot for current", ro: "" },
        text: {
          en: "The power rating assumes the current spreads along the whole track. As a rheostat near one end, all the current crosses a few millimetres of track and the small wiper contact, which burn long before the rated power is reached.",
          ro: "",
        },
      },
      {
        title: { en: "DC on the wiper makes it crackle", ro: "" },
        text: {
          en: "If a DC current flows through the wiper of a volume pot, every change of contact resistance becomes a step in voltage, heard as a crackle. A coupling capacitor that keeps DC off the pot removes most of it.",
          ro: "",
        },
      },
      {
        title: { en: "Stereo pots do not track perfectly", ro: "" },
        text: {
          en: "The two tracks of a dual-gang log pot differ by a few decibels at low settings, so the stereo image shifts to one side at low volume. Better parts state a tracking error, for example 3 dB down to −40 dB.",
          ro: "",
        },
      },
      {
        title: { en: "The ratio is better than the value", ro: "" },
        text: {
          en: "As a divider, both halves come from the same track, so tolerance and temperature drift of the material cancel. A ±20 % pot gives a repeatable ratio; the same pot as a rheostat gives a ±20 % resistance.",
          ro: "",
        },
      },
      {
        title: { en: "A digital pot is not a free-floating resistor", ro: "" },
        text: {
          en: "Its terminals must stay between its ground and supply pins, it has a wiper resistance of about 50 Ω to 100 Ω, and its end-to-end value can be off by ±20 %. It cannot replace a pot that sits on 30 V or carries 50 mA.",
          ro: "",
        },
      },
    ],
    watch: [
      { en: "Divider or rheostat use, and the wiper current in the rheostat case", ro: "" },
      { en: "Taper: A for audio level, B for position and voltage settings", ro: "" },
      { en: "Track value against the load on the wiper: load at least 10 times larger", ro: "" },
      { en: "Track material and cycle life: trimmer, carbon or conductive plastic", ro: "" },
      { en: "Resolution: single-turn, multi-turn, or a small pot in series with fixed resistors", ro: "" },
      { en: "Shaft, bushing, mounting and sealing against dust", ro: "" },
    ],
  },
  capacitor: {
    definition: {
      en: "A capacitor is two conductors separated by a thin insulator, the dielectric, that stores energy in an electric field. Its current is proportional to how fast its voltage changes, i = C × dv/dt, so it resists fast changes of voltage, blocks steady DC and passes AC. Circuits use it to hold a supply steady, to set times and frequencies, and to pass signals between stages that sit at different DC levels.",
      ro: "",
    },
    how: [
      {
        en: "A voltage across the plates pulls electrons onto one plate and off the other, so the plates hold equal and opposite charges, Q = C × V. The capacitance is C = ε_0 × ε_r × A / d: large plate area, thin dielectric and a high relative permittivity ε_r give more capacitance. Air has ε_r = 1, polypropylene about 2.2, C0G ceramic about 20 to 100, and barium titanate in X7R ceramic about 2000 to 4000. The stored energy is W = ½ × C × V².",
        ro: "",
      },
      {
        en: "Its impedance falls with frequency: X_C = 1 / (2π × f × C). A 100 nF part has 1.6 kΩ at 1 kHz and 0.16 Ω at 10 MHz. Charged through a resistor, its voltage follows an exponential with the time constant τ = RC and reaches 63 % after one τ and 99 % after five. An MLCC (multilayer ceramic chip capacitor) gets µF into a 1 mm part by stacking hundreds of layers of ceramic a few µm thick between interleaved electrodes.",
        ro: "",
      },
      {
        en: "A real capacitor has a series resistance (ESR) and a series inductance (ESL) from its electrodes and terminals. ESL resonates with C at the self-resonant frequency, f = 1 / (2π × √(L × C)). Below it the part is a capacitor, at it only the ESR is left, and above it the part behaves as an inductor. A 100 nF 0603 MLCC with about 0.7 nH resonates near 19 MHz, which is why fast boards add smaller values such as 1 nF or 10 nF next to the 100 nF.",
        ro: "",
      },
    ],
    types: [
      {
        name: { en: "Class 1 ceramic (C0G, NP0)", ro: "" },
        text: {
          en: "Paraelectric ceramic: 0 ±30 ppm/°C, no loss of value with voltage, no ageing, very low losses. Available from 0.5 pF to about 100 nF. Used in filters, oscillators, RC timing and RF.",
          ro: "",
        },
      },
      {
        name: { en: "Class 2 ceramic (X7R, X5R, Y5V)", ro: "" },
        text: {
          en: "Ferroelectric barium titanate: 100 times more capacitance per volume than C0G, up to 100 µF in an MLCC. The value changes with temperature, DC voltage and time. X7R keeps ±15 % from −55 °C to 125 °C, Y5V can lose 80 %. Used for decoupling and bulk on supplies.",
          ro: "",
        },
      },
      {
        name: { en: "Polypropylene film (MKP)", ro: "" },
        text: {
          en: "Plastic film with a vapour-deposited metal layer, wound or stacked. Losses under 0.05 %, stable, hundreds of volts, handles high pulse and ripple currents. Used in audio, snubbers, motor run capacitors and resonant converters.",
          ro: "",
        },
      },
      {
        name: { en: "Polyester film (MKT, MKS)", ro: "" },
        text: {
          en: "Higher ε_r than polypropylene, so smaller for the same value, but with about 1 % losses and more drift with temperature. The general-purpose through-hole capacitor from 1 nF to a few µF.",
          ro: "",
        },
      },
      {
        name: { en: "Safety capacitors (X and Y)", ro: "" },
        text: {
          en: "Film or ceramic parts certified for the mains. X capacitors go between line and neutral and may fail short, which only blows the fuse. Y capacitors go between line and earth and are built to fail open, so the case never becomes live.",
          ro: "",
        },
      },
      {
        name: { en: "Mica and glass", ro: "" },
        text: {
          en: "Silver mica and glass capacitors are very stable, low loss and work at hundreds of MHz. Expensive and large. Used in RF power circuits and measurement standards.",
          ro: "",
        },
      },
    ],
    uses: [
      {
        title: { en: "Decouple the supply of an IC", ro: "" },
        text: {
          en: "A digital IC draws current in spikes of a few nanoseconds at every clock edge. The supply tracks have inductance and cannot deliver this fast, so a capacitor right at the pin gives the charge and keeps the voltage from dipping.",
          ro: "",
        },
        example: { en: "A 100 mA spike for 5 ns takes 0.5 nC. From 100 nF it drops the rail by ΔV = Q / C = 5 mV.", ro: "" },
      },
      {
        title: { en: "Block DC and pass a signal", ro: "" },
        text: {
          en: "In series between two stages, the capacitor passes the audio and blocks the DC bias of each stage. With the input resistance of the next stage it forms a high-pass filter, so its value sets the lowest frequency that passes.",
          ro: "",
        },
        example: { en: "1 µF into a 10 kΩ input: f_c = 1 / (2π × 10 kΩ × 1 µF) = 16 Hz, below the audio band.", ro: "" },
      },
      {
        title: { en: "Filter noise", ro: "" },
        text: {
          en: "With a resistor or an inductor it forms a low-pass filter that removes high frequencies from a sensor signal or before an ADC. It also gives the ADC sampling capacitor a charge reservoir.",
          ro: "",
        },
        example: { en: "1 kΩ and 10 nF C0G before an ADC: cut-off at 16 kHz.", ro: "" },
      },
      {
        title: { en: "Set a time or a frequency", ro: "" },
        text: {
          en: "In a 555 timer, an RC oscillator or a reset delay, the time is proportional to C. Only C0G or film keeps the time stable; with X7R it moves by tens of percent with voltage and temperature.",
          ro: "",
        },
        example: { en: "Reset delay with 100 kΩ and 100 nF: τ = 10 ms.", ro: "" },
      },
      {
        title: { en: "Tune a resonant circuit", ro: "" },
        text: {
          en: "With an inductor, a capacitor sets the resonant frequency f = 1 / (2π × √(LC)) of an RF filter, an oscillator or a wireless charging coil. These circuits need C0G or polypropylene because losses lower the Q.",
          ro: "",
        },
        example: { en: "100 µH and 253 pF resonate at 1 MHz.", ro: "" },
      },
      {
        title: { en: "Suppress mains interference", ro: "" },
        text: {
          en: "In the EMI filter of a mains supply, an X2 capacitor shorts the differential noise between line and neutral, and two Y capacitors lead the common-mode noise to earth. A bleeder resistor empties the X2 capacitor after unplugging.",
          ro: "",
        },
        example: { en: "Y capacitors are usually 1 nF to 4.7 nF: at 230 V, 50 Hz, 4.7 nF lets about 0.34 mA flow to earth.", ro: "" },
      },
    ],
    properties: [
      {
        title: { en: "X7R loses value under DC voltage", ro: "" },
        text: {
          en: "The DC field locks the ferroelectric domains, so the ceramic polarises less. A 10 µF, 6.3 V, 0603 X5R part can show only 4 µF to 5 µF at 3.3 V. C0G and film do not have this effect.",
          ro: "",
        },
      },
      {
        title: { en: "Class 2 ceramics age", ro: "" },
        text: {
          en: "X7R loses about 1 % to 2 % of its value per decade of hours after it was last heated above about 125 °C. Soldering resets the clock, so a part measured right after reflow reads higher than a week later.",
          ro: "",
        },
      },
      {
        title: { en: "Ceramics sing and listen", ro: "" },
        text: {
          en: "Class 2 ceramic is piezoelectric. A ripple at audio frequency makes the part vibrate and the board hum, and a knock on the board makes a voltage in an audio path. In audio and in low-noise analogue paths use C0G or film.",
          ro: "",
        },
      },
      {
        title: { en: "Film capacitors heal themselves", ro: "" },
        text: {
          en: "The metal layer on a film capacitor is only tens of nanometres thick. At a weak spot in the dielectric, a small breakdown evaporates the metal around it and isolates the fault. The part loses a little capacitance instead of shorting.",
          ro: "",
        },
      },
      {
        title: { en: "A cracked MLCC is a short", ro: "" },
        text: {
          en: "Ceramic is brittle. A bent board or a screw tightened too close cracks the part, the electrodes touch, and the rail shorts, sometimes only hours later. A cracked MLCC on a car battery line can burn.",
          ro: "",
        },
      },
    ],
    watch: [
      { en: "Dielectric from the job: C0G or film where the value matters, X7R or X5R for decoupling", ro: "" },
      { en: "Effective value at your DC voltage and temperature, read from the maker's curve", ro: "" },
      { en: "Voltage rating with margin, and only X or Y safety parts on the mains", ro: "" },
      { en: "ESR, ESL and self-resonance for decoupling and filters at MHz", ro: "" },
      { en: "Package size against board flex and cracking", ro: "" },
    ],
  },
  electrolytic: {
    definition: {
      en: "An electrolytic capacitor uses an oxide layer grown on a metal anode as its dielectric, and a conducting liquid or polymer as its second plate. The oxide is only nanometres thick and the anode foil is etched to a huge surface, so it gives 10 to 100 times more capacitance per volume than a film capacitor. The price is polarity, a ±20 % tolerance, a high series resistance and a limited life.",
      ro: "",
    },
    how: [
      {
        en: "The anode is aluminium foil etched with acid until its surface is 20 to 100 times larger than the flat foil. The maker then grows aluminium oxide on it electrochemically, a step called forming. The oxide grows about 1.2 nm to 1.4 nm thick per volt of forming voltage, so a 16 V part has an oxide of only a few tens of nanometres. A paper soaked in liquid electrolyte touches the whole rough surface and carries the current to a second foil, the cathode. The foils are wound into a roll and sealed in an aluminium can with a rubber bung.",
        ro: "",
      },
      {
        en: "The oxide insulates only in one direction. With the anode positive it blocks; with reverse voltage above about 1 V, the oxide breaks down, a large current flows and electrolysis makes gas. The pressure builds until the vent, the cross or K scored on the top of the can, opens. Without a vent, or in an old part, the can bursts and throws out hot electrolyte and paper. In normal use the electrolyte also repairs small faults in the oxide, which is why a leakage current of microamperes always flows.",
        ro: "",
      },
      {
        en: "The liquid electrolyte conducts by ions, so the ESR is tens of milliohms to ohms and rises several times in the cold. The ripple current heats the part through this ESR. The electrolyte slowly evaporates through the rubber seal, faster when hot, so the capacitance falls and the ESR rises over the years. The rule of thumb is that life doubles for every 10 °C cooler: a 2000 h, 105 °C part lasts about 16 000 h at 75 °C and about 64 000 h at 55 °C.",
        ro: "",
      },
    ],
    types: [
      {
        name: { en: "Aluminium, wet electrolyte", ro: "" },
        text: {
          en: "The common radial or SMD can, from 0.1 µF to 1 F and from 6.3 V to 450 V or more. Cheapest per µF. Life of 1000 h to 10 000 h at 85 °C or 105 °C. Used for rectifier smoothing and bulk on supplies.",
          ro: "",
        },
      },
      {
        name: { en: "Aluminium polymer", ro: "" },
        text: {
          en: "A solid conductive polymer replaces the liquid. ESR of 5 mΩ to 30 mΩ that hardly changes in the cold, and no drying out, so life is much longer at moderate temperature. Limited to about 2.5 V to 100 V. Used at the outputs of switching regulators and on CPU supplies.",
          ro: "",
        },
      },
      {
        name: { en: "Tantalum, MnO2", ro: "" },
        text: {
          en: "A sintered tantalum pellet with manganese dioxide as cathode. Small, stable, no wear-out. A voltage spike can short it, and the short can ignite, so it is used at half its rated voltage. Common in older compact designs and in military parts.",
          ro: "",
        },
      },
      {
        name: { en: "Tantalum polymer", ro: "" },
        text: {
          en: "Tantalum with a polymer cathode: lower ESR, and a fault does not burn. Runs at about 80 % of its rating. Used for compact bulk capacitance on low-voltage rails.",
          ro: "",
        },
      },
      {
        name: { en: "Bipolar (non-polar) electrolytic", ro: "" },
        text: {
          en: "Two anodes formed back to back in one can, so it tolerates AC. Used in loudspeaker crossovers and motor start capacitors.",
          ro: "",
        },
      },
      {
        name: { en: "Supercapacitor (double layer)", ro: "" },
        text: {
          en: "Activated carbon with a surface of over 1000 m² per gram, and charge held in a layer of ions a fraction of a nanometre thick. From 0.1 F to thousands of farads, but only about 2.7 V per cell. Used for memory backup, energy harvesting and short power peaks.",
          ro: "",
        },
      },
    ],
    uses: [
      {
        title: { en: "Smooth a rectified supply", ro: "" },
        text: {
          en: "After a bridge rectifier, the capacitor charges at each peak and feeds the load in between. Only an electrolytic gives the thousands of µF this needs at a reasonable size and price.",
          ro: "",
        },
        example: { en: "Bulk capacitor of a 60 W mains adapter: about 68 µF to 100 µF, 400 V, charged to about 325 V.", ro: "" },
      },
      {
        title: { en: "Hold up a supply", ro: "" },
        text: {
          en: "Stored energy W = ½CV² keeps a circuit alive for a short gap in the input, long enough to save data or to ride through a dropout of a few milliseconds.",
          ro: "",
        },
        example: { en: "2200 µF falling from 12 V to 8 V gives ½ × 2.2 mF × (144 − 64) = 88 mJ: 10 W for about 9 ms.", ro: "" },
      },
      {
        title: { en: "Input and output of switching regulators", ro: "" },
        text: {
          en: "The input capacitor supplies the pulsed current of the switch, the output capacitor smooths the inductor ripple. Here ESR and ripple current matter more than capacitance, so low-ESR or polymer types are used, often next to ceramics.",
          ro: "",
        },
        example: { en: "1 A of ripple current through 50 mΩ ESR gives 50 mV of ripple and 50 mW of heat.", ro: "" },
      },
      {
        title: { en: "Audio coupling", ro: "" },
        text: {
          en: "Where a coupling capacitor must reach low frequencies into a low impedance, the value is too large for film. An electrolytic of 10 µF to 1000 µF is used, with its plus side toward the higher DC voltage.",
          ro: "",
        },
        example: { en: "Headphone output into 32 Ω, cut-off 20 Hz: C = 1 / (2π × 32 × 20) = 250 µF, take 470 µF.", ro: "" },
      },
      {
        title: { en: "Backup and energy storage with supercapacitors", ro: "" },
        text: {
          en: "A supercapacitor keeps a real-time clock or a memory alive for days without a battery to replace, and recharges in seconds. It also supplies current peaks a small battery cannot, for example a radio transmitting.",
          ro: "",
        },
        example: { en: "0.47 F from 3.3 V to 2.0 V feeding a 2 µA RTC: t = C × ΔV / I = 0.47 × 1.3 / 2 µA ≈ 3.5 days.", ro: "" },
      },
    ],
    properties: [
      {
        title: { en: "It wears out", ro: "" },
        text: {
          en: "It is one of the few electronic parts with a built-in end of life. The electrolyte dries, the capacitance falls about 20 % and the ESR doubles. Dried electrolytic capacitors are the most common cause of failed power supplies and monitors after 5 to 10 years.",
          ro: "",
        },
      },
      {
        title: { en: "Ripple heats it from the inside", ro: "" },
        text: {
          en: "The power I²_rms × ESR heats the core of the roll above the ambient. A part at its rated ripple current runs about 5 °C to 10 °C hotter inside, and every 10 °C halves its life.",
          ro: "",
        },
      },
      {
        title: { en: "A stored part may need reforming", ro: "" },
        text: {
          en: "Without voltage for years, the oxide slowly dissolves. At the first power-up the leakage can be 10 to 100 times higher and heat the part. Old high-voltage capacitors are brought up slowly through a resistor to rebuild the oxide.",
          ro: "",
        },
      },
      {
        title: { en: "Above a few hundred kHz it is a resistor", ro: "" },
        text: {
          en: "The impedance stops falling at the ESR and then rises with ESL. A 1000 µF can with 50 mΩ ESR is no better than 50 mΩ at 1 MHz, so a ceramic in parallel handles the high frequencies.",
          ro: "",
        },
      },
      {
        title: { en: "The stripe means different things", ro: "" },
        text: {
          en: "On an aluminium can the stripe marks the minus lead, and the minus lead is shorter. On a tantalum chip the bar marks the plus. Reversing either one destroys it.",
          ro: "",
        },
      },
    ],
    watch: [
      { en: "Polarity and the highest reverse voltage the circuit can ever apply, even briefly", ro: "" },
      { en: "Voltage rating against the no-load peak plus ripple", ro: "" },
      { en: "Ripple current rating against the real RMS ripple current", ro: "" },
      { en: "Rated temperature and hours, recalculated for the temperature inside the case", ro: "" },
      { en: "ESR at the switching frequency and at the lowest temperature", ro: "" },
      { en: "Technology: wet aluminium, polymer or tantalum, from ESR, size, life and failure mode", ro: "" },
    ],
  },
  inductor: {
    definition: {
      en: "An inductor is a coil of wire, usually on a magnetic core, that stores energy in a magnetic field. The voltage across it is proportional to how fast its current changes, v = L × di/dt, so it resists fast changes of current and lets DC through with only the resistance of its wire. It is the dual of the capacitor: a capacitor holds a voltage steady, an inductor holds a current steady.",
      ro: "",
    },
    how: [
      {
        en: "A current through the turns makes a magnetic flux that links all the turns. When the current changes, the changing flux induces a voltage that opposes the change, Lenz's law. The inductance grows with the square of the turns: L = N² / R_m, where R_m is the reluctance of the magnetic path. A ferrite core has a permeability hundreds to thousands of times that of air, so the same inductance needs far fewer turns and less copper. The stored energy is W = ½ × L × I².",
        ro: "",
      },
      {
        en: "Its impedance rises with frequency: X_L = 2π × f × L. A 10 µH part has 0.06 Ω at 1 kHz and 63 Ω at 1 MHz. When the current is switched off, the inductor keeps it flowing and raises its voltage as high as needed to do so, which is how a boost converter or an ignition coil makes a high voltage. In a buck converter the inductor carries the load current while the switch is off, so the output current stays smooth.",
        ro: "",
      },
      {
        en: "A core can carry only a limited flux density, about 0.3 T to 0.4 T for ferrite. Above it the core saturates, its permeability collapses and the inductance can drop to a fraction of its value, so the current rises steeply. Power inductors put a small air gap in the core: the gap stores most of the energy and pushes saturation to a higher current. The wire adds a DC resistance (DCR), and the capacitance between turns gives a self-resonant frequency (SRF) above which the part acts as a capacitor.",
        ro: "",
      },
    ],
    types: [
      {
        name: { en: "Air core", ro: "" },
        text: {
          en: "No core, so no saturation and no core losses, and the value does not change with current or temperature. Only small values, nH to a few µH. Used in RF tuned circuits and matching networks.",
          ro: "",
        },
      },
      {
        name: { en: "Ferrite power inductor", ro: "" },
        text: {
          en: "A drum or pot core of MnZn or NiZn ferrite, low losses from tens of kHz to a few MHz. Shielded versions close the magnetic path and keep the field inside. Saturates sharply. The usual part in DC/DC converters.",
          ro: "",
        },
      },
      {
        name: { en: "Powdered iron and metal composite", ro: "" },
        text: {
          en: "Metal particles in an insulating binder: the gap is spread through the whole core. Saturation is soft, the inductance falls gradually with current, and the parts handle high current for their size. Core losses rise at high frequency. Used in PFC chokes, high-current converters and molded SMD inductors.",
          ro: "",
        },
      },
      {
        name: { en: "Coupled inductor", ro: "" },
        text: {
          en: "Two or more windings on one core. Used in SEPIC and Ćuk converters, in multiphase regulators and as a small flyback transformer.",
          ro: "",
        },
      },
      {
        name: { en: "Common-mode choke", ro: "" },
        text: {
          en: "Two windings on one core, wound so that the normal go-and-return current cancels its flux. Noise that flows the same way on both wires sees a high impedance. Used on mains inputs, USB, CAN and Ethernet lines.",
          ro: "",
        },
      },
      {
        name: { en: "Ferrite bead", ro: "" },
        text: {
          en: "A conductor through a lossy ferrite. Below a few MHz it is a small inductance, at 100 MHz its impedance is mostly resistive, so it turns noise into heat instead of reflecting it. Rated by impedance at 100 MHz, for example 600 Ω.",
          ro: "",
        },
      },
    ],
    uses: [
      {
        title: { en: "Store energy in a switching converter", ro: "" },
        text: {
          en: "In buck, boost and buck-boost converters the inductor takes energy while the switch is on and gives it to the output while it is off. Because it does this with almost no loss, the converter reaches 85 % to 95 % efficiency, where a linear regulator burns the difference as heat.",
          ro: "",
        },
        example: { en: "12 V to 5 V at 2 A: a linear regulator wastes 14 W, a buck with a 10 µH inductor about 1 W.", ro: "" },
      },
      {
        title: { en: "LC filter on a supply", ro: "" },
        text: {
          en: "An inductor in series and a capacitor to ground make a second-order low-pass filter that falls at 40 dB per decade, twice as steep as RC. The inductor drops almost no DC voltage, which a resistor would.",
          ro: "",
        },
        example: { en: "10 µH and 22 µF: f_0 = 1 / (2π × √(10 µH × 22 µF)) ≈ 10.7 kHz, so 500 kHz ripple is cut by about 67 dB.", ro: "" },
      },
      {
        title: { en: "Tune a radio circuit", ro: "" },
        text: {
          en: "With a capacitor, an inductor makes a resonant circuit that selects one frequency. Antenna matching networks and RF filters use air-core or ceramic chip inductors of a few nH to µH.",
          ro: "",
        },
        example: { en: "At 433 MHz, 10 nH and 13.5 pF resonate.", ro: "" },
      },
      {
        title: { en: "Block interference", ro: "" },
        text: {
          en: "A common-mode choke on a cable stops the noise that would make the cable radiate as an antenna, while it leaves the wanted signal alone. A ferrite bead on the supply pin of a PLL or ADC keeps digital noise out.",
          ro: "",
        },
      },
      {
        title: { en: "Correct the power factor", ro: "" },
        text: {
          en: "In the EU, the harmonic limits of EN 61000-3-2 mean that most supplies above 75 W must draw a near-sinusoidal mains current. A boost converter with a large powdered-iron or ferrite choke shapes the input current to follow the mains voltage.",
          ro: "",
        },
      },
      {
        title: { en: "Make a high voltage or a spark", ro: "" },
        text: {
          en: "Interrupting the current of an inductor makes v = L × di/dt very large. A car ignition coil uses this to give tens of kV, and a flyback converter to make many outputs from one switch.",
          ro: "",
        },
      },
    ],
    properties: [
      {
        title: { en: "It saturates suddenly", ro: "" },
        text: {
          en: "A ferrite inductor run 20 % above its saturation current can lose half its inductance. The current ramp then gets twice as steep and can destroy the switch within one cycle.",
          ro: "",
        },
      },
      {
        title: { en: "Switching it off makes a spike", ro: "" },
        text: {
          en: "Opening the current of a 10 mH relay coil carrying 50 mA in 1 µs would need 500 V. Without a flyback diode the transistor breaks down. Every relay, solenoid and motor needs a path for this current.",
          ro: "",
        },
      },
      {
        title: { en: "Its field leaks", ro: "" },
        text: {
          en: "An unshielded drum inductor radiates its field into nearby tracks, and two inductors placed side by side couple into each other. Orientation and shielding matter as much as value near sensitive circuits.",
          ro: "",
        },
      },
      {
        title: { en: "It hums", ro: "" },
        text: {
          en: "The core changes shape a little with the flux, magnetostriction, and the windings move in the field. If the converter runs at light load in burst mode at a few kHz, the inductor can be heard.",
          ro: "",
        },
      },
      {
        title: { en: "Losses are not only in the copper", ro: "" },
        text: {
          en: "At high frequency the core heats with every cycle of flux, and the current crowds to the surface of the wire, the skin effect, which is about 0.1 mm deep in copper at 500 kHz. A part with low DCR can still run hot.",
          ro: "",
        },
      },
    ],
    watch: [
      { en: "Inductance and tolerance at the real operating current, not only at zero current", ro: "" },
      { en: "Saturation current above the peak current, with margin at the highest temperature", ro: "" },
      { en: "Rated RMS current and DCR for heating and efficiency", ro: "" },
      { en: "Core material and losses at the switching frequency", ro: "" },
      { en: "Shielded or unshielded, from the circuits nearby", ro: "" },
      { en: "Self-resonant frequency well above the frequencies it must block", ro: "" },
    ],
  },
  transformer: {
    definition: {
      en: "A transformer is two or more windings on a shared magnetic core that transfer AC power from one circuit to another through a changing magnetic flux, with no electrical connection between them. The ratio of turns sets the ratio of voltages, the inverse ratio of currents and the square of the ratio for impedances. It is the only passive part that changes a voltage level and gives galvanic isolation at the same time.",
      ro: "",
    },
    how: [
      {
        en: "An AC voltage on the primary drives a changing flux through the core. The same flux passes through the secondary and induces a voltage in each turn, so V_s / V_p = N_s / N_p. Power in equals power out minus the losses, so the currents go the other way: I_s / I_p = N_p / N_s. A load R on the secondary looks like R × (N_p / N_s)² from the primary. A 230 V to 12 V transformer has a ratio of about 19:1, so 1 A in the secondary is about 52 mA in the primary.",
        ro: "",
      },
      {
        en: "Even with no load, the primary draws a small magnetising current that builds the flux. The flux needed is set by volts per turn and frequency: B_peak = V / (4.44 × f × N × A_core). DC gives no change of flux, so it only heats the winding and saturates the core. At a higher frequency the same voltage needs less flux, so fewer turns and a smaller core do the job: a 50 Hz, 100 W transformer weighs about 1.5 kg, a 100 kHz ferrite one for the same power fits in about 10 to 20 cubic centimetres.",
        ro: "",
      },
      {
        en: "Losses come from the copper (I²R in the windings) and from the core (hysteresis and eddy currents). Mains cores are made of thin insulated silicon steel sheets, about 0.35 mm to 0.5 mm, to stop eddy currents; at tens of kHz even thin steel loses too much, so switching supplies use ferrite. The winding resistance also makes the output voltage fall with load, which is called regulation. Not all the flux links both windings: the part that does not is the leakage inductance, which limits short-circuit current and causes voltage spikes in switching supplies.",
        ro: "",
      },
    ],
    types: [
      {
        name: { en: "Laminated EI mains transformer", ro: "" },
        text: {
          en: "E- and I-shaped steel sheets stacked through a plastic bobbin. Cheap, from under 1 VA to kilovolt-amperes, moderate inrush. Encapsulated versions mount on a PCB. The usual choice for small linear supplies.",
          ro: "",
        },
      },
      {
        name: { en: "Toroidal transformer", ro: "" },
        text: {
          en: "A ring of wound steel strip with the windings around it. Half the weight and height of an EI part, efficiency up to about 95 %, and a small stray field. Large inrush current at switch-on. Used in audio amplifiers and lab supplies.",
          ro: "",
        },
      },
      {
        name: { en: "Ferrite switching transformer", ro: "" },
        text: {
          en: "Ferrite cores such as EE, EFD, PQ or RM, run at 20 kHz to 500 kHz in flyback, forward and resonant converters. Usually made to order for one controller and one power level.",
          ro: "",
        },
      },
      {
        name: { en: "Audio transformer", ro: "" },
        text: {
          en: "Made to pass 20 Hz to 20 kHz with low distortion. Used in tube amplifier outputs to match a few kΩ to an 8 Ω speaker, in microphone inputs and to break ground loops between audio devices.",
          ro: "",
        },
      },
      {
        name: { en: "Current transformer", ro: "" },
        text: {
          en: "The primary is the wire being measured, often one turn through a ring. The secondary has, for example, 1000 turns into a small burden resistor and gives 1/1000 of the current, isolated. Its secondary must never be left open, or it produces a dangerous voltage.",
          ro: "",
        },
      },
      {
        name: { en: "Pulse and gate drive transformer", ro: "" },
        text: {
          en: "Small ferrite parts that carry fast edges across an isolation barrier. They drive the gate of a high-side MOSFET or IGBT, or the trigger of a thyristor, and isolate Ethernet ports.",
          ro: "",
        },
      },
    ],
    uses: [
      {
        title: { en: "Step the mains down for a linear supply", ro: "" },
        text: {
          en: "A mains transformer gives a low AC voltage for a rectifier and a linear regulator. The result is quiet, with no switching noise, but heavy and with 50 % to 70 % overall efficiency.",
          ro: "",
        },
        example: { en: "230 V to 15 V, 30 VA, for a 12 V, 1 A supply with a 7812.", ro: "" },
      },
      {
        title: { en: "Isolate a circuit from the mains", ro: "" },
        text: {
          en: "A safety isolating transformer separates the user side from the mains with reinforced insulation tested at 4 kV or more. This is what makes the low-voltage side of every charger safe to touch.",
          ro: "",
        },
      },
      {
        title: { en: "Isolated switching supply", ro: "" },
        text: {
          en: "A flyback or forward converter switches the rectified mains at tens or hundreds of kHz through a small ferrite transformer. This is how a phone charger gives 5 V from 230 V in a few tens of grams.",
          ro: "",
        },
        example: { en: "A 10 W flyback at 65 kHz uses a transformer on a core about 16 mm wide.", ro: "" },
      },
      {
        title: { en: "Match an impedance", ro: "" },
        text: {
          en: "Because impedance scales with the turns ratio squared, a transformer lets a source see the load it works best with. A tube amplifier needs a few kΩ, a speaker has 8 Ω.",
          ro: "",
        },
        example: { en: "5 kΩ to 8 Ω: ratio √(5000 / 8) = 25, so 25 primary turns per secondary turn.", ro: "" },
      },
      {
        title: { en: "Measure a large AC current", ro: "" },
        text: {
          en: "A current transformer around a conductor gives a small, isolated copy of the current. Energy meters, clamp meters and motor drives use it because a shunt would dissipate too much and sit at mains potential.",
          ro: "",
        },
        example: { en: "100 A through a 1:2000 transformer gives 50 mA, which makes 1 V on a 20 Ω burden resistor.", ro: "" },
      },
      {
        title: { en: "Carry data across a barrier", ro: "" },
        text: {
          en: "Every Ethernet port has small transformers that isolate the cable from the board up to 1500 V and reject common-mode noise. Gate drive transformers do the same for switching signals.",
          ro: "",
        },
      },
    ],
    properties: [
      {
        title: { en: "No-load voltage is higher than the label", ro: "" },
        text: {
          en: "The label gives the voltage at full load. A small transformer of a few VA can give 20 % to 40 % more with no load, because its winding resistance no longer drops any voltage.",
          ro: "",
        },
      },
      {
        title: { en: "Toroids draw a huge inrush", ro: "" },
        text: {
          en: "Switched on at the zero crossing of the mains, the core is driven to twice its normal flux and saturates. For one half-cycle the current can reach 20 to 50 times the rated value, limited mostly by the winding resistance.",
          ro: "",
        },
      },
      {
        title: { en: "Size falls with frequency", ro: "" },
        text: {
          en: "The power a core can pass is roughly proportional to frequency for the same flux density. This is the whole reason switching supplies replaced 50 Hz transformers in chargers and computers.",
          ro: "",
        },
      },
      {
        title: { en: "An open current transformer is dangerous", ro: "" },
        text: {
          en: "The primary current is forced by the line. With the burden removed, all of it magnetises the core, which saturates and gives voltage spikes of hundreds of volts or more on the secondary.",
          ro: "",
        },
      },
      {
        title: { en: "Isolation also passes capacitance", ro: "" },
        text: {
          en: "There is no wire between the windings, but there are tens to hundreds of pF of capacitance between them. Fast noise from the switch node crosses it, which is why switching supplies add a Y capacitor and sometimes a shield winding.",
          ro: "",
        },
      },
    ],
    watch: [
      { en: "Primary voltage and frequency: 230 V or 115 V, 50 Hz or 60 Hz, or the switching frequency", ro: "" },
      { en: "Secondary voltage at load and at no load, with ±10 % mains", ro: "" },
      { en: "VA rating with the rectifier factor of about 1.8 for a capacitor-input supply", ro: "" },
      { en: "Isolation class and certification when a user can touch the secondary", ro: "" },
      { en: "Inrush current and the fuse type on the primary", ro: "" },
      { en: "Stray field, mounting and weight near audio or measurement circuits", ro: "" },
    ],
  },
  fuse: {
    definition: {
      en: "A fuse is a deliberately weak link in a circuit: a metal element that melts and opens the circuit when the current stays too high for too long. It protects the wiring and the source from overheating and fire after a fault, not the electronics behind it. Once blown, it must be replaced, which forces someone to look for the cause.",
      ro: "",
    },
    how: [
      {
        en: "The element is a wire or a strip of copper, silver, zinc or an alloy, often with a narrowed section where it will melt. The current heats it by I²R. At the rated current the heat flows away to the end caps and the element stays below its melting point. Above it, the temperature rises; if the overload lasts, the element melts, an arc forms across the gap and the fuse must put out the arc. The time to melt falls steeply with current: an IEC 5 × 20 mm fuse holds 1.5 × I_N for an hour but opens at 10 × I_N in a few milliseconds if it is fast (F), or in tens of milliseconds if it is time-lag (T).",
        ro: "",
      },
      {
        en: "For short pulses there is no time for heat to escape, so melting depends on energy: the melting integral I²t, in A²s. A fast (F) fuse has a thin element with a small I²t and opens quickly on any surge. A time-lag (T) fuse has a heavier element, a coiled wire or a solder blob with a lower melting point, so it rides through the inrush of a motor or transformer but still opens on a sustained overload.",
        ro: "",
      },
      {
        en: "Opening is the hard part. The arc must be stopped before the fuse body fails. AC arcs go out by themselves at the next zero crossing, 10 ms later at 50 Hz, but DC arcs do not, so DC ratings are lower. The breaking capacity is the largest current the fuse can interrupt safely: a glass tube handles 35 A, a ceramic tube filled with quartz sand 1500 A, because the sand melts into glass, absorbs the arc energy and cools it.",
        ro: "",
      },
    ],
    types: [
      {
        name: { en: "Glass cartridge 5 × 20 mm", ro: "" },
        text: {
          en: "The common fuse in a holder in mains equipment, F or T, from 32 mA to about 16 A, 250 V AC. The element is visible, so a blown fuse is easy to see. Low breaking capacity, 35 A or 10 × I_N.",
          ro: "",
        },
      },
      {
        name: { en: "Ceramic sand-filled (HRC)", ro: "" },
        text: {
          en: "Same size, but a ceramic body filled with quartz sand breaks 1500 A at 250 V AC. Used right at the mains inlet, where a short behind it can draw hundreds or thousands of amperes from the grid.",
          ro: "",
        },
      },
      {
        name: { en: "Automotive blade fuse", ro: "" },
        text: {
          en: "A zinc element in a coloured plastic body, 32 V DC, in micro, mini, regular and maxi sizes. The colour gives the current: 5 A tan, 7.5 A brown, 10 A red, 15 A blue, 20 A yellow, 25 A clear, 30 A green.",
          ro: "",
        },
      },
      {
        name: { en: "SMD and board fuses", ro: "" },
        text: {
          en: "Chip fuses from 0402 to 2410 and small radial fuses soldered on the board. Not meant to be replaced by the user; they stop a failed board from burning.",
          ro: "",
        },
      },
      {
        name: { en: "Resettable PTC (polyfuse)", ro: "" },
        text: {
          en: "A polymer filled with carbon. On overload it heats, expands, the carbon chains break and its resistance jumps by thousands of times. It stays hot and high-resistance until the fault is removed, then cools and conducts again. Used on USB ports and outputs a user can short.",
          ro: "",
        },
      },
      {
        name: { en: "Thermal fuse and eFuse", ro: "" },
        text: {
          en: "A thermal fuse opens at a set temperature, for example 130 °C, not at a current; it sits inside transformers, motors and hair dryers. An eFuse is an IC with a MOSFET that limits current in microseconds, reports the fault and can restart.",
          ro: "",
        },
      },
    ],
    uses: [
      {
        title: { en: "Protect the mains input of a device", ro: "" },
        text: {
          en: "A fuse in the live wire behind the inlet opens if a part inside shorts, for example a failed bridge rectifier or a punctured capacitor, before the cord or the board catches fire.",
          ro: "",
        },
        example: { en: "A 60 W supply draws about 0.5 A at 230 V: a T2A ceramic fuse at the inlet.", ro: "" },
      },
      {
        title: { en: "Protect the wiring of a car", ro: "" },
        text: {
          en: "Each circuit in a car has a blade fuse sized for its thinnest wire. A car battery can deliver hundreds of amperes into a short, enough to melt insulation in seconds.",
          ro: "",
        },
        example: { en: "Wire of 1 mm² in a harness: about 10 A to 15 A fuse, depending on the bundle and temperature.", ro: "" },
      },
      {
        title: { en: "Protect a transformer primary", ro: "" },
        text: {
          en: "A T fuse on the primary opens if the secondary is shorted or the transformer overheats. It must pass the inrush of the first half-cycle without blowing.",
          ro: "",
        },
      },
      {
        title: { en: "Protect a battery pack", ro: "" },
        text: {
          en: "A lithium battery can deliver tens to hundreds of amperes into a short. A fuse right at the cell, with a DC rating above the pack voltage, is the last barrier when the protection IC or the MOSFETs fail.",
          ro: "",
        },
      },
      {
        title: { en: "Protect a port the user can short", ro: "" },
        text: {
          en: "A USB port or a sensor supply output is shorted by bad cables now and then. A PTC trips and recovers by itself, so nobody needs to open the device.",
          ro: "",
        },
        example: { en: "USB 2.0 port, 500 mA: PTC with I_hold about 0.75 A, I_trip about 1.5 A.", ro: "" },
      },
      {
        title: { en: "Stop a thermal runaway", ro: "" },
        text: {
          en: "A thermal fuse in a heater, kettle or transformer winding opens when the thermostat sticks or the fan stops, even if the current is normal.",
          ro: "",
        },
      },
    ],
    properties: [
      {
        title: { en: "Rated current is not the blowing current", ro: "" },
        text: {
          en: "Standards define long holding times above I_N. A 1 A IEC fuse may carry 1.5 A for an hour. A UL miniature fuse must carry 110 % of its rating for at least 4 hours and must open at 135 % within an hour. A fuse is a fire protection, not a current limiter.",
          ro: "",
        },
      },
      {
        title: { en: "Fuses age", ro: "" },
        text: {
          en: "Each inrush pulse heats and cools the element. Thousands of pulses near its I²t limit fatigue it until it opens at a normal start, months or years later, with no fault present.",
          ro: "",
        },
      },
      {
        title: { en: "Heat makes it blow earlier", ro: "" },
        text: {
          en: "The element melts from its own temperature, so a hot box, a hot holder or a bad contact in the holder all lower the current at which it opens. A loose holder can heat up to the point that it melts the plastic around it.",
          ro: "",
        },
      },
      {
        title: { en: "A PTC never fully opens", ro: "" },
        text: {
          en: "In the tripped state a PTC passes a small current to stay hot, often tens of milliamperes, and dissipates about 1 W. After a few trips its resistance stays somewhat higher than new.",
          ro: "",
        },
      },
      {
        title: { en: "It must match the wire", ro: "" },
        text: {
          en: "The fuse is sized for the thinnest wire after it, not for the load. A 30 A fuse on a 0.5 mm² wire lets the wire glow before the fuse opens. This is why replacing a blown fuse with a larger one is dangerous.",
          ro: "",
        },
      },
    ],
    watch: [
      { en: "Rated current from the load, derated for temperature, and at or below the wire rating", ro: "" },
      { en: "Speed, F or T, and the I²t against the inrush pulse", ro: "" },
      { en: "Voltage rating for the kind of current: AC or DC", ro: "" },
      { en: "Breaking capacity above the largest possible short-circuit current", ro: "" },
      { en: "One-time fuse, PTC or eFuse, from who resets it and how fast it must act", ro: "" },
      { en: "Place it in the live or positive wire, close to the source", ro: "" },
    ],
  },
  crystal: {
    definition: {
      en: "A quartz crystal is a thin, precisely cut piece of quartz with metal electrodes that vibrates mechanically at one frequency set by its size and cut. Because quartz is piezoelectric, the vibration couples to the electrical circuit, and the crystal behaves as an extremely sharp resonant circuit. In an oscillator it sets a clock frequency to within 10 to 50 ppm, about 1000 times better than an RC or LC oscillator.",
      ro: "",
    },
    how: [
      {
        en: "A voltage across quartz deforms it, and a deformation makes a voltage: the piezoelectric effect. A plate cut at the right angle has one mechanical mode, shear or bending, at a frequency set by its thickness or length. An AT-cut plate for 10 MHz is about 0.17 mm thick; higher frequencies need thinner plates, so above about 50 MHz crystals run on an odd overtone, 3rd or 5th. A 32.768 kHz watch crystal is a tiny tuning fork whose prongs bend.",
        ro: "",
      },
      {
        en: "Electrically, the crystal is a series circuit of a large inductance L1, a tiny capacitance C1 of a few fF and a resistance R1, all in parallel with the electrode capacitance C0 of a few pF. This gives two frequencies close together: series resonance, where it is a low resistance, and parallel resonance, higher by about C1 / (2 × C0), of the order of 0.1 %, where it is a high impedance. The quality factor Q = 2π × f × L1 / R1 is 10⁴ to 10⁶, against about 100 for a good LC circuit, so the phase changes very fast with frequency and the oscillator cannot run anywhere else.",
        ro: "",
      },
      {
        en: "Most microcontrollers use a Pierce oscillator: an inverter as amplifier, the crystal in its feedback path and two capacitors to ground. The crystal runs between its two resonances, where it looks inductive, and the exact point depends on the total load capacitance C_L. The maker cuts the crystal to its nominal frequency at a stated C_L, so the load capacitors must match it. A crystal oscillator also needs time to start, because the vibration must build up through the high Q: about 1 ms at MHz and 0.5 s to 2 s at 32.768 kHz.",
        ro: "",
      },
    ],
    types: [
      {
        name: { en: "AT-cut MHz crystal", ro: "" },
        text: {
          en: "Thickness-shear plate for about 1 MHz to 50 MHz fundamental. The temperature curve is a flat S-shape, ±10 ppm to ±50 ppm from −40 °C to 85 °C. The usual clock for microcontrollers, USB, Ethernet and radio chips.",
          ro: "",
        },
      },
      {
        name: { en: "32.768 kHz tuning fork", ro: "" },
        text: {
          en: "A bending-mode fork with a parabolic temperature curve, peaking near 25 °C and falling 0.034 ppm/°C² on either side. 2¹⁵ Hz divides by a 15-stage counter to 1 Hz. Draws well under 1 µA, so it runs real-time clocks on a coin cell for years.",
          ro: "",
        },
      },
      {
        name: { en: "Ceramic resonator", ro: "" },
        text: {
          en: "Piezoelectric ceramic instead of quartz, often with the load capacitors built in. Q of only a few thousand and a tolerance of about ±0.5 %, but cheap and fast to start. Fine for UART, not for USB or a clock.",
          ro: "",
        },
      },
      {
        name: { en: "Crystal oscillator (XO) and MEMS oscillator", ro: "" },
        text: {
          en: "A complete oscillator in one package with a supply pin and a clock output, so there is nothing to tune. MEMS oscillators use a silicon resonator, are hard to break by shock and can be made to any frequency, but have more jitter than good quartz.",
          ro: "",
        },
      },
      {
        name: { en: "TCXO and OCXO", ro: "" },
        text: {
          en: "A TCXO measures its temperature and corrects the frequency, reaching about ±0.5 ppm to ±2 ppm. An OCXO keeps the crystal in a heated oven at a constant temperature, about ±0.01 ppm, but draws watts while warming up. Used in GPS receivers, telecom and measuring instruments.",
          ro: "",
        },
      },
    ],
    uses: [
      {
        title: { en: "Clock a microcontroller", ro: "" },
        text: {
          en: "The internal RC oscillator of an MCU is accurate to about ±1 % to ±3 %. An external crystal gives ±50 ppm or better, which USB, CAN and exact timing need. The PLL multiplies it up to the core clock.",
          ro: "",
        },
        example: { en: "8 MHz crystal × 9 in the PLL gives a 72 MHz core clock.", ro: "" },
      },
      {
        title: { en: "Keep the time of day", ro: "" },
        text: {
          en: "A 32.768 kHz crystal on an RTC counts seconds while the rest of the system sleeps. The total accuracy depends on its tolerance and on how far the temperature is from 25 °C.",
          ro: "",
        },
        example: { en: "±20 ppm is 1.7 s per day, about 52 s per month.", ro: "" },
      },
      {
        title: { en: "Set a radio channel", ro: "" },
        text: {
          en: "A radio chip derives its carrier from a crystal through a PLL. Every ppm of crystal error is a ppm of carrier error, so the receiver and transmitter must stay within each other's bandwidth.",
          ro: "",
        },
        example: { en: "At 868 MHz, 20 ppm is 17 kHz of offset.", ro: "" },
      },
      {
        title: { en: "Clock a communication interface", ro: "" },
        text: {
          en: "USB, Ethernet and CAN need both ends to agree on the bit rate. Ethernet asks for ±100 ppm, so its PHY chips run from a 25 MHz crystal.",
          ro: "",
        },
      },
      {
        title: { en: "Filter a narrow band", ro: "" },
        text: {
          en: "Because of the high Q, a few crystals can form a band-pass filter only a few kHz wide at MHz. Shortwave receivers use them to select one voice channel at the intermediate frequency.",
          ro: "",
        },
        example: { en: "A 9 MHz filter with 2.4 kHz bandwidth for SSB.", ro: "" },
      },
      {
        title: { en: "Measure time and frequency", ro: "" },
        text: {
          en: "Frequency counters, oscilloscopes and GPS receivers use a TCXO or an OCXO as their time base, because their whole accuracy depends on it.",
          ro: "",
        },
      },
    ],
    properties: [
      {
        title: { en: "The load capacitance moves the frequency", ro: "" },
        text: {
          en: "A crystal is pulled by the capacitance around it, typically 10 ppm to 20 ppm per pF near its rated C_L. The old habit of 22 pF on every crystal can put a modern 8 pF crystal tens of ppm off.",
          ro: "",
        },
      },
      {
        title: { en: "1 ppm is 86 ms a day", ro: "" },
        text: {
          en: "A day has 86 400 s, so each ppm of error is 86.4 ms per day, about 31.5 s per year. A clock that must stay within one minute per year needs about ±2 ppm, which only a TCXO or a calibrated RTC reaches.",
          ro: "",
        },
      },
      {
        title: { en: "Watch crystals run slow in the cold and the heat", ro: "" },
        text: {
          en: "The tuning-fork curve is a downward parabola around 25 °C. At 0 °C and at 50 °C it is about 21 ppm slow, close to 2 s per day, so a clock in a car or outdoors drifts more than on a desk.",
          ro: "",
        },
      },
      {
        title: { en: "It can break", ro: "" },
        text: {
          en: "The quartz plate is thin and brittle. A drop on a hard floor, or ultrasonic cleaning, can crack it or shift its frequency. Too much drive power does the same over time.",
          ro: "",
        },
      },
      {
        title: { en: "The oscillator may not start", ro: "" },
        text: {
          en: "Low-power oscillators have little gain. A crystal with high ESR, a long track or flux residue on the board can stop it from starting, often only in the cold or on a few boards out of hundreds.",
          ro: "",
        },
      },
    ],
    watch: [
      { en: "Frequency the chip needs, and whether it wants a crystal or a ready oscillator", ro: "" },
      { en: "Total ppm budget: tolerance, temperature, ageing and pulling", ro: "" },
      { en: "Load capacitance and matching C0G capacitors", ro: "" },
      { en: "ESR and drive level against the oscillator of the chip", ro: "" },
      { en: "Startup time, especially for 32.768 kHz", ro: "" },
      { en: "Short tracks, ground under the crystal and no signals nearby", ro: "" },
    ],
  },
};
