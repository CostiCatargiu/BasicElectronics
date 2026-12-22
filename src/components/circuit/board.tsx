"use client";

import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { useStartPaused } from "@/lib/motion";
import { pathLength, pointAt, useOnScreen, type Pt } from "./flow";
import { AcSource, Battery, Capacitor, CurrentSource, Diode, Fuse, Inductor, Junction, Lamp, Led, Meter, Nmos, Npn, PushButton, Resistor, Switch, Wire } from "./parts";
import { burns, catalogItem, ratingsOf } from "./catalog";
import { TagLayer, tagSize, type Box, type TagSpec } from "./tags";
import { eng } from "./physics";
import { LAMP_POWER, LED_COLORS, newState, simulate, topFrequency, type Kind, type LedColor, type SimPart, type SimResult, type Wave } from "./solver";

// A circuit on a grid. Two-terminal parts sit on one grid edge between two neighbouring points.
// A transistor sits on a grid point: base or gate on the left, collector or drain above, emitter or
// source below; it blocks the four edges around that point.

export type GridPt = readonly [number, number];

export type BoardPart = {
  id: string;
  kind: Kind;
  /** First terminal, or the centre of a transistor. */
  a: GridPt;
  /** Second terminal. A source's + is b, a diode conducts from a to b. Unused for transistors. */
  b: GridPt;
  value: number;
  /** Frequency of an AC source, Hz. */
  freq?: number;
  /** Waveform of an AC source; sine when not set. */
  wave?: Wave;
  /** Square and pulse (PWM) waves: the fraction of the period the output is high. */
  duty?: number;
  /** DC offset of an AC source, V. */
  offset?: number;
  /** AM and FM: frequency of the modulating sine (Hz) and the modulation depth m or index β. */
  modFreq?: number;
  modIndex?: number;
  /** Internal resistance of a source, Ω. */
  rint?: number;
  /** Catalog code of the real part (see catalog.ts); its ratings drive the warnings. */
  model?: string;
  /** Model parameters copied from the catalog: forward voltage, Zener voltage, MOSFET threshold and k. */
  vf?: number;
  bv?: number;
  vth?: number;
  k?: number;
  closed?: boolean;
  led?: LedColor;
};

export const CELL = 70;
export const MARGIN = 35;
/** The grid is larger than the default view; zoom out or pan to use all of it. */
export const COLS = 24;
export const ROWS = 15;
export const BOARD_W = 2 * MARGIN + (COLS - 1) * CELL;
export const BOARD_H = 2 * MARGIN + (ROWS - 1) * CELL;
/** The part of the board shown at first: 14 × 9 cells, where all the examples sit. */
export const VIEW_W = 2 * MARGIN + 13 * CELL;
export const VIEW_H = 2 * MARGIN + 8 * CELL;

export const px = (g: GridPt): Pt => [MARGIN + g[0] * CELL, MARGIN + g[1] * CELL];
export const keyOf = (g: GridPt) => `${g[0]},${g[1]}`;
export const isTransistor = (k: Kind) => k === "npn" || k === "nmos";
export const isSource = (k: Kind) => k === "battery" || k === "ac" || k === "isrc";
export const edgeKey = (a: GridPt, b: GridPt) => {
  const ka = keyOf(a);
  const kb = keyOf(b);
  return ka < kb ? `${ka}|${kb}` : `${kb}|${ka}`;
};

export const DEFAULT_VALUE: Record<Kind, number> = {
  wire: 0,
  battery: 9,
  ac: 10,
  resistor: 1000,
  lamp: 0,
  switch: 0,
  button: 0,
  fuse: 0.5,
  capacitor: 470e-6,
  inductor: 1,
  diode: 0,
  led: 0,
  npn: 100,
  nmos: 0,
  isrc: 0.01,
  ammeter: 0,
  voltmeter: 0,
};

/** An LED burns out above this current. */
export const LED_MAX = 0.04;
/** A common small resistor is rated a quarter of a watt. */
export const RESISTOR_RATING = 0.25;
/** Above this source current the board warns about a short circuit. */
export const SHORT_CURRENT = 2;

export function terminals(p: BoardPart): GridPt[] {
  if (isTransistor(p.kind)) {
    const [c, r] = p.a;
    return [
      [c - 1, r],
      [c, r - 1],
      [c, r + 1],
    ];
  }
  return [p.a, p.b];
}

/** The grid edges a part covers. */
export function edgesOf(p: BoardPart): string[] {
  if (!isTransistor(p.kind)) return [edgeKey(p.a, p.b)];
  const [c, r] = p.a;
  return [edgeKey([c - 1, r], [c, r]), edgeKey([c, r - 1], [c, r]), edgeKey([c, r], [c, r + 1]), edgeKey([c, r], [c + 1, r])];
}

export const toSim = (parts: readonly BoardPart[], broken: ReadonlySet<string>): SimPart[] =>
  parts.map((p) => ({
    id: p.id,
    kind: p.kind,
    nodes: terminals(p).map(keyOf),
    value: p.value,
    freq: p.freq,
    wave: p.wave,
    duty: p.duty,
    offset: p.offset,
    modFreq: p.modFreq,
    modIndex: p.modIndex,
    rint: p.rint,
    vf: p.vf,
    bv: p.bv,
    vth: p.vth,
    k: p.k,
    closed: p.closed,
    led: p.led,
    broken: broken.has(p.id),
  }));

/**
 * Speed of the charges in px per second. Currents span nine decades, so the speed follows the logarithm.
 * The playground scales it further with its "charge animation" setting.
 */
export function flowSpeed(i: number) {
  const m = Math.abs(i);
  if (!Number.isFinite(m) || m < 1e-7) return 0;
  const k = Math.min(1, (Math.log10(m) + 7) / 7);
  return Math.sign(i) * (8 + 92 * k);
}

type FlowPath = { points: Pt[]; current: (r: SimResult) => number };

/** The lines charges move along inside a part, each with the current that flows along it. */
function flowPaths(p: BoardPart): FlowPath[] {
  const reading = (r: SimResult) => r.parts.get(p.id);
  if (p.kind === "npn") {
    const [x, y] = px(p.a);
    return [
      { points: [[x - CELL, y], [x - 8, y]], current: (r) => reading(r)?.terms?.[0] ?? 0 },
      { points: [[x, y - CELL], [x, y - 16], [x - 8, y - 6]], current: (r) => reading(r)?.terms?.[1] ?? 0 },
      { points: [[x - 8, y + 6], [x, y + 16], [x, y + CELL]], current: (r) => -(reading(r)?.terms?.[2] ?? 0) },
    ];
  }
  if (p.kind === "nmos") {
    const [x, y] = px(p.a);
    return [
      {
        points: [[x, y - CELL], [x, y - 10], [x - 6, y - 10], [x - 6, y + 10], [x, y + 10], [x, y + CELL]],
        current: (r) => reading(r)?.terms?.[1] ?? 0,
      },
    ];
  }
  const A = px(p.a);
  const B = px(p.b);
  const current = (r: SimResult) => reading(r)?.i ?? 0;
  if (p.kind === "capacitor") {
    // Charges pile up on the plates; none cross the gap.
    const dx = (B[0] - A[0]) / CELL;
    const dy = (B[1] - A[1]) / CELL;
    const g = CELL / 2 - 7;
    return [
      { points: [A, [A[0] + dx * g, A[1] + dy * g]], current },
      { points: [[B[0] - dx * g, B[1] - dy * g], B], current },
    ];
  }
  return [{ points: [A, B], current }];
}

/** One oscilloscope sample: the time and the value of every channel (NaN if its part is gone). */
export type Sample = { t: number; y: number[] };

/** An oscilloscope channel: the voltage across a part, or the current through it. */
export type ScopeChannel = { id: string; q: "v" | "i" };

/**
 * A part in an AC circuit, measured over whole periods of the slowest source (at least half a second of circuit
 * time): the RMS and the extremes of its voltage and current, and its average power. Instantaneous values change
 * too fast to be read; these hold still while the circuit does.
 */
export type PartStats = { vRms: number; vMin: number; vMax: number; iRms: number; iMin: number; iMax: number; pAvg: number; periods: number };
type Acc = { v2: number; i2: number; p: number; vMin: number; vMax: number; iMin: number; iMax: number };

type Frame = {
  result: SimResult | null;
  phases: Record<string, number>;
  time: number;
  trace: Sample[];
  heat?: Record<string, number>;
  snap?: SimResult | null;
  stats?: ReadonlyMap<string, PartStats> | null;
};

/** The frequency whose period every signal of the circuit repeats with: the slowest source (the message of AM and FM). */
function slowestFrequency(parts: readonly BoardPart[]) {
  let f = Infinity;
  for (const p of parts)
    if (p.kind === "ac") f = Math.min(f, p.wave === "am" || p.wave === "fm" ? (p.modFreq ?? p.freq ?? 1) : (p.freq ?? 1));
  return Number.isFinite(f) && f > 0 ? f : 0;
}

/** The frequency that sets the period of a circuit: that of its first AC source, 0 without one. */
function acFrequency(parts: readonly BoardPart[]) {
  const ac = parts.find((p) => p.kind === "ac");
  return ac ? (ac.freq ?? 1) : 0;
}

/**
 * Parts that break when overloaded: an LED above 40 mA (or twice its catalog rating), a fuse above its
 * rated current, and a part with a catalog model at twice its maximum power or current.
 */
function overloaded(p: BoardPart, result: SimResult, heat?: number) {
  const r = result.parts.get(p.id);
  const i = Math.abs(r?.i ?? 0);
  if (p.kind === "fuse") return i > p.value;
  if (p.kind === "led" && !p.model) return i > LED_MAX;
  return !!r && burns(p, r, heat);
}

/**
 * Runs the circuit while it is on screen and not paused. Simulated time runs at `speed` times real
 * time, in steps of at most 4 ms (shorter with an AC source: 40 steps per period). LEDs and fuses
 * that get too much current break until `reset` or `repair`. The oscilloscope `channels` are recorded
 * over the last `span` simulated seconds.
 *
 * `anim` (0 to 1) sets how fast the charges move on screen; they also slow down with the simulation
 * speed, so slow motion looks slow. 0 stops them.
 *
 * `snapAt` (a fraction of the period, 0 to 1) keeps, in `snap`, the state of an AC circuit at that same moment
 * of every period: the simulation steps exactly to it. Once the circuit has settled the values repeat from one
 * period to the next, so a calculation shown from them stays still while the charges keep moving.
 */
export function useCircuit(
  parts: readonly BoardPart[],
  {
    speed,
    paused,
    ref,
    channels = [],
    span = 5,
    anim = 0.45,
    snapAt = null,
  }: { speed: number; paused: boolean; ref: RefObject<Element | null>; channels?: ScopeChannel[]; span?: number; anim?: number; snapAt?: number | null },
) {
  const visible = useOnScreen(ref);
  const startPaused = useStartPaused();
  const running = visible && !paused && !startPaused;
  const [frame, setFrame] = useState<Frame>({ result: null, phases: {}, time: 0, trace: [] });
  const [broken, setBroken] = useState<ReadonlySet<string>>(() => new Set());
  const sim = useRef(newState());
  const phases = useRef<Record<string, number>>({});
  const trace = useRef<Sample[]>([]);
  // Until this moment (performance.now), an AC circuit that starts running is first settled at its operating point.
  const settleUntil = useRef(Number.POSITIVE_INFINITY);
  const live = useRef({ parts, broken, speed, channels, span, anim, snapAt });
  useEffect(() => {
    live.current = { parts, broken, speed, channels, span, anim, snapAt };
  });
  // A moment taken from another circuit, or at another point of the period, no longer applies.
  const snap = useRef<SimResult | null>(null);
  useEffect(() => {
    snap.current = null;
  }, [parts, broken, snapAt]);
  const channelKey = channels.map((c) => `${c.id}:${c.q}`).join("|");
  useEffect(() => {
    trace.current = [];
  }, [channelKey, span]);

  const record = (result: SimResult) => {
    const { channels: chs, span: window } = live.current;
    if (!chs.length) return;
    const t = sim.current.t;
    const list = trace.current;
    const last = list[list.length - 1];
    if (last && t - last.t < window / 600) return;
    // A source is measured plus against minus, as a real probe would show it (its reading is minus against plus).
    const flip = (id: string) => (live.current.parts.some((p) => p.id === id && isSource(p.kind)) ? -1 : 1);
    list.push({ t, y: chs.map((c) => (result.parts.get(c.id)?.[c.q] ?? NaN) * (c.q === "v" ? flip(c.id) : 1)) });
    // Two windows are kept, so the trigger can centre a rising edge with a full window around it.
    while (list.length && list[0].t < t - window * 2) list.shift();
  };

  // Effective values over whole periods: summed step by step, published when a window of whole periods is complete.
  const acc = useRef<{ t0: number; len: number; periods: number; parts: readonly BoardPart[]; m: Map<string, Acc> } | null>(null);
  const acStats = useRef<ReadonlyMap<string, PartStats> | null>(null);
  const gather = (result: SimResult, dt: number) => {
    const list = live.current.parts;
    const f = slowestFrequency(list);
    if (!f) {
      acc.current = null;
      acStats.current = null;
      return;
    }
    const periods = Math.max(1, Math.ceil(0.5 * f));
    const len = periods / f;
    let a = acc.current;
    if (!a || a.parts !== list || a.len !== len) {
      // Another circuit: its earlier numbers no longer apply.
      if (a && a.parts !== list) acStats.current = null;
      a = acc.current = { t0: sim.current.t - dt, len, periods, parts: list, m: new Map() };
    }
    for (const p of list) {
      if (p.kind === "wire") continue;
      const r = result.parts.get(p.id);
      if (!r) continue;
      const e = a.m.get(p.id) ?? { v2: 0, i2: 0, p: 0, vMin: Infinity, vMax: -Infinity, iMin: Infinity, iMax: -Infinity };
      e.v2 += r.v * r.v * dt;
      e.i2 += r.i * r.i * dt;
      e.p += r.p * dt;
      e.vMin = Math.min(e.vMin, r.v);
      e.vMax = Math.max(e.vMax, r.v);
      e.iMin = Math.min(e.iMin, r.i);
      e.iMax = Math.max(e.iMax, r.i);
      a.m.set(p.id, e);
    }
    const T = sim.current.t - a.t0;
    if (T >= a.len - 1e-12) {
      const out = new Map<string, PartStats>();
      for (const [id, e] of a.m)
        out.set(id, { vRms: Math.sqrt(e.v2 / T), iRms: Math.sqrt(e.i2 / T), pAvg: e.p / T, vMin: e.vMin, vMax: e.vMax, iMin: e.iMin, iMax: e.iMax, periods: a.periods });
      acStats.current = out;
      acc.current = { t0: sim.current.t, len: a.len, periods: a.periods, parts: list, m: new Map() };
    }
  };

  // The power of each part averaged over about half a second of real time: a part heats up and cools down slowly.
  const heat = useRef<Record<string, number>>({});
  const warm = (result: SimResult, list: readonly BoardPart[], real: number) => {
    const k = Math.min(1, real / 0.5);
    for (const p of list) {
      const pw = Math.abs(result.parts.get(p.id)?.p ?? 0);
      heat.current[p.id] = (heat.current[p.id] ?? 0) + (pw - (heat.current[p.id] ?? 0)) * k;
    }
  };

  const burn = (result: SimResult, list: readonly BoardPart[], gone: ReadonlySet<string>, useHeat = false) => {
    // A step that did not settle can show a false spike; it must not burn anything.
    if (!result.converged) return;
    const fresh = list.filter((p) => !gone.has(p.id) && overloaded(p, result, useHeat ? heat.current[p.id] : undefined));
    if (fresh.length) setBroken((s) => new Set([...s, ...fresh.map((p) => p.id)]));
  };

  useEffect(() => {
    if (!running) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const real = Math.max(0, Math.min(0.05, (now - last) / 1000));
      last = now;
      const { parts: list, broken: gone, speed: k, anim: a, snapAt: at } = live.current;
      const snapF = at === null ? 0 : acFrequency(list);
      const simParts = toSim(list, gone);
      // A circuit with an AC source starts from its DC operating point, as a SPICE transient does:
      // the coupling and smoothing capacitors are already charged, so the waveform shows at once.
      // This happens once after each restart, for the first circuit with an AC source that runs
      // within 1.5 s (a circuit opened from a link replaces the default one a moment after the start).
      if (performance.now() < settleUntil.current && simParts.some((p) => p.kind === "ac")) {
        const still = simParts.map((p) => (p.kind === "ac" ? { ...p, value: 0 } : p));
        for (let s = 0; s < 40; s++) simulate(still, sim.current, 0.25);
        sim.current.t = 0;
        trace.current = [];
        settleUntil.current = 0;
      }
      const total = real * k;
      // 40 steps per period of the fastest source, 100 for a wave with corners (square, pulse, triangle, sawtooth).
      const perPeriod = (p: BoardPart) => topFrequency(p) * (p.wave && p.wave !== "sine" && p.wave !== "am" && p.wave !== "fm" ? 100 / 40 : 1);
      const fastest = Math.max(0, ...list.filter((p) => p.kind === "ac").map(perPeriod));
      const hMax = fastest > 0 ? Math.min(0.004, 1 / (40 * fastest)) : 0.004;
      const steps = Math.max(1, Math.min(160, Math.ceil(total / hMax)));
      let result: SimResult | null = null;
      // At high speeds the steps get long and many; stop after 12 ms of work so the page stays smooth.
      // The simulation then runs a little slower than asked rather than freezing the page.
      const budget = performance.now() + 12;
      if (simParts.length)
        for (let s = 0; s < steps; s++) {
          let dt = Math.max(total / steps, 1e-9);
          if (snapF > 0 && at !== null) {
            // The next time the period reaches `at`; when it falls inside this step, the step is split there.
            const t0 = sim.current.t;
            const d1 = (Math.floor(t0 * snapF - at) + 1 + at) / snapF - t0;
            if (d1 > 1e-9 && d1 <= dt) {
              const r1 = simulate(simParts, sim.current, d1);
              record(r1);
              gather(r1, d1);
              if (r1.converged) snap.current = r1;
              result = r1;
              dt -= d1;
              if (dt < 1e-9) continue;
            }
          }
          result = simulate(simParts, sim.current, dt);
          record(result);
          gather(result, dt);
          if (performance.now() > budget) break;
        }
      if (result) {
        // The charges follow the simulation speed. Slow motion slows them by the square root (1/100 is still visible);
        // faster than real time speeds them up by k^0.36 (10× → 2.3×, 100× → 5×, 1000× → 12×). On screen a charge moves at most
        // 9 px per frame, less than half the 22 px between two charges, so it never seems to run backwards.
        const motion = a * (k < 1 ? Math.sqrt(Math.max(0.01, k)) : Math.min(12, Math.pow(k, 0.36)));
        const maxStep = 9 * 60 * real;
        for (const p of list) {
          flowPaths(p).forEach((f, i) => {
            const key = `${p.id}:${i}`;
            const step = flowSpeed(f.current(result)) * real * motion;
            phases.current[key] = (phases.current[key] ?? 0) + Math.max(-maxStep, Math.min(maxStep, step));
          });
        }
        warm(result, list, real);
        burn(result, list, gone, true);
      }
      setFrame({ result, phases: { ...phases.current }, time: sim.current.t, trace: [...trace.current], heat: { ...heat.current }, snap: snap.current, stats: acStats.current });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running]);

  // While paused, a change to the circuit still updates the readings. The tiny step keeps the
  // capacitor voltages, coil currents and the AC phase where they were.
  useEffect(() => {
    if (running) return;
    const simParts = toSim(parts, broken);
    const result = simParts.length ? simulate(simParts, sim.current, 1e-7) : null;
    if (result) burn(result, parts, broken);
    setFrame({ result, phases: { ...phases.current }, time: sim.current.t, trace: [...trace.current], snap: snap.current, stats: acc.current?.parts === parts ? acStats.current : null });
  }, [parts, broken, running]);

  const reset = () => {
    sim.current = newState();
    settleUntil.current = performance.now() + 1500;
    phases.current = {};
    heat.current = {};
    trace.current = [];
    snap.current = null;
    acc.current = null;
    acStats.current = null;
    setBroken(new Set());
    setFrame({ result: null, phases: {}, time: 0, trace: [] });
  };
  const repair = (id: string) =>
    setBroken((s) => {
      const next = new Set(s);
      next.delete(id);
      return next;
    });

  return { ...frame, heat: frame.heat, snap: frame.snap ?? null, stats: frame.stats ?? null, broken, running, reset, repair };
}

/**
 * The value as it was at most `ms` ago: readings that change every frame (an AC circuit) become readable.
 * A new `reset` (another part selected, the circuit edited) shows the latest value at once.
 */
export function useHeld<T>(value: T, ms: number, reset: unknown): T {
  const [held, setHeld] = useState(value);
  const latest = useRef(value);
  useEffect(() => {
    latest.current = value;
  });
  useEffect(() => {
    setHeld(latest.current);
    const id = setInterval(() => setHeld(latest.current), ms);
    return () => clearInterval(id);
  }, [ms, reset]);
  return held;
}

const PREFIX: Record<Kind, string> = {
  wire: "",
  battery: "V",
  ac: "V",
  resistor: "R",
  lamp: "X",
  switch: "S",
  button: "S",
  fuse: "F",
  capacitor: "C",
  inductor: "L",
  diode: "D",
  led: "D",
  npn: "Q",
  nmos: "Q",
  isrc: "I",
  ammeter: "A",
  voltmeter: "VM",
};

/** Names such as R1, C2, Q1, numbered by kind in the order the parts were placed. */
export function partNames(parts: readonly BoardPart[]) {
  const count: Record<string, number> = {};
  const names: Record<string, string> = {};
  for (const p of parts) {
    if (p.kind === "wire") continue;
    const pre = PREFIX[p.kind];
    count[pre] = (count[pre] ?? 0) + 1;
    names[p.id] = `${pre}${count[pre]}`;
  }
  return names;
}

export const WAVE_MARK: Record<Wave, string> = { sine: "", square: "⊓ ", triangle: "⋀ ", sawtooth: "⩘ ", pulse: "PWM ", am: "AM ", fm: "FM " };

export function valueText(p: BoardPart): string | undefined {
  const code = p.model ? catalogItem(p.model)?.code : undefined;
  if (code) return code;
  switch (p.kind) {
    case "battery":
      return `${Number(p.value.toFixed(2))} V`;
    case "isrc":
      return eng(p.value, "A");
    case "ac": {
      const duty = p.wave === "square" || p.wave === "pulse" ? ` ${Math.round(100 * (p.duty ?? 0.5))} %` : "";
      return `${WAVE_MARK[p.wave ?? "sine"]}${Number(p.value.toFixed(2))} V · ${eng(p.freq ?? 1, "Hz")}${duty}`;
    }
    case "resistor":
      return eng(p.value, "Ω");
    case "capacitor":
      return eng(p.value, "F");
    case "inductor":
      return eng(p.value, "H");
    case "lamp":
      return "6 V 0.5 W";
    case "fuse":
      return eng(p.value, "A");
    case "npn":
      return `β ${p.value}`;
    default:
      return undefined;
  }
}

const SELECT = "#22d3ee";

/** The unit vector perpendicular to a polyline at distance d along it (to shift a row of dots sideways). */
function normalAt(points: readonly Pt[], d: number): Pt {
  const total = pathLength(points);
  let rest = total ? ((d % total) + total) % total : 0;
  for (let i = 1; i < points.length; i++) {
    const dx = points[i][0] - points[i - 1][0];
    const dy = points[i][1] - points[i - 1][1];
    const seg = Math.hypot(dx, dy);
    if (rest <= seg && seg > 0) return [-dy / seg, dx / seg];
    rest -= seg;
  }
  return [0, 0];
}

/** Blue at the lowest node voltage, red at the highest. */
function voltageColor(v: number, lo: number, hi: number) {
  const k = hi - lo > 1e-6 ? Math.max(0, Math.min(1, (v - lo) / (hi - lo))) : 0;
  return `hsl(${Math.round(220 - 220 * k)} 85% 58%)`;
}

/**
 * Draws the parts, the moving charges and the junction dots. Put it inside an <svg>.
 * `electrons` shows electrons (blue, moving against the conventional current) instead;
 * `voltages` colours every wire by its voltage.
 */
export function BoardParts({
  parts,
  result,
  phases,
  broken,
  electrons = false,
  showCurrents = false,
  voltages = false,
  selected,
  probes = [],
  names,
  tagNodes = false,
  nets,
  showNodes = false,
  hideCharges = false,
  alerts,
  colorNets = false,
  underlay,
  overlayArt,
  extraTags = [],
  extraObstacles = [],
  textScale = 1,
  labelResult,
  rms,
}: {
  parts: readonly BoardPart[];
  result: SimResult | null;
  phases: Record<string, number>;
  broken: ReadonlySet<string>;
  /**
   * What the moving dots show: false or "charges" = conventional current (yellow, + to −); true or
   * "electrons" = electrons (blue, − to +); "both" = the two side by side, so the opposite directions can be compared.
   */
  electrons?: boolean | "charges" | "electrons" | "both";
  showCurrents?: boolean;
  voltages?: boolean;
  selected?: string | null;
  /** The oscilloscope probes, drawn on the parts they measure in the colour of their channel. */
  probes?: readonly BoardProbe[];
  names?: Record<string, string>;
  /** Show the node voltages at the terminals of the selected part, and colour the wires of those nodes. */
  tagNodes?: boolean;
  /** Node names (N0, N1, …) for those tags. */
  nets?: Map<string, string>;
  /** Write the name of every node on the board. */
  showNodes?: boolean;
  /** Hide the moving charges (the charge animation is switched off). */
  hideCharges?: boolean;
  /** Parts above a rating (amber ring) or in danger (red ring). */
  alerts?: ReadonlyMap<string, "warn" | "bad">;
  /** Colour every wire by its node (without writing the node names). */
  colorNets?: boolean;
  /** Drawn under the parts (the mesh loops of an analysis). */
  underlay?: ReactNode;
  /** Drawn over the parts (the branch-current arrows and node marks of an analysis). */
  overlayArt?: ReactNode;
  /** More labels, placed together with the board's own so none covers another. */
  extraTags?: readonly TagSpec[];
  /** Places labels must keep clear of, besides the parts (the arrows of an analysis). */
  extraObstacles?: readonly Box[];
  /**
   * Size of the written labels (part names, values, node tags) relative to the default. A small view of a
   * whole circuit is shrunk by the browser, so it uses a larger value to keep the text readable.
   */
  textScale?: number;
  /** The values the node labels show, when they differ from the live `result` (one fixed moment of an AC period). */
  labelResult?: SimResult | null;
  /** In an AC circuit, the RMS values over whole periods: the meters and the current labels show them. */
  rms?: ReadonlyMap<string, PartStats> | null;
}) {
  const sel = selected ? parts.find((p) => p.id === selected) : undefined;
  // The nodes of the selected part: their wires glow in the node's colour, the same colour as in the formulas.
  const focusNets = new Set(tagNodes && sel && nets ? terminals(sel).map((t) => nets.get(keyOf(t)) ?? "") : []);
  const degree = new Map<string, number>();
  for (const p of parts) for (const t of terminals(p)) degree.set(keyOf(t), (degree.get(keyOf(t)) ?? 0) + 1);
  const mode = electrons === true ? "electrons" : electrons === false || electrons === undefined ? "charges" : electrons;
  // Each row of dots: its colour, which way it moves (+1 with the conventional current), and a sideways shift.
  const rows: { color: string; sign: 1 | -1; shift: number; r: number }[] =
    mode === "both"
      ? [
          { color: "#fbbf24", sign: 1, shift: -4, r: 2.8 },
          { color: "#60a5fa", sign: -1, shift: 4, r: 2.8 },
        ]
      : [{ color: mode === "electrons" ? "#60a5fa" : "#fbbf24", sign: mode === "electrons" ? -1 : 1, shift: 0, r: 3 }];
  const nodeV = result?.v;
  const tagV = (labelResult ?? result)?.v;
  let lo = Infinity;
  let hi = -Infinity;
  if (voltages && nodeV)
    for (const v of nodeV.values()) {
      lo = Math.min(lo, v);
      hi = Math.max(hi, v);
    }

  return (
    <g>
      {(showNodes || colorNets) && nets && <NodeNets parts={parts} nets={nets} focus={focusNets} />}
      {underlay}
      {nets &&
        !showNodes &&
        focusNets.size > 0 &&
        parts
          .filter((p) => p.kind === "wire" && focusNets.has(nets.get(keyOf(p.a)) ?? ""))
          .map((p) => {
            const [x1, y1] = px(p.a);
            const [x2, y2] = px(p.b);
            return <line key={`glow-${p.id}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={nodeColor(nets.get(keyOf(p.a)) ?? "")} strokeWidth={9} strokeLinecap="round" opacity={0.45} />;
          })}
      {parts.map((p) => {
        const r = result?.parts.get(p.id);
        const color = p.id === selected ? SELECT : undefined;
        const label = names?.[p.id];
        const value = valueText(p);
        const A = px(p.a);
        const B = px(p.b);
        const vertical = A[0] === B[0];
        const common = { a: A, b: B, label, value, color, labelSide: vertical ? ("right" as const) : ("above" as const), ts: textScale };
        const mid: Pt = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
        let body: ReactNode;
        switch (p.kind) {
          case "wire": {
            const wc = voltages && nodeV ? voltageColor(nodeV.get(keyOf(p.a)) ?? 0, lo, hi) : undefined;
            body = <Wire points={[A, B]} color={color ?? wc} />;
            break;
          }
          case "battery":
          case "ac": {
            const short = Math.abs(r?.i ?? 0) > SHORT_CURRENT;
            const Sym = p.kind === "ac" ? AcSource : Battery;
            body = (
              <>
                {short && <circle cx={mid[0]} cy={mid[1]} r={26} fill="#f87171" opacity={0.35} />}
                <Sym {...common} color={short ? "#f87171" : color} wave={p.wave} />
                <text x={B[0] + (vertical ? -14 : -8)} y={B[1] + (vertical ? 6 : -10)} fontSize={14 * textScale} fontWeight={800} fill="#f87171" textAnchor="middle">
                  +
                </text>
              </>
            );
            break;
          }
          case "isrc":
            body = <CurrentSource {...common} />;
            break;
          case "resistor": {
            // The glow starts at half the rating and is full at the rating.
            const heat = Math.max(0, Math.min(1, (2 * (r?.p ?? 0)) / (ratingsOf(p).pmax ?? RESISTOR_RATING) - 1));
            body = (
              <>
                {heat > 0.05 && <circle cx={mid[0]} cy={mid[1]} r={24} fill="#f87171" opacity={0.45 * heat} />}
                <Resistor {...common} />
              </>
            );
            break;
          }
          case "lamp":
            body = <Lamp {...common} brightness={(r?.p ?? 0) / LAMP_POWER} />;
            break;
          case "switch":
            body = <Switch {...common} closed={!!p.closed} />;
            break;
          case "button":
            body = <PushButton {...common} pressed={!!p.closed} />;
            break;
          case "fuse":
            body = <Fuse {...common} blown={broken.has(p.id)} />;
            break;
          case "capacitor":
            body = <Capacitor {...common} />;
            break;
          case "inductor":
            body = <Inductor {...common} />;
            break;
          case "diode":
            body = <Diode {...common} on={(r?.i ?? 0) > 1e-4} />;
            break;
          case "led": {
            const c = LED_COLORS[p.led ?? "red"];
            body = <Led {...common} glow={c.glow} light={broken.has(p.id) ? 0 : (r?.i ?? 0) / 0.02} broken={broken.has(p.id)} />;
            break;
          }
          case "ammeter":
          case "voltmeter": {
            // In an AC circuit a meter reads the RMS value, as a multimeter set to AC does ("~").
            const ms = rms?.get(p.id);
            const lr = (labelResult ?? result)?.parts.get(p.id);
            const reading = ms ? `~ ${p.kind === "ammeter" ? eng(ms.iRms, "A") : eng(ms.vRms, "V")}` : p.kind === "ammeter" ? eng(lr?.i ?? 0, "A") : eng(lr?.v ?? 0, "V");
            const bx = vertical ? mid[0] - 92 : mid[0] - 38;
            const by = vertical ? mid[1] - 12 : mid[1] + 20;
            body = (
              <>
                <Meter {...common} value={undefined} letter={p.kind === "ammeter" ? "A" : "V"} />
                <rect x={bx} y={by} width={76} height={22} rx={5} fill="var(--panel)" stroke="#22d3ee" strokeWidth={1.2} />
                <text x={bx + 38} y={by + 15} textAnchor="middle" fontSize={12} fontWeight={700} fontFamily="var(--font-geist-mono), monospace" fill="#22d3ee">
                  {reading}
                </text>
              </>
            );
            break;
          }
          case "npn":
            body = <Npn at={A} size={CELL} label={label} value={value} color={color} ts={textScale} />;
            break;
          case "nmos":
            body = <Nmos at={A} size={CELL} label={label} value={value} color={color} ts={textScale} />;
            break;
        }
        const currentLabel =
          showCurrents && r && p.kind !== "wire" && p.kind !== "ammeter" && p.kind !== "voltmeter" ? (
            <text
              x={isTransistor(p.kind) ? A[0] + 22 : vertical ? A[0] - 30 : mid[0]}
              y={isTransistor(p.kind) ? A[1] + 30 : vertical ? mid[1] + 4 : A[1] + 34}
              fontSize={12}
              fontWeight={700}
              fill="#fbbf24"
              textAnchor={isTransistor(p.kind) ? "start" : vertical ? "end" : "middle"}
            >
              {rms?.get(p.id) ? `~ ${eng(rms.get(p.id)!.iRms, "A")}` : eng(Math.abs((labelResult ?? result)?.parts.get(p.id)?.i ?? r.i), "A")}
            </text>
          ) : null;
        const alert = alerts?.get(p.id);
        const ringAt: Pt = isTransistor(p.kind) ? A : mid;
        return (
          <g key={p.id}>
            {alert && (
              <g pointerEvents="none">
                <circle cx={ringAt[0]} cy={ringAt[1]} r={30} fill={alert === "bad" ? "#f87171" : "#fbbf24"} opacity={0.16} />
                <circle cx={ringAt[0]} cy={ringAt[1]} r={30} fill="none" stroke={alert === "bad" ? "#f87171" : "#fbbf24"} strokeWidth={2.4} strokeDasharray="7 5">
                  <animate attributeName="r" values="27;33;27" dur="1.2s" repeatCount="indefinite" />
                </circle>
                <text x={ringAt[0] + 22} y={ringAt[1] - 20} fontSize={18} fontWeight={900} fill={alert === "bad" ? "#f87171" : "#fbbf24"}>
                  ⚠
                </text>
              </g>
            )}
            {body}
            {currentLabel}
          </g>
        );
      })}
      <g pointerEvents="none" aria-hidden>
        {result &&
          !hideCharges &&
          parts.map((p) =>
            flowPaths(p).map((f, i) => {
              const i0 = f.current(result);
              if (flowSpeed(i0) === 0) return null;
              const total = pathLength(f.points);
              const n = Math.max(1, Math.round(total / 22));
              const gap = total / n;
              const base = phases[`${p.id}:${i}`] ?? 0;
              return (
                <g key={`${p.id}:${i}`}>
                  {rows.map((row, ri) =>
                    Array.from({ length: n }, (_, k) => {
                      // The two rows start half a gap apart, so the dots alternate instead of sitting side by side.
                      const d = row.sign * base + k * gap + ri * (gap / 2);
                      const [x, y] = pointAt(f.points, d);
                      const [nx, ny] = normalAt(f.points, d);
                      return <circle key={`${ri}-${k}`} cx={x + nx * row.shift} cy={y + ny * row.shift} r={row.r} fill={row.color} />;
                    }),
                  )}
                </g>
              );
            }),
          )}
      </g>
      {[...degree].map(([k, d]) => {
        const [c, r] = k.split(",").map(Number);
        const at = px([c, r]);
        if (d >= 3) return <Junction key={k} at={at} />;
        if (d === 1) return <circle key={k} cx={at[0]} cy={at[1]} r={3.5} fill="none" stroke="currentColor" strokeWidth={1.4} opacity={0.7} />;
        return null;
      })}
      {probes.length > 0 && <Probes parts={parts} probes={probes} />}
      {showNodes && nets && <NodeMarks parts={parts} nets={nets} />}
      {overlayArt}
      {/* Every label of the board at once, placed so that none covers another, a part or a part's name. With the node
          labels on, they carry every potential, so the selected part's own node tags would only repeat them. */}
      <TagLayer
        tags={[
          ...probeTagSpecs(parts, probes),
          ...(tagNodes && !showNodes && tagV && sel ? nodeTagSpecs(sel, tagV, nets, nets ? nodePotentials(parts, nets, tagV) : undefined) : []),
          ...(showNodes && nets ? nodeBadgeSpecs(parts, nets, focusNets, tagV ? nodePotentials(parts, nets, tagV) : undefined) : []),
          ...extraTags,
        ].map((s) => (textScale === 1 ? s : { ...s, size: (s.size ?? 12) * textScale }))}
        obstacles={[...partObstacles(parts, names, textScale), ...extraObstacles]}
        bounds={labelBounds(parts)}
      />
    </g>
  );
}

export type BoardProbe = { id: string; q: "v" | "i"; color: string; label: string };

/**
 * Where the oscilloscope's voltage probe touches a part: [tip (+), clip (−)]. Terminal a against b; collector
 * against emitter for a transistor; the plus terminal (b) against the minus terminal (a) for a source.
 */
export function probePoints(p: BoardPart): [GridPt, GridPt] {
  const ts = terminals(p);
  if (isTransistor(p.kind)) return [ts[1], ts[2]];
  return isSource(p.kind) ? [ts[1], ts[0]] : [ts[0], ts[1]];
}

/**
 * Where the oscilloscope is connected. A voltage probe has its tip (+) on the measured terminal and its
 * clip (−) on the reference: terminal a against b, or collector against emitter for a transistor.
 * A current probe shows, with an arrow, the direction that counts as positive (a to b, into the collector).
 */
/** The labels of the oscilloscope channels, one per probe, near the part they measure. */
function probeTagSpecs(parts: readonly BoardPart[], probes: readonly BoardProbe[]): TagSpec[] {
  const seen = new Map<string, number>();
  return probes.flatMap((pr, k) => {
    const p = parts.find((q) => q.id === pr.id);
    if (!p) return [];
    const n = seen.get(p.id) ?? 0;
    seen.set(p.id, n + 1);
    const tr = isTransistor(p.kind);
    const [plus, minus] = probePoints(p).map(px);
    const centre: Pt = tr ? px(p.a) : [(plus[0] + minus[0]) / 2, (plus[1] + minus[1]) / 2];
    const vertical = !tr && plus[0] === minus[0];
    const { w } = tagSize({ text: pr.label });
    // A part's own name is right of a vertical part and above a horizontal one: the channel tags prefer the other side.
    const prefs: Pt[] = tr
      ? [[centre[0] + 40 + w / 2, centre[1] + 30 + n * 24]]
      : vertical
        ? [
            [centre[0] - 42 - w / 2, centre[1] - 12 + n * 24],
            [centre[0] + 42 + w / 2, centre[1] + 40 + n * 24],
          ]
        : [
            [centre[0], centre[1] + 46 + n * 24],
            [centre[0], centre[1] - 60 - n * 24],
          ];
    return [{ key: `probe-${k}`, text: pr.label, color: pr.color, dark: true, radius: 5, at: centre, prefs, priority: 5 }];
  });
}

function Probes({ parts, probes }: { parts: readonly BoardPart[]; probes: readonly BoardProbe[] }) {
  const seen = new Map<string, number>();
  return (
    <g pointerEvents="none" aria-hidden fontFamily="ui-monospace, monospace">
      {probes.map((pr, k) => {
        const p = parts.find((q) => q.id === pr.id);
        if (!p) return null;
        const n = seen.get(p.id) ?? 0;
        seen.set(p.id, n + 1);
        const tr = isTransistor(p.kind);
        const [plus, minus] = probePoints(p).map(px);
        const centre: Pt = tr ? px(p.a) : [(plus[0] + minus[0]) / 2, (plus[1] + minus[1]) / 2];
        // The current arrow sits on the lead after the second terminal, pointing the positive way (a to b, down into the collector).
        const [ca, cb] = (tr ? [terminals(p)[1], terminals(p)[2]] : [p.a, p.b]).map(px);
        const len = Math.hypot(cb[0] - ca[0], cb[1] - ca[1]) || 1;
        const ux = (cb[0] - ca[0]) / len;
        const uy = (cb[1] - ca[1]) / len;
        const arrowAt: Pt = tr ? [ca[0] - ux * 22, ca[1] - uy * 22] : [cb[0] + ux * 24, cb[1] + uy * 24];
        return (
          <g key={k}>
            <circle cx={centre[0]} cy={centre[1]} r={27 + n * 5} fill="none" stroke={pr.color} strokeWidth={1.6} strokeDasharray="5 4" opacity={0.65} />
            {pr.q === "v" ? (
              <>
                <circle cx={plus[0]} cy={plus[1]} r={8.5} fill={pr.color} stroke="#050912" strokeWidth={1.5} />
                <text x={plus[0]} y={plus[1] + 4} fontSize={12} fontWeight={800} fill="#050912" textAnchor="middle">
                  +
                </text>
                <circle cx={minus[0]} cy={minus[1]} r={8.5} fill="#050912" stroke={pr.color} strokeWidth={2} />
                <text x={minus[0]} y={minus[1] + 4} fontSize={12} fontWeight={800} fill={pr.color} textAnchor="middle">
                  −
                </text>
              </>
            ) : (
              <g transform={`translate(${arrowAt[0]},${arrowAt[1]}) rotate(${(Math.atan2(uy, ux) * 180) / Math.PI})`}>
                <path d="M-11,0 L7,0 M2,-6 L9,0 L2,6" fill="none" stroke={pr.color} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
}

const NODE_COLORS = ["#f472b6", "#22d3ee", "#fbbf24", "#34d399", "#a78bfa", "#fb923c", "#60a5fa", "#f87171"];

/** The colour of a node, the same on the board and in the formulas. N0, the ground, is grey. */
export function nodeColor(name: string) {
  const n = Number(name.slice(1));
  if (!Number.isFinite(n) || n === 0) return "#94a3b8";
  return NODE_COLORS[(n - 1) % NODE_COLORS.length];
}

/** The top-left grid point of every node: where its name is anchored. */
function nodeAnchors(parts: readonly BoardPart[], nets: Map<string, string>) {
  const first = new Map<string, [number, number]>();
  for (const p of parts)
    for (const t of terminals(p)) {
      const n = nets.get(keyOf(t));
      if (!n) continue;
      const f = first.get(n);
      if (!f || t[1] < f[1] || (t[1] === f[1] && t[0] < f[0])) first.set(n, [t[0], t[1]]);
    }
  return first;
}

/** One filled label per node, with its potential, tied to the node by a short line. */
function nodeBadgeSpecs(parts: readonly BoardPart[], nets: Map<string, string>, focus: Set<string>, potentials?: Map<string, number>): TagSpec[] {
  return [...nodeAnchors(parts, nets)].map(([n, g]) => {
    const at = px(g);
    const v = potentials?.get(n);
    const text = v === undefined ? n : n === "N0" ? `${n} ⏚ 0 V` : `${n} ${eng(Math.abs(v) < 1e-6 ? 0 : v, "V")}`;
    const color = focus.size && !focus.has(n) ? `${nodeColor(n)}99` : nodeColor(n);
    return { key: `node-${n}`, text, color, dark: true, at, prefs: [[at[0], at[1] - 30]], priority: 2, leader: true };
  });
}

/**
 * The nodes, made easy to see: a coloured dot on the node's top-left point (its name label is placed with
 * the others), and the ground symbol under N0.
 */
function NodeMarks({ parts, nets }: { parts: readonly BoardPart[]; nets: Map<string, string> }) {
  return (
    <g pointerEvents="none">
      {[...nodeAnchors(parts, nets)].map(([n, g]) => {
        const [x0, y0] = px(g);
        const c = nodeColor(n);
        return (
          <g key={n}>
            <circle cx={x0} cy={y0} r={5} fill={c} stroke="#0b1020" strokeWidth={1.4} />
            {n === "N0" && (
              <g stroke={c} strokeWidth={2.2} strokeLinecap="round">
                <path d={`M${x0 - 11},${y0 + 14} L${x0 + 11},${y0 + 14} M${x0 - 7},${y0 + 19} L${x0 + 7},${y0 + 19} M${x0 - 3},${y0 + 24} L${x0 + 3},${y0 + 24}`} />
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
}

/** The wires of every node in the node's colour, under the parts, so a node reads as one coloured net. */
function NodeNets({ parts, nets, focus }: { parts: readonly BoardPart[]; nets: Map<string, string>; focus: Set<string> }) {
  const degree = new Map<string, number>();
  for (const p of parts) for (const t of terminals(p)) degree.set(keyOf(t), (degree.get(keyOf(t)) ?? 0) + 1);
  return (
    <g pointerEvents="none">
      {parts
        .filter((p) => p.kind === "wire")
        .map((p) => {
          const n = nets.get(keyOf(p.a)) ?? "";
          const [x1, y1] = px(p.a);
          const [x2, y2] = px(p.b);
          return <line key={p.id} x1={x1} y1={y1} x2={x2} y2={y2} stroke={nodeColor(n)} strokeWidth={7} strokeLinecap="round" opacity={focus.size && !focus.has(n) ? 0.18 : 0.42} />;
        })}
      {[...degree].map(([k, d]) => {
        if (d < 3) return null;
        const [c, r] = k.split(",").map(Number);
        const [x, y] = px([c, r]);
        return <circle key={k} cx={x} cy={y} r={7} fill={nodeColor(nets.get(k) ?? "")} stroke="#0b1020" strokeWidth={1.5} />;
      })}
    </g>
  );
}

/** The node name and voltage at each terminal of the selected part, so the formulas can be read off the board. */
function nodeTagSpecs(p: BoardPart, v: Map<string, number>, nets?: Map<string, string>, potentials?: Map<string, number>): TagSpec[] {
  const ts = terminals(p);
  const horizontal = !isTransistor(p.kind) && p.a[1] === p.b[1];
  // Prefer outward of each terminal: left and right ends of a horizontal part, above and below a vertical one.
  const lowFirst = horizontal ? (p.a[0] < p.b[0] ? 0 : 1) : p.a[1] < p.b[1] ? 0 : 1;
  return ts.map((t, k) => {
    const at = px(t);
    const net = nets?.get(keyOf(t));
    const volts = (net !== undefined ? potentials?.get(net) : undefined) ?? v.get(keyOf(t)) ?? 0;
    const text = `V${net ?? ""} = ${eng(Math.abs(volts) < 1e-6 ? 0 : volts, "V")}`;
    const { w } = tagSize({ text, size: 11 });
    const outer = k === lowFirst;
    const prefs: Pt[] = isTransistor(p.kind)
      ? [k === 0 ? [at[0] - 10 - w / 2, at[1] - 18] : [at[0] + 14 + w / 2, at[1] + (k === 1 ? 4 : -6)]]
      : horizontal
        ? [[at[0] + (outer ? -1 : 1) * (8 + w / 2), at[1] + 18]]
        : [
            [at[0] + 16 + w / 2, at[1] + (outer ? -16 : 16)],
            [at[0] - 16 - w / 2, at[1] + (outer ? -16 : 16)],
          ];
    return { key: `vtag-${p.id}-${k}`, text, size: 11, color: net ? nodeColor(net) : "#7c5cff", dark: true, at, prefs, priority: 4 };
  });
}

/**
 * The area labels should stay in: the circuit plus the margin "Fit" leaves around it (one cell left, top and
 * bottom, 1.6 cells right for the part names), so a fitted view shows every label.
 */
function labelBounds(parts: readonly BoardPart[]): Box | undefined {
  if (!parts.length) return undefined;
  let c0 = Infinity;
  let r0 = Infinity;
  let c1 = -Infinity;
  let r1 = -Infinity;
  for (const p of parts)
    for (const t of [...terminals(p), p.a]) {
      c0 = Math.min(c0, t[0]);
      r0 = Math.min(r0, t[1]);
      c1 = Math.max(c1, t[0]);
      r1 = Math.max(r1, t[1]);
    }
  const [x0, y0] = px([c0 - 0.9, r0 - 0.9]);
  const [x1, y1] = px([c1 + 1.5, r1 + 0.9]);
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
}

/** Where the parts and their written names are: labels must not be placed over them. */
function partObstacles(parts: readonly BoardPart[], names?: Record<string, string>, ts = 1): Box[] {
  const out: Box[] = [];
  // The two lines of a part's name and value, as Labels in parts.tsx draws them.
  const th = 4 + 30 * ts;
  for (const p of parts) {
    if (p.kind === "wire") continue;
    const label = names?.[p.id] ?? "";
    const value = valueText(p) ?? "";
    const tw = Math.max(label.length, value.length) * 7.6 * ts + 6;
    if (isTransistor(p.kind)) {
      const [x, y] = px(p.a);
      out.push({ x: x - 26, y: y - 26, w: 52, h: 52 }, { x: x + 20, y: y - th / 2, w: tw, h: th });
      continue;
    }
    const A = px(p.a);
    const B = px(p.b);
    const mid: Pt = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
    const vertical = A[0] === B[0];
    // The symbol, then its name and value (right of a vertical part, above a horizontal one).
    out.push(vertical ? { x: mid[0] - 20, y: mid[1] - 22, w: 40, h: 44 } : { x: mid[0] - 22, y: mid[1] - 20, w: 44, h: 40 });
    out.push(vertical ? { x: mid[0] + 28, y: mid[1] + 3 - th / 2, w: tw, h: th } : { x: mid[0] - tw / 2, y: mid[1] - 10 - th, w: tw, h: th });
    if (p.kind === "ammeter" || p.kind === "voltmeter") out.push(vertical ? { x: mid[0] - 92, y: mid[1] - 12, w: 76, h: 22 } : { x: mid[0] - 38, y: mid[1] + 20, w: 76, h: 22 });
  }
  return out;
}

/**
 * One potential per node, as a textbook writes it: N0 (the ground) is exactly 0 V, any other node takes
 * the voltage of one of its points. Wires have a tiny resistance in the simulation, so the points of one
 * node differ by microvolts to millivolts; for teaching they are one node with one potential.
 */
export function nodePotentials(parts: readonly BoardPart[], nets: Map<string, string>, v: Map<string, number>): Map<string, number> {
  const out = new Map<string, number>();
  const ground = parts.find((p) => isSource(p.kind));
  const offset = ground ? (v.get(keyOf(ground.a)) ?? 0) : 0;
  if (ground) out.set(nets.get(keyOf(ground.a)) ?? "N0", 0);
  for (const p of parts)
    for (const t of terminals(p)) {
      const name = nets.get(keyOf(t));
      if (name && !out.has(name)) out.set(name, (v.get(keyOf(t)) ?? 0) - offset);
    }
  return out;
}

/**
 * Node names for teaching, as in nodal analysis: every set of grid points joined by wires is one node.
 * N0 is the ground (the minus terminal of the first source), the others are N1, N2, … from the top left.
 * Returns the name of each grid point that a part touches.
 */
export function netNames(parts: readonly BoardPart[]): Map<string, string> {
  const root = new Map<string, string>();
  const find = (k: string): string => {
    const r = root.get(k) ?? k;
    if (r === k) return k;
    const top = find(r);
    root.set(k, top);
    return top;
  };
  const points = new Set<string>();
  for (const p of parts) for (const t of terminals(p)) points.add(keyOf(t));
  for (const k of points) root.set(k, k);
  for (const p of parts) if (p.kind === "wire") root.set(find(keyOf(p.a)), find(keyOf(p.b)));
  const ground = parts.find((p) => isSource(p.kind));
  const groundRoot = ground ? find(keyOf(ground.a)) : null;
  // Number the other nodes by their top-left grid point, so the numbers read like a page.
  const firstPoint = new Map<string, [number, number]>();
  for (const k of points) {
    const r = find(k);
    const [c, row] = k.split(",").map(Number);
    const f = firstPoint.get(r);
    if (!f || row < f[1] || (row === f[1] && c < f[0])) firstPoint.set(r, [c, row]);
  }
  const order = [...firstPoint.entries()].filter(([r]) => r !== groundRoot).sort((x, y) => x[1][1] - y[1][1] || x[1][0] - y[1][0]);
  const label = new Map<string, string>();
  if (groundRoot) label.set(groundRoot, "N0");
  order.forEach(([r], i) => label.set(r, `N${i + (groundRoot ? 1 : 0)}`));
  const out = new Map<string, string>();
  for (const k of points) out.set(k, label.get(find(k)) ?? "?");
  return out;
}

/**
 * The structure of the circuit, as a circuits course counts it. Every component is a branch between two nodes
 * (a transistor is two: base–emitter and collector–emitter); wires only join points into one node. A component
 * with both ends on one node is short-circuited and not a branch. Independent loops = B − N + C, with C the number
 * of separate pieces of circuit; that many equations come from the voltage law and N − C from the current law.
 */
export function circuitTopology(parts: readonly BoardPart[], nets: Map<string, string>) {
  const branches: { id: string; a: string; b: string }[] = [];
  let shorted = 0;
  for (const p of parts) {
    if (p.kind === "wire") continue;
    const n = terminals(p).map((t) => nets.get(keyOf(t)) ?? "?");
    const pairs: [string, string][] = isTransistor(p.kind) ? [[n[0], n[2]], [n[1], n[2]]] : [[n[0], n[1]]];
    for (const [a, b] of pairs) {
      if (a === b) shorted++;
      else branches.push({ id: p.id, a, b });
    }
  }
  const degree = new Map<string, number>();
  for (const b of branches) for (const n of [b.a, b.b]) degree.set(n, (degree.get(n) ?? 0) + 1);
  const nodes = [...degree.keys()].sort((x, y) => Number(x.slice(1)) - Number(y.slice(1)));
  const root = new Map(nodes.map((n) => [n, n]));
  const find = (n: string): string => (root.get(n) === n ? n : find(root.get(n)!));
  for (const b of branches) root.set(find(b.a), find(b.b));
  const pieces = new Set(nodes.map(find)).size;
  return {
    nodes,
    principal: nodes.filter((n) => (degree.get(n) ?? 0) >= 3),
    branches: branches.length,
    shorted,
    pieces,
    loops: Math.max(0, branches.length - nodes.length + pieces),
    kcl: Math.max(0, nodes.length - pieces),
  };
}

/** The smallest view box around the parts, with room for labels. */
export function boundsOf(parts: readonly BoardPart[], pad = 1, right = pad, top = pad) {
  let c0 = Infinity;
  let r0 = Infinity;
  let c1 = -Infinity;
  let r1 = -Infinity;
  for (const p of parts)
    for (const t of [...terminals(p), p.a]) {
      c0 = Math.min(c0, t[0]);
      r0 = Math.min(r0, t[1]);
      c1 = Math.max(c1, t[0]);
      r1 = Math.max(r1, t[1]);
    }
  const [x0, y0] = px([c0 - pad * 1.3, r0 - top * 0.6]);
  const [x1, y1] = px([c1 + right * 1.6, r1 + pad * 0.6]);
  return `${x0} ${y0} ${x1 - x0} ${y1 - y0}`;
}
