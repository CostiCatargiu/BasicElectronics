import { DEFAULT_VALUE, type BoardPart, type GridPt } from "./board";
import type { Kind } from "./solver";

// Ready-made circuits for the playground and the component explorer, in grid coordinates.

// Example parts get ids from a counter that restarts with every example, so the server and the browser
// build the same circuit. Parts the user places get random ids (newId), which never start with "x".
let seq = 0;
const exampleId = () => `x${seq++}`;
export const newId = () => `u${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;

/** Wires along the straight lines through the given points, one part per grid edge. */
export function wires(...pts: GridPt[]): BoardPart[] {
  const out: BoardPart[] = [];
  for (let i = 1; i < pts.length; i++) {
    let [c, r] = pts[i - 1];
    const [c2, r2] = pts[i];
    while (c !== c2 || r !== r2) {
      const nc = c + Math.sign(c2 - c);
      const nr = c === c2 ? r + Math.sign(r2 - r) : r;
      out.push({ id: exampleId(), kind: "wire", a: [c, r], b: [nc, nr], value: 0 });
      c = nc;
      r = nr;
    }
  }
  return out;
}

export function part(kind: Kind, a: GridPt, b: GridPt, extra: Partial<BoardPart> = {}): BoardPart {
  return { id: extra.id ?? exampleId(), kind, a, b, value: DEFAULT_VALUE[kind], ...extra };
}

export const transistor = (kind: "npn" | "nmos", at: GridPt, extra: Partial<BoardPart> = {}) => part(kind, at, at, extra);

/** The part the oscilloscope shows when an example opens. */
export const PROBE = "x-probe";

export const EXAMPLE_GROUPS = {
  basics: ["lamp", "button", "ohm", "led", "led-colors", "series-parallel"],
  measure: ["series-resistors", "divider", "loaded-divider", "parallel-resistors", "current-divider", "balanced-bridge", "fuse"],
  time: ["rc", "rc-discharge", "rl", "rc-differentiator", "rc-integrator"],
  ac: ["ac-resistor", "rc-impedance", "lowpass", "rc-phase", "highpass", "rl-filter", "two-stage-rc", "square-rc", "rlc-series"],
  diodes: ["diode-bias", "half-wave", "half-wave-filter", "bridge", "clipper", "clamper", "doubler"],
  transistors: ["npn", "npn-gain", "nmos", "nmos-gate", "not-gate", "pwm-led"],
  stages: [
    "bjt-fixed-bias",
    "bjt-divider-bias",
    "bjt-emitter-follower",
    "bjt-collector-feedback",
    "current-mirror",
    "bjt-current-source",
    "zener-pass-regulator",
    "two-stage-ce-cc",
    "nmos-divider-bias",
  ],
  complex: ["wheatstone", "ce-amplifier", "darlington", "delay-timer", "and-gate", "or-gate"],
  signals: ["gen-waves", "gen-offset", "pwm-duty", "pwm-motor", "am-signal", "fm-signal", "am-detector", "sawtooth-rc"],
  theorems: ["nodal-2", "mesh-2", "mesh-3", "two-batteries", "thevenin-bridge", "norton-isrc", "superposition-2", "millman-3", "max-power", "zener-reg", "overload"],
} as const;

export const EXAMPLES = Object.values(EXAMPLE_GROUPS).flat();
export type ExampleId = (typeof EXAMPLES)[number];

/** The battery sits on the left with + up; the top rail is row 1, the bottom rail row 6. */
const battery = (value: number) => part("battery", [1, 4], [1, 3], { value });
const ac = (value: number, freq: number, extra: Partial<BoardPart> = {}) => part("ac", [1, 4], [1, 3], { value, freq, ...extra });
/** The source of an example, on the scope as CH1. */
const SRC = "x-src";
const loopBack = () => wires([8, 4], [8, 6], [1, 6], [1, 4]);

export function buildExample(id: ExampleId): { parts: BoardPart[]; speed?: number; span?: number; scope?: { id: string; q: "v" | "i"; ac?: boolean }[] } {
  seq = 0;
  switch (id) {
    case "gen-waves":
      // Four function generators side by side, each into a 1 kΩ load: the four basic waveforms on four channels.
      return {
        speed: 0.25,
        span: 2,
        scope: [
          { id: "x-g1", q: "v" },
          { id: "x-g2", q: "v" },
          { id: "x-g3", q: "v" },
          { id: "x-g4", q: "v" },
        ],
        parts: (["sine", "square", "triangle", "sawtooth"] as const).flatMap((wave, k) => {
          const c = 1 + 3 * k;
          return [
            part("ac", [c, 4], [c, 3], { id: `x-g${k + 1}`, value: 5, freq: 2, wave }),
            ...wires([c, 3], [c, 1], [c + 2, 1], [c + 2, 2]),
            part("resistor", [c + 2, 2], [c + 2, 3], { value: 1000 }),
            ...wires([c + 2, 3], [c + 2, 6], [c, 6], [c, 4]),
          ];
        }),
      };
    case "gen-offset":
      // A sine with a DC offset through a coupling capacitor: before it the signal sits on +3 V, after it on 0 V.
      return {
        speed: 0.25,
        span: 2,
        scope: [
          { id: SRC, q: "v" },
          { id: PROBE, q: "v" },
        ],
        parts: [
          ac(2, 2, { id: SRC, offset: 3 }),
          ...wires([1, 3], [1, 1], [4, 1]),
          part("capacitor", [4, 1], [5, 1], { value: 470e-6 }),
          ...wires([5, 1], [8, 1], [8, 3]),
          part("resistor", [8, 3], [8, 4], { id: PROBE, value: 10000 }),
          ...loopBack(),
        ],
      };
    case "pwm-duty":
      // A PWM signal (0 to 5 V, 50 Hz) through an RC low-pass (τ = 0.1 s): the output settles at duty × 5 V.
      return {
        speed: 0.5,
        span: 1,
        scope: [
          { id: SRC, q: "v" },
          { id: PROBE, q: "v" },
        ],
        parts: [
          ac(5, 50, { id: SRC, wave: "pulse", duty: 0.25 }),
          ...wires([1, 3], [1, 1], [4, 1]),
          part("resistor", [4, 1], [5, 1], { value: 10000 }),
          ...wires([5, 1], [8, 1], [8, 3]),
          part("capacitor", [8, 3], [8, 4], { id: PROBE, value: 10e-6 }),
          ...loopBack(),
        ],
      };
    case "pwm-motor":
      // A 12 V supply, a "motor" (10 Ω and 10 mH) switched by a MOSFET at 200 Hz, with a flyback diode.
      return {
        speed: 0.05,
        span: 0.05,
        scope: [
          { id: SRC, q: "v" },
          { id: "x-m", q: "i" },
          { id: PROBE, q: "v" },
        ],
        parts: [
          part("battery", [1, 4], [1, 3], { value: 12, model: "PSU 12V/3A", rint: 0.01 }),
          ...wires([1, 3], [1, 1], [8, 1]),
          part("resistor", [8, 1], [8, 2], { id: "x-m", value: 22, model: "SQP-5W" }),
          part("inductor", [8, 2], [8, 3], { value: 0.1 }),
          ...wires([8, 3], [8, 4]),
          transistor("nmos", [8, 5], { id: PROBE, model: "IRLZ44N", vth: 1.5, k: 10 }),
          ...wires([8, 6], [1, 6], [1, 4]),
          ...wires([8, 1], [10, 1], [10, 2]),
          part("diode", [10, 3], [10, 2], { model: "1N5819", vf: 0.32 }),
          ...wires([10, 3], [8, 3]),
          part("ac", [5, 6], [5, 5], { id: SRC, value: 5, freq: 200, wave: "pulse", duty: 0.5 }),
          ...wires([5, 5], [7, 5]),
        ],
      };
    case "am-signal":
      // An AM signal: a 50 Hz carrier whose amplitude follows a 2 Hz sine, m = 0.6.
      return {
        speed: 0.25,
        span: 1,
        scope: [{ id: SRC, q: "v" }],
        parts: [
          ac(5, 50, { id: SRC, wave: "am", modFreq: 2, modIndex: 0.6 }),
          ...wires([1, 3], [1, 1], [8, 1], [8, 3]),
          part("resistor", [8, 3], [8, 4], { id: PROBE, value: 1000 }),
          ...loopBack(),
        ],
      };
    case "fm-signal":
      // An FM signal: a 20 Hz carrier whose frequency swings ±10 Hz at 1 Hz (β = 10).
      return {
        speed: 0.25,
        span: 2,
        scope: [{ id: SRC, q: "v" }],
        parts: [
          ac(5, 20, { id: SRC, wave: "fm", modFreq: 1, modIndex: 10 }),
          ...wires([1, 3], [1, 1], [8, 1], [8, 3]),
          part("resistor", [8, 3], [8, 4], { id: PROBE, value: 1000 }),
          ...loopBack(),
        ],
      };
    case "am-detector":
      // Envelope detector: a diode and an RC (τ = 10 ms) recover the 2 Hz message from a 100 Hz AM carrier.
      return {
        speed: 0.25,
        span: 1,
        scope: [
          { id: SRC, q: "v" },
          { id: PROBE, q: "v" },
        ],
        parts: [
          ac(5, 100, { id: SRC, wave: "am", modFreq: 2, modIndex: 0.7 }),
          ...wires([1, 3], [1, 1], [4, 1]),
          part("diode", [4, 1], [5, 1], { model: "1N4148", vf: 0.72 }),
          ...wires([5, 1], [8, 1], [8, 3]),
          part("capacitor", [8, 3], [8, 4], { value: 4.7e-6 }),
          ...loopBack(),
          ...wires([8, 1], [10, 1], [10, 3]),
          part("resistor", [10, 3], [10, 4], { id: PROBE, value: 10000 }),
          ...wires([10, 4], [10, 6], [8, 6]),
        ],
      };
    case "sawtooth-rc":
      // A sawtooth into an RC low-pass with τ near the period: the ramps round off, the flyback becomes an exponential.
      return {
        speed: 0.25,
        span: 2,
        scope: [
          { id: SRC, q: "v" },
          { id: PROBE, q: "v" },
        ],
        parts: [
          ac(5, 2, { id: SRC, wave: "sawtooth" }),
          ...wires([1, 3], [1, 1], [4, 1]),
          part("resistor", [4, 1], [5, 1], { value: 1000 }),
          ...wires([5, 1], [8, 1], [8, 3]),
          part("capacitor", [8, 3], [8, 4], { id: PROBE, value: 100e-6 }),
          ...loopBack(),
        ],
      };
    case "nodal-2":
      // Two unknown nodes: V1 12 V, R1 1 kΩ, R2 2.2 kΩ to ground, R3 1 kΩ, R4 3.3 kΩ to ground, R5 4.7 kΩ to ground.
      return {
        parts: [
          battery(12),
          ...wires([1, 3], [1, 1], [3, 1]),
          part("resistor", [3, 1], [4, 1], { value: 1000 }),
          ...wires([4, 1], [6, 1]),
          ...wires([5, 1], [5, 3]),
          part("resistor", [5, 3], [5, 4], { value: 2200 }),
          ...wires([5, 4], [5, 6]),
          part("resistor", [6, 1], [7, 1], { value: 1000 }),
          ...wires([7, 1], [9, 1], [9, 3]),
          part("resistor", [9, 3], [9, 4], { id: PROBE, value: 3300 }),
          ...wires([9, 1], [11, 1], [11, 3]),
          part("resistor", [11, 3], [11, 4], { value: 4700 }),
          ...wires([11, 4], [11, 6], [1, 6], [1, 4]),
          ...wires([9, 4], [9, 6]),
        ],
      };
    case "mesh-2":
      // Two meshes with a shared resistor and a battery in each: the classic textbook circuit.
      return {
        parts: [
          battery(10),
          ...wires([1, 3], [1, 1], [3, 1]),
          part("resistor", [3, 1], [4, 1], { value: 100 }),
          ...wires([4, 1], [6, 1], [6, 2]),
          part("resistor", [6, 2], [6, 3], { id: PROBE, value: 220 }),
          ...wires([6, 3], [6, 6]),
          ...wires([6, 1], [8, 1]),
          part("resistor", [8, 1], [9, 1], { value: 150 }),
          ...wires([9, 1], [11, 1], [11, 3]),
          part("battery", [11, 4], [11, 3], { value: 5 }),
          ...wires([11, 4], [11, 6], [1, 6], [1, 4]),
        ],
      };
    case "two-batteries":
      // Two batteries in parallel through resistors charge each other and feed a lamp: KCL, KVL and power balance.
      return {
        parts: [
          battery(9),
          ...wires([1, 3], [1, 1], [3, 1]),
          part("resistor", [3, 1], [4, 1], { value: 10 }),
          ...wires([4, 1], [6, 1], [6, 3]),
          part("lamp", [6, 3], [6, 4], { id: PROBE }),
          ...wires([6, 4], [6, 6]),
          ...wires([6, 1], [8, 1]),
          part("resistor", [8, 1], [9, 1], { value: 22 }),
          ...wires([9, 1], [11, 1], [11, 3]),
          part("battery", [11, 4], [11, 3], { value: 6 }),
          ...wires([11, 4], [11, 6], [1, 6], [1, 4]),
        ],
      };
    case "thevenin-bridge":
      // An unbalanced bridge with the load R5 in the middle: the textbook case for Thévenin's theorem.
      return {
        parts: [
          battery(12),
          ...wires([1, 3], [1, 1], [9, 1]),
          ...wires([4, 1], [4, 2]),
          part("resistor", [4, 2], [4, 3], { value: 1000 }),
          ...wires([4, 3], [4, 4]),
          part("resistor", [4, 4], [4, 5], { value: 2200 }),
          ...wires([9, 1], [9, 2]),
          part("resistor", [9, 2], [9, 3], { value: 3300 }),
          ...wires([9, 3], [9, 4]),
          part("resistor", [9, 4], [9, 5], { value: 1500 }),
          ...wires([4, 4], [6, 4]),
          part("resistor", [6, 4], [7, 4], { id: PROBE, value: 470 }),
          ...wires([7, 4], [9, 4]),
          ...wires([4, 5], [4, 6]),
          ...wires([9, 5], [9, 6], [1, 6], [1, 4]),
        ],
      };
    case "norton-isrc":
      // A current source and a battery feed a load: Norton's theorem at the terminals of R3.
      return {
        parts: [
          part("isrc", [1, 4], [1, 3], { value: 0.01 }),
          ...wires([1, 3], [1, 1], [3, 1]),
          ...wires([3, 1], [3, 3]),
          part("resistor", [3, 3], [3, 4], { value: 1000 }),
          ...wires([3, 4], [3, 6]),
          ...wires([3, 1], [5, 1]),
          part("resistor", [5, 1], [6, 1], { value: 470 }),
          ...wires([6, 1], [8, 1], [8, 3]),
          part("resistor", [8, 3], [8, 4], { id: PROBE, value: 2200 }),
          ...wires([8, 4], [8, 6]),
          ...wires([8, 1], [10, 1]),
          part("resistor", [10, 1], [11, 1], { value: 680 }),
          ...wires([11, 1], [12, 1], [12, 3]),
          part("battery", [12, 4], [12, 3], { value: 5 }),
          ...wires([12, 4], [12, 6], [1, 6], [1, 4]),
        ],
      };
    case "superposition-2":
      // A battery and a current source: the current in R2 is the sum of what each source alone gives.
      return {
        parts: [
          battery(10),
          ...wires([1, 3], [1, 1], [3, 1]),
          part("resistor", [3, 1], [4, 1], { value: 1000 }),
          ...wires([4, 1], [6, 1], [6, 3]),
          part("resistor", [6, 3], [6, 4], { id: PROBE, value: 2200 }),
          ...wires([6, 4], [6, 6]),
          ...wires([6, 1], [9, 1], [9, 3]),
          part("isrc", [9, 4], [9, 3], { value: 0.005 }),
          ...wires([9, 4], [9, 6], [1, 6], [1, 4]),
        ],
      };
    case "millman-3":
      // Three real sources (EMF and internal resistance) in parallel on one node, with a load: Millman's theorem.
      return {
        parts: [
          part("battery", [1, 4], [1, 3], { value: 12, rint: 100 }),
          ...wires([1, 3], [1, 1], [10, 1], [10, 3]),
          ...wires([4, 1], [4, 3]),
          part("battery", [4, 4], [4, 3], { value: 9, rint: 220 }),
          ...wires([4, 4], [4, 6]),
          ...wires([7, 1], [7, 3]),
          part("battery", [7, 4], [7, 3], { value: 5, rint: 330 }),
          ...wires([7, 4], [7, 6]),
          part("resistor", [10, 3], [10, 4], { id: PROBE, value: 1000 }),
          ...wires([10, 4], [10, 6], [1, 6], [1, 4]),
        ],
      };
    case "max-power":
      // A source with 50 Ω inside (a function generator output) and a variable load: the load takes most power at 50 Ω.
      return {
        parts: [
          battery(10),
          ...wires([1, 3], [1, 1], [3, 1]),
          part("resistor", [3, 1], [4, 1], { value: 50 }),
          ...wires([4, 1], [6, 1]),
          part("ammeter", [6, 1], [7, 1]),
          ...wires([7, 1], [8, 1], [8, 3]),
          part("resistor", [8, 3], [8, 4], { id: PROBE, value: 22, model: "MOR-2W" }),
          ...loopBack(),
          ...wires([8, 1], [10, 1], [10, 3]),
          part("voltmeter", [10, 3], [10, 4]),
          ...wires([10, 4], [10, 6], [8, 6]),
        ],
      };
    case "zener-reg":
      // A 5.1 V Zener regulator: 12 V, 330 Ω series resistor, BZX55C5V1, 1 kΩ load.
      return {
        parts: [
          part("battery", [1, 4], [1, 3], { value: 12, model: "PSU 12V/3A", rint: 0.01 }),
          ...wires([1, 3], [1, 1], [3, 1]),
          part("resistor", [3, 1], [4, 1], { value: 330, model: "MFR-50" }),
          ...wires([4, 1], [6, 1], [6, 3]),
          part("diode", [6, 4], [6, 3], { id: PROBE, model: "BZX55C5V1", vf: 0.7, bv: 5.1 }),
          ...wires([6, 4], [6, 6]),
          ...wires([6, 1], [9, 1], [9, 3]),
          part("resistor", [9, 3], [9, 4], { value: 1000, model: "MFR-25" }),
          ...wires([9, 4], [9, 6], [1, 6], [1, 4]),
        ],
      };
    case "overload":
      // Real parts beyond their ratings on a 24 V supply: a 0.25 W resistor taking 0.38 W (amber),
      // a 10 V electrolytic on 24 V (it fails), an LED at 32 mA, just above its 30 mA (amber).
      return {
        parts: [
          battery(24),
          ...wires([1, 3], [1, 1], [10, 1]),
          ...wires([3, 1], [3, 2]),
          part("resistor", [3, 2], [3, 3], { id: PROBE, value: 1500, model: "CFR-25" }),
          ...wires([3, 3], [3, 6]),
          ...wires([6, 1], [6, 2]),
          part("capacitor", [6, 2], [6, 3], { value: 10e-6, model: "EL 10µ/10V" }),
          ...wires([6, 3], [6, 6]),
          ...wires([10, 1], [10, 2]),
          part("resistor", [10, 2], [10, 3], { value: 680, model: "MOR-1W" }),
          part("led", [10, 3], [10, 4], { model: "L-53ID", led: "red", vf: 2.0 }),
          ...wires([10, 4], [10, 6], [1, 6], [1, 4]),
        ],
      };
    case "square-rc":
      // A square wave from a function generator charges and discharges the capacitor: tau = 1 kΩ × 100 µF = 0.1 s.
      return {
        speed: 0.25,
        span: 2,
        scope: [
          { id: SRC, q: "v" },
          { id: PROBE, q: "v" },
          { id: "x-r", q: "i" },
        ],
        parts: [
          ac(5, 2, { id: SRC, wave: "square" }),
          ...wires([1, 3], [1, 1], [4, 1]),
          part("resistor", [4, 1], [5, 1], { id: "x-r", value: 1000 }),
          ...wires([5, 1], [8, 1], [8, 3]),
          part("capacitor", [8, 3], [8, 4], { id: PROBE, value: 100e-6 }),
          ...loopBack(),
        ],
      };
    case "highpass":
      // f_c = 1 / (2π × 1 kΩ × 47 µF) = 3.4 Hz; at 2 Hz the output is about half the input and leads it by 59°.
      return {
        speed: 0.25,
        span: 2,
        scope: [
          { id: SRC, q: "v" },
          { id: PROBE, q: "v" },
        ],
        parts: [
          ac(5, 2, { id: SRC }),
          ...wires([1, 3], [1, 1], [4, 1]),
          part("capacitor", [4, 1], [5, 1], { value: 47e-6 }),
          ...wires([5, 1], [8, 1], [8, 3]),
          part("resistor", [8, 3], [8, 4], { id: PROBE, value: 1000 }),
          ...loopBack(),
        ],
      };
    case "two-stage-rc":
      // Two equal RC low-pass stages (f_c = 3.4 Hz each): every stage takes some amplitude away and adds delay.
      return {
        speed: 0.25,
        span: 2,
        scope: [
          { id: SRC, q: "v" },
          { id: "x-c1", q: "v" },
          { id: PROBE, q: "v" },
        ],
        parts: [
          ac(5, 3, { id: SRC }),
          ...wires([1, 3], [1, 1], [3, 1]),
          part("resistor", [3, 1], [4, 1], { value: 1000 }),
          ...wires([4, 1], [6, 1]),
          ...wires([5, 1], [5, 3]),
          part("capacitor", [5, 3], [5, 4], { id: "x-c1", value: 47e-6 }),
          ...wires([5, 4], [5, 6]),
          part("resistor", [6, 1], [7, 1], { value: 1000 }),
          ...wires([7, 1], [8, 1], [8, 3]),
          part("capacitor", [8, 3], [8, 4], { id: PROBE, value: 47e-6 }),
          ...loopBack(),
        ],
      };
    case "rlc-series":
      // f0 = 1 / (2π √(1 H × 100 µF)) = 15.9 Hz. With 20 Ω (and the losses of the coil) the coil and the capacitor
      // each carry about 3.5 times the source voltage, in opposite directions, and their sum is almost zero.
      return {
        speed: 0.05,
        span: 0.2,
        scope: [
          { id: SRC, q: "v" },
          { id: "x-r", q: "v" },
          { id: "x-l", q: "v" },
          { id: PROBE, q: "v" },
        ],
        parts: [
          ac(2, 16, { id: SRC }),
          ...wires([1, 3], [1, 1], [3, 1]),
          part("resistor", [3, 1], [4, 1], { id: "x-r", value: 20 }),
          ...wires([4, 1], [5, 1]),
          part("inductor", [5, 1], [6, 1], { id: "x-l", value: 1 }),
          ...wires([6, 1], [8, 1], [8, 3]),
          part("capacitor", [8, 3], [8, 4], { id: PROBE, value: 100e-6 }),
          ...loopBack(),
        ],
      };
    case "half-wave-filter":
      // A smoothing capacitor holds the peak between pulses: ripple ≈ I / (f · C) = 5 mA / (2 Hz × 2.2 mF) ≈ 1.2 V.
      return {
        speed: 0.25,
        span: 5,
        scope: [
          { id: SRC, q: "v" },
          { id: PROBE, q: "v" },
          { id: "x-d", q: "i" },
        ],
        parts: [
          ac(12, 2, { id: SRC }),
          ...wires([1, 3], [1, 1], [4, 1]),
          part("diode", [4, 1], [5, 1], { id: "x-d" }),
          ...wires([5, 1], [8, 1], [8, 3]),
          part("capacitor", [8, 3], [8, 4], { value: 2.2e-3 }),
          ...loopBack(),
          ...wires([8, 1], [10, 1], [10, 3]),
          part("resistor", [10, 3], [10, 4], { id: PROBE, value: 2200 }),
          ...wires([10, 4], [10, 6], [8, 6]),
        ],
      };
    case "clipper":
      // Two diodes in antiparallel clip the output at about ±0.7 V; the rest of the voltage drops on the resistor.
      return {
        speed: 0.25,
        span: 2,
        scope: [
          { id: SRC, q: "v" },
          { id: PROBE, q: "v" },
        ],
        parts: [
          ac(5, 2, { id: SRC }),
          ...wires([1, 3], [1, 1], [4, 1]),
          part("resistor", [4, 1], [5, 1], { value: 1000 }),
          ...wires([5, 1], [8, 1], [8, 3]),
          part("diode", [8, 3], [8, 4], { id: PROBE }),
          ...loopBack(),
          ...wires([8, 1], [10, 1], [10, 3]),
          part("diode", [10, 4], [10, 3]),
          ...wires([10, 4], [10, 6], [8, 6]),
        ],
      };
    case "clamper":
      // The capacitor charges to the negative peak and shifts the sine up: the output swings from about −0.7 V to +9.3 V.
      return {
        speed: 0.25,
        span: 2,
        scope: [
          { id: SRC, q: "v" },
          { id: PROBE, q: "v" },
        ],
        parts: [
          ac(5, 2, { id: SRC }),
          ...wires([1, 3], [1, 1], [4, 1]),
          part("capacitor", [4, 1], [5, 1], { value: 470e-6 }),
          ...wires([5, 1], [8, 1], [8, 3]),
          part("diode", [8, 4], [8, 3]),
          ...loopBack(),
          ...wires([8, 1], [10, 1], [10, 3]),
          part("resistor", [10, 3], [10, 4], { id: PROBE, value: 10000 }),
          ...wires([10, 4], [10, 6], [8, 6]),
        ],
      };
    case "doubler":
      // Greinacher voltage doubler: C1 and D1 clamp, D2 and C2 detect the peak, so V_out ≈ 2 × 5 V − 2 × 0.7 V ≈ 8.6 V.
      return {
        speed: 0.5,
        span: 10,
        scope: [
          { id: SRC, q: "v" },
          { id: "x-mid", q: "v" },
          { id: PROBE, q: "v" },
        ],
        parts: [
          ac(5, 2, { id: SRC }),
          ...wires([1, 3], [1, 1], [4, 1]),
          part("capacitor", [4, 1], [5, 1], { value: 470e-6 }),
          ...wires([5, 1], [6, 1]),
          part("diode", [6, 4], [6, 3], { id: "x-mid" }),
          ...wires([6, 3], [6, 1]),
          ...wires([6, 4], [6, 6]),
          part("diode", [6, 1], [7, 1]),
          ...wires([7, 1], [9, 1], [9, 3]),
          part("capacitor", [9, 3], [9, 4], { id: PROBE, value: 470e-6 }),
          ...wires([9, 4], [9, 6]),
          ...wires([9, 1], [11, 1], [11, 3]),
          part("resistor", [11, 3], [11, 4], { value: 10000 }),
          ...wires([11, 4], [11, 6], [1, 6], [1, 4]),
        ],
      };
    case "not-gate":
      // A transistor inverter: switch open (input 0) gives a high collector and the LED lights; switch closed gives 0.
      return {
        parts: [
          battery(9),
          ...wires([1, 3], [1, 1], [8, 1]),
          part("resistor", [8, 1], [8, 2], { value: 1000 }),
          ...wires([8, 2], [8, 4]),
          transistor("npn", [8, 5]),
          ...wires([8, 6], [8, 8]),
          ...wires([8, 3], [10, 3]),
          part("resistor", [10, 3], [10, 4], { value: 470 }),
          part("led", [10, 4], [10, 5], { id: PROBE, led: "red" }),
          ...wires([10, 5], [10, 8], [1, 8], [1, 4]),
          ...wires([3, 1], [3, 2]),
          part("switch", [3, 2], [3, 3], { closed: false }),
          part("resistor", [3, 3], [3, 4], { value: 10000 }),
          ...wires([3, 4], [3, 5], [7, 5]),
        ],
      };
    case "pwm-led":
      // A ±5 V square wave drives the gate of a MOSFET: the LED current switches on and off with it, as in PWM dimming.
      return {
        speed: 0.25,
        span: 2,
        scope: [
          { id: SRC, q: "v" },
          { id: PROBE, q: "i" },
        ],
        parts: [
          battery(9),
          ...wires([1, 3], [1, 1], [8, 1]),
          part("resistor", [8, 1], [8, 2], { value: 330 }),
          part("led", [8, 2], [8, 3], { id: PROBE, led: "green" }),
          ...wires([8, 3], [8, 4]),
          transistor("nmos", [8, 5]),
          ...wires([8, 6], [1, 6], [1, 4]),
          part("ac", [5, 6], [5, 5], { id: SRC, value: 5, freq: 2, wave: "square" }),
          ...wires([5, 5], [7, 5]),
        ],
      };
    case "wheatstone":
      return {
        parts: [
          battery(12),
          ...wires([1, 3], [1, 1], [9, 1]),
          ...wires([4, 1], [4, 2]),
          part("resistor", [4, 2], [4, 3], { value: 1000 }),
          ...wires([4, 3], [4, 4]),
          part("resistor", [4, 4], [4, 5], { value: 2000 }),
          ...wires([9, 1], [9, 2]),
          part("resistor", [9, 2], [9, 3], { value: 1000 }),
          ...wires([9, 3], [9, 4]),
          part("resistor", [9, 4], [9, 5], { value: 2200 }),
          ...wires([4, 4], [6, 4]),
          part("voltmeter", [6, 4], [7, 4], { id: PROBE }),
          ...wires([7, 4], [9, 4]),
          ...wires([4, 5], [4, 6]),
          ...wires([9, 5], [9, 6], [1, 6], [1, 4]),
        ],
      };
    case "ce-amplifier":
      return {
        speed: 0.25,
        span: 1,
        scope: [
          { id: "x-in", q: "v" },
          { id: PROBE, q: "v", ac: true },
        ],
        parts: [
          battery(12),
          ...wires([1, 3], [1, 1], [8, 1]),
          ...wires([1, 4], [1, 7], [8, 7]),
          part("ac", [2, 6], [2, 5], { id: "x-in", value: 0.1, freq: 5 }),
          ...wires([2, 6], [2, 7]),
          ...wires([2, 5], [2, 4], [3, 4]),
          part("capacitor", [3, 4], [4, 4], { value: 47e-6 }),
          ...wires([4, 4], [5, 4]),
          ...wires([5, 1], [5, 2]),
          part("resistor", [5, 2], [5, 3], { value: 47000 }),
          ...wires([5, 3], [5, 5], [6, 5]),
          part("resistor", [5, 5], [5, 6], { value: 10000 }),
          ...wires([5, 6], [5, 7]),
          ...wires([7, 1], [7, 2]),
          part("resistor", [7, 2], [7, 3], { id: PROBE, value: 4700 }),
          ...wires([7, 3], [7, 4]),
          transistor("npn", [7, 5]),
          part("resistor", [7, 6], [7, 7], { value: 1000 }),
        ],
      };
    case "darlington":
      return {
        parts: [
          battery(9),
          ...wires([1, 3], [1, 1], [6, 1], [6, 2]),
          part("lamp", [6, 2], [6, 3]),
          ...wires([6, 3], [5, 3]),
          ...wires([6, 3], [6, 5]),
          transistor("npn", [5, 4]),
          ...wires([5, 5], [5, 6]),
          transistor("npn", [6, 6], { id: PROBE }),
          ...wires([6, 7], [6, 8], [1, 8], [1, 4]),
          ...wires([3, 1], [3, 2]),
          part("switch", [3, 2], [3, 3], { closed: false }),
          part("resistor", [3, 3], [3, 4], { value: 470000 }),
          ...wires([3, 4], [4, 4]),
        ],
      };
    case "delay-timer":
      return {
        span: 20,
        parts: [
          battery(9),
          ...wires([1, 3], [1, 1], [8, 1]),
          ...wires([1, 4], [1, 6], [8, 6]),
          ...wires([3, 1], [3, 2]),
          part("button", [3, 2], [3, 3]),
          part("resistor", [3, 3], [3, 4], { value: 1000 }),
          part("capacitor", [3, 4], [3, 5], { id: PROBE, value: 470e-6 }),
          ...wires([3, 5], [3, 6]),
          ...wires([3, 4], [4, 4]),
          part("resistor", [4, 4], [5, 4], { value: 47000 }),
          ...wires([5, 4], [7, 4]),
          part("resistor", [8, 1], [8, 2], { value: 470 }),
          part("led", [8, 2], [8, 3], { led: "yellow" }),
          transistor("npn", [8, 4]),
          ...wires([8, 5], [8, 6]),
        ],
      };
    case "and-gate":
      return {
        parts: [
          battery(9),
          ...wires([1, 3], [1, 1], [10, 1]),
          part("resistor", [10, 1], [10, 2], { value: 470 }),
          part("led", [10, 2], [10, 3], { id: PROBE, led: "green" }),
          ...wires([10, 3], [10, 4]),
          transistor("npn", [10, 5]),
          transistor("npn", [10, 7]),
          ...wires([10, 8], [1, 8], [1, 4]),
          ...wires([4, 1], [4, 2]),
          part("switch", [4, 2], [4, 3], { closed: false }),
          part("resistor", [4, 3], [4, 4], { value: 10000 }),
          ...wires([4, 4], [4, 5], [9, 5]),
          ...wires([2, 1], [2, 2]),
          part("switch", [2, 2], [2, 3], { closed: false }),
          part("resistor", [2, 3], [2, 4], { value: 10000 }),
          ...wires([2, 4], [2, 7], [9, 7]),
        ],
      };
    case "or-gate":
      return {
        parts: [
          battery(9),
          ...wires([1, 3], [1, 1], [9, 1]),
          part("resistor", [9, 1], [9, 2], { value: 470 }),
          part("led", [9, 2], [9, 3], { id: PROBE, led: "red" }),
          ...wires([9, 3], [9, 4]),
          transistor("npn", [9, 5]),
          ...wires([9, 6], [1, 6], [1, 4]),
          ...wires([3, 1], [3, 2]),
          part("switch", [3, 2], [3, 3], { closed: false }),
          part("resistor", [3, 3], [3, 4], { value: 10000 }),
          part("diode", [3, 4], [3, 5]),
          ...wires([3, 5], [8, 5]),
          ...wires([5, 1], [5, 2]),
          part("switch", [5, 2], [5, 3], { closed: false }),
          part("resistor", [5, 3], [5, 4], { value: 10000 }),
          part("diode", [5, 4], [5, 5]),
          part("resistor", [7, 5], [7, 6], { value: 47000 }),
        ],
      };
    case "lamp":
      return {
        parts: [
          battery(6),
          ...wires([1, 3], [1, 1], [4, 1]),
          part("switch", [4, 1], [5, 1], { closed: true }),
          ...wires([5, 1], [8, 1], [8, 3]),
          part("lamp", [8, 3], [8, 4], { id: PROBE }),
          ...loopBack(),
        ],
      };
    case "button":
      return {
        parts: [
          battery(9),
          ...wires([1, 3], [1, 1], [4, 1]),
          part("button", [4, 1], [5, 1]),
          ...wires([5, 1], [6, 1]),
          part("resistor", [6, 1], [7, 1], { value: 470 }),
          ...wires([7, 1], [8, 1], [8, 3]),
          part("led", [8, 3], [8, 4], { id: PROBE, led: "yellow" }),
          ...loopBack(),
        ],
      };
    case "ohm":
      return {
        parts: [
          battery(9),
          ...wires([1, 3], [1, 1], [4, 1]),
          part("ammeter", [4, 1], [5, 1]),
          ...wires([5, 1], [8, 1], [8, 3]),
          part("resistor", [8, 3], [8, 4], { id: PROBE, value: 450 }),
          ...loopBack(),
        ],
      };
    case "series-resistors":
      return {
        parts: [
          battery(12),
          ...wires([1, 3], [1, 1], [3, 1]),
          part("resistor", [3, 1], [4, 1], { value: 1000 }),
          ...wires([4, 1], [6, 1]),
          part("resistor", [6, 1], [7, 1], { id: PROBE, value: 2000 }),
          ...wires([7, 1], [9, 1], [9, 3]),
          part("resistor", [9, 3], [9, 4], { value: 3000 }),
          ...wires([9, 4], [9, 6], [1, 6], [1, 4]),
        ],
      };
    case "ac-resistor":
      return {
        speed: 0.25,
        span: 2,
        parts: [
          ac(10, 2),
          ...wires([1, 3], [1, 1], [8, 1], [8, 3]),
          part("resistor", [8, 3], [8, 4], { id: PROBE, value: 1000 }),
          ...loopBack(),
        ],
      };
    case "nmos-gate":
      return {
        parts: [
          battery(9),
          ...wires([1, 3], [1, 1], [8, 1]),
          part("resistor", [8, 1], [8, 2], { value: 470 }),
          part("led", [8, 2], [8, 3], { led: "blue" }),
          ...wires([8, 3], [8, 4]),
          transistor("nmos", [8, 5], { id: PROBE }),
          ...wires([8, 6], [1, 6], [1, 4]),
          part("battery", [5, 6], [5, 5], { value: 2.3 }),
          ...wires([5, 5], [7, 5]),
        ],
      };
    case "led":
      return {
        parts: [
          battery(9),
          ...wires([1, 3], [1, 1], [4, 1]),
          part("resistor", [4, 1], [5, 1], { value: 470 }),
          ...wires([5, 1], [8, 1], [8, 3]),
          part("led", [8, 3], [8, 4], { id: PROBE, led: "red" }),
          ...loopBack(),
        ],
      };
    case "led-colors":
      return {
        parts: [
          battery(9),
          ...wires([1, 3], [1, 1], [10, 1]),
          ...(["red", "yellow", "green", "blue"] as const).flatMap((led, k) => {
            const c = 4 + 2 * k;
            return [
              ...wires([c, 1], [c, 2]),
              part("resistor", [c, 2], [c, 3], { value: 330 }),
              part("led", [c, 3], [c, 4], { led, ...(k === 3 ? { id: PROBE } : {}) }),
              ...wires([c, 4], [c, 6]),
            ];
          }),
          ...wires([10, 6], [1, 6], [1, 4]),
        ],
      };
    case "series-parallel":
      return {
        parts: [
          battery(6),
          ...wires([1, 3], [1, 1], [9, 1]),
          ...wires([5, 1], [5, 2]),
          part("lamp", [5, 2], [5, 3], { id: PROBE }),
          ...wires([5, 3], [5, 4]),
          part("lamp", [5, 4], [5, 5]),
          ...wires([5, 5], [5, 6]),
          ...wires([9, 1], [9, 3]),
          part("lamp", [9, 3], [9, 4]),
          ...wires([9, 4], [9, 6], [1, 6], [1, 4]),
        ],
      };
    case "divider":
      return {
        parts: [
          battery(12),
          ...wires([1, 3], [1, 1], [4, 1]),
          part("ammeter", [4, 1], [5, 1]),
          ...wires([5, 1], [8, 1], [8, 2]),
          part("resistor", [8, 2], [8, 3], { value: 1000 }),
          ...wires([8, 3], [8, 4]),
          part("resistor", [8, 4], [8, 5], { id: PROBE, value: 2000 }),
          ...wires([8, 5], [8, 6], [1, 6], [1, 4]),
          ...wires([8, 4], [10, 4]),
          part("voltmeter", [10, 4], [10, 5]),
          ...wires([10, 5], [10, 6], [8, 6]),
        ],
      };
    case "parallel-resistors":
      return {
        parts: [
          battery(9),
          ...wires([1, 3], [1, 1], [2, 1]),
          part("ammeter", [2, 1], [3, 1]),
          ...wires([3, 1], [9, 1]),
          ...([1000, 2200, 4700] as const).flatMap((value, k) => {
            const c = 5 + 2 * k;
            return [
              ...wires([c, 1], [c, 2]),
              part("ammeter", [c, 2], [c, 3]),
              part("resistor", [c, 3], [c, 4], { value, ...(k === 0 ? { id: PROBE } : {}) }),
              ...wires([c, 4], [c, 6]),
            ];
          }),
          ...wires([9, 6], [1, 6], [1, 4]),
        ],
      };
    case "fuse":
      return {
        parts: [
          battery(9),
          ...wires([1, 3], [1, 1], [3, 1]),
          part("switch", [3, 1], [4, 1], { closed: true }),
          part("fuse", [4, 1], [5, 1], { id: PROBE, value: 0.5 }),
          ...wires([5, 1], [8, 1], [8, 3]),
          part("lamp", [8, 3], [8, 4]),
          ...loopBack(),
          ...wires([8, 1], [10, 1], [10, 3]),
          part("switch", [10, 3], [10, 4], { closed: false }),
          ...wires([10, 4], [10, 6], [8, 6]),
        ],
      };
    case "rc":
      return {
        span: 5,
        parts: [
          battery(9),
          ...wires([1, 3], [1, 1], [3, 1]),
          part("switch", [3, 1], [4, 1], { closed: false }),
          ...wires([4, 1], [5, 1]),
          part("resistor", [5, 1], [6, 1], { value: 1000 }),
          ...wires([6, 1], [8, 1], [8, 3]),
          part("capacitor", [8, 3], [8, 4], { id: PROBE, value: 1e-3 }),
          ...loopBack(),
        ],
      };
    case "rc-discharge":
      return {
        speed: 0.3,
        span: 5,
        parts: [
          battery(9),
          ...wires([1, 3], [1, 1], [3, 1]),
          part("switch", [3, 1], [4, 1], { closed: true }),
          part("resistor", [4, 1], [5, 1], { value: 1000 }),
          ...wires([5, 1], [8, 1], [8, 3]),
          part("capacitor", [8, 3], [8, 4], { id: PROBE, value: 1e-3 }),
          ...loopBack(),
          ...wires([8, 1], [11, 1], [11, 2]),
          part("switch", [11, 2], [11, 3], { closed: false }),
          part("resistor", [11, 3], [11, 4], { value: 220 }),
          part("led", [11, 4], [11, 5], { led: "red" }),
          ...wires([11, 5], [11, 6], [8, 6]),
        ],
      };
    case "rl":
      return {
        speed: 0.1,
        span: 1,
        parts: [
          battery(6),
          ...wires([1, 3], [1, 1], [3, 1]),
          part("switch", [3, 1], [4, 1], { closed: false }),
          ...wires([4, 1], [5, 1]),
          part("lamp", [5, 1], [6, 1]),
          ...wires([6, 1], [8, 1], [8, 3]),
          part("inductor", [8, 3], [8, 4], { id: PROBE, value: 10 }),
          ...wires([8, 1], [10, 1], [10, 3]),
          part("diode", [10, 4], [10, 3]),
          ...wires([10, 4], [10, 6], [8, 6]),
          ...loopBack(),
        ],
      };
    case "half-wave":
      return {
        speed: 0.25,
        span: 2,
        parts: [
          ac(10, 1),
          ...wires([1, 3], [1, 1], [4, 1]),
          part("diode", [4, 1], [5, 1]),
          ...wires([5, 1], [8, 1], [8, 3]),
          part("lamp", [8, 3], [8, 4], { id: PROBE }),
          ...loopBack(),
        ],
      };
    case "bridge":
      return {
        speed: 0.25,
        span: 2,
        parts: [
          part("ac", [6, 4], [6, 3], { value: 12, freq: 2 }),
          ...wires([5, 3], [6, 3]),
          ...wires([6, 4], [7, 4]),
          ...wires([5, 1], [5, 2]),
          part("diode", [5, 3], [5, 2]),
          ...wires([5, 3], [5, 4]),
          part("diode", [5, 5], [5, 4]),
          ...wires([5, 5], [5, 7]),
          ...wires([7, 1], [7, 2]),
          part("diode", [7, 3], [7, 2]),
          ...wires([7, 3], [7, 4]),
          part("diode", [7, 5], [7, 4]),
          ...wires([7, 5], [7, 7]),
          ...wires([5, 1], [12, 1]),
          ...wires([5, 7], [12, 7]),
          ...wires([10, 1], [10, 3]),
          part("capacitor", [10, 3], [10, 4], { value: 1e-3 }),
          ...wires([10, 4], [10, 7]),
          ...wires([12, 1], [12, 3]),
          part("resistor", [12, 3], [12, 4], { id: PROBE, value: 1000 }),
          ...wires([12, 4], [12, 7]),
        ],
      };
    case "lowpass":
      return {
        speed: 0.25,
        span: 2,
        parts: [
          ac(5, 2),
          ...wires([1, 3], [1, 1], [4, 1]),
          part("resistor", [4, 1], [5, 1], { value: 1000 }),
          ...wires([5, 1], [8, 1], [8, 3]),
          part("capacitor", [8, 3], [8, 4], { id: PROBE, value: 220e-6 }),
          ...loopBack(),
          ...wires([8, 1], [10, 1], [10, 3]),
          part("voltmeter", [10, 3], [10, 4]),
          ...wires([10, 4], [10, 6], [8, 6]),
        ],
      };
    case "npn":
      return {
        parts: [
          battery(9),
          ...wires([1, 3], [1, 1], [8, 1]),
          part("resistor", [8, 1], [8, 2], { value: 470 }),
          part("led", [8, 2], [8, 3], { led: "green" }),
          ...wires([8, 3], [8, 4]),
          transistor("npn", [8, 5], { id: PROBE }),
          ...wires([8, 6], [1, 6], [1, 4]),
          ...wires([3, 1], [3, 3]),
          part("switch", [3, 3], [3, 4], { closed: false }),
          ...wires([3, 4], [3, 5]),
          part("resistor", [3, 5], [4, 5], { value: 10000 }),
          ...wires([4, 5], [7, 5]),
        ],
      };
    case "npn-gain":
      return {
        parts: [
          battery(9),
          ...wires([1, 3], [1, 1], [8, 1]),
          part("ammeter", [8, 1], [8, 2]),
          part("resistor", [8, 2], [8, 3], { value: 470 }),
          part("led", [8, 3], [8, 4], { led: "green" }),
          transistor("npn", [8, 5], { id: PROBE }),
          ...wires([8, 6], [1, 6], [1, 4]),
          ...wires([3, 1], [3, 2]),
          part("resistor", [3, 2], [3, 3], { value: 220000 }),
          ...wires([3, 3], [3, 5], [4, 5]),
          part("ammeter", [4, 5], [5, 5]),
          ...wires([5, 5], [7, 5]),
        ],
      };
    case "nmos":
      return {
        parts: [
          battery(9),
          ...wires([1, 3], [1, 1], [8, 1]),
          part("resistor", [8, 1], [8, 2], { value: 470 }),
          part("led", [8, 2], [8, 3], { led: "blue" }),
          ...wires([8, 3], [8, 4]),
          transistor("nmos", [8, 5], { id: PROBE }),
          ...wires([8, 6], [1, 6], [1, 4]),
          ...wires([3, 1], [3, 3]),
          part("switch", [3, 3], [3, 4], { closed: false }),
          ...wires([3, 4], [3, 5]),
          part("resistor", [3, 5], [4, 5], { value: 1000 }),
          ...wires([4, 5], [7, 5]),
          part("resistor", [6, 5], [6, 6], { value: 100000 }),
        ],
      };
    // Transistor stages: the DC operating point (bias) as textbooks compute it. The battery is VCC; N0 is the ground.
    case "bjt-fixed-bias":
      // Base resistor straight from VCC: I_B = (VCC − V_BE) / R_B, I_C = β·I_B. A1 reads I_B, A2 reads I_C.
      return {
        parts: [
          battery(12),
          ...wires([1, 3], [1, 1], [7, 1]),
          ...wires([4, 1], [4, 2]),
          part("resistor", [4, 2], [4, 3], { value: 470000 }),
          ...wires([4, 3], [4, 5]),
          part("ammeter", [4, 5], [5, 5]),
          ...wires([5, 5], [6, 5]),
          part("resistor", [7, 1], [7, 2], { value: 2200 }),
          ...wires([7, 2], [7, 3]),
          part("ammeter", [7, 3], [7, 4]),
          transistor("npn", [7, 5], { id: PROBE }),
          ...wires([7, 6], [7, 7], [1, 7], [1, 4]),
        ],
      };
    case "bjt-divider-bias":
      // Voltage divider at the base and a resistor in the emitter: the bias that hardly depends on β.
      return {
        parts: [
          battery(12),
          ...wires([1, 3], [1, 1], [7, 1]),
          ...wires([4, 1], [4, 2]),
          part("resistor", [4, 2], [4, 3], { value: 47000 }),
          ...wires([4, 3], [4, 4], [6, 4]),
          ...wires([4, 4], [4, 5]),
          part("resistor", [4, 5], [4, 6], { value: 10000 }),
          ...wires([4, 6], [4, 7]),
          part("resistor", [7, 1], [7, 2], { value: 4700 }),
          ...wires([7, 2], [7, 3]),
          transistor("npn", [7, 4], { id: PROBE }),
          part("resistor", [7, 5], [7, 6], { value: 1000 }),
          ...wires([7, 6], [7, 7], [1, 7], [1, 4]),
        ],
      };
    case "bjt-emitter-follower":
      // Common collector: the emitter follows the base 0.7 V lower; VM1 reads the emitter voltage.
      return {
        parts: [
          battery(12),
          ...wires([1, 3], [1, 1], [7, 1], [7, 3]),
          ...wires([4, 1], [4, 2]),
          part("resistor", [4, 2], [4, 3], { value: 100000 }),
          ...wires([4, 3], [4, 4], [6, 4]),
          transistor("npn", [7, 4], { id: PROBE }),
          part("resistor", [7, 5], [7, 6], { value: 1000 }),
          ...wires([7, 6], [7, 7], [1, 7], [1, 4]),
          ...wires([7, 5], [9, 5]),
          part("voltmeter", [9, 5], [9, 6]),
          ...wires([9, 6], [9, 7], [7, 7]),
        ],
      };
    case "bjt-collector-feedback":
      // The base resistor comes from the collector: if I_C grows, V_C falls and takes I_B down with it.
      return {
        parts: [
          battery(12),
          ...wires([1, 3], [1, 1], [7, 1]),
          part("resistor", [7, 1], [7, 2], { value: 2200 }),
          ...wires([7, 2], [7, 4]),
          ...wires([7, 3], [5, 3]),
          part("resistor", [5, 3], [5, 4], { value: 220000 }),
          ...wires([5, 4], [5, 5], [6, 5]),
          transistor("npn", [7, 5], { id: PROBE }),
          ...wires([7, 6], [7, 7], [1, 7], [1, 4]),
        ],
      };
    case "current-mirror":
      // Q1 is connected as a diode and sets V_BE; Q2 has the same V_BE, so it copies the reference current.
      return {
        parts: [
          battery(12),
          ...wires([1, 3], [1, 1], [7, 1]),
          part("resistor", [4, 1], [4, 2], { value: 10000 }),
          ...wires([4, 2], [4, 4]),
          ...wires([4, 3], [3, 3], [3, 5]),
          transistor("npn", [4, 5]),
          ...wires([4, 3], [5, 3], [5, 5], [6, 5]),
          part("resistor", [7, 1], [7, 2], { value: 4700 }),
          ...wires([7, 2], [7, 3]),
          part("ammeter", [7, 3], [7, 4]),
          transistor("npn", [7, 5], { id: PROBE }),
          ...wires([4, 6], [4, 7]),
          ...wires([7, 6], [7, 7], [1, 7], [1, 4]),
        ],
      };
    case "bjt-current-source":
      // Two diodes hold the base at about 1.3 V; the emitter resistor then fixes the LED current.
      return {
        parts: [
          battery(12),
          ...wires([1, 3], [1, 1], [7, 1]),
          ...wires([4, 1], [4, 2]),
          part("resistor", [4, 2], [4, 3], { value: 4700 }),
          ...wires([4, 3], [4, 4], [6, 4]),
          part("diode", [4, 4], [4, 5]),
          part("diode", [4, 5], [4, 6]),
          ...wires([4, 6], [4, 7]),
          part("ammeter", [7, 1], [7, 2]),
          part("led", [7, 2], [7, 3], { led: "red" }),
          transistor("npn", [7, 4], { id: PROBE }),
          part("resistor", [7, 5], [7, 6], { value: 68 }),
          ...wires([7, 6], [7, 7], [1, 7], [1, 4]),
        ],
      };
    case "zener-pass-regulator":
      // A Zener diode holds the base; the transistor copies that voltage (0.7 V lower) to the load with much more current.
      return {
        parts: [
          battery(12),
          ...wires([1, 3], [1, 1], [7, 1], [7, 2]),
          ...wires([4, 1], [4, 2]),
          part("resistor", [4, 2], [4, 3], { value: 470 }),
          ...wires([4, 3], [6, 3]),
          ...wires([4, 3], [4, 4]),
          part("diode", [4, 5], [4, 4], { vf: 0.7, bv: 6.2 }),
          ...wires([4, 5], [4, 7]),
          transistor("npn", [7, 3], { id: PROBE }),
          ...wires([7, 4], [7, 5]),
          part("resistor", [7, 5], [7, 6], { value: 220 }),
          ...wires([7, 6], [7, 7], [1, 7], [1, 4]),
          ...wires([7, 5], [9, 5]),
          part("voltmeter", [9, 5], [9, 6]),
          ...wires([9, 6], [9, 7], [7, 7]),
        ],
      };
    case "two-stage-ce-cc":
      // A common-emitter stage drives an emitter follower directly, without a capacitor between them.
      return {
        parts: [
          battery(12),
          ...wires([1, 3], [1, 1], [8, 1], [8, 3]),
          ...wires([3, 1], [3, 2]),
          part("resistor", [3, 2], [3, 3], { value: 47000 }),
          ...wires([3, 3], [3, 5], [4, 5]),
          ...wires([3, 5], [3, 6]),
          part("resistor", [3, 6], [3, 7], { value: 10000 }),
          ...wires([3, 7], [3, 8]),
          part("resistor", [5, 1], [5, 2], { value: 4700 }),
          ...wires([5, 2], [5, 4]),
          transistor("npn", [5, 5]),
          part("resistor", [5, 6], [5, 7], { value: 1000 }),
          ...wires([5, 7], [5, 8]),
          ...wires([5, 3], [7, 3], [7, 4]),
          transistor("npn", [8, 4], { id: PROBE }),
          part("resistor", [8, 5], [8, 6], { value: 2200 }),
          ...wires([8, 6], [8, 8], [1, 8], [1, 4]),
        ],
      };
    case "nmos-divider-bias":
      // The MOSFET version of divider bias: no gate current, so V_G comes from the divider alone.
      return {
        parts: [
          battery(12),
          ...wires([1, 3], [1, 1], [7, 1]),
          ...wires([4, 1], [4, 2]),
          part("resistor", [4, 2], [4, 3], { value: 100000 }),
          ...wires([4, 3], [4, 4], [6, 4]),
          ...wires([4, 4], [4, 5]),
          part("resistor", [4, 5], [4, 6], { value: 47000 }),
          ...wires([4, 6], [4, 7]),
          part("resistor", [7, 1], [7, 2], { value: 330 }),
          ...wires([7, 2], [7, 3]),
          transistor("nmos", [7, 4], { id: PROBE }),
          part("resistor", [7, 5], [7, 6], { value: 100 }),
          ...wires([7, 6], [7, 7], [1, 7], [1, 4]),
        ],
      };
    // Solved problems: each has a worked solution in example-info/part5.ts.
    case "loaded-divider":
      // An unloaded divider gives 6 V; switching in a 10 kΩ load (S1) pulls the output down to 4 V.
      return {
        parts: [
          battery(12),
          ...wires([1, 3], [1, 1], [6, 1]),
          part("resistor", [6, 1], [6, 2], { value: 10000 }),
          ...wires([6, 2], [6, 3]),
          part("resistor", [6, 3], [6, 4], { id: PROBE, value: 10000 }),
          ...wires([6, 4], [6, 6], [1, 6], [1, 4]),
          ...wires([6, 3], [8, 3]),
          part("voltmeter", [8, 3], [8, 4]),
          ...wires([8, 4], [8, 6], [6, 6]),
          ...wires([8, 3], [10, 3]),
          part("switch", [10, 3], [10, 4], { closed: false }),
          part("resistor", [10, 4], [10, 5], { value: 10000 }),
          ...wires([10, 5], [10, 6], [8, 6]),
        ],
      };
    case "current-divider":
      // R1 in series with R2 ∥ R3; the ammeters read the total current and the share of each branch.
      return {
        parts: [
          battery(12),
          ...wires([1, 3], [1, 1], [3, 1]),
          part("resistor", [3, 1], [4, 1], { value: 1000 }),
          part("ammeter", [4, 1], [5, 1]),
          ...wires([5, 1], [9, 1]),
          part("ammeter", [6, 1], [6, 2]),
          part("resistor", [6, 2], [6, 3], { id: PROBE, value: 2200 }),
          ...wires([6, 3], [6, 6]),
          part("ammeter", [9, 1], [9, 2]),
          part("resistor", [9, 2], [9, 3], { value: 4700 }),
          ...wires([9, 3], [9, 6], [1, 6], [1, 4]),
        ],
      };
    case "balanced-bridge":
      // R1/R2 = R3/R4 (1 k / 2.2 k = 1.5 k / 3.3 k): the voltmeter in the middle reads 0 V.
      return {
        parts: [
          battery(12),
          ...wires([1, 3], [1, 1], [9, 1]),
          ...wires([4, 1], [4, 2]),
          part("resistor", [4, 2], [4, 3], { value: 1000 }),
          ...wires([4, 3], [4, 4]),
          part("resistor", [4, 4], [4, 5], { value: 2200 }),
          ...wires([9, 1], [9, 2]),
          part("resistor", [9, 2], [9, 3], { value: 1500 }),
          ...wires([9, 3], [9, 4]),
          part("resistor", [9, 4], [9, 5], { id: PROBE, value: 3300 }),
          ...wires([4, 4], [6, 4]),
          part("voltmeter", [6, 4], [7, 4]),
          ...wires([7, 4], [9, 4]),
          ...wires([4, 5], [4, 6]),
          ...wires([9, 5], [9, 6], [1, 6], [1, 4]),
        ],
      };
    case "mesh-3":
      // Three meshes, a battery at each end: three mesh currents, three KVL equations.
      return {
        parts: [
          battery(12),
          ...wires([1, 3], [1, 1], [3, 1]),
          part("resistor", [3, 1], [4, 1], { value: 1000 }),
          ...wires([4, 1], [7, 1]),
          ...wires([5, 1], [5, 3]),
          part("resistor", [5, 3], [5, 4], { value: 2200 }),
          ...wires([5, 4], [5, 6]),
          part("resistor", [7, 1], [8, 1], { value: 1000 }),
          ...wires([8, 1], [11, 1]),
          ...wires([9, 1], [9, 3]),
          part("resistor", [9, 3], [9, 4], { id: PROBE, value: 3300 }),
          ...wires([9, 4], [9, 6]),
          part("resistor", [11, 1], [12, 1], { value: 470 }),
          ...wires([12, 1], [13, 1], [13, 3]),
          part("battery", [13, 4], [13, 3], { value: 5 }),
          ...wires([13, 4], [13, 6], [1, 6], [1, 4]),
        ],
      };
    case "diode-bias":
      // A diode in forward bias: the current follows from the source, the resistor and about 0.7 V on the diode.
      return {
        parts: [
          battery(5),
          ...wires([1, 3], [1, 1], [3, 1]),
          part("ammeter", [3, 1], [4, 1]),
          ...wires([4, 1], [5, 1]),
          part("resistor", [5, 1], [6, 1], { value: 1000 }),
          ...wires([6, 1], [8, 1], [8, 3]),
          part("diode", [8, 3], [8, 4], { id: PROBE, model: "1N4148", vf: 0.72 }),
          ...wires([8, 4], [8, 6], [1, 6], [1, 4]),
          ...wires([8, 3], [10, 3]),
          part("voltmeter", [10, 3], [10, 4]),
          ...wires([10, 4], [10, 6], [8, 6]),
        ],
      };
    case "rc-differentiator":
      // A square wave through C, the output across R: τ = 47 ms is short against the 250 ms half period, so only spikes pass.
      return {
        speed: 0.25,
        span: 1,
        scope: [
          { id: SRC, q: "v" },
          { id: PROBE, q: "v" },
        ],
        parts: [
          ac(5, 2, { id: SRC, wave: "square" }),
          ...wires([1, 3], [1, 1], [4, 1]),
          part("capacitor", [4, 1], [5, 1], { value: 47e-6 }),
          ...wires([5, 1], [8, 1], [8, 3]),
          part("resistor", [8, 3], [8, 4], { id: PROBE, value: 1000 }),
          ...loopBack(),
        ],
      };
    case "rc-integrator":
      // A 10 Hz square wave through R, the output across C: τ = 0.47 s is long against the period, so C makes a small triangle.
      return {
        speed: 0.25,
        span: 0.5,
        scope: [
          { id: SRC, q: "v" },
          { id: PROBE, q: "v" },
          { id: "x-r", q: "i" },
        ],
        parts: [
          ac(5, 10, { id: SRC, wave: "square" }),
          ...wires([1, 3], [1, 1], [4, 1]),
          part("resistor", [4, 1], [5, 1], { id: "x-r", value: 10000 }),
          ...wires([5, 1], [8, 1], [8, 3]),
          part("capacitor", [8, 3], [8, 4], { id: PROBE, value: 47e-6 }),
          ...loopBack(),
        ],
      };
    case "rc-impedance":
      // A series RC on a 10 Hz sine: X_C = 723 Ω, |Z| = 1234 Ω, the current leads the voltage by 36°.
      return {
        speed: 0.1,
        span: 0.5,
        scope: [
          { id: SRC, q: "v" },
          { id: "x-r", q: "i" },
          { id: PROBE, q: "v" },
        ],
        parts: [
          ac(5, 10, { id: SRC }),
          ...wires([1, 3], [1, 1], [4, 1]),
          part("resistor", [4, 1], [5, 1], { id: "x-r", value: 1000 }),
          ...wires([5, 1], [8, 1], [8, 3]),
          part("capacitor", [8, 3], [8, 4], { id: PROBE, value: 22e-6 }),
          ...loopBack(),
        ],
      };
    case "rc-phase":
      // An RC low-pass driven at its cut-off frequency (1.59 Hz): the output is 0.707 of the input and lags by 45°.
      return {
        speed: 0.25,
        span: 2,
        scope: [
          { id: SRC, q: "v" },
          { id: PROBE, q: "v" },
          { id: "x-r", q: "i" },
        ],
        parts: [
          ac(5, 1.59, { id: SRC }),
          ...wires([1, 3], [1, 1], [4, 1]),
          part("resistor", [4, 1], [5, 1], { id: "x-r", value: 1000 }),
          ...wires([5, 1], [8, 1], [8, 3]),
          part("capacitor", [8, 3], [8, 4], { id: PROBE, value: 100e-6 }),
          ...loopBack(),
        ],
      };
    case "rl-filter":
      // An RL low-pass at its cut-off frequency: X_L = 2π × 15.9 Hz × 1 H ≈ 100 Ω = R, so the output is 0.707 and lags by 45°.
      return {
        speed: 0.05,
        span: 0.2,
        scope: [
          { id: SRC, q: "v" },
          { id: PROBE, q: "v" },
          { id: "x-l", q: "v" },
        ],
        parts: [
          ac(5, 15.9, { id: SRC }),
          ...wires([1, 3], [1, 1], [4, 1]),
          part("inductor", [4, 1], [5, 1], { id: "x-l", value: 1 }),
          ...wires([5, 1], [8, 1], [8, 3]),
          part("resistor", [8, 3], [8, 4], { id: PROBE, value: 100 }),
          ...loopBack(),
        ],
      };
  }
}
