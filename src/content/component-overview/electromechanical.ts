import type { ComponentOverview } from "./types";

export const electromechanicalOverview: Record<string, ComponentOverview> = {
  switch: {
    definition: {
      en: "A switch is a mechanical part that joins or separates metal contacts when a person or a machine moves it, and then stays in that position. Closed, it has a few tens of milliohms. Open, it has gigaohms and a visible air gap. It is the simplest way to turn a circuit on or off, choose between circuits or set a configuration that the electronics reads.",
      ro: "",
    },
    how: [
      {
        en: "Each pole is one separate circuit with a common contact, and each throw is a position that the common can connect to. SPST has one pole and one throw (on and off), SPDT has one pole that changes over between two contacts, and DPDT has two poles moved together. A maintained switch stays where you leave it. Most changeover switches are break-before-make: the common leaves one contact before it reaches the other, so the two circuits are never joined. Make-before-break types touch both contacts for a moment, which avoids a gap in a signal but shorts two sources together.",
        ro: "",
      },
      {
        en: "When contacts carrying a current open, the current does not stop at once. The metal at the last point of contact melts and vaporises and an arc forms, at several thousand °C. On 50 Hz AC the current passes through zero 100 times a second, so the arc dies within 10 ms. On DC there is no zero, and above about 12 V and a few hundred mA the arc can keep burning while the gap grows. That is why the same switch is rated 10 A at 250 V AC and often only 2 A to 3 A at 30 V DC.",
        ro: "",
      },
      {
        en: "The contact material decides what the switch can carry. Silver alloys such as AgNi and AgSnO2 handle amperes and arcs, but grow a thin tarnish film of silver sulfide. A current of about 10 mA, the wetting current, is needed to break through it at each closing. Gold does not tarnish and works down to microamperes, but an arc wears it away. A good contact has 10 mΩ to 50 mΩ, so at 10 A it already heats by 1 W to 5 W.",
        ro: "",
      },
    ],
    types: [
      {
        name: { en: "Toggle and rocker", ro: "" },
        text: {
          en: "A lever or a see-saw that snaps between positions. Panel mounted, 2 A to 20 A, often with two poles for mains. The usual power switch of instruments and appliances.",
          ro: "",
        },
      },
      {
        name: { en: "Slide and DIP", ro: "" },
        text: {
          en: "A small slider on the PCB, rated tens to a few hundred mA. A DIP switch packs 1 to 12 of them in a chip-sized body for addresses and options set once. Built for a few thousand operations, not for daily use.",
          ro: "",
        },
      },
      {
        name: { en: "Rotary", ro: "" },
        text: {
          en: "A shaft that steps a wiper over 2 to 12 positions, on one or more decks. Used for range and mode selection on meters and amplifiers. Shorting and non-shorting versions are the make-before-break and break-before-make kinds.",
          ro: "",
        },
      },
      {
        name: { en: "Microswitch and limit switch", ro: "" },
        text: {
          en: "A spring inside flips the contacts in a few milliseconds once the actuator passes a point, whatever its speed. This snap action gives a sharp, repeatable switching point and a clean break. A 28 mm body can switch 10 A to 16 A at 250 V AC.",
          ro: "",
        },
      },
      {
        name: { en: "Reed switch", ro: "" },
        text: {
          en: "Two thin nickel-iron blades sealed in a glass tube with an inert gas. A magnet brought within about 10 mm to 20 mm pulls them together. No wear from outside dirt, up to 10⁸ operations at low load, but usually only 0.5 A and 10 W.",
          ro: "",
        },
      },
      {
        name: { en: "Tilt switch", ro: "" },
        text: {
          en: "A metal ball rolls onto two contacts when the body tilts past an angle. Mercury versions are banned under RoHS. Used to detect a fallen heater or a moved object, not for power.",
          ro: "",
        },
      },
    ],
    uses: [
      {
        title: { en: "Power on and off", ro: "" },
        text: {
          en: "The switch carries the whole supply current. On mains it should cut both wires or at least the live one, so nothing inside stays at 230 V.",
          ro: "",
        },
        example: { en: "A 2 kW heater on 230 V draws 8.7 A, so it needs a double-pole rocker rated 10 A or 16 A.", ro: "" },
      },
      {
        title: { en: "Select a mode or a range", ro: "" },
        text: {
          en: "A changeover or rotary switch routes one signal to one of several paths, or tells a microcontroller which mode to run. Here the switch carries only microamperes, so gold contacts matter.",
          ro: "",
        },
        example: { en: "A 4-position rotary switch with a 10 kΩ pull-up on each line gives the MCU 4 modes on 4 pins, 0.33 mA per closed line at 3.3 V.", ro: "" },
      },
      {
        title: { en: "Set a configuration", ro: "" },
        text: {
          en: "DIP switches set a bus address, a baud rate or a terminating resistor without reprogramming. The firmware reads them once at start-up.",
          ro: "",
        },
        example: { en: "8 DIP positions give 2⁸ = 256 Modbus addresses.", ro: "" },
      },
      {
        title: { en: "Limit and end-stop detection", ro: "" },
        text: {
          en: "A microswitch at the end of an axis tells the controller that a carriage, a door or a valve has reached its stop. Snap action makes the switching point repeat to a fraction of a millimetre.",
          ro: "",
        },
        example: { en: "A 3D printer homes each axis by moving slowly onto a microswitch at 5 mm/s.", ro: "" },
      },
      {
        title: { en: "Safety interlock", ro: "" },
        text: {
          en: "A switch on a door or cover cuts the dangerous energy when it opens. It is wired so that a broken wire or an open contact means stop.",
          ro: "",
        },
        example: { en: "A microwave oven has two or three door microswitches, one of which shorts the supply and blows the fuse if the others weld shut.", ro: "" },
      },
      {
        title: { en: "Door, window and position sensors", ro: "" },
        text: {
          en: "A reed switch in the frame and a magnet in the door make a sealed sensor with no moving parts outside. Alarm systems and bicycle computers use the same idea.",
          ro: "",
        },
        example: { en: "A bicycle computer counts one reed closure per turn: a 2.1 m wheel at 4 turns per second is 30 km/h.", ro: "" },
      },
    ],
    properties: [
      {
        title: { en: "The DC rating is much lower", ro: "" },
        text: {
          en: "Without zero crossings the DC arc lasts longer and burns the contacts. A switch printed 16 A 250 V AC may be good for only 2 A to 5 A at 24 V DC, or have no DC rating at all.",
          ro: "",
        },
      },
      {
        title: { en: "Too little current is also a problem", ro: "" },
        text: {
          en: "A silver power switch on a 0.1 mA logic input can read open after months, because the current cannot break the tarnish film. A gold switch at 5 A loses its gold in the first arcs.",
          ro: "",
        },
      },
      {
        title: { en: "Opening an inductive load makes high voltage", ro: "" },
        text: {
          en: "A coil keeps its current flowing when the contact opens, so the voltage across the gap jumps to hundreds or thousands of volts. This feeds the arc and wears the contacts many times faster than a resistive load.",
          ro: "",
        },
      },
      {
        title: { en: "A lamp or a motor starts with a surge", ro: "" },
        text: {
          en: "A cold tungsten filament has about a tenth of its hot resistance, so a 100 W lamp draws about 4 A for the first few milliseconds instead of 0.43 A. The contacts can weld on this surge.",
          ro: "",
        },
      },
      {
        title: { en: "Switches bounce too", ro: "" },
        text: {
          en: "Any metal contact bounces for 1 ms to 10 ms when it closes. A lamp does not notice, but a microcontroller counting edges sees several changes.",
          ro: "",
        },
      },
    ],
    watch: [
      { en: "Poles, throws and positions, and whether the changeover must be break-before-make", ro: "" },
      { en: "Current and voltage rating for your kind of current, AC or DC, with margin for inrush", ro: "" },
      { en: "Contact material: gold-plated for signals under about 10 mA, silver alloy for larger currents, from tens of milliamperes up", ro: "" },
      { en: "Electrical life at your load, compared with the cycles per day times the years of use", ro: "" },
      { en: "Insulation, approvals and sealing for mains, cars or outdoor use", ro: "" },
    ],
  },
  button: {
    definition: {
      en: "A push button is a momentary switch: a spring holds its contacts in the rest state, pressing changes them and releasing puts them back. It turns a short human action into an electrical event that the circuit must catch and interpret. Most buttons today carry a few hundred microamperes into a logic input, not power.",
      ro: "",
    },
    how: [
      {
        en: "A normally open (NO) button closes while pressed, a normally closed (NC) one opens while pressed. In the common 6 × 6 mm tactile switch a domed steel disc sits over a centre contact. Pushed with about 1 N to 2.5 N, the dome buckles suddenly, which gives the click you feel, and its centre touches the contact after about 0.25 mm of travel. Released, the dome springs back and opens the circuit.",
        ro: "",
      },
      {
        en: "Metal contacts that hit each other rebound several times before they rest. For 1 ms to 10 ms the signal jumps between 0 and 1, and a microcontroller that reads the pin every microsecond sees 5 to 20 presses instead of one. The circuit or the firmware must filter this bounce. In hardware, an RC filter slows the edge and a Schmitt trigger input, with two thresholds, turns it back into one clean edge. In software, the program accepts a new state only after it has stayed the same for 10 ms to 20 ms.",
        ro: "",
      },
      {
        en: "A button alone gives no level when it is open, so it always works with a pull-up or pull-down resistor. The usual circuit is a 10 kΩ pull-up to the supply and the button to ground: released reads 1, pressed reads 0 and draws 0.33 mA at 3.3 V. Many buttons are read as a matrix: 16 keys in 4 rows and 4 columns need 8 pins instead of 16. The firmware drives one row low at a time and reads the columns.",
        ro: "",
      },
    ],
    types: [
      {
        name: { en: "Tactile switch", ro: "" },
        text: {
          en: "A metal dome in a 6 × 6 mm or 12 × 12 mm body, NO, rated about 50 mA at 12 V DC. Clear click, 100 000 to 1 000 000 presses, a few cents each. The default for buttons on a PCB.",
          ro: "",
        },
      },
      {
        name: { en: "Panel push button", ro: "" },
        text: {
          en: "Mounted through a 12 mm to 22 mm hole in the front panel, with NO, NC or both contacts, often with an LED ring. Momentary or latching (push on, push off). Rated 1 A to 10 A, IP65 or better when sealed.",
          ro: "",
        },
      },
      {
        name: { en: "Membrane and rubber-dome keypad", ro: "" },
        text: {
          en: "Printed silver tracks on plastic film, or carbon pills under silicone domes, make contact when pressed. Flat, sealed and cheap for many keys. The contact resistance is tens to a few hundred ohms, fine for a logic input but not for a load.",
          ro: "",
        },
      },
      {
        name: { en: "Capacitive touch", ro: "" },
        text: {
          en: "No moving part: a copper pad under 1 mm to 3 mm of glass or plastic, and a finger that adds a few pF. A controller measures the change. Never wears out, but water drops and gloves cause errors, and there is no click.",
          ro: "",
        },
      },
      {
        name: { en: "Emergency stop", ro: "" },
        text: {
          en: "A red mushroom head on a yellow background, with NC contacts that the button forces open mechanically. It latches when pressed and is released only by turning or pulling it. A cut wire or a fallen contact block also stops the machine.",
          ro: "",
        },
      },
      {
        name: { en: "Keyboard switch", ro: "" },
        text: {
          en: "A stem with a spring and a separate contact leaf, 2 mm to 4 mm of travel, rated tens of millions of presses. Used in computer keyboards and in test equipment that is used all day.",
          ro: "",
        },
      },
    ],
    uses: [
      {
        title: { en: "User input on a device", ro: "" },
        text: {
          en: "Buttons start, stop and set things. The firmware turns presses into short press, long press or double click, so 2 or 3 buttons can drive a whole menu.",
          ro: "",
        },
        example: { en: "Long press: held for more than 1 s. With a 10 ms timer tick, that is 100 stable readings.", ro: "" },
      },
      {
        title: { en: "Reset a microcontroller", ro: "" },
        text: {
          en: "A button from the reset pin to ground, with a pull-up and a capacitor, restarts the program. The capacitor also holds reset low for a while at power-up.",
          ro: "",
        },
        example: { en: "10 kΩ and 100 nF: τ = 1 ms, enough for most MCUs to see a valid reset.", ro: "" },
      },
      {
        title: { en: "Keypads", ro: "" },
        text: {
          en: "A matrix reads many keys with few pins. With 3 keys pressed at the corners of a rectangle, current flows backwards through one of them and a fourth key seems pressed: this is ghosting. A diode in series with each key blocks the reverse path.",
          ro: "",
        },
        example: { en: "A 4 × 4 keypad: 16 keys on 8 pins, scanned every 10 ms, with 16 × 1N4148 for any key combination.", ro: "" },
      },
      {
        title: { en: "Several buttons on one wire", ro: "" },
        text: {
          en: "Each button connects a different resistor into a divider, and one ADC pin reads which one is pressed. Car steering wheel controls often use this to save wires through the clock spring.",
          ro: "",
        },
        example: { en: "5 buttons on a 10-bit ADC give 5 voltage windows about 200 counts apart.", ro: "" },
      },
      {
        title: { en: "Wake from sleep", ro: "" },
        text: {
          en: "A button on an interrupt pin wakes a battery device. With a pull-up, current flows only while the button is held, so standby stays in the microampere range.",
          ro: "",
        },
        example: { en: "A remote control on two AAA cells sleeps at about 1 µA and lasts years.", ro: "" },
      },
      {
        title: { en: "Emergency stop", ro: "" },
        text: {
          en: "An NC latching button in series with the safety circuit removes power from the machine. NC is chosen because any fault, a broken wire or a loose terminal, also opens the circuit.",
          ro: "",
        },
        example: { en: "A 22 mm E-stop with two NC contacts feeds a two-channel safety relay.", ro: "" },
      },
    ],
    properties: [
      {
        title: { en: "One press, many edges", ro: "" },
        text: {
          en: "Bounce lasts 1 ms to 10 ms and grows as the contact wears. Without debouncing, a counter can jump by 3 to 10 at one press.",
          ro: "",
        },
      },
      {
        title: { en: "An RC filter needs a Schmitt input", ro: "" },
        text: {
          en: "The RC makes a slow ramp. A plain input near its threshold can toggle several times on that ramp and draw extra supply current. A 74HC14 or an input with hysteresis fixes both.",
          ro: "",
        },
      },
      {
        title: { en: "Buttons are an ESD entry point", ro: "" },
        text: {
          en: "A finger can carry 8 kV to 15 kV. Through a metal cap or a gap in the case, it reaches the input pin. A 100 Ω to 1 kΩ series resistor and a TVS diode keep the pin alive.",
          ro: "",
        },
      },
      {
        title: { en: "The four pins are two pairs", ro: "" },
        text: {
          en: "A 6 × 6 mm tactile switch has 4 legs but only 2 electrical nodes. Rotated by 90°, it is permanently closed in the circuit.",
          ro: "",
        },
      },
      {
        title: { en: "Life is counted in presses", ro: "" },
        text: {
          en: "The dome tires and the click fades. A button rated 100 000 presses used 100 times a day lasts about 3 years.",
          ro: "",
        },
      },
    ],
    watch: [
      { en: "NO or NC, momentary or latching, and the contact rating: 50 mA tactile parts are for signals only", ro: "" },
      { en: "Operating force and travel: about 1 N to 1.6 N for keypads, 2.5 N or more against accidental presses", ro: "" },
      { en: "Debouncing planned from the start, in hardware or software", ro: "" },
      { en: "Rated presses against the expected use over the product life", ro: "" },
      { en: "Sealing and ESD protection for panels, outdoor and automotive use", ro: "" },
    ],
  },
  relay: {
    definition: {
      en: "A relay is a switch moved by an electromagnet instead of a hand. A coil that takes 0.2 W to 0.5 W moves contacts that can carry 10 A at 230 V, and there is no electrical connection between the two sides. It lets a small logic signal switch a large load and keeps the two circuits isolated by several kilovolts.",
      ro: "",
    },
    how: [
      {
        en: "Current in the coil magnetises an iron core, which pulls a hinged iron plate, the armature. The armature pushes a contact spring from one fixed contact to the other. When the current stops, a return spring pulls the armature back. Form A is a normally open contact, form B a normally closed one, and form C a changeover with a common, NO and NC. Pulling in takes 5 ms to 15 ms, releasing 2 ms to 10 ms, and the contacts bounce for about 1 ms to 5 ms.",
        ro: "",
      },
      {
        en: "The coil is an inductor of tens to hundreds of millihenries. When the driving transistor turns off, the coil keeps its current flowing and its voltage jumps to hundreds of volts, enough to break the transistor. A diode across the coil gives the current a path and clamps the spike to about 0.7 V above the supply. The current then decays slowly, so the armature releases later, often twice as late. A Zener in series with the diode lets the voltage rise to a known value, for example 24 V, and the relay opens almost as fast as with no diode.",
        ro: "",
      },
      {
        en: "Pulling the armature across the air gap takes much more magnetic force than holding it once closed. A relay must operate at 70 % to 80 % of its nominal voltage, but holds down to about 30 % to 40 %. Some drivers apply the full voltage for 50 ms to 100 ms, then switch to PWM or a series resistor at about half the voltage. Coil power falls with V², so half the voltage saves about 75 % of the coil power and heat.",
        ro: "",
      },
    ],
    types: [
      {
        name: { en: "General purpose PCB relay", ro: "" },
        text: {
          en: "The common sugar-cube relay, about 19 × 15 × 15 mm, coils of 5 V to 24 V, contacts 5 A to 16 A at 250 V AC. Used for appliances, thermostats and hobby modules.",
          ro: "",
        },
      },
      {
        name: { en: "Automotive relay", ro: "" },
        text: {
          en: "A 12 V or 24 V coil and contacts of 20 A to 70 A at 14 V DC, in a plug-in or PCB body. ISO mini relays number their pins 85 and 86 for the coil, 30 for the common, 87 for NO and 87a for NC. Built for −40 °C to 125 °C and vibration.",
          ro: "",
        },
      },
      {
        name: { en: "Signal and reed relay", ro: "" },
        text: {
          en: "Small relays with gold contacts for 10 µA to 1 A, coils of 50 mW to 150 mW. A reed relay puts a reed switch inside a coil: operates in about 0.5 ms and lasts 10⁸ to 10⁹ operations at low load.",
          ro: "",
        },
      },
      {
        name: { en: "Latching (bistable) relay", ro: "" },
        text: {
          en: "A permanent magnet holds the armature in either position, so a pulse of 10 ms to 50 ms changes the state and the coil then takes no power. Used in battery devices and electricity meters. After a power loss it stays where it was.",
          ro: "",
        },
      },
      {
        name: { en: "Solid-state relay (SSR)", ro: "" },
        text: {
          en: "An LED inside drives a light-sensitive triac, thyristor pair or MOSFET pair: no moving parts, silent, no bounce and no wear. AC types with zero-cross switching turn on only near 0 V, which cuts inrush and interference. They drop 1 V to 1.6 V and leak a few mA when off.",
          ro: "",
        },
      },
      {
        name: { en: "Contactor", ro: "" },
        text: {
          en: "A large relay for motors and heaters from 10 A to hundreds of amperes, usually three-phase, with arc chutes that stretch and cool the arc. Mounted on a DIN rail in a cabinet.",
          ro: "",
        },
      },
    ],
    uses: [
      {
        title: { en: "Mains loads from a microcontroller", ro: "" },
        text: {
          en: "A transistor drives the coil and the contacts switch the 230 V load. The relay gives the isolation, so the low-voltage side can be touched.",
          ro: "",
        },
        example: { en: "A 5 V coil of 70 Ω takes 71 mA through a small NPN, and switches a 2 kW water heater at 8.7 A.", ro: "" },
      },
      {
        title: { en: "Car horn, lights and fans", ro: "" },
        text: {
          en: "The dashboard switch or the control unit carries only the coil current. Thick wires go the short way from the battery through the relay to the load.",
          ro: "",
        },
        example: { en: "A radiator fan of 20 A switched by a 30 A relay whose coil takes 150 mA at 12 V.", ro: "" },
      },
      {
        title: { en: "Galvanic isolation", ro: "" },
        text: {
          en: "Contacts and coil share no conductor, so ground loops and dangerous voltages stay on their side. A good PCB relay withstands 4 kV to 5 kV between coil and contacts.",
          ro: "",
        },
      },
      {
        title: { en: "Alarm and status outputs", ro: "" },
        text: {
          en: "A dry contact, with no voltage of its own, tells another system that something happened. The receiving side supplies its own voltage, at any level up to the rating.",
          ro: "",
        },
        example: { en: "A fire panel closes an NO contact into a 24 V input of the building controller.", ro: "" },
      },
      {
        title: { en: "Fail-safe operation", ro: "" },
        text: {
          en: "With the load on the NO contact, a loss of control power or a reset drops the relay and stops the load. The design chooses NO or NC so the dead state is the safe one.",
          ro: "",
        },
      },
      {
        title: { en: "Test and measurement switching", ro: "" },
        text: {
          en: "Signal and reed relays route signals between instruments and the device under test. Their closed resistance of about 0.1 Ω and open resistance above 10⁹ Ω beat most semiconductor switches.",
          ro: "",
        },
        example: { en: "An end-of-line tester connects 64 test points to one multimeter through a reed relay matrix.", ro: "" },
      },
    ],
    properties: [
      {
        title: { en: "Inrush can weld the contacts", ro: "" },
        text: {
          en: "An LED driver or a switching supply charges its input capacitor at switch-on, with peaks of 50 A to 100 A for a few hundred microseconds. A 10 A relay closing on that, while bouncing, can weld shut and never open again.",
          ro: "",
        },
      },
      {
        title: { en: "Arcs need suppression", ro: "" },
        text: {
          en: "Opening an inductive load such as a contactor coil or a valve makes an arc and a burst of interference. An RC snubber of about 100 Ω and 100 nF across the contacts on AC, or a diode or varistor across the load on DC, shortens the arc and extends contact life several times.",
          ro: "",
        },
      },
      {
        title: { en: "Power relays have a minimum load", ro: "" },
        text: {
          en: "The silver-alloy power contacts of a 10 A relay need, by their datasheet, a minimum load of about 10 mA to 100 mA at 5 V or more to stay clean. Switching a 1 mA sensor signal with a 10 A relay works at first and fails after a few months.",
          ro: "",
        },
      },
      {
        title: { en: "The coil resistance rises with heat", ro: "" },
        text: {
          en: "Copper gains about 0.4 % per °C. A coil at 85 °C has about 24 % more resistance than at 25 °C, so it draws less current and may not pull in at low supply voltage.",
          ro: "",
        },
      },
      {
        title: { en: "Mechanical life is far above electrical life", ro: "" },
        text: {
          en: "A typical relay is rated 10 million operations with no load and about 100 000 at full load. Switching at half the rated current often doubles to triples the electrical life.",
          ro: "",
        },
      },
    ],
    watch: [
      { en: "Load voltage, AC or DC, running current and inrush, against the rating for that kind of load", ro: "" },
      { en: "Coil voltage and current, and a driver with a flyback diode, or diode and Zener when release time matters", ro: "" },
      { en: "Must-operate voltage at the lowest supply and the hottest coil", ro: "" },
      { en: "Contact material and minimum load: gold for signals, silver alloy for power", ro: "" },
      { en: "Isolation between coil and contacts and the PCB creepage when mains is present", ro: "" },
      { en: "Electromechanical or solid-state: count switchings, noise, heat and off-state leakage", ro: "" },
    ],
  },
  speaker: {
    definition: {
      en: "A loudspeaker is a transducer that turns an alternating current into a movement of air, that is, into sound. A coil in a magnetic field pushes a light membrane back and forth in step with the signal. It is a load of a few ohms that needs an amplifier, and it turns only about 1 % of the electrical power into sound.",
      ro: "",
    },
    how: [
      {
        en: "A permanent magnet makes a strong radial field in a narrow ring-shaped gap. The voice coil, a few metres of fine copper or aluminium wire on a light former, sits in that gap and is glued to the cone. Current in the coil feels the Lorentz force F = B × l × I, so the coil and the cone move back and forth with the signal. A flexible surround at the edge and a spider near the coil centre the moving parts and pull them back to rest.",
        ro: "",
      },
      {
        en: "The impedance is not constant. An 8 Ω speaker measures about 6 Ω to 7 Ω with an ohmmeter, which is the DC resistance R_e of the coil. At the mechanical resonance f_s, where the cone moves most easily, the impedance rises to 3 to 10 times nominal. Above f_s it falls to its minimum near the nominal value, then rises again at high frequency because of the coil inductance. The nominal value is a rounded figure for this minimum region.",
        ro: "",
      },
      {
        en: "Loudness is given as sensitivity: the sound pressure level in dB at 1 m with 1 W of input, typically 80 dB to 92 dB. Doubling the power adds only 3 dB, and doubling the voltage adds 6 dB because the power grows four times. The back of the cone pushes out a wave of opposite phase. At low frequencies it bends around the speaker and cancels the front wave, so a bare speaker has almost no bass. A closed box or a baffle separates the two waves.",
        ro: "",
      },
    ],
    types: [
      {
        name: { en: "Full-range", ro: "" },
        text: {
          en: "One driver of 30 mm to 130 mm that covers most of the band, from a few hundred Hz to 10 kHz or more. Simple, no crossover. Used in radios, intercoms, TVs and devices with voice prompts.",
          ro: "",
        },
      },
      {
        name: { en: "Woofer and subwoofer", ro: "" },
        text: {
          en: "A large, heavy cone of 130 mm to 400 mm with long excursion and a resonance of 20 Hz to 60 Hz. It moves a lot of air for bass, but its weight makes it weak above a few kHz.",
          ro: "",
        },
      },
      {
        name: { en: "Tweeter", ro: "" },
        text: {
          en: "A small dome of 19 mm to 28 mm, light and stiff, for about 2 kHz to 20 kHz and above. It must not get bass: low frequencies push the small coil out of the gap and burn it.",
          ro: "",
        },
      },
      {
        name: { en: "Micro speaker", ro: "" },
        text: {
          en: "Rectangular units of about 8 mm to 20 mm in phones, laptops and earbuds. Rated 0.5 W to 1 W, resonance near 700 Hz to 1 kHz, and driven by a dedicated amplifier with protection.",
          ro: "",
        },
      },
      {
        name: { en: "Magnetic buzzer", ro: "" },
        text: {
          en: "A coil pulls a thin steel disc at about 2 kHz to 4 kHz. 3 V to 12 V, 20 mA to 80 mA, loud at its single frequency. An active buzzer has its own oscillator and beeps on DC, a passive one needs a square wave.",
          ro: "",
        },
      },
      {
        name: { en: "Piezo buzzer and transducer", ro: "" },
        text: {
          en: "A ceramic disc bonds to a metal plate and bends when a voltage is applied. It is a capacitor of 10 nF to 50 nF, not a coil, and draws well under 1 mA. Loud near its resonance of 2 kHz to 4 kHz. Ultrasonic versions at 40 kHz both send and receive.",
          ro: "",
        },
      },
    ],
    uses: [
      {
        title: { en: "Music and speech", ro: "" },
        text: {
          en: "An amplifier drives one or more speakers in a box. Two or three drivers each cover part of the band, so each one can be made light or large for its job.",
          ro: "",
        },
        example: { en: "A 2-way bookshelf box: 130 mm woofer and 25 mm tweeter, crossover at about 2.5 kHz.", ro: "" },
      },
      {
        title: { en: "Split the band with a crossover", ro: "" },
        text: {
          en: "A passive crossover is a set of coils and capacitors: a series capacitor keeps bass out of the tweeter, a series inductor keeps treble out of the woofer. The values depend on the speaker impedance.",
          ro: "",
        },
        example: { en: "First-order high-pass for an 8 Ω tweeter at 3 kHz: C = 1 / (2π × 3000 × 8) = 6.6 µF.", ro: "" },
      },
      {
        title: { en: "Voice prompts and signals in devices", ro: "" },
        text: {
          en: "A small speaker on a class-D amplifier plays stored speech or tones from a microcontroller. Class D switches at a few hundred kHz and reaches about 85 % to 90 % efficiency, so it runs cool from a battery.",
          ro: "",
        },
        example: { en: "A 3 W class-D chip on 5 V drives a 4 Ω, 40 mm speaker in a parking sensor.", ro: "" },
      },
      {
        title: { en: "Alarms and warnings", ro: "" },
        text: {
          en: "A buzzer gives a loud tone for very little power at one frequency, near where the ear is most sensitive. A siren uses a horn speaker and sweeps the frequency to be heard over noise.",
          ro: "",
        },
        example: { en: "A 12 mm piezo driven with a 3 V square wave at 4 kHz gives about 70 dB at 10 cm and draws under 1 mA.", ro: "" },
      },
      {
        title: { en: "Ultrasonic distance and level", ro: "" },
        text: {
          en: "A 40 kHz piezo transducer sends a short burst and listens for the echo. Sound travels at about 343 m/s in air, so the delay gives the distance.",
          ro: "",
        },
        example: { en: "An echo after 5.8 ms means 343 × 0.0058 / 2 = 1.0 m.", ro: "" },
      },
      {
        title: { en: "Pedestrian warning sound in electric cars", ro: "" },
        text: {
          en: "An EV is almost silent at low speed, so a speaker behind the bumper plays a sound up to about 20 km/h. UN Regulation 138, applied in the EU, asks for about 50 dB(A) at 10 km/h and 56 dB(A) at 20 km/h, measured with microphones 2 m away.",
          ro: "",
        },
      },
    ],
    properties: [
      {
        title: { en: "Almost all the power becomes heat", ro: "" },
        text: {
          en: "Efficiency is about 0.3 % to 2 %. A sensitivity of 92 dB at 1 W, 1 m corresponds to about 1 %, and 88 dB to about 0.4 %. Of 10 W from the amplifier, more than 9.9 W heat the voice coil, which limits the power rating.",
          ro: "",
        },
      },
      {
        title: { en: "Twice as loud needs ten times the power", ro: "" },
        text: {
          en: "The ear hears +10 dB as about twice as loud, and +10 dB means 10 times the power. Going from 1 W to 2 W gives only +3 dB, a small step.",
          ro: "",
        },
      },
      {
        title: { en: "Never DC", ro: "" },
        text: {
          en: "DC pushes the cone to one side and keeps heating the coil without making sound. On DC only the coil resistance counts, about 6.5 Ω on an 8 Ω speaker, so 5 V DC gives about 3.8 W of pure heat. An amplifier fault with DC on the output can burn the speaker in seconds.",
          ro: "",
        },
      },
      {
        title: { en: "It is also a generator", ro: "" },
        text: {
          en: "Moving the cone by hand or by sound induces a voltage in the coil. A speaker works as a crude microphone, which is how old intercoms used one part for both.",
          ro: "",
        },
      },
      {
        title: { en: "The box matters as much as the speaker", ro: "" },
        text: {
          en: "The air in a closed box acts as an extra spring and raises the resonance. The same driver gives deep bass in a 20 l box and almost none in 1 l.",
          ro: "",
        },
      },
    ],
    watch: [
      { en: "Nominal impedance against the minimum load the amplifier accepts", ro: "" },
      { en: "Sensitivity and power together, for the level you need at the listening distance", ro: "" },
      { en: "Resonance and size against the lowest frequency you need", ro: "" },
      { en: "An enclosure or a sealed mount, never a bare speaker", ro: "" },
      { en: "For beeps, a buzzer instead: active for one tone from DC, passive or piezo for melodies", ro: "" },
    ],
  },
  motor: {
    definition: {
      en: "An electric motor turns electrical power into rotation, P = T × ω. In a brushed DC motor the speed follows the voltage and the torque follows the current, almost in a straight line, which makes it the easiest motor to control. The same machine works backwards as a generator, and electrically it is an inductive load with a voltage source in series.",
      ro: "",
    },
    how: [
      {
        en: "Permanent magnets on the housing make a field across the rotor. The rotor carries coils wound on an iron core, and current in a wire in a field feels the Lorentz force F = B × l × I, which makes a torque around the shaft. To keep the torque in the same direction while the rotor turns, a commutator, a ring of copper segments on the shaft, reverses the current in each coil at the right angle. Two carbon brushes press on it and bring in the current. Torque is proportional to current: T = k_t × I.",
        ro: "",
      },
      {
        en: "The turning coils also cut the magnetic field, so they generate a back EMF proportional to speed: E = k_e × ω. In SI units k_e and k_t are the same number. The supply sees U = R × I + E. At rest E is zero, so the motor draws the stall current U / R, often 5 to 10 times the running current. As it speeds up, E grows and the current falls until the torque just matches the load. With no load it runs near ω_0 = U / k_e. This is why the speed follows the voltage.",
        ro: "",
      },
      {
        en: "Put together, speed falls in a straight line from the no-load speed at zero torque to zero at the stall torque. Mechanical power is highest at half the stall torque, but there the efficiency is only about 50 %, because the copper loss R × I² grows with the square of the current. Small motors reach their best efficiency, 50 % to 80 %, at about 10 % to 20 % of stall torque. Example: a 12 V motor with R = 2 Ω and k = 0.01 N·m/A stalls at 6 A and 0.06 N·m and runs without load at about 1200 rad/s, or 11 500 rpm.",
        ro: "",
      },
    ],
    types: [
      {
        name: { en: "Brushed DC", ro: "" },
        text: {
          en: "Magnets on the housing, commutator and brushes. Runs from a battery with one transistor, cheap from a few cents to a few euros. The brushes wear out, after a few hundred hours in cheap toy motors and a few thousand in good industrial ones, and they spark, which makes electrical noise.",
          ro: "",
        },
      },
      {
        name: { en: "Brushless DC (BLDC)", ro: "" },
        text: {
          en: "The magnets turn and the three-phase coils stay still on the housing. An electronic driver does the commutation, using Hall sensors or the back EMF to know the rotor position. No brush wear, efficiency 80 % to 90 %, tens of thousands of hours. Used in fans, drones, power tools and pumps.",
          ro: "",
        },
      },
      {
        name: { en: "Stepper motor", ro: "" },
        text: {
          en: "Moves in fixed steps, usually 1.8°, so 200 steps per turn, each time the driver changes the current in its two phases. It holds its position without a sensor, as long as the load stays below its torque. It draws full current even when standing still and loses torque fast above a few hundred rpm.",
          ro: "",
        },
      },
      {
        name: { en: "Servo motor", ro: "" },
        text: {
          en: "A motor with a position sensor and a controller that corrects the error. A hobby RC servo takes a 1 ms to 2 ms pulse every 20 ms and turns its arm to the matching angle within about 180°. Industrial servos use encoders with thousands of counts per turn.",
          ro: "",
        },
      },
      {
        name: { en: "Coreless and vibration motors", ro: "" },
        text: {
          en: "A coreless rotor is a self-supporting copper basket with no iron: very low inertia, fast response, no cogging. A vibration motor turns an off-centre mass, or an LRA moves a mass back and forth at about 150 Hz to 200 Hz, to make the buzz in phones and controllers.",
          ro: "",
        },
      },
      {
        name: { en: "AC induction motor", ro: "" },
        text: {
          en: "For comparison: the stator makes a rotating field from the mains and induces currents in a cage rotor with no brushes. Its speed is tied to the mains frequency, just below 3000 rpm or 1500 rpm at 50 Hz. Robust and cheap from hundreds of watts up, the default in industry, and controlled by frequency converters.",
          ro: "",
        },
      },
    ],
    uses: [
      {
        title: { en: "Fans and pumps", ro: "" },
        text: {
          en: "The load torque rises with speed, so the motor finds a stable speed by itself. Computer fans and car fuel pumps are now mostly BLDC, for the long life.",
          ro: "",
        },
        example: { en: "A 120 mm PC fan: 12 V, about 0.15 A, 1200 rpm, speed set by a 25 kHz PWM wire.", ro: "" },
      },
      {
        title: { en: "Speed control by PWM", ro: "" },
        text: {
          en: "A transistor switches the full supply on and off thousands of times a second. The winding inductance smooths the current, and the motor sees the average voltage. Above about 20 kHz the switching is also silent.",
          ro: "",
        },
        example: { en: "12 V at 50 % duty cycle acts as about 6 V and gives about half the no-load speed.", ro: "" },
      },
      {
        title: { en: "Direction by H-bridge", ro: "" },
        text: {
          en: "Four switches connect the motor across the supply one way or the other. Turning on both low switches shorts the motor and brakes it with its own back EMF. Turning on two switches of the same side shorts the supply, so drivers add dead time.",
          ro: "",
        },
      },
      {
        title: { en: "Car body electronics", ro: "" },
        text: {
          en: "Windows, seats, mirrors, wipers and locks use brushed gearmotors from 12 V. The control unit detects a trapped hand by a rise in current or a drop in speed, and reverses.",
          ro: "",
        },
        example: { en: "A window motor runs at about 5 A and can draw 20 A to 30 A at stall at the end of travel.", ro: "" },
      },
      {
        title: { en: "Precise positioning", ro: "" },
        text: {
          en: "Steppers move printer heads, 3D printer axes and camera lenses by counting steps, with no feedback. Microstepping drivers split each step into up to 256 parts for smooth motion.",
          ro: "",
        },
        example: { en: "1.8° steps, 16 microsteps, 8 mm lead screw: 3200 steps per turn, 2.5 µm per step.", ro: "" },
      },
      {
        title: { en: "Drones and robots", ro: "" },
        text: {
          en: "Drones use BLDC motors because they give the most power for the weight. Small robots use brushed gearmotors with encoders, and the controller closes the speed loop.",
          ro: "",
        },
        example: { en: "A 250 mm drone: four BLDC motors of about 30 g, each up to 20 A from a 4-cell LiPo at 14.8 V.", ro: "" },
      },
      {
        title: { en: "Haptic feedback", ro: "" },
        text: {
          en: "A vibration motor or an LRA tells the user that a key was pressed or a message arrived, without sound. It draws 50 mA to 100 mA for 20 ms to a few hundred milliseconds.",
          ro: "",
        },
      },
    ],
    properties: [
      {
        title: { en: "Every start is a short circuit", ro: "" },
        text: {
          en: "At rest there is no back EMF, so only the winding resistance limits the current. A motor that runs at 0.5 A can draw 4 A for the first tens of milliseconds, enough to reset a microcontroller on the same supply.",
          ro: "",
        },
      },
      {
        title: { en: "It needs a path for its current", ro: "" },
        text: {
          en: "The winding is an inductor. When the transistor turns off, the current must flow somewhere, or the voltage jumps high enough to break the transistor. A flyback diode, or the body diodes of an H-bridge, give it that path.",
          ro: "",
        },
      },
      {
        title: { en: "The motor is also a generator", ro: "" },
        text: {
          en: "Driven by its load, for example a car going downhill or a heavy wheel slowing down, it pushes current back into the supply. This is regenerative braking. In a small circuit with a diode-protected supply it can raise the supply rail above its rating.",
          ro: "",
        },
      },
      {
        title: { en: "Brushes make radio noise", ro: "" },
        text: {
          en: "Each commutation breaks a coil current and makes a small spark, with interference up to hundreds of MHz. A 100 nF capacitor across the terminals, and in cars two more to the case, keep it out of the radio.",
          ro: "",
        },
      },
      {
        title: { en: "Gearboxes trade speed for torque", ro: "" },
        text: {
          en: "Small motors are fast and weak, 5 000 rpm to 20 000 rpm. A 100:1 gearbox gives 100 times less speed and up to 100 times more torque, minus 10 % to 40 % lost in the gears. A worm gear above about 30:1 usually cannot be turned back from the output, so it holds a load without power.",
          ro: "",
        },
      },
      {
        title: { en: "Heat, not voltage, sets the limit", ro: "" },
        text: {
          en: "The copper loss grows with I², so a motor at twice its rated torque heats four times as fast. A stalled motor turns all its input into heat and can burn its winding in seconds to minutes.",
          ro: "",
        },
      },
    ],
    watch: [
      { en: "Motor type for the job: brushed for simple speed, BLDC for long life, stepper for open-loop position, servo for an angle", ro: "" },
      { en: "Load torque and speed, with the working point near 15 % to 25 % of stall torque", ro: "" },
      { en: "Stall current for the driver, the supply and the fuse, not only the running current", ro: "" },
      { en: "A flyback path, noise capacitors and a separate supply from the logic", ro: "" },
      { en: "Gear ratio, gearbox torque limit and duty cycle, continuous or short-time", ro: "" },
    ],
  },
};
