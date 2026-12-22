"use client";

import { useMemo, useState } from "react";
import { Button, DemoFrame, Slider } from "./ui";
import { useI18n, useText } from "@/i18n/client";

const TXT = {
  en: {
    title: "Build a wave from sines",
    subtitle: "Pick a wave and add harmonics one by one. The purple curve is the sum so far, the dashed curve is the target, and the bars below are the amplitude spectrum.",
    square: "Square",
    sawtooth: "Sawtooth",
    triangle: "Triangle",
    highest: "Highest harmonic n",
    used: "Sines in the sum",
    peak: "Peak of the sum",
    overshoot: "Overshoot, as a share of the jump",
    overshootNone: "none (no jump)",
    power: "Power captured",
    target: "target",
    sum: "partial sum",
    newest: "newest harmonic",
    spectrum: "Amplitude of each harmonic",
    harmonic: "harmonic n (frequency n · f₀)",
    periods: "two periods",
    explain: {
      square: "Only odd harmonics, with amplitudes 4/(πn). Raise n: the sum gets closer, but the ripple next to each jump stays about 9 % of the jump high. It only gets narrower.",
      sawtooth: "Every harmonic is there, with amplitudes 2/(πn) and alternating signs. The overshoot at the mid-period jump climbs towards the same 9 % as the square wave, only more slowly: 7 % at n = 25.",
      triangle: "Odd harmonics that fall as 1/n², so three or four sines already look right. The wave has no jump, so there is no overshoot.",
    },
  },
  ro: {
    title: "Construiește o undă din sinusoide",
    subtitle: "Alege o undă și adaugă armonicile una câte una. Curba mov este suma de până acum, curba punctată este ținta, iar barele de dedesubt sunt spectrul de amplitudine.",
    square: "Dreptunghiulară",
    sawtooth: "Dinte de fierăstrău",
    triangle: "Triunghiulară",
    highest: "Cea mai mare armonică n",
    used: "Sinusoide în sumă",
    peak: "Vârful sumei",
    overshoot: "Supracreșterea, din înălțimea saltului",
    overshootNone: "zero (fără salt)",
    power: "Puterea cuprinsă",
    target: "ținta",
    sum: "suma parțială",
    newest: "ultima armonică",
    spectrum: "Amplitudinea fiecărei armonici",
    harmonic: "armonica n (frecvența n · f₀)",
    periods: "două perioade",
    explain: {
      square: "Doar armonici impare, cu amplitudinile 4/(πn). Crește n: suma se apropie, dar oscilația de lângă fiecare salt rămâne la circa 9 % din înălțimea saltului. Doar se îngustează.",
      sawtooth: "Apar toate armonicile, cu amplitudinile 2/(πn) și semne alternante. Supracreșterea de la saltul de la jumătatea perioadei urcă spre aceiași 9 % ca la unda dreptunghiulară, doar mai încet: 7 % la n = 25.",
      triangle: "Armonici impare care scad ca 1/n², deci trei sau patru sinusoide arată deja bine. Unda nu are salt, deci nu are supracreștere.",
    },
  },
};

type Wave = "square" | "sawtooth" | "triangle";
const WAVES: Wave[] = ["square", "sawtooth", "triangle"];
const MAX_N = 40;

/** Sine coefficient b_n of each wave, for a peak value of 1 and a period of 1. */
function coeff(w: Wave, n: number) {
  if (w === "square") return n % 2 ? 4 / (Math.PI * n) : 0;
  if (w === "sawtooth") return ((n % 2 ? 1 : -1) * 2) / (Math.PI * n);
  if (n % 2 === 0) return 0;
  return (((n - 1) / 2) % 2 ? -1 : 1) * (8 / (Math.PI * Math.PI * n * n));
}

/** The exact wave at a phase given in cycles. */
function target(w: Wave, phase: number) {
  const u = phase - Math.floor(phase);
  if (w === "square") return u < 0.5 ? 1 : -1;
  if (w === "sawtooth") return u < 0.5 ? 2 * u : 2 * u - 2;
  return (2 / Math.PI) * Math.asin(Math.sin(2 * Math.PI * u));
}

/** Mean power of each wave with a peak of 1: 1 for the square, 1/3 for the sawtooth and the triangle. */
const POWER: Record<Wave, number> = { square: 1, sawtooth: 1 / 3, triangle: 1 / 3 };

function partial(w: Wave, nMax: number, phase: number) {
  let s = 0;
  for (let n = 1; n <= nMax; n++) {
    const b = coeff(w, n);
    if (b) s += b * Math.sin(2 * Math.PI * n * phase);
  }
  return s;
}

// Time plot geometry
const W = 600;
const H = 250;
const X0 = 36;
const X1 = W - 12;
const YT = 14;
const YB = H - 26;
const YMAX = 1.45;
const px = (cycles: number) => X0 + (cycles / 2) * (X1 - X0);
const py = (v: number) => YT + ((YMAX - v) / (2 * YMAX)) * (YB - YT);

// Spectrum geometry
const SH = 170;
const SB = SH - 30;
const ST = 16;
const SMAX = 1.6;
const sx = (n: number) => X0 + ((n - 0.5) / MAX_N) * (X1 - X0);
const sy = (a: number) => SB - (a / SMAX) * (SB - ST);

export function FourierLab() {
  const x = useText(TXT);
  const { locale } = useI18n();
  const [wave, setWave] = useState<Wave>("square");
  const [nMax, setNMax] = useState(5);

  const num = (v: number, d: number) => {
    const s = v.toFixed(d);
    return locale === "ro" ? s.replace(".", ",") : s;
  };

  const data = useMemo(() => {
    const steps = 800;
    const tgt: string[] = [];
    const sum: string[] = [];
    let newestN = 0;
    for (let n = nMax; n >= 1; n--) {
      if (coeff(wave, n)) {
        newestN = n;
        break;
      }
    }
    const bNew = newestN ? coeff(wave, newestN) : 0;
    const nw: string[] = [];
    for (let i = 0; i <= steps; i++) {
      const c = (2 * i) / steps;
      tgt.push(`${i ? "L" : "M"}${px(c).toFixed(1)},${py(target(wave, c)).toFixed(1)}`);
      sum.push(`${i ? "L" : "M"}${px(c).toFixed(1)},${py(partial(wave, nMax, c)).toFixed(1)}`);
      nw.push(`${i ? "L" : "M"}${px(c).toFixed(1)},${py(bNew * Math.sin(2 * Math.PI * newestN * c)).toFixed(1)}`);
    }
    // The peak needs a fine grid: next to a jump the first ripple is only about 1/(2n) of a period wide.
    let peak = -Infinity;
    const fine = 4000;
    for (let i = 0; i <= fine; i++) {
      const v = partial(wave, nMax, i / fine);
      if (v > peak) peak = v;
    }
    let used = 0;
    let p = 0;
    for (let n = 1; n <= nMax; n++) {
      const b = coeff(wave, n);
      if (b) {
        used++;
        p += (b * b) / 2;
      }
    }
    return { tgt: tgt.join(" "), sum: sum.join(" "), nw: nw.join(" "), peak, used, power: p / POWER[wave], newestN };
  }, [wave, nMax]);

  const hasJump = wave !== "triangle";
  const labelled = [1, 2, 3, 4, 5, 6, 7].filter((n) => coeff(wave, n) !== 0).slice(0, 3);

  return (
    <DemoFrame title={x.title} subtitle={x.subtitle}>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div className="space-y-4">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-lg bg-inset" role="img" aria-label={`${x.target}, ${x.sum}`}>
            {[1, 0, -1].map((v) => (
              <g key={v}>
                <line x1={X0} x2={X1} y1={py(v)} y2={py(v)} stroke="currentColor" opacity={v === 0 ? 0.35 : 0.15} strokeDasharray={v === 0 ? undefined : "3 4"} />
                <text x={X0 - 6} y={py(v) + 4} textAnchor="end" fontSize={12} fill="currentColor" opacity={0.6}>
                  {v}
                </text>
              </g>
            ))}
            <line x1={px(1)} x2={px(1)} y1={YT} y2={YB} stroke="currentColor" opacity={0.12} />
            <path d={data.nw} fill="none" stroke="#f472b6" strokeWidth={1.5} opacity={0.75} />
            <path d={data.tgt} fill="none" stroke="currentColor" strokeWidth={1.5} strokeDasharray="5 4" opacity={0.55} />
            <path d={data.sum} fill="none" stroke="#7c5cff" strokeWidth={2.5} />
            {hasJump && (
              <line x1={X0} x2={X1} y1={py(data.peak)} y2={py(data.peak)} stroke="#fbbf24" strokeWidth={1} strokeDasharray="2 3" opacity={0.8} />
            )}
            <g fontSize={12}>
              <text x={X0 + 6} y={H - 8} fill="currentColor" opacity={0.6}>
                {x.periods}
              </text>
              <text x={X1} y={H - 8} textAnchor="end" fill="#7c5cff" fontWeight={700}>
                {x.sum}
              </text>
              <text x={X1 - 120} y={H - 8} textAnchor="end" fill="currentColor" opacity={0.7}>
                {x.target}
              </text>
              <text x={X1 - 190} y={H - 8} textAnchor="end" fill="#f472b6">
                {x.newest} (n = {data.newestN})
              </text>
            </g>
          </svg>

          <svg viewBox={`0 -12 ${W} ${SH + 12}`} className="w-full rounded-lg bg-inset" role="img" aria-label={x.spectrum}>
            <text x={X0} y={12} fontSize={12} fill="currentColor" opacity={0.7}>
              {x.spectrum}
            </text>
            <line x1={X0} x2={X1} y1={SB} y2={SB} stroke="currentColor" opacity={0.4} />
            {Array.from({ length: MAX_N }, (_, i) => i + 1).map((n) => {
              const a = Math.abs(coeff(wave, n));
              if (!a) return null;
              const on = n <= nMax;
              const bw = ((X1 - X0) / MAX_N) * 0.6;
              return (
                <rect
                  key={n}
                  x={sx(n) - bw / 2}
                  y={sy(a)}
                  width={bw}
                  height={Math.max(1, SB - sy(a))}
                  rx={1.5}
                  fill={on ? "#22d3ee" : "currentColor"}
                  opacity={on ? 0.9 : 0.15}
                />
              );
            })}
            {labelled.map((n) => (
              <text key={n} x={sx(n)} y={sy(Math.abs(coeff(wave, n))) - 4} textAnchor="middle" fontSize={11} fill="currentColor" opacity={0.8}>
                {num(Math.abs(coeff(wave, n)), 2)}
              </text>
            ))}
            {[1, 5, 10, 15, 20, 25, 30, 35, 40].map((n) => (
              <text key={n} x={sx(n)} y={SB + 14} textAnchor="middle" fontSize={11} fill="currentColor" opacity={0.6}>
                {n}
              </text>
            ))}
            <text x={X1} y={SH - 3} textAnchor="end" fontSize={11} fill="currentColor" opacity={0.6}>
              {x.harmonic}
            </text>
          </svg>
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {WAVES.map((w) => (
              <Button key={w} primary={wave === w} onClick={() => setWave(w)}>
                {x[w]}
              </Button>
            ))}
          </div>
          <Slider label={x.highest} value={nMax} min={1} max={MAX_N} step={1} onChange={setNMax} format={(v) => `${v}`} />
          <div className="space-y-2 rounded-lg bg-soft p-3 text-sm">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-xs text-foreground/70">{x.used}</span>
              <span className="whitespace-nowrap font-mono">{data.used}</span>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-xs text-foreground/70">{x.peak}</span>
              <span className="whitespace-nowrap font-mono text-[#fbbf24]">{num(data.peak, 3)}</span>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-xs text-foreground/70">{x.overshoot}</span>
              <span className="whitespace-nowrap font-mono">{hasJump ? `${num(Math.max(0, ((data.peak - 1) / 2) * 100), 1)} %` : x.overshootNone}</span>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-xs text-foreground/70">{x.power}</span>
              <span className="whitespace-nowrap font-mono text-accent-2">{num(data.power * 100, 1)} %</span>
            </div>
          </div>
          <p className="text-sm text-foreground/70">{x.explain[wave]}</p>
        </div>
      </div>
    </DemoFrame>
  );
}
