"use client";

import { useMemo, useState } from "react";
import { Button, DemoFrame, Slider } from "./ui";
import { useI18n, useText } from "@/i18n/client";
import { eng } from "../circuit/physics";

const TXT = {
  en: {
    title: "Bode plot of a filter",
    subtitle:
      "Pick a filter, then move R, C and the test frequency. The large plot shows the gain and the phase at every frequency on a log axis. The small plot shows the input and the output sine at the test frequency.",
    lowpass: "Low-pass",
    highpass: "High-pass",
    first: "1st order",
    second: "2nd order",
    butterworth: "Butterworth, Q = 0.707",
    resistance: "Resistance R",
    capacitance: "Capacitance C",
    q: "Quality factor Q",
    testF: "Test frequency f",
    fc: "Cut-off frequency",
    f0: "Natural frequency",
    f3: "−3 dB frequency",
    gain: "Gain at f",
    phase: "Phase at f",
    lag: "output lags by",
    lead: "output leads by",
    magnitude: "Magnitude (dB)",
    phaseAxis: "Phase (°)",
    input: "input",
    output: "output",
    periods: "two periods of the test frequency",
    lp1: "Below the cut-off frequency the sine passes almost unchanged. Above it the gain falls by 20 dB, a factor of 10, for every decade, and the phase moves towards −90°.",
    hp1: "Above the cut-off frequency the sine passes almost unchanged. Below it the gain falls by 20 dB for every decade down, and the output leads the input by up to +90°.",
    lp2: "A second-order low-pass falls by 40 dB per decade, twice as steep as one RC. Q shapes the knee: 0.707 gives the flattest passband, a larger Q makes a peak near f₀.",
    hp2: "A second-order high-pass rises by 40 dB per decade below f₀. Q shapes the knee: 0.707 gives the flattest passband, a larger Q makes a peak near f₀.",
    second2: "2nd order: f₀ = 1 / (2π R C), as in a Sallen-Key filter with two equal resistors R and C = √(C₁C₂).",
  },
  ro: {
    title: "Diagrama Bode a unui filtru",
    subtitle:
      "Alege un filtru, apoi mișcă R, C și frecvența de test. Graficul mare arată câștigul și faza la fiecare frecvență, pe o axă logaritmică. Graficul mic arată sinusoida de intrare și cea de ieșire la frecvența de test.",
    lowpass: "Trece-jos",
    highpass: "Trece-sus",
    first: "Ordinul 1",
    second: "Ordinul 2",
    butterworth: "Butterworth, Q = 0,707",
    resistance: "Rezistența R",
    capacitance: "Capacitatea C",
    q: "Factorul de calitate Q",
    testF: "Frecvența de test f",
    fc: "Frecvența de tăiere",
    f0: "Frecvența naturală",
    f3: "Frecvența la −3 dB",
    gain: "Câștigul la f",
    phase: "Faza la f",
    lag: "ieșirea întârzie cu",
    lead: "ieșirea este în avans cu",
    magnitude: "Modul (dB)",
    phaseAxis: "Fază (°)",
    input: "intrare",
    output: "ieșire",
    periods: "două perioade ale frecvenței de test",
    lp1: "Sub frecvența de tăiere sinusoida trece aproape neschimbată. Peste ea câștigul scade cu 20 dB, adică de 10 ori, la fiecare decadă, iar faza se apropie de −90°.",
    hp1: "Peste frecvența de tăiere sinusoida trece aproape neschimbată. Sub ea câștigul scade cu 20 dB la fiecare decadă în jos, iar ieșirea este în avans față de intrare cu până la +90°.",
    lp2: "Un trece-jos de ordinul 2 scade cu 40 dB pe decadă, de două ori mai abrupt decât un singur RC. Q dă forma cotului: 0,707 dă banda de trecere cea mai plată, un Q mai mare face un vârf lângă f₀.",
    hp2: "Un trece-sus de ordinul 2 crește cu 40 dB pe decadă sub f₀. Q dă forma cotului: 0,707 dă banda de trecere cea mai plată, un Q mai mare face un vârf lângă f₀.",
    second2: "Ordinul 2: f₀ = 1 / (2π R C), ca într-un filtru Sallen-Key cu două rezistoare egale R și C = √(C₁C₂).",
  },
};

type Kind = "lp" | "hp";

/** Complex response of the chosen filter at x = f / fc, as magnitude and phase in degrees. */
function response(kind: Kind, order: 1 | 2, q: number, x: number) {
  if (order === 1) {
    const mag = kind === "lp" ? 1 / Math.sqrt(1 + x * x) : x / Math.sqrt(1 + x * x);
    const ph = kind === "lp" ? -Math.atan(x) : Math.PI / 2 - Math.atan(x);
    return { mag, ph: (ph * 180) / Math.PI };
  }
  // H = 1 / (1 - x² + j x / Q) for the low-pass, times -x² for the high-pass.
  const re = 1 - x * x;
  const im = x / q;
  const d = Math.sqrt(re * re + im * im);
  const phLp = -Math.atan2(im, re);
  const mag = kind === "lp" ? 1 / d : (x * x) / d;
  const ph = kind === "lp" ? phLp : Math.PI + phLp;
  return { mag, ph: (ph * 180) / Math.PI };
}

/** Where the gain is 1/√2 of the passband, as a multiple of fc. */
function minus3(kind: Kind, order: 1 | 2, q: number) {
  if (order === 1) return 1;
  const b = 2 - 1 / (q * q);
  const x = Math.sqrt((b + Math.sqrt(b * b + 4)) / 2);
  return kind === "lp" ? x : 1 / x;
}

const W = 620;
const H = 420;
const X0 = 58;
const X1 = 604;
const DEC_MIN = 0; // 1 Hz
const DEC_MAX = 7; // 10 MHz
const MAG_TOP = 26;
const MAG_BOT = 206;
const PH_TOP = 246;
const PH_BOT = 386;
const DB_MAX = 20;
const DB_MIN = -80;

/** Rounded to 0.01 so the server and the browser print the same SVG numbers. */
const r2 = (v: number) => Math.round(v * 100) / 100;
const fx = (f: number) => r2(X0 + ((Math.log10(f) - DEC_MIN) / (DEC_MAX - DEC_MIN)) * (X1 - X0));
const dy = (db: number) => r2(MAG_TOP + ((DB_MAX - db) / (DB_MAX - DB_MIN)) * (MAG_BOT - MAG_TOP));
/** The phase axis spans 90° per order: 0 to −90·order for a low-pass, 0 to +90·order for a high-pass. */
const phRange = (kind: Kind, order: 1 | 2) => (kind === "lp" ? [-90 * order, 0] : [0, 90 * order]);
const phY = (kind: Kind, order: 1 | 2, deg: number) => {
  const [lo, hi] = phRange(kind, order);
  return r2(PH_TOP + ((hi - deg) / (hi - lo)) * (PH_BOT - PH_TOP));
};

export function BodePlotLab({ kind: kind0 = "lp", order: order0 = 1 }: { kind?: Kind; order?: 1 | 2 }) {
  const x = useText(TXT);
  const { locale } = useI18n();
  const num = (s: string) => (locale === "ro" ? s.replace(/\./g, ",") : s);

  const [kind, setKind] = useState<Kind>(kind0);
  const [order, setOrder] = useState<1 | 2>(order0);
  const [rLog, setRLog] = useState(Math.log10(1600));
  const [cLog, setCLog] = useState(-7); // 100 nF
  const [fLog, setFLog] = useState(Math.log10(3000)); // 3 kHz
  const [q, setQ] = useState(0.707);

  const r = Number(Math.pow(10, rLog).toPrecision(3));
  const c = Number(Math.pow(10, cLog).toPrecision(3));
  const f = Number(Math.pow(10, fLog).toPrecision(3));
  const fc = 1 / (2 * Math.PI * r * c);
  const at = response(kind, order, q, f / fc);
  const db = 20 * Math.log10(Math.max(at.mag, 1e-12));
  const f3 = minus3(kind, order, q) * fc;
  const dt = -at.ph / 360 / f; // seconds, positive when the output lags

  const [ph0, ph1] = phRange(kind, order);
  const py = (deg: number) => phY(kind, order, deg);

  const curves = useMemo(() => {
    const mag: string[] = [];
    const ph: string[] = [];
    let gap = true;
    const n = 400;
    for (let k = 0; k <= n; k++) {
      const ff = Math.pow(10, DEC_MIN + ((DEC_MAX - DEC_MIN) * k) / n);
      const rr = response(kind, order, q, ff / fc);
      const d = 20 * Math.log10(Math.max(rr.mag, 1e-12));
      if (d >= DB_MIN) {
        mag.push(`${gap ? "M" : "L"}${fx(ff).toFixed(1)},${dy(Math.min(d, DB_MAX)).toFixed(1)}`);
        gap = false;
      } else gap = true;
      ph.push(`${k ? "L" : "M"}${fx(ff).toFixed(1)},${phY(kind, order, rr.ph).toFixed(1)}`);
    }
    return { mag: mag.join(" "), ph: ph.join(" ") };
  }, [kind, order, q, fc]);

  // Straight-line asymptotes: 0 dB in the passband, ±20·order dB per decade outside it.
  const slope = 20 * order;
  const asym = (() => {
    const xa = fx(fc);
    const decLeft = Math.log10(fc) - DEC_MIN;
    const decRight = DEC_MAX - Math.log10(fc);
    if (kind === "lp") {
      const end = Math.min(decRight, (0 - DB_MIN) / slope);
      return `M${X0},${dy(0)} L${xa},${dy(0)} L${fx(fc * Math.pow(10, end))},${dy(-slope * end)}`;
    }
    const start = Math.min(decLeft, (0 - DB_MIN) / slope);
    return `M${fx(fc / Math.pow(10, start))},${dy(-slope * start)} L${xa},${dy(0)} L${X1},${dy(0)}`;
  })();

  // Time plot: two periods of the test frequency.
  const TW = 360;
  const TH = 150;
  const amp = Math.max(1, at.mag) * 1.15;
  const ty = (v: number) => r2(TH / 2 - (v / amp) * (TH / 2 - 10));
  const tx = (p: number) => r2(10 + (p / 2) * (TW - 20));
  const sine = (g: number, phDeg: number) => {
    const pts: string[] = [];
    for (let k = 0; k <= 160; k++) {
      const p = (2 * k) / 160;
      const v = g * Math.sin(2 * Math.PI * p + (phDeg * Math.PI) / 180);
      pts.push(`${k ? "L" : "M"}${tx(p).toFixed(1)},${ty(v).toFixed(1)}`);
    }
    return pts.join(" ");
  };

  const ticksDb = [20, 0, -20, -40, -60, -80];
  const stepPh = 45;
  const ticksPh: number[] = [];
  for (let d = ph0; d <= ph1; d += stepPh) ticksPh.push(d);
  const decades = Array.from({ length: DEC_MAX - DEC_MIN + 1 }, (_, i) => DEC_MIN + i);
  const minor: number[] = [];
  for (let d = DEC_MIN; d < DEC_MAX; d++) for (let m = 2; m <= 9; m++) minor.push(Math.pow(10, d) * m);

  const fcLabel =
    order === 1 ? (
      <>
        f<sub>c</sub>
      </>
    ) : (
      "f₀"
    );
  const explain = order === 1 ? (kind === "lp" ? x.lp1 : x.hp1) : kind === "lp" ? x.lp2 : x.hp2;
  const signed = (v: number, digits: number) => num(`${v >= 0 ? "+" : "−"}${Math.abs(v).toFixed(digits)}`);
  const fTest = fx(f);
  const in3 = fx(f3) >= X0 && fx(f3) <= X1;

  return (
    <DemoFrame title={x.title} subtitle={x.subtitle}>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div>
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-lg bg-inset" role="img" aria-label={`${x.magnitude}, ${x.phaseAxis}`}>
            {/* frequency grid */}
            {minor.map((m) => (
              <g key={m} stroke="currentColor" opacity={0.08}>
                <line x1={fx(m)} y1={MAG_TOP} x2={fx(m)} y2={MAG_BOT} />
                <line x1={fx(m)} y1={PH_TOP} x2={fx(m)} y2={PH_BOT} />
              </g>
            ))}
            {decades.map((d) => (
              <g key={d}>
                <line x1={fx(10 ** d)} y1={MAG_TOP} x2={fx(10 ** d)} y2={MAG_BOT} stroke="currentColor" opacity={0.2} />
                <line x1={fx(10 ** d)} y1={PH_TOP} x2={fx(10 ** d)} y2={PH_BOT} stroke="currentColor" opacity={0.2} />
                <text x={fx(10 ** d)} y={PH_BOT + 18} textAnchor={d === DEC_MAX ? "end" : d === DEC_MIN ? "start" : "middle"} fontSize={12} fill="currentColor" opacity={0.7}>
                  {eng(10 ** d, "Hz")}
                </text>
              </g>
            ))}
            {ticksDb.map((t) => (
              <g key={t}>
                <line x1={X0} y1={dy(t)} x2={X1} y2={dy(t)} stroke="currentColor" opacity={t === 0 ? 0.35 : 0.15} />
                <text x={X0 - 6} y={dy(t) + 4} textAnchor="end" fontSize={12} fill="currentColor" opacity={0.7}>
                  {t > 0 ? `+${t}` : t < 0 ? `−${-t}` : "0"}
                </text>
              </g>
            ))}
            {ticksPh.map((t) => (
              <g key={t}>
                <line x1={X0} y1={py(t)} x2={X1} y2={py(t)} stroke="currentColor" opacity={t === 0 ? 0.35 : 0.15} />
                <text x={X0 - 6} y={py(t) + 4} textAnchor="end" fontSize={12} fill="currentColor" opacity={0.7}>
                  {t > 0 ? `+${t}` : t < 0 ? `−${-t}` : "0"}
                </text>
              </g>
            ))}
            <rect x={X0} y={MAG_TOP} width={X1 - X0} height={MAG_BOT - MAG_TOP} fill="none" stroke="currentColor" opacity={0.35} />
            <rect x={X0} y={PH_TOP} width={X1 - X0} height={PH_BOT - PH_TOP} fill="none" stroke="currentColor" opacity={0.35} />
            <text x={X0} y={MAG_TOP - 8} fontSize={12} fill="#7c5cff" fontWeight={700}>
              {x.magnitude}
            </text>
            <text x={X0} y={PH_TOP - 8} fontSize={12} fill="#22d3ee" fontWeight={700}>
              {x.phaseAxis}
            </text>

            {/* -3 dB guide and the cut-off frequency */}
            <line x1={X0} y1={dy(-3)} x2={X1} y2={dy(-3)} stroke="#34d399" opacity={0.45} strokeDasharray="2 4" />
            <line x1={fx(fc)} y1={MAG_TOP} x2={fx(fc)} y2={PH_BOT} stroke="currentColor" opacity={0.45} strokeDasharray="4 4" />
            <text x={fx(fc) + 4} y={MAG_BOT - 6} fontSize={13} fill="currentColor" opacity={0.8}>
              f
              <tspan fontSize={10} dy={3}>
                {order === 1 ? "c" : "0"}
              </tspan>
            </text>
            <path d={asym} fill="none" stroke="currentColor" opacity={0.35} strokeDasharray="6 4" />

            <path d={curves.mag} fill="none" stroke="#7c5cff" strokeWidth={2.5} />
            <path d={curves.ph} fill="none" stroke="#22d3ee" strokeWidth={2.5} />

            {in3 && (
              <g>
                <circle cx={fx(f3)} cy={dy(-3)} r={4.5} fill="#34d399" />
                <text x={fx(f3) + (kind === "lp" ? -8 : 8)} y={dy(-3) - 8} fontSize={12} fill="#34d399" fontWeight={700} textAnchor={kind === "lp" ? "end" : "start"}>
                  −3 dB
                </text>
              </g>
            )}

            {/* test frequency */}
            <line x1={fTest} y1={MAG_TOP} x2={fTest} y2={PH_BOT} stroke="#fbbf24" opacity={0.8} strokeDasharray="3 3" />
            {db >= DB_MIN && <circle cx={fTest} cy={dy(Math.min(db, DB_MAX))} r={5} fill="#fbbf24" />}
            <circle cx={fTest} cy={py(at.ph)} r={5} fill="#fbbf24" />
          </svg>

          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              { label: <>{order === 1 ? x.fc : x.f0} {fcLabel}</>, value: num(eng(fc, "Hz")), color: "currentColor" },
              { label: x.f3, value: num(eng(f3, "Hz")), color: "#34d399" },
              { label: x.gain, value: `${signed(db, 1)} dB`, sub: `× ${num(at.mag.toPrecision(3))}`, color: "#7c5cff" },
              { label: x.phase, value: `${signed(at.ph, 1)}°`, color: "#22d3ee" },
            ].map((s, i) => (
              <div key={i} className="rounded-lg bg-soft p-3">
                <div className="text-xs text-foreground/60">{s.label}</div>
                <div className="mt-1 font-mono text-sm font-semibold" style={{ color: s.color }}>
                  {s.value}
                </div>
                {"sub" in s && <div className="font-mono text-xs text-foreground/60">{s.sub}</div>}
              </div>
            ))}
          </div>
          <p className="mt-2 font-mono text-xs text-foreground/55">
            {fcLabel} = 1 / (2π R C) = 1 / (2π · {num(eng(r, "Ω"))} · {num(eng(c, "F"))})
          </p>
          <p className="mt-3 text-sm text-foreground/70">{explain}</p>
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <Button primary={kind === "lp"} onClick={() => setKind("lp")}>
              {x.lowpass}
            </Button>
            <Button primary={kind === "hp"} onClick={() => setKind("hp")}>
              {x.highpass}
            </Button>
            <span className="mx-1 self-center text-foreground/30">|</span>
            <Button primary={order === 1} onClick={() => setOrder(1)}>
              {x.first}
            </Button>
            <Button primary={order === 2} onClick={() => setOrder(2)}>
              {x.second}
            </Button>
          </div>
          <Slider label={x.resistance} value={rLog} min={2} max={5} step={0.005} onChange={setRLog} format={() => num(eng(r, "Ω"))} />
          <Slider label={x.capacitance} value={cLog} min={-9} max={-6} step={0.005} onChange={setCLog} format={() => num(eng(c, "F"))} />
          {order === 2 && (
            <div className="space-y-2">
              <Slider label={x.q} value={q} min={0.3} max={5} step={0.001} onChange={setQ} format={(v) => num(v.toFixed(3))} />
              <Button onClick={() => setQ(0.707)}>{x.butterworth}</Button>
              <p className="text-xs text-foreground/55">{x.second2}</p>
            </div>
          )}
          <Slider label={x.testF} value={fLog} min={0} max={7} step={0.005} onChange={setFLog} format={() => num(eng(f, "Hz"))} />
          <div className="font-mono text-xs text-foreground/60">
            f / {fcLabel} = {num((f / fc).toPrecision(3))}
          </div>

          <svg viewBox={`0 0 ${TW} ${TH}`} className="w-full rounded-lg bg-inset" role="img" aria-label={`${x.input}, ${x.output}`}>
            <line x1={10} y1={TH / 2} x2={TW - 10} y2={TH / 2} stroke="currentColor" opacity={0.3} />
            <line x1={tx(1)} y1={8} x2={tx(1)} y2={TH - 8} stroke="currentColor" opacity={0.15} />
            <line x1={10} y1={ty(1)} x2={TW - 10} y2={ty(1)} stroke="currentColor" opacity={0.12} strokeDasharray="2 3" />
            <line x1={10} y1={ty(-1)} x2={TW - 10} y2={ty(-1)} stroke="currentColor" opacity={0.12} strokeDasharray="2 3" />
            <path d={sine(1, 0)} fill="none" stroke="#fbbf24" strokeWidth={2} />
            <path d={sine(at.mag, at.ph)} fill="none" stroke="#f472b6" strokeWidth={2.5} />
            <text x={14} y={18} fontSize={12} fill="#fbbf24" fontWeight={700}>
              {x.input}
            </text>
            <text x={14} y={TH - 10} fontSize={12} fill="#f472b6" fontWeight={700}>
              {x.output}
            </text>
          </svg>
          <p className="text-xs text-foreground/60">
            {x.periods}. {dt >= 0 ? x.lag : x.lead} {num(eng(Math.abs(dt), "s"))} ({num(Math.abs(at.ph).toFixed(1))}°).
          </p>
        </div>
      </div>
    </DemoFrame>
  );
}
