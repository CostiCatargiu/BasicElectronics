import type { ReactNode } from "react";
import type { ComponentSymbol as SymbolId } from "@/content/components";
import type { Pt } from "../circuit/flow";
import { AcSource, Arrow, Battery, Capacitor, Diode, Fuse, Ground, Inductor, Junction, Lamp, Led, Nmos, Npn, PushButton, Resistor, Switch, Wire, svgSub } from "../circuit/parts";
import { SymbolDraw } from "./ComponentSymbol";

// One simple circuit for each component card, in a 440 × 230 box. The supply is on the left, the top wire at
// y = 40 and the bottom wire at y = 190. The component of the card is drawn in the accent colour.
// The values are the ones used in component-circuits.ts.

const HL = "var(--accent-2)";
const TOP = 40;
const BOT = 190;

/** Any symbol of ComponentSymbol between a and b (at least 104 apart), with wires to its ends. */
function Sym({ id, a, b, color, label, value, side = "right" }: { id: SymbolId; a: Pt; b: Pt; color?: string; label?: string; value?: string; side?: "left" | "right" | "above" }) {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const ang = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
  const mid: Pt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const x = side === "right" ? mid[0] + 30 : side === "left" ? mid[0] - 42 : mid[0];
  const y = side === "above" ? mid[1] - 40 : mid[1];
  return (
    <g>
      <g transform={`translate(${a[0]},${a[1]}) rotate(${ang})`} style={{ color }}>
        <path d={`M0,0 H${len / 2 - 52} M${len / 2 + 52},0 H${len}`} stroke="currentColor" strokeWidth={1.8} />
        <g transform={`translate(${len / 2 - 60},-35)`}>
          <SymbolDraw id={id} />
        </g>
      </g>
      <g fontSize={13} fill="currentColor" textAnchor={side === "right" ? "start" : side === "left" ? "end" : "middle"}>
        {label && (
          <text x={x} y={y} fontWeight={700} fill={color ?? "currentColor"}>
            {svgSub(label)}
          </text>
        )}
        {value && (
          <text x={x} y={y + 15} opacity={0.75}>
            {value}
          </text>
        )}
      </g>
    </g>
  );
}

/** A named point of the circuit: a supply, a pin or an output. */
function Node({ at, label, value, side = "right", color }: { at: Pt; label: string; value?: string; side?: "left" | "right" | "above"; color?: string }) {
  const [x, y] = at;
  const tx = side === "right" ? x + 9 : side === "left" ? x - 9 : x;
  const ty = side === "above" ? y - (value ? 24 : 10) : value ? y - 1 : y + 5;
  return (
    <g fontSize={13} textAnchor={side === "right" ? "start" : side === "left" ? "end" : "middle"} fill="currentColor">
      <circle cx={x} cy={y} r={4} fill="var(--panel)" stroke="currentColor" strokeWidth={1.8} />
      <text x={tx} y={ty} fontWeight={700} fill={color}>
        {svgSub(label)}
      </text>
      {value && (
        <text x={tx} y={ty + 15} opacity={0.75}>
          {value}
        </text>
      )}
    </g>
  );
}

function Box({ x, y, w, h, children, color }: { x: number; y: number; w: number; h: number; children?: ReactNode; color?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={5} fill="none" stroke={color ?? "currentColor"} strokeWidth={1.8} />
      {children}
    </g>
  );
}
const Txt = ({ x, y, children, size = 12, anchor = "middle", bold }: { x: number; y: number; children: ReactNode; size?: number; anchor?: "start" | "middle" | "end"; bold?: boolean }) => (
  <text x={x} y={y} fontSize={size} textAnchor={anchor} fill="currentColor" fontWeight={bold ? 700 : 500}>
    {children}
  </text>
);

/** The supply on the left, with its wires up to x on the top and bottom rails. */
function Supply({ v, x = 70, top, bottom }: { v: string; x?: number; top: number; bottom: number }) {
  return (
    <>
      <Battery a={[x, BOT]} b={[x, TOP]} labelSide="left" label="B" value={v} />
      <Wire points={[[x, TOP], [top, TOP]]} />
      <Wire points={[[x, BOT], [bottom, BOT]]} />
    </>
  );
}

type Words = { out: string; pin: string; signal: string; load: string; amp: string; panel: string; accu: string };
const WORDS: Record<"en" | "ro", Words> = {
  en: { out: "V_out", pin: "pin", signal: "signal", load: "load", amp: "amplifier", panel: "panel", accu: "battery" },
  ro: { out: "U_ieș", pin: "pin", signal: "semnal", load: "sarcină", amp: "amplificator", panel: "panou", accu: "acumulator" },
};

function draw(id: SymbolId, v: (s: string) => string, w: Words): ReactNode {
  switch (id) {
    case "resistor":
    case "led": {
      const isR = id === "resistor";
      return (
        <>
          <Supply v={v(isR ? "9 V" : "5 V")} top={150} bottom={330} />
          <Resistor a={[150, TOP]} b={[270, TOP]} label="R" value={isR ? "680 Ω" : "330 Ω"} labelSide="below" color={isR ? HL : undefined} />
          <Wire points={[[270, TOP], [330, TOP], [330, 60]]} />
          <Led a={[330, 60]} b={[330, 170]} light={0.6} label="LED" value={v("V_F ≈ 2 V")} color={isR ? undefined : HL} />
          <Wire points={[[330, 170], [330, BOT]]} />
          <Arrow from={[92, 26]} to={[132, 26]} />
          <Txt x={112} y={18}>
            {v(isR ? "I ≈ 10 mA" : "I ≈ 9 mA")}
          </Txt>
        </>
      );
    }
    case "potentiometer":
      return (
        <>
          <Supply v="5 V" top={220} bottom={220} />
          <Wire points={[[220, TOP], [220, 65]]} />
          <Resistor a={[220, 65]} b={[220, 165]} color={HL} label="RV" value="10 kΩ" labelSide="left" />
          <Wire points={[[220, 165], [220, BOT]]} />
          <g style={{ color: HL }}>
            <Wire points={[[236, 115], [300, 115]]} />
            <path d="M228,115 l10,-5 v10 z" fill="currentColor" />
          </g>
          <Node at={[304, 115]} label={w.out} value={v("0 V ... 5 V")} />
          <Ground at={[220, BOT]} />
        </>
      );
    case "capacitor":
      return (
        <>
          <AcSource a={[70, BOT]} b={[70, TOP]} />
          <Txt x={40} y={119} anchor="end" bold>
            {w.signal}
          </Txt>
          <Wire points={[[70, TOP], [120, TOP]]} />
          <Resistor a={[120, TOP]} b={[240, TOP]} label="R" value="1 kΩ" labelSide="below" />
          <Wire points={[[240, TOP], [340, TOP]]} />
          <Wire points={[[270, TOP], [270, 60]]} />
          <Capacitor a={[270, 60]} b={[270, 170]} label="C" value="100 nF" color={HL} />
          <Wire points={[[270, 170], [270, BOT]]} />
          <Wire points={[[70, BOT], [270, BOT]]} />
          <Junction at={[270, TOP]} />
          <Ground at={[270, BOT]} />
          <Node at={[344, TOP]} label={w.out} />
        </>
      );
    case "electrolytic":
      return (
        <>
          <AcSource a={[80, BOT]} b={[80, TOP]} label="12 V~" value="50 Hz" labelSide="left" />
          <Wire points={[[80, TOP], [110, TOP]]} />
          <Diode a={[110, TOP]} b={[200, TOP]} label="D" labelSide="below" />
          <Wire points={[[200, TOP], [360, TOP], [360, 60]]} />
          <Sym id="electrolytic" a={[230, TOP]} b={[230, BOT]} color={HL} label="C" value="1000 µF" />
          <Resistor a={[360, 60]} b={[360, 170]} label={w.load} value="100 mA" />
          <Wire points={[[360, 170], [360, BOT], [80, BOT]]} />
          <Junction at={[230, TOP]} />
          <Junction at={[230, BOT]} />
        </>
      );
    case "inductor":
      return (
        <>
          <Supply v="5 V" top={90} bottom={340} />
          <Switch a={[90, TOP]} b={[180, TOP]} closed={false} label="S" labelSide="below" />
          <Resistor a={[180, TOP]} b={[290, TOP]} label="R" value="100 Ω" labelSide="below" />
          <Wire points={[[290, TOP], [340, TOP], [340, 60]]} />
          <Inductor a={[340, 60]} b={[340, 170]} label="L" value="10 mH" color={HL} />
          <Wire points={[[340, 170], [340, BOT]]} />
        </>
      );
    case "transformer":
      return (
        <>
          <AcSource a={[90, BOT]} b={[90, TOP]} label="230 V~" value="50 Hz" labelSide="left" />
          <Wire points={[[90, TOP], [170, TOP], [170, 75]]} />
          <Wire points={[[90, BOT], [170, BOT], [170, 155]]} />
          <g style={{ color: HL }}>
            <path
              d="M170,75 a10,10 0 0 1 0,20 a10,10 0 0 1 0,20 a10,10 0 0 1 0,20 a10,10 0 0 1 0,20 M194,70 V160 M202,70 V160 M226,75 a10,10 0 0 0 0,20 a10,10 0 0 0 0,20 a10,10 0 0 0 0,20 a10,10 0 0 0 0,20"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
            />
          </g>
          <Txt x={198} y={58} bold>
            19 : 1
          </Txt>
          <Wire points={[[226, 75], [226, TOP], [320, TOP], [320, 60]]} />
          <Lamp a={[320, 60]} b={[320, 170]} brightness={0.7} label="12 V" value="12 W" />
          <Wire points={[[320, 170], [320, BOT], [226, BOT], [226, 155]]} />
        </>
      );
    case "fuse":
    case "switch":
      return (
        <>
          <Supply v="12 V" top={140} bottom={330} />
          {id === "fuse" ? <Fuse a={[140, TOP]} b={[250, TOP]} label="F" value="1 A" labelSide="below" color={HL} /> : <Switch a={[140, TOP]} b={[250, TOP]} closed={false} label="S" labelSide="below" color={HL} />}
          <Wire points={[[250, TOP], [330, TOP], [330, 60]]} />
          <Lamp a={[330, 60]} b={[330, 170]} brightness={id === "fuse" ? 0.7 : 0} label="12 V" value="5 W" />
          <Wire points={[[330, 170], [330, BOT]]} />
        </>
      );
    case "crystal":
      return (
        <>
          <Box x={30} y={35} w={120} h={130}>
            <Txt x={84} y={95} size={13} bold>
              µC
            </Txt>
            <Txt x={142} y={64} anchor="end" size={11}>
              XIN
            </Txt>
            <Txt x={142} y={144} anchor="end" size={11}>
              XOUT
            </Txt>
          </Box>
          <Wire points={[[150, 60], [300, 60], [300, 78]]} />
          <Wire points={[[150, 140], [230, 140]]} />
          <g style={{ color: HL }}>
            <path d="M230,60 V89 M230,111 V140 M215,89 H245 M215,111 H245 M212,94 H248 V106 H212 Z" fill="none" stroke="currentColor" strokeWidth={1.8} />
          </g>
          <text x={204} y={98} fontSize={13} fontWeight={700} textAnchor="end" fill={HL}>
            Y
          </text>
          <Txt x={204} y={113} anchor="end">
            8 MHz
          </Txt>
          <Capacitor a={[300, 78]} b={[300, 178]} label="C1" value="15 pF" />
          <Capacitor a={[230, 140]} b={[230, 190]} label="C2" value="15 pF" labelSide="left" />
          <Ground at={[300, 178]} />
          <Ground at={[230, 190]} />
          <Junction at={[230, 60]} />
          <Junction at={[230, 140]} />
        </>
      );
    case "diode":
      return (
        <>
          <Supply v="9 V" top={140} bottom={330} />
          <Diode a={[140, TOP]} b={[250, TOP]} label="D" value="1N4007" labelSide="below" color={HL} />
          <Wire points={[[250, TOP], [330, TOP], [330, 60]]} />
          <Resistor a={[330, 60]} b={[330, 170]} label={w.load} value="1 kΩ" />
          <Wire points={[[330, 170], [330, BOT]]} />
          <Arrow from={[92, 26]} to={[132, 26]} />
          <Txt x={112} y={18}>
            {v("8.3 mA")}
          </Txt>
        </>
      );
    case "zener":
      return (
        <>
          <Supply v="12 V" top={100} bottom={350} />
          <Resistor a={[100, TOP]} b={[210, TOP]} label="R" value="470 Ω" labelSide="below" />
          <Wire points={[[210, TOP], [350, TOP], [350, 60]]} />
          <Sym id="zener" a={[230, BOT]} b={[230, TOP]} color={HL} label="D_Z" value={v("5.1 V")} />
          <Resistor a={[350, 60]} b={[350, 170]} label={w.load} value="1 kΩ" />
          <Wire points={[[350, 170], [350, BOT]]} />
          <Junction at={[230, TOP]} />
          <Junction at={[230, BOT]} />
        </>
      );
    case "photodiode":
      return (
        <>
          <Supply v="5 V" top={230} bottom={230} />
          <Sym id="photodiode" a={[230, 144]} b={[230, 40]} color={HL} label="PD" />
          <Resistor a={[230, 144]} b={[230, BOT]} label="R" value="100 kΩ" labelSide="left" />
          <Junction at={[230, 144]} />
          <Wire points={[[230, 144], [330, 144]]} />
          <Node at={[334, 144]} label={w.out} value="1 V" />
        </>
      );
    case "npn":
      return (
        <>
          <Node at={[90, 145]} label={w.pin} value={v("3.3 V")} side="left" />
          <Resistor a={[94, 145]} b={[200, 145]} label="R_B" value="1 kΩ" labelSide="above" />
          <Npn at={[230, 145]} size={30} label="Q" value="2N3904" color={HL} />
          <Wire points={[[230, 175], [230, BOT]]} />
          <Ground at={[230, BOT]} />
          <Node at={[370, 18]} label="+5 V" side="left" />
          <Wire points={[[370, 22], [370, 40]]} />
          <Resistor a={[370, 40]} b={[370, 115]} label="R_C" value="150 Ω" />
          <Wire points={[[230, 115], [275, 115]]} />
          <Led a={[345, 115]} b={[275, 115]} light={0.6} />
          <Wire points={[[345, 115], [370, 115]]} />
          <Txt x={310} y={84} bold>
            LED
          </Txt>
        </>
      );
    case "pnp":
      return (
        <>
          <Node at={[90, 85]} label={w.pin} value="0 V / 5 V" side="left" />
          <Resistor a={[94, 85]} b={[200, 85]} label="R_B" value={v("2.2 kΩ")} labelSide="below" />
          <g transform="translate(160,50)" style={{ color: HL }}>
            <SymbolDraw id="pnp" />
          </g>
          <Txt x={256} y={82} anchor="start" bold>
            Q
          </Txt>
          <Txt x={256} y={97} anchor="start">
            2N3906
          </Txt>
          <Wire points={[[230, 55], [230, 32]]} />
          <Node at={[230, 28]} label="+5 V" />
          <Wire points={[[230, 115], [230, 150]]} />
          <Resistor a={[230, 150]} b={[320, 150]} label="R" value="150 Ω" labelSide="below" />
          <Led a={[320, 150]} b={[400, 150]} light={0.6} />
          <Txt x={360} y={190} bold>
            LED
          </Txt>
          <Wire points={[[400, 150], [410, 150], [410, 165]]} />
          <Ground at={[410, 165]} />
        </>
      );
    case "nmos":
      return (
        <>
          <Node at={[62, 145]} label={w.pin} side="left" />
          <Resistor a={[66, 145]} b={[160, 145]} label="R_G" value="220 Ω" labelSide="above" />
          <Wire points={[[160, 145], [210, 145]]} />
          <Resistor a={[165, 145]} b={[165, 205]} label="R" value="10 kΩ" labelSide="left" />
          <Junction at={[165, 145]} />
          <Nmos at={[240, 145]} size={30} label="Q" color={HL} />
          <Wire points={[[240, 175], [240, 205], [165, 205]]} />
          <Ground at={[240, 205]} />
          <Junction at={[240, 205]} />
          <Wire points={[[240, 115], [240, 18], [330, 18]]} />
          <circle cx={240} cy={66} r={18} fill="var(--panel)" stroke="currentColor" strokeWidth={1.8} />
          <Txt x={240} y={72} size={16} bold>
            M
          </Txt>
          <Diode a={[330, 114]} b={[330, 18]} label="D" />
          <Wire points={[[240, 114], [330, 114]]} />
          <Junction at={[240, 114]} />
          <Wire points={[[330, 18], [370, 18]]} />
          <Junction at={[330, 18]} />
          <Node at={[374, 18]} label="+12 V" />
        </>
      );
    case "opamp":
      return (
        <>
          <Node at={[90, 60]} label={v("0.1 V")} side="left" />
          <Wire points={[[94, 60], [190, 60]]} />
          <g style={{ color: HL }}>
            <path d="M190,40 L262,78 L190,116 Z M196,60 h9 M200.5,55.5 v9 M196,96 h9" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinejoin="round" />
          </g>
          <Wire points={[[262, 78], [340, 78]]} />
          <Node at={[344, 78]} label={w.out} value="1 V" />
          <Wire points={[[190, 96], [160, 96], [160, 150]]} />
          <Resistor a={[160, 150]} b={[300, 150]} label="R_f" value="9 kΩ" labelSide="below" />
          <Wire points={[[300, 150], [300, 78]]} />
          <Resistor a={[160, 150]} b={[60, 150]} label="R_g" value="1 kΩ" labelSide="below" />
          <Wire points={[[60, 150], [60, 165]]} />
          <Ground at={[60, 165]} />
          <Junction at={[160, 150]} />
          <Junction at={[300, 78]} />
        </>
      );
    case "regulator":
      return (
        <>
          <Supply v="9 V" x={60} top={170} bottom={350} />
          <Capacitor a={[110, TOP]} b={[110, BOT]} label="C1" value="330 nF" />
          <Box x={170} y={22} w={76} h={42} color={HL}>
            <Txt x={208} y={48} size={15} bold>
              7805
            </Txt>
          </Box>
          <Wire points={[[208, 64], [208, BOT]]} />
          <Wire points={[[246, TOP], [350, TOP], [350, 60]]} />
          <Capacitor a={[260, TOP]} b={[260, BOT]} label="C2" value="100 nF" />
          <Resistor a={[350, 60]} b={[350, 170]} label={w.load} value="100 mA" />
          <Wire points={[[350, 170], [350, BOT]]} />
          <Txt x={310} y={30} bold>
            5 V
          </Txt>
          {[110, 260].map((x) => (
            <Junction key={x} at={[x, TOP]} />
          ))}
          {[110, 208, 260].map((x) => (
            <Junction key={x} at={[x, BOT]} />
          ))}
        </>
      );
    case "ic":
      return (
        <>
          <Node at={[70, 18]} label="+5 V" side="left" />
          <Wire points={[[74, 18], [270, 18], [270, 45]]} />
          <Wire points={[[230, 18], [230, 45]]} />
          <Box x={195} y={45} w={110} h={130} color={HL}>
            <Txt x={250} y={116} size={16} bold>
              555
            </Txt>
            <Txt x={230} y={59} size={10}>
              8
            </Txt>
            <Txt x={270} y={59} size={10}>
              4
            </Txt>
            <Txt x={201} y={79} size={10} anchor="start">
              7
            </Txt>
            <Txt x={201} y={124} size={10} anchor="start">
              6
            </Txt>
            <Txt x={201} y={154} size={10} anchor="start">
              2
            </Txt>
            <Txt x={299} y={99} size={10} anchor="end">
              3
            </Txt>
            <Txt x={250} y={170} size={10}>
              1
            </Txt>
          </Box>
          <Resistor a={[120, 18]} b={[120, 75]} label="R1" value="1 kΩ" labelSide="left" />
          <Wire points={[[120, 75], [195, 75]]} />
          <Resistor a={[120, 75]} b={[120, 135]} label="R2" value="68 kΩ" labelSide="left" />
          <Wire points={[[120, 135], [170, 135], [170, 120], [195, 120]]} />
          <Wire points={[[170, 135], [170, 150], [195, 150]]} />
          <Capacitor a={[120, 135]} b={[120, 200]} label="C" value="10 µF" labelSide="left" />
          <Ground at={[120, 200]} />
          <Wire points={[[250, 175], [250, 200]]} />
          <Ground at={[250, 200]} />
          <Wire points={[[305, 95], [360, 95]]} />
          <Resistor a={[360, 95]} b={[360, 145]} label="R3" value="330 Ω" />
          <Led a={[360, 145]} b={[360, 200]} light={0.6} label="LED" />
          <Ground at={[360, 200]} />
          {([[120, 18], [230, 18], [120, 75], [120, 135], [170, 135]] as Pt[]).map((p) => (
            <Junction key={p.join()} at={p} />
          ))}
        </>
      );
    case "battery":
      return (
        <>
          <Battery a={[80, BOT]} b={[80, TOP]} labelSide="left" label="2 × AA" value="3 V" color={HL} />
          <Wire points={[[80, TOP], [140, TOP]]} />
          <Switch a={[140, TOP]} b={[250, TOP]} closed label="S" labelSide="below" />
          <Wire points={[[250, TOP], [330, TOP], [330, 60]]} />
          <Lamp a={[330, 60]} b={[330, 170]} brightness={0.7} label="3 V" value={v("0.2 A")} />
          <Wire points={[[330, 170], [330, BOT], [80, BOT]]} />
        </>
      );
    case "ac":
      return (
        <>
          <AcSource a={[110, BOT]} b={[110, TOP]} labelSide="left" label={v("5 V")} value="50 Hz" color={HL} />
          <Wire points={[[110, TOP], [320, TOP], [320, 60]]} />
          <Resistor a={[320, 60]} b={[320, 170]} label="R" value="1 kΩ" />
          <Wire points={[[320, 170], [320, BOT], [110, BOT]]} />
          <Arrow from={[200, 26]} to={[232, 26]} />
          <Arrow from={[200, 26]} to={[168, 26]} />
          <Txt x={200} y={18}>
            i
          </Txt>
        </>
      );
    case "solar":
      return (
        <>
          <Sym id="solar" a={[100, BOT]} b={[100, TOP]} color={HL} side="left" label={w.panel} value="6 V" />
          <Wire points={[[100, TOP], [160, TOP]]} />
          <Diode a={[160, TOP]} b={[260, TOP]} label="D" value="Schottky" labelSide="below" />
          <Wire points={[[260, TOP], [320, TOP]]} />
          <Battery a={[320, BOT]} b={[320, TOP]} label={w.accu} value={v("3.6 V")} />
          <Wire points={[[100, BOT], [320, BOT]]} />
          <Arrow from={[112, 26]} to={[148, 26]} />
          <Txt x={130} y={18}>
            100 mA
          </Txt>
        </>
      );
    case "button":
      return (
        <>
          <Node at={[180, 18]} label={v("+3.3 V")} side="left" />
          <Wire points={[[180, 22], [180, 30]]} />
          <Resistor a={[180, 30]} b={[180, 105]} label="R" value="10 kΩ" labelSide="left" />
          <PushButton a={[180, 105]} b={[180, 195]} pressed={false} label="SB" labelSide="left" color={HL} />
          <Ground at={[180, 195]} />
          <Junction at={[180, 105]} />
          <Wire points={[[180, 105], [290, 105]]} />
          <Box x={290} y={65} w={90} h={80}>
            <Txt x={345} y={110} size={13} bold>
              µC
            </Txt>
            <Txt x={297} y={109} size={11} anchor="start">
              {w.pin}
            </Txt>
          </Box>
        </>
      );
    case "relay":
      return (
        <>
          <Node at={[42, 160]} label={w.pin} side="left" />
          <Resistor a={[46, 160]} b={[120, 160]} label="R_B" value="1 kΩ" labelSide="below" />
          <Npn at={[150, 160]} size={30} label="Q" />
          <Wire points={[[150, 190], [150, 200]]} />
          <Ground at={[150, 200]} />
          <Wire points={[[150, 130], [150, 120], [80, 120]]} />
          <Diode a={[80, 120]} b={[80, 30]} label="D" labelSide="left" />
          <Wire points={[[80, 30], [150, 30]]} />
          <Inductor a={[150, 30]} b={[150, 120]} color={HL} />
          <Node at={[150, 16]} label="+5 V" />
          <Wire points={[[150, 20], [150, 30]]} />
          <Junction at={[150, 30]} />
          <Junction at={[150, 120]} />
          <path d="M164,75 H228" stroke={HL} strokeWidth={1.4} strokeDasharray="4 4" />
          <text x={196} y={64} fontSize={13} fontWeight={700} fill={HL} textAnchor="middle">
            K
          </text>
          <Switch a={[230, 120]} b={[230, 30]} closed={false} color={HL} />
          <Wire points={[[230, 30], [380, 30]]} />
          <Lamp a={[380, 30]} b={[380, 120]} brightness={0} label="12 V" labelSide="left" />
          <Wire points={[[380, 120], [380, 170], [350, 170]]} />
          <Battery a={[350, 170]} b={[270, 170]} label="12 V" labelSide="below" />
          <Wire points={[[270, 170], [230, 170], [230, 120]]} />
        </>
      );
    case "speaker":
      return (
        <>
          <Node at={[90, 105]} label={w.signal} side="left" />
          <Wire points={[[94, 105], [150, 105]]} />
          <path d="M150,55 L235,105 L150,155 Z" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinejoin="round" />
          <Txt x={180} y={180} bold>
            {w.amp}
          </Txt>
          <Wire points={[[218, 95], [310, 95]]} />
          <Wire points={[[218, 115], [310, 115]]} />
          <g style={{ color: HL }} fill="none" stroke={HL} strokeWidth={1.8} strokeLinejoin="round">
            <rect x={310} y={88} width={16} height={34} />
            <path d="M326,88 L352,68 V142 L326,122" />
            <path d="M362,90 q11,15 0,30 M373,82 q16,23 0,46" strokeWidth={1.4} />
          </g>
          <text x={332} y={166} fontSize={13} fontWeight={700} fill={HL} textAnchor="middle">
            LS
          </text>
          <Txt x={332} y={181}>
            8 Ω
          </Txt>
        </>
      );
    case "motor":
      return (
        <>
          <Supply v="6 V" top={120} bottom={360} />
          <Switch a={[120, TOP]} b={[220, TOP]} closed={false} label="S" labelSide="below" />
          <Wire points={[[220, TOP], [360, TOP]]} />
          <Diode a={[260, BOT]} b={[260, TOP]} label="D" labelSide="left" />
          <g style={{ color: HL }}>
            <Wire points={[[360, TOP], [360, BOT]]} />
            <circle cx={360} cy={115} r={20} fill="var(--panel)" stroke="currentColor" strokeWidth={1.8} />
            <Txt x={360} y={121} size={17} bold>
              M
            </Txt>
          </g>
          <Junction at={[260, TOP]} />
          <Junction at={[260, BOT]} />
        </>
      );
    case "thermistor":
    case "ldr": {
      const top: [Pt, Pt] = [[190, 34], [190, 112]];
      return (
        <>
          <Node at={[190, 14]} label={v("+3.3 V")} side="left" />
          {id === "thermistor" ? (
            <>
              <Wire points={[[190, 18], [190, 34]]} />
              <Resistor a={top[0]} b={top[1]} label="R" value="10 kΩ" labelSide="left" />
              <g style={{ color: HL }}>
                <Resistor a={[190, 112]} b={[190, 196]} label="NTC" value="10 kΩ" labelSide="left" />
                <path d="M172,178 v-6 L210,130" fill="none" stroke="currentColor" strokeWidth={1.8} />
                <text x={212} y={142} fontSize={13} fill="currentColor">
                  t°
                </text>
              </g>
              <Ground at={[190, 196]} />
            </>
          ) : (
            <>
              <Wire points={[[190, 18], [190, 34]]} />
              <g style={{ color: HL }}>
                <circle cx={190} cy={73} r={24} fill="none" stroke="currentColor" strokeWidth={1.4} />
                <Resistor a={top[0]} b={top[1]} label="LDR" labelSide="right" />
                <path d="M146,42 l16,10 m-7,0.6 l7,-0.6 l-2.6,-6.4 M140,56 l16,10 m-7,0.6 l7,-0.6 l-2.6,-6.4" fill="none" stroke="currentColor" strokeWidth={1.4} />
              </g>
              <Resistor a={[190, 112]} b={[190, 196]} label="R" value="10 kΩ" labelSide="left" />
              <Ground at={[190, 196]} />
            </>
          )}
          <Junction at={[190, 112]} />
          <Wire points={[[190, 112], [290, 112]]} />
          <Box x={290} y={72} w={96} h={80}>
            <Txt x={352} y={117} size={13} bold>
              µC
            </Txt>
            <Txt x={297} y={116} size={11} anchor="start">
              ADC
            </Txt>
          </Box>
        </>
      );
    }
  }
}

export function ComponentCircuit({ id, title, ro, className }: { id: SymbolId; title: string; ro: boolean; className?: string }) {
  const v = (s: string) => (ro ? s.replace(/(\d)\.(\d)/g, "$1,$2") : s);
  return (
    <svg viewBox="-10 0 450 232" className={className} role="img" aria-label={title}>
      {draw(id, v, WORDS[ro ? "ro" : "en"])}
    </svg>
  );
}
