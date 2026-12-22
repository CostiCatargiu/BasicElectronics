"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Button, DemoFrame, Slider } from "./ui";
import { useI18n, useText } from "@/i18n/client";
import { AcSource, Arrow, Capacitor, Inductor, Resistor, Wire } from "../circuit/parts";
import { useOnScreen, type Pt } from "../circuit/flow";
import { eng } from "../circuit/physics";
import { useStartPaused } from "@/lib/motion";

const TXT = {
  en: {
    title: "Phasors of a series RL or RC circuit",
    subtitle:
      "A sine source of 10 V peak drives a resistor in series with a coil or a capacitor. Each arrow turns once per period. Its height is the value at that instant, and the dashed lines carry it to the waveforms on the right.",
    rl: "R and L in series",
    rc: "R and C in series",
    pause: "Pause",
    play: "Play",
    freq: "Frequency f",
    res: "Resistance R",
    ind: "Inductance L",
    cap: "Capacitance C",
    z: "Impedance |Z|",
    phase: "Angle of Z (φ)",
    irms: "Current (RMS)",
    xl: "Coil reactance ωL",
    xc: "Capacitor reactance 1/(ωC)",
    vr: "Voltage on R (RMS)",
    vl: "Voltage on L (RMS)",
    vc: "Voltage on C (RMS)",
    source: "source V",
    current: "current I",
    wave: "v(t) and i(t), two periods",
    scale: "The current arrow and curve use their own scale, so their size stays readable.",
    slow: (period: string) => `Slowed down: one turn takes 4 s here, instead of ${period}.`,
    lag: (deg: string, dt: string) => `The current lags the source voltage by ${deg}, which is ${dt} in time.`,
    lead: (deg: string, dt: string) => `The current leads the source voltage by ${deg}, which is ${dt} in time.`,
    domR: "R is larger than the reactance, so the circuit behaves mostly like a resistor and the angle is small.",
    domL: "ωL is larger than R, so the coil sets the current and the angle approaches 90°. Raise f and watch it grow.",
    domC: "1/(ωC) is larger than R, so the capacitor sets the current and the angle approaches 90°. Raise f and watch it shrink.",
  },
  ro: {
    title: "Fazorii unui circuit RL sau RC serie",
    subtitle:
      "O sursă sinusoidală de 10 V vârf alimentează un rezistor în serie cu o bobină sau cu un condensator. Fiecare săgeată face o rotație pe perioadă. Înălțimea ei este valoarea din acel moment, iar liniile punctate o duc la formele de undă din dreapta.",
    rl: "R și L în serie",
    rc: "R și C în serie",
    pause: "Pauză",
    play: "Redă",
    freq: "Frecvența f",
    res: "Rezistența R",
    ind: "Inductanța L",
    cap: "Capacitatea C",
    z: "Impedanța |Z|",
    phase: "Unghiul lui Z (φ)",
    irms: "Curentul (efectiv)",
    xl: "Reactanța bobinei ωL",
    xc: "Reactanța condensatorului 1/(ωC)",
    vr: "Tensiunea pe R (efectivă)",
    vl: "Tensiunea pe L (efectivă)",
    vc: "Tensiunea pe C (efectivă)",
    source: "sursa V",
    current: "curentul I",
    wave: "v(t) și i(t), două perioade",
    scale: "Săgeata și curba curentului au scara lor, ca să rămână ușor de citit.",
    slow: (period: string) => `Încetinit: o rotație durează aici 4 s, în loc de ${period}.`,
    lag: (deg: string, dt: string) => `Curentul este defazat în urma tensiunii sursei cu ${deg}, adică ${dt} în timp.`,
    lead: (deg: string, dt: string) => `Curentul este defazat înaintea tensiunii sursei cu ${deg}, adică ${dt} în timp.`,
    domR: "R este mai mare decât reactanța, deci circuitul se poartă mai ales ca un rezistor, iar unghiul este mic.",
    domL: "ωL este mai mare decât R, deci bobina stabilește curentul, iar unghiul se apropie de 90°. Crește f și urmărește cum crește.",
    domC: "1/(ωC) este mai mare decât R, deci condensatorul stabilește curentul, iar unghiul se apropie de 90°. Crește f și urmărește cum scade.",
  },
};

const VP = 10; // source peak voltage
const SPIN = (2 * Math.PI) / 4; // on screen one turn takes 4 s
const START = Math.PI / 3; // where a paused diagram stands

// Phasor circle and waveform plot share the vertical scale: RAD pixels is VP volts.
const CX = 150;
const CY = 150;
const RAD = 110;
const IRAD = 0.62 * RAD;
const PX0 = 300;
const PX1 = 745;

const C_V = "#7c5cff";
const C_R = "#22d3ee";
const C_X = "#f472b6";
const C_I = "#fbbf24";
const C_A = "#34d399";

const nice = (q: number) => Number(q.toPrecision(2));

export function PhasorLab() {
  const x = useText(TXT);
  const { locale } = useI18n();
  const num = (s: string) => (locale === "ro" ? s.replace(/(\d)\.(\d)/g, "$1,$2") : s);

  const [mode, setMode] = useState<"rl" | "rc">("rc");
  const [fLog, setFLog] = useState(2); // 100 Hz
  const [rLog, setRLog] = useState(3); // 1 kΩ
  const [lLog, setLLog] = useState(0); // 1 H
  const [cLog, setCLog] = useState(-6); // 1 µF
  const [userPlay, setUserPlay] = useState<boolean | null>(null);
  const [theta, setTheta] = useState(START);

  const ref = useRef<SVGSVGElement>(null);
  const visible = useOnScreen(ref);
  const startPaused = useStartPaused();
  const playing = userPlay ?? !startPaused;
  const running = visible && playing;

  useEffect(() => {
    if (!running) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.1, Math.max(0, (now - last) / 1000));
      last = now;
      setTheta((a) => (a + dt * SPIN) % (4 * Math.PI));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running]);

  const f = nice(Math.pow(10, fLog));
  const r = nice(Math.pow(10, rLog));
  const l = nice(Math.pow(10, lLog));
  const c = nice(Math.pow(10, cLog));
  const isRL = mode === "rl";

  const calc = useMemo(() => {
    const w = 2 * Math.PI * f;
    const react = isRL ? w * l : -1 / (w * c); // signed reactance: + for a coil, - for a capacitor
    const zMag = Math.hypot(r, react);
    const phi = Math.atan2(react, r); // angle of Z; the current is at -phi from the source voltage
    const ip = VP / zMag;
    return { w, react, zMag, phi, ip, vr: ip * r, vx: ip * Math.abs(react), period: 1 / f };
  }, [f, r, l, c, isRL]);
  const { react, zMag, phi, ip, vr, vx, period } = calc;

  // Waveforms over two periods (angle 0 to 4π), in screen units.
  const waves = useMemo(() => {
    const gx = (a: number) => PX0 + (a / (4 * Math.PI)) * (PX1 - PX0);
    const v: string[] = [];
    const i: string[] = [];
    for (let k = 0; k <= 200; k++) {
      const a = (k / 200) * 4 * Math.PI;
      v.push(`${k ? "L" : "M"}${gx(a).toFixed(1)},${(CY - RAD * Math.sin(a)).toFixed(1)}`);
      i.push(`${k ? "L" : "M"}${gx(a).toFixed(1)},${(CY - IRAD * Math.sin(a - phi)).toFixed(1)}`);
    }
    return { v: v.join(" "), i: i.join(" ") };
  }, [phi]);

  const gx = (a: number) => PX0 + (a / (4 * Math.PI)) * (PX1 - PX0);
  const at = (len: number, ang: number, from: Pt = [CX, CY]): Pt => [from[0] + len * Math.cos(ang), from[1] - len * Math.sin(ang)];

  // Phasors at this instant: V at theta, I and V_R at theta - phi, V_X a quarter turn from I.
  const aI = theta - phi;
  const aX = aI + (react >= 0 ? Math.PI / 2 : -Math.PI / 2);
  const tipV = at(RAD, theta);
  const tipR = at((vr / VP) * RAD, aI);
  const tipX = at((vx / VP) * RAD, aX, tipR);
  const tipI = at(IRAD, aI);

  // Arc for the angle between I and V.
  const arcR = 34;
  const a1 = at(arcR, aI);
  const a2 = at(arcR, theta);
  const arcLabel = at(arcR + 13, theta - phi / 2);

  const cur = theta % (4 * Math.PI);
  const cx = gx(cur);
  const yV = CY - RAD * Math.sin(theta);
  const yI = CY - IRAD * Math.sin(aI);

  // Rising zero crossings in the second period: v at 2π, i at 2π + phi.
  const zV = gx(2 * Math.PI);
  const zI = gx(2 * Math.PI + phi);

  const deg = Math.abs((phi * 180) / Math.PI);
  const degText = num(`${deg.toFixed(1)}°`);
  const dtText = num(eng(Math.abs(phi) / calc.w, "s"));
  const xName = isRL ? "L" : "C";

  const readouts: [string, string][] = [
    [x.z, num(eng(zMag, "Ω"))],
    [x.phase, num(`${((phi * 180) / Math.PI).toFixed(1)}°`)],
    [x.irms, num(eng(ip / Math.SQRT2, "A"))],
    [isRL ? x.xl : x.xc, num(eng(Math.abs(react), "Ω"))],
    [x.vr, num(eng(vr / Math.SQRT2, "V"))],
    [isRL ? x.vl : x.vc, num(eng(vx / Math.SQRT2, "V"))],
  ];

  const sub = (main: string, s: string) => (
    <>
      {main}
      <tspan fontSize={10} dy={3}>
        {s}
      </tspan>
    </>
  );

  return (
    <DemoFrame title={x.title} subtitle={x.subtitle}>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <div>
          <svg ref={ref} viewBox="0 0 760 300" className="w-full rounded-lg bg-inset" role="img" aria-label={`${x.title}. ${isRL ? x.lag(degText, dtText) : x.lead(degText, dtText)}`}>
            {/* phasor circle */}
            <circle cx={CX} cy={CY} r={RAD} fill="none" stroke="currentColor" opacity={0.18} strokeDasharray="4 4" />
            <path d={`M${CX - RAD - 10},${CY} L${CX + RAD + 10},${CY} M${CX},${CY - RAD - 10} L${CX},${CY + RAD + 10}`} stroke="currentColor" opacity={0.25} />
            <path
              d={`M${a1[0].toFixed(1)},${a1[1].toFixed(1)} A${arcR},${arcR} 0 0 ${phi >= 0 ? 0 : 1} ${a2[0].toFixed(1)},${a2[1].toFixed(1)}`}
              fill="none"
              stroke={C_A}
              strokeWidth={2}
            />
            {deg > 4 && (
              <text x={arcLabel[0]} y={arcLabel[1] + 4} fontSize={12} textAnchor="middle" fill={C_A} fontWeight={700}>
                φ
              </text>
            )}
            <Arrow from={[CX, CY]} to={tipR} color={C_R} width={3} />
            <Arrow from={tipR} to={tipX} color={C_X} width={3} />
            <Arrow from={[CX, CY]} to={tipV} color={C_V} width={3.2} />
            <Arrow from={[CX, CY]} to={tipI} color={C_I} width={2.2} />

            {/* projections from the arrow tips to the waveforms */}
            <line x1={tipV[0]} y1={tipV[1]} x2={cx} y2={yV} stroke={C_V} strokeDasharray="3 4" opacity={0.6} />
            <line x1={tipI[0]} y1={tipI[1]} x2={cx} y2={yI} stroke={C_I} strokeDasharray="3 4" opacity={0.6} />

            {/* legend */}
            <g fontSize={12} fontWeight={700}>
              <text x={10} y={18} fill={C_V}>
                V
              </text>
              <text x={30} y={18} fill={C_R}>
                {sub("V", "R")}
              </text>
              <text x={58} y={18} fill={C_X}>
                {sub("V", xName)}
              </text>
              <text x={86} y={18} fill={C_I}>
                I
              </text>
            </g>

            {/* waveforms */}
            <path d={`M${PX0},${CY} L${PX1},${CY}`} stroke="currentColor" opacity={0.3} />
            <path d={`M${PX0},${CY - RAD - 8} L${PX0},${CY + RAD + 8}`} stroke="currentColor" opacity={0.3} />
            {[1, 2].map((k) => (
              <path key={k} d={`M${gx(k * 2 * Math.PI)},${CY - 4} L${gx(k * 2 * Math.PI)},${CY + 4}`} stroke="currentColor" opacity={0.5} />
            ))}
            <text x={PX1} y={CY + RAD + 30} fontSize={11} textAnchor="end" fill="currentColor" opacity={0.65}>
              T = 1/f = {num(eng(period, "s"))}
            </text>
            <path d={waves.v} fill="none" stroke={C_V} strokeWidth={2.5} />
            <path d={waves.i} fill="none" stroke={C_I} strokeWidth={2.5} />
            <line x1={cx} y1={CY - RAD - 8} x2={cx} y2={CY + RAD + 8} stroke="currentColor" opacity={0.3} strokeDasharray="3 3" />
            <circle cx={cx} cy={yV} r={4.5} fill={C_V} />
            <circle cx={cx} cy={yI} r={4.5} fill={C_I} />
            <text x={PX0 + 6} y={18} fontSize={12} fill={C_V} fontWeight={700}>
              v(t)
            </text>
            <text x={PX0 + 46} y={18} fontSize={12} fill={C_I} fontWeight={700}>
              i(t)
            </text>
            <text x={PX1} y={18} fontSize={11} fill="currentColor" textAnchor="end" opacity={0.6}>
              {x.wave}
            </text>

            {/* time shift between the rising zero crossings */}
            <circle cx={zV} cy={CY} r={3.5} fill={C_V} />
            <circle cx={zI} cy={CY} r={3.5} fill={C_I} />
            <path d={`M${zV},${CY} L${zV},${CY + RAD + 14} M${zI},${CY} L${zI},${CY + RAD + 14}`} stroke={C_A} strokeWidth={1} opacity={0.5} strokeDasharray="2 3" />
            <path d={`M${zV},${CY + RAD + 14} L${zI},${CY + RAD + 14}`} stroke={C_A} strokeWidth={2.5} />
            <text x={(zV + zI) / 2} y={CY + RAD + 30} fontSize={11} textAnchor="middle" fill={C_A} fontWeight={700}>
              Δt = {dtText}
            </text>
          </svg>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Button primary={isRL} onClick={() => setMode("rl")}>
              {x.rl}
            </Button>
            <Button primary={!isRL} onClick={() => setMode("rc")}>
              {x.rc}
            </Button>
            <Button onClick={() => setUserPlay(!playing)}>{playing ? x.pause : x.play}</Button>
            <span className="ml-auto text-xs text-foreground/55">{x.slow(num(eng(period, "s")))}</span>
          </div>
          <p className="mt-3 text-sm text-foreground/80">
            {isRL ? x.lag(degText, dtText) : x.lead(degText, dtText)} {Math.abs(react) > r ? (isRL ? x.domL : x.domC) : x.domR}
          </p>
          <p className="mt-1 text-xs text-foreground/55">{x.scale}</p>
        </div>

        <div className="space-y-4">
          <svg viewBox="0 0 420 170" className="w-full rounded-lg bg-inset" role="img" aria-label={isRL ? x.rl : x.rc}>
            <Wire points={[[120, 45], [160, 45]]} />
            <Wire points={[[270, 45], [320, 45], [320, 55]]} />
            <Wire points={[[320, 125], [320, 140], [120, 140], [120, 135]]} />
            <Wire points={[[120, 55], [120, 45]]} />
            <AcSource a={[120, 135]} b={[120, 55]} label="V" value={num(`${VP} V, ${eng(f, "Hz")}`)} labelSide="left" />
            <Resistor a={[160, 45]} b={[270, 45]} value={num(eng(r, "Ω"))} label="R" />
            {isRL ? (
              <Inductor a={[320, 55]} b={[320, 125]} label="L" value={num(eng(l, "H"))} labelSide="right" color={C_X} />
            ) : (
              <Capacitor a={[320, 55]} b={[320, 125]} label="C" value={num(eng(c, "F"))} labelSide="right" color={C_X} />
            )}
          </svg>
          <Slider label={x.freq} value={fLog} min={1} max={4} step={0.01} onChange={setFLog} format={() => num(eng(f, "Hz"))} />
          <Slider label={x.res} value={rLog} min={1} max={4} step={0.01} onChange={setRLog} format={() => num(eng(r, "Ω"))} />
          {isRL ? (
            <Slider label={x.ind} value={lLog} min={-3} max={0.5} step={0.01} onChange={setLLog} format={() => num(eng(l, "H"))} />
          ) : (
            <Slider label={x.cap} value={cLog} min={-8} max={-4} step={0.01} onChange={setCLog} format={() => num(eng(c, "F"))} />
          )}
          <dl className="grid grid-cols-2 gap-2 text-sm">
            {readouts.map(([k, val]) => (
              <div key={k} className="rounded-lg bg-soft p-2.5">
                <dt className="text-xs text-foreground/60">{k}</dt>
                <dd className="font-mono">{val}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </DemoFrame>
  );
}
