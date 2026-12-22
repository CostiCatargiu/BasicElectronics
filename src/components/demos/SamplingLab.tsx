"use client";

import { useMemo, useState } from "react";
import { Button, DemoFrame, Slider } from "./ui";
import { useI18n, useText } from "@/i18n/client";
import { eng } from "../circuit/physics";

const TXT = {
  en: {
    title: "Sampling a sine",
    subtitle: "Move the two sliders. The purple curve is the real signal, the yellow dots are the samples, and the second curve is the only sine slower than fs / 2 that passes through every sample: what a converter would rebuild.",
    signal: "Signal frequency f",
    rate: "Sampling rate fs",
    period: "Sampling period Ts = 1 / fs",
    nyquist: "Nyquist frequency fs / 2",
    perCycle: "Samples per cycle fs / f",
    alias: "Rebuilt frequency",
    ok: "fs is more than 2f. The samples belong to one sine only, and the rebuilt curve is the original.",
    edge: "fs is exactly 2f. The samples can land on the zero crossings and miss the sine. The theorem needs fs strictly above 2f.",
    bad: "Aliasing: fs is below 2f. The samples also fit a slower sine, and nothing after the converter can tell the two apart.",
    presetSafe: "Safe",
    presetEdge: "Just over fs / 2",
    presetWheel: "Wagon wheel",
    time: "time (s)",
    real: "signal",
    rebuilt: "rebuilt",
    samples: "samples",
    freqAxis: "frequency (Hz)",
    band: "0 to fs / 2",
    wheel: "A wheel turning f times per second, photographed at each sample. The numbers are the frames 0 to 7.",
    forward: "Seems to turn forward",
    backward: "Seems to turn backward",
    still: "Seems to stand still",
    turns: "turns/s",
  },
  ro: {
    title: "Eșantionarea unei sinusoide",
    subtitle: "Mută cele două cursoare. Curba mov este semnalul real, punctele galbene sunt eșantioanele, iar a doua curbă este singura sinusoidă mai lentă decât fs / 2 care trece prin toate eșantioanele: ce ar reconstrui un convertor.",
    signal: "Frecvența semnalului f",
    rate: "Frecvența de eșantionare fs",
    period: "Perioada de eșantionare Ts = 1 / fs",
    nyquist: "Frecvența Nyquist fs / 2",
    perCycle: "Eșantioane pe perioadă fs / f",
    alias: "Frecvența reconstruită",
    ok: "fs este mai mare decât 2f. Eșantioanele aparțin unei singure sinusoide, iar curba reconstruită este chiar originalul.",
    edge: "fs este exact 2f. Eșantioanele pot cădea în trecerile prin zero și pot rata sinusoida. Teorema cere fs strict mai mare decât 2f.",
    bad: "Aliasing: fs este sub 2f. Eșantioanele se potrivesc și cu o sinusoidă mai lentă, iar nimic după convertor nu le mai poate deosebi.",
    presetSafe: "Sigur",
    presetEdge: "Puțin peste fs / 2",
    presetWheel: "Roata căruței",
    time: "timp (s)",
    real: "semnal",
    rebuilt: "reconstruit",
    samples: "eșantioane",
    freqAxis: "frecvență (Hz)",
    band: "0 ... fs / 2",
    wheel: "O roată care face f rotații pe secundă, fotografiată la fiecare eșantion. Numerele sunt cadrele 0 ... 7.",
    forward: "Pare să se rotească înainte",
    backward: "Pare să se rotească înapoi",
    still: "Pare să stea pe loc",
    turns: "rot/s",
  },
};

// Time plot geometry: one second of signal
const W = 600;
const H = 262;
const X0 = 40;
const X1 = W - 12;
const YT = 14;
const YB = H - 44;
// Rounded, so the server and the browser write the same numbers into the SVG.
const r2 = (v: number) => Math.round(v * 100) / 100;
const px = (t: number) => r2(X0 + t * (X1 - X0));
const py = (v: number) => r2(YT + ((1.2 - v) / 2.4) * (YB - YT));

// Frequency strip geometry
const FH = 96;
const FMAX = 42;
const fx = (f: number) => X0 + (Math.min(f, FMAX) / FMAX) * (X1 - X0);
const FY = 52;

export function SamplingLab() {
  const x = useText(TXT);
  const { locale } = useI18n();
  const [f, setF] = useState(3);
  const [fs, setFs] = useState(20);

  const num = (v: number, d: number) => {
    const s = Number(v.toFixed(d)).toString();
    return locale === "ro" ? s.replace(".", ",") : s;
  };
  const engL = (v: number, unit: string) => (locale === "ro" ? eng(v, unit).replace(".", ",") : eng(v, unit));

  const k = Math.round(f / fs);
  const fa = f - k * fs; // signed: the rebuilt sine is sin(2π fa t)
  const state = 2 * f < fs ? "ok" : 2 * f === fs ? "edge" : "bad";
  const recColor = state === "ok" ? "#34d399" : "#f472b6";

  const plot = useMemo(() => {
    const steps = 1500;
    const real: string[] = [];
    const rec: string[] = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      real.push(`${i ? "L" : "M"}${px(t).toFixed(1)},${py(Math.sin(2 * Math.PI * f * t)).toFixed(1)}`);
      rec.push(`${i ? "L" : "M"}${px(t).toFixed(1)},${py(Math.sin(2 * Math.PI * fa * t)).toFixed(1)}`);
    }
    const pts: { t: number; v: number }[] = [];
    for (let n = 0; n / fs <= 1 + 1e-9; n++) pts.push({ t: n / fs, v: Math.sin((2 * Math.PI * f * n) / fs) });
    return { real: real.join(" "), rec: rec.join(" "), pts };
  }, [f, fs, fa]);

  // The wheel: the mark's angle at frames 0..7 is 2π f n / fs. Its apparent speed is fa turns per second.
  const wheel = Array.from({ length: 8 }, (_, n) => {
    const a = 2 * Math.PI * ((f * n) / fs) - Math.PI / 2;
    return { n, cx: r2(60 + 40 * Math.cos(a)), cy: r2(60 + 40 * Math.sin(a)) };
  });
  const motion = Math.abs(fa) < 1e-9 ? x.still : fa > 0 ? x.forward : x.backward;

  const presets: [string, number, number][] = [
    [x.presetSafe, 3, 20],
    [x.presetEdge, 9, 16],
    [x.presetWheel, 23, 24],
  ];

  return (
    <DemoFrame title={x.title} subtitle={x.subtitle}>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div className="space-y-4">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-lg bg-inset" role="img" aria-label={`${x.real}, ${x.samples}, ${x.rebuilt}`}>
            <line x1={X0} x2={X1} y1={py(0)} y2={py(0)} stroke="currentColor" opacity={0.35} />
            {[1, -1].map((v) => (
              <g key={v}>
                <line x1={X0} x2={X1} y1={py(v)} y2={py(v)} stroke="currentColor" opacity={0.12} strokeDasharray="3 4" />
                <text x={X0 - 6} y={py(v) + 4} textAnchor="end" fontSize={12} fill="currentColor" opacity={0.6}>
                  {v}
                </text>
              </g>
            ))}
            {[0, 0.25, 0.5, 0.75, 1].map((t) => (
              <text key={t} x={px(t)} y={YB + 15} textAnchor="middle" fontSize={11} fill="currentColor" opacity={0.6}>
                {num(t, 2)}
              </text>
            ))}
            <path d={plot.real} fill="none" stroke="#7c5cff" strokeWidth={1.6} opacity={0.85} />
            <path d={plot.rec} fill="none" stroke={recColor} strokeWidth={2.5} strokeDasharray={state === "ok" ? "6 5" : undefined} />
            {plot.pts.map((p) => (
              <g key={p.t}>
                <line x1={px(p.t)} x2={px(p.t)} y1={py(0)} y2={py(p.v)} stroke="#fbbf24" strokeWidth={1.2} opacity={0.7} />
                <circle cx={px(p.t)} cy={py(p.v)} r={plot.pts.length > 30 ? 3 : 4.5} fill="#fbbf24" />
              </g>
            ))}
            <g fontSize={12}>
              <text x={X0} y={H - 4} fill="currentColor" opacity={0.6}>
                {x.time}
              </text>
              <text x={X1} y={H - 4} textAnchor="end" fill={recColor} fontWeight={700}>
                {x.rebuilt}: {num(Math.abs(fa), 2)} Hz
              </text>
              <text x={X1 - 150} y={H - 4} textAnchor="end" fill="#fbbf24">
                {x.samples}
              </text>
              <text x={X1 - 240} y={H - 4} textAnchor="end" fill="#7c5cff">
                {x.real}: {num(f, 2)} Hz
              </text>
            </g>
          </svg>

          <svg viewBox={`0 0 ${W} ${FH}`} className="w-full rounded-lg bg-inset" role="img" aria-label={x.freqAxis}>
            <rect x={X0} y={FY - 40} width={fx(fs / 2) - X0} height={40} fill="#34d399" opacity={0.14} />
            <text x={X0 + 4} y={FY - 28} fontSize={11} fill="#34d399">
              {x.band}
            </text>
            <line x1={X0} x2={X1} y1={FY} y2={FY} stroke="currentColor" opacity={0.45} />
            {[0, 10, 20, 30, 40].map((v) => (
              <g key={v}>
                <line x1={fx(v)} x2={fx(v)} y1={FY} y2={FY + 4} stroke="currentColor" opacity={0.5} />
                <text x={fx(v)} y={FY + 16} textAnchor="middle" fontSize={11} fill="currentColor" opacity={0.6}>
                  {v}
                </text>
              </g>
            ))}
            <line x1={fx(fs / 2)} x2={fx(fs / 2)} y1={FY - 40} y2={FY} stroke="#34d399" strokeDasharray="3 3" />
            <line x1={fx(fs)} x2={fx(fs)} y1={FY - 26} y2={FY} stroke="#fbbf24" strokeWidth={2} />
            <text x={fx(fs) + 4} y={FY - 16} fontSize={11} fill="#fbbf24">
              fs
            </text>
            <line x1={fx(f)} x2={fx(f)} y1={FY - 22} y2={FY} stroke="#7c5cff" strokeWidth={3} />
            {state !== "ok" && (
              <>
                <path
                  d={`M${fx(f)},${FY - 22} Q${(fx(f) + fx(Math.abs(fa))) / 2},${FY - 46} ${fx(Math.abs(fa))},${FY - 22}`}
                  fill="none"
                  stroke="#f472b6"
                  strokeWidth={1.5}
                  strokeDasharray="4 3"
                />
                <line x1={fx(Math.abs(fa))} x2={fx(Math.abs(fa))} y1={FY - 22} y2={FY} stroke="#f472b6" strokeWidth={3} />
              </>
            )}
            <text x={X1} y={FH - 6} textAnchor="end" fontSize={11} fill="currentColor" opacity={0.6}>
              {x.freqAxis}
            </text>
          </svg>

          <div className="flex items-center gap-4 rounded-lg bg-inset p-3">
            <svg viewBox="0 0 120 120" className="w-24 shrink-0" role="img" aria-label={x.wheel}>
              <circle cx={60} cy={60} r={52} fill="none" stroke="currentColor" opacity={0.4} strokeWidth={2} />
              <circle cx={60} cy={60} r={4} fill="currentColor" opacity={0.5} />
              {wheel.map((m) => (
                <g key={m.n} opacity={1 - m.n * 0.1}>
                  <circle cx={m.cx} cy={m.cy} r={8} fill={m.n === 0 ? "#fbbf24" : "#f472b6"} opacity={0.85} />
                  <text x={m.cx} y={m.cy + 4} textAnchor="middle" fontSize={10} fontWeight={700} fill="#111">
                    {m.n}
                  </text>
                </g>
              ))}
            </svg>
            <div className="text-sm text-foreground/70">
              <p>{x.wheel}</p>
              <p className="mt-1 font-semibold text-foreground/90">
                {motion}
                {Math.abs(fa) > 1e-9 && `: ${num(Math.abs(fa), 2)} ${x.turns}`}
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <Slider label={x.signal} value={f} min={0.5} max={30} step={0.5} onChange={setF} format={(v) => `${num(v, 1)} Hz`} />
          <Slider label={x.rate} value={fs} min={1} max={40} step={0.5} onChange={setFs} format={(v) => `${num(v, 1)} Hz`} />
          <div className="flex flex-wrap gap-2">
            {presets.map(([label, pf, pfs]) => (
              <Button key={label} primary={f === pf && fs === pfs} onClick={() => {
                  setF(pf);
                  setFs(pfs);
                }}>
                {label}
              </Button>
            ))}
          </div>
          <div className="space-y-2 rounded-lg bg-soft p-3 text-sm">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-xs text-foreground/70">{x.period}</span>
              <span className="whitespace-nowrap font-mono">{engL(1 / fs, "s")}</span>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-xs text-foreground/70">{x.nyquist}</span>
              <span className="whitespace-nowrap font-mono text-[#34d399]">{num(fs / 2, 2)} Hz</span>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-xs text-foreground/70">{x.perCycle}</span>
              <span className="whitespace-nowrap font-mono">{num(fs / f, 2)}</span>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-xs text-foreground/70">{x.alias}</span>
              <span className="whitespace-nowrap font-mono" style={{ color: recColor }}>
                |{num(f, 2)} − {k} · {num(fs, 2)}| = {num(Math.abs(fa), 2)} Hz
              </span>
            </div>
          </div>
          <p className="text-sm text-foreground/70">{x[state]}</p>
        </div>
      </div>
    </DemoFrame>
  );
}
