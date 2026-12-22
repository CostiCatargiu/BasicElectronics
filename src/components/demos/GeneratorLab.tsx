"use client";

import { useRef, useState } from "react";
import { DemoFrame, Slider } from "./ui";
import { useText } from "@/i18n/client";
import { useStartPaused } from "@/lib/motion";
import { useOnScreen, usePhases } from "../circuit/flow";
import { eng } from "../circuit/physics";

const TXT = {
  en: {
    title: "A generator: a magnet turning inside a coil",
    subtitle:
      "Turn the magnet faster, add turns to the coil or use a stronger magnet, and watch the voltage. Almost every power station makes electricity this way, solar panels being the main exception; only the turbine that turns the magnet differs.",
    speed: "Rotation speed",
    turns: "Turns of wire in the coil N",
    field: "Magnetic field B",
    peak: "Peak voltage",
    rms: "Effective (RMS) value",
    freq: "Frequency",
    lamp: "6 V lamp",
    still: "The magnet is still: the field through the coil does not change, so there is no voltage.",
    formula: "e(t) = N · B · A · ω · sin(ωt), with A = 10 cm² and ω = 2π · f",
    mains: "A two-pole generator in a power station turns at 3 000 rotations per minute: 50 rotations per second, so the mains changes direction 100 times a second (50 Hz). Generators with more poles turn slower for the same 50 Hz.",
    rpm: "rot/s",
    pause: "Pause",
    play: "Play",
    coil: "coil",
    north: "N",
    south: "S",
    now: "now",
  },
  ro: {
    title: "Un generator: un magnet care se rotește într-o bobină",
    subtitle:
      "Rotește magnetul mai repede, pune mai multe spire în bobină sau un magnet mai puternic și urmărește tensiunea. Aproape orice centrală produce electricitate așa, principala excepție fiind panourile solare; diferă doar turbina care învârte magnetul.",
    speed: "Viteza de rotație",
    turns: "Numărul de spire al bobinei N",
    field: "Inducția magnetică B",
    peak: "Tensiunea de vârf",
    rms: "Valoarea efectivă",
    freq: "Frecvența",
    lamp: "Bec de 6 V",
    still: "Magnetul stă pe loc: câmpul prin bobină nu se schimbă, deci nu apare nicio tensiune.",
    formula: "e(t) = N · B · A · ω · sin(ωt), cu A = 10 cm² și ω = 2π · f",
    mains: "Un generator cu doi poli dintr-o centrală se rotește cu 3 000 de rotații pe minut: 50 de rotații pe secundă, deci tensiunea din priză își schimbă sensul de 100 de ori pe secundă (50 Hz). Generatoarele cu mai mulți poli se rotesc mai încet pentru aceiași 50 Hz.",
    rpm: "rot/s",
    pause: "Pauză",
    play: "Pornește",
    coil: "bobină",
    north: "N",
    south: "S",
    now: "acum",
  },
};

/** Area of the coil, m² (10 cm²). */
const AREA = 10e-4;
/** How many seconds of the voltage the graph shows. */
const WINDOW = 2;

export function GeneratorLab() {
  const x = useText(TXT);
  const [f, setF] = useState(1);
  const [turns, setTurns] = useState(500);
  const [b, setB] = useState(0.5);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const visible = useOnScreen(ref);
  const startPaused = useStartPaused();
  const [userPlay, setUserPlay] = useState<boolean | null>(null);
  const running = visible && !paused && (userPlay ?? !startPaused);
  // Rotations made so far: the magnet angle is 2π times this.
  const [rev] = usePhases([f], running);
  const omega = 2 * Math.PI * f;
  const peak = turns * b * AREA * omega;
  const theta = 2 * Math.PI * rev;
  const now = peak * Math.sin(theta);
  const rms = peak / Math.SQRT2;
  const glow = Math.min(1, (rms / 6) ** 2);

  // The voltage over the last WINDOW seconds, drawn from the present angle backwards.
  const W = 440;
  const H = 150;
  const scale = Math.max(1, Math.ceil(peak / 2) * 2);
  const path = Array.from({ length: 221 }, (_, k) => {
    const tau = WINDOW * (1 - k / 220);
    const v = peak * Math.sin(theta - omega * tau);
    return `${k ? "L" : "M"}${((k / 220) * W).toFixed(1)},${(H / 2 - (v / scale) * (H / 2 - 8)).toFixed(1)}`;
  }).join(" ");

  const toggle = () => {
    if (!running) {
      setPaused(false);
      setUserPlay(true);
    } else setPaused(true);
  };

  return (
    <DemoFrame title={x.title} subtitle={x.subtitle}>
      <div ref={ref} className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="space-y-3">
          <svg viewBox="0 0 520 250" className="w-full rounded-lg bg-inset" role="img" aria-label={x.title}>
            {/* coil: loops of copper around the magnet */}
            <g stroke="#d97706" strokeWidth={4} fill="none" opacity={0.9}>
              {Array.from({ length: 7 }, (_, k) => (
                <ellipse key={k} cx={130} cy={50 + k * 25} rx={95} ry={9} />
              ))}
            </g>
            <text x={130} y={238} textAnchor="middle" fontSize={12} fill="currentColor" opacity={0.7}>
              {x.coil} · N = {turns}
            </text>
            {/* the rotating magnet */}
            <g transform={`rotate(${(theta * 180) / Math.PI} 130 125)`}>
              <rect x={70} y={112} width={60} height={26} rx={5} fill="#f87171" />
              <rect x={130} y={112} width={60} height={26} rx={5} fill="#60a5fa" />
              <text x={100} y={130} textAnchor="middle" fontSize={15} fontWeight={800} fill="#0b1020">
                {x.north}
              </text>
              <text x={160} y={130} textAnchor="middle" fontSize={15} fontWeight={800} fill="#0b1020">
                {x.south}
              </text>
            </g>
            <circle cx={130} cy={125} r={4} fill="currentColor" />
            {/* wires to the lamp */}
            <path d="M225,60 L300,60 L300,95" fill="none" stroke="currentColor" strokeWidth={2} />
            <path d="M225,190 L300,190 L300,155" fill="none" stroke="currentColor" strokeWidth={2} />
            <circle cx={300} cy={125} r={44} fill="#fbbf24" opacity={0.6 * glow} />
            <circle cx={300} cy={125} r={28} fill="#fbbf24" fillOpacity={0.12 + 0.7 * glow} stroke="currentColor" strokeWidth={2} />
            <path d="M282,107 L318,143 M282,143 L318,107" stroke="currentColor" strokeWidth={2} />
            <text x={300} y={212} textAnchor="middle" fontSize={12} fill="currentColor" opacity={0.75}>
              {x.lamp}
            </text>
            {/* live meter */}
            <rect x={360} y={95} width={145} height={60} rx={8} fill="var(--panel)" stroke="#22d3ee" strokeWidth={1.4} />
            <text x={432} y={118} textAnchor="middle" fontSize={11} fill="#22d3ee">
              e ({x.now})
            </text>
            <text x={432} y={143} textAnchor="middle" fontSize={20} fontWeight={800} fontFamily="var(--font-geist-mono), monospace" fill="#22d3ee">
              {eng(Math.abs(now) < 1e-9 ? 0 : now, "V")}
            </text>
          </svg>
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-lg bg-[#050912]" role="img" aria-label={x.formula}>
            <line x1={0} x2={W} y1={H / 2} y2={H / 2} stroke="#2b3c5a" />
            {[0.25, 0.5, 0.75].map((k) => (
              <line key={k} x1={k * W} x2={k * W} y1={0} y2={H} stroke="#17223a" strokeDasharray="2 4" />
            ))}
            <path d={path} fill="none" stroke="#facc15" strokeWidth={2} />
            <text x={6} y={14} fontSize={11} fill="#facc15">
              +{eng(scale, "V")}
            </text>
            <text x={6} y={H - 4} fontSize={11} fill="#facc15">
              −{eng(scale, "V")}
            </text>
            <text x={W - 6} y={H - 4} textAnchor="end" fontSize={11} fill="#7c8aa0">
              {WINDOW} s
            </text>
          </svg>
          <div className="flex items-center justify-between gap-2 text-xs text-foreground/60">
            <span>{f === 0 ? x.still : x.formula}</span>
            <button type="button" onClick={toggle} className="shrink-0 rounded-md border border-border px-2 py-1 hover:bg-soft-strong">
              {running ? x.pause : x.play}
            </button>
          </div>
        </div>
        <div className="space-y-5">
          <Slider label={x.speed} value={f} min={0} max={5} step={0.1} onChange={setF} format={(v) => `${v.toFixed(1)} ${x.rpm}`} />
          <Slider label={x.turns} value={turns} min={50} max={2000} step={50} onChange={setTurns} format={(v) => String(v)} />
          <Slider label={x.field} value={b} min={0.1} max={1} step={0.05} onChange={setB} format={(v) => `${v.toFixed(2)} T`} />
          <dl className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-lg bg-soft p-3">
              <dt className="text-foreground/60">{x.peak}</dt>
              <dd className="font-mono text-lg text-amber-300">{eng(peak, "V")}</dd>
            </div>
            <div className="rounded-lg bg-soft p-3">
              <dt className="text-foreground/60">{x.rms}</dt>
              <dd className="font-mono text-lg">{eng(rms, "V")}</dd>
            </div>
            <div className="col-span-2 rounded-lg bg-soft p-3">
              <dt className="text-foreground/60">{x.freq}</dt>
              <dd className="font-mono text-lg">{eng(f, "Hz")}</dd>
            </div>
          </dl>
          <p className="text-xs text-foreground/60">{x.mains}</p>
        </div>
      </div>
    </DemoFrame>
  );
}
