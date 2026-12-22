"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { DemoFrame, Slider, seeded } from "./ui";
import { useText } from "@/i18n/client";
import { diodeCurrent } from "../circuit/physics";
import { useOnScreen } from "../circuit/flow";
import { useStartPaused } from "@/lib/motion";

const TXT = {
  en: {
    title: "Inside a diode: the PN junction",
    subtitle: "Blue dots are electrons (n side), red rings are holes (p side). Apply a voltage across the junction and watch the depletion region, the thin zone without free carriers, change.",
    bias: "Voltage across the diode (anode minus cathode)",
    forward: "Forward bias",
    reverse: "Reverse bias",
    zero: "No bias",
    pSide: "p side (anode)",
    nSide: "n side (cathode)",
    depletion: "depletion region",
    current: "Current",
    note0: "With no voltage, electrons and holes near the junction recombine and leave a region with fixed charges. Its electric field stops more carriers from crossing.",
    noteF: "A forward voltage pushes carriers toward the junction. The depletion region shrinks, and above about 0.7 V carriers cross and a current flows.",
    noteR: "A reverse voltage pulls carriers away from the junction. The depletion region grows and almost no current flows.",
    electrons: "electron",
    holes: "hole",
    pause: "Pause",
    play: "Play",
  },
  ro: {
    title: "În interiorul unei diode: joncțiunea PN",
    subtitle: "Punctele albastre sunt electroni (partea n), inelele roșii sunt goluri (partea p). Aplică o tensiune pe joncțiune și urmărește cum se schimbă regiunea de sarcină spațială, zona subțire fără purtători liberi.",
    bias: "Tensiunea pe diodă (anod minus catod)",
    forward: "Polarizare directă",
    reverse: "Polarizare inversă",
    zero: "Fără polarizare",
    pSide: "partea p (anod)",
    nSide: "partea n (catod)",
    depletion: "regiune de sarcină spațială",
    current: "Curentul",
    note0: "Fără tensiune, electronii și golurile din apropierea joncțiunii se recombină și lasă o regiune cu sarcini fixe. Câmpul ei electric oprește trecerea altor purtători.",
    noteF: "O tensiune directă împinge purtătorii spre joncțiune. Regiunea de sarcină spațială se micșorează, iar peste circa 0,7 V purtătorii trec și apare un curent.",
    noteR: "O tensiune inversă trage purtătorii departe de joncțiune. Regiunea de sarcină spațială crește și aproape nu trece curent.",
    electrons: "electron",
    holes: "gol",
    pause: "Pauză",
    play: "Redă",
  },
};

const W = 620;
const H = 230;
const MID = W / 2;
const N = 26; // carriers per side

type Carrier = { x: number; y: number; vx: number; vy: number };

/** Half-width of the depletion region in px for a bias in volts (wider in reverse, narrower in forward). */
const depletionHalf = (bias: number) => Math.max(6, Math.min(70, 34 * Math.sqrt(Math.max(0.05, 0.75 - bias) / 0.75)));

export function PnJunctionLab() {
  const x = useText(TXT);
  const [bias, setBias] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef<SVGSVGElement>(null);
  const visible = useOnScreen(ref);
  const startPaused = useStartPaused();
  const running = visible && !paused && !startPaused;
  const biasRef = useRef(bias);
  useEffect(() => {
    biasRef.current = bias;
  });

  const initial = useMemo(() => {
    const rand = seeded(7);
    const make = (side: -1 | 1): Carrier[] =>
      Array.from({ length: N }, () => ({
        x: MID + side * (20 + rand() * (MID - 50)),
        y: 28 + rand() * (H - 70),
        vx: (rand() - 0.5) * 30,
        vy: (rand() - 0.5) * 30,
      }));
    return { e: make(1), h: make(-1) };
  }, []);
  const [state, setState] = useState(initial);

  useEffect(() => {
    if (!running) return;
    let raf = 0;
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.max(0, Math.min(0.05, (now - last) / 1000));
      last = now;
      const b = biasRef.current;
      const half = depletionHalf(b);
      // A forward bias pushes electrons left and holes right (toward the junction); reverse does the opposite.
      const drift = b * 70;
      setState((s) => {
        const move = (list: Carrier[], isElectron: boolean) =>
          list.map((c) => {
            let { x: px, y: py, vx, vy } = c;
            // thermal wobble
            vx += (Math.random() - 0.5) * 120 * dt;
            vy += (Math.random() - 0.5) * 120 * dt;
            vx *= 0.96;
            vy *= 0.96;
            const toward = isElectron ? -1 : 1; // direction toward the junction for this carrier
            px += (vx + drift * toward) * dt;
            py += vy * dt;
            if (py < 20 || py > H - 40) {
              vy = -vy;
              py = Math.max(20, Math.min(H - 40, py));
            }
            // Outer walls are the contacts: a carrier pulled against one piles up there and stays on its own
            // side, so the doping stays constant. Carriers only change side through the junction (below).
            if (px < 14) {
              px = 14;
              vx = Math.abs(vx);
            }
            if (px > W - 14) {
              px = W - 14;
              vx = -Math.abs(vx);
            }
            // carriers do not stay inside the depletion region unless forward biased enough to cross it
            const inside = Math.abs(px - MID) < half;
            if (inside && b < 0.7) {
              px = MID + (isElectron ? 1 : -1) * (half + Math.random() * 14);
              vx = (isElectron ? 1 : -1) * Math.abs(vx);
            }
            // forward conduction: above 0.7 V carriers cross to the other side and recombine into the supply
            if (b >= 0.7 && ((isElectron && px < MID - half) || (!isElectron && px > MID + half))) {
              px = isElectron ? W - 14 - Math.random() * 40 : 14 + Math.random() * 40;
            }
            return { x: px, y: py, vx, vy };
          });
        return { e: move(s.e, true), h: move(s.h, false) };
      });
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [running]);

  const half = depletionHalf(bias);
  const i = diodeCurrent(bias, 100);
  const note = bias >= 0.05 ? x.noteF : bias <= -0.05 ? x.noteR : x.note0;
  const mode = bias >= 0.05 ? x.forward : bias <= -0.05 ? x.reverse : x.zero;

  return (
    <DemoFrame title={x.title} subtitle={x.subtitle}>
      <svg ref={ref} viewBox={`0 0 ${W} ${H}`} className="w-full rounded-lg bg-inset" role="img" aria-label={x.title}>
        <rect x={10} y={14} width={MID - 10} height={H - 50} fill="#f472b6" opacity={0.08} />
        <rect x={MID} y={14} width={MID - 10} height={H - 50} fill="#22d3ee" opacity={0.08} />
        <rect x={MID - half} y={14} width={half * 2} height={H - 50} fill="#fbbf24" opacity={0.18} style={{ transition: "all 120ms linear" }} />
        <line x1={MID} y1={14} x2={MID} y2={H - 36} stroke="currentColor" opacity={0.3} strokeDasharray="4 4" />
        {state.h.map((c, k) => (
          <circle key={`h${k}`} cx={c.x} cy={c.y} r={4.2} fill="none" stroke="#f87171" strokeWidth={1.8} />
        ))}
        {state.e.map((c, k) => (
          <circle key={`e${k}`} cx={c.x} cy={c.y} r={3.4} fill="#60a5fa" />
        ))}
        <g fontSize={12} fill="currentColor" textAnchor="middle">
          <text x={MID / 2} y={H - 18} fontWeight={700}>
            {x.pSide}
          </text>
          <text x={MID + MID / 2} y={H - 18} fontWeight={700}>
            {x.nSide}
          </text>
          <text x={MID} y={H - 4} fill="#fbbf24">
            {x.depletion}
          </text>
        </g>
        <g fontSize={11} fill="currentColor" opacity={0.7}>
          <circle cx={26} cy={H - 10} r={3.2} fill="#60a5fa" />
          <text x={34} y={H - 6}>
            {x.electrons}
          </text>
          <circle cx={W - 80} cy={H - 10} r={4} fill="none" stroke="#f87171" strokeWidth={1.8} />
          <text x={W - 72} y={H - 6}>
            {x.holes}
          </text>
        </g>
      </svg>
      <div className="mt-4 grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div className="space-y-3">
          <Slider label={x.bias} value={bias} min={-1} max={1} step={0.01} onChange={setBias} format={(q) => `${q > 0 ? "+" : ""}${q.toFixed(2)} V`} />
          <p className="text-sm text-foreground/75">
            <span className="mr-2 rounded bg-accent/15 px-1.5 py-0.5 text-xs font-semibold text-accent">{mode}</span>
            {note}
          </p>
        </div>
        <div className="space-y-2">
          <div className="rounded-lg bg-soft p-3 text-sm">
            {x.current}: <span className="font-mono text-amber-300">{i > 0 ? `${(i * 1000).toFixed(1)} mA` : "≈ 0"}</span>
          </div>
          <button onClick={() => setPaused((q) => !q)} className="rounded-md border border-border px-2 py-1 text-xs hover:bg-soft-strong">
            {paused ? x.play : x.pause}
          </button>
        </div>
      </div>
    </DemoFrame>
  );
}
