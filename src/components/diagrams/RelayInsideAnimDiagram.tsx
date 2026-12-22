"use client";

import { AnimatedDiagram, type AnimStep } from "./anim/AnimatedDiagram";
import { useText } from "@/i18n/client";
import { FlowLayer, type Pt } from "../circuit/flow";

const TXT = {
  en: {
    title: "Inside a relay",
    caption: "Cut-away of a small 5 V relay. The coil, the iron core and the yoke form an electromagnet; the armature carries the moving contact.",
    aria: "Animation of a small relay. It starts as a blue plastic cube with five pins. The cover turns transparent and shows the coil on an iron core, the L-shaped yoke, the hinged armature with its return spring, and the COM, NO and NC contacts. Current flows in the coil, magnetic field lines appear through the core, the armature and the yoke, the armature is pulled down and the moving contact leaves NC and touches NO, which lights a lamp. Then the current stops and the spring pulls the armature back to NC.",
    spring: "return spring",
    armature: "armature",
    yoke: "yoke",
    core: "iron core",
    coil: "coil",
    nc: "NC contact",
    com: "COM blade",
    no: "NO contact",
    lamp: "lamp on NO",
    coilI: "coil",
    stateNC: "COM touches NC",
    stateNO: "COM touches NO",
    steps: [
      "A small 5 V relay as you buy it: a plastic cube about 19 × 15 × 15 mm with 5 pins, printed with its coil voltage and its 10 A, 250 V AC contact rating.",
      "With the cover made transparent, you see an electromagnet on the left and a set of switch contacts on the right, on one plastic base.",
      "The coil is enamelled copper wire wound on a plastic bobbin around a soft iron core; an L-shaped iron yoke runs from the bottom of the core up to the hinge.",
      "A hinged iron armature lies less than 1 mm above the core; the return spring holds it up, so the COM blade rests on the NC contact.",
      "5 V on pins A1 and A2 drives 5 / 70 = 71 mA through the coil.",
      "The current magnetises the iron: the field runs up the core, across the gap, along the armature and back down the yoke.",
      "The field pulls the armature down within 5 to 10 ms: the blade leaves NC, presses on NO, and the lamp wired to NO lights.",
      "The current stops, the field collapses and the spring pulls the armature back up: COM returns to NC and the lamp goes out.",
    ],
  },
  ro: {
    title: "În interiorul unui releu",
    caption: "Secțiune printr-un releu mic de 5 V. Bobina, miezul de fier și jugul formează un electromagnet; armătura poartă contactul mobil.",
    aria: "Animație a unui releu mic. Pornește de la un cub albastru de plastic cu cinci pini. Capacul devine transparent și arată bobina pe un miez de fier, jugul în formă de L, armătura articulată cu arcul de revenire și contactele COM, NO și NC. Prin bobină trece curent, apar liniile câmpului magnetic prin miez, armătură și jug, armătura este atrasă în jos, iar contactul mobil părăsește NC și atinge NO, ceea ce aprinde un bec. Apoi curentul se oprește și arcul trage armătura înapoi pe NC.",
    spring: "arc de revenire",
    armature: "armătură",
    yoke: "jug",
    core: "miez de fier",
    coil: "bobină",
    nc: "contact NC",
    com: "lamela COM",
    no: "contact NO",
    lamp: "bec pe NO",
    coilI: "bobină",
    stateNC: "COM atinge NC",
    stateNO: "COM atinge NO",
    steps: [
      "Un releu mic de 5 V, așa cum îl cumperi: un cub de plastic de circa 19 × 15 × 15 mm cu 5 pini, pe care scrie tensiunea bobinei și curentul contactelor, 10 A la 250 V c.a.",
      "Cu capacul făcut transparent, vezi un electromagnet în stânga și un set de contacte în dreapta, pe aceeași bază de plastic.",
      "Bobina este din sârmă de cupru emailată, înfășurată pe o carcasă de plastic în jurul unui miez de fier moale; un jug de fier în formă de L urcă de la baza miezului până la articulație.",
      "O armătură de fier articulată stă la mai puțin de 1 mm deasupra miezului; arcul de revenire o ține sus, așa că lamela COM se sprijină pe contactul NC.",
      "5 V pe pinii A1 și A2 trimit 5 / 70 = 71 mA prin bobină.",
      "Curentul magnetizează fierul: câmpul urcă prin miez, trece prin întrefier, de-a lungul armăturii și coboară înapoi prin jug.",
      "Câmpul atrage armătura în 5 până la 10 ms: lamela părăsește NC, apasă pe NO, iar becul legat la NO se aprinde.",
      "Curentul se oprește, câmpul dispare, iar arcul trage armătura înapoi: COM revine pe NC și becul se stinge.",
    ],
  },
};

const IRON = "#8b95a8";
const COPPER = "#c27c4a";
const BRONZE = "#d4a373";
const SILVER = "#e5e7eb";
const PIN = "#cbd5e1";

// The hinge of the armature, in absolute coordinates. The armature group is drawn relative to it.
const HX = 220;
const HY = 112;
const PULL_DEG = 7;

// Current path through the coil: up from pin A1, across the winding turn by turn, then down to pin A2.
const COIL_PATH: Pt[] = (() => {
  const pts: Pt[] = [[262, 330], [262, 256]];
  let left = true;
  for (let y = 250; y >= 146; y -= 13) {
    pts.push([left ? 248 : 342, y]);
    left = !left;
  }
  pts.push([352, 146], [352, 266], [328, 266], [328, 330]);
  return pts;
})();

function springPath(x: number, y0: number, y1: number) {
  const n = 8;
  const h = (y1 - y0) / n;
  let d = `M${x},${y0}`;
  for (let i = 0; i < n; i++) d += ` L${x + (i % 2 ? -6 : 6)},${y0 + h * (i + 0.5)}`;
  return `${d} L${x},${y1}`;
}

type LabelProps = { show: boolean; text: string; tx: number; ty: number; px: number; py: number; anchor?: "start" | "end" | "middle"; lx?: number; ly?: number };

function Label({ show, text, tx, ty, px, py, anchor = "end", lx, ly }: LabelProps) {
  const sx = lx ?? (anchor === "end" ? tx + 4 : anchor === "start" ? tx - 4 : tx);
  const sy = ly ?? ty - 4;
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

export function RelayInsideAnimDiagram() {
  const x = useText(TXT);
  const steps: AnimStep[] = x.steps.map((label, i) => ({ label, ms: i === 0 ? 3000 : 3400 }));
  return (
    <AnimatedDiagram title={x.title} steps={steps} ariaLabel={x.aria} caption={x.caption}>
      {(s) => {
        const open = s >= 1;
        const energised = s >= 4 && s <= 6;
        const field = s === 5 || s === 6;
        const pulled = s === 6;
        const angle = pulled ? PULL_DEG : 0;
        return (
          <svg viewBox="0 0 800 360" className="mx-auto h-auto w-full max-w-4xl">
            {/* base and pins */}
            <rect x={170} y={288} width={460} height={14} rx={2} fill="currentColor" fillOpacity={0.2} stroke="currentColor" strokeWidth={1.5} />
            {[190, 262, 328, 550, 590].map((px) => (
              <rect key={px} x={px - 3} y={302} width={6} height={28} fill={PIN} stroke="currentColor" strokeWidth={1} />
            ))}
            <g fontSize={12} fill="currentColor" textAnchor="middle" opacity={0.85}>
              <text x={190} y={347}>COM</text>
              <text x={262} y={347}>A1</text>
              <text x={328} y={347}>A2</text>
              <text x={550} y={347}>NO</text>
              <text x={590} y={347}>NC</text>
            </g>

            {/* inside: everything fades in when the cover turns transparent */}
            <g opacity={open ? 1 : 0}>
              {/* terminal strips */}
              <path d="M500,97 V80 H590 V302" fill="none" stroke={BRONZE} strokeWidth={5} strokeLinejoin="round" />
              <path d="M498,162 V185 H550 V302" fill="none" stroke={BRONZE} strokeWidth={5} strokeLinejoin="round" />
              <path d="M214,274 H190 V302" fill="none" stroke={BRONZE} strokeWidth={5} strokeLinejoin="round" />
              <path d="M262,264 V302 M328,264 V302" fill="none" stroke={COPPER} strokeWidth={2} />
              {/* fixed contacts */}
              <rect x={492} y={97} width={16} height={8} rx={2} fill={SILVER} stroke="currentColor" strokeWidth={1} />
              <rect x={490} y={153} width={16} height={8} rx={2} fill={SILVER} stroke="currentColor" strokeWidth={1} />

              {/* yoke with the spring bracket, and the core */}
              <path d="M214,52 H270 V58 H226 V268 H310 V280 H214 Z" fill={IRON} stroke="currentColor" strokeWidth={1.2} />
              <rect x={280} y={126} width={30} height={142} fill={IRON} stroke="currentColor" strokeWidth={1.2} />

              {/* bobbin and winding */}
              <rect x={242} y={133} width={106} height={6} fill="currentColor" fillOpacity={0.3} />
              <rect x={242} y={258} width={106} height={6} fill="currentColor" fillOpacity={0.3} />
              {[248, 310].map((wx) => (
                <g key={wx}>
                  <rect x={wx} y={139} width={32} height={119} fill={COPPER} stroke={energised ? "#fbbf24" : "currentColor"} strokeWidth={energised ? 2.5 : 1} />
                  {Array.from({ length: 16 }, (_, i) => (
                    <line key={i} x1={wx} x2={wx + 32} y1={143 + i * 7} y2={143 + i * 7} stroke="#7c3f1d" strokeWidth={1} opacity={0.6} />
                  ))}
                </g>
              ))}

              {/* magnetic field loop: core, gap, armature, yoke */}
              <g opacity={field ? 1 : 0} stroke="#7c5cff" strokeWidth={2.5} fill="none" strokeDasharray="7 5">
                <path d="M295,250 V116 H220 V274 H295" />
                <path d="M302,236 V122 H232 V262 H302" opacity={0.6} />
              </g>
              <g opacity={field ? 1 : 0} fill="#7c5cff">
                <path d="M295,172 l-6,10 h12 z" />
                <path d="M252,116 l10,-6 v12 z" />
                <path d="M220,196 l-6,-10 h12 z" />
                <path d="M262,274 l-10,-6 v12 z" />
              </g>

              {/* return spring: it stretches when the armature is pulled down */}
              <g style={{ transform: `scaleY(${pulled ? 1.1 : 1})`, transformOrigin: "50% 0%" }}>
                <path d={springPath(260, 58, 106)} fill="none" stroke="#34d399" strokeWidth={2} strokeLinejoin="round" />
              </g>

              {/* armature and moving blade, turning about the hinge */}
              <g transform={`translate(${HX},${HY})`}>
                <g style={{ transform: `rotate(${angle}deg)`, transformOrigin: "0px 40px" }}>
                  <rect x={0} y={-40} width={1} height={80} fill="none" />
                  <rect x={0} y={-6} width={140} height={10} rx={2} fill={IRON} stroke="currentColor" strokeWidth={1.2} />
                  <rect x={120} y={-1} width={180} height={3} fill={BRONZE} stroke="currentColor" strokeWidth={0.6} />
                  <circle cx={130} cy={0} r={3} fill={SILVER} stroke="currentColor" strokeWidth={0.8} />
                  <rect x={272} y={-7} width={16} height={6} rx={2} fill={SILVER} stroke="currentColor" strokeWidth={1} />
                  <rect x={272} y={2} width={16} height={6} rx={2} fill={SILVER} stroke="currentColor" strokeWidth={1} />
                </g>
              </g>
              <circle cx={HX} cy={HY} r={3.5} fill="currentColor" />

              <g opacity={energised ? 1 : 0}>
                <FlowLayer flows={[{ points: COIL_PATH, speed: energised ? 70 : 0, color: "#fbbf24", spacing: 30, r: 3 }]} />
              </g>
            </g>

            {/* the cover: solid blue at first, then almost clear */}
            <rect x={170} y={30} width={460} height={258} rx={6} fill="#2563eb" fillOpacity={open ? 0.05 : 0.92} stroke="currentColor" strokeWidth={1.5} />
            <g opacity={open ? 0 : 1} fill="#ffffff" textAnchor="middle">
              <text x={400} y={120} fontSize={22} fontWeight={700}>SRD-05VDC-SL-C</text>
              <text x={400} y={160} fontSize={16}>10A 250VAC  10A 30VDC</text>
              <text x={400} y={190} fontSize={16}>10A 125VAC  10A 28VDC</text>
            </g>

            {/* leader labels */}
            <Label show={s >= 3} text={x.spring} tx={160} ty={64} px={256} py={78} />
            <Label show={s >= 3} text={x.armature} tx={160} ty={104} px={244} py={109} />
            <Label show={s >= 2} text={x.coil} tx={160} ty={160} px={252} py={165} />
            <Label show={s >= 2} text={x.yoke} tx={160} ty={204} px={220} py={204} />
            <Label show={s >= 2} text={x.core} tx={160} ty={244} px={292} py={240} />
            <Label show={s >= 3} text={x.nc} tx={640} ty={96} px={509} py={100} anchor="start" />
            <Label show={s >= 3} text={x.com} tx={640} ty={128} px={pulled ? 511 : 514} py={pulled ? 148 : 112} anchor="start" />
            <Label show={s >= 3} text={x.no} tx={640} ty={166} px={507} py={158} anchor="start" />

            {/* coil current, lamp on NO and contact state */}
            <g opacity={s >= 4 ? 1 : 0} fontSize={13} fill="currentColor" textAnchor="middle">
              <text x={710} y={212} fontWeight={700}>
                {x.coilI}: {energised ? "71 mA" : "0 mA"}
              </text>
              <circle cx={710} cy={250} r={18} fill="#fbbf24" fillOpacity={pulled ? 0.95 : 0.08} stroke="currentColor" strokeWidth={1.5} />
              <path d="M698,262 L722,238 M698,238 L722,262" stroke="currentColor" strokeWidth={1.2} opacity={0.6} />
              <g opacity={pulled ? 1 : 0} stroke="#fbbf24" strokeWidth={2}>
                <path d="M710,222 v-8 M738,250 h8 M682,250 h-8 M730,230 l6,-6 M690,230 l-6,-6" />
              </g>
              <text x={710} y={290}>{x.lamp}</text>
              <text x={710} y={316} fontWeight={700} fill={pulled ? "#34d399" : "currentColor"}>
                {pulled ? x.stateNO : x.stateNC}
              </text>
            </g>
          </svg>
        );
      }}
    </AnimatedDiagram>
  );
}
