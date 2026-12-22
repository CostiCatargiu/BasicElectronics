// The formulas behind the animations. Plain functions, so the numbers on screen and the numbers in the
// lesson text come from the same place and can be tested.

/** Ohm's law: current in amperes through a resistor of r ohms with v volts across it. */
export const current = (v: number, r: number) => (r === 0 ? Infinity : v / r);

/** Power in watts. */
export const power = (v: number, i: number) => v * i;

/** Resistors in series. */
export const series = (...rs: number[]) => rs.reduce((a, r) => a + r, 0);

/** Resistors in parallel. */
export const parallel = (...rs: number[]) => 1 / rs.reduce((a, r) => a + 1 / r, 0);

/** Voltage across the lower resistor r2 of a divider driven by v. */
export const divider = (v: number, r1: number, r2: number) => (v * r2) / (r1 + r2);

/** RC time constant in seconds. */
export const tau = (r: number, c: number) => r * c;

/** Capacitor voltage t seconds after a source of v volts is connected through r to an empty capacitor c. */
export const capVoltage = (v: number, r: number, c: number, t: number) => v * (1 - Math.exp(-t / tau(r, c)));

/** Charging current at time t. */
export const capCurrent = (v: number, r: number, c: number, t: number) => (v / r) * Math.exp(-t / tau(r, c));

/**
 * Diode with the constant-drop model: it conducts when the voltage across it reaches vf and then holds
 * vf. Returns the current through a diode in series with a resistor r from a source of v volts.
 */
export const diodeCurrent = (v: number, r: number, vf = 0.7) => (v > vf ? (v - vf) / r : 0);

/** Half-wave rectifier without a capacitor: the output voltage for the source voltage vs. */
export const halfWave = (vs: number, vf = 0.7) => Math.max(0, vs - vf);

/**
 * Half-wave rectifier with a smoothing capacitor c feeding a load r, stepped with a small time step.
 * Returns the output voltage at each sample for a sine source of amplitude vp and frequency f.
 */
export function rectifierWithCap(vp: number, f: number, r: number, c: number, seconds: number, dt = 1e-4, vf = 0.7) {
  const n = Math.round(seconds / dt);
  const out: number[] = [];
  const src: number[] = [];
  let vc = 0;
  for (let k = 0; k < n; k++) {
    const t = k * dt;
    const vs = vp * Math.sin(2 * Math.PI * f * t);
    // The load discharges the capacitor all the time.
    vc -= (vc / (r * c)) * dt;
    // The diode charges it whenever the source, minus the diode drop, is higher than the capacitor.
    if (vs - vf > vc) vc = vs - vf;
    out.push(vc);
    src.push(vs);
  }
  return { out, src, dt };
}

/** Engineering notation: 4700 -> "4.7 kΩ". */
export function eng(value: number, unit: string, digits = 3) {
  // Below a picounit the number is noise (a charged capacitor's current is e^-30 of its start): show 0.
  if (!Number.isFinite(value)) return `∞ ${unit}`;
  if (Math.abs(value) < 1e-12) return `0 ${unit}`;
  const prefixes: [number, string][] = [
    [1e9, "G"],
    [1e6, "M"],
    [1e3, "k"],
    [1, ""],
    [1e-3, "m"],
    [1e-6, "µ"],
    [1e-9, "n"],
    [1e-12, "p"],
  ];
  const a = Math.abs(value);
  const [scale, p] = prefixes.find(([s]) => a >= s) ?? prefixes[prefixes.length - 1];
  const x = value / scale;
  return `${Number(x.toPrecision(digits))} ${p}${unit}`;
}
