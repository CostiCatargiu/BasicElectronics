"use client";

import { AnimatedDiagram, type AnimStep } from "./anim/AnimatedDiagram";
import { useText } from "@/i18n/client";

const TXT = {
  en: {
    title: "Inside a loudspeaker",
    caption: "Cross-section of a dynamic loudspeaker, cut through its axis. The magnet, the plates and the frame stay still; the voice coil, the former, the cone and the dust cap move together.",
    aria: "Animation of a dynamic loudspeaker. It starts as the front view of a small speaker with a cone, a dust cap and a surround. Then a cross-section shows the ring magnet between a back plate with a pole piece and a front plate, the narrow gap, the voice coil on its former, the cone, the dust cap, the spider and the surround. Field lines cross the gap. Current in one direction pushes the coil and cone forward and a pressure wave leaves the cone; current in the other direction pulls them back. The waves travel away from the speaker.",
    backPlate: "back plate",
    magnet: "ring magnet",
    gap: "air gap",
    pole: "pole piece",
    frontPlate: "front plate",
    coil: "voice coil",
    former: "former",
    spider: "spider",
    cone: "cone",
    surround: "surround",
    dustCap: "dust cap",
    frame: "frame",
    current: "voice-coil current",
    marking: "8 Ω  0.5 W",
    steps: [
      "A small 8 Ω, 0.5 W loudspeaker from the front: a steel frame, a paper cone with a dust cap in the middle, and a soft surround at the rim.",
      "Cut in half through the middle, it shows a ring magnet at the back and the cone at the front, held in an open steel frame.",
      "A ferrite ring magnet between two steel plates drives its field across a narrow gap, about 1 mm wide, around the steel pole piece.",
      "The voice coil, a few layers of copper wire on a light paper tube called the former, sits in that gap and is glued to the cone.",
      "The spider at the back and the surround at the front keep the coil centred in the gap but let the cone move a few millimetres.",
      "The field crosses the gap radially at about 1 T, so it is at right angles to every turn of the coil.",
      "Current one way: the force F = B·I·l pushes the coil and the cone forward, and the cone squeezes the air in front of it.",
      "Current the other way: the force reverses, the cone moves back and leaves a region of low pressure in front.",
      "At 1 kHz this happens 1000 times a second: the pressure waves leave at 343 m/s, 34 cm apart.",
    ],
  },
  ro: {
    title: "În interiorul unui difuzor",
    caption: "Secțiune printr-un difuzor electrodinamic, tăiat de-a lungul axei. Magnetul, plăcile și șasiul stau pe loc; bobina mobilă, carcasa ei, membrana și capacul de praf se mișcă împreună.",
    aria: "Animație a unui difuzor electrodinamic. Pornește de la vederea din față a unui difuzor mic, cu membrană, capac de praf și suspensie. Apoi o secțiune arată magnetul inelar între o placă din spate cu piesa polară și o placă frontală, întrefierul îngust, bobina mobilă pe carcasa ei, membrana, capacul de praf, fluturele și suspensia. Liniile de câmp traversează întrefierul. Curentul într-un sens împinge bobina și membrana înainte și o undă de presiune pleacă de la membrană; curentul în sens opus le trage înapoi. Undele se depărtează de difuzor.",
    backPlate: "placă din spate",
    magnet: "magnet inelar",
    gap: "întrefier",
    pole: "piesă polară",
    frontPlate: "placă frontală",
    coil: "bobină mobilă",
    former: "carcasa bobinei",
    spider: "fluture",
    cone: "membrană",
    surround: "suspensie",
    dustCap: "capac de praf",
    frame: "șasiu",
    current: "curentul prin bobină",
    marking: "8 Ω  0,5 W",
    steps: [
      "Un difuzor mic de 8 Ω și 0,5 W văzut din față: un șasiu de oțel, o membrană de hârtie cu un capac de praf în mijloc și o suspensie moale pe margine.",
      "Tăiat în jumătate prin mijloc, arată un magnet inelar în spate și membrana în față, prinse într-un șasiu deschis de oțel.",
      "Un magnet inelar de ferită, între două plăci de oțel, trimite câmpul printr-un întrefier îngust, de circa 1 mm, în jurul piesei polare de oțel.",
      "Bobina mobilă, câteva straturi de sârmă de cupru pe un tub ușor de hârtie numit carcasa bobinei, stă în acest întrefier și este lipită de membrană.",
      "Fluturele din spate și suspensia din față țin bobina centrată în întrefier, dar lasă membrana să se miște câțiva milimetri.",
      "Câmpul traversează întrefierul radial, cu circa 1 T, deci este perpendicular pe fiecare spiră a bobinei.",
      "Curentul într-un sens: forța F = B·I·l împinge bobina și membrana înainte, iar membrana comprimă aerul din fața ei.",
      "Curentul în sens opus: forța se inversează, membrana se retrage și lasă în față o zonă de presiune scăzută.",
      "La 1 kHz asta se întâmplă de 1000 de ori pe secundă: undele de presiune pleacă cu 343 m/s, la 34 cm una de alta.",
    ],
  },
};

const STEEL = "#8b95a8";
const FERRITE = "#57534e";
const COPPER = "#c27c4a";
const PAPER = "#d8c8a8";
const CONE = "#9ca3af";
const RUBBER = "#475569";
const FABRIC = "#e9c46a";
const AIR = "#22d3ee";

// Cone travel (drawing units) at each step: + is forward, towards the listener.
const TRAVEL = [0, 0, 0, 0, 0, 0, 14, -14, 14];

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

/** A corrugated spider half, from its outer edge (y0) to the former (y1). */
function spiderPath(y0: number, y1: number) {
  const n = 7;
  const h = (y1 - y0) / n;
  let d = `M330,${y0}`;
  for (let i = 0; i < n; i++) d += ` L${330 + (i % 2 ? -4 : 4)},${y0 + h * (i + 0.5)}`;
  return `${d} L330,${y1}`;
}

const SINE = Array.from({ length: 61 }, (_, i) => {
  const px = 600 + i * 3;
  const py = 322 - 16 * Math.sin((2 * Math.PI * (px - 600)) / 120);
  return `${i ? "L" : "M"}${px},${py.toFixed(1)}`;
}).join(" ");

export function SpeakerInsideAnimDiagram() {
  const x = useText(TXT);
  const steps: AnimStep[] = x.steps.map((label, i) => ({ label, ms: i === 0 ? 3000 : 3400 }));
  return (
    <AnimatedDiagram title={x.title} steps={steps} ariaLabel={x.aria} caption={x.caption}>
      {(s) => {
        const d = TRAVEL[s] ?? 0;
        const driven = s >= 6;
        const skew = (Math.atan(d / 58) * 180) / Math.PI;
        // Where the current marker sits on the sine: positive peak, negative peak, next positive peak.
        const dot = s === 7 ? [690, 338] : s === 8 ? [750, 306] : [630, 306];
        const waves = [
          { on: s >= 6, dx: s === 7 ? 70 : s === 8 ? 140 : 0, dash: false },
          { on: s >= 7, dx: s === 8 ? 70 : 0, dash: true },
          { on: s >= 8, dx: 0, dash: false },
        ];
        return (
          <svg viewBox="0 0 800 360" className="mx-auto h-auto w-full max-w-4xl">
            {/* the speaker as you buy it, seen from the front */}
            <g opacity={s === 0 ? 1 : 0}>
              <circle cx={400} cy={180} r={146} fill={STEEL} stroke="currentColor" strokeWidth={1.5} />
              {[45, 135, 225, 315].map((a) => (
                <circle
                  key={a}
                  cx={400 + 139 * Math.cos((a * Math.PI) / 180)}
                  cy={180 + 139 * Math.sin((a * Math.PI) / 180)}
                  r={4}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.2}
                />
              ))}
              <circle cx={400} cy={180} r={132} fill={RUBBER} stroke="currentColor" strokeWidth={1} />
              <circle cx={400} cy={180} r={118} fill={CONE} stroke="currentColor" strokeWidth={1} />
              {[95, 72, 50].map((r) => (
                <circle key={r} cx={400} cy={180} r={r} fill="none" stroke="currentColor" strokeWidth={1} opacity={0.25} />
              ))}
              <circle cx={400} cy={180} r={30} fill="#6b7280" stroke="currentColor" strokeWidth={1.2} />
              <rect x={560} y={300} width={92} height={26} rx={4} fill="currentColor" fillOpacity={0.12} stroke="currentColor" strokeWidth={1} />
              <text x={606} y={318} fontSize={14} fontWeight={700} fill="currentColor" textAnchor="middle">
                {x.marking}
              </text>
              <Label show text={x.cone} tx={640} ty={110} px={478} py={140} anchor="start" />
              <Label show text={x.dustCap} tx={640} ty={190} px={420} py={185} anchor="start" />
              <Label show text={x.surround} tx={160} ty={110} px={290} py={130} />
              <Label show text={x.frame} tx={160} ty={250} px={270} py={250} />
            </g>

            <g opacity={s >= 1 ? 1 : 0}>
              {/* frame */}
              <g stroke="currentColor" strokeWidth={2} fill="none" opacity={0.55}>
                <path d="M300,95 H330 L452,45 H468" />
                <path d="M300,275 H330 L452,325 H468" />
              </g>
              <rect x={452} y={38} width={16} height={8} fill={STEEL} stroke="currentColor" strokeWidth={1} />
              <rect x={452} y={324} width={16} height={8} fill={STEEL} stroke="currentColor" strokeWidth={1} />

              {/* magnet system: back plate with pole piece, ring magnet, front plate */}
              <path d="M210,95 H230 V161 H306 V209 H230 V275 H210 Z" fill={STEEL} stroke="currentColor" strokeWidth={1.2} />
              <rect x={230} y={95} width={50} height={50} fill={FERRITE} stroke="currentColor" strokeWidth={1.2} />
              <rect x={230} y={225} width={50} height={50} fill={FERRITE} stroke="currentColor" strokeWidth={1.2} />
              <rect x={280} y={95} width={20} height={56} fill={STEEL} stroke="currentColor" strokeWidth={1.2} />
              <rect x={280} y={219} width={20} height={56} fill={STEEL} stroke="currentColor" strokeWidth={1.2} />

              {/* magnetic circuit: through the magnet, the front plate, across the gap, back through the pole and back plate */}
              <g opacity={s >= 5 ? 1 : 0}>
                <g stroke="#7c5cff" strokeWidth={2.2} fill="none" strokeDasharray="6 4">
                  <path d="M220,120 H290 V172 H220 Z" />
                  <path d="M220,250 H290 V198 H220 Z" />
                </g>
                <g fill="#7c5cff">
                  <path d="M262,120 l-10,-5 v10 z" />
                  <path d="M290,160 l-5,-10 h10 z" />
                  <path d="M246,172 l10,-5 v10 z" />
                  <path d="M220,140 l-5,10 h10 z" />
                  <path d="M262,250 l-10,-5 v10 z" />
                  <path d="M290,210 l-5,10 h10 z" />
                  <path d="M246,198 l10,-5 v10 z" />
                  <path d="M220,230 l-5,-10 h10 z" />
                </g>
              </g>

              {/* spider halves bend as the former moves */}
              <g style={{ transform: `skewX(${skew}deg)`, transformOrigin: "50% 0%" }}>
                <path d={spiderPath(97, 156)} fill="none" stroke={FABRIC} strokeWidth={2.5} strokeLinejoin="round" />
              </g>
              <g style={{ transform: `skewX(${-skew}deg)`, transformOrigin: "50% 100%" }}>
                <path d={spiderPath(273, 214)} fill="none" stroke={FABRIC} strokeWidth={2.5} strokeLinejoin="round" />
              </g>
              {/* surround follows the cone edge halfway */}
              <g style={{ transform: `translate(${d / 2}px, 0px)` }}>
                <path d="M446,58 C466,56 466,46 456,43" fill="none" stroke={RUBBER} strokeWidth={4} strokeLinecap="round" />
                <path d="M446,312 C466,314 466,324 456,327" fill="none" stroke={RUBBER} strokeWidth={4} strokeLinecap="round" />
              </g>

              {/* moving parts: former, voice coil, cone, dust cap */}
              <g style={{ transform: `translate(${d}px, 0px)` }}>
                <rect x={270} y={156} width={86} height={2.5} fill={PAPER} stroke="currentColor" strokeWidth={0.5} />
                <rect x={270} y={211.5} width={86} height={2.5} fill={PAPER} stroke="currentColor" strokeWidth={0.5} />
                {[0, 1].map((half) => (
                  <g key={half}>
                    <rect x={278} y={half ? 214 : 151.5} width={24} height={4.5} fill={COPPER} stroke={driven ? "#fbbf24" : "currentColor"} strokeWidth={driven ? 1.5 : 0.6} />
                  </g>
                ))}
                <polygon points="354,158 444,56 450,58 360,158" fill={CONE} stroke="currentColor" strokeWidth={1} />
                <polygon points="354,212 444,314 450,312 360,212" fill={CONE} stroke="currentColor" strokeWidth={1} />
                <path d="M356,158 Q392,185 356,212 Z" fill="#6b7280" fillOpacity={0.85} stroke="currentColor" strokeWidth={1} />
              </g>

              {/* force on the coil */}
              <g opacity={driven ? 1 : 0}>
                <g style={{ transform: `scaleX(${d < 0 ? -1 : 1})`, transformOrigin: "50% 50%" }}>
                  <path d="M396,185 H426" stroke="#f472b6" strokeWidth={4} strokeLinecap="round" />
                  <path d="M438,185 l-14,-8 v16 z" fill="#f472b6" />
                </g>
                <text x={417} y={172} fontSize={14} fontWeight={700} fill="currentColor" textAnchor="middle">F</text>
              </g>

              {/* pressure waves in the air */}
              {waves.map((w, i) => (
                <g key={i} opacity={w.on ? (w.dash ? 0.7 : 1) : 0} style={{ transform: `translate(${w.dx}px, 0px)` }}>
                  <path d="M482,95 Q526,185 482,275" fill="none" stroke={AIR} strokeWidth={w.dash ? 1.5 : 4} strokeDasharray={w.dash ? "5 6" : undefined} strokeLinecap="round" />
                </g>
              ))}

              {/* the current in the voice coil */}
              <g opacity={driven ? 1 : 0}>
                <text x={690} y={290} fontSize={12} fill="currentColor" textAnchor="middle">{x.current}</text>
                <line x1={600} x2={780} y1={322} y2={322} stroke="currentColor" strokeWidth={1} opacity={0.4} />
                <path d={SINE} fill="none" stroke="#fbbf24" strokeWidth={2} />
                <circle cx={0} cy={0} r={5} fill="#f472b6" style={{ transform: `translate(${dot[0]}px, ${dot[1]}px)` }} />
              </g>

              {/* labels */}
              <Label show={s >= 2} text={x.backPlate} tx={190} ty={70} px={220} py={100} />
              <Label show={s >= 2} text={x.magnet} tx={190} ty={124} px={252} py={124} />
              <Label show={s >= 2} text={x.gap} tx={190} ty={158} px={292} py={156} />
              <Label show={s >= 2} text={x.pole} tx={190} ty={196} px={258} py={190} />
              <Label show={s >= 2} text={x.frontPlate} tx={190} ty={250} px={290} py={250} />
              <Label show={s >= 3} text={x.coil} tx={262} ty={22} px={290} py={153} anchor="middle" />
              <Label show={s >= 3} text={x.former} tx={318} ty={352} px={344} py={213} anchor="middle" />
              <Label show={s >= 3} text={x.cone} tx={425} ty={22} px={420} py={86} anchor="middle" />
              <Label show={s >= 3} text={x.dustCap} tx={446} ty={352} px={372} py={196} anchor="middle" />
              <Label show={s >= 4} text={x.spider} tx={352} ty={22} px={333} py={118} anchor="middle" />
              <Label show={s >= 4} text={x.surround} tx={510} ty={22} px={462} py={50} anchor="middle" />
            </g>
          </svg>
        );
      }}
    </AnimatedDiagram>
  );
}
