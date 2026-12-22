"use client";

import { AnimatedDiagram, type AnimStep } from "./anim/AnimatedDiagram";
import { useText } from "@/i18n/client";
import { FlowLayer, type Pt } from "../circuit/flow";

const TXT = {
  en: {
    title: "Inside a coil",
    caption: "Copper turns make the field, the core guides it, and the field holds the energy.",
    aria: "Animation of the inside of a coil. Eight turns of enamelled copper wire carry a current that rises from zero; magnetic field lines appear, run through the middle of the coil and close round the outside, and grow with the current. When the circuit opens, the field collapses and a spark jumps the switch. A ferrite core slides in and the field becomes much denser. Then the core is bent into a ring, a toroid, whose field stays inside the ring. The last step compares an air-core coil, a ferrite-core coil and a toroid.",
    wire: "enamelled copper wire",
    turns: "8 turns",
    air: "air core",
    ferrite: "ferrite core",
    field: "magnetic field",
    spark: "spark",
    ring: "ferrite ring",
    winding: "winding",
    inside: "field stays inside the ring",
    outside: "outside: almost no field",
    current: ["I = 0", "I = 0.3 A", "I = 0.7 A", "I = 1 A", "I → 0", "I = 1 A", "I = 1 A", ""],
    cmp: [
      { name: "air core", range: "nH to µH", use: "radio circuits" },
      { name: "ferrite core", range: "µH to mH", use: "power supplies, filters" },
      { name: "toroid", range: "µH to mH", use: "low stray field" },
    ],
    steps: [
      "A coil is enamelled copper wire wound in turns: the thin enamel insulates each turn, so the current must go round all 8 of them.",
      "Close the switch: the current starts at zero and rises, and each turn wraps a magnetic field around itself.",
      "As the current grows, the fields of the 8 turns add up: the lines run straight through the middle and close round the outside.",
      "At a steady 1 A the field stops growing and holds the energy E = ½LI²: about 16 µJ for a 33 µH coil.",
      "Open the switch and the current must fall fast: the collapsing field induces a voltage, v = L di/dt, that can jump the gap as a spark.",
      "A ferrite core slides in: its relative permeability is in the hundreds or thousands, so the same 1 A makes a far denser field and L rises many times.",
      "Bend the core into a closed ring, a toroid: the field runs round inside the ferrite and almost none leaks out to disturb nearby parts.",
      "Three common builds: air core for radio circuits, ferrite core for power supplies and filters, toroid where the stray field must stay low.",
    ],
  },
  ro: {
    title: "În interiorul unei bobine",
    caption: "Spirele de cupru fac câmpul, miezul îl ghidează, iar câmpul ține energia.",
    aria: "Animație cu interiorul unei bobine. Opt spire de sârmă de cupru emailată duc un curent care crește de la zero; apar linii de câmp magnetic care trec prin mijlocul bobinei, se închid pe la exterior și cresc odată cu curentul. Când circuitul se deschide, câmpul dispare și o scânteie sare la întrerupător. Un miez de ferită intră în bobină și câmpul devine mult mai dens. Apoi miezul este îndoit într-un inel, un tor, al cărui câmp rămâne în inel. Ultimul pas compară o bobină cu aer, una cu miez de ferită și una toroidală.",
    wire: "sârmă de cupru emailată",
    turns: "8 spire",
    air: "miez de aer",
    ferrite: "miez de ferită",
    field: "câmp magnetic",
    spark: "scânteie",
    ring: "inel de ferită",
    winding: "înfășurare",
    inside: "câmpul rămâne în inel",
    outside: "în exterior: aproape niciun câmp",
    current: ["I = 0", "I = 0,3 A", "I = 0,7 A", "I = 1 A", "I → 0", "I = 1 A", "I = 1 A", ""],
    cmp: [
      { name: "cu aer", range: "nH până la µH", use: "circuite radio" },
      { name: "cu miez de ferită", range: "µH până la mH", use: "surse, filtre" },
      { name: "toroidală", range: "µH până la mH", use: "câmp de dispersie mic" },
    ],
    steps: [
      "O bobină este sârmă de cupru emailată, înfășurată în spire: emailul subțire izolează fiecare spiră, deci curentul trebuie să le parcurgă pe toate cele 8.",
      "Închizi întrerupătorul: curentul pornește de la zero și crește, iar fiecare spiră își înfășoară un câmp magnetic în jurul ei.",
      "Pe măsură ce curentul crește, câmpurile celor 8 spire se adună: liniile trec drept prin mijloc și se închid pe la exterior.",
      "La un curent constant de 1 A, câmpul nu mai crește și ține energia E = ½LI²: circa 16 µJ pentru o bobină de 33 µH.",
      "Deschizi întrerupătorul și curentul trebuie să scadă repede: câmpul care dispare induce o tensiune, v = L di/dt, care poate sări golul ca scânteie.",
      "Intră un miez de ferită: permeabilitatea lui relativă este de ordinul sutelor sau miilor, deci același 1 A dă un câmp mult mai dens, iar L crește de multe ori.",
      "Îndoi miezul într-un inel închis, un tor: câmpul circulă prin ferită și aproape nimic nu iese să deranjeze piesele din jur.",
      "Trei construcții uzuale: cu aer pentru circuite radio, cu miez de ferită pentru surse și filtre, toroidală unde câmpul de dispersie trebuie să fie mic.",
    ],
  },
};

const COPPER = "#c27c4a";
const COPPER_BACK = "#7a4a2a";
const VIOLET = "#7c5cff";
const FERRITE = "#4b5563";

// Coil: 8 turns from x 250 to 550, wire from y 100 (top) to y 240 (bottom), axis y 170.
const N = 8;
const P = 300 / N;
const TURN_X = Array.from({ length: N }, (_, k) => 250 + k * P);
const FRONT: Pt[][] = TURN_X.map((tx) => [
  [tx, 100],
  [tx + P / 2, 240],
]);
const LEADS: Pt[][] = [
  [
    [150, 100],
    [250, 100],
  ],
  [
    [550, 100],
    [650, 100],
  ],
];

// Field lines: inside at 170 ± o, returning outside at 170 ± out.
const LINES = [
  { o: 8, out: 140 },
  { o: 18, out: 130 },
  { o: 28, out: 120 },
  { o: 38, out: 110 },
  { o: 48, out: 100 },
  { o: 58, out: 90 },
];
function loop(yi: number, yo: number) {
  return `M200,${yi} H600 C700,${yi} 700,${yo} 600,${yo} H200 C100,${yo} 100,${yi} 200,${yi} Z`;
}
function head(x: number, y: number, right: boolean) {
  const d = right ? 1 : -1;
  return `M${x - 6 * d},${y - 5} L${x + 4 * d},${y} L${x - 6 * d},${y + 5} Z`;
}

function ring(cx: number, cy: number, R: number, r: number) {
  return `M${cx - R},${cy} a${R},${R} 0 1,0 ${2 * R},0 a${R},${R} 0 1,0 ${-2 * R},0 Z M${cx - r},${cy} a${r},${r} 0 1,0 ${2 * r},0 a${r},${r} 0 1,0 ${-2 * r},0 Z`;
}

function MiniCoil({ cx, cy, core }: { cx: number; cy: number; core: boolean }) {
  const n = 6;
  const p = 16;
  const x0 = cx - (n * p) / 2;
  return (
    <g>
      {Array.from({ length: n }, (_, k) => (
        <line key={`b${k}`} x1={x0 + k * p + p / 2} y1={cy + 34} x2={x0 + (k + 1) * p} y2={cy - 34} stroke={COPPER_BACK} strokeWidth={6} strokeLinecap="round" />
      ))}
      {core && <rect x={x0 - 18} y={cy - 24} width={n * p + 36} height={48} rx={6} fill={FERRITE} />}
      {Array.from({ length: n }, (_, k) => (
        <line key={`f${k}`} x1={x0 + k * p} y1={cy - 34} x2={x0 + k * p + p / 2} y2={cy + 34} stroke={COPPER} strokeWidth={6} strokeLinecap="round" />
      ))}
      <line x1={x0 - 30} y1={cy - 34} x2={x0} y2={cy - 34} stroke={COPPER} strokeWidth={4} strokeLinecap="round" />
      <line x1={x0 + n * p} y1={cy - 34} x2={x0 + n * p + 30} y2={cy - 34} stroke={COPPER} strokeWidth={4} strokeLinecap="round" />
    </g>
  );
}

function Toroid({ cx, cy, R, r, turns, wire }: { cx: number; cy: number; R: number; r: number; turns: number; wire: number }) {
  return (
    <g>
      <path d={ring(cx, cy, R, r)} fill={FERRITE} fillRule="evenodd" stroke="currentColor" strokeOpacity={0.4} />
      {Array.from({ length: turns }, (_, k) => {
        const a = (k / turns) * 2 * Math.PI;
        const c = Math.cos(a);
        const sn = Math.sin(a);
        return (
          <line
            key={k}
            x1={cx + (r - wire / 2) * c}
            y1={cy + (r - wire / 2) * sn}
            x2={cx + (R + wire / 2) * c}
            y2={cy + (R + wire / 2) * sn}
            stroke={COPPER}
            strokeWidth={wire}
            strokeLinecap="round"
          />
        );
      })}
    </g>
  );
}

function Leader({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth={1} opacity={0.6} />;
}

export function InductorInsideAnimDiagram() {
  const x = useText(TXT);
  const steps: AnimStep[] = x.steps.map((label, i) => ({ label, ms: i === 0 ? 3200 : 4200 }));
  return (
    <AnimatedDiagram title={x.title} steps={steps} ariaLabel={x.aria} caption={x.caption}>
      {(s) => {
        const coil = s <= 5;
        const core = s === 5;
        const current = [0, 0.3, 0.7, 1, 0.1, 1, 1, 0][s] ?? 0;
        const closed = s >= 1 && s !== 4;
        // How many field lines show: none, then more as the current grows; all six with the core.
        const shown = core ? [0, 1, 2, 3, 4, 5] : s === 1 ? [3] : s === 2 ? [1, 3] : s === 3 ? [1, 3, 5] : s === 4 ? [3] : [];
        const fieldScale = s === 1 ? 0.8 : s === 4 ? 0.85 : 1;
        const speed = closed ? 50 * current : 0;
        const toroid = s === 6;
        const compare = s === 7;
        return (
          <svg viewBox="0 0 800 360" className="mx-auto h-auto w-full max-w-4xl">
            <defs>
              <linearGradient id="lin-core" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#374151" />
                <stop offset="0.35" stopColor="#6b7280" />
                <stop offset="1" stopColor="#1f2937" />
              </linearGradient>
            </defs>

            {/* ---------- straight coil ---------- */}
            <g opacity={coil ? 1 : 0}>
              {TURN_X.map((tx) => (
                <line key={tx} x1={tx + P / 2} y1={240} x2={tx + P} y2={100} stroke={COPPER_BACK} strokeWidth={10} strokeLinecap="round" />
              ))}
              <g opacity={core ? 1 : 0} style={{ transform: `translateX(${core ? 0 : -300}px)` }}>
                <rect x={215} y={120} width={370} height={100} rx={10} fill="url(#lin-core)" stroke="currentColor" strokeOpacity={0.4} />
              </g>

              {/* field lines: grow with the current, denser with the core */}
              <g style={{ transform: `scale(${fieldScale})`, transformOrigin: "center" }}>
                {LINES.map((l, i) => {
                  const on = shown.includes(i);
                  return (
                    <g key={i} opacity={on ? (s === 4 ? 0.35 : 0.9) : 0} stroke={VIOLET} fill="none" strokeWidth={core ? 2.2 : 1.8}>
                      <path d={loop(170 - l.o, 170 - l.out)} />
                      <path d={loop(170 + l.o, 170 + l.out)} />
                      <g fill={VIOLET} stroke="none">
                        <path d={head(400, 170 - l.o, true)} />
                        <path d={head(400, 170 + l.o, true)} />
                        <path d={head(400, 170 - l.out, false)} />
                        <path d={head(400, 170 + l.out, false)} />
                      </g>
                    </g>
                  );
                })}
              </g>

              {TURN_X.map((tx) => (
                <line key={tx} x1={tx} y1={100} x2={tx + P / 2} y2={240} stroke={COPPER} strokeWidth={10} strokeLinecap="round" />
              ))}
              {LEADS.map((l, i) => (
                <line key={i} x1={l[0][0]} y1={100} x2={l[1][0]} y2={100} stroke={COPPER} strokeWidth={5} strokeLinecap="round" />
              ))}
              {/* switch at the right end */}
              <line x1={670} y1={100} x2={720} y2={100} stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" />
              <circle cx={650} cy={100} r={4} fill="currentColor" />
              <circle cx={670} cy={100} r={4} fill="currentColor" />
              <line
                x1={650}
                y1={100}
                x2={670}
                y2={100}
                stroke="currentColor"
                strokeWidth={3}
                strokeLinecap="round"
                style={{ transform: `rotate(${closed ? 0 : -40}deg)`, transformOrigin: "0% 50%" }}
              />
              <g opacity={s === 4 ? 1 : 0}>
                <path d="M652,84 L660,96 L654,98 L666,112" fill="none" stroke="#fbbf24" strokeWidth={3} strokeLinejoin="round" />
                <text x={700} y={80} fontSize={13} fill="#fbbf24">{x.spark}</text>
              </g>

              <g opacity={closed && current > 0 ? 1 : 0}>
                <FlowLayer
                  flows={[
                    ...FRONT.map((points) => ({ points, speed, spacing: 18, r: 3.5 })),
                    ...LEADS.map((points) => ({ points, speed, spacing: 22, r: 3.5 })),
                  ]}
                />
              </g>

              {/* labels */}
              <g fontSize={13} fill="currentColor">
                <g opacity={s === 0 ? 1 : 0}>
                  <text x={120} y={300}>{x.wire}</text>
                  <Leader x1={200} y1={288} x2={262} y2={205} />
                  <text x={480} y={300}>{x.turns}</text>
                  <Leader x1={500} y1={288} x2={480} y2={242} />
                </g>
                <text x={400} y={175} textAnchor="middle" opacity={s <= 4 ? 0.7 : 0}>{x.air}</text>
                <g opacity={core ? 1 : 0}>
                  <text x={30} y={186}>{x.ferrite}</text>
                  <Leader x1={100} y1={190} x2={215} y2={190} />
                </g>
                <g opacity={s === 2 ? 1 : 0}>
                  <text x={686} y={176} fill={VIOLET} fontWeight={700}>{x.field}</text>
                </g>
              </g>
              <g fontSize={15} fontWeight={700} fill="currentColor">
                <text x={640} y={342}>{x.current[s]}</text>
                <rect x={730} y={330} width={55} height={10} rx={3} fill="none" stroke="currentColor" strokeOpacity={0.5} />
                <rect x={730} y={330} width={55} height={10} rx={3} fill="#fbbf24" style={{ transform: `scaleX(${current})`, transformOrigin: "0% 50%" }} />
              </g>
            </g>

            {/* ---------- toroid ---------- */}
            <g opacity={toroid ? 1 : 0}>
              <Toroid cx={400} cy={175} R={125} r={60} turns={20} wire={7} />
              <g stroke={VIOLET} strokeWidth={2.2} fill="none" strokeDasharray="10 6">
                {[78, 92, 106].map((rr) => (
                  <circle key={rr} cx={400} cy={175} r={rr} />
                ))}
              </g>
              <g fill={VIOLET}>
                {[78, 92, 106].map((rr) => (
                  <path key={rr} d={head(400, 175 - rr, true)} />
                ))}
              </g>
              <g fontSize={13} fill="currentColor">
                <text x={560} y={80}>{x.winding}</text>
                <Leader x1={556} y1={84} x2={484} y2={88} />
                <text x={560} y={290}>{x.ring}</text>
                <Leader x1={556} y1={284} x2={470} y2={236} />
                <text x={30} y={150} fill={VIOLET} fontWeight={700}>{x.inside}</text>
                <Leader x1={150} y1={156} x2={306} y2={175} />
                <text x={40} y={300} opacity={0.8}>{x.outside}</text>
              </g>
              <text x={640} y={342} fontSize={15} fontWeight={700} fill="currentColor">{x.current[6]}</text>
            </g>

            {/* ---------- comparison ---------- */}
            <g opacity={compare ? 1 : 0}>
              <MiniCoil cx={140} cy={150} core={false} />
              <MiniCoil cx={400} cy={150} core />
              <Toroid cx={660} cy={150} R={62} r={30} turns={14} wire={5} />
              <g textAnchor="middle" fill="currentColor">
                {x.cmp.map((c, i) => (
                  <g key={i}>
                    <text x={140 + i * 260} y={258} fontSize={15} fontWeight={700}>{c.name}</text>
                    <text x={140 + i * 260} y={280} fontSize={13}>{c.range}</text>
                    <text x={140 + i * 260} y={300} fontSize={13} opacity={0.8}>{c.use}</text>
                  </g>
                ))}
              </g>
            </g>
          </svg>
        );
      }}
    </AnimatedDiagram>
  );
}
