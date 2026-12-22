"use client";

import { useState, type KeyboardEvent, type ReactNode } from "react";
import { Button, DemoFrame } from "./ui";
import { useText } from "@/i18n/client";

type Gate = "AND" | "OR" | "NAND" | "NOR" | "XOR" | "XNOR" | "NOT";
type Mode = "gate" | "adder";
type Pt = [number, number];

const GATES: Gate[] = ["AND", "OR", "NAND", "NOR", "XOR", "XNOR", "NOT"];
const ON = "#34d399";

const TXT = {
  en: {
    title: "Logic gate lab",
    subtitle:
      "Click the switches A, B and C to set the inputs. Green wires carry a logic 1, dim wires a 0. The truth table marks the row you are on; click a row to jump to it.",
    gateMode: "One gate",
    adderMode: "Full adder",
    inputs: "Inputs",
    gate: "Gate",
    table: "Truth table",
    rows: "rows",
    cmos: (n: number) => `Built in CMOS, this gate takes ${n} transistors.`,
    rules: {
      AND: "AND gives 1 only when every input is 1.",
      OR: "OR gives 1 when at least one input is 1.",
      NAND: "NAND is AND followed by NOT: it gives 0 only when every input is 1.",
      NOR: "NOR is OR followed by NOT: it gives 1 only when every input is 0.",
      XOR: "XOR gives 1 when an odd number of inputs are 1. With two inputs, that means when they differ.",
      XNOR: "XNOR gives 1 when an even number of inputs are 1. With two inputs, that means when they are equal.",
      NOT: "NOT gives the opposite of its input.",
    } as Record<Gate, string>,
    adderRule:
      "A full adder adds three bits. Sum is the low bit of the total and Cout is the carry into the next column. It is built from two XOR, two AND and one OR gate.",
    total: "Total",
    binary: "in binary",
    sum: "Sum",
    carry: "Cout",
    toggle: (name: string, v: number) => `Input ${name} is ${v}. Press to change it.`,
  },
  ro: {
    title: "Laborator de porți logice",
    subtitle:
      "Apasă comutatoarele A, B și C ca să stabilești intrările. Firele verzi duc un 1 logic, cele estompate un 0. Tabelul de adevăr marchează rândul curent; apasă pe un rând ca să sari la el.",
    gateMode: "O poartă",
    adderMode: "Sumator complet",
    inputs: "Intrări",
    gate: "Poarta",
    table: "Tabel de adevăr",
    rows: "rânduri",
    cmos: (n: number) => `Realizată în CMOS, poarta are ${n} tranzistoare.`,
    rules: {
      AND: "ȘI (AND) dă 1 doar când toate intrările sunt 1.",
      OR: "SAU (OR) dă 1 când cel puțin o intrare este 1.",
      NAND: "ȘI-NU (NAND) este ȘI urmat de NU: dă 0 doar când toate intrările sunt 1.",
      NOR: "SAU-NU (NOR) este SAU urmat de NU: dă 1 doar când toate intrările sunt 0.",
      XOR: "SAU-exclusiv (XOR) dă 1 când un număr impar de intrări sunt 1. Cu două intrări, adică atunci când diferă.",
      XNOR: "XNOR dă 1 când un număr par de intrări sunt 1. Cu două intrări, adică atunci când sunt egale.",
      NOT: "NU (NOT) dă opusul intrării.",
    } as Record<Gate, string>,
    adderRule:
      "Un sumator complet adună trei biți. Sum este bitul de jos al totalului, iar Cout este transportul spre coloana următoare. Este făcut din două porți XOR, două AND și o poartă OR.",
    total: "Total",
    binary: "în binar",
    sum: "Sum",
    carry: "Cout",
    toggle: (name: string, v: number) => `Intrarea ${name} este ${v}. Apasă ca să o schimbi.`,
  },
};

function evalGate(g: Gate, ins: number[]): number {
  const ones = ins.reduce((s, v) => s + v, 0);
  switch (g) {
    case "AND":
      return ones === ins.length ? 1 : 0;
    case "OR":
      return ones > 0 ? 1 : 0;
    case "NAND":
      return ones === ins.length ? 0 : 1;
    case "NOR":
      return ones > 0 ? 0 : 1;
    case "XOR":
      return ones % 2;
    case "XNOR":
      return 1 - (ones % 2);
    case "NOT":
      return 1 - ins[0];
  }
}

function cmosCount(g: Gate, n: number): number | null {
  if (g === "NOT") return 2;
  if (g === "NAND" || g === "NOR") return 2 * n;
  if (g === "AND" || g === "OR") return 2 * n + 2;
  return n === 2 ? 12 : null;
}

const inverted = (g: Gate) => g === "NAND" || g === "NOR" || g === "XNOR" || g === "NOT";

/** Back edge of a gate body at height yPin, where an input wire ends. */
function pinX(g: Gate, x: number, w: number, h: number, yc: number, yPin: number) {
  const t = (yPin - (yc - h / 2)) / h;
  const bodyW = inverted(g) ? w - 10 : w;
  if (g === "OR" || g === "NOR") return x + 2 * t * (1 - t) * 0.3 * bodyW;
  if (g === "XOR" || g === "XNOR") return x + 2 * t * (1 - t) * 0.3 * (bodyW - 10);
  return x;
}

function GateShape({ g, x, yc, w, h, label = true }: { g: Gate; x: number; yc: number; w: number; h: number; label?: boolean }) {
  const y = yc - h / 2;
  const bodyW = inverted(g) ? w - 10 : w;
  let d = "";
  let extra: string | null = null;
  if (g === "AND" || g === "NAND") {
    const r = h / 2;
    d = `M${x},${y} H${x + bodyW - r} A${r},${r} 0 0 1 ${x + bodyW - r},${y + h} H${x} Z`;
  } else if (g === "OR" || g === "NOR" || g === "XOR" || g === "XNOR") {
    const isX = g === "XOR" || g === "XNOR";
    const x0 = isX ? x + 10 : x;
    const bw = isX ? bodyW - 10 : bodyW;
    d = `M${x0},${y} Q${x0 + 0.55 * bw},${y} ${x0 + bw},${yc} Q${x0 + 0.55 * bw},${y + h} ${x0},${y + h} Q${x0 + 0.3 * bw},${yc} ${x0},${y} Z`;
    if (isX) extra = `M${x},${y} Q${x + 0.3 * bw},${yc} ${x},${y + h}`;
  } else {
    const th = h * 0.8;
    d = `M${x},${yc - th / 2} L${x + bodyW},${yc} L${x},${yc + th / 2} Z`;
  }
  return (
    <g>
      <path d={d} fill="#7c5cff" fillOpacity={0.14} stroke="currentColor" strokeWidth={2} strokeLinejoin="round" />
      {extra && <path d={extra} fill="none" stroke="currentColor" strokeWidth={2} />}
      {inverted(g) && <circle cx={x + w - 5} cy={yc} r={5} fill="var(--panel)" stroke="currentColor" strokeWidth={2} />}
      {label && (
        <text
          x={x + (g === "NOT" ? bodyW * 0.33 : bodyW * 0.45) + (g === "XOR" || g === "XNOR" ? 6 : 0)}
          y={yc + 4}
          textAnchor="middle"
          fontSize={g === "NOT" ? 10 : 12}
          fontWeight={700}
          fill="currentColor"
          opacity={0.65}
        >
          {g}
        </text>
      )}
    </g>
  );
}

function Wire({ pts, v }: { pts: Pt[]; v: number }) {
  return (
    <polyline
      points={pts.map((p) => p.join(",")).join(" ")}
      fill="none"
      stroke={v ? ON : "currentColor"}
      strokeOpacity={v ? 1 : 0.3}
      strokeWidth={v ? 3 : 2.2}
      strokeLinejoin="round"
      strokeLinecap="round"
    />
  );
}

function Dot({ at, v }: { at: Pt; v: number }) {
  return <circle cx={at[0]} cy={at[1]} r={4} fill={v ? ON : "currentColor"} fillOpacity={v ? 1 : 0.45} />;
}

function Level({ x, y, v, anchor = "start" }: { x: number; y: number; v: number; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} fontSize={12} fontWeight={700} textAnchor={anchor} fill={v ? ON : "currentColor"} opacity={v ? 1 : 0.55}>
      {v}
    </text>
  );
}

function InputSwitch({ x, y, name, v, onToggle, aria }: { x: number; y: number; name: string; v: number; onToggle: () => void; aria: string }) {
  const onKey = (e: KeyboardEvent<SVGGElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onToggle();
    }
  };
  return (
    <g role="button" tabIndex={0} aria-pressed={v === 1} aria-label={aria} onClick={onToggle} onKeyDown={onKey} className="cursor-pointer outline-none">
      <text x={x - 8} y={y + 5} textAnchor="end" fontSize={15} fontWeight={700} fill="currentColor">
        {name}
      </text>
      <rect
        x={x}
        y={y - 12}
        width={44}
        height={24}
        rx={12}
        fill={v ? ON : "currentColor"}
        fillOpacity={v ? 0.85 : 0.14}
        stroke="currentColor"
        strokeOpacity={0.4}
      />
      <circle cx={v ? x + 32 : x + 12} cy={y} r={8.5} fill="#ffffff" stroke="currentColor" strokeOpacity={0.3} style={{ transition: "cx 150ms" }} />
    </g>
  );
}

function Led({ at, v, name, color = ON }: { at: Pt; v: number; name: string; color?: string }) {
  const [cx, cy] = at;
  return (
    <g>
      {v === 1 && <circle cx={cx} cy={cy} r={24} fill={color} opacity={0.22} />}
      <circle cx={cx} cy={cy} r={14} fill={v ? color : "currentColor"} fillOpacity={v ? 1 : 0.12} stroke="currentColor" strokeOpacity={0.5} strokeWidth={1.5} />
      <text x={cx} y={cy - 22} textAnchor="middle" fontSize={13} fontWeight={700} fill="currentColor">
        {name} = {v}
      </text>
    </g>
  );
}

/** The gate's Boolean expression, with names or with the current values. */
function Expr({ g, terms }: { g: Gate; terms: string[] }) {
  const op = g === "AND" || g === "NAND" ? " · " : g === "OR" || g === "NOR" ? " + " : " ⊕ ";
  const inner = g === "NOT" ? terms[0] : terms.join(op);
  return inverted(g) ? <span className="overline">{inner}</span> : <span>{inner}</span>;
}

export function LogicGateLab({ mode: startMode = "gate", gate: startGate = "AND" }: { mode?: Mode; gate?: Gate } = {}) {
  const x = useText(TXT);
  const [mode, setMode] = useState<Mode>(startMode);
  const [gate, setGate] = useState<Gate>(startGate);
  const [nIn, setNIn] = useState(2);
  const [bits, setBits] = useState<number[]>([0, 0, 0]);

  const names = mode === "adder" ? ["A", "B", "Cin"] : ["A", "B", "C"];
  const n = mode === "adder" ? 3 : gate === "NOT" ? 1 : nIn;
  const ins = bits.slice(0, n);
  const flip = (k: number) => setBits((b) => b.map((v, i) => (i === k ? 1 - v : v)));
  const setRow = (row: number) => setBits((b) => b.map((v, i) => (i < n ? (row >> (n - 1 - i)) & 1 : v)));
  const rowNow = ins.reduce((s, v) => s * 2 + v, 0);

  // Full adder signals.
  const [a, b, cin] = bits;
  const p = a ^ b;
  const s = p ^ cin;
  const g1 = a & b;
  const g2 = p & cin;
  const cout = g1 | g2;

  const y = mode === "gate" ? evalGate(gate, ins) : s;

  const rows = Array.from({ length: 2 ** n }, (_, r) => {
    const rb = Array.from({ length: n }, (_, i) => (r >> (n - 1 - i)) & 1);
    if (mode === "adder") {
      const sum = rb[0] + rb[1] + rb[2];
      return { rb, outs: [sum >> 1, sum & 1] };
    }
    return { rb, outs: [evalGate(gate, rb)] };
  });
  const outNames = mode === "adder" ? [x.carry, x.sum] : ["Y"];

  // Gate view geometry.
  const GX = 230;
  const GW = 110;
  const GY = 125;
  const GH = n === 3 ? 100 : 80;
  const swY = n === 1 ? [GY] : n === 2 ? [85, 165] : [55, 125, 195];
  const pinY = n === 1 ? [GY] : n === 2 ? [GY - 20, GY + 20] : [GY - 28, GY, GY + 28];

  const gateView = (
    <svg viewBox="0 0 560 250" className="w-full rounded-lg bg-inset" role="img" aria-label={`${gate}: Y = ${y}`}>
      {ins.map((v, i) => {
        const end: Pt = [pinX(gate, GX, GW, GH, GY, pinY[i]), pinY[i]];
        const bendX = 170;
        return (
          <g key={i}>
            <Wire pts={[[110, swY[i]], [bendX, swY[i]], [bendX, pinY[i]], end]} v={v} />
            <Level x={118} y={swY[i] - 8} v={v} />
            <InputSwitch x={60} y={swY[i]} name={names[i]} v={v} onToggle={() => flip(i)} aria={x.toggle(names[i], v)} />
          </g>
        );
      })}
      <GateShape g={gate} x={GX} yc={GY} w={GW} h={GH} />
      <Wire pts={[[GX + GW, GY], [446, GY]]} v={y} />
      <Level x={GX + GW + 10} y={GY - 8} v={y} />
      <Led at={[470, GY]} v={y} name="Y" />
    </svg>
  );

  // Full adder geometry: five gates of width 60 and height 50, inputs 12 above and below the centre.
  const W = 60;
  const H = 50;
  const pin = (g: Gate, gx: number, yc: number, k: 0 | 1): Pt => {
    const yy = yc + (k ? 12 : -12);
    return [pinX(g, gx, W, H, yc, yy), yy];
  };
  const adderView = (
    <svg viewBox="0 0 580 290" className="w-full rounded-lg bg-inset" role="img" aria-label={`A ${a}, B ${b}, Cin ${cin}: Sum ${s}, Cout ${cout}`}>
      {/* A: to XOR1 and AND1 */}
      <Wire pts={[[84, 58], pin("XOR", 170, 70, 0)]} v={a} />
      <Wire pts={[[100, 58], [100, 153], pin("AND", 170, 165, 0)]} v={a} />
      <Dot at={[100, 58]} v={a} />
      {/* B */}
      <Wire pts={[[84, 120], [115, 120]]} v={b} />
      <Wire pts={[pin("XOR", 170, 70, 1), [115, 82], [115, 177], pin("AND", 170, 165, 1)]} v={b} />
      <Dot at={[115, 120]} v={b} />
      {/* Cin */}
      <Wire pts={[[84, 250], [130, 250], [130, 122], pin("XOR", 310, 110, 1)]} v={cin} />
      <Wire pts={[[130, 232], pin("AND", 310, 220, 1)]} v={cin} />
      <Dot at={[130, 232]} v={cin} />
      {/* P = A xor B */}
      <Wire pts={[[230, 70], [260, 70], [260, 98], pin("XOR", 310, 110, 0)]} v={p} />
      <Wire pts={[[260, 98], [260, 208], pin("AND", 310, 220, 0)]} v={p} />
      <Dot at={[260, 98]} v={p} />
      {/* AND outputs to the OR */}
      <Wire pts={[[230, 165], [385, 165], [385, 188], pin("OR", 420, 200, 0)]} v={g1} />
      <Wire pts={[[370, 220], [405, 220], [405, 212], pin("OR", 420, 200, 1)]} v={g2} />
      {/* outputs */}
      <Wire pts={[[370, 110], [531, 110]]} v={s} />
      <Wire pts={[[480, 200], [531, 200]]} v={cout} />

      <GateShape g="XOR" x={170} yc={70} w={W} h={H} />
      <GateShape g="AND" x={170} yc={165} w={W} h={H} />
      <GateShape g="XOR" x={310} yc={110} w={W} h={H} />
      <GateShape g="AND" x={310} yc={220} w={W} h={H} />
      <GateShape g="OR" x={420} yc={200} w={W} h={H} />

      <g fontSize={11} fill="currentColor" opacity={0.7}>
        <text x={236} y={62}>P = A ⊕ B</text>
        <text x={236} y={158}>A · B</text>
        <text x={376} y={238}>P · Cin</text>
      </g>
      <Level x={268} y={88} v={p} />
      <Level x={300} y={160} v={g1} />
      <Level x={380} y={104} v={s} />
      <Level x={488} y={194} v={cout} />

      <InputSwitch x={34} y={58} name="A" v={a} onToggle={() => flip(0)} aria={x.toggle("A", a)} />
      <InputSwitch x={34} y={120} name="B" v={b} onToggle={() => flip(1)} aria={x.toggle("B", b)} />
      <InputSwitch x={34} y={250} name="Cin" v={cin} onToggle={() => flip(2)} aria={x.toggle("Cin", cin)} />
      <Led at={[548, 110]} v={s} name={x.sum} color="#22d3ee" />
      <Led at={[548, 200]} v={cout} name={x.carry} color="#f472b6" />
    </svg>
  );

  let explain: ReactNode;
  if (mode === "adder") {
    const total = a + b + cin;
    explain = (
      <>
        <p className="text-sm text-foreground/80">{x.adderRule}</p>
        <div className="rounded-lg bg-soft p-3 font-mono text-sm">
          {x.total}: {a} + {b} + {cin} = {total} = {(total >> 1).toString()}
          {(total & 1).toString()} {x.binary}
          <br />
          {x.carry} = <span style={{ color: "#f472b6" }}>{cout}</span>, {x.sum} = <span style={{ color: "#22d3ee" }}>{s}</span>
        </div>
      </>
    );
  } else {
    const count = cmosCount(gate, n);
    explain = (
      <>
        <p className="text-sm text-foreground/80">{x.rules[gate]}</p>
        <div className="rounded-lg bg-soft p-3 font-mono text-sm">
          Y = <Expr g={gate} terms={names.slice(0, n)} /> = <Expr g={gate} terms={ins.map(String)} /> ={" "}
          <span style={{ color: y ? ON : undefined }} className="font-bold">
            {y}
          </span>
        </div>
        {count !== null && <p className="text-xs text-foreground/55">{x.cmos(count)}</p>}
      </>
    );
  }

  return (
    <DemoFrame title={x.title} subtitle={x.subtitle}>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div>
          <div className="mb-3 flex flex-wrap gap-2">
            <Button primary={mode === "gate"} onClick={() => setMode("gate")}>
              {x.gateMode}
            </Button>
            <Button primary={mode === "adder"} onClick={() => setMode("adder")}>
              {x.adderMode}
            </Button>
          </div>
          {mode === "gate" ? gateView : adderView}
          {mode === "gate" && (
            <div className="mt-3 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-1 text-sm text-foreground/70">{x.gate}</span>
                {GATES.map((g) => (
                  <Button key={g} primary={gate === g} onClick={() => setGate(g)}>
                    {g}
                  </Button>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-1 text-sm text-foreground/70">{x.inputs}</span>
                {[2, 3].map((k) => (
                  <Button key={k} primary={nIn === k && gate !== "NOT"} disabled={gate === "NOT"} onClick={() => setNIn(k)}>
                    {k}
                  </Button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="space-y-3">
          {explain}
          <div>
            <div className="mb-1 flex items-baseline justify-between text-sm">
              <span className="text-foreground/80">{x.table}</span>
              <span className="font-mono text-xs text-foreground/55">
                {rows.length} {x.rows}
              </span>
            </div>
            <table className="w-full border-collapse text-center font-mono text-sm">
              <thead>
                <tr className="border-b border-border text-foreground/70">
                  {names.slice(0, n).map((nm) => (
                    <th key={nm} className="px-2 py-1 font-semibold">
                      {nm}
                    </th>
                  ))}
                  {outNames.map((nm, i) => (
                    <th key={nm} className={`px-2 py-1 font-semibold ${i === 0 ? "border-l border-border" : ""}`}>
                      {nm}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r, k) => (
                  <tr
                    key={k}
                    onClick={() => setRow(k)}
                    className={`cursor-pointer border-b border-border/40 transition ${k === rowNow ? "bg-accent/25 font-bold" : "hover:bg-soft"}`}
                  >
                    {r.rb.map((v, i) => (
                      <td key={i} className="px-2 py-0.5 text-foreground/80">
                        {v}
                      </td>
                    ))}
                    {r.outs.map((v, i) => (
                      <td key={`o${i}`} className={`px-2 py-0.5 ${i === 0 ? "border-l border-border" : ""}`} style={{ color: v ? ON : undefined }}>
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DemoFrame>
  );
}
