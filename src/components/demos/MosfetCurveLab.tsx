"use client";

import { useId, useMemo, useState, type ReactNode } from "react";
import { Button, DemoFrame, Slider } from "./ui";
import { useI18n, useText } from "@/i18n/client";
import { eng } from "../circuit/physics";

const TXT = {
  en: {
    title: "Output characteristics of an n-MOS transistor",
    subtitle:
      "Each curve is the drain current for one gate voltage. The yellow load line is every point the drain resistor allows. The transistor sits where the load line crosses the curve of the chosen V_GS.",
    vgs: "Gate voltage V_GS",
    vdd: "Supply V_DD",
    rd: "Drain resistor R_D",
    lambdaOn: "Channel-length modulation: on (λ = 0.02 /V)",
    lambdaOff: "Channel-length modulation: off",
    model: "Model: k = 2 mA/V², V_th = 1 V, I_D = k/2 · (V_GS − V_th)² in saturation.",
    id: "Drain current I_D",
    vds: "Drain-source voltage V_DS",
    region: "Region",
    vov: "Overdrive V_GS − V_th",
    rds: "Channel resistance V_DS / I_D",
    pd: "Power in the transistor",
    cutoff: "cut-off",
    triode: "triode",
    saturation: "saturation",
    loadLine: "load line",
    boundary: "V_DS = V_GS − V_th",
    explainCut: "V_GS is below V_th = 1 V. There is no channel, so I_D = 0 and the whole supply sits across the transistor: V_DS = V_DD.",
    explainSat:
      "V_DS is larger than V_GS − V_th = {vov}, so the channel is pinched off near the drain. The current hardly depends on V_DS: the transistor acts as a current source set by V_GS. This is the region for amplifiers.",
    explainTri:
      "V_DS is smaller than V_GS − V_th = {vov}, so the channel reaches the drain. The transistor acts as a resistor of about {r}, controlled by V_GS. This is the region for a switch that is on.",
  },
  ro: {
    title: "Caracteristicile de ieșire ale unui tranzistor n-MOS",
    subtitle:
      "Fiecare curbă este curentul de drenă pentru o tensiune de grilă. Dreapta de sarcină galbenă cuprinde toate punctele permise de rezistorul de drenă. Tranzistorul stă acolo unde dreapta de sarcină taie curba pentru V_GS ales.",
    vgs: "Tensiunea de grilă V_GS",
    vdd: "Alimentarea V_DD",
    rd: "Rezistorul de drenă R_D",
    lambdaOn: "Modularea lungimii canalului: activă (λ = 0,02 /V)",
    lambdaOff: "Modularea lungimii canalului: oprită",
    model: "Model: k = 2 mA/V², V_th = 1 V, I_D = k/2 · (V_GS − V_th)² în saturație.",
    id: "Curentul de drenă I_D",
    vds: "Tensiunea drenă-sursă V_DS",
    region: "Regiunea",
    vov: "Tensiunea efectivă (overdrive) V_GS − V_th",
    rds: "Rezistența canalului V_DS / I_D",
    pd: "Puterea disipată în tranzistor",
    cutoff: "blocare",
    triode: "triodă",
    saturation: "saturație",
    loadLine: "dreapta de sarcină",
    boundary: "V_DS = V_GS − V_th",
    explainCut: "V_GS este sub V_th = 1 V. Nu există canal, deci I_D = 0 și toată tensiunea de alimentare cade pe tranzistor: V_DS = V_DD.",
    explainSat:
      "V_DS este mai mare decât V_GS − V_th = {vov}, deci canalul este strangulat lângă drenă. Curentul aproape nu depinde de V_DS: tranzistorul se comportă ca o sursă de curent comandată de V_GS. Aceasta este regiunea pentru amplificatoare.",
    explainTri:
      "V_DS este mai mic decât V_GS − V_th = {vov}, deci canalul ajunge până la drenă. Tranzistorul se comportă ca un rezistor de circa {r}, comandat de V_GS. Aceasta este regiunea unui comutator închis.",
  },
};

const K = 2e-3; // A/V²
const VTH = 1; // V
const LAMBDA = 0.02; // 1/V
const VMAX = 15; // V, the V_DS axis
const IMAX = 20e-3; // A, the I_D axis
const FAMILY = [2, 3, 4, 5];

type Region = "cutoff" | "triode" | "saturation";

function drainCurrent(vgs: number, vds: number, lambda: number) {
  const vov = vgs - VTH;
  if (vov <= 0) return 0;
  const clm = 1 + lambda * vds;
  if (vds < vov) return K * (vov * vds - (vds * vds) / 2) * clm;
  return (K / 2) * vov * vov * clm;
}

/** Where the load line I = (V_DD - V_DS) / R_D crosses the curve: bisection, the difference rises with V_DS. */
function operatingPoint(vgs: number, vdd: number, rd: number, lambda: number) {
  let lo = 0;
  let hi = vdd;
  for (let n = 0; n < 60; n++) {
    const mid = (lo + hi) / 2;
    if (drainCurrent(vgs, mid, lambda) - (vdd - mid) / rd > 0) hi = mid;
    else lo = mid;
  }
  const vds = (lo + hi) / 2;
  const id = vgs <= VTH ? 0 : (vdd - vds) / rd;
  const region: Region = vgs <= VTH ? "cutoff" : vds < vgs - VTH ? "triode" : "saturation";
  return { vds: vgs <= VTH ? vdd : vds, id, region };
}

const W = 560;
const H = 360;
const L = 56;
const R = 18;
const T = 14;
const B = 44;
const gx = (v: number) => L + (v / VMAX) * (W - L - R);
const gy = (i: number) => T + (1 - i / IMAX) * (H - T - B);

const REGION_COLOR: Record<Region, string> = { cutoff: "#f472b6", triode: "#22d3ee", saturation: "#34d399" };

/** Shows "V_GS" as V with a subscript GS. */
function rich(s: string): ReactNode {
  const parts = s.split(/([VIR])_([A-Za-z]+)/g);
  const out: ReactNode[] = [];
  for (let n = 0; n < parts.length; n += 3) {
    if (parts[n]) out.push(parts[n]);
    if (n + 2 < parts.length) {
      out.push(
        <span key={n}>
          {parts[n + 1]}
          <sub>{parts[n + 2]}</sub>
        </span>,
      );
    }
  }
  return out;
}

export function MosfetCurveLab() {
  const x = useText(TXT);
  const { locale } = useI18n();
  const [vgs, setVgs] = useState(3);
  const [vdd, setVdd] = useState(12);
  const [rdLog, setRdLog] = useState(Math.log10(1500));
  const [clm, setClm] = useState(false);
  const clipId = `mosfet-plot-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  const lambda = clm ? LAMBDA : 0;
  const rd = Math.round(Math.pow(10, rdLog) / 10) * 10;
  const fmt = (s: string) => (locale === "ro" ? s.replace(/(\d)\.(\d)/g, "$1,$2") : s);
  const num = (v: number, unit: string) => fmt(eng(v, unit));

  const curves = useMemo(() => {
    const path = (g: number) => {
      const pts: string[] = [];
      for (let k = 0; k <= 120; k++) {
        const v = (k / 120) * VMAX;
        const i = Math.min(drainCurrent(g, v, lambda), IMAX * 1.02);
        pts.push(`${k ? "L" : "M"}${gx(v).toFixed(1)},${gy(i).toFixed(1)}`);
      }
      return pts.join(" ");
    };
    // Boundary between the regions: V_DS = V_ov, so I = k/2 · V_DS² · (1 + λ V_DS).
    const edge: [number, number][] = [];
    for (let k = 0; k <= 60; k++) {
      const v = (k / 60) * 5;
      const i = (K / 2) * v * v * (1 + lambda * v);
      if (i > IMAX) {
        let lo = 0;
        let hi = v;
        for (let n = 0; n < 40; n++) {
          const m = (lo + hi) / 2;
          if ((K / 2) * m * m * (1 + lambda * m) > IMAX) hi = m;
          else lo = m;
        }
        edge.push([lo, IMAX]);
        break;
      }
      edge.push([v, i]);
    }
    const edgePts = edge.map(([v, i]) => `${gx(v).toFixed(1)},${gy(i).toFixed(1)}`);
    const top = edge[edge.length - 1][0];
    return {
      family: FAMILY.map((g) => ({ g, d: path(g), yEnd: gy(Math.min(drainCurrent(g, VMAX * 0.97, lambda), IMAX)) })),
      edge: `M${edgePts.join(" L")}`,
      triode: `M${edgePts.join(" L")} L${gx(0)},${gy(IMAX)} Z`,
      saturation: `M${edgePts.join(" L")} L${gx(VMAX)},${gy(IMAX)} L${gx(VMAX)},${gy(0)} Z`,
      edgeTop: top,
      path,
    };
  }, [lambda]);

  const selected = useMemo(() => curves.path(vgs), [curves, vgs]);
  const q = operatingPoint(vgs, vdd, rd, lambda);
  const vov = Math.max(0, vgs - VTH);

  // Load line from (0, V_DD / R_D) to (V_DD, 0), cut at the top of the plot.
  const iShort = vdd / rd;
  const llStart: [number, number] = iShort > IMAX ? [vdd - IMAX * rd, IMAX] : [0, iShort];

  const explain =
    q.region === "cutoff"
      ? x.explainCut
      : (q.region === "saturation" ? x.explainSat : x.explainTri)
          .replace("{vov}", num(vov, "V"))
          .replace("{r}", num(q.vds / Math.max(q.id, 1e-12), "Ω"));

  const regionName = q.region === "cutoff" ? x.cutoff : q.region === "triode" ? x.triode : x.saturation;

  return (
    <DemoFrame title={x.title} subtitle={rich(x.subtitle)}>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div>
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-lg bg-inset" role="img" aria-label={x.title}>
            <defs>
              <clipPath id={clipId}>
                <rect x={L} y={T} width={W - L - R} height={H - T - B} />
              </clipPath>
            </defs>
            <g clipPath={`url(#${clipId})`}>
              <path d={curves.saturation} fill="#34d399" opacity={0.08} />
              <path d={curves.triode} fill="#22d3ee" opacity={0.1} />
              {[3, 6, 9, 12].map((v) => (
                <line key={`gv${v}`} x1={gx(v)} y1={T} x2={gx(v)} y2={H - B} stroke="currentColor" opacity={0.08} />
              ))}
              {[5, 10, 15].map((i) => (
                <line key={`gi${i}`} x1={L} y1={gy(i * 1e-3)} x2={W - R} y2={gy(i * 1e-3)} stroke="currentColor" opacity={0.08} />
              ))}
              {curves.family.map((c) => (
                <path key={c.g} d={c.d} fill="none" stroke="currentColor" strokeWidth={1.3} opacity={0.4} />
              ))}
              <path d={curves.edge} fill="none" stroke="#22d3ee" strokeWidth={1.5} strokeDasharray="5 4" />
              {vgs > VTH && <path d={selected} fill="none" stroke="#7c5cff" strokeWidth={3} />}
              <line x1={gx(llStart[0])} y1={gy(llStart[1])} x2={gx(vdd)} y2={gy(0)} stroke="#fbbf24" strokeWidth={2.5} />
              <line x1={gx(q.vds)} y1={gy(q.id)} x2={gx(q.vds)} y2={gy(0)} stroke={REGION_COLOR[q.region]} strokeDasharray="3 3" opacity={0.8} />
              <line x1={gx(0)} y1={gy(q.id)} x2={gx(q.vds)} y2={gy(q.id)} stroke={REGION_COLOR[q.region]} strokeDasharray="3 3" opacity={0.8} />
            </g>
            {curves.family.map((c) => (
              <text key={`t${c.g}`} x={W - R - 4} y={Math.max(T + 12, c.yEnd - 5)} textAnchor="end" fontSize={12} fill="currentColor" opacity={0.65}>
                {fmt(`${c.g} V`)}
              </text>
            ))}
            <text x={gx(0.25)} y={T + 17} fontSize={13} fill="#22d3ee" fontWeight={700}>
              {x.triode}
            </text>
            <text x={gx(Math.max(curves.edgeTop + 1, 7))} y={T + 17} fontSize={13} fill="#34d399" fontWeight={700}>
              {x.saturation}
            </text>
            <circle cx={gx(q.vds)} cy={gy(q.id)} r={6} fill={REGION_COLOR[q.region]} stroke="currentColor" strokeWidth={1.5} />
            <text x={gx(q.vds) + 9} y={gy(q.id) - 9} fontSize={12} fontWeight={700} fill="currentColor">
              Q
            </text>
            <path d={`M${L},${T} L${L},${H - B} L${W - R},${H - B}`} stroke="currentColor" opacity={0.5} fill="none" />
            {[0, 3, 6, 9, 12, 15].map((v) => (
              <g key={`xv${v}`}>
                <line x1={gx(v)} y1={H - B} x2={gx(v)} y2={H - B + 4} stroke="currentColor" opacity={0.5} />
                <text x={gx(v)} y={H - B + 17} textAnchor="middle" fontSize={12} fill="currentColor" opacity={0.7}>
                  {v}
                </text>
              </g>
            ))}
            {[0, 5, 10, 15, 20].map((i) => (
              <g key={`yi${i}`}>
                <line x1={L - 4} y1={gy(i * 1e-3)} x2={L} y2={gy(i * 1e-3)} stroke="currentColor" opacity={0.5} />
                <text x={L - 8} y={gy(i * 1e-3) + 4} textAnchor="end" fontSize={12} fill="currentColor" opacity={0.7}>
                  {i}
                </text>
              </g>
            ))}
            <text x={(L + W - R) / 2} y={H - 10} textAnchor="middle" fontSize={13} fill="currentColor" opacity={0.75}>
              V<tspan dy={4} fontSize={10}>DS</tspan>
              <tspan dy={-4}> (V)</tspan>
            </text>
            <text x={16} y={(T + H - B) / 2} textAnchor="middle" fontSize={13} fill="currentColor" opacity={0.75} transform={`rotate(-90 16 ${(T + H - B) / 2})`}>
              I<tspan dy={4} fontSize={10}>D</tspan>
              <tspan dy={-4}> (mA)</tspan>
            </text>
          </svg>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-foreground/65">
            <span>
              <span className="mr-1 inline-block h-0.5 w-4 align-middle" style={{ background: "#7c5cff" }} />
              {rich(fmt(`V_GS = ${vgs.toFixed(2)} V`))}
            </span>
            <span>
              <span className="mr-1 inline-block h-0.5 w-4 align-middle" style={{ background: "#fbbf24" }} />
              {x.loadLine}
            </span>
            <span>
              <span className="mr-1 inline-block h-0 w-4 border-t-2 border-dashed align-middle" style={{ borderColor: "#22d3ee" }} />
              {rich(x.boundary)}
            </span>
          </div>
        </div>

        <div className="space-y-4">
          <Slider label={rich(x.vgs)} value={vgs} min={0} max={5} step={0.05} onChange={setVgs} format={(v) => fmt(`${v.toFixed(2)} V`)} />
          <Slider label={rich(x.vdd)} value={vdd} min={1} max={15} step={0.5} onChange={setVdd} format={(v) => fmt(`${v.toFixed(1)} V`)} />
          <Slider label={rich(x.rd)} value={rdLog} min={2} max={4} step={0.01} onChange={setRdLog} format={() => num(rd, "Ω")} />
          <Button onClick={() => setClm(!clm)}>{clm ? x.lambdaOn : x.lambdaOff}</Button>
          <div className="space-y-1.5 rounded-lg bg-soft p-3 text-sm">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-foreground/70">{rich(x.id)}</span>
              <span className="whitespace-nowrap font-mono text-accent-2">{num(q.id, "A")}</span>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-foreground/70">{rich(x.vds)}</span>
              <span className="whitespace-nowrap font-mono text-accent-2">{num(q.vds, "V")}</span>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-foreground/70">{rich(x.vov)}</span>
              <span className="whitespace-nowrap font-mono">{num(vov, "V")}</span>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-foreground/70">{rich(x.rds)}</span>
              <span className="whitespace-nowrap font-mono">{q.id > 0 ? num(q.vds / q.id, "Ω") : "∞"}</span>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-foreground/70">{x.pd}</span>
              <span className="whitespace-nowrap font-mono">{num(q.id * q.vds, "W")}</span>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-foreground/70">{x.region}</span>
              <span className="whitespace-nowrap font-mono font-bold" style={{ color: REGION_COLOR[q.region] }}>
                {regionName}
              </span>
            </div>
          </div>
          <p className="text-sm text-foreground/75">{rich(explain)}</p>
          <p className="text-xs text-foreground/55">{rich(x.model)}</p>
        </div>
      </div>
    </DemoFrame>
  );
}
