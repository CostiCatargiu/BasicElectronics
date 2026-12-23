import type { ReactNode } from "react";
import type { Pt } from "./flow";

// Circuit symbols drawn in SVG. Every part is drawn between two terminals on a horizontal or vertical
// line and uses currentColor for the lines, so it follows the light and dark themes.
// All parts take the position of their two terminals: a = first terminal, b = second terminal.

/** `ts` scales the name and value written next to the part (1 is 13 px in board units). */
type Common = { a: Pt; b: Pt; label?: string; value?: string; color?: string; labelSide?: "above" | "below" | "left" | "right"; ts?: number };

const T = 1.8; // line thickness

/** SVG text where "R_B" means a subscript. */
export function svgSub(text: string): ReactNode {
  const m = /^(.*?[A-Za-zΔ])_([A-Za-zăâîșț0-9]+)(.*)$/.exec(text);
  if (!m) return text;
  return (
    <>
      {m[1]}
      <tspan dy="0.28em" fontSize="0.75em">
        {m[2]}
      </tspan>
      {m[3] && <tspan dy="-0.21em">{m[3]}</tspan>}
    </>
  );
}

function frame(a: Pt, b: Pt) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy);
  const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
  return { len, ang, mid: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] as Pt };
}

function Labels({ a, b, label, value, labelSide, color, ts = 1 }: Common) {
  const { mid } = frame(a, b);
  const vertical = Math.abs(b[1] - a[1]) > Math.abs(b[0] - a[0]);
  const side = labelSide ?? (vertical ? "right" : "above");
  const off = 30;
  // Line height of the two lines. Above the part the value line stays 15 units over the wire and the
  // name grows upwards; beside it the pair stays centred on the part.
  const lh = 15 * ts;
  let x = mid[0];
  let y = mid[1] - (lh - 15) / 2;
  let anchor: "middle" | "start" | "end" = "middle";
  if (side === "above") y = mid[1] - 15 - lh;
  if (side === "below") y = mid[1] + 23 + lh;
  if (side === "left") {
    x -= off;
    anchor = "end";
  }
  if (side === "right") {
    x += off;
    anchor = "start";
  }
  return (
    <g fontSize={13 * ts} textAnchor={anchor} fill="currentColor">
      {label && (
        <text x={x} y={y} fontWeight={700} fill={color ?? "currentColor"}>
          {svgSub(label)}
        </text>
      )}
      {value && (
        <text x={x} y={y + lh} opacity={0.75}>
          {svgSub(value)}
        </text>
      )}
    </g>
  );
}

export function Resistor(p: Common) {
  const { a, b } = p;
  const { len, ang } = frame(a, b);
  const body = Math.min(60, len * 0.6);
  const x0 = (len - body) / 2;
  const zig = 6;
  const n = 6;
  let d = `M0,0 L${x0},0`;
  for (let i = 0; i < n; i++) d += ` L${x0 + (body / n) * (i + 0.5)},${i % 2 ? zig : -zig}`;
  d += ` L${x0 + body},0 L${len},0`;
  return (
    <g>
      <g transform={`translate(${a[0]},${a[1]}) rotate(${ang})`}>
        <path d={d} fill="none" stroke={p.color ?? "currentColor"} strokeWidth={T} strokeLinejoin="round" />
      </g>
      <Labels {...p} />
    </g>
  );
}

export function Capacitor(p: Common) {
  const { a, b } = p;
  const { len, ang } = frame(a, b);
  const gap = 7;
  const h = 15;
  return (
    <g>
      <g transform={`translate(${a[0]},${a[1]}) rotate(${ang})`} stroke={p.color ?? "currentColor"} strokeWidth={T} fill="none">
        <path d={`M0,0 L${len / 2 - gap},0 M${len / 2 + gap},0 L${len},0`} />
        <path d={`M${len / 2 - gap},${-h} L${len / 2 - gap},${h} M${len / 2 + gap},${-h} L${len / 2 + gap},${h}`} />
      </g>
      <Labels {...p} />
    </g>
  );
}

/** DC source: the long plate is the + terminal and sits next to terminal b (so b is +). */
export function Battery(p: Common) {
  const { a, b } = p;
  const { len, ang } = frame(a, b);
  const gap = 6;
  return (
    <g>
      <g transform={`translate(${a[0]},${a[1]}) rotate(${ang})`} stroke={p.color ?? "currentColor"} strokeWidth={T} fill="none">
        <path d={`M0,0 L${len / 2 - gap},0 M${len / 2 + gap},0 L${len},0`} />
        <path d={`M${len / 2 - gap},${-9} L${len / 2 - gap},${9}`} />
        <path d={`M${len / 2 + gap},${-17} L${len / 2 + gap},${17}`} />
      </g>
      <Labels {...p} />
    </g>
  );
}

/** AC source (signal generator): a circle with its waveform. */
export function AcSource(p: Common & { wave?: "sine" | "square" | "triangle" | "sawtooth" | "pulse" | "am" | "fm" }) {
  const { a, b } = p;
  const { len, ang } = frame(a, b);
  const r = 20;
  return (
    <g>
      <g transform={`translate(${a[0]},${a[1]}) rotate(${ang})`} stroke={p.color ?? "currentColor"} strokeWidth={T} fill="none">
        <path d={`M0,0 L${len / 2 - r},0 M${len / 2 + r},0 L${len},0`} />
        <circle cx={len / 2} cy={0} r={r} />
        {p.wave === "square" ? (
          <path d={`M${len / 2 - 11},6 L${len / 2 - 11},-8 L${len / 2},-8 L${len / 2},8 L${len / 2 + 11},8 L${len / 2 + 11},-6`} />
        ) : p.wave === "pulse" ? (
          <path d={`M${len / 2 - 13},8 L${len / 2 - 9},8 L${len / 2 - 9},-8 L${len / 2 - 3},-8 L${len / 2 - 3},8 L${len / 2 + 5},8 L${len / 2 + 5},-8 L${len / 2 + 11},-8 L${len / 2 + 11},8`} strokeWidth={1.5} />
        ) : p.wave === "sawtooth" ? (
          <path d={`M${len / 2 - 12},8 L${len / 2},-8 L${len / 2},8 L${len / 2 + 12},-8`} />
        ) : p.wave === "am" ? (
          <path d={`M${len / 2 - 13},0 Q${len / 2 - 11},-3 ${len / 2 - 9},0 T${len / 2 - 5},0 Q${len / 2 - 3},-10 ${len / 2 - 1},0 T${len / 2 + 3},0 Q${len / 2 + 5},-10 ${len / 2 + 7},0 T${len / 2 + 11},0`} strokeWidth={1.4} />
        ) : p.wave === "fm" ? (
          <path d={`M${len / 2 - 13},0 C${len / 2 - 11},-14 ${len / 2 - 7},-14 ${len / 2 - 5},0 S${len / 2 - 1},14 ${len / 2},0 S${len / 2 + 2},-12 ${len / 2 + 3},0 S${len / 2 + 5},12 ${len / 2 + 6},0 S${len / 2 + 8},-12 ${len / 2 + 9},0 S${len / 2 + 11},12 ${len / 2 + 12},0`} strokeWidth={1.3} />
        ) : p.wave === "triangle" ? (
          <path d={`M${len / 2 - 12},0 L${len / 2 - 6},-10 L${len / 2 + 6},10 L${len / 2 + 12},0`} />
        ) : (
          <path d={`M${len / 2 - 11},0 C${len / 2 - 7},-12 ${len / 2 - 2},-12 ${len / 2},0 C${len / 2 + 2},12 ${len / 2 + 7},12 ${len / 2 + 11},0`} />
        )}
      </g>
      <Labels {...p} />
    </g>
  );
}

/** Ideal current source: a circle with an arrow pointing to b, the terminal the current leaves by. */
export function CurrentSource(p: Common) {
  const { a, b } = p;
  const { len, ang } = frame(a, b);
  const r = 20;
  return (
    <g>
      <g transform={`translate(${a[0]},${a[1]}) rotate(${ang})`} stroke={p.color ?? "currentColor"} strokeWidth={T} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={`M0,0 L${len / 2 - r},0 M${len / 2 + r},0 L${len},0`} />
        <circle cx={len / 2} cy={0} r={r} />
        <path d={`M${len / 2 - 11},0 L${len / 2 + 10},0 M${len / 2 + 3},-6 L${len / 2 + 10},0 L${len / 2 + 3},6`} strokeWidth={2.2} />
      </g>
      <Labels {...p} />
    </g>
  );
}

/** Diode: current flows from a (anode) to b (cathode), in the direction of the triangle. */
export function Diode(p: Common & { on?: boolean }) {
  const { a, b } = p;
  const { len, ang } = frame(a, b);
  const s = 13;
  return (
    <g>
      <g transform={`translate(${a[0]},${a[1]}) rotate(${ang})`} stroke={p.color ?? "currentColor"} strokeWidth={T} fill="none">
        <path d={`M0,0 L${len / 2 - s},0 M${len / 2 + s},0 L${len},0`} />
        <path d={`M${len / 2 - s},${-s} L${len / 2 - s},${s} L${len / 2 + s},0 Z`} fill={p.on ? "#fbbf24" : "none"} fillOpacity={p.on ? 0.35 : 0} />
        <path d={`M${len / 2 + s},${-s} L${len / 2 + s},${s}`} />
      </g>
      <Labels {...p} />
    </g>
  );
}

export function Switch(p: Common & { closed: boolean }) {
  const { a, b } = p;
  const { len, ang } = frame(a, b);
  const x1 = len / 2 - 22;
  const x2 = len / 2 + 22;
  return (
    <g>
      <g transform={`translate(${a[0]},${a[1]}) rotate(${ang})`} stroke={p.color ?? "currentColor"} strokeWidth={T} fill="none" strokeLinecap="round">
        <path d={`M0,0 L${x1},0 M${x2},0 L${len},0`} />
        <path
          d={p.closed ? `M${x1},0 L${x2},0` : `M${x1},0 L${x2 - 4},-20`}
          style={{ transition: "d 300ms ease" }}
        />
        <circle cx={x1} cy={0} r={2.6} fill="currentColor" />
        <circle cx={x2} cy={0} r={2.6} fill="currentColor" />
      </g>
      <Labels {...p} />
    </g>
  );
}

export function Lamp(p: Common & { brightness?: number }) {
  const { a, b } = p;
  const { len, ang, mid } = frame(a, b);
  const r = 17;
  const k = Math.max(0, Math.min(1, p.brightness ?? 0));
  return (
    <g>
      <circle cx={mid[0]} cy={mid[1]} r={r + 8} fill="#fbbf24" opacity={0.55 * k} />
      <g transform={`translate(${a[0]},${a[1]}) rotate(${ang})`} stroke={p.color ?? "currentColor"} strokeWidth={T} fill="none">
        <path d={`M0,0 L${len / 2 - r},0 M${len / 2 + r},0 L${len},0`} />
        <circle cx={len / 2} cy={0} r={r} fill="#fbbf24" fillOpacity={0.12 + 0.6 * k} />
        <path d={`M${len / 2 - 11},-11 L${len / 2 + 11},11 M${len / 2 - 11},11 L${len / 2 + 11},-11`} />
      </g>
      <Labels {...p} />
    </g>
  );
}

/** Coil (inductor): four loops between a and b. */
export function Inductor(p: Common) {
  const { a, b } = p;
  const { len, ang } = frame(a, b);
  const body = Math.min(48, len * 0.6);
  const x0 = (len - body) / 2;
  const r = body / 8;
  let d = `M0,0 L${x0},0`;
  for (let i = 0; i < 4; i++) d += ` a${r},${r} 0 0 1 ${2 * r},0`;
  d += ` L${len},0`;
  return (
    <g>
      <g transform={`translate(${a[0]},${a[1]}) rotate(${ang})`}>
        <path d={d} fill="none" stroke={p.color ?? "currentColor"} strokeWidth={T} strokeLinejoin="round" />
      </g>
      <Labels {...p} />
    </g>
  );
}

/** LED: a diode (anode a, cathode b) with two arrows for the light. `light` from 0 to 1 sets the glow. */
export function Led(p: Common & { light?: number; glow?: string; broken?: boolean }) {
  const { a, b } = p;
  const { len, ang, mid } = frame(a, b);
  const s = 12;
  const k = Math.max(0, Math.min(1, p.light ?? 0));
  const glow = p.glow ?? "#f87171";
  return (
    <g>
      <circle cx={mid[0]} cy={mid[1]} r={24} fill={glow} opacity={0.6 * k} />
      <g transform={`translate(${a[0]},${a[1]}) rotate(${ang})`} stroke={p.color ?? "currentColor"} strokeWidth={T} fill="none" strokeLinecap="round">
        <path d={`M0,0 L${len / 2 - s},0 M${len / 2 + s},0 L${len},0`} />
        <path d={`M${len / 2 - s},${-s} L${len / 2 - s},${s} L${len / 2 + s},0 Z`} fill={glow} fillOpacity={0.15 + 0.75 * k} />
        <path d={`M${len / 2 + s},${-s} L${len / 2 + s},${s}`} />
        <path d={`M${len / 2 - 2},${-s - 3} l7,-8 m-5,0 l5,0 l0,5 M${len / 2 + 6},${-s - 1} l7,-8 m-5,0 l5,0 l0,5`} strokeWidth={1.4} />
        {p.broken && <path d={`M${len / 2 - 10},-10 L${len / 2 + 10},10 M${len / 2 - 10},10 L${len / 2 + 10},-10`} stroke="#f87171" strokeWidth={2.6} />}
      </g>
      <Labels {...p} />
    </g>
  );
}

type ThreePin = { at: Pt; size: number; label?: string; value?: string; color?: string; ts?: number };

/**
 * NPN transistor drawn around the point `at`: the base comes in from the left, the collector from above
 * and the emitter leaves below, each `size` away. The arrow on the emitter shows the current direction.
 */
export function Npn({ at, size, label, value, color, ts }: ThreePin) {
  const [x, y] = at;
  const stroke = color ?? "currentColor";
  return (
    <g stroke={stroke} strokeWidth={T} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <circle cx={x - 2} cy={y} r={21} strokeWidth={1.4} opacity={0.8} />
      <path d={`M${x - size},${y} L${x - 8},${y}`} />
      <path d={`M${x - 8},${y - 13} L${x - 8},${y + 13}`} strokeWidth={3} />
      <path d={`M${x},${y - size} L${x},${y - 16} L${x - 8},${y - 6}`} />
      <path d={`M${x - 8},${y + 6} L${x},${y + 16} L${x},${y + size}`} />
      <path d={`M${x - 6},${y + 16} L${x},${y + 16} L${x - 1},${y + 10}`} fill={stroke} />
      <PartLabel x={x + 22} y={y - 4} label={label} value={value} color={color} ts={ts} />
    </g>
  );
}

/** n-channel MOSFET around `at`: gate from the left, drain from above, source below. */
export function Nmos({ at, size, label, value, color, ts }: ThreePin) {
  const [x, y] = at;
  const stroke = color ?? "currentColor";
  return (
    <g stroke={stroke} strokeWidth={T} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <circle cx={x - 3} cy={y} r={21} strokeWidth={1.4} opacity={0.8} />
      <path d={`M${x - size},${y} L${x - 12},${y} M${x - 12},${y - 12} L${x - 12},${y + 12}`} />
      <path d={`M${x - 6},${y - 14} L${x - 6},${y - 6} M${x - 6},${y - 4} L${x - 6},${y + 4} M${x - 6},${y + 6} L${x - 6},${y + 14}`} strokeWidth={3} />
      <path d={`M${x},${y - size} L${x},${y - 10} L${x - 6},${y - 10}`} />
      <path d={`M${x - 6},${y + 10} L${x},${y + 10} L${x},${y + size} M${x},${y} L${x},${y + 10}`} />
      <path d={`M${x},${y} L${x - 6},${y} M${x - 5},${y} l5,-3 l0,6 z`} fill={stroke} />
      <PartLabel x={x + 22} y={y - 4} label={label} value={value} color={color} ts={ts} />
    </g>
  );
}

function PartLabel({ x, y, label, value, color, ts = 1 }: { x: number; y: number; label?: string; value?: string; color?: string; ts?: number }) {
  const lh = 15 * ts;
  const y0 = y - (lh - 15) / 2;
  return (
    <g fontSize={13 * ts} fill="currentColor" stroke="none">
      {label && (
        <text x={x} y={y0} fontWeight={700} fill={color ?? "currentColor"}>
          {svgSub(label)}
        </text>
      )}
      {value && (
        <text x={x} y={y0 + lh} opacity={0.75}>
          {svgSub(value)}
        </text>
      )}
    </g>
  );
}

/** Fuse: a thin wire in a box. When `blown` the wire is broken. */
export function Fuse(p: Common & { blown?: boolean }) {
  const { a, b } = p;
  const { len, ang } = frame(a, b);
  const w = 34;
  const x0 = (len - w) / 2;
  return (
    <g>
      <g transform={`translate(${a[0]},${a[1]}) rotate(${ang})`} stroke={p.color ?? "currentColor"} strokeWidth={T} fill="none">
        <path d={`M0,0 L${x0},0 M${x0 + w},0 L${len},0`} />
        <rect x={x0} y={-8} width={w} height={16} rx={3} />
        {p.blown ? (
          <path d={`M${x0},0 L${x0 + w / 2 - 5},0 M${x0 + w / 2 + 5},0 L${x0 + w},0`} stroke="#f87171" />
        ) : (
          <path d={`M${x0},0 L${x0 + w},0`} strokeWidth={1.2} />
        )}
      </g>
      <Labels {...p} />
    </g>
  );
}

/** Push button: closed only while pressed. */
export function PushButton(p: Common & { pressed: boolean }) {
  const { a, b } = p;
  const { len, ang } = frame(a, b);
  const x1 = len / 2 - 16;
  const x2 = len / 2 + 16;
  const y = p.pressed ? -3 : -11;
  return (
    <g>
      <g transform={`translate(${a[0]},${a[1]}) rotate(${ang})`} stroke={p.color ?? "currentColor"} strokeWidth={T} fill="none" strokeLinecap="round">
        <path d={`M0,0 L${x1},0 M${x2},0 L${len},0`} />
        <circle cx={x1} cy={0} r={2.6} fill="currentColor" />
        <circle cx={x2} cy={0} r={2.6} fill="currentColor" />
        <path d={`M${x1 - 2},${y} L${x2 + 2},${y} M${len / 2},${y} L${len / 2},${y - 9} M${len / 2 - 7},${y - 9} L${len / 2 + 7},${y - 9}`} style={{ transition: "d 120ms ease" }} />
      </g>
      <Labels {...p} />
    </g>
  );
}

/** Ammeter (A) or voltmeter (V): a circle with a letter. */
export function Meter(p: Common & { letter: string }) {
  const { a, b } = p;
  const { len, ang, mid } = frame(a, b);
  const r = 15;
  return (
    <g>
      <g transform={`translate(${a[0]},${a[1]}) rotate(${ang})`} stroke={p.color ?? "currentColor"} strokeWidth={T} fill="none">
        <path d={`M0,0 L${len / 2 - r},0 M${len / 2 + r},0 L${len},0`} />
        <circle cx={len / 2} cy={0} r={r} fill="var(--panel)" />
      </g>
      <text x={mid[0]} y={mid[1] + 5} textAnchor="middle" fontSize={15} fontWeight={800} fill={p.color ?? "currentColor"}>
        {p.letter}
      </text>
      <Labels {...p} />
    </g>
  );
}

/** A filled dot where wires join. */
export function Junction({ at }: { at: Pt }) {
  return <circle cx={at[0]} cy={at[1]} r={4} fill="currentColor" />;
}

/** Wires drawn as a polyline. */
export function Wire({ points, color }: { points: readonly Pt[]; color?: string }) {
  return (
    <path
      d={points.map(([x, y], i) => `${i ? "L" : "M"}${x},${y}`).join(" ")}
      fill="none"
      stroke={color ?? "currentColor"}
      strokeWidth={T}
      strokeLinejoin="round"
      strokeLinecap="round"
    />
  );
}

/** A small arrow, for the direction of a current or a voltage. */
export function Arrow({ from, to, color = "#fbbf24", width = 2.2 }: { from: Pt; to: Pt; color?: string; width?: number }) {
  const ang = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const s = 8;
  const p1: Pt = [to[0] - s * Math.cos(ang - 0.45), to[1] - s * Math.sin(ang - 0.45)];
  const p2: Pt = [to[0] - s * Math.cos(ang + 0.45), to[1] - s * Math.sin(ang + 0.45)];
  return (
    <g stroke={color} strokeWidth={width} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${from[0]},${from[1]} L${to[0]},${to[1]}`} />
      <path d={`M${p1[0]},${p1[1]} L${to[0]},${to[1]} L${p2[0]},${p2[1]}`} />
    </g>
  );
}

/** Plus and minus signs of a source or a voltage. */
export function Polarity({ at, plus }: { at: Pt; plus: boolean }) {
  return (
    <text x={at[0]} y={at[1] + 5} fontSize={16} fontWeight={800} textAnchor="middle" fill={plus ? "#f87171" : "#60a5fa"}>
      {plus ? "+" : "−"}
    </text>
  );
}

/** Ground symbol. */
export function Ground({ at }: { at: Pt }) {
  const [x, y] = at;
  return (
    <g stroke="currentColor" strokeWidth={T} strokeLinecap="round">
      <path d={`M${x},${y} L${x},${y + 8}`} />
      <path d={`M${x - 12},${y + 8} L${x + 12},${y + 8}`} />
      <path d={`M${x - 8},${y + 13} L${x + 8},${y + 13}`} />
      <path d={`M${x - 4},${y + 18} L${x + 4},${y + 18}`} />
    </g>
  );
}
