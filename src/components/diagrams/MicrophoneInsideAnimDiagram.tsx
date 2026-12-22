"use client";

import { AnimatedDiagram, type AnimStep } from "./anim/AnimatedDiagram";
import { useText } from "@/i18n/client";
import { FlowLayer } from "../circuit/flow";

const TXT = {
  en: {
    title: "Inside an electret microphone",
    caption: "Sound changes the gap of a tiny capacitor that holds a permanent charge. A JFET inside the can turns the voltage change into a signal a cable can carry.",
    aria: "Animation in nine steps. An electret microphone capsule, an aluminium can 6 mm across with a dust cloth on the front, turns see-through. Inside, a charged Teflon foil 12 µm thick is stretched 30 µm above a perforated brass back plate; below it are an air chamber, a JFET whose gate is wired to the back plate, and a small circuit board with two pads. The permanent charge makes an electric field in the gap. A sound pressure of 1 Pa pushes the foil about 1.8 nanometres closer, the capacitance rises and the voltage falls by about 6 millivolts; when the pressure drops the foil bows outwards and the voltage rises. The JFET drives a current through a 2.2 kΩ load resistor, so the output follows the sound. Last, a dynamic microphone for comparison: a diaphragm carries a copper coil in the gap of a magnet, and moving it induces about 2 mV per pascal without any supply.",
    size: "6 mm",
    sound: "sound",
    labels: {
      cloth: "dust cloth",
      foil: "charged foil, 12 µm",
      spacer: "spacer, 30 µm gap",
      ring: "plastic ring",
      pcb: "circuit board",
      can: "aluminium can",
      plate: "perforated back plate",
      jfet: "JFET, gate on the plate",
      chamber: "air chamber",
    },
    rows: ["Sound pressure", "Gap", "Capacitance", "Signal"],
    pressure: ["0 Pa", "+1 Pa, 94 dB", "−1 Pa", "speech"],
    gap: ["30 µm", "−1.8 nm", "+1.8 nm", "±1.8 nm"],
    cap: ["4.7 pF", "+0.28 fF", "−0.28 fF", "±0.28 fF"],
    signal: ["0 mV", "−6 mV", "+6 mV", "6 mV/Pa"],
    out: "output",
    supply: "+2 V",
    load: "2.2 kΩ",
    dyn: {
      diaphragm: "diaphragm",
      coil: "copper coil",
      magnet: "magnet",
      pot: "steel pot",
      gap: "magnetic gap",
      title: "Dynamic microphone",
      law: "V = B · l · v",
      power: "no supply needed",
      sens: "≈ 2 mV/Pa",
      compare: "electret: ≈ 6 mV/Pa",
    },
    steps: [
      "An electret capsule as you buy it: an aluminium can 6 mm across, a dust cloth on the front and two solder pads on the back.",
      "Make the can see-through: a thin foil is stretched 30 µm above a perforated metal back plate, and a tiny JFET sits in the air chamber below.",
      "The parts: a 12 µm metal-coated Teflon foil, a spacer ring, a brass back plate wired to the JFET gate, a plastic ring and a circuit board.",
      "The foil holds a permanent charge, so the 30 µm gap holds an electric field with no battery; foil and plate form a capacitor of about 4.7 pF.",
      "A sound pressure of +1 Pa (94 dB) pushes the foil about 1.8 nm closer: the capacitance rises by 0.28 fF and the voltage falls by about 6 mV (the motion is drawn far larger).",
      "Half a cycle later the pressure is 1 Pa below normal: the foil bows outwards, the gap widens and the voltage rises by about 6 mV.",
      "The JFET turns the voltage of this 4.7 pF source into a current through the 2.2 kΩ load, so the output follows the sound.",
      "For comparison, a dynamic microphone: the diaphragm carries a copper coil that sits in the gap of a permanent magnet.",
      "Sound moves the coil through the magnetic field and induces V = B·l·v: it needs no supply, but gives about 2 mV per pascal, a third of the electret.",
    ],
  },
  ro: {
    title: "În interiorul unui microfon cu electret",
    caption: "Sunetul schimbă distanța dintre armăturile unui condensator minuscul care are o sarcină permanentă. Un JFET din capsulă transformă variația de tensiune într-un semnal pe care îl poate duce un cablu.",
    aria: "Animație în nouă pași. O capsulă de microfon cu electret, o carcasă de aluminiu cu diametrul de 6 mm și o pânză de protecție în față, devine transparentă. În interior, o folie de teflon încărcată electric, groasă de 12 µm, este întinsă la 30 µm deasupra unei plăci de spate perforate din alamă; sub ea sunt o cameră de aer, un JFET a cărui grilă este legată la placa de spate și o plăcuță de circuit cu două pastile. Sarcina permanentă creează un câmp electric în spațiul dintre ele. O presiune sonoră de 1 Pa împinge folia cu circa 1,8 nanometri mai aproape, capacitatea crește, iar tensiunea scade cu circa 6 milivolți; când presiunea scade, folia se curbează în afară și tensiunea crește. JFET-ul trimite un curent printr-un rezistor de sarcină de 2,2 kΩ, deci ieșirea urmărește sunetul. La final, un microfon dinamic pentru comparație: o membrană poartă o bobină de cupru în întrefierul unui magnet, iar mișcarea ei induce circa 2 mV pe pascal fără nicio alimentare.",
    size: "6 mm",
    sound: "sunet",
    labels: {
      cloth: "pânză de protecție",
      foil: "folie de 12 µm",
      spacer: "distanțier, 30 µm",
      ring: "inel de plastic",
      pcb: "plăcuță de circuit",
      can: "carcasă de aluminiu",
      plate: "placă de spate perforată",
      jfet: "JFET, grila la placă",
      chamber: "cameră de aer",
    },
    rows: ["Presiunea sonoră", "Distanța", "Capacitatea", "Semnalul"],
    pressure: ["0 Pa", "+1 Pa, 94 dB", "−1 Pa", "vorbire"],
    gap: ["30 µm", "−1,8 nm", "+1,8 nm", "±1,8 nm"],
    cap: ["4,7 pF", "+0,28 fF", "−0,28 fF", "±0,28 fF"],
    signal: ["0 mV", "−6 mV", "+6 mV", "6 mV/Pa"],
    out: "ieșire",
    supply: "+2 V",
    load: "2,2 kΩ",
    dyn: {
      diaphragm: "membrană",
      coil: "bobină de cupru",
      magnet: "magnet",
      pot: "oală de oțel",
      gap: "întrefier",
      title: "Microfon dinamic",
      law: "V = B · l · v",
      power: "fără alimentare",
      sens: "≈ 2 mV/Pa",
      compare: "electret: ≈ 6 mV/Pa",
    },
    steps: [
      "O capsulă cu electret așa cum o cumperi: o carcasă de aluminiu cu diametrul de 6 mm, o pânză de protecție în față și două pastile de lipire în spate.",
      "Carcasa devine transparentă: o folie subțire este întinsă la 30 µm deasupra unei plăci de spate metalice perforate, iar un JFET minuscul stă în camera de aer de dedesubt.",
      "Componentele: o folie de teflon metalizată de 12 µm, un inel distanțier, o placă de spate din alamă legată la grila JFET-ului, un inel de plastic și o plăcuță de circuit.",
      "Folia are o sarcină permanentă, așa că în spațiul de 30 µm există un câmp electric fără nicio baterie; folia și placa formează un condensator de circa 4,7 pF.",
      "O presiune sonoră de +1 Pa (94 dB) împinge folia cu circa 1,8 nm mai aproape: capacitatea crește cu 0,28 fF, iar tensiunea scade cu circa 6 mV (mișcarea este desenată mult mai mare).",
      "O jumătate de perioadă mai târziu presiunea este cu 1 Pa sub normal: folia se curbează în afară, distanța crește, iar tensiunea crește cu circa 6 mV.",
      "JFET-ul transformă tensiunea acestei surse de 4,7 pF într-un curent prin rezistorul de sarcină de 2,2 kΩ, deci ieșirea urmărește sunetul.",
      "Pentru comparație, un microfon dinamic: membrana poartă o bobină de cupru care stă în întrefierul unui magnet permanent.",
      "Sunetul mișcă bobina prin câmpul magnetic și induce V = B·l·v: nu are nevoie de alimentare, dar dă circa 2 mV pe pascal, o treime din cât dă electretul.",
    ],
  },
};

type T = (typeof TXT)["en"];

const FOIL = "#eab308";
const BRASS = "#c9a24a";
const CHARGE = "#22d3ee";
const FIELD = "#7c5cff";
const COPPER = "#c27c4a";

/** A leader line from a point on the part to its label. */
function Label({ px, py, tx, ty, text, anchor = "start" }: { px: number; py: number; tx: number; ty: number; text: string; anchor?: "start" | "end" }) {
  const lx = anchor === "start" ? tx - 4 : tx + 4;
  return (
    <g>
      <line x1={px} y1={py} x2={lx} y2={ty - 4} stroke="currentColor" strokeWidth={1} strokeOpacity={0.55} />
      <circle cx={px} cy={py} r={2.5} fill="currentColor" />
      <text x={tx} y={ty} fontSize={13} fill="currentColor" textAnchor={anchor}>
        {text}
      </text>
    </g>
  );
}

// The foil is drawn as short segments that each move by their own amount, so it bows like a clamped membrane.
const SEGS = Array.from({ length: 28 }, (_, i) => {
  const x1 = 170 + 10 * i;
  const xc = x1 + 5;
  return { x1, x2: x1 + 10, xc, shape: 1 - ((xc - 310) / 140) ** 2 };
});
const PLATE_PARTS: [number, number][] = [
  [176, 216.5],
  [223.5, 261.5],
  [268.5, 351.5],
  [358.5, 396.5],
  [403.5, 444],
];

function Capsule({ s, x }: { s: number; x: T }) {
  const open = s >= 1;
  const bow = s === 4 ? 13 : s === 5 ? -13 : 0;
  const k = s <= 3 ? 0 : s - 3;
  const readIdx = s === 4 ? 1 : s === 5 ? 2 : s >= 6 ? 3 : 0;
  const circuit = s >= 3;
  return (
    <g>
      {/* sound waves and pressure arrows */}
      <g opacity={s >= 4 ? 1 : 0}>
        <text x={120} y={44} fontSize={13} fill="currentColor" textAnchor="end">
          {x.sound}
        </text>
        {[0, 1, 2].map((i) => (
          <path
            key={i}
            d={`M${210 - i * 14},${30 + i * 12} Q310,${12 + i * 12} ${410 + i * 14},${30 + i * 12}`}
            fill="none"
            stroke={FIELD}
            strokeWidth={2.5}
            strokeDasharray={s === 5 ? "4 6" : undefined}
            strokeOpacity={s === 5 ? 0.6 : 1}
          />
        ))}
      </g>
      <g opacity={s === 4 || s === 5 ? 1 : 0} style={{ transform: s === 5 ? "scaleY(-1)" : "scaleY(1)", transformOrigin: "center", transformBox: "fill-box" }}>
        {[262, 310, 358].map((ax) => (
          <path key={ax} d={`M${ax},62 L${ax},86 M${ax - 6},79 L${ax},88 L${ax + 6},79`} fill="none" stroke="#f472b6" strokeWidth={2.5} strokeLinecap="round" />
        ))}
      </g>
      {/* size marker, step 0 */}
      <g opacity={s === 0 ? 1 : 0}>
        <line x1={150} y1={56} x2={470} y2={56} stroke="currentColor" />
        <line x1={150} y1={50} x2={150} y2={62} stroke="currentColor" />
        <line x1={470} y1={50} x2={470} y2={62} stroke="currentColor" />
        <text x={310} y={48} fontSize={13} fill="currentColor" textAnchor="middle">
          {x.size}
        </text>
      </g>

      {/* inside parts */}
      <g opacity={open ? 1 : 0}>
        <rect x={156} y={158} width={308} height={74} fill="currentColor" fillOpacity={0.04} />
        <rect x={158} y={158} width={16} height={74} fill="#e5e7eb" fillOpacity={0.55} stroke="currentColor" strokeOpacity={0.4} />
        <rect x={446} y={158} width={16} height={74} fill="#e5e7eb" fillOpacity={0.55} stroke="currentColor" strokeOpacity={0.4} />
        <rect x={156} y={100} width={22} height={8} fill="#9ca3af" />
        <rect x={442} y={100} width={22} height={8} fill="#9ca3af" />
        <rect x={168} y={114} width={14} height={32} fill="#9ca3af" />
        <rect x={438} y={114} width={14} height={32} fill="#9ca3af" />
        {PLATE_PARTS.map(([a, b]) => (
          <rect key={a} x={a} y={146} width={b - a} height={12} fill={BRASS} stroke="#92702a" strokeWidth={0.8} />
        ))}
        <line x1={310} y1={206} x2={310} y2={158} stroke="#d1d5db" strokeWidth={2} />
        <rect x={290} y={206} width={40} height={22} rx={2} fill="#111827" stroke="#9ca3af" />
        <text x={310} y={222} fontSize={12} fill="#e5e7eb" textAnchor="middle">
          JFET
        </text>
        <rect x={156} y={232} width={308} height={14} fill="#15803d" stroke="#14532d" />
        {/* field lines and charges in the gap */}
        <g opacity={s === 3 ? 1 : s >= 4 ? 0.35 : 0}>
          {[200, 240, 285, 330, 375, 420].map((fx) => (
            <line key={fx} x1={fx} y1={128} x2={fx} y2={140} stroke={FIELD} strokeWidth={1.5} strokeDasharray="3 2" />
          ))}
          {[195, 240, 290, 330, 380, 425].map((px) => (
            <text key={px} x={px} y={145} fontSize={13} fontWeight={700} fill="#f472b6" textAnchor="middle">
              +
            </text>
          ))}
        </g>
      </g>

      {/* the foil, a segment at a time */}
      <g>
        {SEGS.map((g, i) => (
          <g key={i} style={{ transform: `translate(0px, ${bow * g.shape}px)` }}>
            <line x1={g.x1} y1={112} x2={g.x2} y2={112} stroke={FOIL} strokeWidth={4} strokeLinecap="round" />
            {i % 3 === 1 && (
              <text x={g.xc} y={126} fontSize={15} fontWeight={700} fill={CHARGE} textAnchor="middle" opacity={s >= 3 ? 1 : 0}>
                −
              </text>
            )}
          </g>
        ))}
      </g>

      {/* the can: solid when closed, walls only when open */}
      <rect x={150} y={84} width={320} height={168} rx={6} fill="#cbd5e1" opacity={open ? 0 : 1} stroke="currentColor" strokeOpacity={0.5} />
      <g opacity={open ? 1 : 0} fill="#cbd5e1" stroke="currentColor" strokeOpacity={0.5}>
        <rect x={150} y={84} width={6} height={168} />
        <rect x={464} y={84} width={6} height={168} />
        <rect x={150} y={84} width={98} height={6} />
        <rect x={372} y={84} width={98} height={6} />
      </g>
      <rect x={230} y={74} width={160} height={10} rx={2} fill="#374151" />
      <rect x={200} y={246} width={50} height={7} fill="#d1d5db" stroke="#6b7280" strokeWidth={0.8} />
      <rect x={370} y={246} width={50} height={7} fill="#d1d5db" stroke="#6b7280" strokeWidth={0.8} />

      {/* labels */}
      <g opacity={s === 2 ? 1 : 0}>
        <Label px={232} py={79} tx={140} ty={70} text={x.labels.cloth} anchor="end" />
        <Label px={186} py={112} tx={140} ty={112} text={x.labels.foil} anchor="end" />
        <Label px={175} py={130} tx={140} ty={146} text={x.labels.spacer} anchor="end" />
        <Label px={166} py={195} tx={140} ty={196} text={x.labels.ring} anchor="end" />
        <Label px={170} py={240} tx={140} ty={250} text={x.labels.pcb} anchor="end" />
        <Label px={467} py={96} tx={486} ty={92} text={x.labels.can} />
        <Label px={430} py={152} tx={486} ty={140} text={x.labels.plate} />
        <Label px={400} py={190} tx={486} ty={184} text={x.labels.chamber} />
        <Label px={330} py={216} tx={486} ty={222} text={x.labels.jfet} />
      </g>

      {/* external circuit */}
      <g opacity={circuit ? 1 : 0}>
        <path d="M225,253 L225,318 L540,318" fill="none" stroke="currentColor" strokeWidth={2} />
        <path d="M540,318 L540,280 L532,276 L548,268 L532,260 L548,252 L532,244 L548,236 L540,232 L540,214" fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" />
        <text x={540} y={206} fontSize={13} fill="currentColor" textAnchor="middle">
          {x.supply}
        </text>
        <text x={556} y={262} fontSize={13} fill="currentColor">
          {x.load}
        </text>
        <path d="M540,318 L600,318" fill="none" stroke="currentColor" strokeWidth={2} />
        <circle cx={540} cy={318} r={3.5} fill="currentColor" />
        <path d="M395,253 L395,272 M381,272 L409,272 M386,278 L404,278 M391,284 L399,284" fill="none" stroke="currentColor" strokeWidth={2} />
        <FlowLayer flows={[{ points: [[540, 214], [540, 318], [225, 318], [225, 256]], speed: s >= 6 ? 45 : 0, color: "#fbbf24", spacing: 24 }]} />
      </g>

      {/* readout */}
      <g opacity={circuit ? 1 : 0}>
        <rect x={604} y={60} width={178} height={176} rx={12} fill="currentColor" fillOpacity={0.05} stroke="currentColor" strokeOpacity={0.3} />
        {x.rows.map((r, i) => {
          const v = [x.pressure, x.gap, x.cap, x.signal][i][readIdx];
          return (
            <g key={r}>
              <text x={618} y={82 + i * 42} fontSize={12} fill="currentColor" opacity={0.7}>
                {r}
              </text>
              <text x={618} y={101 + i * 42} fontSize={16} fontWeight={700} fill="currentColor">
                {v}
              </text>
            </g>
          );
        })}
        <rect x={604} y={252} width={178} height={78} rx={10} fill="#0f172a" />
        <text x={614} y={270} fontSize={12} fill="#34d399">
          {x.out}
        </text>
        <path
          d={Array.from({ length: 41 }, (_, i) => `${i ? "L" : "M"}${614 + i * 4},${296 + 18 * Math.sin((i / 40) * 4 * Math.PI)}`).join(" ")}
          fill="none"
          stroke="#34d399"
          strokeWidth={2}
          opacity={s >= 6 ? 1 : 0.25}
        />
        <circle cx={614} cy={296} r={5} fill="#fbbf24" opacity={s >= 4 && s <= 5 ? 1 : 0} style={{ transform: `translate(${k === 1 ? 20 : k === 2 ? 60 : 0}px, ${k === 1 ? 18 : k === 2 ? -18 : 0}px)` }} />
      </g>
    </g>
  );
}

function Dynamic({ s, x }: { s: number; x: T }) {
  const moving = s === 8;
  const shift = moving ? 12 : 0;
  return (
    <g>
      <text x={310} y={40} fontSize={15} fontWeight={700} fill="currentColor" textAnchor="middle">
        {x.dyn.title}
      </text>
      {/* magnet and steel parts */}
      <g stroke="currentColor" strokeOpacity={0.4}>
        <rect x={180} y={170} width={25} height={120} fill="#6b7280" />
        <rect x={415} y={170} width={25} height={120} fill="#6b7280" />
        <rect x={180} y={270} width={260} height={20} fill="#6b7280" />
        <rect x={180} y={170} width={75} height={15} fill="#6b7280" />
        <rect x={365} y={170} width={75} height={15} fill="#6b7280" />
        <rect x={270} y={200} width={80} height={70} fill="#94a3b8" />
        <rect x={270} y={180} width={80} height={20} fill="#6b7280" />
      </g>
      <g fontSize={13} fontWeight={700} fill="#0f172a" textAnchor="middle">
        <text x={310} y={232}>N</text>
        <text x={310} y={264}>S</text>
      </g>
      {/* field across the gap */}
      <g stroke={FIELD} strokeWidth={2}>
        {[176, 190].map((fy) => (
          <g key={fy}>
            <line x1={256} y1={fy} x2={269} y2={fy} />
            <line x1={351} y1={fy} x2={364} y2={fy} />
          </g>
        ))}
      </g>
      {/* moving part: diaphragm and coil */}
      <g style={{ transform: `translate(0px, ${shift}px)` }}>
        <path d="M190,150 C200,150 205,142 215,140 Q310,92 405,140 C415,142 420,150 430,150" fill="none" stroke={FOIL} strokeWidth={3} />
        <line x1={262.5} y1={122} x2={262.5} y2={150} stroke="#d1d5db" strokeWidth={2} />
        <line x1={357.5} y1={122} x2={357.5} y2={150} stroke="#d1d5db" strokeWidth={2} />
        {[0, 1].map((side) => (
          <g key={side}>
            <rect x={side ? 354 : 259} y={150} width={7} height={44} fill={COPPER} />
            {[0, 1, 2, 3, 4, 5, 6].map((j) => (
              <line key={j} x1={side ? 354 : 259} y1={154 + j * 6} x2={side ? 361 : 266} y2={154 + j * 6} stroke="#7c3f1d" strokeWidth={1} />
            ))}
          </g>
        ))}
      </g>
      <path d="M361,160 L480,160 L480,120 L560,120" fill="none" stroke={COPPER} strokeWidth={2} opacity={0.8} />
      <FlowLayer flows={[{ points: [[361, 160], [480, 160], [480, 120], [560, 120]], speed: moving ? 50 : 0, color: "#fbbf24", spacing: 24 }]} />
      <g opacity={moving ? 0 : 1}>
        <Label px={250} py={118} tx={150} ty={96} text={x.dyn.diaphragm} anchor="end" />
        <Label px={262} py={180} tx={150} ty={150} text={x.dyn.coil} anchor="end" />
        <Label px={192} py={240} tx={150} ty={240} text={x.dyn.pot} anchor="end" />
        <Label px={300} py={250} tx={150} ty={318} text={x.dyn.magnet} anchor="end" />
        <Label px={360} py={184} tx={470} ty={228} text={x.dyn.gap} />
      </g>
      <g opacity={moving ? 1 : 0}>
        <path d="M310,62 L310,86 M304,79 L310,88 L316,79" fill="none" stroke="#f472b6" strokeWidth={2.5} strokeLinecap="round" />
      </g>
      <rect x={604} y={70} width={178} height={170} rx={12} fill="currentColor" fillOpacity={0.05} stroke="currentColor" strokeOpacity={0.3} />
      <g fill="currentColor">
        <text x={618} y={104} fontSize={20} fontWeight={700}>
          {x.dyn.law}
        </text>
        <text x={618} y={140} fontSize={13}>
          {x.dyn.power}
        </text>
        <text x={618} y={176} fontSize={18} fontWeight={700}>
          {x.dyn.sens}
        </text>
        <text x={618} y={212} fontSize={13} opacity={0.75}>
          {x.dyn.compare}
        </text>
      </g>
    </g>
  );
}

export function MicrophoneInsideAnimDiagram() {
  const x = useText(TXT);
  const steps: AnimStep[] = x.steps.map((label) => ({ label, ms: 3400 }));
  return (
    <AnimatedDiagram title={x.title} steps={steps} ariaLabel={x.aria} caption={x.caption}>
      {(s) => {
        const dynamic = s >= 7;
        return (
          <svg viewBox="0 0 800 360" className="mx-auto h-auto w-full max-w-4xl">
            <g opacity={dynamic ? 0 : 1} pointerEvents="none">
              <Capsule s={dynamic ? 0 : s} x={x} />
            </g>
            <g opacity={dynamic ? 1 : 0} pointerEvents="none">
              <Dynamic s={s} x={x} />
            </g>
          </svg>
        );
      }}
    </AnimatedDiagram>
  );
}
