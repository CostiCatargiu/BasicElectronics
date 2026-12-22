"use client";

import { useEffect, useId, useRef, useState } from "react";
import { eng } from "./physics";
import { useHeld, type Sample } from "./board";
import { saveFile } from "./standalone-html";

// The screen is drawn in pixels at the size of its box, so text and lines keep their size at any width.
// Margins around the graticule: scale labels on the left (and on the right in overlay mode), time labels below.
const MARGIN = 62;
const EDGE = 18;
const TOP = 8;
const AXIS = 20;

/** The screen height for each size, as CSS: it follows the window height, within limits. */
export const SCOPE_SIZES = {
  s: "clamp(150px, 22vh, 240px)",
  m: "clamp(190px, 30vh, 340px)",
  l: "clamp(240px, 46vh, 560px)",
} as const;
export type ScopeSize = keyof typeof SCOPE_SIZES;

export type ScopeTrace = {
  /** Channel number on the front panel, 1 to 4. */
  ch: number;
  label: string;
  unit: string;
  color: string;
  /** AC coupling: draw the trace without its mean (DC) value. */
  ac?: boolean;
  /** A fixed scale per division; null or undefined is automatic. */
  perDiv?: number | null;
  /** Where the probe is connected, for example "+N3 −N0". */
  where?: string;
  /** The name on the front panel when it is not CHn (the math channel is "M"). */
  name?: string;
};

const chName = (tr: ScopeTrace) => tr.name ?? `CH${tr.ch}`;

/** Display modes: voltage against time, one channel against another, or the spectrum. */
export type ScopeView = "yt" | "xy" | "fft";
/** The math channel: CH A minus, plus or times CH B (the first two channels on screen). */
export type ScopeMath = "off" | "sub" | "add" | "mul";
const MATH_COLOR = "#a3e635";

export type ScopeTexts = {
  empty: string;
  steady: string;
  now: string;
  min: string;
  max: string;
  pp: string;
  avg: string;
  rms: string;
  freq: string;
  cursor: string;
  trigd: string;
  roll: string;
  auto: string;
  dc: string;
  markerHint: string;
  markerClear: string;
  autoset: string;
  autosetHelp: string;
  toggle: string;
  views: Record<ScopeView, string>;
  viewHelp: string;
  xyNeed: string;
  xyAxes: string;
  math: string;
  maths: Record<ScopeMath, string>;
  mathHelp: string;
  exportCsv: string;
  exportPng: string;
  exportHelp: string;
  phase: string;
  gain: string;
  duty: string;
  rise: string;
  thd: string;
  vs: string;
};

type Stats = {
  min: number;
  max: number;
  pp: number;
  avg: number;
  rms: number;
  now: number;
  freq: number | null;
  /** A whole number of periods, from the first rising crossing of the mean to the last. */
  win: [number, number] | null;
  /** The part of each period the signal spends above its middle level. */
  duty: number | null;
  /** The 10 % to 90 % rise time of the latest rising edge. */
  rise: number | null;
  /** Total harmonic distortion: the harmonics 2 to 9 against the fundamental. */
  thd: number | null;
};
type Scale = { off: number; perDiv: number; lo: number; hi: number };

const NICE = [1, 2, 5];

/** The smallest 1-2-5 step that is at least x: 0.37 → 0.5, 3.1 → 5, 12 → 20. */
export function niceCeil(x: number) {
  if (!(x > 0) || !Number.isFinite(x)) return 1e-9;
  const p = Math.pow(10, Math.floor(Math.log10(x)));
  for (const n of NICE) if (n * p >= x * 0.999) return n * p;
  return 10 * p;
}

const isSteady = (s: Stats) => s.pp <= 0.01 * Math.max(Math.abs(s.max), Math.abs(s.min), 1e-12);

/** ∫ y dt between a and b (inside the samples), with straight lines between samples; `f` maps each value (y or y²). */
function integrate(ts: number[], ys: number[], a: number, b: number, f: (y: number) => number) {
  let sum = 0;
  for (let i = 1; i < ts.length; i++) {
    const t0 = Math.max(a, ts[i - 1]);
    const t1 = Math.min(b, ts[i]);
    if (t1 <= t0) continue;
    const dt = ts[i] - ts[i - 1];
    const at = (t: number) => (dt > 0 ? ys[i - 1] + ((ys[i] - ys[i - 1]) * (t - ts[i - 1])) / dt : ys[i]);
    // Simpson's rule on each piece: exact for y on a straight line, and for y² too.
    sum += ((t1 - t0) / 6) * (f(at(t0)) + 4 * f(at((t0 + t1) / 2)) + f(at(t1)));
  }
  return sum;
}

/**
 * The measurements of one channel. A periodic signal is measured over a whole number of periods (from its first
 * rising crossing to its last), weighted by time: a window that cuts a period in two, or samples spaced unevenly,
 * would make the mean and the RMS value wander from one refresh to the next.
 */
function stats(samples: Sample[], k: number): Stats | null {
  const ys: number[] = [];
  const ts: number[] = [];
  for (const s of samples)
    if (Number.isFinite(s.y[k])) {
      ys.push(s.y[k]);
      ts.push(s.t);
    }
  if (ys.length < 2) return null;
  let min = Infinity;
  let max = -Infinity;
  for (const y of ys) {
    min = Math.min(min, y);
    max = Math.max(max, y);
  }
  let a = ts[0];
  let b = ts[ts.length - 1];
  const st: Stats = { min, max, pp: max - min, avg: 0, rms: 0, now: ys[ys.length - 1], freq: null, win: null, duty: null, rise: null, thd: null };
  const mid = (min + max) / 2;
  if (!isSteady(st)) {
    const e = crossings(ts, ys, mid, st.pp, "rise");
    if (e.length >= 2) {
      st.freq = (e.length - 1) / (e[e.length - 1] - e[0]);
      a = e[0];
      b = e[e.length - 1];
      st.win = [a, b];
      // The time above the middle level: from each rising crossing to the next falling one, interpolated, over whole periods.
      const f = crossings(ts, ys, mid, st.pp, "fall").filter((x) => x > a && x < b);
      if (f.length) st.duty = (f.reduce((s, x) => s + (x - Math.max(...e.filter((r) => r < x))), 0) / f.length) * st.freq;
      st.rise = riseTime(ts, ys, min, max, e[e.length - 1]);
      st.thd = thd(ts, ys, a, b, st.freq);
    }
  }
  const T = b - a;
  if (T > 0) {
    st.avg = integrate(ts, ys, a, b, (y) => y) / T;
    st.rms = Math.sqrt(Math.max(0, integrate(ts, ys, a, b, (y) => y * y) / T));
  } else {
    st.avg = ys.reduce((s, y) => s + y, 0) / ys.length;
    st.rms = Math.sqrt(ys.reduce((s, y) => s + y * y, 0) / ys.length);
  }
  return st;
}

/** The time the signal takes to go from 10 % to 90 % of its swing on the rising edge around `edge`. */
function riseTime(ts: number[], ys: number[], min: number, max: number, edge: number) {
  const lo = min + 0.1 * (max - min);
  const hi = min + 0.9 * (max - min);
  let i = ts.findIndex((t) => t >= edge);
  if (i < 1) return null;
  // Walk back to the 10 % crossing and forward to the 90 % crossing, interpolating between samples.
  let j = i;
  while (j > 0 && ys[j - 1] > lo) j--;
  while (i < ys.length - 1 && ys[i] < hi) i++;
  if (j < 1 || ys[i] < hi) return null;
  const cross = (k: number, lvl: number) => (ys[k] === ys[k - 1] ? ts[k] : ts[k - 1] + ((lvl - ys[k - 1]) / (ys[k] - ys[k - 1])) * (ts[k] - ts[k - 1]));
  const r = cross(i, hi) - cross(j, lo);
  return r > 0 ? r : null;
}

/** The complex amplitude of the n-th harmonic of f over [a, b] (a whole number of periods): re + j·im, peak values. */
function harmonic(ts: number[], ys: number[], a: number, b: number, f: number, n: number) {
  const w = 2 * Math.PI * f * n;
  const re = (2 / (b - a)) * integrate(ts, ys.map((y, k) => y * Math.cos(w * ts[k])), a, b, (y) => y);
  const im = (2 / (b - a)) * integrate(ts, ys.map((y, k) => y * Math.sin(w * ts[k])), a, b, (y) => y);
  return { re, im, amp: Math.hypot(re, im) };
}

function thd(ts: number[], ys: number[], a: number, b: number, f: number) {
  const h1 = harmonic(ts, ys, a, b, f, 1).amp;
  if (!(h1 > 0)) return null;
  let s = 0;
  for (let n = 2; n <= 9; n++) s += harmonic(ts, ys, a, b, f, n).amp ** 2;
  return Math.sqrt(s) / h1;
}

/**
 * Gain and phase of channel k against channel r (the reference), at the reference's frequency: the ratio of
 * the fundamentals and the angle by which k leads (+) or lags (−) the reference, in degrees.
 */
function versus(samples: Sample[], k: number, r: number, ref: Stats | null) {
  if (!ref?.freq || !ref.win) return null;
  const ts: number[] = [];
  const yk: number[] = [];
  const yr: number[] = [];
  for (const s of samples)
    if (Number.isFinite(s.y[k]) && Number.isFinite(s.y[r])) {
      ts.push(s.t);
      yk.push(s.y[k]);
      yr.push(s.y[r]);
    }
  if (ts.length < 8) return null;
  const [a, b] = ref.win;
  const hr = harmonic(ts, yr, a, b, ref.freq, 1);
  const hk = harmonic(ts, yk, a, b, ref.freq, 1);
  if (!(hr.amp > 0) || !(hk.amp > 1e-6 * hr.amp)) return null;
  // y = re·cos + im·sin = amp·sin(ωt + φ) with φ = atan2(re, im).
  let ph = ((Math.atan2(hk.re, hk.im) - Math.atan2(hr.re, hr.im)) * 180) / Math.PI;
  while (ph > 180) ph -= 360;
  while (ph <= -180) ph += 360;
  return { gain: hk.amp / hr.amp, phase: ph };
}

/**
 * The magnitude spectrum of a signal over [w0, w0 + span], in peak units: the signal is resampled at 1024 points,
 * shaped by a Hann window and padded with zeros to 8192 points, so the curve is smooth and a peak falls close to
 * its true frequency even when the window holds only a few periods.
 */
function spectrum(samples: Sample[], k: number, w0: number, span: number) {
  const D = 1024;
  const N = 8 * D;
  const pts = samples.filter((s) => Number.isFinite(s.y[k]) && s.t >= w0 && s.t <= w0 + span);
  if (pts.length < 16) return null;
  const re = new Float64Array(N);
  const im = new Float64Array(N);
  let j = 0;
  let mean = 0;
  const t0 = pts[0].t;
  const len = pts[pts.length - 1].t - t0;
  for (let n = 0; n < D; n++) {
    const t = t0 + (n / D) * len;
    while (j < pts.length - 2 && pts[j + 1].t < t) j++;
    const p0 = pts[j];
    const p1 = pts[Math.min(j + 1, pts.length - 1)];
    const f = p1.t > p0.t ? Math.max(0, Math.min(1, (t - p0.t) / (p1.t - p0.t))) : 0;
    re[n] = p0.y[k] + (p1.y[k] - p0.y[k]) * f;
    mean += re[n] / D;
  }
  for (let n = 0; n < D; n++) re[n] = (re[n] - mean) * 0.5 * (1 - Math.cos((2 * Math.PI * n) / (D - 1)));
  // In-place radix-2 FFT.
  for (let i = 1, r = 0; i < N; i++) {
    let bit = N >> 1;
    for (; r & bit; bit >>= 1) r ^= bit;
    r ^= bit;
    if (i < r) {
      [re[i], re[r]] = [re[r], re[i]];
      [im[i], im[r]] = [im[r], im[i]];
    }
  }
  for (let len = 2; len <= N; len <<= 1) {
    const ang = (-2 * Math.PI) / len;
    for (let i = 0; i < N; i += len)
      for (let q = 0; q < len / 2; q++) {
        const cr = Math.cos(ang * q);
        const ci = Math.sin(ang * q);
        const ar = re[i + q + len / 2] * cr - im[i + q + len / 2] * ci;
        const ai = re[i + q + len / 2] * ci + im[i + q + len / 2] * cr;
        re[i + q + len / 2] = re[i + q] - ar;
        im[i + q + len / 2] = im[i + q] - ai;
        re[i + q] += ar;
        im[i + q] += ai;
      }
  }
  // The Hann window halves the amplitude: ×4/D gives peak values. Bin 0 is the mean, taken out above.
  const mags = Array.from({ length: N / 2 }, (_, n) => (n === 0 ? Math.abs(mean) : (4 / D) * Math.hypot(re[n], im[n])));
  return { mags, df: D / (N * len) };
}

/** The value of every channel at time tt, on the straight line between the two samples around it. */
function sampleAt(samples: Sample[], tt: number): Sample | null {
  if (!samples.length) return null;
  const i = samples.findIndex((s) => s.t >= tt);
  if (i < 0) return samples[samples.length - 1];
  if (i === 0) return samples[0];
  const s0 = samples[i - 1];
  const s1 = samples[i];
  const f = s1.t > s0.t ? (tt - s0.t) / (s1.t - s0.t) : 0;
  return { t: tt, y: s0.y.map((y, k) => (Number.isFinite(y) && Number.isFinite(s1.y[k]) ? y + (s1.y[k] - y) * f : NaN)) };
}
/** Crossings of a level in one direction, with hysteresis against noise, interpolated between samples. */
function crossings(ts: number[], ys: number[], level: number, pp: number, slope: "rise" | "fall") {
  const h = pp * 0.1;
  const s = slope === "rise" ? 1 : -1;
  const edges: number[] = [];
  let armed = s * (ys[0] - level) < 0;
  for (let i = 1; i < ys.length; i++) {
    const d = s * (ys[i] - level);
    if (armed && d > h) {
      const f = ys[i] === ys[i - 1] ? 0 : (level - ys[i - 1]) / (ys[i] - ys[i - 1]);
      edges.push(ts[i - 1] + Math.max(0, Math.min(1, f)) * (ts[i] - ts[i - 1]));
      armed = false;
    } else if (!armed && d < -h) armed = true;
  }
  return edges;
}

/** The data range a channel needs on screen (with DC coupling, the ground stays visible when it is near). */
function needed(st: Stats, ac: boolean) {
  const off = ac ? st.avg : 0;
  let lo = st.min - off;
  let hi = st.max - off;
  if (!ac && (Math.abs(st.avg) < 4 * st.pp || st.pp < 1e-12)) {
    lo = Math.min(lo, 0);
    hi = Math.max(hi, 0);
  }
  return { off, lo, hi };
}

/** A 1-2-5 step per division and a centre on a whole division, so every grid line carries a round value. */
function fit(lo: number, hi: number, divs: number, fixed?: number | null): Omit<Scale, "off"> {
  let span = (hi - lo) * 1.3;
  if (span < 1e-12) span = Math.max(Math.abs(hi), 1e-9) * 2;
  let perDiv = fixed ?? niceCeil(span / divs);
  let centre = 0;
  for (let tries = 0; tries < 4; tries++) {
    centre = Math.round((hi + lo) / 2 / perDiv) * perDiv;
    if (fixed || (hi <= centre + (perDiv * divs) / 2 - perDiv * 0.25 && lo >= centre - (perDiv * divs) / 2 + perDiv * 0.25)) break;
    perDiv = niceCeil(perDiv * 1.01);
  }
  return { perDiv, lo: centre - (perDiv * divs) / 2, hi: centre + (perDiv * divs) / 2 };
}

/** A normal random number (Box-Muller), for the noise a real scope shows on its traces. */
function gauss() {
  const u = 1 - Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random());
}

/** The width and height of an element, followed as it changes (also inside a separate browser window). */
function useBoxSize(fallback: { w: number; h: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState(fallback);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // An element in another window is observed with that window's ResizeObserver, which follows its layout.
    const RO = (el.ownerDocument.defaultView as (Window & typeof globalThis) | null)?.ResizeObserver ?? ResizeObserver;
    const ro = new RO(([entry]) => {
      const w = Math.round(entry.contentRect.width);
      const h = Math.round(entry.contentRect.height);
      if (w > 0 && h > 0) setSize((s) => (s.w === w && s.h === h ? s : { w, h }));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, size] as const;
}


/** A math channel computed from two channels, sample by sample; null when it cannot be formed. */
function withMath(samples: Sample[], traces: ScopeTrace[], math: ScopeMath): { samples: Sample[]; traces: ScopeTrace[] } {
  if (math === "off" || traces.length < 2) return { samples, traces };
  const [a, b] = traces;
  const unit = math === "mul" ? `${a.unit}·${b.unit}`.replace("V·A", "W").replace("A·V", "W") : a.unit === b.unit ? a.unit : "";
  if (math !== "mul" && !unit) return { samples, traces };
  const op = math === "sub" ? "−" : math === "add" ? "+" : "×";
  const f = math === "sub" ? (p: number, q: number) => p - q : math === "add" ? (p: number, q: number) => p + q : (p: number, q: number) => p * q;
  return {
    samples: samples.map((s) => ({ t: s.t, y: [...s.y, f(s.y[0], s.y[1])] })),
    traces: [...traces, { ch: 5, name: "M", label: `${chName(a)} ${op} ${chName(b)}`, unit, color: MATH_COLOR }],
  };
}

/**
 * The ratio of a channel to the reference: a gain in dB for the same unit; for a current against a voltage, the
 * impedance |Z| = U / I in ohms (a voltage against a current gives the same); otherwise the plain ratio.
 */
function ratioText(gain: number, refUnit: string, unit: string, label: string) {
  if (refUnit === unit) return `${label} ${gain.toFixed(3)} (${(20 * Math.log10(gain)).toFixed(1)} dB)`;
  if (refUnit === "V" && unit === "A") return `|Z| ${eng(1 / gain, "Ω")}`;
  if (refUnit === "A" && unit === "V") return `|Z| ${eng(gain, "Ω")}`;
  return `${label} ${eng(gain, `${unit}/${refUnit}`)}`;
}

/** The measurement functions, for scripts/test-scope.ts. */
export const scopeMath = { stats, versus, spectrum };

/** Rounds a frequency axis to 1-2-5 steps: the largest step that gives at most `max` labels. */
const niceStep = (range: number, max: number) => niceCeil(range / max);

/**
 * A four-channel oscilloscope. Each channel has its own scale (automatic or fixed per division) and
 * coupling. The automatic scale is sticky: it changes only when the signal leaves its band or shrinks
 * to a small part of it, so the labels do not jump. With the edge trigger a periodic signal stands still:
 * the window is centred on a crossing of the trigger channel's mean, rising or falling.
 * Hover for a cursor; click to set marker A and read the differences between A and the cursor.
 *
 * Three views: Y–T (voltage against time), X–Y (the second channel against the first, for phase ellipses and
 * characteristic curves) and FFT (the spectrum of every channel over the window). A math channel M (CH A − B,
 * A + B or A × B) joins the first two channels. Beside the screen: the measurements of each channel and, for the
 * other channels, their gain and phase against CH1. The waveform can be saved as CSV or as a PNG picture.
 *
 * The screen keeps one height whatever the number of channels: in split mode the channels share it, four
 * divisions each. Docked, the height follows `size`; with `fill`, the screen takes the room its parent gives.
 */
export function Scope({
  samples: rawSamples,
  span,
  traces: rawTraces,
  mode = "split",
  trigger = "edge",
  trigSrc = 1,
  slope = "rise",
  noise = false,
  size = "m",
  fill = false,
  view = "yt",
  math = "off",
  title = "scope",
  onAutoset,
  onToggle,
  hidden = [],
  t,
}: {
  samples: Sample[];
  span: number;
  traces: ScopeTrace[];
  mode?: "split" | "overlay";
  trigger?: "edge" | "roll";
  /** The channel number the trigger watches. */
  trigSrc?: number;
  slope?: "rise" | "fall";
  /** Draw a little noise on the traces, as a real scope shows (the measurements use the clean signal). */
  noise?: boolean;
  /** The height of the screen when the scope sits in the page. */
  size?: ScopeSize;
  /** Fill the height of the parent (a window of its own) instead of using `size`. */
  fill?: boolean;
  view?: ScopeView;
  math?: ScopeMath;
  /** The start of the names of saved files. */
  title?: string;
  /** Autoset: called with the frequency of the trigger channel (null for a steady signal). */
  onAutoset?: (freq: number | null) => void;
  /** Click on a channel label: show or hide that channel. */
  onToggle?: (ch: number) => void;
  /** Channels that are switched on but hidden from the screen, listed in the header as dim labels. */
  hidden?: { ch: number; label: string; color: string }[];
  t: ScopeTexts;
}) {
  const { samples, traces } = withMath(rawSamples, rawTraces, math);
  const ref = useRef<SVGSVGElement>(null);
  const [boxRef, box] = useBoxSize({ w: 800, h: 280 });
  const uid = useId().replace(/:/g, "");
  // Cursor and marker are positions on the screen (0 to 1 across), so they stay put while the trace moves.
  const [cursor, setCursor] = useState<number | null>(null);
  const [marker, setMarker] = useState<number | null>(null);
  // The automatic scales in use; they change only when a signal leaves its band or shrinks a lot.
  const [sticky, setSticky] = useState<((Omit<Scale, "off"> & { key: string }) | null)[]>([]);

  const n = traces.length;
  const xy = view === "xy";
  const fft = view === "fft";
  const split = view === "yt" && mode === "split" && n > 1;
  const divs = split ? 4 : 8;
  const rows = split ? divs * n : 8;

  // Screen geometry in pixels. X–Y needs a square: the screen keeps the left margin and centres the square.
  const W = box.w;
  const H = box.h;
  const twoSided = view === "yt" && !split && n > 1;
  const T = TOP;
  const B = Math.max(T + 60, H - AXIS);
  const L = xy ? Math.max(MARGIN, (W - (B - T)) / 2) : MARGIN;
  const R = xy ? L + (B - T) : Math.max(L + 100, W - (twoSided ? MARGIN : EDGE));
  const DX = (R - L) / (xy ? 8 : 10);
  const DY = (B - T) / rows;

  const last = samples.length ? samples[samples.length - 1].t : span;
  const first = samples.length ? samples[0].t : 0;

  // The window: centred on the latest edge of the trigger channel that has half a window on each side, or the last span.
  let w0 = last - span;
  let triggered = false;
  let trigLevel: number | null = null;
  const tk = Math.max(0, traces.findIndex((tr) => tr.ch === trigSrc));
  if (trigger === "edge" && samples.length > 4 && n) {
    const ok = samples.filter((s) => Number.isFinite(s.y[tk]));
    const st = stats(ok, tk);
    if (st && !isSteady(st)) {
      // The trigger level sits halfway between the lowest and the highest value: it does not move with the window.
      trigLevel = (st.min + st.max) / 2;
      const edges = crossings(
        ok.map((s) => s.t),
        ok.map((s) => s.y[tk]),
        trigLevel,
        st.pp,
        slope,
      ).filter((e) => e - span / 2 >= first && e + span / 2 <= last);
      if (edges.length) {
        w0 = edges[edges.length - 1] - span / 2;
        triggered = true;
      }
    }
  }
  const w1 = w0 + span;
  const shown = samples.filter((s) => s.t >= w0 - span * 0.01 && s.t <= w1 + span * 0.01);
  const st = traces.map((_, k) => stats(shown, k));
  // Gain and phase of every other channel against the first one, at the first one's frequency.
  const vsFirst = traces.map((_, k) => (k === 0 ? null : versus(shown, k, 0, st[0])));
  // The numbers in the measurements refresh about twice a second, so they can be read.
  const labelKey = traces.map((tr) => tr.label).join("|");
  const shownStats = useHeld(st, 400, labelKey);
  const shownVs = useHeld(vsFirst, 400, labelKey);
  const any = st.some(Boolean);

  const chosen: ((Omit<Scale, "off"> & { key: string }) | null)[] = [];
  const scales: (Scale | null)[] = st.map((s, k) => {
    if (!s) {
      chosen[k] = null;
      return null;
    }
    const tr = traces[k];
    const need = needed(s, !!tr.ac);
    const key = `${tr.ch}|${tr.label}|${tr.unit}|${tr.ac}|${divs}|${tr.perDiv ?? "auto"}`;
    const prev = sticky[k];
    let sc = prev && prev.key === key ? prev : null;
    if (sc && !tr.perDiv) {
      const band = sc.hi - sc.lo;
      const outside = need.hi > sc.hi - sc.perDiv * 0.1 || need.lo < sc.lo + sc.perDiv * 0.1;
      const tiny = need.hi - need.lo < band / 6 && Math.max(Math.abs(need.hi), Math.abs(need.lo)) < band / 3;
      if (outside || tiny) sc = null;
    }
    if (!sc) sc = { ...fit(need.lo, need.hi, divs, tr.perDiv), key };
    chosen[k] = sc;
    return { off: need.off, perDiv: sc.perDiv, lo: sc.lo, hi: sc.hi };
  });
  const chosenKey = chosen.map((c) => (c ? `${c.key}:${c.perDiv}:${c.lo}` : "-")).join("|");
  const stickyKey = sticky.map((c) => (c ? `${c.key}:${c.perDiv}:${c.lo}` : "-")).join("|");
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (chosenKey !== stickyKey) setSticky(chosen);
    // Only the keys matter: they say whether a scale changed.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chosenKey, stickyKey]);

  const band = (k: number) => (split ? { top: T + k * divs * DY, bottom: T + (k + 1) * divs * DY } : { top: T, bottom: B });
  const x = (tt: number) => L + ((tt - w0) / span) * (R - L);
  const ys = (k: number) => {
    const sc = scales[k]!;
    const { top, bottom } = band(k);
    return (v: number) => bottom - ((v - sc.off - sc.lo) / (sc.hi - sc.lo)) * (bottom - top);
  };
  const steady = any && st.every((s) => !s || isSteady(s));
  const tRef = triggered ? w0 + span / 2 : w1;
  const trigTrace = traces[tk];

  /** The values at a screen position (0 to 1), read between samples, so they do not jump from sample to sample. */
  const valuesAt = (f: number | null) => (f === null || !shown.length ? null : sampleAt(shown, w0 + f * span));
  const at = view === "yt" ? valuesAt(cursor) : null;
  const atA = view === "yt" ? valuesAt(marker) : null;
  const frac = (e: { clientX: number; clientY: number }) => {
    const m = ref.current?.getScreenCTM();
    if (!m) return null;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    return p.x < L || p.x > R ? null : (p.x - L) / (R - L);
  };

  const pill = (cx: number, cy: number, text: string, color: string, key: string | number) => {
    const w = 10 + text.length * 6.6;
    const left = cx + w + 12 > R;
    return (
      <g key={key} transform={`translate(${left ? cx - w - 8 : cx + 8},${Math.max(T + 1, Math.min(B - 19, cy - 9))})`}>
        <rect width={w} height={18} rx={9} fill="#050912" fillOpacity={0.9} stroke={color} strokeWidth={1.2} />
        <text x={w / 2} y={12.5} fontSize={11} fontWeight={700} fill={color} textAnchor="middle">
          {text}
        </text>
      </g>
    );
  };

  const trigFreq = st[tk]?.freq ?? null;
  // Scale labels at least 22 px apart: every division, every second one, or only the edges and the middle of a band.
  const labelStep = [1, 2, 4].find((s) => s * DY >= 22) ?? divs;
  // Time labels every second division, or only at the ends and the middle on a narrow screen.
  const timeStep = DX * 2 >= 58 ? 2 : 5;
  const minor = DY >= 15 ? DY / 5 : DY / 2;
  const meanText = (s: Stats, unit: string) => (!isSteady(s) && Math.abs(s.avg) < 1e-3 * s.pp ? `≈ 0 ${unit}` : eng(s.avg, unit));
  const screenHeight = fill ? undefined : SCOPE_SIZES[size];
  const glow = <feGaussianBlur stdDeviation="1.6" result="blur" />;

  // X–Y: the second channel against the first, each on its own scale over 8 divisions, centred like a bench scope.
  const xyScale = (k: number) => {
    const s = st[k];
    if (!s) return null;
    const need = needed(s, !!traces[k].ac);
    return { ...fit(need.lo, need.hi, 8, traces[k].perDiv), off: need.off };
  };
  const xs0 = xy && n >= 2 ? xyScale(0) : null;
  const ys1 = xy && n >= 2 ? xyScale(1) : null;

  // FFT: every channel's spectrum over everything recorded (two windows: twice the resolution), in dBV (or dBA)
  // on a common scale of 80 dB, up to the tenth harmonic of the fastest channel.
  const fftStart = Math.max(first, last - 2 * span);
  const fftSpan = last - fftStart;
  const specs = fft && fftSpan > 0 ? traces.map((_, k) => spectrum(samples, k, fftStart, fftSpan)) : [];
  const fMax = fft ? Math.min(1024 / (2 * Math.max(fftSpan, 1e-9)), Math.max(...traces.map((_, k) => (st[k]?.freq ?? 0) * 10), 10 / span)) : 0;
  // The highest peak of a spectrum below fMax, its frequency refined between bins with a parabola through three bins.
  const peakOf = (s: { mags: number[]; df: number }) => {
    let best = 1;
    for (let i = 2; i < s.mags.length - 1 && i * s.df <= fMax; i++) if (s.mags[i] > s.mags[best]) best = i;
    const [a, b, c] = [s.mags[best - 1], s.mags[best], s.mags[best + 1] ?? 0];
    const d = a - 2 * b + c;
    const shift = d < 0 ? Math.max(-0.5, Math.min(0.5, (0.5 * (a - c)) / d)) : 0;
    return { f: (best + shift) * s.df, amp: b };
  };
  const dbTop = fft ? Math.ceil(Math.max(-60, ...specs.flatMap((s) => (s ? s.mags.slice(1).map((m) => 20 * Math.log10(Math.max(m, 1e-12))) : []))) / 10) * 10 : 0;
  const dbSpan = 80;

  /** Saves the waveform in the window: time, then one column per channel. */
  const exportCsv = () => {
    const head = ["t (s)", ...traces.map((tr) => `${chName(tr)} ${tr.label} (${tr.unit || "-"})`)];
    const lines = shown.map((s) => [(s.t - tRef).toPrecision(8), ...s.y.map((v) => (Number.isFinite(v) ? v.toPrecision(8) : ""))].join(","));
    saveFile(`${title}-scope.csv`, [head.map((h) => `"${h}"`).join(","), ...lines].join("\n"), "text/csv");
  };
  /** Saves the screen as a PNG picture, with the channel names and scales above it. */
  const exportPng = async () => {
    const svg = ref.current;
    if (!svg) return;
    const clone = svg.cloneNode(true) as SVGSVGElement;
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    clone.setAttribute("font-family", "ui-monospace, Consolas, monospace");
    const xml = new XMLSerializer().serializeToString(clone);
    const img = new Image();
    const url = URL.createObjectURL(new Blob([xml], { type: "image/svg+xml" }));
    try {
      await new Promise<void>((ok, bad) => {
        img.onload = () => ok();
        img.onerror = () => bad(new Error("svg"));
        img.src = url;
      });
      const head = 26;
      const scale = 2;
      const c = document.createElement("canvas");
      c.width = W * scale;
      c.height = (H + head) * scale;
      const g = c.getContext("2d")!;
      g.scale(scale, scale);
      g.fillStyle = "#050912";
      g.fillRect(0, 0, W, H + head);
      g.font = "bold 12px ui-monospace, Consolas, monospace";
      let cx = 8;
      for (const [k, tr] of traces.entries()) {
        const sc = scales[k];
        const label = `${chName(tr)} ${tr.label}  ${sc ? `${eng(sc.perDiv, tr.unit)}/div` : ""}`;
        g.fillStyle = tr.color;
        g.fillText(label, cx, 17);
        cx += g.measureText(label).width + 18;
      }
      g.fillStyle = "#cbd5e1";
      const tb = view === "fft" ? t.views.fft : `${eng(span / 10, "s")}/div`;
      g.fillText(tb, W - g.measureText(tb).width - 8, 17);
      g.drawImage(img, 0, head, W, H);
      const data = c.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = data;
      a.download = `${title}-scope.png`;
      a.click();
    } finally {
      URL.revokeObjectURL(url);
    }
  };

  const graticule = (cols: number, rws: number) => (
    <>
      {Array.from({ length: cols + 1 }, (_, k) => (
        <line
          key={`v${k}`}
          x1={L + (k * (R - L)) / cols}
          y1={T}
          x2={L + (k * (R - L)) / cols}
          y2={B}
          stroke={k === cols / 2 ? "#2b3c5a" : "#17223a"}
          strokeWidth={k === 0 || k === cols ? 1.2 : 1}
          strokeDasharray={k === 0 || k === cols || k === cols / 2 ? undefined : "2 4"}
        />
      ))}
      {Array.from({ length: rws + 1 }, (_, k) => (
        <line
          key={`h${k}`}
          x1={L}
          y1={T + (k * (B - T)) / rws}
          x2={R}
          y2={T + (k * (B - T)) / rws}
          stroke={k === rws / 2 ? "#2b3c5a" : "#17223a"}
          strokeWidth={k === 0 || k === rws ? 1.2 : 1}
          strokeDasharray={k === 0 || k === rws || k === rws / 2 ? undefined : "2 4"}
        />
      ))}
    </>
  );

  return (
    <div
      className={`@container overflow-hidden rounded-xl border border-slate-700 bg-[#0b1120] text-slate-200 shadow-inner ${fill ? "flex h-full min-h-0 flex-col" : ""}`}
      style={{ fontVariantNumeric: "tabular-nums" }}
    >
      {/* Channel bar, as on the screen of a bench scope; a click on a channel hides or shows it */}
      <div className="flex shrink-0 flex-wrap items-center gap-1.5 border-b border-slate-800 bg-[#0d1424] px-2 py-1.5 font-mono text-[11px]">
        {traces.map((tr, k) => {
          const sc = scales[k];
          const isMath = tr.ch > 4;
          return (
            <button
              key={tr.ch}
              type="button"
              onClick={() => !isMath && onToggle?.(tr.ch)}
              title={isMath ? t.mathHelp : `${t.toggle}${tr.where ? `\n${tr.where}` : ""}`}
              className="flex max-w-full items-center gap-1.5 rounded-md border py-0.5 pr-1.5 pl-0.5 text-left whitespace-nowrap transition hover:brightness-125"
              style={{ borderColor: `${tr.color}77`, background: `${tr.color}10` }}
            >
              <span className="rounded px-1 font-bold text-[#0b1120]" style={{ background: tr.color }}>
                {chName(tr)}
              </span>
              <span style={{ color: tr.color }} className="max-w-[9rem] truncate font-semibold">
                {tr.label}
              </span>
              {view === "yt" && <span className="text-slate-200">{sc ? `${eng(sc.perDiv, tr.unit)}/div` : "–"}</span>}
              {!isMath && (
                <span className="text-[10px] text-slate-500">
                  {tr.ac ? "AC" : "DC"}
                  {tr.perDiv ? "" : ` · ${t.auto}`}
                </span>
              )}
            </button>
          );
        })}
        {hidden.map((h) => (
          <button
            key={`h${h.ch}`}
            type="button"
            onClick={() => onToggle?.(h.ch)}
            title={t.toggle}
            className="flex items-center gap-1.5 rounded-md border border-dashed border-slate-700 py-0.5 pr-1.5 pl-0.5 whitespace-nowrap text-slate-500 hover:text-slate-300"
          >
            <span className="rounded px-1 font-bold text-[#0b1120] opacity-50" style={{ background: h.color }}>
              CH{h.ch}
            </span>
            <span className="line-through">{h.label}</span>
          </button>
        ))}
        <span className="ml-auto flex items-center gap-1.5 whitespace-nowrap text-slate-400">
          {view === "yt" && <span className="text-slate-200">{eng(span / 10, "s")}/div</span>}
          {view !== "yt" && <span className="rounded bg-sky-500/15 px-1.5 py-0.5 font-bold text-sky-300">{t.views[view]}</span>}
          <span className={`rounded px-1.5 py-0.5 font-bold ${triggered ? "bg-emerald-500/20 text-emerald-300" : "bg-slate-700/60 text-slate-300"}`}>
            {trigger === "roll" ? t.roll : triggered ? `${t.trigd} ${slope === "rise" ? "↑" : "↓"} ${trigTrace ? chName(trigTrace) : `CH${trigSrc}`}` : t.auto}
          </span>
          <span className="flex items-center rounded-md border border-slate-700" title={t.exportHelp}>
            <button type="button" onClick={exportCsv} disabled={!any} className="px-1.5 py-0.5 font-sans text-[11px] text-slate-300 hover:bg-slate-800 disabled:opacity-40">
              {t.exportCsv}
            </button>
            <span className="h-4 w-px bg-slate-700" />
            <button type="button" onClick={() => void exportPng()} disabled={!any} className="px-1.5 py-0.5 font-sans text-[11px] text-slate-300 hover:bg-slate-800 disabled:opacity-40">
              {t.exportPng}
            </button>
          </span>
          {onAutoset && (
            <button
              type="button"
              onClick={() => onAutoset(trigFreq)}
              title={t.autosetHelp}
              className="rounded-md border border-emerald-400/50 bg-emerald-400/10 px-2 py-0.5 font-sans text-[11px] font-semibold text-emerald-300 hover:bg-emerald-400/20"
            >
              {t.autoset}
            </button>
          )}
        </span>
      </div>

      <div className={`flex min-h-0 flex-col @min-[720px]:flex-row ${fill ? "flex-1" : ""}`}>
        {/* The screen */}
        <div ref={boxRef} className={`relative min-w-0 flex-1 bg-[#050912] ${fill ? "min-h-[160px]" : ""}`} style={{ height: screenHeight }} title={view === "yt" ? t.markerHint : undefined}>
          <svg
            ref={ref}
            width={W}
            height={H}
            viewBox={`0 0 ${W} ${H}`}
            className={`absolute inset-0 block font-mono select-none ${view === "yt" ? "cursor-crosshair" : ""}`}
            role="img"
            aria-label={`${t.views[view]}: ${traces.map((tr) => `${chName(tr)} ${tr.label}`).join(", ")}`}
            onPointerMove={(e) => view === "yt" && setCursor(frac(e))}
            onPointerLeave={() => setCursor(null)}
            onClick={(e) => {
              if (view !== "yt") return;
              const f = frac(e);
              setMarker((m) => (m !== null && f !== null && Math.abs(m - f) < 0.01 ? null : f));
            }}
          >
            <defs>
              <radialGradient id={`${uid}-crt`} cx="50%" cy="50%" r="75%">
                <stop offset="0%" stopColor="#0f1b31" />
                <stop offset="100%" stopColor="#04070f" />
              </radialGradient>
              {/* Phosphor glow: a soft halo around the bright line */}
              <filter id={`${uid}-glow`} x="-5%" y="-20%" width="110%" height="140%">
                {glow}
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              {traces.map((tr, k) => {
                const { top, bottom } = band(k);
                return (
                  <clipPath key={tr.ch} id={`${uid}-clip${k}`}>
                    <rect x={L} y={top - 1} width={R - L} height={bottom - top + 2} />
                  </clipPath>
                );
              })}
              <clipPath id={`${uid}-screen`}>
                <rect x={L} y={T} width={R - L} height={B - T} />
              </clipPath>
            </defs>
            <rect x={L} y={T} width={R - L} height={B - T} fill={`url(#${uid}-crt)`} />

            {view === "yt" && (
              <>
                {graticule(10, rows)}
                {Array.from({ length: 51 }, (_, k) => (
                  <line key={`tx${k}`} x1={L + (k * DX) / 5} x2={L + (k * DX) / 5} y1={T + (rows / 2) * DY - 2.5} y2={T + (rows / 2) * DY + 2.5} stroke="#2b3c5a" />
                ))}
                {Array.from({ length: Math.round((B - T) / minor) + 1 }, (_, k) => (
                  <line key={`ty${k}`} y1={T + k * minor} y2={T + k * minor} x1={L + 5 * DX - 2.5} x2={L + 5 * DX + 2.5} stroke="#2b3c5a" />
                ))}
                {split && traces.slice(0, -1).map((_, k) => <line key={`b${k}`} x1={L} x2={R} y1={band(k).bottom} y2={band(k).bottom} stroke="#3b4d6e" strokeWidth={1.4} />)}
                {triggered && <path d={`M${L + 5 * DX - 5},${T - 1} L${L + 5 * DX + 5},${T - 1} L${L + 5 * DX},${T + 6} Z`} fill="#34d399" />}

                {any &&
                  traces.map((tr, k) => {
                    const s = st[k];
                    const sc = scales[k];
                    if (!s || !sc) return null;
                    const { top, bottom } = band(k);
                    const y = ys(k);
                    // About 0.02 division of noise, as on a real bench scope.
                    const jitter = noise && tr.ch <= 4 ? Math.min(DY, 40) * 0.022 : 0;
                    const yAt = (v: number) => Math.max(top - 4, Math.min(bottom + 4, y(v) + (jitter ? gauss() * jitter : 0)));
                    let d = "";
                    let pen = false;
                    for (const smp of shown) {
                      const v = smp.y[k];
                      if (!Number.isFinite(v)) {
                        pen = false;
                        continue;
                      }
                      d += `${pen ? "L" : "M"}${x(smp.t).toFixed(1)},${yAt(v).toFixed(1)}`;
                      pen = true;
                    }
                    // Split: every channel labels its own band on the left. Overlay: CH1 on the left, CH2 on the right.
                    const left = split || k === 0;
                    const labelled = split || k < 2;
                    const zeroY = y(sc.off);
                    const zeroIn = zeroY >= top - 1 && zeroY <= bottom + 1;
                    const labels = Array.from({ length: divs + 1 }, (_, j) => j).filter((j) => j % labelStep === 0);
                    // The ground marker: beside the labels for CH1 and CH2; inside the screen edge for the others in overlay mode.
                    const inner = !split && k >= 2;
                    const onLeft = split || k % 2 === 0;
                    const gx = inner ? (onLeft ? L + 1 : R - 15) : onLeft ? L - 15 : R + 1;
                    const arrow = onLeft ? "M0,-6 L13,0 L0,6 Z" : "M14,-6 L1,0 L14,6 Z";
                    const mark = tr.ch > 4 ? "M" : String(tr.ch);
                    return (
                      <g key={tr.ch}>
                        {labelled &&
                          labels.map((j) =>
                            split && k > 0 && j === divs ? null : (
                              <text
                                key={j}
                                x={left ? L - 19 : R + 19}
                                y={Math.max(T + 8, Math.min(B, bottom - j * DY + 3.5))}
                                fontSize={10}
                                fill={tr.color}
                                textAnchor={left ? "end" : "start"}
                                opacity={0.85}
                              >
                                {eng(sc.lo + j * sc.perDiv, tr.unit)}
                              </text>
                            ),
                          )}
                        {/* ground marker: where 0 (or the mean, with AC coupling) sits */}
                        {zeroIn ? (
                          <g transform={`translate(${gx},${zeroY})`}>
                            <path d={arrow} fill={tr.color} />
                            <text x={onLeft ? 3 : 6.5} y={3.5} fontSize={9} fontWeight={800} fill="#050912">
                              {mark}
                            </text>
                          </g>
                        ) : (
                          <text x={gx + (onLeft ? 0 : 2)} y={zeroY < top ? top + 10 : bottom - 3} fontSize={10} fontWeight={800} fill={tr.color}>
                            {mark}
                            {zeroY < top ? "↑" : "↓"}
                          </text>
                        )}
                        <g filter={`url(#${uid}-glow)`} clipPath={`url(#${uid}-clip${k})`}>
                          <path d={d} fill="none" stroke={tr.color} strokeWidth={1.6} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={tr.ch > 4 ? "6 2" : undefined} />
                        </g>
                      </g>
                    );
                  })}

                {/* trigger level, on the right edge in the colour of the trigger channel */}
                {trigger === "edge" && trigLevel !== null && scales[tk] && trigTrace && (
                  <g transform={`translate(${R + 1},${Math.max(band(tk).top, Math.min(band(tk).bottom, ys(tk)(trigLevel)))})`}>
                    <path d="M13,-6 L1,0 L13,6 Z" fill={trigTrace.color} opacity={0.9} />
                    <text x={8.5} y={3.2} fontSize={8} fontWeight={800} fill="#050912" textAnchor="middle">
                      T
                    </text>
                  </g>
                )}

                {/* time axis, relative to the trigger point (or to now when rolling) */}
                {Array.from({ length: 11 }, (_, k) =>
                  k % timeStep === 0 ? (
                    <text key={`tl${k}`} x={L + k * DX} y={B + 14} fontSize={10} fill="#7c8aa0" textAnchor={k === 0 ? "start" : k === 10 ? "end" : "middle"}>
                      {eng(w0 + k * (span / 10) - tRef, "s")}
                    </text>
                  ) : null,
                )}

                {/* marker A */}
                {atA && marker !== null && (
                  <g pointerEvents="none">
                    <line x1={L + marker * (R - L)} x2={L + marker * (R - L)} y1={T} y2={B} stroke="#fb923c" strokeWidth={1.2} strokeDasharray="5 4" />
                    <rect x={L + marker * (R - L) - 8} y={T + 1} width={16} height={14} rx={3} fill="#fb923c" />
                    <text x={L + marker * (R - L)} y={T + 11.5} fontSize={10} fontWeight={800} fill="#050912" textAnchor="middle">
                      A
                    </text>
                  </g>
                )}

                {/* hover cursor: a line, its time on the axis, and the value of each channel where it crosses */}
                {at && cursor !== null && (
                  <g pointerEvents="none">
                    <line x1={L + cursor * (R - L)} x2={L + cursor * (R - L)} y1={T} y2={B} stroke="#e2e8f0" strokeOpacity={0.6} strokeWidth={1} />
                    {(() => {
                      const cx = L + cursor * (R - L);
                      const text = eng(at.t - tRef, "s");
                      const w = 12 + text.length * 6.4;
                      return (
                        <g transform={`translate(${Math.max(L, Math.min(R - w, cx - w / 2))},${B + 2})`}>
                          <rect width={w} height={17} rx={4} fill="#e2e8f0" />
                          <text x={w / 2} y={12.5} fontSize={11} fontWeight={700} fill="#050912" textAnchor="middle">
                            {text}
                          </text>
                        </g>
                      );
                    })()}
                    {traces.map((tr, k) => {
                      const v = at.y[k];
                      if (!Number.isFinite(v) || !scales[k]) return null;
                      const cy = Math.max(band(k).top, Math.min(band(k).bottom, ys(k)(v)));
                      const cx = L + cursor * (R - L);
                      return (
                        <g key={tr.ch}>
                          <circle cx={cx} cy={cy} r={4} fill="#050912" stroke={tr.color} strokeWidth={2} />
                          {pill(cx, cy, `${eng(v, tr.unit)}`, tr.color, `p${tr.ch}`)}
                        </g>
                      );
                    })}
                  </g>
                )}
              </>
            )}

            {xy && (
              <>
                {graticule(8, 8)}
                {xs0 && ys1 && traces.length >= 2 && (() => {
                  const ax = traces[0];
                  const ay = traces[1];
                  const px = (v: number) => L + ((v - xs0.off - xs0.lo) / (xs0.hi - xs0.lo)) * (R - L);
                  const py = (v: number) => B - ((v - ys1.off - ys1.lo) / (ys1.hi - ys1.lo)) * (B - T);
                  let d = "";
                  let pen = false;
                  for (const s of shown) {
                    const a = s.y[0];
                    const b = s.y[1];
                    if (!Number.isFinite(a) || !Number.isFinite(b)) {
                      pen = false;
                      continue;
                    }
                    d += `${pen ? "L" : "M"}${px(a).toFixed(1)},${py(b).toFixed(1)}`;
                    pen = true;
                  }
                  const lab = (j: number) => j % 2 === 0;
                  return (
                    <>
                      {Array.from({ length: 9 }, (_, j) =>
                        lab(j) ? (
                          <text key={`xl${j}`} x={L + j * DX} y={B + 14} fontSize={10} fill={ax.color} textAnchor={j === 0 ? "start" : j === 8 ? "end" : "middle"} opacity={0.85}>
                            {eng(xs0.lo + j * xs0.perDiv, ax.unit)}
                          </text>
                        ) : null,
                      )}
                      {Array.from({ length: 9 }, (_, j) =>
                        lab(j) ? (
                          <text key={`yl${j}`} x={L - 6} y={Math.max(T + 8, B - j * ((B - T) / 8) + 3.5)} fontSize={10} fill={ay.color} textAnchor="end" opacity={0.85}>
                            {eng(ys1.lo + j * ys1.perDiv, ay.unit)}
                          </text>
                        ) : null,
                      )}
                      <g filter={`url(#${uid}-glow)`} clipPath={`url(#${uid}-screen)`}>
                        <path d={d} fill="none" stroke="#e879f9" strokeWidth={1.6} strokeLinejoin="round" strokeLinecap="round" />
                      </g>
                      <text x={R + 8} y={T + 12} fontSize={11} fill="#cbd5e1">
                        {t.xyAxes.replace("{x}", `${chName(ax)} ${ax.label}`).replace("{y}", `${chName(ay)} ${ay.label}`)}
                      </text>
                      <text x={R + 8} y={T + 28} fontSize={10} fill="#94a3b8">
                        X {eng(xs0.perDiv, ax.unit)}/div
                      </text>
                      <text x={R + 8} y={T + 42} fontSize={10} fill="#94a3b8">
                        Y {eng(ys1.perDiv, ay.unit)}/div
                      </text>
                    </>
                  );
                })()}
              </>
            )}

            {fft && (
              <>
                {graticule(10, 8)}
                {Array.from({ length: 9 }, (_, j) =>
                  j % 2 === 0 ? (
                    <text key={`db${j}`} x={L - 6} y={Math.max(T + 8, T + (j * (B - T)) / 8 + 3.5)} fontSize={10} fill="#94a3b8" textAnchor="end">
                      {dbTop - (j * dbSpan) / 8} dB
                    </text>
                  ) : null,
                )}
                {(() => {
                  const step = niceStep(fMax, 5);
                  const out = [];
                  for (let f = 0; f <= fMax * 1.0001; f += step)
                    out.push(
                      <text key={`fl${f}`} x={L + (f / fMax) * (R - L)} y={B + 14} fontSize={10} fill="#7c8aa0" textAnchor={f === 0 ? "start" : "middle"}>
                        {eng(f, "Hz")}
                      </text>,
                    );
                  return out;
                })()}
                {traces.map((tr, k) => {
                  const s = specs[k];
                  if (!s) return null;
                  // About one point per pixel: the largest bin in each pixel column keeps the peaks.
                  const pts: string[] = [];
                  const perPx = Math.max(1, Math.floor(fMax / s.df / (R - L)));
                  for (let i = 1; i < s.mags.length && i * s.df <= fMax; i += perPx) {
                    let m = 0;
                    for (let q = i; q < i + perPx && q < s.mags.length; q++) m = Math.max(m, s.mags[q]);
                    const db = 20 * Math.log10(Math.max(m, 1e-12));
                    const yy = T + ((dbTop - db) / dbSpan) * (B - T);
                    pts.push(`${(L + ((i * s.df) / fMax) * (R - L)).toFixed(1)},${Math.min(B, Math.max(T, yy)).toFixed(1)}`);
                  }
                  // The peak: the fundamental of the channel, labelled with its frequency and level.
                  const pk = peakOf(s);
                  const bf = pk.f;
                  const bdb = 20 * Math.log10(Math.max(pk.amp, 1e-12));
                  return (
                    <g key={tr.ch}>
                      <g filter={`url(#${uid}-glow)`} clipPath={`url(#${uid}-screen)`}>
                        <polyline points={pts.join(" ")} fill="none" stroke={tr.color} strokeWidth={1.4} strokeLinejoin="round" />
                      </g>
                      {bdb > dbTop - dbSpan && (
                        <>
                          <circle cx={L + (bf / fMax) * (R - L)} cy={T + ((dbTop - bdb) / dbSpan) * (B - T)} r={3} fill={tr.color} />
                          {pill(R - 150, T + 10 + k * 21, `${eng(bf, "Hz")} · ${bdb.toFixed(1)} dB${tr.unit}`, tr.color, `pk${tr.ch}`)}
                        </>
                      )}
                    </g>
                  );
                })}
              </>
            )}
          </svg>
          {!any && <p className="pointer-events-none absolute inset-x-[70px] top-1/2 -translate-y-1/2 text-center text-[13px] text-slate-400">{t.empty}</p>}
          {any && xy && n < 2 && <p className="pointer-events-none absolute inset-x-[70px] top-1/2 -translate-y-1/2 text-center text-[13px] text-slate-400">{t.xyNeed}</p>}
          {steady && view === "yt" && <p className="pointer-events-none absolute right-6 bottom-6 left-[70px] text-right text-[11px] text-slate-400">ℹ️ {t.steady}</p>}
        </div>

        {/* Measurements beside the screen when there is room */}
        {shownStats.some(Boolean) && (
          <aside
            className="hidden w-[14rem] shrink-0 overflow-y-auto border-l border-slate-800 bg-[#0d1424] text-[11px] @min-[720px]:block"
            style={{ height: screenHeight }}
          >
            {traces.map((tr, k) => {
              const s = shownStats[k];
              if (!s) return null;
              const vs = shownVs[k];
              const row = (label: string, value: string, title?: string) => (
                <span className="flex min-w-0 justify-between gap-1.5" title={title}>
                  <span className="text-slate-500">{label}</span>
                  <span className="truncate font-mono text-slate-100">{value}</span>
                </span>
              );
              const compact = n > 2 && !fill;
              return (
                <div
                  key={tr.ch}
                  className="border-b border-slate-800/80 py-1 pr-2 pl-2.5 leading-[15px]"
                  style={{ boxShadow: `inset 3px 0 0 ${tr.color}` }}
                  title={`${t.min} ${eng(s.min, tr.unit)} · ${t.max} ${eng(s.max, tr.unit)}${s.duty !== null ? ` · ${t.duty} ${(s.duty * 100).toFixed(1)} %` : ""}${s.rise !== null ? ` · ${t.rise} ${eng(s.rise, "s")}` : ""}${s.thd !== null ? ` · ${t.thd} ${(s.thd * 100).toFixed(1)} %` : ""}`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="truncate font-semibold" style={{ color: tr.color }}>
                      {chName(tr)} · {tr.label}
                    </span>
                    <span className="shrink-0 font-mono text-[10px] text-slate-400">
                      <span className="font-sans text-slate-500">{t.now}</span> {eng(s.now, tr.unit)}
                    </span>
                  </div>
                  {isSteady(s) ? (
                    <div className="grid grid-cols-1">{row(t.dc, eng(s.avg, tr.unit))}</div>
                  ) : (
                    <div className="grid grid-cols-2 gap-x-3">
                      {row(t.pp, eng(s.pp, tr.unit))}
                      {row(t.rms, eng(s.rms, tr.unit))}
                      {row("f", s.freq ? eng(s.freq, "Hz") : "–")}
                      {row(t.avg, meanText(s, tr.unit))}
                      {!compact && s.duty !== null && row(t.duty, `${(s.duty * 100).toFixed(1)} %`)}
                      {!compact && s.rise !== null && row(t.rise, eng(s.rise, "s"))}
                      {!compact && s.thd !== null && row(t.thd, `${(s.thd * 100).toFixed(1)} %`)}
                      {vs && (
                        <span className="col-span-2 flex justify-between gap-1.5 text-sky-300" title={`${chName(tr)} ${t.vs} ${chName(traces[0])}`}>
                          <span>{ratioText(vs.gain, traces[0].unit, tr.unit, t.gain)}</span>
                          <span className="font-mono">
                            {vs.phase >= 0 ? "+" : ""}
                            {vs.phase.toFixed(1)}°
                          </span>
                        </span>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </aside>
        )}
      </div>

      {/* Differences between marker A and the cursor, outside the screen so they never cover a trace */}
      {marker !== null && view === "yt" && (
        <div className="flex shrink-0 flex-wrap items-center gap-x-3 gap-y-1 border-t border-slate-800 px-2 py-1 font-mono text-[11px] font-semibold">
          <span className="rounded bg-orange-400 px-1 font-bold text-[#050912]">A</span>
          {at && atA && Math.abs(at.t - atA.t) > 0 ? (
            <>
              <span className="text-orange-300">
                Δt {eng(Math.abs(at.t - atA.t), "s")} · 1/Δt {eng(1 / Math.abs(at.t - atA.t), "Hz")}
              </span>
              {traces.map((tr, k) => (
                <span key={tr.ch} style={{ color: tr.color }}>
                  Δ{chName(tr)} {Number.isFinite(at.y[k]) && Number.isFinite(atA.y[k]) ? eng(at.y[k] - atA.y[k], tr.unit) : "–"}
                </span>
              ))}
            </>
          ) : (
            <span className="font-sans font-normal text-slate-400">{t.markerHint}</span>
          )}
          <button type="button" onClick={() => setMarker(null)} className="ml-auto rounded border border-slate-700 px-1.5 py-0.5 font-sans font-normal text-slate-300 hover:bg-slate-800">
            {t.markerClear}
          </button>
        </div>
      )}

      {/* Measurements under the screen when it is narrow */}
      {shownStats.some(Boolean) && (
        <div className="shrink-0 overflow-x-auto border-t border-slate-800 bg-[#0d1424] @min-[720px]:hidden">
          <table className="w-full min-w-[560px] text-[11px]">
            <thead>
              <tr className="text-[10px] tracking-wider text-slate-500 uppercase">
                <th className="px-2 py-1 text-left font-semibold" />
                {[t.pp, t.rms, t.freq, t.avg, t.duty, `${t.gain} / ${t.phase}`].map((h) => (
                  <th key={h} className="px-2 py-1 text-right font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="font-mono">
              {traces.map((tr, k) => {
                const s = shownStats[k];
                if (!s) return null;
                const vs = shownVs[k];
                return (
                  <tr key={tr.ch} className="border-t border-slate-800/70">
                    <td className="px-2 py-0.5 font-sans font-semibold whitespace-nowrap" style={{ color: tr.color }}>
                      {chName(tr)} · {tr.label}
                    </td>
                    <td className="px-2 text-right text-slate-100">{eng(s.pp, tr.unit)}</td>
                    <td className="px-2 text-right text-slate-300">{eng(s.rms, tr.unit)}</td>
                    <td className="px-2 text-right text-slate-300">{s.freq ? eng(s.freq, "Hz") : "–"}</td>
                    <td className="px-2 text-right text-slate-300">{meanText(s, tr.unit)}</td>
                    <td className="px-2 text-right text-slate-300">{s.duty !== null ? `${(s.duty * 100).toFixed(1)} %` : "–"}</td>
                    <td className="px-2 text-right text-sky-300">{vs ? `${ratioText(vs.gain, traces[0].unit, tr.unit, t.gain)} / ${vs.phase.toFixed(1)}°` : "–"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
