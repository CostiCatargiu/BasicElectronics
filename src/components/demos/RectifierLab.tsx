"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { DemoFrame, Slider } from "./ui";
import { useText } from "@/i18n/client";
import { AcSource, Capacitor, Diode, Junction, Resistor, Wire } from "../circuit/parts";
import { FlowLayer, speedFor, useOnScreen, type Pt } from "../circuit/flow";
import { eng, rectifierWithCap } from "../circuit/physics";
import { useStartPaused } from "@/lib/motion";

const TXT = {
  en: {
    title: "Half-wave rectifier",
    subtitle: "An AC source feeds a diode and a load resistor. The dots show the current: it flows only while the source is above the diode drop (0.7 V). Add a smoothing capacitor to hold the voltage between the peaks.",
    peak: "Source peak voltage",
    cap: "Smoothing capacitor",
    none: "none",
    load: "Load R",
    source: "source",
    output: "output across R",
    ripple: "Ripple (peak to peak)",
    avg: "Average output",
    conducting: "The diode conducts",
    blocking: "The diode blocks",
    pause: "Pause",
    play: "Play",
    withCap: "With the capacitor the diode conducts only briefly near each peak and charges it. In between, the capacitor feeds the load, so the output falls slowly.",
    noCap: "Without a capacitor the output follows the positive half-waves and drops to zero in the negative ones.",
  },
  ro: {
    title: "Redresor monoalternanță",
    subtitle: "O sursă de curent alternativ alimentează o diodă și un rezistor de sarcină. Punctele arată curentul: trece doar cât timp sursa este peste căderea pe diodă (0,7 V). Adaugă un condensator de filtrare ca să țină tensiunea între vârfuri.",
    peak: "Tensiunea de vârf a sursei",
    cap: "Condensator de filtrare",
    none: "fără",
    load: "Sarcina R",
    source: "sursa",
    output: "ieșirea pe R",
    ripple: "Ondulația (vârf la vârf)",
    avg: "Ieșirea medie",
    conducting: "Dioda conduce",
    blocking: "Dioda blochează",
    pause: "Pauză",
    play: "Redă",
    withCap: "Cu condensatorul, dioda conduce doar scurt lângă fiecare vârf și îl încarcă. Între vârfuri condensatorul alimentează sarcina, deci ieșirea scade încet.",
    noCap: "Fără condensator, ieșirea urmărește semialternanțele pozitive și cade la zero în cele negative.",
  },
};

const F = 50; // Hz of the source
const SECONDS = 0.04; // two periods shown in the graph
const VF = 0.7;

const LEFT_B: Pt = [80, 220];
const LEFT_T: Pt = [80, 60];

export function RectifierLab() {
  const x = useText(TXT);
  const [vp, setVp] = useState(10);
  const [cLog, setCLog] = useState(-3.7); // 200 µF: about 1.5 V of ripple at 10 V and 500 Ω, so the effect is visible
  const [useCap, setUseCap] = useState(true);
  const [rLoad, setRLoad] = useState(500);
  const [paused, setPaused] = useState(false);
  const [time, setTime] = useState(0);
  const ref = useRef<SVGSVGElement>(null);
  const visible = useOnScreen(ref);
  const startPaused = useStartPaused();
  const running = visible && !paused && !startPaused;

  const c = Math.pow(10, cLog);
  // The whole waveform is computed once per setting. Two seconds of warm-up make it settle.
  const sim = useMemo(() => {
    const dt = 1e-4;
    const warm = 0.3;
    const full = rectifierWithCap(vp, F, rLoad, useCap ? c : 1e-9, warm + SECONDS, dt, VF);
    const skip = Math.round(warm / dt);
    return { out: full.out.slice(skip), src: full.src.slice(skip), dt };
  }, [vp, rLoad, c, useCap]);

  useEffect(() => {
    if (!running) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.max(0, (now - last) / 1000);
      last = now;
      // The waveform plays at 1/20 of real speed (one 20 ms period takes 0.4 s), so the eye can follow it.
      setTime((t) => (t + dt * 0.05) % SECONDS);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running]);

  const k = Math.max(0, Math.min(sim.out.length - 1, Math.floor(time / sim.dt)));
  const vs = sim.src[k];
  const vo = sim.out[k];
  const conducting = vs - VF > vo - 1e-9 && vs > VF;
  // Current into the capacitor and the load: when the diode conducts the source supplies the load and
  // charges the capacitor, otherwise only the capacitor feeds the load.
  const iLoad = vo / rLoad;
  const speed = speedFor(iLoad, vp / 200, 150);

  const min = Math.min(...sim.out);
  const max = Math.max(...sim.out);
  const avg = sim.out.reduce((a, q) => a + q, 0) / sim.out.length;

  const GW = 440;
  const GH = 170;
  const gx = (t: number) => 30 + (t / SECONDS) * (GW - 40);
  const gy = (volts: number) => GH / 2 - (volts / (vp * 1.1)) * (GH / 2 - 14);
  const pathOf = (arr: number[]) => arr.filter((_, i) => i % 20 === 0).map((vv, i) => `${i ? "L" : "M"}${gx(i * 20 * sim.dt).toFixed(1)},${gy(vv).toFixed(1)}`).join(" ");

  return (
    <DemoFrame title={x.title} subtitle={x.subtitle}>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <svg ref={ref} viewBox="0 0 470 290" className="w-full rounded-lg bg-inset" role="img" aria-label={x.title}>
          <Wire points={[LEFT_T, [110, 60]]} />
          <Wire points={[[210, 60], [260, 60], [380, 60]]} />
          <Wire points={[[380, 60], [380, 100]]} />
          <Wire points={[[380, 190], [380, 220], LEFT_B]} />
          <Wire points={[[260, 60], [260, 100]]} />
          <Wire points={[[260, 190], [260, 220]]} />
          <AcSource a={LEFT_B} b={LEFT_T} label="~" labelSide="left" />
          <Diode a={[110, 60]} b={[210, 60]} label="D" on={conducting} />
          <Capacitor a={[260, 100]} b={[260, 190]} label="C" value={useCap ? eng(c, "F") : x.none} labelSide="left" color={useCap ? undefined : "#94a3b8"} />
          <Resistor a={[380, 100]} b={[380, 190]} label="R" value={eng(rLoad, "Ω")} labelSide="right" />
          <Junction at={[260, 60]} />
          <Junction at={[260, 220]} />
          <FlowLayer
            flows={[
              ...(conducting ? [{ points: [LEFT_B, LEFT_T, [260, 60]] as Pt[], speed: 70, spacing: 26 }] : []),
              { points: [[260, 60], [380, 60], [380, 100], [380, 190], [380, 220], [260, 220]] as Pt[], speed: speed, spacing: 26, color: "#fbbf24" },
            ]}
            paused={!running}
          />
          <g fontSize={12} fill="currentColor" textAnchor="middle">
            <text x={160} y={96} fill={conducting ? "#fbbf24" : "currentColor"} fontWeight={700}>
              {conducting ? x.conducting : x.blocking}
            </text>
            <text x={235} y={262} opacity={0.8}>
              v(t) = {vs.toFixed(1)} V → {vo.toFixed(1)} V
            </text>
          </g>
        </svg>

        <div className="space-y-4">
          <svg viewBox={`0 0 ${GW} ${GH}`} className="w-full rounded-lg bg-inset" role="img" aria-label={`${x.source}, ${x.output}`}>
            <path d={`M30,${GH / 2} L${GW - 10},${GH / 2}`} stroke="currentColor" opacity={0.25} />
            <path d={pathOf(sim.src)} fill="none" stroke="#a78bfa" strokeWidth={1.6} opacity={0.7} />
            <path d={pathOf(sim.out)} fill="none" stroke="#fbbf24" strokeWidth={2.6} />
            <line x1={gx(time)} y1={8} x2={gx(time)} y2={GH - 8} stroke="currentColor" opacity={0.4} strokeDasharray="3 3" />
            <circle cx={gx(time)} cy={gy(vo)} r={4} fill="#fbbf24" />
            <text x={34} y={14} fontSize={10} fill="#a78bfa">
              {x.source}
            </text>
            <text x={GW - 12} y={14} fontSize={10} fill="#fbbf24" textAnchor="end">
              {x.output}
            </text>
          </svg>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={useCap} onChange={(e) => setUseCap(e.target.checked)} />
            {x.cap}
          </label>
          <Slider label={x.peak} value={vp} min={3} max={15} step={0.5} onChange={setVp} format={(q) => `${q} V`} />
          <Slider label={x.cap} value={cLog} min={-4.3} max={-2} step={0.01} onChange={setCLog} format={() => eng(c, "F")} />
          <Slider label={x.load} value={rLoad} min={100} max={2000} step={50} onChange={setRLoad} format={(q) => eng(q, "Ω")} />
          <dl className="grid grid-cols-2 gap-2 text-sm">
            <div className="rounded-lg bg-soft p-2.5">
              <dt className="text-xs text-foreground/60">{x.avg}</dt>
              <dd className="font-mono">{eng(avg, "V")}</dd>
            </div>
            <div className="rounded-lg bg-soft p-2.5">
              <dt className="text-xs text-foreground/60">{x.ripple}</dt>
              <dd className="font-mono">{useCap ? eng(max - min, "V") : "–"}</dd>
            </div>
          </dl>
          <div className="flex items-center gap-3">
            <button onClick={() => setPaused((q) => !q)} className="rounded-md border border-border px-2 py-1 text-xs hover:bg-soft-strong">
              {paused ? x.play : x.pause}
            </button>
            <p className="text-xs text-foreground/60">{useCap ? x.withCap : x.noCap}</p>
          </div>
        </div>
      </div>
    </DemoFrame>
  );
}
