"use client";

import { useState } from "react";
import { Button, DemoFrame, Slider } from "./ui";
import { useI18n, useText } from "@/i18n/client";
import { Battery, Ground, Junction, Resistor, Wire } from "../circuit/parts";
import { FlowLayer, speedFor, useDemoPause, type Pt } from "../circuit/flow";
import { eng } from "../circuit/physics";

const TXT = {
  en: {
    title: "Zener shunt regulator",
    subtitle:
      "The series resistor R drops the difference between the input and the Zener voltage. The Zener takes the current the load does not need, so the output stays near 5.1 V as long as the Zener carries current.",
    vin: "Input voltage",
    r: "Series resistor",
    rl: "Load resistance",
    disconnect: "Disconnect the load",
    connect: "Connect the load",
    pause: "Pause",
    play: "Play",
    vout: "Output voltage",
    ir: "Current in R",
    iz: "Zener current",
    il: "Load current",
    pz: "Zener power",
    pr: "Resistor power",
    ok: "Regulating: the Zener carries current, so the output stays close to 5.1 V.",
    edge: "At the edge: the Zener current is below about 1 mA, the knee of a real Zener. The output starts to sag.",
    off: "Out of regulation: the resistor and the load alone would give less than 5.1 V, so the Zener is off and the output follows the divider.",
    hot: "Regulating, but the Zener dissipates more than its 0.5 W rating. Raise R or lower V_in.",
    plotTitle: "Output voltage against input voltage",
    inSub: "in",
    outSub: "out",
    curveDiv: "without the Zener",
    curveIz: "Zener current",
    zoneOff: "Zener off",
    zoneHot: "above 0.5 W",
    model: "Model: Zener voltage 5.1 V, dynamic resistance 7 Ω, power rating 0.5 W.",
    open: "open",
  },
  ro: {
    title: "Stabilizator paralel cu diodă Zener",
    subtitle:
      "Rezistorul serie R preia diferența dintre tensiunea de intrare și tensiunea Zener. Dioda Zener ia curentul de care sarcina nu are nevoie, așa că ieșirea rămâne lângă 5,1 V cât timp prin Zener trece curent.",
    vin: "Tensiunea de intrare",
    r: "Rezistorul serie",
    rl: "Rezistența de sarcină",
    disconnect: "Deconectează sarcina",
    connect: "Conectează sarcina",
    pause: "Pauză",
    play: "Pornește",
    vout: "Tensiunea de ieșire",
    ir: "Curentul prin R",
    iz: "Curentul prin Zener",
    il: "Curentul de sarcină",
    pz: "Puterea pe Zener",
    pr: "Puterea pe rezistor",
    ok: "Stabilizează: prin Zener trece curent, deci ieșirea rămâne aproape de 5,1 V.",
    edge: "La limită: curentul prin Zener este sub circa 1 mA, cotul unei diode Zener reale. Ieșirea începe să scadă.",
    off: "Nu mai stabilizează: rezistorul și sarcina singure ar da mai puțin de 5,1 V, deci dioda Zener este blocată și ieșirea urmează divizorul.",
    hot: "Stabilizează, dar dioda Zener disipă mai mult decât puterea nominală de 0,5 W. Mărește R sau scade V_in.",
    plotTitle: "Tensiunea de ieșire în funcție de tensiunea de intrare",
    inSub: "in",
    outSub: "ieș",
    curveDiv: "fără Zener",
    curveIz: "curentul prin Zener",
    zoneOff: "Zener blocată",
    zoneHot: "peste 0,5 W",
    model: "Model: tensiune Zener 5,1 V, rezistență dinamică 7 Ω, putere nominală 0,5 W.",
    open: "în gol",
  },
};

const VZ = 5.1;
const RZ = 7;
const P_RATED = 0.5;
const I_KNEE = 1e-3;
const VIN_MAX = 20;

/** Solves the regulator: the Zener is a 5.1 V source with 7 Ω in series once it conducts, otherwise open. */
function solve(vin: number, r: number, rl: number | null) {
  // Thevenin equivalent seen by the Zener: the input through R, loaded by R_L.
  const vth = rl === null ? vin : (vin * rl) / (r + rl);
  const rth = rl === null ? r : (r * rl) / (r + rl);
  let iz = 0;
  let vout = vth;
  if (vth > VZ) {
    iz = (vth - VZ) / (rth + RZ);
    vout = VZ + RZ * iz;
  }
  const ir = (vin - vout) / r;
  const il = rl === null ? 0 : vout / rl;
  return { vout, iz, ir, il, pz: vout * iz, pr: (vin - vout) * ir };
}

/** V_out and the Zener current over the whole input range, for one R and R_L. */
function sweep(r: number, rl: number | null) {
  const n = 200;
  const pts = Array.from({ length: n + 1 }, (_, k) => {
    const v = (k / n) * VIN_MAX;
    const q = solve(v, r, rl);
    const div = rl === null ? v : (v * rl) / (r + rl);
    return { v, out: q.vout, iz: q.iz, pz: q.pz, div };
  });
  const izTop = Math.max(0.01, ...pts.map((p) => p.iz)) * 1.1;
  const vOn = rl === null ? VZ : (VZ * (r + rl)) / rl; // input voltage where the Zener starts to conduct
  const hot = pts.find((p) => p.pz > P_RATED)?.v ?? null;
  return { pts, izTop, vOn, hot };
}

// Circuit layout
const TOP = 60;
const BOT = 240;
const XB = 70;
const XN = 340;
const XL = 500;
const N: Pt = [XN, TOP];

/** A symbol with a subscript, inside an SVG text element. */
function Sub({ b, s }: { b: string; s: string }) {
  return (
    <>
      {b}
      <tspan dy={4} fontSize="0.75em">
        {s}
      </tspan>
      <tspan dy={-4}>{"\u200b"}</tspan>
    </>
  );
}

/** A symbol with a subscript, in HTML. */
function HSub({ b, s }: { b: string; s: string }) {
  return (
    <>
      {b}
      <sub>{s}</sub>
    </>
  );
}

function Zener({ x, y1, y2, on }: { x: number; y1: number; y2: number; on: boolean }) {
  // Cathode at the top (y1), anode at the bottom (y2): reverse biased by a positive node voltage.
  const m = (y1 + y2) / 2;
  const s = 13;
  return (
    <g stroke="currentColor" strokeWidth={1.8} fill="none" strokeLinejoin="round" strokeLinecap="round">
      <path d={`M${x},${y1} L${x},${m - s} M${x},${m + s} L${x},${y2}`} />
      <path d={`M${x - s},${m + s} L${x + s},${m + s} L${x},${m - s} Z`} fill="#f472b6" fillOpacity={on ? 0.45 : 0.08} />
      <path d={`M${x - s - 6},${m - s + 6} L${x - s},${m - s} L${x + s},${m - s} L${x + s + 6},${m - s - 6}`} />
    </g>
  );
}

export function ZenerRegulatorLab() {
  const x = useText(TXT);
  const { locale } = useI18n();
  const dec = (s: string) => (locale === "ro" ? s.replace(".", ",") : s);
  const [vin, setVin] = useState(12);
  const [rLog, setRLog] = useState(Math.log10(180));
  const [rlLog, setRlLog] = useState(Math.log10(330));
  const [loaded, setLoaded] = useState(true);
  const { paused, toggle } = useDemoPause();

  const r = Math.round(Math.pow(10, rLog));
  const rl = loaded ? Math.round(Math.pow(10, rlLog)) : null;
  const s = solve(vin, r, rl);

  const status = s.iz <= 0 ? "off" : s.iz < I_KNEE ? "edge" : s.pz > P_RATED ? "hot" : "ok";
  const statusColor = { ok: "#34d399", edge: "#fbbf24", off: "#f472b6", hot: "#fbbf24" }[status];

  // The plot: V_out and the Zener current over the whole input range, for the R and R_L chosen now.
  const W = 380;
  const H = 220;
  const L = 38;
  const RGT = 44;
  const T0 = 14;
  const B0 = H - 30;
  const VMAX = 8;
  const plot = sweep(r, rl);

  const px = (v: number) => L + (v / VIN_MAX) * (W - L - RGT);
  const py = (v: number) => T0 + (1 - Math.min(v, VMAX) / VMAX) * (B0 - T0);
  const pi = (i: number) => T0 + (1 - i / plot.izTop) * (B0 - T0);
  const line = (f: (p: (typeof plot.pts)[number]) => string) => plot.pts.map((p, k) => `${k ? "L" : "M"}${f(p)}`).join(" ");
  const outPath = line((p) => `${px(p.v).toFixed(1)},${py(p.out).toFixed(1)}`);
  const divPath = line((p) => `${px(p.v).toFixed(1)},${py(p.div).toFixed(1)}`);
  const izPath = line((p) => `${px(p.v).toFixed(1)},${pi(p.iz).toFixed(1)}`);

  // Charges: speed follows each current.
  const iMax = 0.1;
  const flows = [
    { points: [[XB, BOT - 110], [XB, TOP], N] as Pt[], speed: speedFor(s.ir, iMax), color: "#fbbf24" },
    { points: [N, [XN, BOT]] as Pt[], speed: speedFor(s.iz, iMax), color: "#f472b6" },
    ...(loaded ? [{ points: [N, [XL, TOP], [XL, BOT], [XN, BOT]] as Pt[], speed: speedFor(s.il, iMax), color: "#22d3ee" }] : []),
    { points: [[XN, BOT], [XB, BOT], [XB, BOT - 70]] as Pt[], speed: speedFor(s.ir, iMax), color: "#fbbf24" },
  ];

  const readouts: [string, string, string][] = [
    [x.vout, eng(s.vout, "V"), "#22d3ee"],
    [x.ir, eng(s.ir, "A"), "#fbbf24"],
    [x.iz, eng(s.iz, "A"), "#f472b6"],
    [x.il, eng(s.il, "A"), "#22d3ee"],
    [x.pz, eng(s.pz, "W"), s.pz > P_RATED ? "#fbbf24" : "currentColor"],
    [x.pr, eng(s.pr, "W"), "currentColor"],
  ];

  return (
    <DemoFrame title={x.title} subtitle={x.subtitle}>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div>
          <svg viewBox="40 15 560 270" className="w-full rounded-lg bg-inset" role="img" aria-label={x.title}>
            <Wire points={[[XB, BOT - 110], [XB, TOP], [150, TOP]]} />
            <Wire points={[[280, TOP], N]} />
            <Wire points={[N, [XN, 120]]} />
            <Wire points={[[XN, 180], [XN, BOT]]} />
            <Wire points={[[XB, BOT - 70], [XB, BOT], [XL, BOT]]} />
            <Battery a={[XB, BOT - 70]} b={[XB, BOT - 110]} value={dec(eng(vin, "V"))} labelSide="right" />
            <text x={XB + 30} y={BOT - 90} fontSize={13} fontWeight={700} fill="currentColor">
              <Sub b="V" s={x.inSub} />
            </text>
            <Resistor a={[150, TOP]} b={[280, TOP]} label="R" value={dec(eng(r, "Ω"))} />
            <Zener x={XN} y1={120} y2={180} on={s.iz > 0} />
            <g fontSize={13} fill="currentColor" textAnchor="end">
              <text x={XN - 26} y={146} fontWeight={700}>
                <Sub b="D" s="Z" />
              </text>
              <text x={XN - 26} y={161} opacity={0.75}>
                {dec(VZ.toFixed(1))} V
              </text>
            </g>
            <g opacity={loaded ? 1 : 0.3}>
              <Wire points={loaded ? [N, [XL, TOP], [XL, 120]] : [[XN, TOP], [XL - 60, TOP]]} />
              {!loaded && <Wire points={[[XL - 40, TOP - 14], [XL, TOP], [XL, 120]]} />}
              <Wire points={[[XL, 180], [XL, BOT]]} />
              <Resistor a={[XL, 120]} b={[XL, 180]} value={rl === null ? x.open : dec(eng(rl, "Ω"))} labelSide="right" />
              <text x={XL + 30} y={150} fontSize={13} fontWeight={700} fill="currentColor">
                <Sub b="R" s="L" />
              </text>
            </g>
            <Junction at={N} />
            <Junction at={[XN, BOT]} />
            <Ground at={[XN, BOT]} />
            <FlowLayer flows={flows} paused={paused} />
            {/* current labels */}
            <g fontSize={14} fontWeight={700}>
              <text x={215} y={TOP + 28} textAnchor="middle" fill="#fbbf24">
                <Sub b="I" s="R" /> = {dec(eng(s.ir, "A"))}
              </text>
              <text x={XN - 12} y={208} textAnchor="end" fill="#f472b6">
                <Sub b="I" s="Z" /> = {dec(eng(s.iz, "A"))}
              </text>
              {loaded && (
                <text x={XL - 12} y={208} textAnchor="end" fill="#22d3ee">
                  <Sub b="I" s="L" /> = {dec(eng(s.il, "A"))}
                </text>
              )}
              <text x={XN + 10} y={TOP - 12} fill="#22d3ee" fontSize={16}>
                <Sub b="V" s={x.outSub} /> = {dec(eng(s.vout, "V"))}
              </text>
            </g>
          </svg>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Button primary onClick={() => setLoaded(!loaded)}>
              {loaded ? x.disconnect : x.connect}
            </Button>
            <Button onClick={toggle}>{paused ? x.play : x.pause}</Button>
          </div>
          <p className="mt-3 rounded-lg border px-3 py-2 text-sm" style={{ borderColor: statusColor, color: statusColor }}>
            {x[status]}
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-sm sm:grid-cols-3">
            {readouts.map(([label, value, color]) => (
              <div key={label} className="rounded-lg bg-soft px-3 py-2">
                <div className="font-sans text-xs text-foreground/60">{label}</div>
                <div style={{ color }}>{dec(value)}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <Slider label={<>{x.vin} <HSub b="V" s={x.inSub} /></>} value={vin} min={0} max={VIN_MAX} step={0.1} onChange={setVin} format={(v) => dec(`${v.toFixed(1)} V`)} />
          <Slider label={<>{x.r} R</>} value={rLog} min={Math.log10(47)} max={3} step={0.005} onChange={setRLog} format={() => dec(eng(r, "Ω"))} />
          <Slider label={<>{x.rl} <HSub b="R" s="L" /></>} value={rlLog} min={2} max={4} step={0.005} onChange={setRlLog} format={() => (rl === null ? x.open : dec(eng(rl, "Ω")))} />
          <div className="text-sm font-medium text-foreground/80">{x.plotTitle}</div>
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-lg bg-inset" role="img" aria-label={x.plotTitle}>
            {/* zones */}
            <rect x={px(0)} y={T0} width={Math.max(0, px(Math.min(plot.vOn, VIN_MAX)) - px(0))} height={B0 - T0} fill="#f472b6" opacity={0.1} />
            {plot.vOn < VIN_MAX - 2 && (
              <text x={(px(0) + px(Math.min(plot.vOn, VIN_MAX))) / 2} y={T0 + 14} textAnchor="middle" fontSize={11} fill="#f472b6">
                {x.zoneOff}
              </text>
            )}
            {plot.hot !== null && (
              <g>
                <rect x={px(plot.hot)} y={T0} width={px(VIN_MAX) - px(plot.hot)} height={B0 - T0} fill="#fbbf24" opacity={0.12} />
                {VIN_MAX - plot.hot > 3 && (
                  <text x={(px(plot.hot) + px(VIN_MAX)) / 2} y={T0 + 14} textAnchor="middle" fontSize={11} fill="#fbbf24">
                    {x.zoneHot}
                  </text>
                )}
              </g>
            )}
            {/* axes */}
            <path d={`M${L},${T0} L${L},${B0} L${W - RGT},${B0} L${W - RGT},${T0}`} stroke="currentColor" opacity={0.35} fill="none" />
            {[0, 5, 10, 15, 20].map((v) => (
              <g key={v}>
                <path d={`M${px(v)},${B0} L${px(v)},${B0 + 4}`} stroke="currentColor" opacity={0.5} />
                <text x={px(v)} y={B0 + 15} textAnchor="middle" fontSize={10} fill="currentColor" opacity={0.6}>
                  {v}
                </text>
              </g>
            ))}
            {[0, 2, 4, 6, 8].map((v) => (
              <text key={v} x={L - 5} y={py(v) + 3} textAnchor="end" fontSize={10} fill="currentColor" opacity={0.6}>
                {v}
              </text>
            ))}
            <text x={W - RGT + 5} y={T0 + 8} fontSize={10} fill="#f472b6">
              {dec(eng(plot.izTop, "A", 2))}
            </text>
            <text x={W - RGT + 5} y={B0} fontSize={10} fill="#f472b6">
              0
            </text>
            <text x={(L + W - RGT) / 2} y={H - 3} textAnchor="middle" fontSize={11} fill="currentColor" opacity={0.7}>
              <Sub b="V" s={x.inSub} /> (V)
            </text>
            <text x={10} y={(T0 + B0) / 2} fontSize={11} fill="currentColor" opacity={0.7} transform={`rotate(-90 10 ${(T0 + B0) / 2})`} textAnchor="middle">
              <Sub b="V" s={x.outSub} /> (V)
            </text>
            <line x1={L} y1={py(VZ)} x2={W - RGT} y2={py(VZ)} stroke="currentColor" opacity={0.3} strokeDasharray="4 4" />
            <text x={L + 4} y={py(VZ) - 4} fontSize={10} fill="currentColor" opacity={0.6}>
              <Sub b="V" s="Z" />
            </text>
            <path d={divPath} fill="none" stroke="currentColor" opacity={0.35} strokeWidth={1.5} strokeDasharray="5 4" />
            <path d={izPath} fill="none" stroke="#f472b6" strokeWidth={2} />
            <path d={outPath} fill="none" stroke="#22d3ee" strokeWidth={2.8} />
            <line x1={px(vin)} y1={T0} x2={px(vin)} y2={B0} stroke="currentColor" opacity={0.4} strokeDasharray="3 3" />
            <circle cx={px(vin)} cy={py(s.vout)} r={4.5} fill="#22d3ee" />
            <circle cx={px(vin)} cy={pi(s.iz)} r={4} fill="#f472b6" />
          </svg>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-0.5 w-5 bg-[#22d3ee]" />
              <span>
                <HSub b="V" s={x.outSub} />
              </span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-0.5 w-5 bg-[#f472b6]" />
              {x.curveIz}
            </span>
            <span className="flex items-center gap-1.5 text-foreground/60">
              <span className="inline-block w-5 border-t border-dashed border-current" />
              {x.curveDiv}
            </span>
          </div>
          <p className="text-xs text-foreground/55">{x.model}</p>
        </div>
      </div>
    </DemoFrame>
  );
}
