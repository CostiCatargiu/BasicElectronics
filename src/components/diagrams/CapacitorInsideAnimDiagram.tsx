"use client";

import { AnimatedDiagram, type AnimStep } from "./anim/AnimatedDiagram";
import { useText } from "@/i18n/client";
import { Arrow, Battery, Wire } from "../circuit/parts";
import { FlowLayer, type Pt } from "../circuit/flow";

const TXT = {
  en: {
    title: "Inside a capacitor",
    caption: "The same idea three times: two conductors, a thin insulator between them, and charge that gathers on the conductors.",
    aria: "Animation of the inside of capacitors. Two metal plates with an air gap are connected to a 9 V battery: charge flows, plus charges gather on one plate and minus charges on the other, and an electric field fills the gap. A ceramic slides into the gap and its molecules turn against the field, so the plates hold far more charge. Then a multilayer ceramic chip capacitor is cut open to show its stack of interleaved nickel electrodes, each gap a small capacitor. Last, an aluminium electrolytic capacitor: its can and sleeve, the roll of anode foil, electrolyte-soaked paper and cathode foil, a magnified view of the etched anode with its oxide layer, and the vent that opens when gas builds up.",
    plate: "metal plate",
    area: "A = 1 cm²",
    gap: "d = 0.1 mm",
    air: "air",
    ceramic: "ceramic, εr ≈ 1000",
    c: ["C = 8.9 pF", "C = 8.9 pF", "C = 8.9 pF", "C = 8.9 nF"],
    q: ["Q = 0", "Q = 40 pC", "Q = 80 pC", "Q = 80 nC"],
    mlcc: "MLCC, size 1206: 3.2 × 1.6 mm",
    electrodes: "nickel electrodes",
    bto: "barium titanate ceramic",
    mterm: "terminations: copper, nickel, tin",
    stripe: "stripe: − lead",
    can: "aluminium can, plastic sleeve",
    plusLead: "+ lead, longer",
    vent: "vent",
    marking: "1000 µF 16 V",
    paper: "paper soaked in electrolyte",
    anode: "anode foil (+), etched aluminium",
    cathode: "cathode foil (−), aluminium",
    oxide: "aluminium oxide layer",
    zoomTitle: "oxide, the dielectric: about 1.4 nm per volt",
    electrolyte: "liquid electrolyte: the second plate (−)",
    alu: "etched aluminium anode (+)",
    steps: [
      "Two metal plates, 1 cm² each, face each other 0.1 mm apart with air between them: C = εA/d = 8.9 pF.",
      "Connect 9 V: the battery pulls electrons off the top plate and pushes the same number onto the bottom one, so +Q and −Q gather.",
      "The current stops once the plates reach 9 V, and an electric field of 90 kV/m now fills the gap and holds the energy.",
      "A ceramic fills the gap: its molecules turn against the field, so at the same 9 V the plates hold about 1000 times more charge.",
      "A multilayer ceramic capacitor (MLCC) packs this idea into a chip: a 1206 part is 3.2 × 1.6 mm, with a ceramic body and metal ends.",
      "Cut open, it is a stack of nickel electrodes in barium titanate ceramic, joined in turn to the left end and to the right end.",
      "Every gap between two electrodes is a capacitor and all are in parallel: 400 layers 2 µm thick give about 10 µF.",
      "An aluminium electrolytic sits in an aluminium can with a plastic sleeve: the stripe marks the − lead, and the + lead is longer.",
      "Inside is a roll: an anode foil, paper soaked in a liquid electrolyte and a cathode foil, wound together and pushed into the can.",
      "The anode is etched rough, with up to 200 times more surface, and coated with oxide: the oxide is the dielectric and the electrolyte is the second plate.",
      "Reversed or overheated, the oxide breaks down and gas builds up: the scored vent on top splits open before the can bursts.",
    ],
  },
  ro: {
    title: "În interiorul unui condensator",
    caption: "Aceeași idee de trei ori: două conductoare, un izolator subțire între ele și sarcină care se adună pe conductoare.",
    aria: "Animație cu interiorul condensatoarelor. Două armături metalice cu aer între ele sunt legate la o baterie de 9 V: trece sarcină, sarcinile plus se adună pe o armătură și cele minus pe cealaltă, iar un câmp electric umple spațiul dintre ele. O ceramică intră între armături și moleculele ei se rotesc împotriva câmpului, așa că armăturile țin mult mai multă sarcină. Apoi un condensator ceramic multistrat este secționat și arată teancul de electrozi de nichel întrepătrunși, fiecare interval fiind un mic condensator. La final, un condensator electrolitic cu aluminiu: carcasa și învelișul, rola de folie anodică, hârtie îmbibată cu electrolit și folie catodică, o vedere mărită a anodului corodat cu stratul de oxid și supapa care se deschide când se strânge gaz.",
    plate: "armătură metalică",
    area: "A = 1 cm²",
    gap: "d = 0,1 mm",
    air: "aer",
    ceramic: "ceramică, εr ≈ 1000",
    c: ["C = 8,9 pF", "C = 8,9 pF", "C = 8,9 pF", "C = 8,9 nF"],
    q: ["Q = 0", "Q = 40 pC", "Q = 80 pC", "Q = 80 nC"],
    mlcc: "MLCC, mărimea 1206: 3,2 × 1,6 mm",
    electrodes: "electrozi de nichel",
    bto: "ceramică de titanat de bariu",
    mterm: "terminații: cupru, nichel, staniu",
    stripe: "dunga: terminalul −",
    can: "carcasă de aluminiu, înveliș de plastic",
    plusLead: "terminalul +, mai lung",
    vent: "supapă",
    marking: "1000 µF 16 V",
    paper: "hârtie îmbibată cu electrolit",
    anode: "folie anodică (+), aluminiu corodat",
    cathode: "folie catodică (−), aluminiu",
    oxide: "strat de oxid de aluminiu",
    zoomTitle: "oxidul, dielectricul: circa 1,4 nm pe volt",
    electrolyte: "electrolit lichid: a doua armătură (−)",
    alu: "anod de aluminiu corodat (+)",
    steps: [
      "Două armături metalice de câte 1 cm² stau față în față la 0,1 mm, cu aer între ele: C = εA/d = 8,9 pF.",
      "Legi 9 V: bateria trage electroni de pe armătura de sus și împinge tot atâția pe cea de jos, deci se adună +Q și −Q.",
      "Curentul se oprește când armăturile ajung la 9 V, iar un câmp electric de 90 kV/m umple spațiul dintre ele și ține energia.",
      "O ceramică umple spațiul: moleculele ei se rotesc împotriva câmpului, deci la aceiași 9 V armăturile țin de circa 1000 de ori mai multă sarcină.",
      "Un condensator ceramic multistrat (MLCC) pune ideea într-un cip: o piesă 1206 are 3,2 × 1,6 mm, corp ceramic și capete metalice.",
      "Secționat, este un teanc de electrozi de nichel în ceramică de titanat de bariu, legați pe rând la capătul din stânga și la cel din dreapta.",
      "Fiecare interval dintre doi electrozi este un condensator și toate sunt în paralel: 400 de straturi groase de 2 µm dau circa 10 µF.",
      "Un electrolitic cu aluminiu stă într-o carcasă de aluminiu cu înveliș de plastic: dunga marchează terminalul −, iar terminalul + este mai lung.",
      "Înăuntru este o rolă: o folie anodică, hârtie îmbibată cu electrolit lichid și o folie catodică, înfășurate împreună și împinse în carcasă.",
      "Anodul este corodat ca să fie rugos, cu o suprafață de până la 200 de ori mai mare, și acoperit cu oxid: oxidul este dielectricul, iar electrolitul este a doua armătură.",
      "Montat invers sau supraîncălzit, oxidul cedează și se strânge gaz: supapa crestată de pe capac se deschide înainte să se spargă carcasa.",
    ],
  },
};

const METAL = "#b8bec6";
const PINK = "#f472b6";
const CYAN = "#22d3ee";
const VIOLET = "#7c5cff";
const DARK = "#1f2937";

// Part 1: parallel plates. Top plate y 100..112, bottom plate y 228..240, x 250..550.
const TOP_WIRE: Pt[] = [
  [110, 130],
  [110, 60],
  [400, 60],
  [400, 100],
];
const BOT_WIRE: Pt[] = [
  [400, 240],
  [400, 300],
  [110, 300],
  [110, 210],
];
const SIGN_X = [268, 306, 344, 382, 420, 458, 496, 534];
const FIELD_X = [287, 325, 363, 401, 439, 477, 515];
const DIPOLES = [306, 344, 382, 420, 458, 496].flatMap((dx, i) => [
  { x: dx, y: 152, a: [20, 160, 250, 310, 75, 200][i] },
  { x: dx, y: 190, a: [130, 340, 45, 280, 225, 15][i] },
]);

// Part 2: MLCC. Body x 200..600, y 110..250. Seven electrodes.
const EL_Y = [0, 1, 2, 3, 4, 5, 6].map((i) => 126 + i * 18);

// Part 3: aluminium electrolytic, etched anode tunnels in the magnified view.
const TUNNELS = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((j) => 320 + j * 50);
const SURFACE = `M300,130 ${TUNNELS.map((t) => `H${t} V250 H${t + 16} V130`).join(" ")} H780`;

function Leader({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth={1} opacity={0.6} />;
}

export function CapacitorInsideAnimDiagram() {
  const x = useText(TXT);
  const steps: AnimStep[] = x.steps.map((label, i) => ({ label, ms: i === 0 ? 3200 : 4200 }));
  return (
    <AnimatedDiagram title={x.title} steps={steps} ariaLabel={x.aria} caption={x.caption}>
      {(s) => {
        const plates = s <= 3;
        const charged = s >= 1 && s <= 3;
        const charging = s === 1;
        const field = s >= 2 && s <= 3;
        const ceramic = s === 3;
        const mlcc = s >= 4 && s <= 6;
        const cutOpen = s >= 5;
        const polar = s === 6;
        const elyt = s >= 7;
        const unrolled = s === 8 || s === 9;
        const vented = s === 10;
        return (
          <svg viewBox="0 0 800 360" className="mx-auto h-auto w-full max-w-4xl">
            {/* ---------- 1. two plates and a dielectric ---------- */}
            <g opacity={plates ? 1 : 0}>
              <Wire points={TOP_WIRE} />
              <Wire points={BOT_WIRE} />
              <Battery a={[110, 210]} b={[110, 130]} label="9 V" labelSide="left" />
              <g opacity={charging ? 1 : 0}>
                <FlowLayer
                  flows={[
                    { points: TOP_WIRE, speed: charging ? 80 : 0, spacing: 24 },
                    { points: BOT_WIRE, speed: charging ? 80 : 0, spacing: 24 },
                  ]}
                />
              </g>

              {/* the ceramic that fills the gap, with its molecules as small dipoles */}
              <g opacity={ceramic ? 1 : 0} style={{ transform: `translateY(${ceramic ? 0 : 12}px)` }}>
                <rect x={250} y={112} width={300} height={116} fill="#d8c8a8" opacity={0.85} />
                {DIPOLES.map((d, i) => (
                  <g key={i} transform={`translate(${d.x},${d.y})`}>
                    <g
                      style={{
                        transform: `rotate(${ceramic ? 90 : d.a}deg)`,
                        transformOrigin: "center",
                        transitionDelay: ceramic ? "500ms" : "0ms",
                      }}
                    >
                      <rect x={-11} y={-5} width={11} height={10} rx={4} fill={CYAN} />
                      <rect x={0} y={-5} width={11} height={10} rx={4} fill={PINK} />
                    </g>
                  </g>
                ))}
              </g>

              {/* electric field from + to − */}
              <g opacity={field ? 1 : 0}>
                {FIELD_X.map((fx) => (
                  <Arrow key={fx} from={[fx, 134]} to={[fx, 208]} color={VIOLET} width={2} />
                ))}
              </g>

              {/* plates and their charge */}
              <rect x={250} y={100} width={300} height={12} rx={2} fill={METAL} stroke="currentColor" strokeOpacity={0.5} />
              <rect x={250} y={228} width={300} height={12} rx={2} fill={METAL} stroke="currentColor" strokeOpacity={0.5} />
              <g fontSize={18} fontWeight={800} textAnchor="middle">
                {SIGN_X.map((sx, i) => (
                  <g key={sx} opacity={charged && (s >= 2 || i % 2 === 0) ? 1 : 0}>
                    <text x={sx} y={128} fill={PINK}>+</text>
                    <text x={sx} y={224} fill={CYAN}>−</text>
                  </g>
                ))}
              </g>

              <g fontSize={13} fill="currentColor">
                <text x={562} y={110}>{x.plate}</text>
                <text x={562} y={238}>{x.plate}</text>
                <text x={470} y={92}>{x.area}</text>
                <line x1={572} y1={124} x2={572} y2={216} stroke="currentColor" strokeWidth={1.2} />
                <line x1={566} y1={124} x2={578} y2={124} stroke="currentColor" strokeWidth={1.2} />
                <line x1={566} y1={216} x2={578} y2={216} stroke="currentColor" strokeWidth={1.2} />
                <text x={584} y={166}>{x.gap}</text>
                <text x={584} y={184} opacity={0.8}>{ceramic ? x.ceramic : x.air}</text>
              </g>
              <g fontSize={15} fontWeight={700} fill="currentColor">
                <rect x={612} y={262} width={168} height={62} rx={8} fill="none" stroke={CYAN} strokeWidth={2} />
                <text x={628} y={288}>{x.c[Math.min(s, 3)]}</text>
                <text x={628} y={312}>{x.q[Math.min(s, 3)]}</text>
              </g>
            </g>

            {/* ---------- 2. multilayer ceramic chip ---------- */}
            <g opacity={mlcc ? 1 : 0}>
              <text x={400} y={60} fontSize={14} fontWeight={700} fill="currentColor" textAnchor="middle">{x.mlcc}</text>
              <rect x={200} y={110} width={400} height={140} rx={6} fill={cutOpen ? "#eadfca" : "#c8a97e"} stroke="currentColor" strokeOpacity={0.4} />
              {EL_Y.map((ey, i) => {
                const left = i % 2 === 0;
                return (
                  <line
                    key={ey}
                    x1={left ? 240 : 280}
                    y1={ey}
                    x2={left ? 520 : 560}
                    y2={ey}
                    stroke={polar ? (left ? PINK : CYAN) : "#8b95a8"}
                    strokeWidth={5}
                    strokeLinecap="round"
                    opacity={cutOpen ? 1 : 0}
                  />
                );
              })}
              <g opacity={polar ? 1 : 0}>
                {EL_Y.slice(0, -1).map((ey, i) =>
                  [330, 400, 470].map((fx) => (
                    <Arrow key={`${i}-${fx}`} from={i % 2 === 0 ? [fx, ey + 4] : [fx, ey + 14]} to={i % 2 === 0 ? [fx, ey + 14] : [fx, ey + 4]} color={VIOLET} width={1.6} />
                  )),
                )}
                <text x={225} y={96} fontSize={20} fontWeight={800} fill={PINK} textAnchor="middle">+</text>
                <text x={575} y={96} fontSize={20} fontWeight={800} fill={CYAN} textAnchor="middle">−</text>
              </g>
              {[
                { x0: 196, x1: 254 },
                { x0: 546, x1: 604 },
              ].map(({ x0, x1 }) => (
                <g key={x0}>
                  <rect x={x0} y={106} width={x1 - x0} height={148} rx={8} fill="#cfd4da" stroke="currentColor" strokeOpacity={0.4} />
                  <rect x={x0 + 5} y={111} width={x1 - x0 - 10} height={138} rx={6} fill="#9ca3af" opacity={cutOpen ? 1 : 0} />
                  <rect x={x0 + 10} y={116} width={x1 - x0 - 20} height={128} rx={4} fill="#c27c4a" opacity={cutOpen ? 1 : 0} />
                </g>
              ))}
              <g opacity={cutOpen ? 1 : 0} fontSize={13} fill="currentColor">
                <text x={400} y={86} textAnchor="middle">{x.electrodes}</text>
                <Leader x1={400} y1={90} x2={400} y2={122} />
                <text x={400} y={292} textAnchor="middle">{x.bto}</text>
                <Leader x1={400} y1={280} x2={400} y2={244} />
                <text x={40} y={300}>{x.mterm}</text>
                <Leader x1={120} y1={288} x2={210} y2={248} />
              </g>
            </g>

            {/* ---------- 3. aluminium electrolytic ---------- */}
            <g opacity={elyt ? 1 : 0}>
              {/* the can, side view; it moves aside while we look inside */}
              <g style={{ transform: `translateX(${unrolled ? -200 : 0}px)` }}>
                {/* the roll inside */}
                <g opacity={unrolled ? 1 : 0}>
                  <rect x={345} y={92} width={110} height={190} fill="#e7dcc0" />
                  {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => (
                    <line key={k} x1={345 + 11 * k + 5} y1={92} x2={345 + 11 * k + 5} y2={282} stroke={k % 2 ? "#9ca3af" : "#cbd5e1"} strokeWidth={3} />
                  ))}
                </g>
                <rect x={330} y={72} width={140} height={14} rx={4} fill="#d1d5db" stroke="currentColor" strokeOpacity={0.4} />
                <g opacity={unrolled ? 0.15 : 1}>
                  <rect x={330} y={82} width={140} height={208} rx={6} fill="#1f2a44" stroke="currentColor" strokeOpacity={0.4} />
                  <rect x={438} y={82} width={26} height={208} fill="#cbd5e1" />
                  {[120, 160, 200, 240].map((sy) => (
                    <text key={sy} x={451} y={sy} fontSize={18} fontWeight={800} fill="#1f2a44" textAnchor="middle">−</text>
                  ))}
                  <text x={392} y={186} fontSize={14} fill="#e5e7eb" textAnchor="middle" style={{ transform: "rotate(-90deg)", transformOrigin: "center" }}>{x.marking}</text>
                </g>
                <rect x={340} y={290} width={120} height={12} rx={3} fill="#374151" />
                <line x1={372} y1={302} x2={372} y2={352} stroke="#c4c8ce" strokeWidth={4} />
                <line x1={428} y1={302} x2={428} y2={336} stroke="#c4c8ce" strokeWidth={4} />
                {/* gas escaping through the open vent */}
                <g opacity={vented ? 0.75 : 0} style={{ transform: `translateY(${vented ? -12 : 0}px)` }} fill="#9ca3af">
                  <circle cx={400} cy={52} r={12} />
                  <circle cx={382} cy={34} r={9} />
                  <circle cx={420} cy={30} r={10} />
                </g>
              </g>
              <g opacity={s === 7 ? 1 : 0} fontSize={13} fill="currentColor">
                <text x={490} y={144}>{x.stripe}</text>
                <Leader x1={486} y1={140} x2={464} y2={140} />
                <text x={490} y={232}>{x.can}</text>
                <Leader x1={486} y1={228} x2={470} y2={228} />
                <text x={360} y={346} textAnchor="end">{x.plusLead}</text>
              </g>

              {/* top view with the scored vent */}
              <g opacity={s === 7 || vented ? 1 : 0}>
                <text x={680} y={66} fontSize={13} fill="currentColor" textAnchor="middle">{x.vent}</text>
                <circle cx={680} cy={130} r={50} fill="#d1d5db" stroke="currentColor" strokeOpacity={0.4} />
                <path d="M670,100 V160 M670,130 L702,104 M670,130 L702,156" fill="none" stroke={vented ? DARK : "#6b7280"} strokeWidth={vented ? 7 : 2} strokeLinecap="round" />
              </g>

              {/* the roll unrolled into its layers */}
              <g opacity={s === 8 ? 1 : 0} style={{ transform: `translateX(${s === 8 ? 0 : -30}px)` }}>
                <path d="M255,92 L330,120 L330,230 L255,282 Z" fill="#e7dcc0" opacity={0.5} />
                <rect x={330} y={120} width={440} height={24} fill="#e7dcc0" />
                <rect x={330} y={120} width={440} height={24} fill="#60a5fa" opacity={0.25} />
                <rect x={330} y={148} width={440} height={4} fill="#a5f3fc" />
                <rect x={330} y={152} width={440} height={24} fill="#cbd5e1" />
                <rect x={330} y={176} width={440} height={4} fill="#a5f3fc" />
                <rect x={330} y={184} width={440} height={24} fill="#e7dcc0" />
                <rect x={330} y={184} width={440} height={24} fill="#60a5fa" opacity={0.25} />
                <rect x={330} y={212} width={440} height={20} fill="#9ca3af" />
                <g fontSize={13} fill={DARK}>
                  <text x={344} y={137}>{x.paper}</text>
                  <text x={344} y={169}>{x.anode}</text>
                  <text x={344} y={201}>{x.paper}</text>
                  <text x={344} y={227}>{x.cathode}</text>
                </g>
                <text x={770} y={100} fontSize={13} fill="currentColor" textAnchor="end">{x.oxide}</text>
                <Leader x1={720} y1={104} x2={720} y2={148} />
              </g>

              {/* magnified anode surface */}
              <g opacity={s === 9 ? 1 : 0}>
                <text x={540} y={56} fontSize={13} fontWeight={700} fill="currentColor" textAnchor="middle">{x.zoomTitle}</text>
                <Leader x1={690} y1={62} x2={690} y2={128} />
                <rect x={300} y={70} width={480} height={240} fill="#60a5fa" opacity={0.3} />
                <path d={`${SURFACE} V310 H300 Z`} fill={METAL} />
                <path d={SURFACE} fill="none" stroke="#0e7490" strokeWidth={7} />
                <path d={SURFACE} fill="none" stroke="#a5f3fc" strokeWidth={4} />
                <rect x={300} y={70} width={480} height={240} fill="none" stroke="currentColor" strokeOpacity={0.5} />
                <g fontSize={16} fontWeight={800} textAnchor="middle">
                  {TUNNELS.map((t) => (
                    <g key={t}>
                      <text x={t + 8} y={200} fill="#0e7490">−</text>
                      <text x={t + 33} y={200} fill="#be185d">+</text>
                      <text x={t + 33} y={122} fill="#0e7490">−</text>
                    </g>
                  ))}
                </g>
                <text x={500} y={92} fontSize={13} fill="currentColor" textAnchor="middle">{x.electrolyte}</text>
                <text x={540} y={292} fontSize={13} fill={DARK} textAnchor="middle">{x.alu}</text>
              </g>
            </g>
          </svg>
        );
      }}
    </AnimatedDiagram>
  );
}
