"use client";

import { useContext, type ReactNode } from "react";
import { AnimatedDiagram, type AnimStep } from "./anim/AnimatedDiagram";
import { useText } from "@/i18n/client";
import { PlayingContext, pathLength, pointAt, usePhases, type Pt } from "../circuit/flow";

const TXT = {
  en: {
    title: "Inside a BC547 NPN transistor",
    caption: "The cross-section is not to scale: the die is a few hundred µm thick, the base under the emitter less than 1 µm.",
    aria: "Animation that opens a BC547 transistor in a TO-92 case, shows its silicon die on the collector lead with gold bond wires, then cuts the die to show the N+ emitter, the thin P base and the N collector with their contacts. With the base-emitter junction forward biased, electrons flow from the emitter through the thin base into the collector. A few recombine in the base and form the base current, 200 times smaller than the collector current. Doubling the base current doubles the collector current.",
    pkg: ["BC547B in a TO-92 case", "black epoxy body, about 5 mm across", "3 legs: collector, base, emitter", "current gain β of 200 to 450 (B group)"],
    inside: ["inside: a copper lead frame", "a silicon die smaller than 1 mm,", "glued to the collector lead", "gold wires about 25 µm thick"],
    al: "aluminium",
    oxide: "SiO₂ oxide",
    emitter: "N+ emitter",
    base: "P base",
    width: "W under 1 µm",
    collector: "N collector",
    substrate: "N+ substrate",
    lead: "copper",
    field: "field",
    vbe: "0.7 V",
    count: ["1 in 201 electrons", "recombines in the base"],
    steps: [
      "A BC547B as you buy it: a black epoxy TO-92 body about 5 mm across, with three legs for collector, base and emitter.",
      "Make the epoxy transparent: the silicon die, smaller than 1 mm, sits on the collector lead, and gold wires about 25 µm thick join it to the base and emitter legs.",
      "Cut the die in two: an N+ emitter sits inside a P base, the base sits inside the N collector, and the collector contact is the back of the die.",
      "The emitter is doped about 100 times more heavily than the base, and the base under the emitter is less than 1 µm thick.",
      "Apply 0.7 V from base to emitter and 5 V from collector to emitter: the base-emitter junction conducts, and the reverse-biased base-collector junction holds a strong field.",
      "Electrons pour from the N+ emitter into the thin P base.",
      "Almost all of them cross the base before they meet a hole, and the field sweeps them into the collector: 2 mA leaves by the collector.",
      "A few electrons recombine with holes in the base; the base contacts bring new holes, and that is the base current of 10 µA.",
      "For every electron lost in the base, 200 reach the collector: β = 2 mA / 10 µA = 200.",
      "Double the base current to 20 µA and the emitter sends twice as many electrons: the collector current doubles to 4 mA.",
    ],
  },
  ro: {
    title: "În interiorul unui tranzistor NPN BC547",
    caption: "Secțiunea nu este la scară: cipul are câteva sute de µm grosime, baza de sub emitor sub 1 µm.",
    aria: "Animație care deschide un tranzistor BC547 în capsulă TO-92, arată cipul de siliciu lipit pe terminalul colectorului, cu fire de aur, apoi taie cipul și arată emitorul N+, baza P subțire și colectorul N, cu contactele lor. Cu joncțiunea bază-emitor polarizată direct, electronii trec din emitor prin baza subțire în colector. Câțiva se recombină în bază și formează curentul de bază, de 200 de ori mai mic decât curentul de colector. Dublarea curentului de bază dublează curentul de colector.",
    pkg: ["BC547B în capsulă TO-92", "corp negru din epoxid, circa 5 mm lățime", "3 terminale: colector, bază, emitor", "factor de amplificare β de 200 până la 450 (grupa B)"],
    inside: ["în interior: un cadru de cupru", "un cip de siliciu sub 1 mm,", "lipit pe terminalul colectorului", "fire de aur groase de circa 25 µm"],
    al: "aluminiu",
    oxide: "oxid SiO₂",
    emitter: "emitor N+",
    base: "bază P",
    width: "W sub 1 µm",
    collector: "colector N",
    substrate: "substrat N+",
    lead: "cupru",
    field: "câmp",
    vbe: "0,7 V",
    count: ["1 din 201 electroni", "se recombină în bază"],
    steps: [
      "Un BC547B așa cum îl cumperi: o capsulă TO-92 din epoxid negru, de circa 5 mm, cu trei terminale pentru colector, bază și emitor.",
      "Facem epoxidul transparent: cipul de siliciu, sub 1 mm, stă pe terminalul colectorului, iar fire de aur de circa 25 µm îl leagă de terminalele bazei și emitorului.",
      "Tăiem cipul în două: un emitor N+ stă într-o bază P, baza stă în colectorul N, iar contactul colectorului este spatele cipului.",
      "Emitorul este dopat de circa 100 de ori mai puternic decât baza, iar baza de sub emitor are sub 1 µm grosime.",
      "Aplicăm 0,7 V între bază și emitor și 5 V între colector și emitor: joncțiunea bază-emitor conduce, iar joncțiunea bază-colector, polarizată invers, are un câmp puternic.",
      "Electronii năvălesc din emitorul N+ în baza P subțire.",
      "Aproape toți traversează baza înainte să întâlnească un gol, iar câmpul îi trage în colector: 2 mA ies prin colector.",
      "Câțiva electroni se recombină cu goluri în bază; contactele bazei aduc goluri noi, iar acesta este curentul de bază de 10 µA.",
      "Pentru fiecare electron pierdut în bază, 200 ajung în colector: β = 2 mA / 10 µA = 200.",
      "Dublăm curentul de bază la 20 µA și emitorul trimite de două ori mai mulți electroni: curentul de colector se dublează la 4 mA.",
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
const LEG = "#c0c4cc";

/** Charges moving along lanes; they follow the diagram's Play and Pause. */
function Stream({ lanes, speed, color, spacing = 22, r = 3.6 }: { lanes: readonly (readonly Pt[])[]; speed: number; color: string; spacing?: number; r?: number }) {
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
          const [x, y] = pointAt(pts, (phases[li] ?? 0) + i * gap + li * 9);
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

const LANES = [462, 484, 506, 528, 550];
const LANES2 = [473, 495, 517, 539];
const BASE_OUTLINE = "M380,96 L380,180 Q380,196 396,196 L614,196 Q630,196 630,180 L630,96";

// Readout values per step: [Ib µA, Ic mA]
const READ: [number, number][] = [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 2], [10, 2], [10, 2], [20, 4]];

export function BjtInsideAnimDiagram() {
  const x = useText(TXT);
  const steps: AnimStep[] = x.steps.map((label, i) => ({ label, ms: i === 0 ? 3000 : 3600 }));
  return (
    <AnimatedDiagram title={x.title} steps={steps} ariaLabel={x.aria} caption={x.caption}>
      {(s) => {
        const open = s >= 1;
        const cut = s >= 2;
        const labels = s >= 3;
        const biased = s >= 4;
        const [ib, ic] = READ[s];
        const flowSpeed = s === 9 ? 70 : 38;
        const lanes = LANES.map((lx): Pt[] => (s === 5 ? [[lx, 90], [lx, 192]] : [[lx, 90], [lx, 305]]));
        const lanes2 = LANES2.map((lx): Pt[] => [[lx, 90], [lx, 305]]);
        const labelRows: [string, number, number, number][] = [
          [x.al, 66, 615, 70],
          [x.oxide, 92, 662, 89],
          [x.emitter, 130, 548, 130],
          [x.base, 170, 622, 150],
          [x.collector, 232, 660, 232],
          [x.substrate, 286, 690, 284],
          [x.lead, 322, 690, 318],
        ];
        return (
          <svg viewBox="0 0 820 360" className="mx-auto h-auto w-full max-w-4xl">
            {/* the package, front view on the flat face */}
            <g style={{ transform: biased ? "translate(-30px, 0px) scale(0.6)" : "none", transformOrigin: "left top" }}>
              <g opacity={s === 0 ? 1 : 0} fontSize={12} fill="currentColor" textAnchor="middle">
                <line x1={70} y1={26} x2={190} y2={26} stroke="currentColor" strokeWidth={1} />
                <line x1={70} y1={21} x2={70} y2={31} stroke="currentColor" />
                <line x1={190} y1={21} x2={190} y2={31} stroke="currentColor" />
                <text x={130} y={18}>5 mm</text>
              </g>
              {[98, 130, 162].map((lx) => (
                <rect key={lx} x={lx - 3} y={164} width={6} height={136} fill={LEG} stroke="currentColor" strokeOpacity={0.4} />
              ))}
              <g opacity={open ? 1 : 0}>
                <rect x={95} y={118} width={6} height={50} fill={CU} />
                <rect x={127} y={126} width={6} height={42} fill={CU} />
                <rect x={159} y={126} width={6} height={42} fill={CU} />
                <rect x={82} y={90} width={32} height={34} rx={2} fill={CU} />
                <rect x={90} y={98} width={16} height={16} fill={SI} stroke="currentColor" strokeWidth={1} />
                <path d="M102,102 Q122,84 130,128" fill="none" stroke={GOLD} strokeWidth={1.6} />
                <path d="M99,102 Q140,64 162,128" fill="none" stroke={GOLD} strokeWidth={1.6} />
              </g>
              <path
                d="M70,170 L70,70 Q70,40 100,40 L160,40 Q190,40 190,70 L190,170 Z"
                fill="#1f2937"
                fillOpacity={open ? 0.15 : 1}
                stroke="currentColor"
                strokeOpacity={0.55}
                strokeWidth={1.5}
              />
              <g opacity={open ? 0 : 1} fill="#e5e7eb" fontSize={15} fontWeight={700} textAnchor="middle">
                <text x={130} y={98}>BC</text>
                <text x={130} y={118}>547B</text>
              </g>
              <g fontSize={14} fontWeight={700} fill="currentColor" textAnchor="middle">
                <text x={98} y={322}>C</text>
                <text x={130} y={322}>B</text>
                <text x={162} y={322}>E</text>
              </g>
            </g>

            {/* facts about the package, then about its inside */}
            <g fontSize={15} fill="currentColor" opacity={s === 0 ? 1 : 0}>
              {x.pkg.map((t, i) => (
                <text key={t} x={300} y={110 + i * 34} fontWeight={i === 0 ? 700 : 400}>
                  {t}
                </text>
              ))}
            </g>
            <g fontSize={15} fill="currentColor" opacity={s === 1 ? 1 : 0}>
              {x.inside.map((t, i) => (
                <text key={t} x={300} y={110 + i * 34} fontWeight={i === 0 ? 700 : 400}>
                  {t}
                </text>
              ))}
            </g>

            {/* magnifier from the die to the cross-section */}
            <g opacity={s === 2 || s === 3 ? 1 : 0} stroke="#7c5cff" strokeWidth={1.5} fill="none">
              <circle cx={98} cy={106} r={16} />
              <line x1={112} y1={98} x2={300} y2={62} strokeDasharray="5 5" />
              <line x1={112} y1={114} x2={300} y2={326} strokeDasharray="5 5" />
            </g>

            {/* the cross-section of the die */}
            <g opacity={cut ? 1 : 0}>
              <rect x={300} y={310} width={400} height={16} fill={CU} />
              <rect x={300} y={300} width={400} height={10} fill={AL} stroke="currentColor" strokeOpacity={0.4} />
              <rect x={300} y={96} width={400} height={204} fill={SI} fillOpacity={0.35} />
              <rect x={300} y={96} width={400} height={172} fill={N} fillOpacity={0.22} />
              <rect x={300} y={268} width={400} height={32} fill={NPLUS} fillOpacity={0.45} />
              <path d={`${BASE_OUTLINE} Z`} fill={P} fillOpacity={0.32} />
              <path d="M450,96 L450,148 Q450,160 462,160 L548,160 Q560,160 560,148 L560,96 Z" fill={NPLUS} fillOpacity={0.5} />
              {/* depletion layer of the base-collector junction: thin, then wide under reverse bias */}
              <path d={BASE_OUTLINE} fill="none" stroke="currentColor" strokeOpacity={0.18} strokeWidth={6} opacity={biased ? 0 : 1} />
              <path d={BASE_OUTLINE} fill="none" stroke="currentColor" strokeOpacity={0.2} strokeWidth={16} opacity={biased ? 1 : 0} />
              <rect x={300} y={82} width={400} height={14} fill={OXIDE} fillOpacity={0.65} />
              <rect x={470} y={62} width={70} height={34} rx={2} fill={AL} stroke="currentColor" strokeOpacity={0.5} />
              <rect x={395} y={62} width={35} height={34} rx={2} fill={AL} stroke="currentColor" strokeOpacity={0.5} />
              <rect x={580} y={62} width={35} height={34} rx={2} fill={AL} stroke="currentColor" strokeOpacity={0.5} />
              <g fontSize={15} fontWeight={700} fill="currentColor" textAnchor="middle">
                <text x={505} y={54}>E</text>
                <text x={412} y={54}>B</text>
                <text x={597} y={54}>B</text>
                <text x={500} y={347}>C</text>
              </g>
            </g>

            {/* labels with leader lines */}
            <g opacity={labels ? 1 : 0} fontSize={13} fill="currentColor">
              {labelRows.map(([t, ly, px, py]) => (
                <g key={t}>
                  <line x1={708} y1={ly} x2={px} y2={py} stroke="currentColor" strokeOpacity={0.55} strokeWidth={1} />
                  <circle cx={px} cy={py} r={2.2} fill="currentColor" />
                  <text x={712} y={ly + 4}>{t}</text>
                </g>
              ))}
              <g stroke="currentColor" strokeWidth={1.2}>
                <line x1={548} y1={160} x2={574} y2={160} strokeDasharray="3 3" />
                <line x1={568} y1={160} x2={568} y2={196} />
                <line x1={563} y1={196} x2={573} y2={196} />
              </g>
              <line x1={708} y1={188} x2={572} y2={178} stroke="currentColor" strokeOpacity={0.55} strokeWidth={1} />
              <text x={712} y={192} fontSize={12}>
                {x.width}
              </text>
            </g>

            {/* the field across the base-collector junction */}
            <g opacity={biased ? 1 : 0} stroke="#34d399" strokeWidth={2} fill="#34d399">
              {[400, 600].map((ax) => (
                <g key={ax}>
                  <line x1={ax} y1={214} x2={ax} y2={190} />
                  <path d={`M${ax - 4},${192} L${ax},${184} L${ax + 4},${192} Z`} stroke="none" />
                </g>
              ))}
              <text x={612} y={222} fontSize={12} stroke="none">
                {x.field}
              </text>
            </g>

            {/* electrons from the emitter, holes from the base contacts */}
            <g opacity={s >= 5 ? 1 : 0}>
              <Stream lanes={lanes} speed={flowSpeed} color={ELECTRON} />
            </g>
            <g opacity={s === 9 ? 1 : 0}>
              <Stream lanes={lanes2} speed={flowSpeed} color={ELECTRON} />
            </g>
            <g opacity={s >= 7 ? 1 : 0}>
              <Stream
                lanes={[
                  [[412, 92], [412, 150], [452, 180]],
                  [[597, 92], [597, 150], [558, 180]],
                ]}
                speed={s === 9 ? 24 : 12}
                color={HOLE}
                spacing={30}
                r={3.4}
              />
              {[452, 558].map((bx) => (
                <g key={bx} stroke={GOLD} strokeWidth={1.6}>
                  <line x1={bx - 6} y1={180} x2={bx + 6} y2={180} />
                  <line x1={bx} y1={174} x2={bx} y2={186} />
                  <line x1={bx - 4} y1={176} x2={bx + 4} y2={184} />
                  <line x1={bx - 4} y1={184} x2={bx + 4} y2={176} />
                </g>
              ))}
            </g>
            <g opacity={s === 8 ? 1 : 0} fontSize={12} fill="currentColor">
              <rect x={306} y={222} width={146} height={38} rx={5} fill="#7c5cff" fillOpacity={0.18} />
              <text x={312} y={237}>{x.count[0]}</text>
              <text x={312} y={253}>{x.count[1]}</text>
            </g>

            {/* readout */}
            <g opacity={biased ? 1 : 0} fontSize={15} fill="currentColor">
              <text x={24} y={236}>
                <Sub m="V" s="BE" /> = {x.vbe}
              </text>
              <text x={24} y={258}>
                <Sub m="V" s="CE" /> = 5 V
              </text>
              <g opacity={ib > 0 ? 1 : 0}>
                <text x={24} y={290}>
                  <Sub m="I" s="B" />
                </text>
                <rect x={56} y={279} width={128} height={13} rx={2} fill="currentColor" fillOpacity={0.1} />
                <rect x={56} y={279} width={128} height={13} rx={2} fill={HOLE} style={{ transform: `scaleX(${Math.max(ib / 1000 / 4, 0.012)})`, transformOrigin: "left" }} />
                <text x={268} y={290} textAnchor="end">
                  {ib} µA
                </text>
              </g>
              <g opacity={ic > 0 ? 1 : 0}>
                <text x={24} y={316}>
                  <Sub m="I" s="C" />
                </text>
                <rect x={56} y={305} width={128} height={13} rx={2} fill="currentColor" fillOpacity={0.1} />
                <rect x={56} y={305} width={128} height={13} rx={2} fill={ELECTRON} style={{ transform: `scaleX(${Math.max(ic / 4, 0.001)})`, transformOrigin: "left" }} />
                <text x={268} y={316} textAnchor="end">
                  {ic} mA
                </text>
              </g>
              <text x={24} y={344} opacity={s >= 8 ? 1 : 0} fontWeight={700}>
                β = <Sub m="I" s="C" /> / <Sub m="I" s="B" /> = 200
              </text>
            </g>
          </svg>
        );
      }}
    </AnimatedDiagram>
  );
}
