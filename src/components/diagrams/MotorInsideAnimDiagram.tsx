"use client";

import { AnimatedDiagram, type AnimStep } from "./anim/AnimatedDiagram";
import { useText } from "@/i18n/client";
import { FlowLayer } from "../circuit/flow";

const TXT = {
  en: {
    title: "Inside a brushed DC motor",
    caption: "Left: the motor cut across, with the magnets, the rotor and its winding. Right: the commutator and the brushes at the back end, which turn with the same angle.",
    aria: "Animation of a small brushed DC motor. It starts as a steel can with a shaft and a plastic end cap with two terminals. Then a cross-section shows two curved permanent magnets inside the can, an iron rotor with a copper winding, and at the back end a two-segment copper commutator with two brushes. The magnetic field runs from N to S across the rotor. Current enters at the plus brush, flows out of the page in the left wire and into the page in the right wire, and the force pushes the left wire up and the right wire down, so the rotor turns clockwise. After a quarter turn the torque is zero and the brushes sit on the gaps. After half a turn each brush touches the other segment, the current in the winding reverses and the rotor keeps turning the same way.",
    titleCut: "End view, cut across",
    titleComm: "Commutator end",
    can: "steel can",
    magnets: "ferrite magnets",
    rotor: "rotor: iron sheets",
    winding: "copper winding",
    commutator: "commutator",
    brushes: "brushes",
    shaft: "shaft",
    cap: "end cap with brushes",
    terminals: "terminals",
    steps: [
      "A small 3 V hobby motor as you buy it: a steel can about 25 mm long, a 2 mm shaft, and a plastic end cap with two terminals; a red dot marks +.",
      "Cut across, the can shows two curved ferrite magnets glued to its inside wall and an iron rotor on the shaft in the middle.",
      "The magnets make a field of about 0.4 T across the rotor, from N to S; the steel can carries it back round from S to N.",
      "The rotor is a stack of iron sheets about 0.5 mm thick, with a copper winding in two slots, less than 1 mm of air away from the magnets.",
      "At the back end the commutator turns with the shaft: two copper segments, with two fixed brushes pressing on them from the sides.",
      "With 3 V on the terminals, current enters at the + brush and flows out of the page in the left wire and into the page in the right wire.",
      "The force F = B·I·l pushes the left wire up and the right wire down, so the rotor turns clockwise.",
      "A quarter turn later the wires are at the top and bottom: the force points through the shaft, the torque is zero, and each brush sits on a gap.",
      "After half a turn each brush touches the other segment, so the current in the winding reverses and the force again turns the rotor clockwise.",
      "The commutator reverses the current every half turn, 100 times a second at 3000 rpm; real motors have 3 or more poles so they start in any position.",
    ],
  },
  ro: {
    title: "În interiorul unui motor de curent continuu cu perii",
    caption: "Stânga: motorul tăiat transversal, cu magneții, rotorul și înfășurarea lui. Dreapta: colectorul și periile de la capătul din spate, care se rotesc cu același unghi.",
    aria: "Animație a unui motor mic de curent continuu cu perii. Pornește de la o carcasă de oțel cu un ax și un capac de plastic cu două borne. Apoi o secțiune arată doi magneți permanenți curbați în carcasă, un rotor de fier cu o înfășurare de cupru și, la capătul din spate, un colector de cupru cu două lamele și două perii. Câmpul magnetic trece de la N la S prin rotor. Curentul intră prin peria plus, iese din pagină prin conductorul din stânga și intră în pagină prin cel din dreapta, iar forța împinge conductorul din stânga în sus și pe cel din dreapta în jos, așa că rotorul se rotește în sensul acelor de ceasornic. După un sfert de tură cuplul este zero și periile stau pe fante. După o jumătate de tură fiecare perie atinge cealaltă lamelă, curentul din înfășurare se inversează și rotorul se rotește mai departe în același sens.",
    titleCut: "Vedere frontală, în secțiune",
    titleComm: "Capătul cu colectorul",
    can: "carcasă de oțel",
    magnets: "magneți de ferită",
    rotor: "rotor: tole de fier",
    winding: "înfășurare de cupru",
    commutator: "colector",
    brushes: "perii",
    shaft: "ax",
    cap: "capac cu perii",
    terminals: "borne",
    steps: [
      "Un motor mic de 3 V, așa cum îl cumperi: o carcasă de oțel lungă de circa 25 mm, un ax de 2 mm și un capac de plastic cu două borne; un punct roșu marchează +.",
      "Tăiată transversal, carcasa arată doi magneți curbați de ferită lipiți pe peretele interior și un rotor de fier pe axul din mijloc.",
      "Magneții produc un câmp de circa 0,4 T prin rotor, de la N la S; carcasa de oțel îl închide înapoi de la S la N.",
      "Rotorul este un pachet de tole de fier groase de circa 0,5 mm, cu o înfășurare de cupru în două crestături, la mai puțin de 1 mm de magneți.",
      "La capătul din spate colectorul se rotește cu axul: două lamele de cupru, pe care apasă din lateral două perii fixe.",
      "Cu 3 V pe borne, curentul intră prin peria + și iese din pagină prin conductorul din stânga, apoi intră în pagină prin cel din dreapta.",
      "Forța F = B·I·l împinge conductorul din stânga în sus și pe cel din dreapta în jos, așa că rotorul se rotește în sensul acelor de ceasornic.",
      "După un sfert de tură conductoarele sunt sus și jos: forța trece prin ax, cuplul este zero, iar fiecare perie stă pe o fantă dintre lamele.",
      "După o jumătate de tură fiecare perie atinge cealaltă lamelă, așa că curentul din înfășurare se inversează și forța rotește din nou rotorul în același sens.",
      "Colectorul inversează curentul la fiecare jumătate de tură, de 100 de ori pe secundă la 3000 rot/min; motoarele reale au 3 sau mai mulți poli, ca să pornească din orice poziție.",
    ],
  },
};

const IRON = "#8b95a8";
const STEEL = "#9ca3af";
const COPPER = "#c27c4a";
const DARK = "#1f2937";

// Rotor angle (degrees, clockwise) at each step.
const ANGLES = [0, 0, 0, 0, 0, 0, 0, 90, 180, 720];

const rad = (a: number) => (a * Math.PI) / 180;
const pt = (cx: number, cy: number, r: number, a: number) => `${(cx + r * Math.cos(rad(a))).toFixed(1)},${(cy + r * Math.sin(rad(a))).toFixed(1)}`;

/** An annular sector between radii r1 and r2, from angle a0 to a1 (degrees, clockwise from +x). */
function sector(cx: number, cy: number, r1: number, r2: number, a0: number, a1: number) {
  const large = a1 - a0 > 180 ? 1 : 0;
  return `M${pt(cx, cy, r2, a0)} A${r2},${r2} 0 ${large} 1 ${pt(cx, cy, r2, a1)} L${pt(cx, cy, r1, a1)} A${r1},${r1} 0 ${large} 0 ${pt(cx, cy, r1, a0)} Z`;
}

function ring(cx: number, cy: number, r1: number, r2: number) {
  const c = (r: number) => `M${cx - r},${cy} a${r},${r} 0 1 0 ${2 * r},0 a${r},${r} 0 1 0 ${-2 * r},0 Z`;
  return `${c(r2)} ${c(r1)}`;
}

function zigzagH(x0: number, x1: number, y: number) {
  const n = 6;
  const w = (x1 - x0) / n;
  let d = `M${x0},${y}`;
  for (let i = 0; i < n; i++) d += ` L${x0 + w * (i + 0.5)},${y + (i % 2 ? -6 : 6)}`;
  return `${d} L${x1},${y}`;
}

/** A copper wire seen end-on: a dot means current out of the page, a cross means into the page. */
function Wire({ cx, dir, show }: { cx: number; dir: number; show: boolean }) {
  return (
    <g>
      <circle cx={cx} cy={0} r={13} fill={COPPER} stroke="currentColor" strokeWidth={1.2} />
      <circle cx={cx} cy={0} r={3.8} fill={DARK} opacity={show && dir > 0 ? 1 : 0} />
      <path d={`M${cx - 5},-5 L${cx + 5},5 M${cx - 5},5 L${cx + 5},-5`} stroke={DARK} strokeWidth={2.4} opacity={show && dir < 0 ? 1 : 0} />
    </g>
  );
}

type LabelProps = { show: boolean; text: string; tx: number; ty: number; px: number; py: number; anchor?: "start" | "end" | "middle" };

function Label({ show, text, tx, ty, px, py, anchor = "end" }: LabelProps) {
  const sx = anchor === "end" ? tx + 4 : anchor === "start" ? tx - 4 : tx;
  const sy = anchor === "middle" ? (py > ty ? ty + 4 : ty - 16) : ty - 4;
  return (
    <g opacity={show ? 1 : 0}>
      <line x1={sx} y1={sy} x2={px} y2={py} stroke="currentColor" strokeWidth={1} opacity={0.7} />
      <circle cx={px} cy={py} r={2.5} fill="currentColor" />
      <text x={tx} y={ty} fontSize={13} fill="currentColor" textAnchor={anchor}>
        {text}
      </text>
    </g>
  );
}

const lamChords = Array.from({ length: 17 }, (_, i) => {
  const y = -64 + i * 8;
  const h = Math.sqrt(70 * 70 - y * y);
  return `M${(-h).toFixed(1)},${y} H${h.toFixed(1)}`;
}).join(" ");

export function MotorInsideAnimDiagram() {
  const x = useText(TXT);
  const steps: AnimStep[] = x.steps.map((label, i) => ({ label, ms: i === 0 ? 3000 : 3600 }));
  return (
    <AnimatedDiagram title={x.title} steps={steps} ariaLabel={x.aria} caption={x.caption}>
      {(s) => {
        const angle = ANGLES[s] ?? 0;
        const turn = ((angle % 360) + 360) % 360;
        // Current in wire A (the left wire at angle 0), in the rotor's own frame: +1 out of the page, -1 into it, 0 while the brushes sit on the gaps.
        const dir = turn === 0 ? 1 : turn === 180 ? -1 : 0;
        const currentOn = s >= 5 && dir !== 0;
        const force = s >= 6 && dir !== 0;
        const rot = { transform: `rotate(${angle}deg)`, transformOrigin: "50% 50%" };
        return (
          <svg viewBox="0 0 800 360" className="mx-auto h-auto w-full max-w-4xl">
            {/* the motor as you buy it, seen from the side */}
            <g opacity={s === 0 ? 1 : 0}>
              <rect x={220} y={184} width={80} height={12} rx={2} fill="#cbd5e1" stroke="currentColor" strokeWidth={1} />
              <rect x={288} y={168} width={14} height={44} rx={3} fill={STEEL} stroke="currentColor" strokeWidth={1} />
              <rect x={300} y={110} width={240} height={160} rx={14} fill={STEEL} stroke="currentColor" strokeWidth={1.5} />
              <path d="M310,128 H530 M310,252 H530" stroke="currentColor" strokeWidth={1} opacity={0.35} />
              <text x={420} y={198} fontSize={18} fontWeight={700} fill={DARK} textAnchor="middle">DC 3V</text>
              <rect x={540} y={120} width={40} height={140} rx={6} fill="#d8c8a8" stroke="currentColor" strokeWidth={1.5} />
              <rect x={552} y={176} width={16} height={28} rx={2} fill={DARK} opacity={0.35} />
              <rect x={580} y={138} width={30} height={14} rx={2} fill="#cbd5e1" stroke="currentColor" strokeWidth={1} />
              <rect x={580} y={228} width={30} height={14} rx={2} fill="#cbd5e1" stroke="currentColor" strokeWidth={1} />
              <circle cx={600} cy={145} r={3} fill="none" stroke={DARK} strokeWidth={1.2} />
              <circle cx={600} cy={235} r={3} fill="none" stroke={DARK} strokeWidth={1.2} />
              <circle cx={560} cy={140} r={5} fill="#ef4444" />
              <Label show text={x.shaft} tx={250} ty={160} px={250} py={184} anchor="middle" />
              <Label show text={x.can} tx={420} ty={88} px={420} py={110} anchor="middle" />
              <Label show text={x.terminals} tx={640} ty={110} px={606} py={140} anchor="start" />
              <Label show text={x.cap} tx={560} ty={308} px={560} py={260} anchor="middle" />
            </g>

            <g opacity={s >= 1 ? 1 : 0}>
              <g fontSize={13} fontWeight={700} fill="currentColor" textAnchor="middle" opacity={0.85}>
                <text x={250} y={24}>{x.titleCut}</text>
                <text x={600} y={24}>{x.titleComm}</text>
              </g>

              {/* can and magnets */}
              <path d={ring(250, 190, 112, 120)} fill={STEEL} fillRule="evenodd" stroke="currentColor" strokeWidth={1.2} />
              <path d={sector(250, 190, 78, 112, 125, 235)} fill="#f472b6" stroke="currentColor" strokeWidth={1.2} />
              <path d={sector(250, 190, 78, 112, -55, 55)} fill="#60a5fa" stroke="currentColor" strokeWidth={1.2} />
              <g fontSize={18} fontWeight={700} fill={DARK} textAnchor="middle">
                <text x={157} y={196}>N</text>
                <text x={343} y={196}>S</text>
              </g>

              {/* rotor: laminated iron, two slots with the winding, shaft */}
              <g transform="translate(250,190)">
                <g style={rot}>
                  <circle r={72} fill="none" />
                  <circle r={70} fill={IRON} stroke="currentColor" strokeWidth={1.2} />
                  <path d={lamChords} stroke="currentColor" strokeWidth={0.8} opacity={0.25} />
                  <path d="M-50,-12 C-36,-44 36,-44 50,-12" fill="none" stroke={COPPER} strokeWidth={5} opacity={0.8} />
                  <Wire cx={-50} dir={dir} show={currentOn} />
                  <Wire cx={50} dir={-dir} show={currentOn} />
                  <circle r={9} fill="#cbd5e1" stroke="currentColor" strokeWidth={1} />
                </g>
              </g>

              {/* field lines from N to S, and back through the can */}
              <g opacity={s >= 2 ? 1 : 0} stroke="#7c5cff" strokeWidth={2} fill="none" strokeDasharray="6 5">
                {[-48, -24, 24, 48].map((dy) => (
                  <path key={dy} d={`M176,${190 + dy} Q250,${190 + dy * 1.15} 324,${190 + dy}`} opacity={0.75} />
                ))}
                <path d={`M${pt(250, 190, 116, -40)} A116,116 0 0 0 ${pt(250, 190, 116, -140)}`} />
                <path d={`M${pt(250, 190, 116, 40)} A116,116 0 0 1 ${pt(250, 190, 116, 140)}`} />
              </g>
              <g opacity={s >= 2 ? 1 : 0} fill="#7c5cff">
                <path d="M330,166 l-10,-5 v10 z" />
                <path d="M330,214 l-10,-5 v10 z" />
                <path d="M244,74 l10,-5 v10 z" />
                <path d="M244,306 l10,-5 v10 z" />
              </g>

              {/* force arrows on the two wires */}
              <g opacity={force ? 1 : 0} stroke="#fbbf24" strokeWidth={4} fill="#fbbf24" strokeLinecap="round">
                <path d="M200,174 V136" />
                <path d="M200,126 l-8,12 h16 z" strokeWidth={1} />
                <path d="M300,206 V244" />
                <path d="M300,254 l-8,-12 h16 z" strokeWidth={1} />
              </g>
              <g opacity={force ? 1 : 0} fontSize={14} fontWeight={700} fill="currentColor">
                <text x={208} y={152}>F</text>
                <text x={310} y={252}>F</text>
              </g>
              {/* clockwise arrow */}
              <g opacity={s >= 6 ? 0.9 : 0} stroke="#34d399" strokeWidth={2.5} fill="none">
                <path d={`M${pt(250, 190, 132, -120)} A132,132 0 0 1 ${pt(250, 190, 132, -60)}`} />
              </g>
              <path d={`M${pt(250, 190, 132, -56)} l-12,-6 l2,12 z`} fill="#34d399" opacity={s >= 6 ? 0.9 : 0} />

              {/* commutator and brushes */}
              <g transform="translate(600,190)">
                <g style={rot}>
                  <circle r={52} fill="none" />
                  <circle r={30} fill="#475569" stroke="currentColor" strokeWidth={1} />
                  <path d={sector(0, 0, 30, 50, 95, 265)} fill="#d08b55" stroke="currentColor" strokeWidth={1.2} />
                  <path d={sector(0, 0, 30, 50, -85, 85)} fill="#a8623a" stroke="currentColor" strokeWidth={1.2} />
                  <circle r={12} fill="#cbd5e1" stroke="currentColor" strokeWidth={1} />
                </g>
              </g>
              <rect x={498} y={172} width={8} height={36} fill="#cbd5e1" stroke="currentColor" strokeWidth={1} />
              <rect x={694} y={172} width={8} height={36} fill="#cbd5e1" stroke="currentColor" strokeWidth={1} />
              <path d={zigzagH(506, 524, 190)} fill="none" stroke="currentColor" strokeWidth={1.5} />
              <path d={zigzagH(676, 694, 190)} fill="none" stroke="currentColor" strokeWidth={1.5} />
              <rect x={524} y={178} width={26} height={24} rx={2} fill="#374151" stroke="currentColor" strokeWidth={1.2} />
              <rect x={650} y={178} width={26} height={24} rx={2} fill="#374151" stroke="currentColor" strokeWidth={1.2} />
              <path d="M498,190 H466" stroke="#ef4444" strokeWidth={3} />
              <path d="M702,190 H734" stroke="currentColor" strokeWidth={3} />
              <g fontSize={18} fontWeight={700} textAnchor="middle">
                <text x={454} y={196} fill="#ef4444">+</text>
                <text x={746} y={196} fill="currentColor">−</text>
              </g>
              <g opacity={currentOn ? 1 : 0}>
                <FlowLayer
                  flows={[
                    { points: [[462, 190], [524, 190]], speed: currentOn ? 40 : 0, color: "#fbbf24", spacing: 16, r: 3 },
                    { points: [[676, 190], [738, 190]], speed: currentOn ? 40 : 0, color: "#fbbf24", spacing: 16, r: 3 },
                  ]}
                />
              </g>
              <g opacity={s === 7 ? 1 : 0} fontSize={13} fontWeight={700} fill="currentColor" textAnchor="middle">
                <text x={482} y={176}>I = 0</text>
              </g>

              {/* labels */}
              <Label show={s >= 1} text={x.can} tx={112} ty={84} px={166} py={106} />
              <Label show={s >= 1} text={x.magnets} tx={250} ty={348} px={174} py={250} anchor="middle" />
              <g opacity={s >= 1 ? 1 : 0}>
                <line x1={250} y1={334} x2={326} y2={250} stroke="currentColor" strokeWidth={1} opacity={0.7} />
                <circle cx={326} cy={250} r={2.5} fill="currentColor" />
              </g>
              <Label show={s >= 3} text={x.rotor} tx={392} ty={64} px={292} py={150} anchor="start" />
              <Label show={s >= 3} text={x.winding} tx={112} ty={238} px={198} py={200} />
              <Label show={s >= 4} text={x.commutator} tx={600} ty={112} px={624} py={148} anchor="middle" />
              <Label show={s >= 4} text={x.brushes} tx={600} ty={300} px={537} py={203} anchor="middle" />
              <g opacity={s >= 4 ? 1 : 0}>
                <line x1={600} y1={284} x2={663} y2={203} stroke="currentColor" strokeWidth={1} opacity={0.7} />
                <circle cx={663} cy={203} r={2.5} fill="currentColor" />
              </g>
            </g>
          </svg>
        );
      }}
    </AnimatedDiagram>
  );
}
