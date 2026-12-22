"use client";

import { useContext, type ReactNode } from "react";
import { AnimatedDiagram, type AnimStep } from "./anim/AnimatedDiagram";
import { useText } from "@/i18n/client";
import { PlayingContext, pathLength, pointAt, usePhases, type Pt } from "../circuit/flow";

const TXT = {
  en: {
    title: "Inside a MOSFET: from a logic chip to a power transistor",
    caption: "The cross-sections are not to scale: the channel is a few nm thick, the die a few hundred µm.",
    aria: "Animation that opens a 74HC00 logic chip and cuts one of its n-channel MOSFETs in two: P-type silicon with N+ source and drain, a thin gate oxide and the gate on top. With 0 V on the gate no current flows. A small gate voltage pushes holes away; above the 1 V threshold electrons form a channel under the oxide and flow from source to drain, 1 mA at 2 V and 4 mA at 3 V, with no gate current. The last steps open an IRLZ44N power MOSFET in a TO-220 case and show its vertical structure, where many cells in parallel carry the current down to the drain on the back.",
    pkg: ["74HC00 in a DIP-14 case", "14 pins, 2.54 mm apart", "four NAND gates", "each gate is built from MOSFETs"],
    inside: ["inside: one silicon die", "thin bond wires to the pins", "every logic chip, up to a processor,", "is built from this one structure"],
    power: ["IRLZ44N power MOSFET, TO-220", "die soldered on the copper tab:", "the tab is the drain", "55 V, at most 25 mΩ at 5 V on the gate"],
    al: "aluminium",
    gate: "gate (poly-Si)",
    oxide: "gate oxide",
    sub: "P substrate",
    bodyContact: "body contact",
    scale: "not to scale: gate oxide about 100 nm thick in 1970s chips, a few nm today",
    srcMetal: "source metal",
    nsrc: "N+ source",
    pbody: "P body",
    drift: "N− drift",
    nsub: "N+ substrate",
    drainTab: "drain (tab)",
    cell: "one cell, a few µm",
    noPath: "N-P-N: two diodes back to back",
    vgs: ["0 V", "0.8 V", "2 V", "2 V", "3 V"],
    vth: "1 V",
    id: ["1 mA", "4 mA"],
    pw: ["5 V", "5 A", "25 mΩ", "0.63 W"],
    steps: [
      "A 74HC00 logic chip as you buy it: a black DIP-14 case with 14 pins 2.54 mm apart, holding four NAND gates.",
      "Make the case transparent: a small silicon die sits in the middle, and thin bond wires join it to the 14 pins.",
      "Cut one MOSFET of the die in two: two N+ islands, the source and the drain, sit in P-type silicon, and the gate lies on a thin oxide between them.",
      "The gate oxide insulates the gate: it was about 100 nm thick in 1970s chips and is only a few nm thick in today's processors.",
      "Gate at 0 V, drain at 5 V: from source to drain the path is N, P, N, two diodes back to back, so no current flows.",
      "At 0.8 V on the gate, still below the 1 V threshold, the field pushes holes away from the surface and leaves a depletion layer, but no channel.",
      "At 2 V on the gate, 1 V above the threshold, electrons gather under the oxide and form a thin N-type channel from source to drain.",
      "The 5 V on the drain pulls these electrons along the channel: 1 mA flows, and the gate takes no current.",
      "At 3 V on the gate the channel holds more electrons: the overdrive doubles from 1 V to 2 V and the current rises four times, to 4 mA.",
      "A power MOSFET such as the IRLZ44N: its die is soldered to the copper tab, which is the drain, and thick aluminium wires carry the source current.",
      "Inside, current flows down: thousands of cells in parallel send electrons from the source on top through short channels to the drain on the back, for at most 25 mΩ.",
    ],
  },
  ro: {
    title: "În interiorul unui MOSFET: de la cipul logic la tranzistorul de putere",
    caption: "Secțiunile nu sunt la scară: canalul are câțiva nm grosime, cipul câteva sute de µm.",
    aria: "Animație care deschide un circuit logic 74HC00 și taie în două unul dintre tranzistoarele lui MOSFET cu canal n: siliciu de tip P cu sursă și drenă N+, un oxid de grilă subțire și grila deasupra. Cu 0 V pe grilă nu trece curent. O tensiune mică pe grilă împinge golurile; peste pragul de 1 V electronii formează un canal sub oxid și curg de la sursă la drenă, 1 mA la 2 V și 4 mA la 3 V, fără curent de grilă. Ultimii pași deschid un MOSFET de putere IRLZ44N în capsulă TO-220 și arată structura lui verticală, în care multe celule în paralel duc curentul în jos, spre drena de pe spate.",
    pkg: ["74HC00 în capsulă DIP-14", "14 pini, la 2,54 mm unul de altul", "patru porți NAND", "fiecare poartă este făcută din MOSFET-uri"],
    inside: ["în interior: un cip de siliciu", "fire subțiri de legătură spre pini", "orice circuit logic, până la procesor,", "este construit din această structură"],
    power: ["MOSFET de putere IRLZ44N, TO-220", "cipul este lipit pe tab-ul de cupru:", "tab-ul este drena", "55 V, cel mult 25 mΩ la 5 V pe grilă"],
    al: "aluminiu",
    gate: "grilă (poli-Si)",
    oxide: "oxid de grilă",
    sub: "substrat P",
    bodyContact: "contact substrat",
    scale: "nu la scară: oxidul de grilă avea circa 100 nm în anii 1970, azi câțiva nm",
    srcMetal: "metal sursă",
    nsrc: "sursă N+",
    pbody: "corp P",
    drift: "drift N−",
    nsub: "substrat N+",
    drainTab: "drenă (tab)",
    cell: "o celulă, câțiva µm",
    noPath: "N-P-N: două diode în opoziție",
    vgs: ["0 V", "0,8 V", "2 V", "2 V", "3 V"],
    vth: "1 V",
    id: ["1 mA", "4 mA"],
    pw: ["5 V", "5 A", "25 mΩ", "0,63 W"],
    steps: [
      "Un circuit logic 74HC00 așa cum îl cumperi: o capsulă DIP-14 neagră, cu 14 pini la 2,54 mm unul de altul, care conține patru porți NAND.",
      "Facem capsula transparentă: în mijloc stă un cip mic de siliciu, iar fire subțiri de legătură îl unesc cu cei 14 pini.",
      "Tăiem în două un MOSFET de pe cip: două insule N+, sursa și drena, stau în siliciu de tip P, iar grila stă pe un oxid subțire între ele.",
      "Oxidul de grilă izolează grila: avea circa 100 nm grosime în circuitele din anii 1970 și are doar câțiva nm în procesoarele de azi.",
      "Grila la 0 V, drena la 5 V: de la sursă la drenă drumul este N, P, N, adică două diode în opoziție, deci nu trece curent.",
      "La 0,8 V pe grilă, încă sub pragul de 1 V, câmpul împinge golurile departe de suprafață și lasă un strat sărăcit, dar niciun canal.",
      "La 2 V pe grilă, cu 1 V peste prag, electronii se adună sub oxid și formează un canal subțire de tip N de la sursă la drenă.",
      "Cei 5 V de pe drenă trag acești electroni de-a lungul canalului: trece 1 mA, iar grila nu ia niciun curent.",
      "La 3 V pe grilă canalul are mai mulți electroni: tensiunea peste prag se dublează de la 1 V la 2 V, iar curentul crește de patru ori, la 4 mA.",
      "Un MOSFET de putere ca IRLZ44N: cipul lui este lipit pe tab-ul de cupru, care este drena, iar fire groase de aluminiu duc curentul sursei.",
      "În interior curentul curge în jos: mii de celule în paralel trimit electroni de la sursa de sus, prin canale scurte, spre drena de pe spate, pentru cel mult 25 mΩ.",
    ],
  },
};

const SI = "#8b95a8";
const N = "#22d3ee";
const NPLUS = "#7c5cff";
const P = "#f472b6";
const HOLE = "#ec4899";
const OXIDE = "#a5f3fc";
const AL = "#cbd5e1";
const CU = "#c27c4a";
const GOLD = "#fbbf24";
const ELECTRON = "#fbbf24";
const POLY = "#64748b";
const LEG = "#c0c4cc";
const FIELD = "#34d399";

/** Charges moving along lanes; they follow the diagram's Play and Pause. */
function Stream({ lanes, speed, color, spacing = 20, r = 3.4 }: { lanes: readonly (readonly Pt[])[]; speed: number; color: string; spacing?: number; r?: number }) {
  const playing = useContext(PlayingContext) ?? false;
  const phases = usePhases(
    lanes.map(() => speed),
    playing,
  );
  return (
    <g aria-hidden pointerEvents="none">
      {lanes.map((pts, li) => {
        const total = pathLength(pts);
        const n = Math.max(1, Math.floor(total / spacing));
        const gap = total / n;
        return Array.from({ length: n }, (_, i) => {
          const [x, y] = pointAt(pts, (phases[li] ?? 0) + i * gap + li * 7);
          return <circle key={`${li}-${i}`} cx={x} cy={y} r={r} fill={color} stroke="#1f2937" strokeWidth={0.8} />;
        });
      })}
    </g>
  );
}

const Sub = ({ m, s }: { m: string; s: string }): ReactNode => (
  <>
    {m}
    <tspan baselineShift="sub" fontSize="0.8em">
      {s}
    </tspan>
  </>
);

/** Leader-line labels in the column on the right. */
function Labels({ rows }: { rows: [string, number, number, number][] }) {
  return (
    <g fontSize={13} fill="currentColor">
      {rows.map(([t, ly, px, py]) => (
        <g key={t}>
          <line x1={708} y1={ly} x2={px} y2={py} stroke="currentColor" strokeOpacity={0.55} strokeWidth={1} />
          <circle cx={px} cy={py} r={2.2} fill="currentColor" />
          <text x={712} y={ly + 4}>
            {t}
          </text>
        </g>
      ))}
    </g>
  );
}

// Holes in the P substrate: those under the gate are pushed down once the gate is positive.
const HOLES_DEEP: Pt[] = [330, 370, 410, 450, 490, 530, 570, 610, 650, 680].flatMap((hx, i): Pt[] => [
  [hx, 228 + (i % 2) * 14],
  [hx + 12, 272 - (i % 2) * 12],
]);
const HOLES_GATE: Pt[] = [
  [436, 166],
  [466, 174],
  [496, 164],
  [526, 176],
  [550, 168],
  [452, 186],
  [512, 188],
];

const CHANNEL: Pt[] = [[370, 112], [370, 170], [420, 154], [560, 154], [610, 170], [610, 112]];
const CHANNEL2: Pt[] = [[384, 112], [384, 176], [420, 159], [556, 158], [598, 176], [598, 112]];

// Power MOSFET: P bodies centred at these x values, channels meet in the gaps at x = cx + 65.
const BODIES = [345, 475, 605];
const GATES: [number, number][] = [
  [372, 448],
  [502, 578],
  [632, 700],
];
const POWER_LANES: Pt[][] = [410, 540, 670].flatMap((g): Pt[][] => {
  const left: Pt[] = [[g - 65, 96], [g - 60, 124], [g, 127], [g, 302]];
  const right: Pt[] = [[g + 65, 96], [g + 60, 124], [g, 127], [g, 302]];
  return g + 65 > 700 ? [left] : [left, right];
});

export function MosfetInsideAnimDiagram() {
  const x = useText(TXT);
  const steps: AnimStep[] = x.steps.map((label, i) => ({ label, ms: i === 0 ? 3000 : 3600 }));
  return (
    <AnimatedDiagram title={x.title} steps={steps} ariaLabel={x.aria} caption={x.caption}>
      {(s) => {
        const planar = s <= 8;
        const open = s >= 1;
        const cut = s >= 2 && planar;
        const biased = s >= 4 && planar;
        const pushed = s >= 5 && planar;
        const channel = s >= 6 && planar;
        const flowing = s >= 7 && planar;
        const power = s >= 9;
        const powerCut = s === 10;
        const vgsIdx = Math.min(Math.max(s - 4, 0), 4);
        return (
          <svg viewBox="0 0 820 360" className="mx-auto h-auto w-full max-w-4xl">
            {/* the logic chip, top view */}
            <g
              opacity={planar ? 1 : 0}
              style={{ transform: s >= 4 ? "translate(-20px, 0px) scale(0.6)" : "none", transformOrigin: "left top" }}
            >
              {Array.from({ length: 7 }, (_, i) => (
                <g key={i}>
                  <rect x={58 + i * 22} y={44} width={8} height={18} fill={LEG} stroke="currentColor" strokeOpacity={0.4} />
                  <rect x={58 + i * 22} y={148} width={8} height={18} fill={LEG} stroke="currentColor" strokeOpacity={0.4} />
                </g>
              ))}
              <g opacity={open ? 1 : 0}>
                <rect x={112} y={87} width={36} height={36} fill={SI} stroke="currentColor" strokeWidth={1} />
                <g stroke={GOLD} strokeWidth={1} fill="none">
                  {Array.from({ length: 7 }, (_, i) => (
                    <g key={i}>
                      <line x1={115 + i * 5} y1={89} x2={62 + i * 22} y2={62} />
                      <line x1={115 + i * 5} y1={121} x2={62 + i * 22} y2={148} />
                    </g>
                  ))}
                </g>
              </g>
              <rect x={50} y={60} width={160} height={90} rx={4} fill="#1f2937" fillOpacity={open ? 0.15 : 1} stroke="currentColor" strokeOpacity={0.55} strokeWidth={1.5} />
              <circle cx={64} cy={136} r={4} fill="none" stroke="currentColor" strokeOpacity={0.6} />
              <text x={130} y={111} opacity={open ? 0 : 1} fill="#e5e7eb" fontSize={16} fontWeight={700} textAnchor="middle">
                74HC00
              </text>
              <text x={130} y={190} opacity={s === 0 ? 1 : 0} fontSize={12} fill="currentColor" textAnchor="middle">
                DIP-14
              </text>
            </g>

            {/* facts on the right */}
            {[
              { rows: x.pkg, on: s === 0 },
              { rows: x.inside, on: s === 1 },
              { rows: x.power, on: s === 9 },
            ].map(({ rows, on }, k) => (
              <g key={k} fontSize={15} fill="currentColor" opacity={on ? 1 : 0}>
                {rows.map((t, i) => (
                  <text key={t} x={310} y={110 + i * 34} fontWeight={i === 0 ? 700 : 400}>
                    {t}
                  </text>
                ))}
              </g>
            ))}

            {/* magnifier from the die to the cross-section */}
            <g opacity={s === 2 || s === 3 ? 1 : 0} stroke="#7c5cff" strokeWidth={1.5} fill="none">
              <circle cx={130} cy={105} r={22} />
              <line x1={150} y1={96} x2={300} y2={74} strokeDasharray="5 5" />
              <line x1={150} y1={114} x2={300} y2={318} strokeDasharray="5 5" />
            </g>

            {/* planar n-MOSFET cross-section */}
            <g opacity={cut ? 1 : 0}>
              <rect x={300} y={308} width={400} height={10} fill={AL} stroke="currentColor" strokeOpacity={0.4} />
              <rect x={300} y={150} width={400} height={158} fill={SI} fillOpacity={0.35} />
              <rect x={300} y={150} width={400} height={158} fill={P} fillOpacity={0.28} />
              <path d="M320,150 L320,186 Q320,198 332,198 L408,198 Q420,198 420,186 L420,150 Z" fill={NPLUS} fillOpacity={0.5} />
              <path d="M560,150 L560,186 Q560,198 572,198 L648,198 Q660,198 660,186 L660,150 Z" fill={NPLUS} fillOpacity={0.5} />
              <g fontSize={13} fontWeight={700} fill="currentColor" textAnchor="middle">
                <text x={340} y={190}>N+</text>
                <text x={640} y={190}>N+</text>
              </g>
              {/* depletion layer under the gate */}
              <rect x={420} y={150} width={140} height={44} fill="currentColor" fillOpacity={0.08} stroke="currentColor" strokeOpacity={0.4} strokeDasharray="4 4" opacity={pushed ? 1 : 0} />
              {/* the inversion channel, pinched near the drain */}
              <path
                d="M420,150 L550,150 L550,153 L420,159 Z"
                fill={N}
                stroke={N}
                strokeWidth={0.5}
                opacity={channel ? 0.95 : 0}
                style={{ transform: `scaleY(${!channel ? 0.1 : s === 8 ? 1.7 : 1})`, transformOrigin: "top" }}
              />
              {HOLES_DEEP.map(([hx, hy], i) => (
                <circle key={i} cx={hx} cy={hy} r={3.4} fill={HOLE} />
              ))}
              {HOLES_GATE.map(([hx, hy], i) => (
                <circle key={i} cx={hx} cy={hy} r={3.4} fill={HOLE} style={{ transform: `translateY(${pushed ? 52 : 0}px)` }} />
              ))}
              <rect x={410} y={140} width={160} height={10} fill={OXIDE} fillOpacity={0.9} stroke="currentColor" strokeOpacity={0.3} strokeWidth={0.6} />
              <rect x={410} y={104} width={160} height={36} rx={2} fill={POLY} stroke="currentColor" strokeOpacity={0.5} />
              <rect x={465} y={82} width={50} height={22} rx={2} fill={AL} stroke="currentColor" strokeOpacity={0.5} />
              <rect x={345} y={104} width={50} height={46} rx={2} fill={AL} stroke="currentColor" strokeOpacity={0.5} />
              <rect x={585} y={104} width={50} height={46} rx={2} fill={AL} stroke="currentColor" strokeOpacity={0.5} />
              <g fontSize={15} fontWeight={700} fill="currentColor" textAnchor="middle">
                <text x={370} y={96}>S</text>
                <text x={490} y={74}>G</text>
                <text x={610} y={96}>D</text>
                <text x={288} y={318} textAnchor="end">B</text>
              </g>
              {/* the field from the gate down into the silicon */}
              <g opacity={pushed ? 1 : 0} stroke={FIELD} strokeWidth={2} fill={FIELD}>
                {[440, 490, 540].map((ax) => (
                  <g key={ax}>
                    <line x1={ax} y1={126} x2={ax} y2={176} />
                    <path d={`M${ax - 4},174 L${ax},182 L${ax + 4},174 Z`} stroke="none" />
                  </g>
                ))}
              </g>
              {/* electrons resting in the channel before the drain pulls them */}
              <g opacity={s === 6 ? 1 : 0}>
                {[430, 448, 466, 484, 502, 520, 538].map((ex) => (
                  <circle key={ex} cx={ex} cy={154} r={3.4} fill={ELECTRON} stroke="#1f2937" strokeWidth={0.8} />
                ))}
              </g>
              {/* two diodes back to back when the gate is at 0 V */}
              <g opacity={s === 4 ? 1 : 0} stroke="currentColor" strokeWidth={1.6} fill="none">
                <line x1={400} y1={236} x2={580} y2={236} />
                <path d="M460,228 L460,244 L444,236 Z M444,228 L444,244" fill="currentColor" />
                <path d="M520,228 L520,244 L536,236 Z M536,228 L536,244" fill="currentColor" />
                <text x={490} y={266} fontSize={13} fill="currentColor" stroke="none" textAnchor="middle">
                  {x.noPath}
                </text>
              </g>
              <text x={300} y={345} fontSize={12} fill="currentColor" opacity={s >= 3 ? 0.7 : 0}>
                {x.scale}
              </text>
            </g>
            <g opacity={flowing ? 1 : 0}>
              <Stream lanes={[CHANNEL]} speed={s === 8 ? 70 : 40} color={ELECTRON} />
            </g>
            <g opacity={s === 8 ? 1 : 0}>
              <Stream lanes={[CHANNEL2]} speed={70} color={ELECTRON} />
            </g>
            <g opacity={s === 3 && cut ? 1 : s > 3 && planar ? 0.85 : 0}>
              <Labels
                rows={[
                  [x.al, 92, 632, 110],
                  [x.gate, 118, 568, 120],
                  [x.oxide, 146, 568, 145],
                  [x.sub, 250, 690, 250],
                  [x.bodyContact, 313, 690, 313],
                ]}
              />
            </g>

            {/* readout for the planar MOSFET */}
            <g opacity={biased ? 1 : 0} fontSize={15} fill="currentColor">
              <text x={24} y={236}>
                <Sub m="V" s="GS" /> = {x.vgs[vgsIdx]}
              </text>
              <text x={150} y={236}>
                <Sub m="V" s="th" /> = {x.vth}
              </text>
              <text x={24} y={260}>
                <Sub m="V" s="DS" /> = 5 V
              </text>
              <g opacity={s >= 7 ? 1 : 0}>
                <text x={24} y={292}>
                  <Sub m="I" s="D" />
                </text>
                <rect x={56} y={281} width={128} height={13} rx={2} fill="currentColor" fillOpacity={0.1} />
                <rect x={56} y={281} width={128} height={13} rx={2} fill={ELECTRON} style={{ transform: `scaleX(${s === 8 ? 1 : 0.25})`, transformOrigin: "left" }} />
                <text x={268} y={292} textAnchor="end">
                  {x.id[s === 8 ? 1 : 0]}
                </text>
                <text x={24} y={320}>
                  <Sub m="I" s="G" /> = 0
                </text>
              </g>
              <text x={24} y={292} opacity={s >= 4 && s <= 6 ? 1 : 0}>
                <Sub m="I" s="D" /> = 0
              </text>
            </g>

            {/* power MOSFET in a TO-220 case */}
            <g opacity={power ? 1 : 0} style={{ transform: powerCut ? "translate(-30px, 0px) scale(0.6)" : "none", transformOrigin: "left top" }}>
              <path d="M70,28 L190,28 L190,100 L70,100 Z M142,58 A12,12 0 1 0 118,58 A12,12 0 1 0 142,58 Z" fill={LEG} fillRule="evenodd" stroke="currentColor" strokeOpacity={0.5} />
              {[100, 130, 160].map((lx) => (
                <rect key={lx} x={lx - 4} y={186} width={8} height={114} fill={LEG} stroke="currentColor" strokeOpacity={0.4} />
              ))}
              <rect x={76} y={100} width={108} height={66} fill={CU} />
              <rect x={126} y={160} width={8} height={30} fill={CU} />
              <rect x={100} y={110} width={60} height={46} fill={SI} stroke="currentColor" strokeWidth={1} />
              <path d="M150,122 Q178,140 160,190" fill="none" stroke={AL} strokeWidth={3.5} />
              <path d="M142,140 Q170,160 157,190" fill="none" stroke={AL} strokeWidth={3.5} />
              <path d="M108,118 Q92,150 100,190" fill="none" stroke={AL} strokeWidth={1.4} />
              <rect x={70} y={100} width={120} height={90} rx={3} fill="#1f2937" fillOpacity={power ? 0.15 : 1} stroke="currentColor" strokeOpacity={0.55} strokeWidth={1.5} />
              <g fontSize={14} fontWeight={700} fill="currentColor" textAnchor="middle">
                <text x={100} y={322}>G</text>
                <text x={130} y={322}>D</text>
                <text x={160} y={322}>S</text>
              </g>
            </g>

            {/* vertical power MOSFET cross-section: many cells side by side */}
            <g opacity={powerCut ? 1 : 0}>
              <rect x={300} y={315} width={400} height={14} fill={CU} />
              <rect x={300} y={305} width={400} height={10} fill={AL} stroke="currentColor" strokeOpacity={0.4} />
              <rect x={300} y={120} width={400} height={185} fill={SI} fillOpacity={0.35} />
              <rect x={300} y={120} width={400} height={150} fill={N} fillOpacity={0.18} />
              <rect x={300} y={270} width={400} height={35} fill={NPLUS} fillOpacity={0.45} />
              {BODIES.map((cx) => {
                const x0 = Math.max(300, cx - 55);
                const x1 = cx + 55;
                return (
                  <g key={cx}>
                    <path d={`M${x0},120 L${x0},166 Q${x0},178 ${x0 + 12},178 L${x1 - 12},178 Q${x1},178 ${x1},166 L${x1},120 Z`} fill={P} fillOpacity={0.35} />
                    <rect x={cx - 32} y={120} width={22} height={18} fill={NPLUS} fillOpacity={0.6} />
                    <rect x={cx + 10} y={120} width={22} height={18} fill={NPLUS} fillOpacity={0.6} />
                    <rect x={cx + 32} y={120} width={23} height={4} fill={N} />
                    {cx - 55 >= 300 && <rect x={cx - 55} y={120} width={23} height={4} fill={N} />}
                  </g>
                );
              })}
              <rect x={300} y={64} width={400} height={56} fill={AL} stroke="currentColor" strokeOpacity={0.4} />
              {GATES.map(([g0, g1]) => (
                <g key={g0}>
                  <rect x={g0 - 6} y={90} width={Math.min(g1 + 6, 700) - g0 + 6} height={30} fill={OXIDE} />
                  <rect x={g0} y={100} width={g1 - g0} height={14} fill={POLY} stroke="currentColor" strokeOpacity={0.4} strokeWidth={0.6} />
                </g>
              ))}
              <g stroke="currentColor" strokeWidth={1.2}>
                <line x1={345} y1={50} x2={475} y2={50} />
                <line x1={345} y1={45} x2={345} y2={55} />
                <line x1={475} y1={45} x2={475} y2={55} />
              </g>
              <text x={410} y={40} fontSize={12} fill="currentColor" textAnchor="middle">
                {x.cell}
              </text>
              <g fontSize={15} fontWeight={700} fill="currentColor" textAnchor="end">
                <text x={290} y={82}>S</text>
                <text x={290} y={326}>D</text>
              </g>
              <Labels
                rows={[
                  [x.srcMetal, 70, 690, 72],
                  [x.gate, 104, 690, 107],
                  [x.nsrc, 134, 626, 129],
                  [x.pbody, 164, 650, 160],
                  [x.drift, 220, 690, 220],
                  [x.nsub, 288, 690, 288],
                  [x.drainTab, 322, 690, 322],
                ]}
              />
            </g>
            <g opacity={powerCut ? 1 : 0}>
              <Stream lanes={POWER_LANES} speed={45} color={ELECTRON} spacing={22} r={3} />
            </g>
            <g opacity={powerCut ? 1 : 0} fontSize={15} fill="currentColor">
              <text x={24} y={240}>
                <Sub m="V" s="GS" /> = {x.pw[0]}
              </text>
              <text x={24} y={264}>
                <Sub m="I" s="D" /> = {x.pw[1]}
              </text>
              <text x={24} y={288}>
                <Sub m="R" s="DS(on)" /> ≤ {x.pw[2]}
              </text>
              <text x={24} y={312}>
                P = {x.pw[3]}
              </text>
            </g>
          </svg>
        );
      }}
    </AnimatedDiagram>
  );
}
