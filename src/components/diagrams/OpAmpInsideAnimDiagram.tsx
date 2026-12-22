"use client";

import { AnimatedDiagram, type AnimStep } from "./anim/AnimatedDiagram";
import { useText } from "@/i18n/client";
import { FlowLayer, type Pt } from "../circuit/flow";

const TXT = {
  en: {
    title: "Inside an op-amp: from the package to the three stages",
    caption: "A simplified 741: the real chip has about 20 transistors, but they do the same three jobs.",
    aria: "Animation that opens an 8-pin LM741 op-amp. It shows the package and its pinout, the package made transparent with the lead frame, the die and the bond wires, then the layout of the die. Next comes the simplified circuit in three stages: a differential pair fed by a current source, a voltage stage with the compensation capacitor, and a push-pull output stage. The last steps follow a 50 microvolt input difference as it becomes a 5 volt output, positive or negative.",
    pinsTop: ["8 NC", "7 V+", "6 OUT", "5 offset"],
    pinsBottom: ["1 offset", "2 IN−", "3 IN+", "4 V−"],
    epoxy: "epoxy body",
    frame: "copper lead frame",
    die: "silicon die",
    wire: "gold bond wire, 25 µm",
    inputPair: "input pair",
    gainStage: "voltage stage",
    cap: "Cc 30 pF",
    outStage: "output stage",
    resistors: "resistors",
    dieNote: "about 20 transistors, a dozen resistors, one capacitor",
    stages: ["1. Input pair", "2. Voltage stage", "3. Output stage"],
    load: "load",
    dec: ".",
    steps: [
      "An LM741 in an 8-pin DIP: a black epoxy body about 10 mm long, pins 2.54 mm apart, IN− on pin 2, IN+ on pin 3, the output on pin 6 and the supply on pins 7 and 4.",
      "Made transparent, the package shows the copper lead frame, the silicon die on its pad and 7 gold bond wires about 25 µm thick; pin 8 is not connected.",
      "The die holds about 20 transistors, a dozen resistors and one 30 pF capacitor, joined to the bond pads by aluminium tracks.",
      "Simplified, the circuit is 3 stages in a row: a differential pair fed by a current source, a voltage stage with the capacitor Cc, and a push-pull output stage.",
      "With both inputs at the same voltage, the 20 µA of the current source splits evenly, 10 µA through Q1 and 10 µA through Q2, and the output rests at 0 V.",
      "Raise IN+ by 50 µV: Q2 now carries 10.01 µA and Q1 9.99 µA, and the extra 0.01 µA through R2 pulls the base of Q3 a little lower.",
      "Q3 turns that tiny change into a swing of volts at its collector; Cc = 30 pF, from its collector back to its base, makes the gain fall above a few hertz so the loop stays stable.",
      "The output stage follows with a voltage gain of 1: Q4 conducts from V+, pushes 2.5 mA into the 2 kΩ load and holds the output at +5 V while Q5 is off.",
      "With IN+ 50 µV below IN−, every change reverses: Q5 conducts to V−, pulls 2.5 mA out of the load and the output sits at −5 V while Q4 is off.",
      "A 50 µV input difference becomes a 5 V output: the three stages together give the open-loop gain A = 100 000.",
    ],
  },
  ro: {
    title: "În interiorul unui AO: de la capsulă la cele trei etaje",
    caption: "Un 741 simplificat: cipul real are circa 20 de tranzistoare, dar ele fac aceleași trei treburi.",
    aria: "Animație care deschide un amplificator operațional LM741 cu 8 pini. Arată capsula și pinii, apoi capsula transparentă cu cadrul de conexiuni, cipul de siliciu și firele de legătură, apoi așezarea pe cip. Urmează circuitul simplificat în trei etaje: o pereche diferențială alimentată de o sursă de curent, un etaj de tensiune cu condensatorul de compensare și un etaj de ieșire în contratimp. Ultimii pași urmăresc cum o diferență de 50 de microvolți la intrare devine o ieșire de 5 volți, pozitivă sau negativă.",
    pinsTop: ["8 NC", "7 V+", "6 OUT", "5 offset"],
    pinsBottom: ["1 offset", "2 IN−", "3 IN+", "4 V−"],
    epoxy: "corp din epoxid",
    frame: "cadru de cupru",
    die: "cip de siliciu",
    wire: "fir de aur, 25 µm",
    inputPair: "intrare",
    gainStage: "etaj tensiune",
    cap: "Cc 30 pF",
    outStage: "ieșire",
    resistors: "rezistoare",
    dieNote: "circa 20 de tranzistoare, o duzină de rezistoare, un condensator",
    stages: ["1. Perechea de intrare", "2. Etajul de tensiune", "3. Etajul de ieșire"],
    load: "sarcină",
    dec: ",",
    steps: [
      "Un LM741 în capsulă DIP cu 8 pini: corp negru din epoxid lung de circa 10 mm, pini la 2,54 mm, IN− pe pinul 2, IN+ pe pinul 3, ieșirea pe pinul 6 și alimentarea pe pinii 7 și 4.",
      "Făcută transparentă, capsula arată cadrul de cupru, cipul de siliciu pe suportul lui și 7 fire de aur groase de circa 25 µm; pinul 8 nu este conectat.",
      "Cipul are circa 20 de tranzistoare, o duzină de rezistoare și un condensator de 30 pF, legate de pad-uri prin trasee de aluminiu.",
      "Simplificat, circuitul are 3 etaje la rând: o pereche diferențială alimentată de o sursă de curent, un etaj de tensiune cu condensatorul Cc și un etaj de ieșire în contratimp.",
      "Cu ambele intrări la aceeași tensiune, cei 20 µA ai sursei de curent se împart egal, 10 µA prin Q1 și 10 µA prin Q2, iar ieșirea stă la 0 V.",
      "Ridică IN+ cu 50 µV: Q2 duce acum 10,01 µA și Q1 9,99 µA, iar cei 0,01 µA în plus prin R2 coboară puțin baza lui Q3.",
      "Q3 transformă această schimbare minusculă într-o variație de volți pe colector; Cc = 30 pF, legat de la colector înapoi la bază, face amplificarea să scadă peste câțiva herți, ca bucla să rămână stabilă.",
      "Etajul de ieșire urmează cu amplificare în tensiune 1: Q4 conduce de la V+, împinge 2,5 mA în sarcina de 2 kΩ și ține ieșirea la +5 V, cu Q5 blocat.",
      "Cu IN+ cu 50 µV sub IN−, totul se inversează: Q5 conduce spre V−, trage 2,5 mA din sarcină și ieșirea stă la −5 V, cu Q4 blocat.",
      "O diferență de 50 µV la intrare devine 5 V la ieșire: cele trei etaje împreună dau amplificarea în buclă deschisă A = 100 000.",
    ],
  },
};

const ON = "#34d399";
const BG = { fill: "var(--background)" };
const PIN_X = [276, 359, 441, 524];

/** A bipolar transistor: bar at (x, y), base from the left (or the right when mirrored). Leads end at (x + 20d, y ± 40). */
function Bjt({ x, y, pnp = false, mirror = false, color = "currentColor", dim = false }: { x: number; y: number; pnp?: boolean; mirror?: boolean; color?: string; dim?: boolean }) {
  const d = mirror ? -1 : 1;
  const lx = x + 20 * d;
  // Arrow on the emitter: out of the bar for NPN (bottom lead), into the bar for PNP (top lead).
  const from: Pt = pnp ? [lx, y - 22] : [x, y + 8];
  const to: Pt = pnp ? [x, y - 8] : [lx, y + 22];
  const k = 0.8;
  const tip: Pt = [from[0] + (to[0] - from[0]) * k, from[1] + (to[1] - from[1]) * k];
  const len = Math.hypot(to[0] - from[0], to[1] - from[1]);
  const ux = (to[0] - from[0]) / len;
  const uy = (to[1] - from[1]) / len;
  const b1: Pt = [tip[0] - ux * 8 - uy * 4, tip[1] - uy * 8 + ux * 4];
  const b2: Pt = [tip[0] - ux * 8 + uy * 4, tip[1] - uy * 8 - ux * 4];
  return (
    <g stroke={color} fill="none" strokeWidth={2} opacity={dim ? 0.4 : 1}>
      <line x1={x} y1={y - 18} x2={x} y2={y + 18} strokeWidth={3.5} />
      <path d={`M${x},${y - 8} L${lx},${y - 22} L${lx},${y - 40} M${x},${y + 8} L${lx},${y + 22} L${lx},${y + 40}`} />
      <polygon points={`${tip[0]},${tip[1]} ${b1[0]},${b1[1]} ${b2[0]},${b2[1]}`} fill={color} stroke="none" />
    </g>
  );
}

/** A vertical resistor zigzag from y1 to y2. */
function zig(x: number, y1: number, y2: number) {
  const n = 6;
  const h = (y2 - y1) / n;
  let d = `M${x},${y1}`;
  for (let i = 0; i < n; i++) d += ` L${x + (i % 2 ? -7 : 7)},${y1 + h * (i + 0.5)}`;
  return `${d} L${x},${y2}`;
}

/** A current source: a circle with an arrow pointing down, centred on (x, y). */
function CurrentSource({ x, y }: { x: number; y: number }) {
  return (
    <g stroke="currentColor" fill="none" strokeWidth={2}>
      <circle cx={x} cy={y} r={12} />
      <path d={`M${x},${y - 7} L${x},${y + 7} M${x - 4},${y + 2} L${x},${y + 7} L${x + 4},${y + 2}`} />
    </g>
  );
}

function sine(x0: number, x1: number, cy: number, amp: number, periods: number) {
  const pts: string[] = [];
  for (let i = 0; i <= 60; i++) {
    const x = x0 + ((x1 - x0) * i) / 60;
    const y = cy - amp * Math.sin((2 * Math.PI * periods * i) / 60);
    pts.push(`${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(" ");
}

const Q1_PATH: Pt[] = [[170, 60], [170, 150], [170, 230], [170, 250], [200, 250], [200, 305]];
const Q2_PATH: Pt[] = [[230, 60], [230, 150], [230, 230], [230, 250], [200, 250], [200, 305]];
const Q3_PATH: Pt[] = [[410, 60], [410, 175], [410, 305]];
const UP_PATH: Pt[] = [[580, 60], [580, 200], [720, 200], [720, 285]];
const DOWN_PATH: Pt[] = [[720, 285], [720, 200], [580, 200], [580, 305]];

export function OpAmpInsideAnimDiagram() {
  const x = useText(TXT);
  const steps: AnimStep[] = x.steps.map((label, i) => ({ label, ms: i < 3 ? 3200 : 3800 }));
  return (
    <AnimatedDiagram title={x.title} steps={steps} ariaLabel={x.aria} caption={x.caption}>
      {(s) => {
        const pkg = s <= 1;
        const inside = s === 1;
        const circ = s >= 3;
        // Input difference in µV for each step of the circuit.
        const diff = s === 8 ? -50 : s >= 5 ? 50 : 0;
        const i1 = diff > 0 ? "9.99" : diff < 0 ? "10.01" : "10";
        const i2 = diff > 0 ? "10.01" : diff < 0 ? "9.99" : "10";
        const fmt = (v: string) => v.replace(".", x.dec);
        const showI = s >= 4 && s <= 8;
        const outV = s === 4 ? "0 V" : s === 8 ? "−5 V" : s >= 5 && s <= 7 ? "+5 V" : "";
        const act = (stage: number) =>
          s === 3 || s === 9 || (stage === 1 && (s === 4 || s === 5)) || (stage === 2 && s === 6) || (stage === 3 && (s === 7 || s === 8));
        const flowing = s >= 4 && s <= 9;
        return (
          <svg viewBox="0 0 800 360" className="mx-auto h-auto w-full max-w-4xl">
            {/* ---------- the package (steps 1 and 2) ---------- */}
            <g style={{ opacity: pkg ? 1 : 0, transform: pkg ? "scale(1)" : "scale(2.2)", transformOrigin: "50% 50%" }}>
              {PIN_X.map((px, i) => (
                <g key={i} fill="#cbd5e1" stroke="#64748b" strokeWidth={1}>
                  <rect x={px - 7} y={38} width={14} height={42} rx={2} />
                  <rect x={px - 11} y={68} width={22} height={12} rx={2} />
                  <rect x={px - 7} y={280} width={14} height={42} rx={2} />
                  <rect x={px - 11} y={280} width={22} height={12} rx={2} />
                </g>
              ))}
              <g fontSize={12} fill="currentColor" textAnchor="middle">
                {PIN_X.map((px, i) => (
                  <text key={`t${i}`} x={px} y={28}>{x.pinsTop[i]}</text>
                ))}
                {PIN_X.map((px, i) => (
                  <text key={`b${i}`} x={px} y={340}>{x.pinsBottom[i]}</text>
                ))}
              </g>
              <rect x={240} y={80} width={320} height={200} rx={6} fill="#1f2328" stroke="#475569" strokeWidth={2} opacity={inside ? 0.22 : 1} />
              <rect x={240} y={80} width={320} height={200} rx={6} fill="none" stroke="currentColor" strokeWidth={1.5} opacity={0.6} />
              <g opacity={inside ? 0 : 1}>
                <path d="M240,166 A14,14 0 0 1 240,194 Z" fill="#0b0f14" />
                <circle cx={266} cy={256} r={6} fill="#0b0f14" stroke="#475569" />
                <text x={400} y={188} textAnchor="middle" fontSize={26} fontWeight={700} fill="#e5e7eb" letterSpacing={2}>LM741CN</text>
              </g>

              {/* the inside: lead frame, die pad, die, bond wires */}
              <g opacity={inside ? 1 : 0}>
                <rect x={355} y={135} width={90} height={90} rx={3} fill="#c27c4a" opacity={0.85} />
                {PIN_X.map((px, i) => {
                  const tx = [320, 375, 425, 480][i];
                  return (
                    <g key={i} stroke="#c27c4a" strokeWidth={9} strokeLinecap="round" fill="none">
                      <path d={`M${px},80 L${px},96 L${tx},${i === 0 || i === 3 ? 120 : 112}`} />
                      <path d={`M${px},280 L${px},264 L${tx},${i === 0 || i === 3 ? 240 : 248}`} />
                    </g>
                  );
                })}
                <rect x={370} y={150} width={60} height={60} fill="#8b95a8" stroke="#475569" strokeWidth={1.5} />
                <g fill="#e2e8f0">
                  {[[385, 155], [415, 155], [426, 165], [374, 195], [385, 206], [415, 206], [426, 195]].map(([px, py], i) => (
                    <rect key={i} x={px - 3} y={py - 3} width={6} height={6} />
                  ))}
                </g>
                <g stroke="#fbbf24" strokeWidth={1.6} fill="none">
                  {[
                    [385, 155, 375, 112],
                    [415, 155, 425, 112],
                    [426, 165, 480, 120],
                    [374, 195, 320, 240],
                    [385, 206, 375, 248],
                    [415, 206, 425, 248],
                    [426, 195, 480, 240],
                  ].map(([ax, ay, bx, by], i) => (
                    <path key={i} d={`M${ax},${ay} Q${(ax + bx) / 2},${Math.min(ay, by) - 10} ${bx},${by}`} />
                  ))}
                </g>
                <g stroke="currentColor" strokeWidth={1} fill="none" opacity={0.8}>
                  <path d="M228,101 L258,112" />
                  <path d="M228,246 L285,258" />
                  <path d="M572,146 L430,172" />
                  <path d="M572,221 L455,214" />
                </g>
                <g fontSize={13} fill="currentColor">
                  <text x={225} y={105} textAnchor="end">{x.epoxy}</text>
                  <text x={225} y={250} textAnchor="end">{x.frame}</text>
                  <text x={576} y={150}>{x.die}</text>
                  <text x={576} y={225}>{x.wire}</text>
                </g>
              </g>
            </g>

            {/* ---------- the die (step 3) ---------- */}
            <g style={{ opacity: s === 2 ? 1 : 0, transform: s < 2 ? "scale(0.2)" : "scale(1)", transformOrigin: "50% 50%" }}>
              <rect x={170} y={24} width={460} height={300} rx={4} fill="#8b95a8" stroke="currentColor" strokeWidth={2} />
              <g stroke="#e2e8f0" strokeWidth={4} fill="none" opacity={0.9}>
                <path d="M232,120 L265,120" />
                <path d="M232,220 L265,220" />
                <path d="M340,150 L365,150" />
                <path d="M450,130 L495,130" />
                <path d="M400,58 L400,95" />
                <path d="M330,300 L330,265" />
                <path d="M585,180 L560,180" />
                <path d="M450,230 L495,230" />
              </g>
              <g stroke="#0f172a" strokeWidth={1.5}>
                <rect x={250} y={85} width={90} height={170} rx={4} fill="#22d3ee" fillOpacity={0.55} />
                <rect x={365} y={95} width={85} height={80} rx={4} fill="#7c5cff" fillOpacity={0.5} />
                <rect x={360} y={190} width={110} height={85} rx={2} fill="#a5f3fc" fillOpacity={0.85} />
                <rect x={478} y={100} width={100} height={160} rx={4} fill="#f472b6" fillOpacity={0.5} />
              </g>
              <g stroke="#0f172a" strokeWidth={1.5} fill="none">
                <path d={zig(205, 250, 300)} />
                <path d={zig(225, 250, 300)} />
                <path d={zig(600, 230, 290)} />
              </g>
              {/* transistor cells in the input and output blocks */}
              <g fill="#0f172a" opacity={0.55}>
                {[[265, 140], [305, 140], [265, 190], [305, 190], [505, 150], [535, 150], [505, 200], [535, 200], [390, 135]].map(([px, py], i) => (
                  <rect key={i} x={px} y={py} width={20} height={14} rx={2} />
                ))}
              </g>
              <g fill="#cbd5e1" stroke="#475569">
                {[[190, 110], [190, 210], [380, 36], [310, 290], [450, 290], [585, 170], [585, 70]].map(([px, py], i) => (
                  <rect key={i} x={px} y={py} width={42} height={22} rx={2} />
                ))}
              </g>
              <g fontSize={12} fill="#0f172a" textAnchor="middle" fontWeight={600}>
                <text x={211} y={126}>IN−</text>
                <text x={211} y={226}>IN+</text>
                <text x={401} y={52}>V+</text>
                <text x={331} y={306}>V−</text>
                <text x={471} y={306}>NULL</text>
                <text x={606} y={186}>OUT</text>
                <text x={606} y={86}>NULL</text>
                <text x={295} y={115}>{x.inputPair}</text>
                <text x={407} y={120}>{x.gainStage}</text>
                <text x={415} y={237}>{x.cap}</text>
                <text x={527} y={125}>{x.outStage}</text>
                <text x={215} y={316}>{x.resistors}</text>
              </g>
              <text x={400} y={350} textAnchor="middle" fontSize={13} fill="currentColor">{x.dieNote}</text>
            </g>

            {/* ---------- the simplified circuit (steps 4 to 10) ---------- */}
            <g style={{ opacity: circ ? 1 : 0 }}>
              {[
                [85, 225, "#22d3ee"],
                [315, 170, "#7c5cff"],
                [495, 145, "#f472b6"],
              ].map(([bx, bw, c], i) => (
                <g key={i}>
                  <rect x={bx as number} y={20} width={bw as number} height={322} rx={10} fill={c as string} opacity={act(i + 1) ? 0.16 : 0.04} />
                  <rect x={bx as number} y={20} width={bw as number} height={322} rx={10} fill="none" stroke={c as string} strokeWidth={1.5} opacity={act(i + 1) ? 0.9 : 0.3} />
                </g>
              ))}
              <g fontSize={13} fontWeight={700} fill="currentColor" textAnchor="middle">
                <text x={197} y={40}>{x.stages[0]}</text>
                <text x={400} y={40}>{x.stages[1]}</text>
                <text x={567} y={40}>{x.stages[2]}</text>
              </g>

              {/* rails */}
              <g stroke="currentColor" strokeWidth={2.5}>
                <line x1={100} y1={60} x2={640} y2={60} />
                <line x1={100} y1={305} x2={640} y2={305} />
              </g>
              <g fontSize={12} fill="currentColor">
                <text x={648} y={64}>V+ (7)</text>
                <text x={648} y={309}>V− (4)</text>
              </g>

              {/* stage 1: differential pair with resistor loads and a tail current source */}
              <g stroke="currentColor" strokeWidth={2} fill="none">
                <path d="M170,60 L170,75 M170,120 L170,150 M230,60 L230,75 M230,120 L230,150" />
                <path d={zig(170, 75, 120)} />
                <path d={zig(230, 75, 120)} />
                <path d="M170,230 L170,250 L230,250 L230,230 M200,250 L200,268 M200,292 L200,305" />
                <path d="M115,190 L150,190 M285,190 L250,190" />
                <path d="M230,135 L390,135" />
              </g>
              <CurrentSource x={200} y={280} />
              <Bjt x={150} y={190} />
              <Bjt x={250} y={190} mirror />
              <g fill="currentColor">
                <circle cx={230} cy={135} r={3.5} />
                <circle cx={200} cy={250} r={3.5} />
              </g>
              <g fill="none" stroke="currentColor" strokeWidth={2}>
                <circle cx={113} cy={190} r={5} style={BG} />
                <circle cx={287} cy={190} r={5} style={BG} />
              </g>
              <g fontSize={12} fill="currentColor">
                <text x={113} y={176} textAnchor="middle">IN− (2)</text>
                <text x={287} y={176} textAnchor="middle">IN+ (3)</text>
                <text x={142} y={228} textAnchor="end">Q1</text>
                <text x={258} y={228}>Q2</text>
                <text x={182} y={92}>R1</text>
                <text x={242} y={92}>R2</text>
                <text x={216} y={284}>20 µA</text>
              </g>
              <g fontSize={12} fontWeight={700} opacity={showI ? 1 : 0}>
                <text x={160} y={142} textAnchor="end" fill="#0891b2">{fmt(i1)} µA</text>
                <text x={240} y={160} fill="#0891b2">{fmt(i2)} µA</text>
              </g>
              <text x={197} y={330} textAnchor="middle" fontSize={13} fontWeight={700} fill="currentColor" opacity={s >= 4 && s <= 8 ? 1 : 0}>
                IN+ − IN− = {diff > 0 ? "+50 µV" : diff < 0 ? "−50 µV" : "0"}
              </text>

              {/* stage 2: common-emitter PNP with a current-source load and the Miller capacitor */}
              <g stroke="currentColor" strokeWidth={2} fill="none">
                <path d="M410,60 L410,95 M410,175 L410,243 M410,267 L410,305" />
                <path d="M330,135 L330,178 M330,186 L330,210 L410,210" />
                <path d="M410,210 L520,210" />
              </g>
              <g stroke={s === 6 ? "#fbbf24" : "currentColor"} strokeWidth={s === 6 ? 3.5 : 3}>
                <line x1={316} y1={178} x2={344} y2={178} />
                <line x1={316} y1={186} x2={344} y2={186} />
              </g>
              <Bjt x={390} y={135} pnp color={s === 6 ? "#fbbf24" : "currentColor"} />
              <CurrentSource x={410} y={255} />
              <g fill="currentColor">
                <circle cx={330} cy={135} r={3.5} />
                <circle cx={410} cy={210} r={3.5} />
              </g>
              <g fontSize={12} fill="currentColor">
                <text x={350} y={180}>Cc</text>
                <text x={350} y={196}>30 pF</text>
                <text x={420} y={140}>Q3</text>
              </g>

              {/* stage 3: push-pull pair */}
              <g stroke="currentColor" strokeWidth={2} fill="none">
                <path d="M520,150 L520,250 M520,150 L560,150 M520,250 L560,250" />
                <path d="M580,60 L580,110 M580,190 L580,210 M580,290 L580,305" />
                <path d="M580,200 L660,200 L720,200 L720,222 M720,268 L720,285" />
                <path d={zig(720, 222, 268)} />
                <path d="M706,285 L734,285 M711,291 L729,291 M716,297 L724,297" />
              </g>
              <Bjt x={560} y={150} color={s === 7 ? ON : "currentColor"} dim={s === 8} />
              <Bjt x={560} y={250} pnp color={s === 8 ? ON : "currentColor"} dim={s === 7} />
              <g fill="currentColor">
                <circle cx={520} cy={210} r={3.5} />
                <circle cx={580} cy={200} r={3.5} />
              </g>
              <circle cx={660} cy={200} r={5} style={BG} stroke="currentColor" strokeWidth={2} />
              <g fontSize={12} fill="currentColor">
                <text x={592} y={140}>Q4</text>
                <text x={592} y={266}>Q5</text>
                <text x={660} y={188} textAnchor="middle">OUT (6)</text>
                <text x={732} y={250}>{x.load}</text>
                <text x={732} y={265}>2 kΩ</text>
              </g>
              <text x={660} y={226} textAnchor="middle" fontSize={15} fontWeight={700} fill={s === 8 ? "#0891b2" : "#db2777"} opacity={outV ? 1 : 0}>
                {outV}
              </text>

              {/* moving charges: conventional current */}
              <g opacity={flowing ? 1 : 0}>
                <FlowLayer
                  flows={[
                    { points: Q1_PATH, speed: flowing ? 32 : 0, color: "#22d3ee", spacing: 30, r: 3 },
                    { points: Q2_PATH, speed: flowing ? 32 : 0, color: "#22d3ee", spacing: 30, r: 3 },
                  ]}
                />
              </g>
              <g opacity={s >= 6 && s <= 9 ? 1 : 0}>
                <FlowLayer flows={[{ points: Q3_PATH, speed: s >= 6 ? 40 : 0, color: "#a78bfa", spacing: 30, r: 3 }]} />
              </g>
              <g opacity={s === 7 ? 1 : 0}>
                <FlowLayer flows={[{ points: UP_PATH, speed: s === 7 ? 80 : 0, color: "#fbbf24", spacing: 24 }]} />
              </g>
              <g opacity={s === 8 ? 1 : 0}>
                <FlowLayer flows={[{ points: DOWN_PATH, speed: s === 8 ? 80 : 0, color: "#fbbf24", spacing: 24 }]} />
              </g>

              {/* the result: a tiny sine in, a large sine out */}
              <g opacity={s === 9 ? 1 : 0}>
                <path d={sine(252, 306, 262, 2, 2)} fill="none" stroke="#22d3ee" strokeWidth={2} />
                <text x={279} y={282} textAnchor="middle" fontSize={12} fontWeight={700} fill="#0891b2">50 µV</text>
                <path d={sine(672, 792, 128, 32, 2)} fill="none" stroke="#f472b6" strokeWidth={2.5} />
                <text x={732} y={88} textAnchor="middle" fontSize={13} fontWeight={700} fill="#db2777">±5 V</text>
                <text x={400} y={330} textAnchor="middle" fontSize={14} fontWeight={700} fill="currentColor">× 100 000</text>
              </g>
            </g>
          </svg>
        );
      }}
    </AnimatedDiagram>
  );
}
