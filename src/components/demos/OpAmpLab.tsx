"use client";

import { useId, useMemo, useState } from "react";
import { Button, DemoFrame, Slider } from "./ui";
import { useI18n, useText } from "@/i18n/client";
import { AcSource, Ground, Junction, Resistor, Wire } from "../circuit/parts";
import { eng } from "../circuit/physics";

type Mode = "inverting" | "non-inverting";

const TXT = {
  en: {
    title: "Op-amp amplifier lab",
    subtitle:
      "An ideal op-amp with two resistors, driven by a 1 kHz sine. Change the resistors, the input amplitude and the supply, and watch the gain, the phase and the clipping at the rails.",
    inverting: "Inverting",
    nonInverting: "Non-inverting",
    follower: "Voltage follower",
    rin: "Input resistor Rin",
    rg: "Ground resistor Rg",
    rf: "Feedback resistor Rf",
    amp: "Input amplitude (peak)",
    supply: "Supply ±Vs",
    gain: "Gain",
    voutPeak: "Output peak",
    wanted: "wanted",
    phase: "Phase",
    inPhase: "0°, in phase",
    inverted: "180°, inverted",
    rinOut: "Input resistance",
    veryHigh: "very high (op-amp input)",
    maxIn: "Largest input without clipping",
    input: "input",
    output: "output",
    ideal: "without rails",
    rail: "rail",
    time: "time (ms)",
    virtualGround: "v− ≈ 0 V",
    noEffect: "no effect",
    ok: (g: string) => `The output is the input times ${g}. It stays inside the rails, so the sine keeps its shape.`,
    clip: (want: string, vs: string) =>
      `The output would need ${want} peak, but it cannot go past the ±${vs} rails, so the tops of the sine are cut off. Lower the input, the gain, or raise the supply.`,
    model: "The model is an ideal op-amp whose output can reach the supply rails (a rail-to-rail part).",
  },
  ro: {
    title: "Laborator cu amplificatorul operațional",
    subtitle:
      "Un amplificator operațional ideal cu două rezistoare, comandat de o sinusoidă de 1 kHz. Schimbă rezistoarele, amplitudinea de intrare și alimentarea și urmărește amplificarea, faza și limitarea la tensiunile de alimentare.",
    inverting: "Inversor",
    nonInverting: "Neinversor",
    follower: "Repetor de tensiune",
    rin: "Rezistorul de intrare Rin",
    rg: "Rezistorul spre masă Rg",
    rf: "Rezistorul de reacție Rf",
    amp: "Amplitudinea intrării (vârf)",
    supply: "Alimentarea ±Vs",
    gain: "Amplificarea",
    voutPeak: "Vârful ieșirii",
    wanted: "necesar",
    phase: "Faza",
    inPhase: "0°, în fază",
    inverted: "180°, inversată",
    rinOut: "Rezistența de intrare",
    veryHigh: "foarte mare (intrarea AO)",
    maxIn: "Cea mai mare intrare fără limitare",
    input: "intrare",
    output: "ieșire",
    ideal: "fără limite",
    rail: "limită",
    time: "timp (ms)",
    virtualGround: "v− ≈ 0 V",
    noEffect: "fără efect",
    ok: (g: string) => `Ieșirea este intrarea înmulțită cu ${g}. Rămâne între limitele alimentării, deci sinusoida își păstrează forma.`,
    clip: (want: string, vs: string) =>
      `Ieșirea ar avea nevoie de ${want} la vârf, dar nu poate trece de limitele de ±${vs}, așa că vârfurile sinusoidei sunt tăiate. Micșorează intrarea sau amplificarea, ori mărește alimentarea.`,
    model: "Modelul este un amplificator operațional ideal a cărui ieșire ajunge până la tensiunile de alimentare (rail-to-rail).",
  },
};

const R1_VALUES = [1e3, 2.2e3, 4.7e3, 10e3, 22e3, 47e3, 100e3];
const RF_VALUES = [0, 1e3, 2.2e3, 4.7e3, 10e3, 22e3, 47e3, 100e3, 220e3, 470e3, 1e6];

const W = 560;
const H = 230;
const PL = 44;
const PR = 14;
const PT = 14;
const PB = 30;
const PERIODS = 2;
const N = 240;

export function OpAmpLab({ mode: initialMode = "inverting" }: { mode?: Mode }) {
  const x = useText(TXT);
  const { locale } = useI18n();
  const clipId = useId().replace(/:/g, "");
  const [mode, setMode] = useState<Mode>(initialMode);
  const [r1i, setR1i] = useState(3);
  const [rfi, setRfi] = useState(6);
  const [amp, setAmp] = useState(1);
  const [vs, setVs] = useState(12);

  const dec = (s: string) => (locale === "ro" ? s.replace(/(\d)\.(\d)/g, "$1,$2") : s);
  const fmt = (v: number, unit: string) => dec(eng(v, unit));
  const num = (v: number) => dec(String(Number(v.toPrecision(3)))).replace("-", "−");

  const r1 = R1_VALUES[r1i];
  const rf = RF_VALUES[rfi];
  const inv = mode === "inverting";
  const gain = inv ? -rf / r1 : 1 + rf / r1;
  const want = Math.abs(gain) * amp;
  const outPeak = Math.min(want, vs);
  const clipping = want > vs + 1e-9;
  const maxIn = gain === 0 ? Infinity : vs / Math.abs(gain);

  const plot = useMemo(() => {
    const yMax = vs * 1.25;
    const gx = (k: number) => PL + (k / N) * (W - PL - PR);
    const gy = (v: number) => PT + (1 - (v + yMax) / (2 * yMax)) * (H - PT - PB);
    const vin: string[] = [];
    const vout: string[] = [];
    const ideal: string[] = [];
    for (let k = 0; k <= N; k++) {
      const s = Math.sin((2 * Math.PI * PERIODS * k) / N);
      const vi = amp * s;
      const vw = gain * vi;
      const vo = Math.max(-vs, Math.min(vs, vw));
      const c = k ? "L" : "M";
      vin.push(`${c}${gx(k).toFixed(1)},${gy(vi).toFixed(1)}`);
      vout.push(`${c}${gx(k).toFixed(1)},${gy(vo).toFixed(1)}`);
      ideal.push(`${c}${gx(k).toFixed(1)},${gy(vw).toFixed(1)}`);
    }
    const step = vs <= 5 ? 1 : vs <= 10 ? 2 : 5;
    const ticks: number[] = [];
    for (let v = -Math.floor(yMax / step) * step; v <= yMax; v += step) ticks.push(v);
    return { vin: vin.join(" "), vout: vout.join(" "), ideal: ideal.join(" "), gy, gx, ticks };
  }, [amp, gain, vs]);

  const follower = !inv && rf === 0;
  const gainText = inv
    ? `G = −Rf / Rin = −${fmt(rf, "Ω")} / ${fmt(r1, "Ω")} = ${num(gain)}`
    : `G = 1 + Rf / Rg = 1 + ${fmt(rf, "Ω")} / ${fmt(r1, "Ω")} = ${num(gain)}`;

  return (
    <DemoFrame title={x.title} subtitle={x.subtitle}>
      <div className="mb-4 flex flex-wrap gap-2">
        <Button primary={inv} onClick={() => setMode("inverting")}>
          {x.inverting}
        </Button>
        <Button
          primary={!inv && !follower}
          onClick={() => {
            setMode("non-inverting");
            if (rfi === 0) setRfi(6);
          }}
        >
          {x.nonInverting}
        </Button>
        <Button
          primary={follower}
          onClick={() => {
            setMode("non-inverting");
            setRfi(0);
          }}
        >
          {x.follower}
        </Button>
      </div>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="space-y-3">
          <svg viewBox="0 0 560 290" className="w-full rounded-lg bg-inset" role="img" aria-label={`${x.title}: ${gainText}`}>
            {/* op-amp triangle: inverting input on top at y = 120, non-inverting below at y = 180 */}
            <path d="M300,90 L300,210 L400,150 Z" fill="#7c5cff" fillOpacity={0.12} stroke="currentColor" strokeWidth={1.8} strokeLinejoin="round" />
            <text x={308} y={126} fontSize={18} fill="currentColor" fontWeight={700}>
              −
            </text>
            <text x={308} y={186} fontSize={18} fill="currentColor" fontWeight={700}>
              +
            </text>
            <path d="M350,120 L350,102 M350,180 L350,198" stroke="currentColor" strokeWidth={1.8} />
            <text x={356} y={104} fontSize={12} fill="#34d399">
              +{dec(String(vs))} V
            </text>
            <text x={356} y={206} fontSize={12} fill="#34d399">
              −{dec(String(vs))} V
            </text>

            {/* feedback path: output node to the inverting node over the top */}
            <Wire points={[[240, 120], [300, 120]]} />
            <Wire points={[[250, 120], [250, 50], [320, 50]]} />
            <Wire points={[[430, 50], [450, 50], [450, 150]]} />
            {follower ? (
              <>
                <Wire points={[[320, 50], [430, 50]]} color="#fbbf24" />
                <text x={375} y={38} textAnchor="middle" fontSize={13} fontWeight={700} fill="#fbbf24">
                  Rf = 0
                </text>
              </>
            ) : (
              <Resistor a={[320, 50]} b={[430, 50]} label="Rf" value={fmt(rf, "Ω")} color="#fbbf24" />
            )}
            <Junction at={[250, 120]} />
            <Wire points={[[400, 150], [510, 150]]} />
            <Junction at={[450, 150]} />
            <circle cx={514} cy={150} r={4} fill="none" stroke="currentColor" strokeWidth={1.8} />
            <text x={514} y={176} textAnchor="middle" fontSize={13} fontWeight={700} fill="#f472b6">
              Vout
            </text>
            <text x={514} y={192} textAnchor="middle" fontSize={12} fill="#f472b6">
              {fmt(outPeak, "V")}
            </text>

            {inv ? (
              <>
                <Resistor a={[140, 120]} b={[240, 120]} label="Rin" value={fmt(r1, "Ω")} color="#22d3ee" />
                <Wire points={[[60, 120], [140, 120]]} />
                <AcSource a={[60, 260]} b={[60, 120]} label="Vin" value={fmt(amp, "V")} labelSide="right" />
                <Ground at={[60, 260]} />
                <Wire points={[[300, 180], [270, 180], [270, 210]]} />
                <Ground at={[270, 210]} />
                <text x={196} y={152} textAnchor="middle" fontSize={12} fill="currentColor" opacity={0.7}>
                  {x.virtualGround}
                </text>
              </>
            ) : (
              <g opacity={follower ? 0.35 : 1}>
                <Resistor a={[140, 120]} b={[240, 120]} label="Rg" value={follower ? x.noEffect : fmt(r1, "Ω")} color="#22d3ee" />
                <Wire points={[[140, 120], [140, 136]]} />
                <Ground at={[140, 136]} />
              </g>
            )}
            {!inv && (
              <>
                <Wire points={[[60, 180], [300, 180]]} />
                <AcSource a={[60, 260]} b={[60, 180]} label="Vin" value={fmt(amp, "V")} labelSide="right" />
                <Ground at={[60, 260]} />
              </>
            )}
          </svg>

          <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-lg bg-inset" role="img" aria-label={`${x.input}, ${x.output}`}>
            <defs>
              <clipPath id={clipId}>
                <rect x={PL} y={PT} width={W - PL - PR} height={H - PT - PB} />
              </clipPath>
            </defs>
            {plot.ticks.map((v) => (
              <g key={v}>
                <line x1={PL} x2={W - PR} y1={plot.gy(v)} y2={plot.gy(v)} stroke="currentColor" opacity={v === 0 ? 0.35 : 0.1} />
                <text x={PL - 6} y={plot.gy(v) + 4} textAnchor="end" fontSize={11} fill="currentColor" opacity={0.6}>
                  {v < 0 ? `−${-v}` : v}
                </text>
              </g>
            ))}
            {[0, 0.5, 1, 1.5, 2].map((ms) => (
              <text key={ms} x={plot.gx((ms / 2) * N)} y={H - 12} textAnchor="middle" fontSize={11} fill="currentColor" opacity={0.6}>
                {dec(String(ms))}
              </text>
            ))}
            <text x={W - PR} y={H - 1} textAnchor="end" fontSize={11} fill="currentColor" opacity={0.6}>
              {x.time}
            </text>
            {[vs, -vs].map((v) => (
              <g key={v}>
                <line x1={PL} x2={W - PR} y1={plot.gy(v)} y2={plot.gy(v)} stroke="#34d399" strokeDasharray="6 4" strokeWidth={1.5} />
                <text x={W - PR - 4} y={plot.gy(v) + (v > 0 ? -5 : 13)} textAnchor="end" fontSize={11} fill="#34d399">
                  {x.rail} {v > 0 ? "+" : "−"}
                  {dec(String(vs))} V
                </text>
              </g>
            ))}
            <g clipPath={`url(#${clipId})`}>
              {clipping && <path d={plot.ideal} fill="none" stroke="#f472b6" strokeWidth={1.5} strokeDasharray="4 4" opacity={0.5} />}
              <path d={plot.vin} fill="none" stroke="#22d3ee" strokeWidth={2.5} />
              <path d={plot.vout} fill="none" stroke="#f472b6" strokeWidth={2.5} />
            </g>
            <g fontSize={12} fontWeight={700}>
              <text x={PL + 8} y={PT + 14} fill="#22d3ee">
                {x.input}
              </text>
              <text x={PL + 70} y={PT + 14} fill="#f472b6">
                {x.output}
              </text>
              {clipping && (
                <text x={PL + 140} y={PT + 14} fill="#f472b6" opacity={0.6} fontWeight={400}>
                  - - {x.ideal}
                </text>
              )}
            </g>
          </svg>
          <div className="rounded-lg bg-soft p-3 font-mono text-sm">{gainText}</div>
        </div>

        <div className="space-y-4">
          <Slider
            label={inv ? x.rin : x.rg}
            value={r1i}
            min={0}
            max={R1_VALUES.length - 1}
            step={1}
            onChange={setR1i}
            format={(i) => fmt(R1_VALUES[i], "Ω")}
          />
          <Slider label={x.rf} value={rfi} min={0} max={RF_VALUES.length - 1} step={1} onChange={setRfi} format={(i) => fmt(RF_VALUES[i], "Ω")} />
          <Slider label={x.amp} value={amp} min={0.05} max={3} step={0.05} onChange={setAmp} format={(v) => fmt(v, "V")} />
          <Slider label={x.supply} value={vs} min={3} max={15} step={0.5} onChange={setVs} format={(v) => `±${dec(String(v))} V`} />

          <div className="grid grid-cols-2 gap-2 text-sm">
            {[
              { k: "gain", label: x.gain, value: `${num(gain)} (${gain === 0 ? "−∞" : num(20 * Math.log10(Math.abs(gain)))} dB)` },
              { k: "out", label: x.voutPeak, value: fmt(outPeak, "V"), note: clipping ? `${x.wanted} ${fmt(want, "V")}` : undefined, hot: clipping },
              { k: "phase", label: x.phase, value: inv && gain !== 0 ? x.inverted : x.inPhase },
              { k: "rin", label: x.rinOut, value: inv ? fmt(r1, "Ω") : x.veryHigh },
              { k: "max", label: x.maxIn, value: fmt(maxIn, "V") },
            ].map((r) => (
              <div key={r.k} className={`rounded-lg p-2.5 ${r.hot ? "bg-[#f472b6]/10" : "bg-soft"}`}>
                <div className="text-xs text-foreground/65">{r.label}</div>
                <div className={`font-mono ${r.hot ? "text-[#f472b6]" : "text-accent-2"}`}>{r.value}</div>
                {r.note && <div className="font-mono text-xs text-[#f472b6]/80">{r.note}</div>}
              </div>
            ))}
          </div>

          <p className={`rounded-lg p-3 text-sm ${clipping ? "bg-[#f472b6]/10" : "bg-soft"}`}>
            {clipping ? x.clip(fmt(want, "V"), fmt(vs, "V")) : x.ok(num(gain))}
          </p>
          <p className="text-xs text-foreground/55">{x.model}</p>
        </div>
      </div>
    </DemoFrame>
  );
}
