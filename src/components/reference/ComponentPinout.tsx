import type { ReactNode } from "react";
import type { ComponentSymbol as SymbolId } from "@/content/components";
import type { Pt } from "../circuit/flow";
import { Arrow, Inductor, Resistor } from "../circuit/parts";
import { SymbolDraw } from "./ComponentSymbol";

// The symbol of a component with a coloured dot and letter on each terminal, in a 180 × 110 box.
// The letters are the `id`s of its terminals in component-circuits.ts.

export const PIN_COLORS = ["#f59e0b", "#3b82f6", "#10b981", "#ec4899", "#8b5cf6", "#ef4444", "#14b8a6", "#64748b"];

const line = { stroke: "currentColor", strokeWidth: 1.8, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

type Pin = { at: Pt; side: "left" | "right" | "top" | "bottom" };
type Drawing = { body: ReactNode; pins: Record<string, Pin> };

/** The symbols of ComponentSymbol, moved to the middle of the box: (x, y) there is (x + 30, y + 20) here. */
const base = (id: SymbolId) => (
  <g transform="translate(30,20)">
    <SymbolDraw id={id} />
  </g>
);
const LEFT: Pin = { at: [38, 55], side: "left" };
const RIGHT: Pin = { at: [142, 55], side: "right" };

const I = ({ x, y, s, anchor = "start" }: { x: number; y: number; s: string; anchor?: "start" | "end" | "middle" }) => (
  <text x={x} y={y} fontSize={10} fill="#d97706" textAnchor={anchor} fontWeight={600}>
    I
    <tspan fontSize={7} dy={2}>
      {s}
    </tspan>
  </text>
);
const AMBER = "#d97706";

function draw(id: SymbolId): Drawing {
  switch (id) {
    case "potentiometer":
      return {
        body: (
          <>
            <Resistor a={[38, 68]} b={[142, 68]} />
            <path {...line} d="M90,24 V56" />
            <path d="M90,61 l-4.5,-9 h9 z" fill="currentColor" />
          </>
        ),
        pins: { "1": { at: [38, 68], side: "left" }, "2": { at: [90, 24], side: "top" }, "3": { at: [142, 68], side: "right" } },
      };
    case "transformer":
      return {
        body: base(id),
        pins: { P1: { at: [38, 34], side: "left" }, P2: { at: [38, 74], side: "left" }, S1: { at: [142, 34], side: "right" }, S2: { at: [142, 74], side: "right" } },
      };
    case "electrolytic":
      return { body: base(id), pins: { "+": LEFT, "−": RIGHT } };
    case "diode":
    case "led":
      return {
        body: (
          <>
            {base(id)}
            <Arrow from={[74, 86]} to={[106, 86]} color={AMBER} width={1.6} />
            <I x={110} y={89} s="F" />
          </>
        ),
        pins: { A: LEFT, K: RIGHT },
      };
    case "zener":
    case "photodiode":
      return {
        body: (
          <>
            {base(id)}
            <Arrow from={[106, 86]} to={[74, 86]} color={AMBER} width={1.6} />
            <I x={70} y={89} s={id === "zener" ? "Z" : "ph"} anchor="end" />
          </>
        ),
        pins: { A: LEFT, K: RIGHT },
      };
    case "npn":
      return {
        body: (
          <>
            {base(id)}
            <path {...line} d="M56,55 H70 M100,25 V16 M100,85 V94" />
            <Arrow from={[50, 45]} to={[68, 45]} color={AMBER} width={1.6} />
            <I x={50} y={40} s="B" />
            <Arrow from={[110, 16]} to={[110, 32]} color={AMBER} width={1.6} />
            <I x={115} y={27} s="C" />
            <Arrow from={[110, 79]} to={[110, 95]} color={AMBER} width={1.6} />
            <I x={115} y={91} s="E" />
          </>
        ),
        pins: { B: { at: [56, 55], side: "left" }, C: { at: [100, 16], side: "top" }, E: { at: [100, 94], side: "bottom" } },
      };
    case "pnp":
      return {
        body: (
          <>
            <g transform="translate(30,20)" {...line}>
              <circle cx={68} cy={35} r={21} strokeWidth={1.4} opacity={0.8} />
              <path d="M26,35 H62" />
              <path d="M62,22 V48" strokeWidth={3} />
              <path d="M62,29 L70,19 V-4 M62,41 L70,51 V74" />
              <path d="M62.5,28.5 l1.6,-6.6 l4.4,3.6 z" fill="currentColor" />
            </g>
            <Arrow from={[70, 46]} to={[54, 46]} color={AMBER} width={1.6} />
            <I x={58} y={38} s="B" />
            <Arrow from={[110, 16]} to={[110, 32]} color={AMBER} width={1.6} />
            <I x={115} y={27} s="E" />
            <Arrow from={[110, 79]} to={[110, 95]} color={AMBER} width={1.6} />
            <I x={115} y={91} s="C" />
          </>
        ),
        pins: { B: { at: [56, 55], side: "left" }, E: { at: [100, 16], side: "top" }, C: { at: [100, 94], side: "bottom" } },
      };
    case "nmos":
      return {
        body: (
          <>
            {base(id)}
            <path {...line} d="M56,55 H70 M100,25 V16 M100,85 V94" />
            <Arrow from={[110, 16]} to={[110, 32]} color={AMBER} width={1.6} />
            <I x={115} y={27} s="D" />
          </>
        ),
        pins: { G: { at: [56, 55], side: "left" }, D: { at: [100, 16], side: "top" }, S: { at: [100, 94], side: "bottom" } },
      };
    case "opamp":
      return {
        body: (
          <g {...line}>
            <path d="M66,24 L124,55 L66,86 Z" />
            <path d="M38,41 H66 M38,69 H66 M124,55 H142 M92,38 V18 M92,72 V92" />
            <path d="M71,41 h8 M75,37 v8 M71,69 h8" strokeWidth={1.6} />
          </g>
        ),
        pins: { "+": { at: [38, 41], side: "left" }, "−": { at: [38, 69], side: "left" }, OUT: { at: [142, 55], side: "right" }, "V+": { at: [92, 18], side: "right" }, "V−": { at: [92, 92], side: "right" } },
      };
    case "regulator":
      return {
        body: (
          <>
            <path {...line} d="M38,45 H62 M118,45 H142 M90,64 V86" />
            <rect {...line} x={62} y={26} width={56} height={38} rx={3} />
            <text x={90} y={50} fontSize={14} fontWeight={700} fill="currentColor" textAnchor="middle">
              7805
            </text>
          </>
        ),
        pins: { IN: { at: [38, 45], side: "left" }, GND: { at: [90, 86], side: "bottom" }, OUT: { at: [142, 45], side: "right" } },
      };
    case "ic": {
      const ys = [25, 45, 65, 85];
      const names = ["GND", "TRIG", "OUT", "RESET", "CTRL", "THR", "DIS", "VCC"];
      return {
        body: (
          <>
            <g {...line}>
              <rect x={54} y={12} width={72} height={86} rx={3} />
              <path d="M83,12 a7,7 0 0 0 14,0" />
              {ys.map((y) => (
                <path key={y} d={`M42,${y} H54 M126,${y} H138`} />
              ))}
            </g>
            <circle cx={60} cy={18} r={1.8} fill="currentColor" />
            <g fontSize={8} fill="currentColor" opacity={0.8}>
              {ys.map((y, i) => (
                <text key={y} x={58} y={y + 3}>
                  {names[i]}
                </text>
              ))}
              {ys.map((y, i) => (
                <text key={y} x={122} y={y + 3} textAnchor="end">
                  {names[7 - i]}
                </text>
              ))}
            </g>
          </>
        ),
        pins: Object.fromEntries(names.map((_, i) => [String(i + 1), i < 4 ? { at: [42, ys[i]], side: "left" } : { at: [138, ys[7 - i]], side: "right" }])) as Record<string, Pin>,
      };
    }
    case "battery":
      return { body: base(id), pins: { "−": LEFT, "+": RIGHT } };
    case "solar":
      return { body: base(id), pins: { "−": LEFT, "+": RIGHT } };
    case "relay":
      return {
        body: (
          <g {...line}>
            <g transform="translate(-34,0)">
              <Inductor a={[80, 18]} b={[80, 92]} />
            </g>
            <path d="M56,55 H98" strokeDasharray="3 3" strokeWidth={1.2} opacity={0.7} />
            <path d="M104,92 V74 L96,38 M94,18 V36 M118,18 V36" />
            <circle cx={104} cy={74} r={2.6} fill="currentColor" />
            <circle cx={94} cy={37} r={2.6} fill="currentColor" />
            <circle cx={118} cy={37} r={2.6} fill="currentColor" />
          </g>
        ),
        pins: { A1: { at: [46, 18], side: "left" }, A2: { at: [46, 92], side: "left" }, NC: { at: [94, 18], side: "left" }, NO: { at: [118, 18], side: "right" }, COM: { at: [104, 92], side: "right" } },
      };
    case "speaker":
      return { body: base(id), pins: { "+": { at: [38, 48], side: "left" }, "−": { at: [38, 62], side: "left" } } };
    case "motor":
      return { body: base(id), pins: { "+": LEFT, "−": RIGHT } };
    default:
      return { body: base(id), pins: { "1": LEFT, "2": RIGHT } };
  }
}

function PinTag({ pin, id, color }: { pin: Pin; id: string; color: string }) {
  const [x, y] = pin.at;
  const d = { left: [-8, 5, "end"], right: [8, 5, "start"], top: [-8, 3, "end"], bottom: [-8, 5, "end"] }[pin.side] as [number, number, "end" | "start"];
  return (
    <g>
      <circle cx={x} cy={y} r={3.6} fill={color} />
      <text x={x + d[0]} y={y + d[1]} textAnchor={d[2]} fontSize={14} fontWeight={800} fill={color}>
        {id}
      </text>
    </g>
  );
}

export function ComponentPinout({ id, terminals, className }: { id: SymbolId; terminals: { id: string; name: string }[]; className?: string }) {
  const { body, pins } = draw(id);
  return (
    <svg viewBox="0 0 180 110" className={className} role="img" aria-label={terminals.map((x) => `${x.id}: ${x.name}`).join(", ")}>
      {body}
      {terminals.map((x, i) => {
        // A terminal without a place on the drawing is a mistake in one of the two files: stop the build.
        if (!pins[x.id]) throw new Error(`ComponentPinout: "${id}" has no terminal "${x.id}" on its drawing.`);
        return <PinTag key={x.id} id={x.id} pin={pins[x.id]} color={PIN_COLORS[i % PIN_COLORS.length]} />;
      })}
    </svg>
  );
}
