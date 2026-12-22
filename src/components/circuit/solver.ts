// A small circuit simulator for the playground and the component explorer. It uses nodal analysis:
// every part adds conductances and current sources to one matrix, which is solved for the node
// voltages. Diodes and transistors are non-linear, so the matrix is rebuilt around the last answer
// and solved again until the voltages stop changing (Newton's method). Capacitors and coils
// remember their voltage or current from the previous time step (backward Euler).
// Plain TypeScript without imports, so it can be tested with `node` directly.

export type Kind =
  | "wire"
  | "battery"
  | "ac"
  | "resistor"
  | "lamp"
  | "switch"
  | "button"
  | "fuse"
  | "capacitor"
  | "inductor"
  | "diode"
  | "led"
  | "npn"
  | "nmos"
  | "isrc"
  | "ammeter"
  | "voltmeter";

export type LedColor = "red" | "yellow" | "green" | "blue";

/** Forward voltage at 10 mA and the colour the LED glows in. */
export const LED_COLORS: Record<LedColor, { vf: number; glow: string }> = {
  red: { vf: 1.8, glow: "#f87171" },
  yellow: { vf: 2.0, glow: "#fcd34d" },
  green: { vf: 2.1, glow: "#34d399" },
  blue: { vf: 2.9, glow: "#38bdf8" },
};

export type SimPart = {
  id: string;
  kind: Kind;
  /** Two-terminal parts: [a, b]. Transistors: [base or gate, collector or drain, emitter or source]. */
  nodes: string[];
  /**
   * Volts for a battery, peak volts for an AC source, ohms for a resistor, farads, henries, the current
   * gain β of an NPN, or the rated current of a fuse in amperes.
   */
  value: number;
  /** Frequency of an AC source in hertz. */
  freq?: number;
  /** Waveform of an AC source; sine when not set. */
  wave?: Wave;
  /** Square and pulse waves: the fraction of the period the output is high, 0.01 to 0.99. */
  duty?: number;
  /** DC offset added to the AC source, in volts. */
  offset?: number;
  /** AM and FM: the frequency of the modulating sine, in hertz. */
  modFreq?: number;
  /** AM: modulation depth m (1 is 100 %). FM: modulation index β = Δf / f_m. */
  modIndex?: number;
  /** Internal resistance of a battery or AC source, in ohms (BATTERY_R when not set). */
  rint?: number;
  /** Diodes and LEDs: forward voltage at 10 mA. */
  vf?: number;
  /** Zener diodes: the reverse breakdown voltage. */
  bv?: number;
  /** MOSFET: threshold voltage and transconductance parameter k (A/V²). */
  vth?: number;
  k?: number;
  closed?: boolean;
  led?: LedColor;
  broken?: boolean;
};

export type Wave = "sine" | "square" | "triangle" | "sawtooth" | "pulse" | "am" | "fm";

export type SimState = {
  v: Map<string, number>;
  cap: Map<string, number>;
  ind: Map<string, number>;
  /** Simulated time in seconds. */
  t: number;
};

export type Reading = {
  /** Current through the part from terminal a to terminal b, in amperes (collector or drain current for transistors). */
  i: number;
  /** Voltage of a against b (collector to emitter, drain to source for transistors). */
  v: number;
  /** Power the part takes from the circuit, in watts. Negative for a battery that delivers power. */
  p: number;
  /** Transistors: the current flowing into each terminal [base or gate, collector or drain, emitter or source]. */
  terms?: number[];
};

export type SimResult = { v: Map<string, number>; parts: Map<string, Reading>; converged: boolean };

/** Internal resistance of every battery, so a short circuit gives a large but finite current. */
export const BATTERY_R = 0.5;
export const WIRE_R = 0.01;
/** A 6 V, 0.5 W lamp. */
export const LAMP_R = 72;
export const LAMP_POWER = 0.5;
/** A real coil leaks a little across its turns; this also keeps the voltage spike finite when its current is cut. */
const COIL_LEAK_R = 1e5;
const OPEN_G = 1e-10;
const GMIN = 1e-9;
const VT = 0.025852;
/** An ammeter is almost a wire, a voltmeter almost a gap, like good real meters. */
export const AMMETER_R = 0.01;
export const VOLTMETER_R = 10e6;
const FUSE_R = 0.05;

export const NMOS_VTH = 2;
export const NMOS_K = 0.1;

export const newState = (): SimState => ({ v: new Map(), cap: new Map(), ind: new Map(), t: 0 });

/**
 * The voltage of a source at time t, like a function generator. A battery is constant. An AC source gives
 * a sine, a square (with a duty cycle), a triangle, a sawtooth, a pulse train from 0 to Vp (PWM), an AM or
 * an FM signal of peak value Vp, plus its DC offset. The bipolar waves cross zero going up at t = 0.
 */
export const sourceVoltage = (p: Pick<SimPart, "kind" | "value" | "freq" | "wave" | "duty" | "offset" | "modFreq" | "modIndex">, t: number) => {
  if (p.kind !== "ac") return p.value;
  const f = p.freq ?? 1;
  const vp = p.value;
  const off = p.offset ?? 0;
  const duty = Math.max(0.01, Math.min(0.99, p.duty ?? 0.5));
  const phase = f * t - Math.floor(f * t);
  switch (p.wave) {
    case "square":
      return off + (phase < duty ? vp : -vp);
    case "pulse":
      return off + (phase < duty ? vp : 0);
    case "triangle":
      return off + vp * (2 / Math.PI) * Math.asin(Math.max(-1, Math.min(1, Math.sin(2 * Math.PI * f * t))));
    case "sawtooth": {
      const s = phase + 0.5;
      return off + vp * (2 * (s - Math.floor(s)) - 1);
    }
    case "am":
      return off + vp * (1 + (p.modIndex ?? 0.5) * Math.sin(2 * Math.PI * (p.modFreq ?? 1) * t)) * Math.sin(2 * Math.PI * f * t);
    case "fm":
      return off + vp * Math.sin(2 * Math.PI * f * t + (p.modIndex ?? 5) * Math.sin(2 * Math.PI * (p.modFreq ?? 1) * t));
    default:
      return off + vp * Math.sin(2 * Math.PI * f * t);
  }
};

/** The highest frequency in a source's signal, for the time step: the carrier, plus the deviation for FM. */
export const topFrequency = (p: Pick<SimPart, "freq" | "wave" | "modFreq" | "modIndex">) => {
  const f = p.freq ?? 1;
  if (p.wave === "fm") return f + (p.modIndex ?? 5) * (p.modFreq ?? 1);
  if (p.wave === "am") return f + (p.modFreq ?? 1);
  return f;
};

/** Internal resistance of a source, never below 1 mΩ so the matrix stays solvable. */
export const sourceR = (p: Pick<SimPart, "rint">) => Math.max(1e-3, p.rint ?? BATTERY_R);

/** is·(e^(v/nVt) − 1) and its slope, continued as a straight line above iMax so that a Newton step can never overflow. */
function junction(v: number, is: number, n: number, iMax: number) {
  const nvt = n * VT;
  const v1 = nvt * Math.log(iMax / is + 1);
  if (v <= v1) {
    const e = Math.exp(v / nvt);
    return { i: is * (e - 1), g: (is * e) / nvt };
  }
  const g = (iMax + is) / nvt;
  return { i: iMax + g * (v - v1), g };
}

const diodeModel = (p: SimPart) => {
  if (p.kind === "led") {
    const vf = p.vf ?? LED_COLORS[p.led ?? "red"].vf;
    return { is: 0.01 / (Math.exp(vf / (2 * VT)) - 1), n: 2, iMax: 0.1 };
  }
  return { is: 0.01 / (Math.exp((p.vf ?? 0.7) / VT) - 1), n: 1, iMax: 1 };
};

/** Reverse current of a Zener: 5 mA at exactly its breakdown voltage, rising steeply above it. */
const ZENER_IS = 0.005 / (Math.exp(0.1 / VT) - 1);

/** Current from anode to cathode and its slope, for a diode or LED (with the Zener breakdown when it has one). */
function diodeI(p: SimPart, v: number) {
  const m = diodeModel(p);
  const j = junction(v, m.is, m.n, m.iMax);
  if (!p.bv) return j;
  const z = junction(-v - p.bv + 0.1, ZENER_IS, 1, 1);
  return { i: j.i - z.i, g: j.g + z.g };
}

const NPN_IS = 1e-14;
const NPN_BR = 1;

/** Terminal currents into an NPN [B, C, E] and their derivatives by the terminal voltages (Ebers-Moll). */
function npn(vb: number, vc: number, ve: number, betaF: number) {
  const f = junction(vb - ve, NPN_IS, 1, 2);
  const r = junction(vb - vc, NPN_IS, 1, 2);
  // I_t = a_t · F + b_t · R, with F the forward and R the reverse junction current.
  const a = [1 / betaF, 1, -(1 + 1 / betaF)];
  const b = [1 / NPN_BR, -(1 + 1 / NPN_BR), 1];
  const dF = [f.g, 0, -f.g];
  const dR = [r.g, -r.g, 0];
  const I = a.map((at, t) => at * f.i + b[t] * r.i);
  const J = a.map((at, t) => dF.map((_, s) => at * dF[s] + b[t] * dR[s]));
  return { I, J };
}

/** Drain current of an n-channel MOSFET for vgs, vds ≥ 0, with a smooth turn-on so Newton converges. */
function nmosForward(vgs: number, vds: number, vth: number, kp: number) {
  const s = 0.05;
  const z = (vgs - vth) / s;
  const vov = z > 30 ? vgs - vth : s * Math.log1p(Math.exp(z));
  const dvov = 1 / (1 + Math.exp(-z));
  if (vds < vov) {
    const id = kp * (vov * vds - (vds * vds) / 2);
    return { id, dvgs: kp * vds * dvov, dvds: kp * (vov - vds) };
  }
  return { id: (kp / 2) * vov * vov, dvgs: kp * vov * dvov, dvds: 0 };
}

/** Terminal currents into an n-channel MOSFET [G, D, S]. It is symmetric: with vds below 0 drain and source swap roles. */
function nmos(vg: number, vd: number, vs: number, vth = NMOS_VTH, kp = NMOS_K) {
  let I: number;
  let dg: number;
  let dd: number;
  let ds: number;
  if (vd >= vs) {
    const h = nmosForward(vg - vs, vd - vs, vth, kp);
    I = h.id;
    dg = h.dvgs;
    dd = h.dvds;
    ds = -h.dvgs - h.dvds;
  } else {
    const h = nmosForward(vg - vd, vs - vd, vth, kp);
    I = -h.id;
    dg = -h.dvgs;
    ds = -h.dvds;
    dd = h.dvgs + h.dvds;
  }
  return {
    I: [0, I, -I],
    J: [
      [0, 0, 0],
      [dg, dd, ds],
      [-dg, -dd, -ds],
    ],
  };
}

/** Solves A·x = b in place by Gaussian elimination with partial pivoting. Returns null if A is singular. */
export function solveLinear(A: Float64Array, b: Float64Array, n: number): Float64Array | null {
  for (let col = 0; col < n; col++) {
    let piv = col;
    let best = Math.abs(A[col * n + col]);
    for (let r = col + 1; r < n; r++) {
      const v = Math.abs(A[r * n + col]);
      if (v > best) {
        best = v;
        piv = r;
      }
    }
    if (best < 1e-300) return null;
    if (piv !== col) {
      for (let k = 0; k < n; k++) {
        const t = A[col * n + k];
        A[col * n + k] = A[piv * n + k];
        A[piv * n + k] = t;
      }
      const t = b[col];
      b[col] = b[piv];
      b[piv] = t;
    }
    const d = A[col * n + col];
    for (let r = col + 1; r < n; r++) {
      const f = A[r * n + col] / d;
      if (f === 0) continue;
      for (let k = col; k < n; k++) A[r * n + k] -= f * A[col * n + k];
      b[r] -= f * b[col];
    }
  }
  const x = new Float64Array(n);
  for (let r = n - 1; r >= 0; r--) {
    let s = b[r];
    for (let k = r + 1; k < n; k++) s -= A[r * n + k] * x[k];
    x[r] = s / A[r * n + r];
  }
  return x;
}

const conductance = (p: SimPart) => {
  switch (p.kind) {
    case "wire":
      return 1 / WIRE_R;
    case "resistor":
      return 1 / Math.max(p.value, 1e-3);
    case "lamp":
      return 1 / LAMP_R;
    case "switch":
    case "button":
      return p.closed ? 1 / WIRE_R : OPEN_G;
    case "fuse":
      return p.broken ? OPEN_G : 1 / FUSE_R;
    case "ammeter":
      return 1 / AMMETER_R;
    case "voltmeter":
      return 1 / VOLTMETER_R;
    default:
      return 0;
  }
};

const isTransistorKind = (k: Kind) => k === "npn" || k === "nmos";

const isNonlinear = (p: SimPart) => !p.broken && (p.kind === "diode" || p.kind === "led" || p.kind === "npn" || p.kind === "nmos");

/** The voltage of a pulse or square source over one period: high for duty·T, then low. Mean value = what a PWM output averages to. */
export const pwmAverage = (p: Pick<SimPart, "value" | "wave" | "duty" | "offset">) => {
  const d = Math.max(0.01, Math.min(0.99, p.duty ?? 0.5));
  const off = p.offset ?? 0;
  if (p.wave === "pulse") return off + p.value * d;
  if (p.wave === "square") return off + p.value * (2 * d - 1);
  return off;
};

/**
 * Advances the circuit by dt seconds and returns the node voltages and the current in every part.
 * `state` carries the capacitor voltages, coil currents and the last node voltages; it is updated.
 * A step that does not settle (two transistors switching at the same instant) is done again as two
 * half steps, down to an eighth of dt, so a glitch never shows as a false current spike.
 */
export function simulate(parts: readonly SimPart[], state: SimState, dt: number, depth = 0): SimResult {
  const saved: SimState = { v: new Map(state.v), cap: new Map(state.cap), ind: new Map(state.ind), t: state.t };
  const r = step(parts, state, dt);
  if (r.converged || depth >= 3) return r;
  Object.assign(state, saved);
  simulate(parts, state, dt / 2, depth + 1);
  return simulate(parts, state, dt / 2, depth + 1);
}

function step(parts: readonly SimPart[], state: SimState, dt: number): SimResult {
  const index = new Map<string, number>();
  for (const p of parts) for (const k of p.nodes) if (!index.has(k)) index.set(k, index.size);
  const n = index.size;
  const x = new Float64Array(n);
  for (const [k, i] of index) x[i] = state.v.get(k) ?? 0;
  const nodeOf = (p: SimPart) => p.nodes.map((k) => index.get(k)!);
  const nonlinear = parts.some(isNonlinear);
  const A = new Float64Array(n * n);
  const b = new Float64Array(n);

  // Each group of connected nodes gets one reference node at 0 V: the minus terminal of a battery if it
  // has one. Without it the level of a group is only held by GMIN, and rounding noise makes it drift.
  const root = Array.from({ length: n }, (_, i) => i);
  const find = (i: number): number => (root[i] === i ? i : (root[i] = find(root[i])));
  for (const p of parts) {
    const t = nodeOf(p);
    for (let k = 1; k < t.length; k++) root[find(t[k])] = find(t[0]);
  }
  const reference = new Map<number, number>();
  for (const p of parts) if (p.kind === "battery" || p.kind === "ac" || p.kind === "isrc") reference.set(find(nodeOf(p)[0]), nodeOf(p)[0]);
  for (let i = 0; i < n; i++) if (!reference.has(find(i))) reference.set(find(i), i);
  // Backward Euler: sources take their value at the end of the step.
  const tNew = state.t + dt;

  const addG = (a: number, c: number, g: number) => {
    A[a * n + a] += g;
    A[c * n + c] += g;
    A[a * n + c] -= g;
    A[c * n + a] -= g;
  };
  // A device whose current into terminal t is I[t], linearised around the present voltages x.
  const addDevice = (t: number[], I: number[], J: number[][]) => {
    for (let r = 0; r < t.length; r++) {
      let lin = I[r];
      for (let s = 0; s < t.length; s++) {
        A[t[r] * n + t[s]] += J[r][s];
        lin -= J[r][s] * x[t[s]];
      }
      b[t[r]] -= lin;
    }
  };

  let converged = false;
  for (let iter = 0; iter < 120 && !converged; iter++) {
    A.fill(0);
    b.fill(0);
    for (let i = 0; i < n; i++) A[i * n + i] = GMIN;
    for (const r of reference.values()) A[r * n + r] += 1;
    for (const p of parts) {
      const t = nodeOf(p);
      const [a, c] = t;
      // A part that burned out is an open circuit (a fuse keeps its own handling below).
      if (p.broken && p.kind !== "fuse") {
        for (let k = 1; k < t.length; k++) addG(t[0], t[k], OPEN_G);
        continue;
      }
      switch (p.kind) {
        case "battery":
        case "ac": {
          // Norton form: the + terminal is b. A source of V/r in parallel with 1/r.
          const vs = sourceVoltage(p, tNew);
          const rs = sourceR(p);
          addG(a, c, 1 / rs);
          b[c] += vs / rs;
          b[a] -= vs / rs;
          break;
        }
        case "isrc": {
          // An ideal current source pushes `value` amperes out of terminal b; 1 GΩ across it keeps an open circuit finite.
          addG(a, c, 1e-9);
          b[c] += p.value;
          b[a] -= p.value;
          break;
        }
        case "capacitor": {
          const g = Math.max(p.value, 1e-12) / dt;
          const prev = state.cap.get(p.id) ?? 0;
          addG(a, c, g);
          b[a] += g * prev;
          b[c] -= g * prev;
          break;
        }
        case "inductor": {
          const g = dt / Math.max(p.value, 1e-6);
          const prev = state.ind.get(p.id) ?? 0;
          addG(a, c, g + 1 / COIL_LEAK_R);
          b[a] -= prev;
          b[c] += prev;
          break;
        }
        case "diode":
        case "led": {
          if (p.broken) {
            addG(a, c, OPEN_G);
            break;
          }
          const j = diodeI(p, x[a] - x[c]);
          addG(a, c, 1e-12);
          addDevice([a, c], [j.i, -j.i], [
            [j.g, -j.g],
            [-j.g, j.g],
          ]);
          break;
        }
        case "npn": {
          const d = npn(x[t[0]], x[t[1]], x[t[2]], Math.max(p.value, 1));
          addG(t[0], t[2], 1e-12);
          addG(t[0], t[1], 1e-12);
          addDevice(t, d.I, d.J);
          break;
        }
        case "nmos": {
          const d = nmos(x[t[0]], x[t[1]], x[t[2]], p.vth, p.k);
          addG(t[1], t[2], 1e-9);
          addDevice(t, d.I, d.J);
          break;
        }
        default:
          addG(a, c, conductance(p));
      }
    }
    const next = solveLinear(A, b, n);
    if (!next) break;
    let worst = 0;
    for (let i = 0; i < n; i++) worst = Math.max(worst, Math.abs(next[i] - x[i]) / (1e-6 + 1e-4 * Math.abs(next[i])));
    // Two transistors switching together (a multivibrator) can make plain Newton steps jump back and forth;
    // after 30 tries take shorter steps, which settles it.
    const damp = iter < 30 ? 1 : iter < 70 ? 0.5 : 0.25;
    if (damp === 1) x.set(next);
    else for (let i = 0; i < n; i++) x[i] += damp * (next[i] - x[i]);
    // As in SPICE: settled when every node moves less than 1 µV plus 0.01 % of its voltage. Nodes that hang
    // on picoampere leaks (the base of a transistor that is off) wobble by more than a nanovolt from rounding alone.
    converged = !nonlinear || worst < 1;
  }

  const v = new Map<string, number>();
  for (const [k, i] of index) v.set(k, x[i]);
  const out = new Map<string, Reading>();
  for (const p of parts) {
    const t = nodeOf(p);
    const vab = x[t[0]] - x[t[1]];
    let i = 0;
    let terms: number[] | undefined;
    if (p.broken && p.kind !== "fuse") {
      out.set(p.id, { i: 0, v: isTransistorKind(p.kind) ? x[t[1]] - x[t[2]] : vab, p: 0, terms: isTransistorKind(p.kind) ? [0, 0, 0] : undefined });
      if (p.kind === "capacitor") state.cap.set(p.id, vab);
      if (p.kind === "inductor") state.ind.set(p.id, 0);
      continue;
    }
    switch (p.kind) {
      case "battery":
      case "ac":
        i = (sourceVoltage(p, tNew) + vab) / sourceR(p);
        break;
      case "isrc":
        i = p.value - vab * 1e-9;
        break;
      case "capacitor": {
        i = (Math.max(p.value, 1e-12) / dt) * (vab - (state.cap.get(p.id) ?? 0));
        state.cap.set(p.id, vab);
        break;
      }
      case "inductor": {
        const iL = (state.ind.get(p.id) ?? 0) + (dt / Math.max(p.value, 1e-6)) * vab;
        state.ind.set(p.id, iL);
        i = iL + vab / COIL_LEAK_R;
        break;
      }
      case "diode":
      case "led": {
        if (p.broken) break;
        i = diodeI(p, vab).i;
        break;
      }
      case "npn": {
        terms = npn(x[t[0]], x[t[1]], x[t[2]], Math.max(p.value, 1)).I;
        i = terms[1];
        break;
      }
      case "nmos": {
        terms = nmos(x[t[0]], x[t[1]], x[t[2]], p.vth, p.k).I;
        i = terms[1];
        break;
      }
      default:
        i = conductance(p) * vab;
    }
    const vOut = p.kind === "npn" || p.kind === "nmos" ? x[t[1]] - x[t[2]] : vab;
    const power = terms ? terms.reduce((s, it, k) => s + it * x[t[k]], 0) : vab * i;
    out.set(p.id, { i, v: vOut, p: power, terms });
  }
  state.v = v;
  state.t = tNew;
  return { v, parts: out, converged };
}
