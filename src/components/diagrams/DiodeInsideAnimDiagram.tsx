"use client";

import { AnimatedDiagram, type AnimStep } from "./anim/AnimatedDiagram";
import { useText } from "@/i18n/client";
import { FlowLayer, type Flow, type Pt } from "../circuit/flow";

const TXT = {
  en: {
    title: "Inside a 1N4007 rectifier diode",
    titleZener: "Inside a 5.1 V Zener diode",
    aria: "Animation of a 1N4007 diode. The black epoxy body becomes see-through and shows a silicon die soldered between two copper leads. A zoom into the die shows the P and N regions, holes and electrons, and the depletion region between them. Forward bias narrows the depletion region and current flows. Reverse bias widens it and blocks the current. The last step shows a Zener die, where electrons tunnel through a very thin depletion region.",
    ariaZener: "Animation of a BZX55C5V1 Zener diode. Through the glass body you see a silicon die held between two metal slugs. A zoom into the die shows heavily doped P and N regions and a very thin depletion region. Forward bias lets current flow at 0.7 V. A small reverse voltage only widens the depletion region a little. At 5.1 V electrons tunnel through the junction and a reverse current flows. The last step shows avalanche breakdown in a 12 V Zener.",
    caption: "The drawing of the die is not to scale: the die is about 1 mm across, the depletion region a few micrometres.",
    captionZener: "The drawing of the die is not to scale: the depletion region of a 5.1 V Zener is less than 0.1 µm thin.",
    anode: "anode",
    cathode: "cathode",
    band: "cathode band",
    sizeRect: "≈ 5 mm long, Ø 2.7 mm",
    sizeZener: "≈ 4 mm long, Ø ≈ 2 mm",
    epoxy: "black epoxy, made see-through",
    glass: "glass tube",
    lead: "copper lead",
    head: "flat lead head",
    die: "silicon die ≈ 1 mm",
    dieZener: "silicon die",
    solder: "solder",
    slug: "dumet slug (copper-clad)",
    p: "P: silicon + boron",
    n: "N: silicon + phosphorus",
    pHeavy: "P+: heavy boron",
    nHeavy: "N+: heavy phosphorus",
    depletion: "depletion region",
    hole: "hole (+)",
    electron: "free electron (−)",
    ion: "fixed ion",
    notToScale: "not to scale",
    steps: [
      "A 1N4007 as you buy it: a black epoxy body about 5 mm long and 2.7 mm across, with a grey band at the cathode end.",
      "The epoxy turns see-through: the two copper leads end in flat heads, and a silicon die about 1 mm across is soldered between them.",
      "Zoom into the die: the anode side is silicon doped with boron (P, free holes), the cathode side is doped with phosphorus (N, free electrons).",
      "At the boundary, electrons fill the nearest holes and leave fixed ions behind: a depletion region a few µm wide whose field holds the other carriers back.",
      "Forward bias, anode positive: the depletion region shrinks, holes and electrons cross the junction, and 1 A flows with about 1 V across the diode.",
      "Reverse bias of 100 V: the depletion region widens to about 30 µm, the carriers are pulled away, and less than 5 µA of leakage flows.",
      "At the rated 1000 V the region spreads about 100 µm into the lightly doped N layer, which is made thick enough to hold that voltage.",
      "A Zener die is doped far more heavily: its depletion region stays thin, the field reaches about 100 V/µm at 5.1 V, and electrons tunnel straight through.",
    ],
    stepsZener: [
      "A BZX55C5V1 Zener as you buy it: a glass body about 4 mm long and 2 mm across, with a black band at the cathode end.",
      "Through the clear glass: two copper-clad slugs press a silicon die, well under 1 mm across, between them.",
      "Zoom into the die: both sides are heavily doped, boron on the P+ side and phosphorus on the N+ side, so both hold many free carriers.",
      "At 0 V the depletion region is less than 0.1 µm thin, because the dense fixed ions build up the junction field over a very short distance.",
      "Forward bias: the Zener conducts like any silicon diode, with about 0.7 V across it.",
      "Reverse bias of 3 V: the depletion region widens a little and the field grows, but only a tiny leakage current flows.",
      "At 5.1 V the field reaches about 100 V/µm: electrons tunnel from P+ to N+, and the current can rise to tens of mA while the voltage stays near 5.1 V.",
      "A 12 V Zener is doped less: in its wider depletion region electrons speed up and knock more electrons loose, an avalanche that also holds the voltage.",
    ],
    readout: [null, null, null, ["V = 0 V", "I = 0"], ["V ≈ +1 V", "I = 1 A"], ["V = −100 V", "I < 5 µA"], ["V = −1000 V", "I < 5 µA"], ["V = −5.1 V", "I = 5 mA"]],
    readoutZener: [null, null, null, ["V = 0 V", "I = 0"], ["V ≈ +0.7 V", "I = 10 mA"], ["V = −3 V", "I ≈ 0"], ["V = −5.1 V", "I = 5 mA"], ["V = −12 V", "I = 5 mA"]],
  },
  ro: {
    title: "În interiorul diodei redresoare 1N4007",
    titleZener: "În interiorul unei diode Zener de 5,1 V",
    aria: "Animație cu o diodă 1N4007. Corpul din epoxid negru devine transparent și arată o pastilă de siliciu lipită între două terminale de cupru. Mărirea pastilei arată regiunile P și N, golurile și electronii și regiunea de sarcină spațială dintre ele. Polarizarea directă îngustează regiunea de sarcină spațială și curentul trece. Polarizarea inversă o lărgește și blochează curentul. Ultimul pas arată o pastilă Zener, în care electronii trec prin efect tunel printr-o regiune de sarcină spațială foarte subțire.",
    ariaZener: "Animație cu o diodă Zener BZX55C5V1. Prin corpul de sticlă se vede o pastilă de siliciu ținută între doi cilindri metalici. Mărirea pastilei arată regiuni P și N puternic dopate și o regiune de sarcină spațială foarte subțire. Polarizarea directă lasă curentul să treacă la 0,7 V. O tensiune inversă mică doar lărgește puțin regiunea de sarcină spațială. La 5,1 V electronii trec prin joncțiune prin efect tunel și apare un curent invers. Ultimul pas arată străpungerea în avalanșă la o diodă Zener de 12 V.",
    caption: "Desenul pastilei nu este la scară: pastila are circa 1 mm, regiunea de sarcină spațială câțiva micrometri.",
    captionZener: "Desenul pastilei nu este la scară: regiunea de sarcină spațială a unei diode Zener de 5,1 V are sub 0,1 µm.",
    anode: "anod",
    cathode: "catod",
    band: "inelul catodului",
    sizeRect: "≈ 5 mm lungime, Ø 2,7 mm",
    sizeZener: "≈ 4 mm lungime, Ø ≈ 2 mm",
    epoxy: "epoxid negru, făcut transparent",
    glass: "tub de sticlă",
    lead: "terminal de cupru",
    head: "capăt lățit",
    die: "pastilă de siliciu ≈ 1 mm",
    dieZener: "pastilă de siliciu",
    solder: "aliaj de lipit",
    slug: "cilindru dumet (placat cu cupru)",
    p: "P: siliciu + bor",
    n: "N: siliciu + fosfor",
    pHeavy: "P+: mult bor",
    nHeavy: "N+: mult fosfor",
    depletion: "regiunea de sarcină spațială",
    hole: "gol (+)",
    electron: "electron liber (−)",
    ion: "ion fix",
    notToScale: "nu este la scară",
    steps: [
      "O diodă 1N4007 așa cum o cumperi: un corp din epoxid negru lung de circa 5 mm și gros de 2,7 mm, cu un inel gri la capătul catodului.",
      "Epoxidul devine transparent: cele două terminale de cupru se termină cu capete lățite, iar între ele este lipită o pastilă de siliciu de circa 1 mm.",
      "Mărim pastila: partea anodului este siliciu dopat cu bor (P, goluri libere), partea catodului este dopată cu fosfor (N, electroni liberi).",
      "La graniță, electronii umplu golurile cele mai apropiate și lasă în urmă ioni ficși: o regiune de sarcină spațială lată de câțiva µm, al cărei câmp îi oprește pe ceilalți purtători.",
      "Polarizare directă, anodul pozitiv: regiunea de sarcină spațială se îngustează, golurile și electronii traversează joncțiunea și trece 1 A cu circa 1 V pe diodă.",
      "Polarizare inversă de 100 V: regiunea de sarcină spațială se lărgește la circa 30 µm, purtătorii sunt trași deoparte și trece un curent de fugă sub 5 µA.",
      "La tensiunea nominală de 1000 V, regiunea se întinde circa 100 µm în stratul N slab dopat, făcut destul de gros ca să țină această tensiune.",
      "O pastilă Zener este dopată mult mai puternic: regiunea ei de sarcină spațială rămâne subțire, câmpul ajunge la circa 100 V/µm la 5,1 V, iar electronii trec direct prin efect tunel.",
    ],
    stepsZener: [
      "O diodă Zener BZX55C5V1 așa cum o cumperi: un corp de sticlă lung de circa 4 mm și gros de 2 mm, cu un inel negru la capătul catodului.",
      "Prin sticla transparentă: doi cilindri placați cu cupru strâng între ei o pastilă de siliciu mult mai mică de 1 mm.",
      "Mărim pastila: ambele părți sunt puternic dopate, cu bor în partea P+ și cu fosfor în partea N+, deci ambele au foarte mulți purtători liberi.",
      "La 0 V regiunea de sarcină spațială are sub 0,1 µm, pentru că ionii ficși, foarte deși, construiesc câmpul joncțiunii pe o distanță foarte mică.",
      "Polarizare directă: dioda Zener conduce ca orice diodă de siliciu, cu circa 0,7 V pe ea.",
      "Polarizare inversă de 3 V: regiunea de sarcină spațială se lărgește puțin și câmpul crește, dar trece doar un curent de fugă foarte mic.",
      "La 5,1 V câmpul ajunge la circa 100 V/µm: electronii trec prin efect tunel din P+ în N+, iar curentul poate urca la zeci de mA, cu tensiunea tot pe la 5,1 V.",
      "O diodă Zener de 12 V este dopată mai slab: în regiunea ei mai lată electronii prind viteză și eliberează alți electroni, o avalanșă care ține și ea tensiunea.",
    ],
    readout: [null, null, null, ["V = 0 V", "I = 0"], ["V ≈ +1 V", "I = 1 A"], ["V = −100 V", "I < 5 µA"], ["V = −1000 V", "I < 5 µA"], ["V = −5,1 V", "I = 5 mA"]],
    readoutZener: [null, null, null, ["V = 0 V", "I = 0"], ["V ≈ +0,7 V", "I = 10 mA"], ["V = −3 V", "I ≈ 0"], ["V = −5,1 V", "I = 5 mA"], ["V = −12 V", "I = 5 mA"]],
  },
};

type Carriers = "none" | "forward" | "tunnel" | "avalanche";
type State = {
  /** 0: the part as bought, 1: package see-through, 2: zoom into the die. */
  view: 0 | 1 | 2;
  /** Depletion width on the P side and on the N side, in drawing units. */
  depl: readonly [number, number];
  ions: boolean;
  /** Battery polarity: 1 forward, -1 reverse, 0 none, null no circuit. */
  bias: 1 | -1 | 0 | null;
  flow: Carriers;
  heavy: boolean;
};

const PKG: State = { view: 0, depl: [0, 0], ions: false, bias: null, flow: "none", heavy: false };

const RECTIFIER: State[] = [
  PKG,
  { ...PKG, view: 1 },
  { ...PKG, view: 2 },
  { view: 2, depl: [18, 36], ions: true, bias: 0, flow: "none", heavy: false },
  { view: 2, depl: [6, 10], ions: true, bias: 1, flow: "forward", heavy: false },
  { view: 2, depl: [36, 80], ions: true, bias: -1, flow: "none", heavy: false },
  { view: 2, depl: [50, 150], ions: true, bias: -1, flow: "none", heavy: false },
  { view: 2, depl: [6, 8], ions: true, bias: -1, flow: "tunnel", heavy: true },
];

const ZENER: State[] = [
  { ...PKG, heavy: true },
  { ...PKG, view: 1, heavy: true },
  { ...PKG, view: 2, heavy: true },
  { view: 2, depl: [8, 10], ions: true, bias: 0, flow: "none", heavy: true },
  { view: 2, depl: [5, 6], ions: true, bias: 1, flow: "forward", heavy: true },
  { view: 2, depl: [14, 18], ions: true, bias: -1, flow: "none", heavy: true },
  { view: 2, depl: [16, 20], ions: true, bias: -1, flow: "tunnel", heavy: true },
  { view: 2, depl: [30, 48], ions: true, bias: -1, flow: "avalanche", heavy: true },
];

// Cross-section of the die: anode contact, P region, junction at J, N region, cathode contact.
const J = 450;
const X0 = 200;
const X1 = 680;
const Y0 = 135;
const Y1 = 290;
const ROWS = [150, 175, 200, 225, 250, 275];
const HOLE = "#f472b6";
const ELECTRON = "#22d3ee";
const SILICON = "#8b95a8";
const COPPER = "#c27c4a";
const TIN = "#b8bcc4";

const holes: Pt[] = ROWS.flatMap((y, r) => Array.from({ length: 9 }, (_, i): Pt => [236 + 24 * i + (r % 2) * 10, y]));
const electrons: Pt[] = ROWS.flatMap((y, r) => Array.from({ length: 8 }, (_, i): Pt => [470 + 24 * i + (r % 2) * 10, y]));
const ionSteps = Array.from({ length: 11 }, (_, k) => 7 + 14 * k);

const line = (x: number, y: number, ...pts: Pt[]): Pt[] => [[x, y], ...pts];

function flowsFor(kind: Carriers): Flow[] {
  if (kind === "forward")
    return [
      ...[162, 212, 262].map((y) => ({ points: line(232, y, [530, y]), speed: 55, color: HOLE, spacing: 22, r: 4.5 })),
      ...[187, 237].map((y) => ({ points: line(650, y, [370, y]), speed: 55, color: ELECTRON, spacing: 22, r: 4 })),
    ];
  if (kind === "tunnel")
    return [
      ...[175, 225, 270].map((y) => ({ points: line(410, y, [650, y]), speed: 50, color: ELECTRON, spacing: 26, r: 4 })),
      ...[200, 250].map((y) => ({ points: line(490, y, [232, y]), speed: 40, color: HOLE, spacing: 30, r: 4.5 })),
    ];
  if (kind === "avalanche")
    return [
      ...[162, 187, 212, 237, 262].map((y) => ({ points: line(400, y, [650, y]), speed: 70, color: ELECTRON, spacing: 16, r: 4 })),
      ...[200, 250].map((y) => ({ points: line(500, y, [232, y]), speed: 45, color: HOLE, spacing: 24, r: 4.5 })),
    ];
  return [];
}

const BURSTS: Pt[] = [
  [J - 12, 170],
  [J + 6, 196],
  [J + 22, 222],
  [J - 4, 246],
  [J + 30, 268],
];

function Leader({ x, y, tx, ty, text, anchor = "middle", show }: { x: number; y: number; tx: number; ty: number; text: string; anchor?: "start" | "middle" | "end"; show: boolean }) {
  return (
    <g opacity={show ? 1 : 0}>
      <line x1={tx} y1={ty} x2={x} y2={y + (y < ty ? 5 : -14)} stroke="currentColor" strokeWidth={1} opacity={0.6} />
      <text x={x} y={y} textAnchor={anchor} fontSize={13} fill="currentColor">
        {text}
      </text>
    </g>
  );
}

export function DiodeInsideAnimDiagram({ zener = false }: { zener?: boolean }) {
  const x = useText(TXT);
  const states = zener ? ZENER : RECTIFIER;
  const texts = zener ? x.stepsZener : x.steps;
  const readouts = zener ? x.readoutZener : x.readout;
  const steps: AnimStep[] = texts.map((label, i) => ({ label, ms: i < 3 ? 3200 : 3800 }));

  return (
    <AnimatedDiagram title={zener ? x.titleZener : x.title} steps={steps} ariaLabel={zener ? x.ariaZener : x.aria} caption={zener ? x.captionZener : x.caption}>
      {(s) => {
        const st = states[s] ?? states[0];
        const zoom = st.view === 2;
        const open = st.view >= 1;
        const [dP, dN] = st.depl;
        const readout = readouts[s];
        const pkgStyle = {
          transform: zoom ? "translate(-270px, -92px) scale(0.4)" : "translate(0px, 0px) scale(1)",
          transformOrigin: "center",
        };
        return (
          <svg viewBox="0 0 800 360" className="mx-auto h-auto w-full max-w-4xl">
            {/* ---------- the package ---------- */}
            <g style={pkgStyle}>
              {/* leads */}
              <rect x={80} y={zener ? 140 : 135} width={640} height={zener ? 20 : 30} rx={zener ? 10 : 15} fill={TIN} stroke="currentColor" strokeOpacity={0.35} />
              {zener ? (
                <g>
                  {/* glass DO-35 body: always clear */}
                  <rect x={290} y={97} width={220} height={106} rx={34} fill="#fdba74" fillOpacity={open ? 0.22 : 0.4} stroke="currentColor" strokeOpacity={0.6} strokeWidth={1.5} />
                  <rect x={300} y={118} width={92} height={64} rx={6} fill={COPPER} opacity={open ? 1 : 0.75} />
                  <rect x={408} y={118} width={92} height={64} rx={6} fill={COPPER} opacity={open ? 1 : 0.75} />
                  <rect x={392} y={132} width={16} height={36} fill={SILICON} stroke="currentColor" strokeOpacity={0.5} />
                  <rect x={468} y={97} width={20} height={106} fill="#1f2329" opacity={open ? 0.55 : 0.95} />
                  <path d="M318,106 H482" stroke="#ffffff" strokeOpacity={0.55} strokeWidth={3} strokeLinecap="round" />
                </g>
              ) : (
                <g>
                  {/* inside of the DO-41 package */}
                  <rect x={283} y={135} width={95} height={30} fill={COPPER} />
                  <rect x={422} y={135} width={95} height={30} fill={COPPER} />
                  <rect x={372} y={112} width={14} height={76} rx={2} fill={COPPER} />
                  <rect x={414} y={112} width={14} height={76} rx={2} fill={COPPER} />
                  <rect x={386} y={124} width={4} height={52} fill="#d4d4d8" />
                  <rect x={410} y={124} width={4} height={52} fill="#d4d4d8" />
                  <rect x={390} y={128} width={20} height={44} fill={SILICON} stroke="currentColor" strokeOpacity={0.5} />
                  {/* black epoxy body */}
                  <rect x={283} y={89} width={234} height={122} rx={22} fill="#1f2329" fillOpacity={open ? 0.12 : 1} stroke="currentColor" strokeOpacity={0.6} strokeWidth={1.5} />
                  <rect x={468} y={89} width={26} height={122} fill="#c9ccd2" opacity={open ? 0.35 : 1} />
                  <text x={378} y={156} textAnchor="middle" fontSize={16} fontWeight={700} fill="#e5e7eb" opacity={open ? 0 : 0.9}>
                    1N4007
                  </text>
                </g>
              )}
            </g>

            {/* labels on the whole part */}
            <g opacity={st.view === 0 ? 1 : 0} fontSize={13} fill="currentColor" textAnchor="middle">
              <text x={150} y={195}>{x.anode}</text>
              <text x={650} y={195}>{x.cathode}</text>
              <path d="M283,232 V242 M283,237 H517 M517,232 V242" stroke="currentColor" fill="none" opacity={0.6} />
              <text x={400} y={260}>{zener ? x.sizeZener : x.sizeRect}</text>
            </g>
            <Leader show={st.view === 0} x={580} y={56} tx={480} ty={zener ? 97 : 89} text={x.band} />

            {/* labels on the opened package */}
            <Leader show={st.view === 1} x={230} y={56} tx={300} ty={zener ? 100 : 95} text={zener ? x.glass : x.epoxy} />
            <Leader show={st.view === 1} x={400} y={40} tx={400} ty={zener ? 132 : 128} text={zener ? x.dieZener : x.die} />
            {zener ? (
              <>
                <Leader show={st.view === 1} x={200} y={250} tx={340} ty={182} text={x.slug} />
                <Leader show={st.view === 1} x={600} y={250} tx={478} ty={203} text={x.band} />
              </>
            ) : (
              <>
                <Leader show={st.view === 1} x={200} y={250} tx={330} ty={165} text={x.lead} />
                <Leader show={st.view === 1} x={600} y={250} tx={412} ty={174} text={x.solder} />
                <Leader show={st.view === 1} x={620} y={56} tx={426} ty={114} text={x.head} />
              </>
            )}

            {/* ---------- zoom into the die ---------- */}
            <g opacity={zoom ? 1 : 0}>
              <rect x={121} y={44} width={18} height={28} rx={3} fill="none" stroke="#fbbf24" strokeWidth={1.5} />
              <path d={`M139,46 L${X0},${Y0} M139,70 L${X0},${Y1}`} stroke="#fbbf24" strokeWidth={1} strokeDasharray="4 4" fill="none" />

              {/* contacts and silicon */}
              <rect x={X0} y={Y0} width={25} height={Y1 - Y0} fill={TIN} stroke="currentColor" strokeOpacity={0.4} />
              <rect x={X1 - 25} y={Y0} width={25} height={Y1 - Y0} fill={TIN} stroke="currentColor" strokeOpacity={0.4} />
              <rect x={X0 + 25} y={Y0} width={J - X0 - 25} height={Y1 - Y0} fill={SILICON} />
              <rect x={J} y={Y0} width={X1 - 25 - J} height={Y1 - Y0} fill={SILICON} />
              <rect x={X0 + 25} y={Y0} width={J - X0 - 25} height={Y1 - Y0} fill={HOLE} fillOpacity={st.heavy ? 0.24 : 0.14} />
              <rect x={J} y={Y0} width={X1 - 25 - J} height={Y1 - Y0} fill={ELECTRON} fillOpacity={st.heavy ? 0.24 : 0.14} />

              {/* depletion region, each side grows from the junction */}
              <rect x={J - 100} y={Y0} width={100} height={Y1 - Y0} fill="#fbbf24" fillOpacity={0.32} style={{ transform: `scaleX(${dP / 100})`, transformOrigin: "right center" }} />
              <rect x={J} y={Y0} width={100} height={Y1 - Y0} fill="#fbbf24" fillOpacity={0.32} style={{ transform: `scaleX(${dN / 100})`, transformOrigin: "left center" }} />
              <line x1={J} y1={Y0} x2={J} y2={Y1} stroke="currentColor" strokeDasharray="3 4" opacity={0.5} />
              <rect x={X0} y={Y0} width={X1 - X0} height={Y1 - Y0} fill="none" stroke="currentColor" strokeOpacity={0.6} strokeWidth={1.5} />

              {/* fixed ions inside the depletion region */}
              <g stroke="currentColor" strokeWidth={1.5} fill="none">
                {ROWS.map((y) =>
                  ionSteps.map((d) => (
                    <g key={`${y}-${d}`}>
                      <g opacity={st.ions && d <= dP + 2 ? 0.8 : 0}>
                        <circle cx={J - d} cy={y} r={5.5} />
                        <path d={`M${J - d - 3},${y} H${J - d + 3}`} />
                      </g>
                      <g opacity={st.ions && d <= dN + 2 ? 0.8 : 0}>
                        <circle cx={J + d} cy={y} r={5.5} />
                        <path d={`M${J + d - 3},${y} H${J + d + 3} M${J + d},${y - 3} V${y + 3}`} />
                      </g>
                    </g>
                  )),
                )}
              </g>

              {/* free carriers: they vanish where the depletion region reaches */}
              <g opacity={st.flow === "none" ? 1 : 0.3}>
                {holes.map(([hx, hy], i) => (
                  <circle key={`h${i}`} cx={hx} cy={hy} r={5} fill={HOLE} opacity={hx < J - dP - 5 ? 1 : 0} />
                ))}
                {electrons.map(([ex, ey], i) => (
                  <circle key={`e${i}`} cx={ex} cy={ey} r={4} fill={ELECTRON} opacity={ex > J + dN + 5 ? 1 : 0} />
                ))}
              </g>

              {/* avalanche: collisions that free more electrons */}
              <g opacity={st.flow === "avalanche" ? 1 : 0}>
                {BURSTS.map(([bx, by], i) => (
                  <g key={i}>
                    <circle cx={bx} cy={by} r={9} fill="#f59e0b" fillOpacity={0.85} />
                    <path d={`M${bx - 12},${by} H${bx + 12} M${bx},${by - 12} V${by + 12}`} stroke="#f59e0b" strokeWidth={2.5} />
                  </g>
                ))}
              </g>

              {/* region labels */}
              <g fontSize={13} fill="currentColor" textAnchor="middle">
                <text x={X0 + 12} y={124}>{x.anode}</text>
                <text x={X1 - 12} y={124}>{x.cathode}</text>
                <text x={337} y={124} opacity={st.heavy ? 0 : 1}>{x.p}</text>
                <text x={337} y={124} opacity={st.heavy ? 1 : 0}>{x.pHeavy}</text>
                <text x={560} y={124} opacity={st.heavy ? 0 : 1}>{x.n}</text>
                <text x={560} y={124} opacity={st.heavy ? 1 : 0}>{x.nHeavy}</text>
              </g>
              <g opacity={st.ions ? 1 : 0}>
                <line x1={J} y1={100} x2={J} y2={Y0 - 2} stroke="#fbbf24" strokeWidth={1.5} />
                <text x={J} y={94} textAnchor="middle" fontSize={13} fontWeight={700} fill="currentColor">
                  {x.depletion}
                </text>
              </g>

              {/* legend */}
              <g fontSize={12} fill="currentColor">
                <circle cx={30} cy={300} r={5} fill={HOLE} />
                <text x={42} y={304}>{x.hole}</text>
                <circle cx={30} cy={320} r={4} fill={ELECTRON} />
                <text x={42} y={324}>{x.electron}</text>
                <circle cx={30} cy={340} r={5.5} stroke="currentColor" strokeWidth={1.5} fill="none" opacity={0.8} />
                <text x={42} y={344}>{x.ion}</text>
                <text x={790} y={352} textAnchor="end" opacity={0.6}>
                  {x.notToScale}
                </text>
              </g>
            </g>

            <FlowLayer flows={flowsFor(zoom ? st.flow : "none")} />

            {/* ---------- external circuit ---------- */}
            <g opacity={st.bias === null ? 0 : 1} stroke="currentColor" strokeWidth={2} fill="none">
              <path d={`M${X0 + 12},${Y1} V330 H436 M464,330 H${X1 - 12} V${Y1}`} />
              <path d="M436,330 H464" opacity={st.bias === 0 ? 1 : 0} />
              <g opacity={st.bias === 1 ? 1 : 0}>
                <path d="M436,330 H444 M456,330 H464" />
                <path d="M444,314 V346" strokeWidth={3} />
                <path d="M456,322 V338" strokeWidth={3} />
              </g>
              <g opacity={st.bias === -1 ? 1 : 0}>
                <path d="M436,330 H444 M456,330 H464" />
                <path d="M444,322 V338" strokeWidth={3} />
                <path d="M456,314 V346" strokeWidth={3} />
              </g>
            </g>
            <g fontSize={15} fontWeight={700} fill="currentColor" textAnchor="middle">
              <text x={428} y={318} opacity={st.bias === 1 ? 1 : 0}>+</text>
              <text x={472} y={318} opacity={st.bias === 1 ? 1 : 0}>−</text>
              <text x={428} y={318} opacity={st.bias === -1 ? 1 : 0}>−</text>
              <text x={472} y={318} opacity={st.bias === -1 ? 1 : 0}>+</text>
            </g>

            {/* readout */}
            <g opacity={readout ? 1 : 0} fill="currentColor" textAnchor="end" fontWeight={700}>
              <text x={788} y={34} fontSize={16}>
                {readout?.[0] ?? ""}
              </text>
              <text x={788} y={56} fontSize={15}>
                {readout?.[1] ?? ""}
              </text>
            </g>
          </svg>
        );
      }}
    </AnimatedDiagram>
  );
}
