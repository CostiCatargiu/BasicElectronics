"use client";

import { useMemo, useState } from "react";
import { Button, DemoFrame, Slider } from "./ui";
import { useI18n, useText } from "@/i18n/client";
import { Ground, Junction, Resistor, Wire, Arrow } from "../circuit/parts";
import { eng } from "../circuit/physics";

const TXT = {
  en: {
    title: "A sensor in a voltage divider, read by an ADC",
    subtitle:
      "The fixed resistor goes to 3.3 V and the sensor goes to ground. The middle point feeds a 10-bit ADC, which turns 0 to 3.3 V into a code from 0 to 1023.",
    ntc: "NTC thermistor",
    ldr: "Photoresistor (LDR)",
    temp: "Temperature",
    light: "Light level",
    fixed: "Fixed resistor",
    rs: "Sensor resistance",
    vout: "Output voltage",
    code: "ADC code",
    sens: "Sensitivity",
    perC: "per °C",
    perDecade: "per 10 × light",
    fixedLabel: "R fixed",
    plotY: "Vout (V)",
    best: (r: string) => `The slope is steepest here when the fixed resistor equals the sensor resistance, about ${r}.`,
    explainNtc: (mv: string, codes: string) =>
      `Near this point, 1 °C more lowers Vout by ${mv}, which is ${codes} ADC codes. Warm the sensor and its resistance falls, so Vout falls.`,
    explainLdr: (mv: string, codes: string) =>
      `Near this point, 10 times more light lowers Vout by ${mv}, which is ${codes} ADC codes. More light, less resistance, lower Vout.`,
    model: "Models: NTC 10 kΩ at 25 °C, B = 3950 K. LDR 10 kΩ at 10 lux, R ∝ lux^−0.7.",
  },
  ro: {
    title: "Un senzor într-un divizor de tensiune, citit de un ADC",
    subtitle:
      "Rezistorul fix merge la 3,3 V, iar senzorul la masă. Punctul din mijloc intră într-un ADC de 10 biți, care transformă 0 până la 3,3 V într-un cod de la 0 la 1023.",
    ntc: "Termistor NTC",
    ldr: "Fotorezistor (LDR)",
    temp: "Temperatura",
    light: "Iluminarea",
    fixed: "Rezistorul fix",
    rs: "Rezistența senzorului",
    vout: "Tensiunea de ieșire",
    code: "Codul ADC",
    sens: "Sensibilitatea",
    perC: "pe °C",
    perDecade: "la lumină de 10 ori mai multă",
    fixedLabel: "R fix",
    plotY: "Vout (V)",
    best: (r: string) => `Panta este cea mai mare aici când rezistorul fix este egal cu rezistența senzorului, circa ${r}.`,
    explainNtc: (mv: string, codes: string) =>
      `În jurul acestui punct, 1 °C în plus scade Vout cu ${mv}, adică ${codes} coduri ADC. Când senzorul se încălzește, rezistența lui scade, deci scade și Vout.`,
    explainLdr: (mv: string, codes: string) =>
      `În jurul acestui punct, de 10 ori mai multă lumină scade Vout cu ${mv}, adică ${codes} coduri ADC. Mai multă lumină, rezistență mai mică, Vout mai mic.`,
    model: "Modele: NTC de 10 kΩ la 25 °C, B = 3950 K. LDR de 10 kΩ la 10 lucși, R ∝ lux^−0,7.",
  },
};

const VCC = 3.3;
const FULL = 1023;
const STANDARD = [1000, 1500, 2200, 3300, 4700, 6800, 10000, 15000, 22000, 33000, 47000, 68000, 100000];

type Kind = "ntc" | "ldr";

/** NTC thermistor, Beta equation: R = R0 · exp(B · (1/T − 1/T0)), temperatures in kelvin. */
const ntc = (tC: number) => 10000 * Math.exp(3950 * (1 / (tC + 273.15) - 1 / 298.15));
/** Photoresistor: 10 kΩ at 10 lux, falling as lux^−0.7. */
const ldr = (lux: number) => 10000 * Math.pow(lux / 10, -0.7);

const vout = (rs: number, rf: number) => (VCC * rs) / (rs + rf);
const adc = (v: number) => Math.max(0, Math.min(FULL, Math.round((v / VCC) * FULL)));

// The x axis: temperature in °C, or log10 of the light level in lux.
const RANGE: Record<Kind, [number, number]> = { ntc: [-20, 120], ldr: [-1, 4] };
const sensorR = (kind: Kind, x: number) => (kind === "ntc" ? ntc(x) : ldr(Math.pow(10, x)));

const W = 380;
const H = 210;
const PL = 40;
const PR = 44;
const PT = 12;
const PB = 30;

export function SensorLab() {
  const x = useText(TXT);
  const { locale } = useI18n();
  const num = (s: string) => (locale === "ro" ? s.replace(".", ",") : s);

  const [kind, setKind] = useState<Kind>("ntc");
  const [temp, setTemp] = useState(25);
  const [lightLog, setLightLog] = useState(1);
  const [rfIdx, setRfIdx] = useState(6);

  const rf = STANDARD[rfIdx];
  const pos = kind === "ntc" ? temp : lightLog;
  const rs = sensorR(kind, pos);
  const v = vout(rs, rf);
  const code = adc(v);

  // Slope by a small central difference: per °C, or per decade of light.
  const h = kind === "ntc" ? 0.05 : 0.005;
  const slope = (vout(sensorR(kind, pos + h), rf) - vout(sensorR(kind, pos - h), rf)) / (2 * h);
  const dv = Math.abs(slope);
  const codes = (dv / VCC) * FULL;

  const [x0, x1] = RANGE[kind];
  const gx = (q: number) => PL + ((q - x0) / (x1 - x0)) * (W - PL - PR);
  const gy = (volts: number) => PT + (1 - volts / VCC) * (H - PT - PB);

  const curve = useMemo(() => {
    const [a, b] = RANGE[kind];
    const pts: string[] = [];
    const xs = (q: number) => PL + ((q - a) / (b - a)) * (W - PL - PR);
    const ys = (volts: number) => PT + (1 - volts / VCC) * (H - PT - PB);
    for (let k = 0; k <= 140; k++) {
      const q = a + ((b - a) * k) / 140;
      pts.push(`${k ? "L" : "M"}${xs(q).toFixed(1)},${ys(vout(sensorR(kind, q), rf)).toFixed(1)}`);
    }
    return pts.join(" ");
  }, [kind, rf]);

  const ticks =
    kind === "ntc"
      ? [-20, 0, 20, 40, 60, 80, 100, 120].map((t) => ({ q: t, label: `${t}` }))
      : [-1, 0, 1, 2, 3, 4].map((e) => ({ q: e, label: ["0.1", "1", "10", "100", "1k", "10k"][e + 1] }));

  // Colour behind the sensor: blue when cold, red when hot; yellow brightness for light.
  const heat = Math.max(0, Math.min(1, (temp + 20) / 140));
  const glow = kind === "ntc" ? `hsl(${220 - 220 * heat}, 85%, 60%)` : "#fbbf24";
  const glowOpacity = kind === "ntc" ? 0.35 : 0.08 + 0.5 * ((lightLog + 1) / 5);

  const sx = 150;
  const top: [number, number] = [sx, 40];
  const node: [number, number] = [sx, 160];
  const bottom: [number, number] = [sx, 275];
  const sensorA: [number, number] = [sx, 180];
  const sensorB: [number, number] = [sx, 262];

  return (
    <DemoFrame title={x.title} subtitle={x.subtitle}>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        <div>
          <div className="mb-3 flex flex-wrap gap-2">
            <Button primary={kind === "ntc"} onClick={() => setKind("ntc")}>
              {x.ntc}
            </Button>
            <Button primary={kind === "ldr"} onClick={() => setKind("ldr")}>
              {x.ldr}
            </Button>
          </div>
          <svg viewBox="0 0 460 310" className="w-full rounded-lg bg-inset" role="img" aria-label={x.title}>
            <circle cx={sx} cy={221} r={40} fill={glow} opacity={glowOpacity} />
            <text x={top[0]} y={top[1] - 14} textAnchor="middle" fontSize={14} fontWeight={700} fill="#f87171">
              +{num("3.3")} V
            </text>
            <circle cx={top[0]} cy={top[1] - 4} r={4} fill="none" stroke="currentColor" strokeWidth={1.8} />
            <Wire points={[[sx, 36], [sx, 50]]} />
            <Resistor a={[sx, 50]} b={[sx, 140]} label={x.fixedLabel} value={num(eng(rf, "Ω"))} labelSide="left" />
            <Wire points={[[sx, 140], node, sensorA]} />
            <Junction at={node} />
            <Resistor a={sensorA} b={sensorB} label={kind === "ntc" ? "NTC" : "LDR"} value={num(eng(rs, "Ω"))} labelSide="left" />
            {kind === "ntc" ? (
              <g stroke="currentColor" strokeWidth={1.6} fill="none">
                <path d={`M${sx - 18},${246} L${sx + 18},${196} L${sx + 28},${196}`} />
                <text x={sx + 30} y={192} fontSize={12} fill="currentColor" stroke="none">
                  −t°
                </text>
              </g>
            ) : (
              <g>
                <circle cx={sx} cy={221} r={24} fill="none" stroke="currentColor" strokeWidth={1.4} />
                <Arrow from={[sx + 52, 190]} to={[sx + 28, 208]} color="#fbbf24" width={1.8} />
                <Arrow from={[sx + 58, 206]} to={[sx + 32, 224]} color="#fbbf24" width={1.8} />
              </g>
            )}
            <Wire points={[sensorB, bottom]} />
            <Ground at={bottom} />

            <Wire points={[node, [300, 160]]} />
            <text x={225} y={150} textAnchor="middle" fontSize={13} fontWeight={700} fill="#22d3ee">
              Vout = {num(eng(v, "V"))}
            </text>
            <rect x={300} y={122} width={130} height={76} rx={8} fill="none" stroke="#7c5cff" strokeWidth={2} />
            <text x={365} y={145} textAnchor="middle" fontSize={12} fill="currentColor" opacity={0.75}>
              ADC 10 bit
            </text>
            <text x={365} y={172} textAnchor="middle" fontSize={20} fontWeight={700} fill="#7c5cff" fontFamily="monospace">
              {code}
            </text>
            <text x={365} y={190} textAnchor="middle" fontSize={10} fill="currentColor" opacity={0.6} fontFamily="monospace">
              {code.toString(2).padStart(10, "0")}
            </text>
          </svg>
          <p className="mt-2 text-xs text-foreground/55">{x.model}</p>
        </div>

        <div className="space-y-4">
          {kind === "ntc" ? (
            <Slider label={x.temp} value={temp} min={-20} max={120} step={1} onChange={setTemp} format={(q) => `${q} °C`} />
          ) : (
            <Slider
              label={x.light}
              value={lightLog}
              min={-1}
              max={4}
              step={0.01}
              onChange={setLightLog}
              format={(q) => num(`${Number(Math.pow(10, q).toPrecision(2))} lux`)}
            />
          )}
          <Slider label={x.fixed} value={rfIdx} min={0} max={STANDARD.length - 1} step={1} onChange={setRfIdx} format={() => num(eng(rf, "Ω"))} />

          <div className="grid grid-cols-2 gap-2 font-mono text-sm">
            <div className="rounded-lg bg-soft p-2">
              <div className="text-xs text-foreground/60">{x.rs}</div>
              <div className="text-[#f472b6]">{num(eng(rs, "Ω"))}</div>
            </div>
            <div className="rounded-lg bg-soft p-2">
              <div className="text-xs text-foreground/60">{x.vout}</div>
              <div className="text-[#22d3ee]">{num(eng(v, "V"))}</div>
            </div>
            <div className="rounded-lg bg-soft p-2">
              <div className="text-xs text-foreground/60">{x.code}</div>
              <div className="text-[#7c5cff]">
                {code} / {FULL}
              </div>
            </div>
            <div className="rounded-lg bg-soft p-2">
              <div className="text-xs text-foreground/60">{x.sens}</div>
              <div className="text-[#fbbf24]">
                {num(eng(dv, "V"))} {kind === "ntc" ? x.perC : x.perDecade}
              </div>
            </div>
          </div>

          <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-lg bg-inset" role="img" aria-label={`${x.plotY}, ${kind === "ntc" ? x.temp : x.light}`}>
            {[0, 1, 2, 3].map((q) => (
              <g key={q}>
                <line x1={PL} y1={gy(q)} x2={W - PR} y2={gy(q)} stroke="currentColor" opacity={0.12} />
                <text x={PL - 6} y={gy(q) + 4} textAnchor="end" fontSize={10} fill="currentColor" opacity={0.6}>
                  {q}
                </text>
              </g>
            ))}
            {[0, 512, 1023].map((c) => (
              <text key={c} x={W - PR + 6} y={gy((c / FULL) * VCC) + 4} fontSize={10} fill="#7c5cff" opacity={0.8}>
                {c}
              </text>
            ))}
            <path d={`M${PL},${PT} L${PL},${H - PB} L${W - PR},${H - PB} L${W - PR},${PT}`} stroke="currentColor" opacity={0.35} fill="none" />
            {ticks.map((t) => (
              <g key={t.q}>
                <line x1={gx(t.q)} y1={H - PB} x2={gx(t.q)} y2={H - PB + 4} stroke="currentColor" opacity={0.5} />
                <text x={gx(t.q)} y={H - PB + 15} textAnchor="middle" fontSize={10} fill="currentColor" opacity={0.6}>
                  {num(t.label)}
                </text>
              </g>
            ))}
            <text x={(PL + W - PR) / 2} y={H - 3} textAnchor="middle" fontSize={10} fill="currentColor" opacity={0.6}>
              {kind === "ntc" ? "°C" : "lux"}
            </text>
            <text x={PL + 4} y={PT + 11} fontSize={10} fill="#22d3ee">
              {x.plotY}
            </text>
            <path d={curve} fill="none" stroke="#22d3ee" strokeWidth={2.5} />
            <line x1={gx(pos)} y1={PT} x2={gx(pos)} y2={H - PB} stroke="currentColor" opacity={0.3} strokeDasharray="3 3" />
            <line x1={PL} y1={gy(v)} x2={gx(pos)} y2={gy(v)} stroke="currentColor" opacity={0.3} strokeDasharray="3 3" />
            <circle cx={gx(pos)} cy={gy(v)} r={5} fill="#f472b6" />
          </svg>

          <p className="text-sm text-foreground/70">
            {(kind === "ntc" ? x.explainNtc : x.explainLdr)(num(eng(dv, "V")), num(codes.toFixed(1)))} {x.best(num(eng(rs, "Ω")))}
          </p>
        </div>
      </div>
    </DemoFrame>
  );
}
