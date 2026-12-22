"use client";

import { AnimatedDiagram, type AnimStep } from "./anim/AnimatedDiagram";
import { useText } from "@/i18n/client";
import { Battery, Capacitor, Resistor, Switch, Wire } from "../circuit/parts";
import { FlowLayer, type Pt } from "../circuit/flow";

// 10 V source, R = 1 kΩ, C = 1 mF, so τ = 1 s and the current starts at 10 mA.
const V = 10;
const TAUS = [0, 0, 1, 2, 3, 5, 5];

const TXT = {
  en: {
    title: "Charging step by step: what happens at 0, τ, 2τ, 3τ and 5τ",
    caption: "10 V source, R = 1 kΩ, C = 1 mF, so τ = R · C = 1 s. The source voltage is always shared: what the capacitor has, the resistor no longer has.",
    aria: "Animation of an RC circuit with a 10 V battery, a switch, a 1 kilo-ohm resistor and a 1 millifarad capacitor, next to a graph of the capacitor voltage and the current. The switch closes, the current starts at 10 milliamps and falls while the capacitor voltage rises: 6.3 volts after one time constant, 8.6 after two, 9.5 after three and 9.9 after five, when the current has almost stopped.",
    vc: "capacitor",
    vr: "resistor",
    cur: "current (top = 10 mA)",
    time: "time",
    decimal: ".",
    steps: [
      "The switch is open. The capacitor is empty: 0 V across it, and no current flows.",
      "t = 0, the switch closes. The capacitor still has 0 V, so all 10 V are across the resistor: I = 10 V / 1 kΩ = 10 mA, the largest current.",
      "t = 1τ = 1 s. The capacitor has reached 6.3 V (63 %). The resistor keeps only 3.7 V, so the current has fallen to 3.7 mA.",
      "t = 2τ. 8.6 V on the capacitor, 1.4 V on the resistor, 1.4 mA. Each τ takes away 63 % of what was still missing.",
      "t = 3τ. 9.5 V on the capacitor (95 %). The current is down to 0.5 mA: the charges barely move.",
      "t = 5τ. 9.93 V (99 %). In practice the capacitor is charged: the current is under 0.07 mA.",
      "The rule to remember: the voltage on C rises like 1 − e^(−t/τ), the current falls like e^(−t/τ), and their scale is τ = R · C.",
    ],
  },
  ro: {
    title: "Încărcarea pas cu pas: ce se întâmplă la 0, τ, 2τ, 3τ și 5τ",
    caption: "Sursă de 10 V, R = 1 kΩ, C = 1 mF, deci τ = R · C = 1 s. Tensiunea sursei se împarte mereu: ce are condensatorul nu mai are rezistorul.",
    aria: "Animație cu un circuit RC cu o baterie de 10 V, un întrerupător, un rezistor de 1 kiloohm și un condensator de 1 milifarad, lângă un grafic al tensiunii pe condensator și al curentului. Întrerupătorul se închide, curentul pornește de la 10 miliamperi și scade, iar tensiunea pe condensator crește: 6,3 volți după o constantă de timp, 8,6 după două, 9,5 după trei și 9,9 după cinci, când curentul aproape s-a oprit.",
    vc: "condensator",
    vr: "rezistor",
    cur: "curent (sus = 10 mA)",
    time: "timp",
    decimal: ",",
    steps: [
      "Întrerupătorul este deschis. Condensatorul este gol: are 0 V și nu trece niciun curent.",
      "t = 0, întrerupătorul se închide. Condensatorul are încă 0 V, deci toți cei 10 V sunt pe rezistor: I = 10 V / 1 kΩ = 10 mA, cel mai mare curent.",
      "t = 1τ = 1 s. Condensatorul a ajuns la 6,3 V (63 %). Pe rezistor rămân doar 3,7 V, deci curentul a scăzut la 3,7 mA.",
      "t = 2τ. 8,6 V pe condensator, 1,4 V pe rezistor, 1,4 mA. Fiecare τ acoperă 63 % din cât mai lipsea.",
      "t = 3τ. 9,5 V pe condensator (95 %). Curentul a scăzut la 0,5 mA: sarcinile abia se mai mișcă.",
      "t = 5τ. 9,93 V (99 %). Practic, condensatorul este încărcat: curentul este sub 0,07 mA.",
      "Regula de reținut: tensiunea pe C crește ca 1 − e^(−t/τ), curentul scade ca e^(−t/τ), iar scara lor este τ = R · C.",
    ],
  },
};

// Circuit on the left (x 20..370), graph on the right (x 450..790).
const BAT_B: Pt = [70, 80];
const BAT_A: Pt = [70, 250];
const LOOP: Pt[] = [BAT_B, [110, 80], [200, 80], [290, 80], [290, 135], [290, 205], [290, 250], BAT_A, BAT_B];

const GX0 = 450;
const GX1 = 785;
const GY0 = 260;
const GY1 = 80;
const TMAX = 5.5;
const gx = (tau: number) => GX0 + (tau / TMAX) * (GX1 - GX0);
const gy = (frac: number) => GY0 - frac * (GY0 - GY1);
const curve = (f: (t: number) => number, upTo: number) =>
  Array.from({ length: 61 }, (_, k) => (k / 60) * upTo)
    .map((t, k) => `${k ? "L" : "M"}${gx(t).toFixed(1)},${gy(f(t)).toFixed(1)}`)
    .join(" ");

const fmt = (v: number, dec: number, comma: boolean) => {
  const s = v.toFixed(dec);
  return comma ? s.replace(".", ",") : s;
};

export function RcChargeAnimDiagram() {
  const x = useText(TXT);
  const comma = x.decimal === ",";
  const steps: AnimStep[] = x.steps.map((label, i) => ({ label, ms: i === 0 ? 2600 : 4200 }));
  return (
    <AnimatedDiagram title={x.title} steps={steps} ariaLabel={x.aria} caption={x.caption}>
      {(s) => {
        const closed = s >= 1;
        const tau = TAUS[s];
        const k = closed ? Math.exp(-tau) : 1;
        const vc = closed ? V * (1 - k) : 0;
        const vr = closed ? V * k : 0;
        const i = closed ? 10 * k : 0;
        const upTo = s === 6 ? TMAX : closed ? Math.max(0.02, tau) : 0;
        return (
          <svg viewBox="0 20 800 300" className="mx-auto h-auto w-full max-w-5xl">
            {/* ---------- the circuit ---------- */}
            <Wire points={[BAT_B, [110, 80]]} />
            <Wire points={[[200, 80], [290, 80]]} />
            <Wire points={[[290, 80], [290, 135]]} />
            <Wire points={[[290, 205], [290, 250], BAT_A]} />
            <Battery a={BAT_A} b={BAT_B} label="10 V" labelSide="left" ts={1.4} />
            <Switch a={[110, 80]} b={[200, 80]} closed={closed} label="S" labelSide="above" ts={1.4} />
            <Resistor a={[200, 80]} b={[290, 80]} label="R = 1 kΩ" labelSide="above" ts={1.4} color="#f472b6" />
            <Capacitor a={[290, 135]} b={[290, 205]} label="C" value="1 mF" labelSide="right" color="#22d3ee" ts={1.4} />
            {closed && s < 6 && <FlowLayer flows={[{ points: LOOP, speed: 14 + 11 * i, spacing: 26 }]} />}
            <text x={180} y={175} textAnchor="middle" fontSize={24} fontWeight={800} fill="#fbbf24">
              I = {fmt(i, i < 1 && closed ? 2 : 1, comma)} mA
            </text>

            {/* the shared voltage: a bar split between C (cyan) and R (pink) */}
            <g fontSize={17} fontWeight={700}>
              <rect x={30} y={290} width={300} height={20} rx={5} fill="currentColor" opacity={0.1} />
              <rect x={30} y={290} width={300 * (vc / V)} height={20} rx={5} fill="#22d3ee" />
              <rect x={30 + 300 * (vc / V)} y={290} width={300 * (vr / V)} height={20} rx={5} fill="#f472b6" opacity={closed ? 1 : 0} />
              <text x={30} y={282} fill="#22d3ee">
                {x.vc} {fmt(vc, vc > 9.9 ? 2 : 1, comma)} V
              </text>
              <text x={330} y={282} fill="#f472b6" textAnchor="end">
                {x.vr} {fmt(vr, vr < 0.1 && closed ? 2 : 1, comma)} V
              </text>
            </g>

            {/* ---------- the graph ---------- */}
            <g stroke="currentColor" strokeWidth={1} opacity={0.35}>
              <line x1={GX0} y1={GY0} x2={GX1} y2={GY0} />
              <line x1={GX0} y1={GY0} x2={GX0} y2={GY1 - 10} />
              {[1, 2, 3, 4, 5].map((t) => (
                <line key={t} x1={gx(t)} y1={GY0} x2={gx(t)} y2={GY1} strokeDasharray="3 5" />
              ))}
              <line x1={GX0} y1={gy(1)} x2={GX1} y2={gy(1)} strokeDasharray="3 5" />
              <line x1={GX0} y1={gy(0.632)} x2={gx(1)} y2={gy(0.632)} strokeDasharray="2 3" />
            </g>
            <g fontSize={15} fill="currentColor" opacity={0.75} textAnchor="middle">
              {[1, 2, 3, 4, 5].map((t) => (
                <text key={t} x={gx(t)} y={GY0 + 20}>
                  {t}τ
                </text>
              ))}
              <text x={GX1} y={GY0 + 40} textAnchor="end">
                {x.time} →
              </text>
              <text x={GX0 - 8} y={gy(1) + 4} textAnchor="end">
                10 V
              </text>
              <text x={GX0 - 8} y={gy(0.632) + 4} textAnchor="end">
                63 %
              </text>
            </g>
            <path d={curve((t) => 1 - Math.exp(-t), upTo)} fill="none" stroke="#22d3ee" strokeWidth={3} strokeLinecap="round" />
            <path d={curve((t) => Math.exp(-t), upTo)} fill="none" stroke="#fbbf24" strokeWidth={3} strokeLinecap="round" opacity={closed ? 1 : 0} />
            {closed && s < 6 && (
              <g>
                <line x1={gx(tau)} y1={GY0} x2={gx(tau)} y2={GY1} stroke="#a78bfa" strokeWidth={1.6} />
                <circle cx={gx(tau)} cy={gy(vc / V)} r={6} fill="#22d3ee" stroke="#0b1020" strokeWidth={1.5} />
                <circle cx={gx(tau)} cy={gy(i / 10)} r={6} fill="#fbbf24" stroke="#0b1020" strokeWidth={1.5} />
              </g>
            )}
            <g fontSize={16} fontWeight={700}>
              <text x={GX1} y={GY1 - 30} fill="#22d3ee" textAnchor="end">
                ━ v<tspan fontSize={11} dy={4}>C</tspan>
                <tspan dy={-4}>(t) · {x.vc}</tspan>
              </text>
              <text x={GX1} y={GY1 - 10} fill="#fbbf24" textAnchor="end" opacity={closed ? 1 : 0}>
                ━ i(t) · {x.cur}
              </text>
            </g>
          </svg>
        );
      }}
    </AnimatedDiagram>
  );
}
