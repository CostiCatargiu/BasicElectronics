// Checks the oscilloscope measurements on signals with known answers.
// Run: npx tsx scripts/test-scope.ts
import { scopeMath } from "../src/components/circuit/Scope";
import type { Sample } from "../src/components/circuit/board";

const { stats, versus, spectrum } = scopeMath;
let failed = 0;
const near = (label: string, got: number | null | undefined, want: number, tol: number) => {
  const ok = got !== null && got !== undefined && Math.abs(got - want) <= tol;
  if (!ok) failed++;
  console.log(`${ok ? "PASS" : "FAIL"} ${label}  (${got ?? "null"} vs ${want})`);
};

/** 2 s of samples at 2 kHz, one channel per function. */
const make = (...fns: ((t: number) => number)[]): Sample[] => Array.from({ length: 4000 }, (_, k) => ({ t: k / 2000, y: fns.map((f) => f(k / 2000)) }));
const f = 5;
const w = 2 * Math.PI * f;

{
  // A sine of 3 V peak, and a second one at 0.5 of its amplitude lagging by 60°.
  const s = make(
    (t) => 3 * Math.sin(w * t),
    (t) => 1.5 * Math.sin(w * t - Math.PI / 3),
  );
  const a = stats(s, 0)!;
  near("sine: frequency 5 Hz", a.freq, 5, 0.01);
  near("sine: RMS 3/√2", a.rms, 3 / Math.SQRT2, 0.005);
  near("sine: duty 50 %", a.duty, 0.5, 0.01);
  near("sine: THD ≈ 0", a.thd, 0, 0.005);
  const v = versus(s, 1, 0, a)!;
  near("gain 0.5", v.gain, 0.5, 0.002);
  near("phase −60°", v.phase, -60, 0.5);
}
{
  // A 0/5 V pulse with 25 % duty: mean 1.25 V, duty 25 %, THD of a 25 % pulse ≈ 1.0 (harmonics 2 to 9).
  const s = make((t) => ((t * f) % 1 < 0.25 ? 5 : 0));
  const a = stats(s, 0)!;
  near("pulse: duty 25 %", a.duty, 0.25, 0.01);
  near("pulse: mean 1.25 V", a.avg, 1.25, 0.02);
}
{
  // A square wave: THD over harmonics 2 to 9 is √(1/9 + 1/25 + 1/49 + 1/81) ≈ 0.428.
  const s = make((t) => ((t * f) % 1 < 0.5 ? 1 : -1));
  near("square: THD ≈ 0.43", stats(s, 0)!.thd, 0.428, 0.02);
}
{
  // An RC step from 0 to 1 with τ = 10 ms: the 10–90 % rise time is τ·ln 9 ≈ 22 ms.
  const tau = 0.01;
  const s = make((t) => {
    const p = (t * f) % 1;
    return p < 0.5 ? 1 - Math.exp(-(p / f) / tau) : Math.exp(-((p - 0.5) / f) / tau);
  });
  near("RC edge: rise time τ·ln 9", stats(s, 0)!.rise, tau * Math.log(9), 0.002);
}
{
  // The spectrum of a 4 V sine at 5 Hz over 2 s: the peak at 5 Hz is about 4 V.
  const s = make((t) => 4 * Math.sin(w * t));
  const sp = spectrum(s, 0, 0, 2)!;
  const k = Math.round(5 / sp.df);
  near("FFT: peak at 5 Hz is 4 V", sp.mags[k], 4, 0.1);
  near("FFT: nothing at 15 Hz", sp.mags[Math.round(15 / sp.df)], 0, 0.02);
}

if (failed) {
  console.log(`\n${failed} failed`);
  process.exit(1);
}
console.log("\nall passed");
