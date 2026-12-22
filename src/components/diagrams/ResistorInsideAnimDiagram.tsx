"use client";

import { AnimatedDiagram, type AnimStep } from "./anim/AnimatedDiagram";
import { useText } from "@/i18n/client";
import { FlowLayer, type Pt } from "../circuit/flow";

const TXT = {
  en: {
    title: "Inside a film resistor",
    caption: "A through-hole film resistor and an SMD thick-film chip. The film and the cut in it set the resistance.",
    aria: "Animation of a film resistor opening up. The coloured lacquer turns transparent and shows a ceramic rod coated with a thin film, two metal end caps and the leads. Current first crosses the film as a wide tube, then a laser cuts a spiral groove and the current winds round the rod along a long, narrow strip, so the resistance rises. The film heats up. A metal film version follows, then the cross-section and the top view of an SMD thick-film chip resistor with its laser trim cut.",
    lacquer: "lacquer",
    cap: "end cap",
    lead: "tinned copper lead",
    carbon: "carbon film",
    metal: "nickel-chromium film",
    rod: "ceramic rod (aluminium oxide)",
    film: "film",
    section: "cross-section",
    laser: "laser",
    heat: "heat",
    chip: "SMD chip, 1.6 × 0.8 mm",
    substrate: "alumina substrate",
    thick: "thick film: ruthenium oxide + glass",
    coat: "glass and protective coat",
    term: "terminations: silver, nickel, tin",
    top: "top view, coat removed",
    cut: "laser trim cut",
    rLow: "R = 15 Ω",
    rHigh: "R = 1.00 kΩ",
    steps: [
      "As you buy it: a body about 6 mm long, two tinned copper leads, and the bands brown, black, red, gold: 1 kΩ ±5 %.",
      "The lacquer turns see-through: inside are a ceramic rod covered by a thin film, and two metal caps pressed on its ends.",
      "Each part has one job: the ceramic insulates and carries the heat away, the film conducts, the caps join the film to the leads.",
      "Before trimming, the current crosses the film as a short, wide tube, 5 mm long and 7.2 mm round, so the resistance is low.",
      "A laser cuts a 0.2 mm spiral groove through the film while a meter reads R, and it stops when R reaches 1 kΩ.",
      "Now the current winds 5 times round the rod along a strip 36 mm long and 0.8 mm wide: 7 times longer, 9 times narrower, 65 times the resistance.",
      "All the power turns into heat in the film: 5 V across 1 kΩ gives 5 mA and 25 mW, a tenth of the 0.25 W rating.",
      "A metal film resistor is built the same way with a nickel-chromium film only 10 to 100 nm thick: blue body, five bands, ±1 %.",
      "An SMD chip resistor prints a thick film of ruthenium oxide and glass on an alumina block, and covers it with glass and a protective coat.",
      "Seen from above, a laser cuts an L-shaped notch into the printed film: the current must squeeze past it, and the cut stops at the target value.",
    ],
  },
  ro: {
    title: "În interiorul unui rezistor cu peliculă",
    caption: "Un rezistor cu peliculă cu terminale și un cip SMD cu peliculă groasă. Pelicula și tăietura din ea stabilesc rezistența.",
    aria: "Animație cu un rezistor cu peliculă care se deschide. Lacul colorat devine transparent și arată o tijă ceramică acoperită cu o peliculă subțire, două căpăcele metalice și terminalele. Curentul trece întâi prin peliculă ca printr-un tub lat, apoi un laser taie o canelură în spirală, iar curentul se înfășoară în jurul tijei pe o bandă lungă și îngustă, deci rezistența crește. Pelicula se încălzește. Urmează varianta cu peliculă metalică, apoi secțiunea și vederea de sus a unui rezistor SMD cu peliculă groasă, cu tăietura lui de ajustare.",
    lacquer: "lac",
    cap: "căpăcel",
    lead: "terminal de cupru cositorit",
    carbon: "peliculă de carbon",
    metal: "peliculă de nichel-crom",
    rod: "tijă ceramică (oxid de aluminiu)",
    film: "peliculă",
    section: "secțiune",
    laser: "laser",
    heat: "căldură",
    chip: "cip SMD, 1,6 × 0,8 mm",
    substrate: "substrat de alumină",
    thick: "peliculă groasă: oxid de ruteniu + sticlă",
    coat: "sticlă și strat de protecție",
    term: "terminații: argint, nichel, staniu",
    top: "vedere de sus, fără strat de protecție",
    cut: "tăietură laser de ajustare",
    rLow: "R = 15 Ω",
    rHigh: "R = 1,00 kΩ",
    steps: [
      "Așa îl cumperi: un corp lung de circa 6 mm, două terminale de cupru cositorit și inelele maro, negru, roșu, auriu: 1 kΩ ±5 %.",
      "Lacul devine transparent: înăuntru sunt o tijă ceramică acoperită cu o peliculă subțire și două căpăcele metalice presate pe capete.",
      "Fiecare parte are un rol: ceramica izolează și duce căldura, pelicula conduce, căpăcelele leagă pelicula de terminale.",
      "Înainte de ajustare, curentul trece prin peliculă ca printr-un tub scurt și lat, lung de 5 mm și cu circumferința de 7,2 mm, deci rezistența este mică.",
      "Un laser taie prin peliculă o canelură în spirală de 0,2 mm, în timp ce un aparat măsoară R, și se oprește când R ajunge la 1 kΩ.",
      "Acum curentul ocolește tija de 5 ori pe o bandă lungă de 36 mm și lată de 0,8 mm: de 7 ori mai lungă, de 9 ori mai îngustă, de 65 de ori rezistența.",
      "Toată puterea devine căldură în peliculă: 5 V pe 1 kΩ dau 5 mA și 25 mW, o zecime din puterea nominală de 0,25 W.",
      "Un rezistor cu peliculă metalică este construit la fel, cu o peliculă de nichel-crom groasă de doar 10 până la 100 nm: corp albastru, cinci inele, ±1 %.",
      "Un rezistor SMD imprimă o peliculă groasă de oxid de ruteniu și sticlă pe un bloc de alumină și o acoperă cu sticlă și un strat de protecție.",
      "Văzut de sus, un laser taie în pelicula imprimată o crestătură în formă de L: curentul trebuie să o ocolească, iar tăierea se oprește la valoarea dorită.",
    ],
  },
};

const CERAMIC = "#d8c8a8";
const TAN = "#d9b98a";
const BLUE = "#5b8fd6";

// Spiral: 5 turns, pitch P, front half of each groove from (g, 106) to (g + P/2, 194).
const P = 47.2;
const G = [0, 1, 2, 3, 4].map((k) => 294 + k * P);
// Front half of each turn of the strip, top to bottom: the current runs down it, then round the back.
const STRIP: Pt[][] = [-1, 0, 1, 2, 3, 4].map((k) => {
  const x0 = 294 + k * P + P / 2;
  return [
    [x0, 106],
    [x0 + P / 2, 194],
  ];
});
const LANES: Pt[][] = [118, 134, 150, 166, 182].map((y) => [
  [274, y],
  [526, y],
]);
const LEADS: Pt[][] = [
  [
    [30, 150],
    [240, 150],
  ],
  [
    [560, 150],
    [770, 150],
  ],
];

// Band colours: carbon film 4 bands (1 kΩ ±5 %), metal film 5 bands (1 kΩ ±1 %).
const BANDS_C = ["#7c4a2a", "#1c1917", "#dc2626", "#1c1917", "#d4a017"];
const BANDS_M = ["#7c4a2a", "#1c1917", "#1c1917", "#7c4a2a", "#7c4a2a"];
const BAND_X = [238, 286, 322, 358, 532];

function Leader({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth={1} opacity={0.6} />;
}

export function ResistorInsideAnimDiagram() {
  const x = useText(TXT);
  const steps: AnimStep[] = x.steps.map((label, i) => ({ label, ms: i === 0 ? 2800 : 4200 }));
  return (
    <AnimatedDiagram title={x.title} steps={steps} ariaLabel={x.aria} caption={x.caption}>
      {(s) => {
        const axial = s <= 7;
        const metal = s === 7;
        const lacquer = s === 0 ? 1 : metal ? 0.4 : 0.1;
        const labels = s >= 2 && s <= 7;
        const cut = s >= 4 && s <= 7;
        const plain = s === 3;
        const spiral = s === 5 || s === 6;
        const leadFlow = s >= 3 && s <= 6;
        const heat = s === 6;
        const meterOn = s >= 3 && s <= 5;
        const r = s === 3 ? x.rLow : x.rHigh;
        const band = metal ? BANDS_M : BANDS_C;
        return (
          <svg viewBox="0 0 800 360" className="mx-auto h-auto w-full max-w-4xl">
            <defs>
              <linearGradient id="rin-film-c" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#2a2421" />
                <stop offset="0.35" stopColor="#6b5d55" />
                <stop offset="1" stopColor="#2a2421" />
              </linearGradient>
              <linearGradient id="rin-film-m" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#5b6470" />
                <stop offset="0.35" stopColor="#c3cad3" />
                <stop offset="1" stopColor="#5b6470" />
              </linearGradient>
              <linearGradient id="rin-cap" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#6b7280" />
                <stop offset="0.35" stopColor="#e5e7eb" />
                <stop offset="1" stopColor="#6b7280" />
              </linearGradient>
            </defs>

            {/* ---------- through-hole film resistor ---------- */}
            <g opacity={axial ? 1 : 0}>
              {/* leads */}
              {LEADS.map((l, i) => (
                <g key={i}>
                  <line x1={l[0][0]} y1={150} x2={l[1][0]} y2={150} stroke="currentColor" strokeWidth={8} strokeLinecap="round" opacity={0.35} />
                  <line x1={l[0][0]} y1={150} x2={l[1][0]} y2={150} stroke="#c4c8ce" strokeWidth={5} strokeLinecap="round" />
                </g>
              ))}

              {/* inside: film on a ceramic rod, end caps */}
              <rect x={250} y={108} width={300} height={84} fill={CERAMIC} />
              <rect x={262} y={106} width={276} height={88} fill="url(#rin-film-c)" />
              <rect x={262} y={106} width={276} height={88} fill="url(#rin-film-m)" opacity={metal ? 1 : 0} />
              {/* the spiral groove, cut down to the ceramic */}
              {G.map((g, k) => (
                <line
                  key={k}
                  x1={g}
                  y1={106}
                  x2={g + P / 2}
                  y2={194}
                  stroke={CERAMIC}
                  strokeWidth={9}
                  pathLength={1}
                  strokeDasharray="1 1"
                  strokeDashoffset={cut ? 0 : 1}
                  style={{ transitionDelay: cut ? `${k * 120}ms` : "0ms" }}
                />
              ))}
              {/* the film glows when it heats up */}
              <rect x={262} y={106} width={276} height={88} fill="#f97316" opacity={heat ? 0.3 : 0} />
              {[222, 528].map((cx) => (
                <rect key={cx} x={cx} y={98} width={50} height={104} rx={8} fill="url(#rin-cap)" stroke="currentColor" strokeOpacity={0.4} />
              ))}

              {/* current: a wide tube before the cut, the front of each turn after it */}
              <g opacity={plain ? 1 : 0}>
                <FlowLayer flows={LANES.map((points) => ({ points, speed: plain ? 70 : 0, spacing: 22, r: 3.5 }))} />
              </g>
              <g opacity={spiral ? 1 : 0}>
                <FlowLayer flows={STRIP.map((points) => ({ points, speed: spiral ? 24 : 0, spacing: 16, r: 3.5 }))} />
              </g>
              <g opacity={leadFlow ? 1 : 0}>
                <FlowLayer flows={LEADS.map((points) => ({ points, speed: leadFlow ? (plain ? 90 : 30) : 0, spacing: 24, r: 3.5 }))} />
              </g>

              {/* lacquer and colour bands on top */}
              <g opacity={lacquer}>
                <rect x={212} y={92} width={86} height={116} rx={34} fill={metal ? BLUE : TAN} stroke="currentColor" strokeOpacity={0.5} />
                <rect x={502} y={92} width={86} height={116} rx={34} fill={metal ? BLUE : TAN} stroke="currentColor" strokeOpacity={0.5} />
                <rect x={270} y={102} width={260} height={96} fill={metal ? BLUE : TAN} />
                {BAND_X.map((bx, i) => {
                  const onBulge = i === 0 || i === 4;
                  return (
                    <rect
                      key={i}
                      x={bx}
                      y={onBulge ? 93 : 102}
                      width={18}
                      height={onBulge ? 114 : 96}
                      fill={band[i]}
                      opacity={i === 3 && !metal ? 0 : 1}
                    />
                  );
                })}
              </g>
              <g opacity={s >= 1 && s !== 7 ? 1 : 0}>
                <rect x={212} y={92} width={376} height={116} rx={34} fill="none" stroke="currentColor" strokeOpacity={0.45} strokeDasharray="5 5" />
              </g>

              {/* laser and meter */}
              <g style={{ transform: `translateX(${s >= 4 ? G[4] + P / 4 - 300 : 0}px)` }} opacity={s === 4 ? 1 : 0}>
                <line x1={300} y1={30} x2={300} y2={150} stroke="#f472b6" strokeWidth={10} opacity={0.3} />
                <line x1={300} y1={30} x2={300} y2={150} stroke="#f472b6" strokeWidth={3} />
                <text x={310} y={40} fontSize={13} fill="currentColor">
                  {x.laser}
                </text>
              </g>
              <g opacity={meterOn ? 1 : 0}>
                <rect x={612} y={292} width={156} height={44} rx={8} fill="none" stroke="#22d3ee" strokeWidth={2} />
                <text x={690} y={320} fontSize={18} fontWeight={700} fill="currentColor" textAnchor="middle">
                  {r}
                </text>
              </g>

              {/* heat rising */}
              <g opacity={heat ? 1 : 0} style={{ transform: `translateY(${heat ? -10 : 0}px)` }} stroke="#f97316" strokeWidth={2.5} fill="none" strokeLinecap="round">
                {[340, 400, 460].map((hx) => (
                  <path key={hx} d={`M${hx},84 q8,-8 0,-16 q-8,-8 0,-16 q8,-8 0,-16`} />
                ))}
                <text x={490} y={56} fontSize={13} fill="#f97316" stroke="none">
                  {x.heat}
                </text>
              </g>

              {/* labels */}
              <g opacity={labels ? 1 : 0} fontSize={13} fill="currentColor">
                <text x={120} y={64}>{x.lacquer}</text>
                <Leader x1={168} y1={68} x2={226} y2={98} />
                <text x={612} y={64}>{x.cap}</text>
                <Leader x1={630} y1={68} x2={566} y2={104} />
                <text x={670} y={182} textAnchor="middle">{x.lead}</text>
                <text x={400} y={236} textAnchor="middle">{metal ? x.metal : x.carbon}</text>
                <Leader x1={400} y1={222} x2={400} y2={192} />

                <text x={110} y={228} textAnchor="middle" fontSize={12} opacity={0.75}>{x.section}</text>
                <circle cx={110} cy={282} r={44} fill={metal ? BLUE : TAN} stroke="currentColor" strokeOpacity={0.5} />
                <circle cx={110} cy={282} r={36} fill={metal ? "#9aa3ad" : "#3a3330"} />
                <circle cx={110} cy={282} r={31} fill={CERAMIC} />
                <text x={178} y={256}>{x.lacquer}</text>
                <Leader x1={174} y1={252} x2={146} y2={260} />
                <text x={178} y={286}>{x.film}</text>
                <Leader x1={174} y1={282} x2={144} y2={282} />
                <text x={178} y={316}>{x.rod}</text>
                <Leader x1={174} y1={312} x2={124} y2={296} />
              </g>
            </g>

            {/* ---------- SMD thick-film chip, cross-section ---------- */}
            <g opacity={s === 8 ? 1 : 0}>
              <text x={400} y={40} fontSize={14} fontWeight={700} fill="currentColor" textAnchor="middle">{x.chip}</text>
              <rect x={180} y={182} width={440} height={72} fill="#ece6d8" stroke="currentColor" strokeOpacity={0.4} />
              {/* terminations: silver inside, nickel, tin outside */}
              {[
                { c: "#e5e7eb", o: 0 },
                { c: "#9ca3af", o: 6 },
                { c: "#cfd4da", o: 12 },
              ].map(({ c, o }) => (
                <g key={o} stroke={c} strokeWidth={6} fill="none">
                  <path d={`M${246 + o},${178 - o} H${176 - o} V${258 + o} H${246 + o}`} />
                  <path d={`M${554 - o},${178 - o} H${624 + o} V${258 + o} H${554 - o}`} />
                </g>
              ))}
              <rect x={236} y={166} width={328} height={14} fill="#262626" />
              <rect x={248} y={156} width={304} height={10} fill="#a5f3fc" opacity={0.7} />
              <rect x={254} y={140} width={292} height={16} rx={3} fill="#1f2937" stroke="currentColor" strokeOpacity={0.4} />
              <g fontSize={13} fill="currentColor">
                <text x={400} y={300} textAnchor="middle">{x.substrate}</text>
                <Leader x1={400} y1={288} x2={400} y2={244} />
                <text x={780} y={98} textAnchor="end">{x.thick}</text>
                <Leader x1={680} y1={104} x2={520} y2={172} />
                <text x={110} y={98}>{x.coat}</text>
                <Leader x1={190} y1={104} x2={290} y2={150} />
                <text x={60} y={318}>{x.term}</text>
                <Leader x1={130} y1={306} x2={168} y2={262} />
              </g>
            </g>

            {/* ---------- SMD chip, top view with the laser trim cut ---------- */}
            <g opacity={s === 9 ? 1 : 0}>
              <text x={400} y={40} fontSize={14} fontWeight={700} fill="currentColor" textAnchor="middle">{x.top}</text>
              <rect x={210} y={100} width={380} height={160} rx={4} fill="#ece6d8" stroke="currentColor" strokeOpacity={0.4} />
              <rect x={210} y={100} width={64} height={160} rx={4} fill="#cfd4da" stroke="currentColor" strokeOpacity={0.4} />
              <rect x={526} y={100} width={64} height={160} rx={4} fill="#cfd4da" stroke="currentColor" strokeOpacity={0.4} />
              <rect x={262} y={128} width={276} height={104} fill="#262626" />
              <path
                d="M392,232 V172 H452"
                fill="none"
                stroke="#ece6d8"
                strokeWidth={8}
                pathLength={1}
                strokeDasharray="1 1"
                strokeDashoffset={s === 9 ? 0 : 1}
                style={{ transitionDelay: s === 9 ? "300ms" : "0ms" }}
              />
              <FlowLayer
                flows={[
                  {
                    points: [
                      [230, 146],
                      [570, 146],
                    ],
                    speed: s === 9 ? 45 : 0,
                    spacing: 22,
                    r: 3.5,
                  },
                  {
                    points: [
                      [230, 210],
                      [376, 210],
                      [376, 156],
                      [470, 156],
                      [470, 210],
                      [570, 210],
                    ],
                    speed: s === 9 ? 45 : 0,
                    spacing: 22,
                    r: 3.5,
                  },
                ]}
              />
              <text x={470} y={300} fontSize={13} fill="currentColor">{x.cut}</text>
              <Leader x1={466} y1={290} x2={430} y2={176} />
            </g>
          </svg>
        );
      }}
    </AnimatedDiagram>
  );
}
