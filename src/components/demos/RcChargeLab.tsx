"use client";

import { useEffect, useRef, useState } from "react";
import { Button, DemoFrame, Slider } from "./ui";
import { useText } from "@/i18n/client";
import { Battery, Capacitor, Junction, Resistor, Switch, Wire } from "../circuit/parts";
import { FlowLayer, speedFor, type Pt } from "../circuit/flow";
import { capCurrent, capVoltage, eng, tau } from "../circuit/physics";

const TXT = {
  en: {
    title: "Charging a capacitor through a resistor",
    subtitle: "Close the switch. The current starts at V / R and fades as the capacitor fills. After one time constant τ = R · C the capacitor has reached 63 % of V.",
    close: "Close the switch",
    open: "Open and discharge",
    reset: "Reset",
    source: "Source V",
    resistance: "Resistance R",
    capacitance: "Capacitance C",
    tau: "Time constant τ",
    time: "Time t",
    vc: "Capacitor voltage",
    i: "Current",
    curveV: "voltage across C",
    curveI: "current",
    slow: "Time runs 4 times faster than on a clock, so a long τ stays watchable.",
    after: "After 5 τ the capacitor is within 1 % of V.",
    plates: "stored charge",
  },
  ro: {
    title: "Încărcarea unui condensator printr-un rezistor",
    subtitle: "Închide întrerupătorul. Curentul pornește de la V / R și scade pe măsură ce se umple condensatorul. După o constantă de timp τ = R · C condensatorul a ajuns la 63 % din V.",
    close: "Închide întrerupătorul",
    open: "Deschide și descarcă",
    reset: "Reia",
    source: "Sursa V",
    resistance: "Rezistența R",
    capacitance: "Capacitatea C",
    tau: "Constanta de timp τ",
    time: "Timpul t",
    vc: "Tensiunea pe condensator",
    i: "Curentul",
    curveV: "tensiunea pe C",
    curveI: "curentul",
    slow: "Timpul trece de 4 ori mai repede decât pe un ceas, ca un τ lung să rămână ușor de urmărit.",
    after: "După 5 τ condensatorul este la mai puțin de 1 % de V.",
    plates: "sarcină stocată",
  },
};

const BL: Pt = [90, 230];
const TL: Pt = [90, 50];
const TR: Pt = [480, 50];
const BR: Pt = [480, 230];
const SPEEDUP = 4;

export function RcChargeLab() {
  const x = useText(TXT);
  const [v, setV] = useState(10);
  const [rLog, setRLog] = useState(3); // 1 kΩ
  const [cLog, setCLog] = useState(-3.3); // ≈ 500 µF
  const [closed, setClosed] = useState(false);
  const [t, setT] = useState(0); // seconds since the switch closed
  const [vStart, setVStart] = useState(0); // capacitor voltage when charging started (for a partial charge)
  const [vNow, setVNow] = useState(0);
  const raf = useRef(0);
  const clock = useRef({ last: 0, t: 0 });

  const r = Math.round(Math.pow(10, rLog));
  const c = Math.pow(10, cLog);
  const tc = tau(r, c);

  // The capacitor voltage follows the closed-form curve; when the switch opens it discharges through R
  // with the same time constant, so both directions use the formula that physics gives.
  const vCap = closed ? vStart + (v - vStart) * (1 - Math.exp(-t / tc)) : vNow * Math.exp(-t / tc);
  const iNow = closed ? ((v - vStart) / r) * Math.exp(-t / tc) : -(vNow / r) * Math.exp(-t / tc);

  useEffect(() => {
    clock.current = { last: performance.now(), t: 0 };
    const tick = (now: number) => {
      const dt = (now - clock.current.last) / 1000;
      clock.current.last = now;
      clock.current.t += dt * SPEEDUP;
      setT(clock.current.t);
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [closed]);

  const toggle = () => {
    // Remember where the capacitor is, then start a new curve from there.
    if (closed) {
      setVNow(vCap);
    } else {
      setVStart(vCap);
    }
    setT(0);
    setClosed(!closed);
  };

  const reset = () => {
    setClosed(false);
    setVStart(0);
    setVNow(0);
    setT(0);
  };

  // The graph, for the curve that is running now. Charging: the voltage rises from v0 to V and the
  // current falls from (V - v0) / R. Discharging: both fall from where they were. Time axis: 6 tau.
  const W = 360;
  const H = 150;
  const tMax = 6 * tc;
  const gx = (s: number) => 36 + (s / tMax) * (W - 50);
  const gy = (volts: number) => 12 + (1 - volts / v) * (H - 30);
  const iTop = Math.max(1e-12, closed ? (v - vStart) / r : vNow / r);
  const gi = (amps: number) => 12 + (1 - amps / iTop) * (H - 30);
  const curveV: string[] = [];
  const curveI: string[] = [];
  for (let k = 0; k <= 60; k++) {
    const s = (k / 60) * tMax;
    const volts = closed ? capVoltage(v - vStart, r, c, s) + vStart : vNow * Math.exp(-s / tc);
    const amps = closed ? capCurrent(v - vStart, r, c, s) : (vNow / r) * Math.exp(-s / tc);
    curveV.push(`${k ? "L" : "M"}${gx(s).toFixed(1)},${gy(volts).toFixed(1)}`);
    curveI.push(`${k ? "L" : "M"}${gx(s).toFixed(1)},${gi(amps).toFixed(1)}`);
  }
  const maxI = 12 / 100;
  const sp = speedFor(Math.abs(iNow), maxI, 150) * (closed ? 1 : -1);
  const fill = Math.max(0, Math.min(1, vCap / v));
  const showT = Math.min(t, tMax);

  return (
    <DemoFrame title={x.title} subtitle={x.subtitle}>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div>
          <svg viewBox="0 0 580 290" className="w-full rounded-lg bg-inset" role="img" aria-label={x.title}>
            <Wire points={[TL, [150, 50]]} />
            <Wire points={[[300, 50], [320, 50]]} />
            <Wire points={[[400, 50], TR]} />
            <Wire points={[TR, [480, 110]]} />
            <Wire points={[[480, 170], BR, BL]} />
            <Battery a={BL} b={TL} label="V" value={`${v} V`} labelSide="left" />
            <Resistor a={[150, 50]} b={[300, 50]} label="R" value={eng(r, "Ω")} />
            <Switch a={[320, 50]} b={[400, 50]} closed={closed} />
            <Capacitor a={[480, 110]} b={[480, 170]} label="C" value={eng(c, "F")} labelSide="right" />
            <Junction at={TR} />
            {/* the capacitor plates fill with charge as the voltage rises */}
            <rect x={452} y={140 - 24 * fill} width={56} height={Math.max(0, 48 * fill)} fill="#22d3ee" opacity={0.18} />
            <text x={440} y={144} textAnchor="end" fontSize={11} fill="currentColor" opacity={0.7}>
              {x.plates}
            </text>
            <FlowLayer
              flows={[
                { points: [BL, TL, [150, 50], [300, 50], [400, 50], TR, [480, 110]], speed: sp, spacing: 30 },
                { points: [[480, 170], BR, BL], speed: sp, spacing: 30 },
              ]}
            />
            <g transform="translate(40,258)" fontSize={13}>
              <text fill="#22d3ee" fontWeight={700}>
                {x.vc}: {eng(vCap, "V")}
              </text>
              <text x={250} fill="#fbbf24" fontWeight={700}>
                {x.i}: {eng(Math.abs(iNow), "A")}
              </text>
            </g>
          </svg>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button primary onClick={toggle}>
              {closed ? x.open : x.close}
            </Button>
            <Button onClick={reset}>{x.reset}</Button>
            <span className="ml-auto self-center font-mono text-xs text-foreground/60">
              {x.time}: {eng(t, "s")} ({(t / tc).toFixed(1)} τ)
            </span>
          </div>
          <p className="mt-2 text-xs text-foreground/55">{x.slow}</p>
        </div>

        <div className="space-y-4">
          <Slider label={x.source} value={v} min={2} max={12} step={1} onChange={setV} format={(q) => `${q} V`} />
          <Slider label={x.resistance} value={rLog} min={2} max={4} step={0.01} onChange={setRLog} format={() => eng(r, "Ω")} />
          <Slider label={x.capacitance} value={cLog} min={-4} max={-2.5} step={0.01} onChange={setCLog} format={() => eng(c, "F")} />
          <div className="rounded-lg bg-soft p-3 font-mono text-sm">
            {x.tau} = R · C = {eng(r, "Ω")} · {eng(c, "F")} = <span className="text-accent-2">{eng(tc, "s")}</span>
          </div>
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-lg bg-inset" role="img" aria-label={`${x.curveV}, ${x.curveI}`}>
            <path d={`M36,${H - 18} L${W - 10},${H - 18} M36,12 L36,${H - 18}`} stroke="currentColor" opacity={0.35} fill="none" />
            {[1, 2, 3, 4, 5].map((k) => (
              <g key={k}>
                <path d={`M${gx(k * tc)},${H - 18} L${gx(k * tc)},${H - 14}`} stroke="currentColor" opacity={0.5} />
                <text x={gx(k * tc)} y={H - 3} textAnchor="middle" fontSize={10} fill="currentColor" opacity={0.6}>
                  {k}τ
                </text>
              </g>
            ))}
            <path d={curveV.join(" ")} fill="none" stroke="#22d3ee" strokeWidth={2.5} />
            <path d={curveI.join(" ")} fill="none" stroke="#fbbf24" strokeWidth={2.5} />
            <line x1={gx(showT)} y1={12} x2={gx(showT)} y2={H - 18} stroke="currentColor" opacity={0.35} strokeDasharray="3 3" />
            <circle cx={gx(showT)} cy={gy(vCap)} r={4} fill="#22d3ee" />
            <circle cx={gx(showT)} cy={gi(Math.abs(iNow))} r={4} fill="#fbbf24" />
            <text x={W - 12} y={H - 40} textAnchor="end" fontSize={11} fill="#22d3ee">
              {x.curveV}
            </text>
            <text x={W - 12} y={H - 28} textAnchor="end" fontSize={11} fill="#fbbf24">
              {x.curveI}
            </text>
          </svg>
          <p className="text-xs text-foreground/55">{x.after}</p>
        </div>
      </div>
    </DemoFrame>
  );
}
