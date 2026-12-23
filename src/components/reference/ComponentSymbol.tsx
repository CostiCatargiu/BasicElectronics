import type { ComponentSymbol as SymbolId } from "@/content/components";
import type { Pt } from "../circuit/flow";
import { AcSource, Battery, Capacitor, Diode, Fuse, Inductor, Led, Nmos, Npn, PushButton, Resistor, Switch } from "../circuit/parts";

// Schematic symbols for the component cards, drawn in a 120 × 70 box. Lines use currentColor.

const A: Pt = [8, 35];
const B: Pt = [112, 35];
const s = { stroke: "currentColor", strokeWidth: 1.8, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

/** Two small arrows pointing at (x, y) from the upper left (light falling on a part) or away from it. */
function Rays({ x, y, out = false }: { x: number; y: number; out?: boolean }) {
  const ray = (dx: number) =>
    out ? `M${x + dx},${y} l8,-8 m-4.5,0 l4.5,0 l0,4.5` : `M${x + dx - 9},${y - 9} l8,8 m-4.5,0 l4.5,0 l0,-4.5`;
  return <path {...s} strokeWidth={1.4} d={`${ray(0)} ${ray(7)}`} />;
}

/** The bare drawing, in a 120 × 70 box with the axis at y = 35, for other drawings to reuse. */
export function SymbolDraw({ id }: { id: SymbolId }) {
  switch (id) {
    case "resistor":
      return <Resistor a={A} b={B} />;
    case "potentiometer":
      return (
        <>
          <Resistor a={A} b={B} />
          <path {...s} d="M42,54 L80,16 M72,16 h8 v8" />
        </>
      );
    case "thermistor":
      return (
        <>
          <Resistor a={A} b={B} />
          <path {...s} d="M36,54 h6 L78,16" />
          <text x={84} y={22} fontSize={12} fill="currentColor">
            t°
          </text>
        </>
      );
    case "ldr":
      return (
        <>
          <circle {...s} cx={60} cy={35} r={20} strokeWidth={1.4} />
          <Resistor a={A} b={B} />
          <Rays x={50} y={18} />
        </>
      );
    case "capacitor":
      return <Capacitor a={A} b={B} />;
    case "electrolytic":
      return (
        <>
          <path {...s} d="M8,35 H53 M53,20 V50 M71,35 H112 M71,20 Q63,35 71,50" />
          <text x={44} y={22} fontSize={14} fontWeight={700} fill="currentColor" textAnchor="middle">
            +
          </text>
        </>
      );
    case "inductor":
      return <Inductor a={A} b={B} />;
    case "transformer":
      return (
        <path
          {...s}
          d="M8,14 H40 a5,5 0 0 1 0,10 a5,5 0 0 1 0,10 a5,5 0 0 1 0,10 a5,5 0 0 1 0,10 H8 M55,12 V58 M65,12 V58 M112,14 H80 a5,5 0 0 0 0,10 a5,5 0 0 0 0,10 a5,5 0 0 0 0,10 a5,5 0 0 0 0,10 H112"
        />
      );
    case "fuse":
      return <Fuse a={A} b={B} />;
    case "crystal":
      return <path {...s} d="M8,35 H46 M46,22 V48 M74,22 V48 M74,35 H112 M52,18 H68 V52 H52 Z" />;
    case "diode":
      return <Diode a={A} b={B} />;
    case "zener":
      return (
        <>
          <Diode a={A} b={B} />
          <path {...s} d="M73,22 L67,22 M73,48 L79,48" />
        </>
      );
    case "led":
      return <Led a={A} b={B} light={0.55} glow="#f87171" />;
    case "photodiode":
      return (
        <>
          <Diode a={A} b={B} />
          <Rays x={62} y={14} />
        </>
      );
    case "npn":
      return <Npn at={[70, 35]} size={30} />;
    case "pnp":
      return (
        <g {...s}>
          <circle cx={68} cy={35} r={21} strokeWidth={1.4} opacity={0.8} />
          <path d="M40,35 H62" />
          <path d="M62,22 V48" strokeWidth={3} />
          <path d="M62,29 L70,19 V5 M62,41 L70,51 V65" />
          <path d="M62.5,28.5 l1.6,-6.6 l4.4,3.6 z" fill="currentColor" />
        </g>
      );
    case "nmos":
      return <Nmos at={[70, 35]} size={30} />;
    case "opamp":
      return (
        <g {...s}>
          <path d="M40,10 L90,35 L40,60 Z" />
          <path d="M8,23 H40 M8,47 H40 M90,35 H112" />
          <path d="M45,23 h8 M45,47 h8 M49,43 v8" strokeWidth={1.6} />
        </g>
      );
    case "regulator":
      return (
        <g>
          <rect {...s} x={38} y={14} width={44} height={30} rx={3} />
          <path {...s} d="M8,25 H38 M82,25 H112 M60,44 V62" />
          <text x={60} y={33} fontSize={11} fontWeight={700} fill="currentColor" textAnchor="middle">
            7805
          </text>
          <text x={14} y={20} fontSize={9} fill="currentColor" opacity={0.7}>
            IN
          </text>
          <text x={92} y={20} fontSize={9} fill="currentColor" opacity={0.7}>
            OUT
          </text>
        </g>
      );
    case "ic":
      return (
        <g {...s}>
          <rect x={34} y={10} width={52} height={50} rx={3} />
          <path d="M54,10 a6,6 0 0 0 12,0" />
          {[20, 30, 40, 50].map((y) => (
            <path key={y} d={`M22,${y} H34 M86,${y} H98`} />
          ))}
        </g>
      );
    case "battery":
      return <Battery a={A} b={B} />;
    case "ac":
      return <AcSource a={A} b={B} />;
    case "solar":
      return (
        <>
          <circle {...s} cx={60} cy={35} r={22} strokeWidth={1.4} />
          <Battery a={A} b={B} />
          <Rays x={42} y={14} />
        </>
      );
    case "switch":
      return <Switch a={A} b={B} closed={false} />;
    case "button":
      return <PushButton a={A} b={B} pressed={false} />;
    case "relay":
      return (
        <g {...s}>
          <rect x={8} y={20} width={30} height={30} rx={2} />
          <path d="M8,30 L38,40" strokeWidth={1.2} />
          <path d="M38,35 H52" strokeDasharray="3 3" strokeWidth={1.2} />
          <path d="M58,45 H70 L94,30 M94,45 H112" />
          <circle cx={70} cy={45} r={2.4} fill="currentColor" />
          <circle cx={94} cy={45} r={2.4} fill="currentColor" />
        </g>
      );
    case "speaker":
      return (
        <g {...s}>
          <path d="M8,28 H48 M8,42 H48" />
          <rect x={48} y={24} width={12} height={22} />
          <path d="M60,24 L80,10 V60 L60,46" />
          <path d="M88,24 q8,11 0,22 M96,18 q12,17 0,34" strokeWidth={1.4} />
        </g>
      );
    case "motor":
      return (
        <g>
          <path {...s} d="M8,35 H40 M80,35 H112" />
          <circle {...s} cx={60} cy={35} r={20} />
          <text x={60} y={41} fontSize={17} fontWeight={800} fill="currentColor" textAnchor="middle">
            M
          </text>
        </g>
      );
  }
}

export function ComponentSymbol({ id, className }: { id: SymbolId; className?: string }) {
  return (
    <svg viewBox="0 0 120 70" className={className} aria-hidden>
      <SymbolDraw id={id} />
    </svg>
  );
}
