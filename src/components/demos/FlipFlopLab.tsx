"use client";

import { useEffect, useRef, useState } from "react";
import { Button, DemoFrame, Slider } from "./ui";
import { useI18n, useText } from "@/i18n/client";
import { useOnScreen } from "../circuit/flow";
import { useStartPaused } from "@/lib/motion";
import { eng } from "../circuit/physics";

const TXT = {
  en: {
    title: "Latches, flip-flops and a 4-bit counter",
    subtitle: "Pick a circuit, change its inputs and watch the timing diagram scroll. The newest moment is on the right edge.",
    sr: "SR latch",
    dlatch: "D latch",
    dff: "D flip-flop",
    counter: "4-bit counter",
    run: "Run",
    pause: "Pause",
    step: "Step ½ period",
    restart: "Restart example",
    clock: "Clock frequency f",
    modN: "Count modulo N",
    ripple: "Ripple",
    sync: "Synchronous",
    count: "count",
    countIs: "Count",
    recent: "Last values on the outputs",
    glitch: "pink: wrong for a moment",
    now: "now",
    cycle: "One full count cycle",
    periods: "periods",
    window: "shaded: setup and hold window",
    noteSr: "S = 1 sets Q to 1 and R = 1 resets it to 0. With both at 0 the two NOR gates hold whatever they had: that is the memory. S = R = 1 forces both outputs to 0, which is not allowed: when both drop together the result is a race (here it ends at Q = 0).",
    noteDlatch: "While CLK is 1 the latch is transparent: Q copies D, glitches included. While CLK is 0 it holds the last value.",
    noteDff: "Q changes only at a rising edge of CLK (dashed lines) and takes the value D had at that instant. Changes of D between edges are ignored.",
    noteRipple: "Each flip-flop is clocked by the output of the one before, so the stages switch one after another (here an eighth of a period each). Between two counts the outputs pass through wrong values, for example 7, 6, 4, 0, 8.",
    noteSync: "All four flip-flops share the clock, so every bit changes at the same edge and the count goes straight from one value to the next. Q0 has f/2, Q1 f/4, Q2 f/8, Q3 f/16.",
    tLabel: ["T = 1", "T = Q0", "T = Q0·Q1", "T = Q0·Q1·Q2"],
    invalid: "not allowed",
    hold: "hold",
  },
  ro: {
    title: "Latch-uri, bistabile și un numărător pe 4 biți",
    subtitle: "Alege un circuit, schimbă-i intrările și urmărește cum derulează diagrama de timp. Momentul cel mai nou este la marginea din dreapta.",
    sr: "Latch SR",
    dlatch: "Latch D",
    dff: "Bistabil D",
    counter: "Numărător pe 4 biți",
    run: "Pornește",
    pause: "Pauză",
    step: "Pas de ½ perioadă",
    restart: "Reia exemplul",
    clock: "Frecvența ceasului f",
    modN: "Numără modulo N",
    ripple: "Asincron",
    sync: "Sincron",
    count: "număr",
    countIs: "Numărul",
    recent: "Ultimele valori de la ieșiri",
    glitch: "roz: greșită pentru o clipă",
    now: "acum",
    cycle: "Un ciclu complet de numărare",
    periods: "perioade",
    window: "zona umbrită: fereastra de setup și hold",
    noteSr: "S = 1 pune Q pe 1, iar R = 1 îl readuce la 0. Cu ambele pe 0, cele două porți NOR păstrează ce aveau: aceasta este memoria. S = R = 1 forțează ambele ieșiri la 0, combinație interzisă: când ambele revin împreună la 0 apare o cursă (aici se termină cu Q = 0).",
    noteDlatch: "Cât timp CLK este 1, latch-ul este transparent: Q copiază D, inclusiv impulsurile scurte. Cât timp CLK este 0, păstrează ultima valoare.",
    noteDff: "Q se schimbă doar pe un front crescător al lui CLK (liniile punctate) și ia valoarea pe care D o avea în acel moment. Schimbările lui D între fronturi sunt ignorate.",
    noteRipple: "Fiecare bistabil primește ceasul de la ieșirea celui dinainte, deci etajele comută unul după altul (aici câte o optime de perioadă). Între două numere ieșirile trec prin valori greșite, de exemplu 7, 6, 4, 0, 8.",
    noteSync: "Toate cele patru bistabile au același ceas, deci toți biții se schimbă pe același front și numărul trece direct la valoarea următoare. Q0 are f/2, Q1 f/4, Q2 f/8, Q3 f/16.",
    tLabel: ["T = 1", "T = Q0", "T = Q0·Q1", "T = Q0·Q1·Q2"],
    invalid: "interzis",
    hold: "memorează",
  },
};

type Mode = "sr" | "dlatch" | "dff" | "counter";
type Bit = 0 | 1;
type Sample = { clk: Bit; a: Bit; b: Bit; q: Bit; qb: Bit; bits: number; clr: boolean };
type Sim = { hist: Sample[]; n: number };
type Inputs = { a: Bit; b: Bit };
type Settings = { mode: Mode; modN: number; ripple: boolean };

const SPP = 8; // samples per clock period
const windowLen = (mode: Mode) => (mode === "counter" ? 128 : 64);
const ZERO: Sample = { clk: 0, a: 0, b: 0, q: 0, qb: 1, bits: 0, clr: false };
const bit = (v: number, k: number): Bit => ((v >> k) & 1) as Bit;

/** One new sample from the two before it: the clock phase, the inputs now, and the circuit's rule. */
function evaluate(prev: Sample, prev2: Sample, clk: Bit, inp: Inputs, s: Settings): Sample {
  const out: Sample = { ...prev, clk, a: inp.a, b: inp.b, clr: false };
  const rise = prev.clk === 0 && clk === 1;
  if (s.mode === "sr") {
    if (inp.a && !inp.b) [out.q, out.qb] = [1, 0];
    else if (inp.b && !inp.a) [out.q, out.qb] = [0, 1];
    else if (inp.a && inp.b) [out.q, out.qb] = [0, 0];
    else if (prev.q === prev.qb) [out.q, out.qb] = [0, 1]; // leaving S = R = 1: a race, settled here to Q = 0
  } else if (s.mode === "dlatch") {
    if (clk) [out.q, out.qb] = [inp.a, (1 - inp.a) as Bit];
  } else if (s.mode === "dff") {
    if (rise) [out.q, out.qb] = [inp.a, (1 - inp.a) as Bit];
  } else if (s.ripple) {
    // Stage 0 toggles on the clock edge; stage k toggles one sample after stage k-1 fell from 1 to 0.
    let v = prev.bits;
    if (rise) v ^= 1;
    if (!prev.clr)
      for (let k = 1; k < 4; k++) if (bit(prev2.bits, k - 1) === 1 && bit(prev.bits, k - 1) === 0) v ^= 1 << k;
    if (s.modN < 16 && prev.bits === s.modN) {
      v = 0; // asynchronous clear when the outputs show N
      out.clr = true;
    }
    out.bits = v;
  } else if (rise) {
    out.bits = prev.bits + 1 >= s.modN ? 0 : prev.bits + 1;
  }
  return out;
}

function advance(sim: Sim, inp: Inputs, s: Settings): Sim {
  const p = SPP;
  const h = sim.hist;
  const prev = h[h.length - 1] ?? ZERO;
  const prev2 = h[h.length - 2] ?? ZERO;
  const clk: Bit = sim.n % p < p / 2 ? 1 : 0;
  const next = evaluate(prev, prev2, clk, inp, s);
  const hist = [...h, next].slice(-windowLen(s.mode));
  return { hist, n: sim.n + 1 };
}

/** Re-evaluate the newest sample after an input changed, so the outputs react without waiting for the next step. */
function reapply(sim: Sim, inp: Inputs, s: Settings): Sim {
  const h = sim.hist;
  if (!h.length) return sim;
  const last = h[h.length - 1];
  const prev = h[h.length - 2] ?? ZERO;
  const prev2 = h[h.length - 3] ?? ZERO;
  return { ...sim, hist: [...h.slice(0, -1), evaluate(prev, prev2, last.clk, inp, s)] };
}

/** The scripted inputs of the example that fills the diagram when a mode starts. */
function script(mode: Mode, i: number): Inputs {
  const inRange = (r: [number, number][]) => (r.some(([a, b]) => i >= a && i < b) ? 1 : 0) as Bit;
  if (mode === "sr") return { a: inRange([[6, 12], [28, 31], [36, 41]]), b: inRange([[18, 24], [36, 41]]) };
  if (mode === "counter") return { a: 0, b: 0 };
  return { a: inRange([[6, 10], [18, 21], [29, 33], [35, 99]]), b: 0 };
}

function prefill(s: Settings): Sim {
  let sim: Sim = { hist: [], n: 0 };
  const len = s.mode === "counter" ? windowLen(s.mode) : 44;
  for (let i = 0; i < len; i++) sim = advance(sim, script(s.mode, i), s);
  return sim;
}

/** Runs of equal values, as [start, end, value] with end exclusive. */
function runs(values: number[]): [number, number, number][] {
  const out: [number, number, number][] = [];
  values.forEach((v, i) => {
    const last = out[out.length - 1];
    if (last && last[2] === v) last[1] = i + 1;
    else out.push([i, i + 1, v]);
  });
  return out;
}

const HI = "#34d399";
const W = 720;
const X0 = 86;
const ROW = 34;

export function FlipFlopLab({ mode: initialMode = "dff" }: { mode?: Mode }) {
  const x = useText(TXT);
  const { locale } = useI18n();
  const fmt = (v: number, unit: string) => (locale === "ro" ? eng(v, unit).replace(".", ",") : eng(v, unit));

  const [mode, setMode] = useState<Mode>(initialMode);
  const [modN, setModN] = useState(16);
  const [ripple, setRipple] = useState(false);
  const [f, setF] = useState(1);
  const [inp, setInp] = useState<Inputs>(() => script(initialMode, 43));
  const [sim, setSim] = useState<Sim>(() => prefill({ mode: initialMode, modN: 16, ripple: false }));
  const [play, setPlay] = useState<boolean | null>(null);

  const ref = useRef<HTMLDivElement>(null);
  const visible = useOnScreen(ref);
  const startPaused = useStartPaused();
  const playing = play ?? !startPaused;
  const running = visible && playing;

  const settings: Settings = { mode, modN, ripple };
  const live = useRef({ inp, settings, f });
  useEffect(() => {
    live.current = { inp, settings: { mode, modN, ripple }, f };
  });

  useEffect(() => {
    if (!running) return;
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    const tick = (now: number) => {
      const { inp: i, settings: s, f: fr } = live.current;
      acc += Math.min(0.25, (now - last) / 1000);
      last = now;
      const dt = 1 / (fr * SPP);
      let k = 0;
      while (acc >= dt && k < 8) {
        acc -= dt;
        k++;
      }
      if (k)
        setSim((sm) => {
          let out = sm;
          for (let j = 0; j < k; j++) out = advance(out, i, s);
          return out;
        });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running]);

  const restart = (s: Settings) => {
    setSim(prefill(s));
    setInp(script(s.mode, 43));
  };
  const chooseMode = (m: Mode) => {
    setMode(m);
    restart({ mode: m, modN, ripple });
  };
  const setInput = (next: Inputs) => {
    setInp(next);
    setSim((sm) => reapply(sm, next, settings));
  };
  const stepHalf = () =>
    setSim((sm) => {
      let out = sm;
      for (let j = 0; j < SPP / 2; j++) out = advance(out, inp, settings);
      return out;
    });

  const hist = sim.hist;
  const now = hist[hist.length - 1] ?? ZERO;
  const N = windowLen(mode);
  const dx = (W - X0 - 14) / N;
  const xs = (i: number) => X0 + i * dx;

  type Trace = { label: string; sub?: string; color: string; values: Bit[] };
  const traces: Trace[] = [];
  if (mode !== "sr") traces.push({ label: "CLK", sub: fmt(f, "Hz"), color: "currentColor", values: hist.map((h) => h.clk) });
  if (mode === "sr") {
    traces.push({ label: "S", color: "#fbbf24", values: hist.map((h) => h.a) });
    traces.push({ label: "R", color: "#f472b6", values: hist.map((h) => h.b) });
    traces.push({ label: "Q", color: "#22d3ee", values: hist.map((h) => h.q) });
    traces.push({ label: "Q̄", color: "#7c5cff", values: hist.map((h) => h.qb) });
  } else if (mode === "counter") {
    const colors = ["#22d3ee", "#7c5cff", "#f472b6", "#fbbf24"];
    for (let k = 0; k < 4; k++)
      traces.push({
        label: `Q${k}`,
        sub: !ripple && modN === 16 ? `f/${2 ** (k + 1)}` : undefined,
        color: colors[k],
        values: hist.map((h) => bit(h.bits, k)),
      });
  } else {
    traces.push({ label: "D", color: "#fbbf24", values: hist.map((h) => h.a) });
    traces.push({ label: "Q", color: "#22d3ee", values: hist.map((h) => h.q) });
  }
  const rows = traces.length + (mode === "counter" ? 1 : 0);
  const H = 20 + rows * ROW + 22;
  const edges = mode === "sr" ? [] : hist.map((h, i) => (i > 0 && h.clk === 1 && hist[i - 1].clk === 0 ? i : -1)).filter((i) => i >= 0);
  const countRuns = runs(hist.map((h) => h.bits));
  const recent = countRuns.slice(-12);

  const wave = (t: Trace, row: number) => {
    const top = 20 + row * ROW;
    const yHi = top + 5;
    const yLo = top + ROW - 9;
    const rs = runs(t.values);
    let d = "";
    rs.forEach(([a, b, v], j) => {
      const y = v ? yHi : yLo;
      d += j === 0 ? `M${xs(a)},${y}` : `L${xs(a)},${y}`;
      d += ` L${xs(b)},${y} `;
    });
    return (
      <g key={t.label}>
        <text x={8} y={top + 16} fontSize={13} fontWeight={700} fill={t.color}>
          {t.label}
        </text>
        {t.sub && (
          <text x={8} y={top + 28} fontSize={10} fill="currentColor" opacity={0.6}>
            {t.sub}
          </text>
        )}
        <line x1={X0} x2={W - 14} y1={yLo} y2={yLo} stroke="currentColor" opacity={0.12} />
        {rs
          .filter((r) => r[2] === 1)
          .map(([a, b]) => (
            <rect key={a} x={xs(a)} y={yHi} width={xs(b) - xs(a)} height={yLo - yHi} fill={t.color === "currentColor" ? "#94a3b8" : t.color} opacity={0.14} />
          ))}
        <path d={d} fill="none" stroke={t.color} strokeWidth={2.2} strokeLinejoin="round" />
      </g>
    );
  };

  const wireColor = (v: number) => (v ? HI : "currentColor");
  const wireOp = (v: number) => (v ? 1 : 0.45);
  const wire = (d: string, v: number) => <path d={d} fill="none" stroke={wireColor(v)} opacity={wireOp(v)} strokeWidth={v ? 3 : 2} />;
  const val = (px: number, y: number, v: number) => (
    <text x={px} y={y} fontSize={13} fontWeight={700} textAnchor="middle" fill={v ? HI : "currentColor"} opacity={v ? 1 : 0.6}>
      {v}
    </text>
  );
  const nor = (gx: number, gy: number) => (
    <g>
      <path
        d={`M${gx},${gy - 20} Q${gx + 15},${gy} ${gx},${gy + 20} Q${gx + 38},${gy + 20} ${gx + 52},${gy} Q${gx + 38},${gy - 20} ${gx},${gy - 20} Z`}
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
      />
      <circle cx={gx + 56} cy={gy} r={4} fill="none" stroke="currentColor" strokeWidth={2} />
    </g>
  );

  const symbol = () => {
    if (mode === "sr") {
      const { a: S, b: R, q: Q, qb: QB } = now;
      return (
        <>
          {wire("M40,48 L125,48", R)}
          {wire("M40,152 L125,152", S)}
          {wire("M180,60 L330,60", Q)}
          {wire("M180,140 L330,140", QB)}
          {wire("M205,60 L205,92 L100,108 L100,128 L125,128", Q)}
          {wire("M225,140 L225,108 L88,92 L88,72 L125,72", QB)}
          <circle cx={205} cy={60} r={3.5} fill={wireColor(Q)} />
          <circle cx={225} cy={140} r={3.5} fill={wireColor(QB)} />
          {nor(120, 60)}
          {nor(120, 140)}
          <text x={14} y={53} fontSize={15} fontWeight={700} fill="#f472b6">R</text>
          <text x={14} y={157} fontSize={15} fontWeight={700} fill="#fbbf24">S</text>
          <text x={338} y={65} fontSize={15} fontWeight={700} fill="#22d3ee">Q</text>
          <text x={338} y={145} fontSize={15} fontWeight={700} fill="#7c5cff">Q̄</text>
          {val(60, 42, R)}
          {val(60, 146, S)}
          {val(300, 54, Q)}
          {val(300, 134, QB)}
          <text x={190} y={190} textAnchor="middle" fontSize={12} fill="currentColor" opacity={0.7}>
            {S && R ? x.invalid : !S && !R ? x.hold : ""}
          </text>
        </>
      );
    }
    if (mode !== "counter") {
      const { a: D, clk: C, q: Q, qb: QB } = now;
      return (
        <>
          {wire("M40,70 L140,70", D)}
          {wire("M40,130 L140,130", C)}
          {wire("M240,70 L330,70", Q)}
          {wire("M240,130 L330,130", QB)}
          <rect x={140} y={36} width={100} height={128} rx={6} fill="none" stroke="currentColor" strokeWidth={2} />
          <text x={150} y={75} fontSize={14} fill="currentColor">D</text>
          {mode === "dff" ? (
            <path d="M140,120 L152,130 L140,140" fill="none" stroke="currentColor" strokeWidth={2} />
          ) : (
            <text x={150} y={135} fontSize={13} fill="currentColor">EN</text>
          )}
          <text x={230} y={75} fontSize={14} textAnchor="end" fill="currentColor">Q</text>
          <text x={230} y={135} fontSize={14} textAnchor="end" fill="currentColor">Q̄</text>
          <text x={190} y={104} fontSize={12} textAnchor="middle" fill="currentColor" opacity={0.7}>
            {mode === "dff" ? x.dff : x.dlatch}
          </text>
          <text x={14} y={75} fontSize={15} fontWeight={700} fill="#fbbf24">D</text>
          <text x={4} y={135} fontSize={13} fontWeight={700} fill="currentColor">CLK</text>
          <text x={338} y={75} fontSize={15} fontWeight={700} fill="#22d3ee">Q</text>
          <text x={338} y={135} fontSize={15} fontWeight={700} fill="currentColor">Q̄</text>
          {val(80, 63, D)}
          {val(80, 123, C)}
          {val(300, 63, Q)}
          {val(300, 123, QB)}
        </>
      );
    }
    const v = now.bits;
    return (
      <>
        {[0, 1, 2, 3].map((k) => {
          const bx = 22 + 88 * k;
          const q = bit(v, k);
          const clkIn = k === 0 || !ripple ? now.clk : bit(v, k - 1);
          return (
            <g key={k}>
              {ripple && k > 0 && wire(`M${bx - 22},62 L${bx - 16},62 L${bx - 16},100 L${bx - 7},100`, clkIn)}
              {(!ripple || k === 0) && wire(`M${bx - 12},${ripple ? 100 : 150} L${bx - 12},100 L${bx},100`, clkIn)}
              {wire(`M${bx + 56},62 L${bx + 66},62`, q)}
              <rect x={bx} y={44} width={56} height={74} rx={5} fill="none" stroke="currentColor" strokeWidth={2} />
              <path d={`M${bx},92 L${bx + 9},100 L${bx},108`} fill="none" stroke="currentColor" strokeWidth={1.6} />
              {ripple && k > 0 && <circle cx={bx - 3.5} cy={100} r={3.5} fill="none" stroke="currentColor" strokeWidth={1.6} />}
              <text x={bx + 5} y={67} fontSize={12} fill="currentColor">T</text>
              <text x={bx + 51} y={67} fontSize={12} textAnchor="end" fill="currentColor">Q{k}</text>
              <text x={bx + 28} y={36} fontSize={20} fontWeight={700} textAnchor="middle" fill={q ? HI : "currentColor"} opacity={q ? 1 : 0.55}>
                {q}
              </text>
              <text x={bx + 28} y={134} fontSize={10} textAnchor="middle" fill="currentColor" opacity={0.65}>
                {ripple ? "T = 1" : x.tLabel[k]}
              </text>
            </g>
          );
        })}
        {!ripple && wire("M4,150 L300,150", now.clk)}
        <text x={4} y={ripple ? 90 : 166} fontSize={12} fontWeight={700} fill="currentColor">CLK</text>
        <text x={190} y={190} fontSize={14} textAnchor="middle" fill="currentColor">
          {x.countIs}: <tspan fontWeight={700} fill={HI}>{v}</tspan> = {bit(v, 3)}
          {bit(v, 2)}
          {bit(v, 1)}
          {bit(v, 0)}₂
        </text>
      </>
    );
  };

  const note = mode === "sr" ? x.noteSr : mode === "dlatch" ? x.noteDlatch : mode === "dff" ? x.noteDff : ripple ? x.noteRipple : x.noteSync;
  const dRow = traces.findIndex((t) => t.label === "D");

  return (
    <DemoFrame title={x.title} subtitle={x.subtitle}>
      <div ref={ref}>
        <div className="mb-4 flex flex-wrap gap-2">
          {(["sr", "dlatch", "dff", "counter"] as Mode[]).map((m) => (
            <Button key={m} primary={m === mode} onClick={() => chooseMode(m)}>
              {x[m]}
            </Button>
          ))}
        </div>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <svg viewBox="0 0 380 200" className="w-full rounded-lg bg-inset" role="img" aria-label={x[mode]}>
            {symbol()}
          </svg>
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <Button primary onClick={() => setPlay(!playing)}>
                {playing ? x.pause : x.run}
              </Button>
              <Button onClick={stepHalf}>{x.step}</Button>
              <Button onClick={() => restart(settings)}>{x.restart}</Button>
            </div>
            {mode === "sr" && (
              <div className="flex flex-wrap gap-2">
                <Button primary={inp.a === 1} onClick={() => setInput({ ...inp, a: (1 - inp.a) as Bit })}>
                  S = {inp.a}
                </Button>
                <Button primary={inp.b === 1} onClick={() => setInput({ ...inp, b: (1 - inp.b) as Bit })}>
                  R = {inp.b}
                </Button>
              </div>
            )}
            {(mode === "dlatch" || mode === "dff") && (
              <Button primary={inp.a === 1} onClick={() => setInput({ ...inp, a: (1 - inp.a) as Bit })}>
                D = {inp.a}
              </Button>
            )}
            {mode === "counter" && (
              <>
                <div className="flex flex-wrap gap-2">
                  <Button
                    primary={ripple}
                    onClick={() => {
                      setRipple(true);
                      restart({ mode, modN, ripple: true });
                    }}
                  >
                    {x.ripple}
                  </Button>
                  <Button
                    primary={!ripple}
                    onClick={() => {
                      setRipple(false);
                      restart({ mode, modN, ripple: false });
                    }}
                  >
                    {x.sync}
                  </Button>
                </div>
                <Slider
                  label={x.modN}
                  value={modN}
                  min={2}
                  max={16}
                  step={1}
                  onChange={(n) => {
                    setModN(n);
                    restart({ mode, modN: n, ripple });
                  }}
                  format={(n) => `N = ${n}`}
                />
                <div className="rounded-lg bg-soft p-3 font-mono text-sm">
                  {x.cycle}: {modN} {x.periods} = {fmt(modN / f, "s")}, f/N = <span className="text-accent-2">{fmt(f / modN, "Hz")}</span>
                </div>
              </>
            )}
            <Slider label={x.clock} value={f} min={0.5} max={4} step={0.5} onChange={setF} format={(q) => fmt(q, "Hz")} />
            <p className="text-sm text-foreground/75">{note}</p>
          </div>
        </div>

        <svg viewBox={`0 0 ${W} ${H}`} className="mt-5 w-full rounded-lg bg-inset" role="img" aria-label={traces.map((t) => t.label).join(", ")}>
          {mode === "dff" &&
            dRow >= 0 &&
            edges.map((i) => (
              <rect key={`w${i}`} x={xs(i) - dx * 0.6} y={20 + dRow * ROW + 2} width={dx} height={ROW - 8} fill="#fbbf24" opacity={0.22} />
            ))}
          {edges.map((i) => (
            <line key={`e${i}`} x1={xs(i)} x2={xs(i)} y1={16} y2={20 + rows * ROW} stroke="currentColor" opacity={0.22} strokeDasharray="3 4" />
          ))}
          {traces.map((t, r) => wave(t, r))}
          {mode === "dff" &&
            dRow >= 0 &&
            edges.map((i) => (
              <circle key={`s${i}`} cx={xs(i)} cy={hist[i].a ? 20 + dRow * ROW + 5 : 20 + (dRow + 1) * ROW - 9} r={3.5} fill="#fbbf24" />
            ))}
          {mode === "counter" && (
            <g>
              <text x={8} y={20 + traces.length * ROW + 16} fontSize={12} fontWeight={700} fill={HI}>
                {x.count}
              </text>
              {countRuns.map(([a, b, v]) => {
                const top = 20 + traces.length * ROW + 3;
                const w = xs(b) - xs(a);
                const glitch = ripple && b - a < 2 && b < hist.length;
                return (
                  <g key={a}>
                    <rect x={xs(a) + 0.8} y={top} width={Math.max(1, w - 1.6)} height={ROW - 10} rx={3} fill={glitch ? "#f472b6" : HI} opacity={glitch ? 0.35 : 0.16} />
                    {w >= 14 && (
                      <text x={xs(a) + w / 2} y={top + 16} fontSize={11} textAnchor="middle" fill="currentColor">
                        {v}
                      </text>
                    )}
                  </g>
                );
              })}
            </g>
          )}
          {hist.length > 0 && (
            <g>
              <line x1={xs(hist.length)} x2={xs(hist.length)} y1={14} y2={20 + rows * ROW} stroke="#22d3ee" opacity={0.6} />
              <text x={xs(hist.length)} y={H - 6} fontSize={11} textAnchor="end" fill="#22d3ee">
                {x.now}
              </text>
            </g>
          )}
          {mode === "dff" && (
            <text x={X0} y={H - 6} fontSize={11} fill="currentColor" opacity={0.65}>
              {x.window}
            </text>
          )}
        </svg>
        {mode === "counter" && (
          <p className="mt-2 font-mono text-xs text-foreground/70">
            {x.recent}:{" "}
            {recent.map(([a, b, v]) => {
              const glitch = ripple && b - a < 2 && b < hist.length;
              return (
                <span key={a} className={glitch ? "text-[#f472b6]" : ""}>
                  {v}{" "}
                </span>
              );
            })}
            {ripple && <span className="ml-2 text-foreground/55">({x.glitch})</span>}
          </p>
        )}
      </div>
    </DemoFrame>
  );
}
