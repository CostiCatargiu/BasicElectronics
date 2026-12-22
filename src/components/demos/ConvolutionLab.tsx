"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Button, DemoFrame, Slider } from "./ui";
import { useI18n, useText } from "@/i18n/client";
import { useOnScreen } from "../circuit/flow";
import { useStartPaused } from "@/lib/motion";

const TXT = {
  en: {
    title: "Convolution, one output sample at a time",
    subtitle:
      "Flip h, slide it to position n, multiply it with x sample by sample, and add the products. That sum is one output sample y[n]. Move n and watch y[n] being built.",
    input: "Input x[n]",
    pulse: "Pulse",
    step: "Step",
    ramp: "Ramp",
    response: "Impulse response h[n]",
    ma: "Moving average",
    exp: "Decaying exponential",
    length: "Length M",
    decay: "Decay a",
    shift: "Shift n",
    play: "Play",
    pause: "Pause",
    prev: "n − 1",
    next: "n + 1",
    panelX: "x[k], the input",
    panelH: "h[n − k], h flipped and shifted to n",
    panelHGhost: "faint: h[k] before the flip",
    panelP: "x[k] · h[n − k], the products",
    panelY: "y[n], the output so far",
    sum: "sum",
    none: "h[n − k] does not overlap x[k] here, so every product is 0 and y[n] = 0.",
    overlap: (a: number, b: number, count: number) =>
      `The flipped h overlaps x from k = ${a} to k = ${b}: ${count} non-zero product${count === 1 ? "" : "s"}, added into one output sample.`,
    terms: "terms",
    maFormula: (m: number) => `h[n] = 1/${m} for n = 0 … ${m - 1}`,
    expFormula: "h[n] = (1 − a) · aⁿ for n ≥ 0, like a sampled RC circuit",
    xPulse: "x[n] = 1 for n = 0 … 3",
    xStep: "x[n] = 1 for n ≥ 0",
    xRamp: "x[n] = 0.25 · n for n ≥ 0",
  },
  ro: {
    title: "Convoluția, câte un eșantion de ieșire",
    subtitle:
      "Oglindește h, deplasează-l în poziția n, înmulțește-l cu x eșantion cu eșantion și adună produsele. Suma este un eșantion de ieșire y[n]. Mișcă n și urmărește cum se construiește y[n].",
    input: "Intrarea x[n]",
    pulse: "Impuls dreptunghiular",
    step: "Treaptă",
    ramp: "Rampă",
    response: "Răspunsul la impuls h[n]",
    ma: "Medie mobilă",
    exp: "Exponențială descrescătoare",
    length: "Lungimea M",
    decay: "Factorul a",
    shift: "Deplasarea n",
    play: "Pornește",
    pause: "Pauză",
    prev: "n − 1",
    next: "n + 1",
    panelX: "x[k], intrarea",
    panelH: "h[n − k], h oglindit și deplasat la n",
    panelHGhost: "estompat: h[k] înainte de oglindire",
    panelP: "x[k] · h[n − k], produsele",
    panelY: "y[n], ieșirea de până acum",
    sum: "suma",
    none: "Aici h[n − k] nu se suprapune cu x[k], deci toate produsele sunt 0 și y[n] = 0.",
    overlap: (a: number, b: number, count: number) =>
      `h oglindit se suprapune cu x de la k = ${a} la k = ${b}: ${count} ${count === 1 ? "produs nenul" : "produse nenule"}, adunate într-un singur eșantion de ieșire.`,
    terms: "termeni",
    maFormula: (m: number) => `h[n] = 1/${m} pentru n = 0 … ${m - 1}`,
    expFormula: "h[n] = (1 − a) · aⁿ pentru n ≥ 0, ca un circuit RC eșantionat",
    xPulse: "x[n] = 1 pentru n = 0 … 3",
    xStep: "x[n] = 1 pentru n ≥ 0",
    xRamp: "x[n] = 0,25 · n pentru n ≥ 0",
  },
};

type XKind = "pulse" | "step" | "ramp";
type HKind = "ma" | "exp";

const KMIN = -6;
const KMAX = 18;
const NMIN = -3;
const NMAX = 16;
const W = 760;
const LEFT = 64;
const RIGHT = 740;
const PANEL = 128;
const STEM = 70;

const ks = Array.from({ length: KMAX - KMIN + 1 }, (_, i) => KMIN + i);
const px = (k: number) => LEFT + ((k - KMIN) / (KMAX - KMIN)) * (RIGHT - LEFT);

function xOf(kind: XKind, k: number) {
  if (k < 0) return 0;
  if (kind === "pulse") return k <= 3 ? 1 : 0;
  if (kind === "step") return 1;
  return 0.25 * k;
}

function hOf(kind: HKind, m: number, len: number, a: number) {
  if (m < 0) return 0;
  if (kind === "ma") return m < len ? 1 / len : 0;
  return (1 - a) * Math.pow(a, m);
}

function Stems({
  y0,
  values,
  max,
  color,
  opacity = 1,
  radius = 3.5,
  hollow = false,
}: {
  y0: number;
  values: { k: number; v: number }[];
  max: number;
  color: string;
  opacity?: number;
  radius?: number;
  hollow?: boolean;
}) {
  const base = y0 + 100;
  return (
    <g opacity={opacity}>
      {values.map(({ k, v }) => {
        const top = base - (v / max) * STEM;
        return (
          <g key={k}>
            {Math.abs(v) > 1e-12 && <line x1={px(k)} y1={base} x2={px(k)} y2={top} stroke={color} strokeWidth={2} />}
            <circle
              cx={px(k)}
              cy={top}
              r={Math.abs(v) > 1e-12 ? radius : 2}
              fill={hollow ? "none" : color}
              stroke={color}
              strokeWidth={hollow ? 1.5 : 0}
            />
          </g>
        );
      })}
    </g>
  );
}

function Axis({ y0, label, title, note }: { y0: number; label: string; title: string; note?: string }) {
  const base = y0 + 100;
  return (
    <g>
      <text x={LEFT - 40} y={y0 + 14} fontSize={14} fontWeight={600} fill="currentColor">
        {title}
      </text>
      {note && (
        <text x={RIGHT} y={y0 + 14} fontSize={11} textAnchor="end" fill="currentColor" opacity={0.55}>
          {note}
        </text>
      )}
      <line x1={LEFT - 12} y1={base} x2={RIGHT + 10} y2={base} stroke="currentColor" opacity={0.35} />
      {ks
        .filter((k) => k % 2 === 0)
        .map((k) => (
          <text key={k} x={px(k)} y={base + 16} fontSize={12} textAnchor="middle" fill="currentColor" opacity={0.55}>
            {k}
          </text>
        ))}
      <text x={RIGHT + 14} y={base + 4} fontSize={12} fill="currentColor" opacity={0.7} fontStyle="italic">
        {label}
      </text>
    </g>
  );
}

export function ConvolutionLab() {
  const x = useText(TXT);
  const { locale } = useI18n();
  const [xKind, setXKind] = useState<XKind>("pulse");
  const [hKind, setHKind] = useState<HKind>("ma");
  const [len, setLen] = useState(4);
  const [a, setA] = useState(0.7);
  const [n, setN] = useState(2);
  const startPaused = useStartPaused();
  const [play, setPlay] = useState<boolean | null>(null);
  const playing = play ?? !startPaused;
  const box = useRef<HTMLDivElement>(null);
  const visible = useOnScreen(box);

  useEffect(() => {
    if (!playing || !visible) return;
    const id = window.setInterval(() => setN((p) => (p >= NMAX ? NMIN : p + 1)), 750);
    return () => window.clearInterval(id);
  }, [playing, visible]);

  const fmt = (v: number) => {
    const s = String(Number(v.toFixed(3)));
    return locale === "ro" ? s.replace(".", ",") : s;
  };

  const data = useMemo(() => {
    const xs = ks.map((k) => ({ k, v: xOf(xKind, k) }));
    const h0 = ks.map((k) => ({ k, v: hOf(hKind, k, len, a) }));
    // y[m] = sum over k of x[k] h[m - k]; x is zero for k below 0, so the sum starts at k = 0.
    const yAt = (m: number) => {
      let s = 0;
      for (let k = 0; k <= m; k++) s += xOf(xKind, k) * hOf(hKind, m - k, len, a);
      return s;
    };
    const ys = ks.map((k) => ({ k, v: yAt(k) }));
    const xMax = Math.max(1e-9, ...xs.map((p) => p.v));
    const hMax = Math.max(1e-9, ...h0.map((p) => p.v));
    const yMax = Math.max(1e-9, ...ys.map((p) => p.v));
    return { xs, h0, ys, xMax, hMax, yMax };
  }, [xKind, hKind, len, a]);

  const flipped = ks.map((k) => ({ k, v: hOf(hKind, n - k, len, a) }));
  const products = ks.map((k) => ({ k, v: xOf(xKind, k) * hOf(hKind, n - k, len, a) }));
  const nonzero = products.filter((p) => Math.abs(p.v) > 1e-12);
  const yNow = nonzero.reduce((s, p) => s + p.v, 0);
  const pMax = data.xMax * data.hMax;
  const done = data.ys.filter((p) => p.k <= n);
  const ahead = data.ys.filter((p) => p.k > n);

  const shown = nonzero.slice(0, 4).map((p) => `${fmt(xOf(xKind, p.k))} · ${fmt(hOf(hKind, n - p.k, len, a))}`);
  const more = nonzero.length > 4 ? ` + … (${nonzero.length} ${x.terms})` : "";
  const equation = nonzero.length
    ? `y[${n}] = ${shown.join(" + ")}${more} = ${fmt(yNow)}`
    : `y[${n}] = 0`;
  const sentence = nonzero.length ? x.overlap(nonzero[0].k, nonzero[nonzero.length - 1].k, nonzero.length) : x.none;

  const y1 = 24;
  const y2 = y1 + PANEL;
  const y3 = y2 + PANEL;
  const y4 = y3 + PANEL;
  const H = y4 + PANEL;
  const lo = nonzero.length ? px(nonzero[0].k) - 12 : 0;
  const hi = nonzero.length ? px(nonzero[nonzero.length - 1].k) + 12 : 0;

  const changeN = (v: number) => {
    setPlay(false);
    setN(Math.max(NMIN, Math.min(NMAX, v)));
  };

  return (
    <DemoFrame title={x.title} subtitle={x.subtitle}>
      <div ref={box} className="space-y-4">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="space-y-2">
            <div className="text-sm text-foreground/80">{x.input}</div>
            <div className="flex flex-wrap gap-2">
              <Button primary={xKind === "pulse"} onClick={() => setXKind("pulse")}>
                {x.pulse}
              </Button>
              <Button primary={xKind === "step"} onClick={() => setXKind("step")}>
                {x.step}
              </Button>
              <Button primary={xKind === "ramp"} onClick={() => setXKind("ramp")}>
                {x.ramp}
              </Button>
            </div>
            <div className="font-mono text-xs text-foreground/60">
              {xKind === "pulse" ? x.xPulse : xKind === "step" ? x.xStep : x.xRamp}
            </div>
          </div>
          <div className="space-y-2">
            <div className="text-sm text-foreground/80">{x.response}</div>
            <div className="flex flex-wrap gap-2">
              <Button primary={hKind === "ma"} onClick={() => setHKind("ma")}>
                {x.ma}
              </Button>
              <Button primary={hKind === "exp"} onClick={() => setHKind("exp")}>
                {x.exp}
              </Button>
            </div>
            {hKind === "ma" ? (
              <Slider label={x.length} value={len} min={2} max={6} step={1} onChange={setLen} format={(q) => String(q)} />
            ) : (
              <Slider label={x.decay} value={a} min={0.3} max={0.9} step={0.05} onChange={setA} format={(q) => fmt(q)} />
            )}
            <div className="font-mono text-xs text-foreground/60">{hKind === "ma" ? x.maFormula(len) : x.expFormula}</div>
          </div>
          <div className="space-y-2">
            <Slider label={x.shift} value={n} min={NMIN} max={NMAX} step={1} onChange={changeN} format={(q) => String(q)} />
            <div className="flex flex-wrap gap-2">
              <Button primary onClick={() => setPlay(!playing)}>
                {playing ? x.pause : x.play}
              </Button>
              <Button onClick={() => changeN(n - 1)} disabled={n <= NMIN}>
                {x.prev}
              </Button>
              <Button onClick={() => changeN(n + 1)} disabled={n >= NMAX}>
                {x.next}
              </Button>
            </div>
          </div>
        </div>

        <svg viewBox={`0 0 ${W + 30} ${H}`} className="w-full rounded-lg bg-inset" role="img" aria-label={`${x.title}. ${equation}`}>
          {nonzero.length > 0 && (
            <rect x={lo} y={y1 + 20} width={hi - lo} height={y4 - y1 - 6} rx={6} fill="#f472b6" opacity={0.08} />
          )}
          <line x1={px(n)} y1={20} x2={px(n)} y2={H - 10} stroke="currentColor" strokeDasharray="4 4" opacity={0.35} />
          <text x={px(n)} y={14} fontSize={12} textAnchor="middle" fill="currentColor" opacity={0.75}>
            k = n = {n}
          </text>

          <Axis y0={y1} label="k" title={x.panelX} />
          <Stems y0={y1} values={data.xs} max={data.xMax} color="#7c5cff" />

          <Axis y0={y2} label="k" title={x.panelH} note={x.panelHGhost} />
          <Stems y0={y2} values={data.h0} max={data.hMax} color="currentColor" opacity={0.18} radius={3} hollow />
          <Stems y0={y2} values={flipped} max={data.hMax} color="#22d3ee" />

          <Axis y0={y3} label="k" title={x.panelP} note={`${x.sum} = ${fmt(yNow)}`} />
          <Stems y0={y3} values={products} max={pMax} color="#f472b6" />
          {nonzero.length > 0 &&
            nonzero.length <= 6 &&
            nonzero.map((p) => (
              <text
                key={p.k}
                x={px(p.k)}
                y={y3 + 100 - (p.v / pMax) * STEM - 8}
                fontSize={11}
                textAnchor="middle"
                fill="#f472b6"
              >
                {fmt(p.v)}
              </text>
            ))}

          <Axis y0={y4} label="n" title={x.panelY} />
          <Stems y0={y4} values={ahead} max={data.yMax} color="currentColor" opacity={0.15} radius={3} hollow />
          <Stems y0={y4} values={done} max={data.yMax} color="#fbbf24" />
          {n >= KMIN && (
            <g>
              <circle cx={px(n)} cy={y4 + 100 - (yNow / data.yMax) * STEM} r={7} fill="none" stroke="#34d399" strokeWidth={2.5} />
              <text
                x={px(n) + 10}
                y={y4 + 100 - (yNow / data.yMax) * STEM - 8}
                fontSize={13}
                fontWeight={700}
                fill="#34d399"
              >
                y[{n}] = {fmt(yNow)}
              </text>
            </g>
          )}
        </svg>

        <div className="rounded-lg bg-soft p-3 font-mono text-sm">
          <span className="text-accent-2">{equation}</span>
        </div>
        <p className="text-sm text-foreground/70">{sentence}</p>
      </div>
    </DemoFrame>
  );
}
