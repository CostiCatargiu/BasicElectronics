"use client";

import { useMemo, useState, type ReactNode } from "react";
import { Button, DemoFrame, Slider } from "./ui";
import { useI18n, useText } from "@/i18n/client";
import { Arrow, Battery, Junction, Polarity, Resistor, Wire } from "../circuit/parts";
import type { Pt } from "../circuit/flow";
import { eng } from "../circuit/physics";

// In these texts "X_ab" is drawn as X with the subscript "ab".
const TXT = {
  en: {
    title: "A divider and its Thevenin equivalent",
    subtitle:
      "Left: a source with a divider R1, R2 that feeds a load. Right: one source V_th with one resistor R_th. Move any slider: the load gets the same voltage and current in both circuits.",
    original: "the source circuit",
    equivalent: "Thevenin equivalent",
    source: "Source V_s",
    load: "Load R_L",
    match: "Set R_L = R_th",
    vth: "V_th (open circuit)",
    rth: "R_th = R1 ∥ R2",
    isc: "I_sc (short circuit)",
    vl: "Load voltage V_L",
    il: "Load current I_L",
    pl: "Load power P_L",
    plot: "Load power against load resistance",
    peak: "maximum at R_L = R_th",
    share: (pct: string, pmax: string) => `The load gets ${pct} % of the most this circuit can deliver, ${pmax}.`,
    hint: "Two loads, one smaller and one larger than R_th, can take the same power. Only R_L = R_th takes the maximum.",
  },
  ro: {
    title: "Un divizor și echivalentul lui Thevenin",
    subtitle:
      "Stânga: o sursă cu un divizor R1, R2 care alimentează o sarcină. Dreapta: o singură sursă V_th cu un singur rezistor R_th. Mută orice cursor: sarcina are aceeași tensiune și același curent în ambele circuite.",
    original: "circuitul cu sursa",
    equivalent: "echivalentul Thevenin",
    source: "Sursa V_s",
    load: "Sarcina R_L",
    match: "Pune R_L = R_th",
    vth: "V_th (în gol)",
    rth: "R_th = R1 ∥ R2",
    isc: "I_sc (scurtcircuit)",
    vl: "Tensiunea pe sarcină V_L",
    il: "Curentul prin sarcină I_L",
    pl: "Puterea pe sarcină P_L",
    plot: "Puterea pe sarcină în funcție de rezistența sarcinii",
    peak: "maxim la R_L = R_th",
    share: (pct: string, pmax: string) => `Sarcina primește ${pct} % din cât poate da cel mult acest circuit, adică ${pmax}.`,
    hint: "Două sarcini, una mai mică și una mai mare decât R_th, pot primi aceeași putere. Doar R_L = R_th primește maximul.",
  },
};

const LOG_MIN = 1; // 10 Ω
const LOG_MAX = 5; // 100 kΩ
const PINK = "#f472b6";
const CYAN = "#22d3ee";
const AMBER = "#fbbf24";
const GREEN = "#34d399";
const VIOLET = "#7c5cff";

// Plot box: width, height and the margins left, right, top, bottom.
const W = 420;
const H = 210;
const ML = 44;
const MR = 24;
const MT = 26;
const MB = 34;
const DECADES = [10, 100, 1000, 10000, 100000];

const fromLog = (q: number) => Math.round(Math.pow(10, q));
const px = (r: number) => ML + ((Math.log10(r) - LOG_MIN) / (LOG_MAX - LOG_MIN)) * (W - ML - MR);

/** "V_th (open)" becomes V<sub>th</sub> (open), in HTML. */
function sub(s: string): ReactNode {
  return s.split(/_([A-Za-z]+)/).map((p, k) => (k % 2 ? <sub key={k}>{p}</sub> : p));
}

/** The same, inside SVG text: the subscript is shifted down 3 units and the text after it back up. */
function svgSub(s: string): ReactNode {
  return s.split(/_([A-Za-z]+)/).map((p, k) =>
    k % 2 ? (
      <tspan key={k} dy={3} fontSize="0.78em">
        {p}
      </tspan>
    ) : k ? (
      <tspan key={k} dy={-3}>
        {p}
      </tspan>
    ) : (
      p
    ),
  );
}

/** The two terminals a and b, drawn as small open circles. */
function Terminal({ at, name }: { at: Pt; name: string }) {
  return (
    <g>
      <circle cx={at[0]} cy={at[1]} r={5} fill="var(--panel)" stroke="currentColor" strokeWidth={1.8} />
      <text x={at[0]} y={at[1] - 10} textAnchor="middle" fontSize={13} fontWeight={700} fill="currentColor">
        {name}
      </text>
    </g>
  );
}

/** The load side, the same in both drawings: terminals a and b, the load R_L, its voltage and its current. */
function LoadSide({ rl, vl, il, fmt }: { rl: number; vl: number; il: number; fmt: (v: number, u: string) => string }) {
  return (
    <g>
      <Wire points={[[310, 60], [360, 60], [360, 95]]} />
      <Wire points={[[360, 165], [360, 200], [310, 200]]} />
      <Resistor a={[360, 95]} b={[360, 165]} label="RL" value={fmt(rl, "Ω")} color={PINK} />
      <Terminal at={[310, 60]} name="a" />
      <Terminal at={[310, 200]} name="b" />
      <Polarity at={[324, 94]} plus />
      <Polarity at={[324, 168]} plus={false} />
      <text x={328} y={136} textAnchor="middle" fontSize={12} fontWeight={700} fill={GREEN}>
        {fmt(vl, "V")}
      </text>
      <Arrow from={[374, 66]} to={[374, 86]} color={AMBER} />
      <text x={432} y={236} textAnchor="end" fontSize={12} fontWeight={700} fill={AMBER}>
        I = {fmt(il, "A")}
      </text>
    </g>
  );
}

export function TheveninLab() {
  const x = useText(TXT);
  const { locale } = useI18n();
  const fmt = (v: number, u: string) => (locale === "ro" ? eng(v, u).replace(".", ",") : eng(v, u));

  const [vs, setVs] = useState(12);
  const [r1Log, setR1Log] = useState(Math.log10(6000));
  const [r2Log, setR2Log] = useState(Math.log10(3000));
  const [rlLog, setRlLog] = useState(Math.log10(1000));

  const r1 = fromLog(r1Log);
  const r2 = fromLog(r2Log);
  const rl = fromLog(rlLog);
  const vth = (vs * r2) / (r1 + r2);
  const rth = (r1 * r2) / (r1 + r2);
  const isc = vs / r1;
  const il = vth / (rth + rl);
  const vl = il * rl;
  const pl = il * vl;
  const pmax = (vth * vth) / (4 * rth);
  const pct = Math.round((100 * pl) / pmax);

  // P_L against log10(R_L), from 10 Ω to 100 kΩ. The top of the plot is 8 % above the maximum.
  const py = (p: number) => MT + (1 - p / (pmax * 1.08)) * (H - MT - MB);
  const curve = useMemo(() => {
    const pts: string[] = [];
    for (let k = 0; k <= 160; k++) {
      const r = Math.pow(10, LOG_MIN + ((LOG_MAX - LOG_MIN) * k) / 160);
      const i = vth / (rth + r);
      const p = i * i * r;
      const xx = ML + (k / 160) * (W - ML - MR);
      const yy = MT + (1 - p / (pmax * 1.08)) * (H - MT - MB);
      pts.push(`${k ? "L" : "M"}${xx.toFixed(1)},${yy.toFixed(1)}`);
    }
    return pts.join(" ");
  }, [vth, rth, pmax]);

  const peakX = px(rth);
  const peakRight = peakX < W - 130;

  const readouts: [string, string, string][] = [
    [x.vth, fmt(vth, "V"), CYAN],
    [x.rth, fmt(rth, "Ω"), VIOLET],
    [x.isc, fmt(isc, "A"), "inherit"],
    [x.vl, fmt(vl, "V"), GREEN],
    [x.il, fmt(il, "A"), AMBER],
    [x.pl, fmt(pl, "W"), PINK],
  ];

  return (
    <DemoFrame title={x.title} subtitle={sub(x.subtitle)}>
      <div className="grid gap-4 md:grid-cols-2">
        <svg viewBox="0 0 440 250" className="w-full rounded-lg bg-inset" role="img" aria-label={x.original}>
          <rect x={18} y={12} width={266} height={210} rx={10} fill="none" stroke={VIOLET} strokeDasharray="5 5" opacity={0.6} />
          <Wire points={[[80, 60], [110, 60]]} />
          <Wire points={[[210, 60], [310, 60]]} />
          <Wire points={[[250, 60], [250, 95]]} />
          <Wire points={[[250, 165], [250, 200]]} />
          <Wire points={[[310, 200], [80, 200]]} />
          <Battery a={[80, 200]} b={[80, 60]} label="Vs" value={fmt(vs, "V")} labelSide="left" />
          <Resistor a={[110, 60]} b={[210, 60]} label="R1" value={fmt(r1, "Ω")} />
          <Resistor a={[250, 95]} b={[250, 165]} label="R2" value={fmt(r2, "Ω")} labelSide="left" />
          <Junction at={[250, 60]} />
          <Junction at={[250, 200]} />
          <text x={151} y={240} textAnchor="middle" fontSize={12} fill={VIOLET}>
            {x.original}
          </text>
          <LoadSide rl={rl} vl={vl} il={il} fmt={fmt} />
        </svg>
        <svg viewBox="0 0 440 250" className="w-full rounded-lg bg-inset" role="img" aria-label={x.equivalent}>
          <rect x={18} y={12} width={266} height={210} rx={10} fill="none" stroke={VIOLET} strokeDasharray="5 5" opacity={0.6} />
          <Wire points={[[80, 60], [110, 60]]} />
          <Wire points={[[210, 60], [310, 60]]} />
          <Wire points={[[310, 200], [80, 200]]} />
          <Battery a={[80, 200]} b={[80, 60]} label="Vth" value={fmt(vth, "V")} labelSide="left" color={CYAN} />
          <Resistor a={[110, 60]} b={[210, 60]} label="Rth" value={fmt(rth, "Ω")} color={VIOLET} />
          <text x={151} y={240} textAnchor="middle" fontSize={12} fill={VIOLET}>
            {x.equivalent}
          </text>
          <LoadSide rl={rl} vl={vl} il={il} fmt={fmt} />
        </svg>
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <div className="space-y-4">
          <Slider label={sub(x.source)} value={vs} min={1} max={24} step={1} onChange={setVs} format={(q) => fmt(q, "V")} />
          <Slider label="R1" value={r1Log} min={2} max={4} step={0.01} onChange={setR1Log} format={() => fmt(r1, "Ω")} />
          <Slider label="R2" value={r2Log} min={2} max={4} step={0.01} onChange={setR2Log} format={() => fmt(r2, "Ω")} />
          <Slider label={sub(x.load)} value={rlLog} min={LOG_MIN} max={LOG_MAX} step={0.01} onChange={setRlLog} format={() => fmt(rl, "Ω")} />
          <div className="flex flex-wrap gap-2">
            <Button primary onClick={() => setRlLog(Math.log10(rth))}>
              {sub(x.match)}
            </Button>
          </div>
          <dl className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-3">
            {readouts.map(([label, value, color]) => (
              <div key={label} className="rounded-lg bg-soft p-2.5">
                <dt className="text-xs text-foreground/60">{sub(label)}</dt>
                <dd className="font-mono text-base" style={{ color }}>
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <svg viewBox={`0 0 ${W + 26} ${H + 12}`} className="w-full rounded-lg bg-inset" role="img" aria-label={x.plot}>
            <text x={ML} y={16} fontSize={12} fill="currentColor" opacity={0.75}>
              {svgSub("P_L")}
            </text>
            <path d={`M${ML},${MT} L${ML},${H - MB} L${W - MR},${H - MB}`} stroke="currentColor" opacity={0.35} fill="none" />
            {DECADES.map((d) => (
              <g key={d}>
                <path d={`M${px(d)},${H - MB} L${px(d)},${H - MB + 4}`} stroke="currentColor" opacity={0.5} />
                <text x={px(d)} y={H - MB + 17} textAnchor="middle" fontSize={11} fill="currentColor" opacity={0.65}>
                  {fmt(d, "Ω")}
                </text>
              </g>
            ))}
            <text x={W - MR} y={H - 3} textAnchor="end" fontSize={11} fill="currentColor" opacity={0.65}>
              {svgSub("R_L")}
            </text>
            <line x1={ML} y1={py(pmax)} x2={W - MR} y2={py(pmax)} stroke={PINK} strokeDasharray="3 4" opacity={0.4} />
            <text x={ML + 4} y={py(pmax) - 5} fontSize={11} fill={PINK}>
              {svgSub("P_max")} = {fmt(pmax, "W")}
            </text>
            <line x1={peakX} y1={MT} x2={peakX} y2={H - MB} stroke={VIOLET} strokeDasharray="4 4" opacity={0.8} />
            <text x={peakX + (peakRight ? 5 : -5)} y={H - MB - 8} textAnchor={peakRight ? "start" : "end"} fontSize={11} fill={VIOLET}>
              {svgSub(x.peak)}
            </text>
            <path d={curve} fill="none" stroke={PINK} strokeWidth={2.5} />
            <line x1={px(rl)} y1={py(pl)} x2={px(rl)} y2={H - MB} stroke="currentColor" opacity={0.3} strokeDasharray="2 3" />
            <circle cx={px(rl)} cy={py(pl)} r={5.5} fill={AMBER} stroke="var(--panel)" strokeWidth={1.5} />
          </svg>
          <p className="mt-2 text-sm text-foreground/75">{x.share(String(pct), fmt(pmax, "W"))}</p>
          <p className="mt-1 text-xs text-foreground/55">{sub(x.hint)}</p>
        </div>
      </div>
    </DemoFrame>
  );
}
