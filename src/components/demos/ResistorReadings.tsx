"use client";

import katex from "katex";
import { useI18n } from "@/i18n/client";

type Col = "black" | "brown" | "red" | "orange" | "yellow" | "green" | "blue" | "violet" | "grey" | "white" | "gold" | "silver";

const INFO: Record<Col, { hex: string; ink: string; digit?: number; exp?: number; tol?: number; tc?: number }> = {
  black: { hex: "#1c1c1c", ink: "#fff", digit: 0, exp: 0, tc: 250 },
  brown: { hex: "#7a4520", ink: "#fff", digit: 1, exp: 1, tol: 1, tc: 100 },
  red: { hex: "#d42a2a", ink: "#fff", digit: 2, exp: 2, tol: 2, tc: 50 },
  orange: { hex: "#f27a12", ink: "#000", digit: 3, exp: 3, tc: 15 },
  yellow: { hex: "#f5d31c", ink: "#000", digit: 4, exp: 4, tc: 25 },
  green: { hex: "#2f9e44", ink: "#fff", digit: 5, exp: 5, tol: 0.5, tc: 20 },
  blue: { hex: "#1f5fc4", ink: "#fff", digit: 6, exp: 6, tol: 0.25, tc: 10 },
  violet: { hex: "#8340b8", ink: "#fff", digit: 7, exp: 7, tol: 0.1, tc: 5 },
  grey: { hex: "#8c8c8c", ink: "#000", digit: 8, exp: 8, tol: 0.05, tc: 1 },
  white: { hex: "#f4f4f4", ink: "#000", digit: 9, exp: 9 },
  gold: { hex: "#c8a02a", ink: "#000", exp: -1, tol: 5 },
  silver: { hex: "#b9c0c8", ink: "#000", exp: -2, tol: 10 },
};

const NAMES: Record<"en" | "ro", Record<Col, string>> = {
  en: { black: "black", brown: "brown", red: "red", orange: "orange", yellow: "yellow", green: "green", blue: "blue", violet: "violet", grey: "grey", white: "white", gold: "gold", silver: "silver" },
  ro: { black: "negru", brown: "maro", red: "roșu", orange: "portocaliu", yellow: "galben", green: "verde", blue: "albastru", violet: "violet", grey: "gri", white: "alb", gold: "auriu", silver: "argintiu" },
};

const TXT = {
  en: {
    digit: (n: number) => `digit ${n}`,
    mult: "multiplier",
    tol: "tolerance",
    tc: "temp. coeff.",
    noTol: "no tolerance band: ±20 %",
    s1: "Read the digits",
    s2: "Multiplier",
    s3: "Value",
    s4: "Tolerance",
    s5: "Range",
    s6: "Temperature",
    perC: "per °C",
    read: "read from this end",
  },
  ro: {
    digit: (n: number) => `cifra ${n}`,
    mult: "multiplicator",
    tol: "toleranță",
    tc: "coef. temp.",
    noTol: "fără inel de toleranță: ±20 %",
    s1: "Citești cifrele",
    s2: "Multiplicatorul",
    s3: "Valoarea",
    s4: "Toleranța",
    s5: "Intervalul",
    s6: "Temperatura",
    perC: "pe °C",
    read: "citește de la acest capăt",
  },
};

const BODY =
  "M136 44 H164 C175 44 177 51 186 51 H334 C343 51 345 44 356 44 H384 Q400 44 400 60 V90 Q400 106 384 106 H356 C345 106 343 99 334 99 H186 C177 99 175 106 164 106 H136 Q120 106 120 90 V60 Q120 44 136 44 Z";
const BAND_X: Record<number, number[]> = {
  3: [148, 198, 226],
  4: [148, 198, 226, 372],
  5: [146, 192, 218, 244, 372],
  6: [144, 188, 212, 236, 352, 380],
};

const clean = (v: number) => Number(v.toPrecision(10));
const SUP: Record<string, string> = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
const sup = (n: number) => String(n).replace(/./g, (c) => SUP[c] ?? c);

/** A number for KaTeX: thousands grouped with a thin space, a decimal comma in Romanian. */
function num(v: number, lang: "en" | "ro") {
  const s = String(clean(v));
  const [i, d] = s.split(".");
  const int = i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\,");
  return d ? `${int}${lang === "ro" ? "{,}" : "."}${d}` : int;
}
/** A resistance in Ω, kΩ or MΩ for KaTeX. */
function ohms(v: number, lang: "en" | "ro") {
  if (v >= 1e6) return `${num(v / 1e6, lang)}\\,\\text{M}\\Omega`;
  if (v >= 1e3) return `${num(v / 1e3, lang)}\\,\\text{k}\\Omega`;
  return `${num(v, lang)}\\,\\Omega`;
}
const tex = (s: string) => katex.renderToString(s, { throwOnError: false });

/** The bands of a resistor (3 to 6 colours, read from the left) with the reading worked out step by step. */
function Reading({ bands, lang }: { bands: Col[]; lang: "en" | "ro" }) {
  const x = TXT[lang];
  const n = bands.length;
  const nd = n >= 5 ? 3 : 2;
  const digits = bands.slice(0, nd).map((b) => INFO[b].digit ?? 0);
  const exp = INFO[bands[nd]].exp ?? 0;
  const tol = n >= 4 ? (INFO[bands[nd + 1]].tol ?? 20) : 20;
  const tc = n === 6 ? INFO[bands[5]].tc : undefined;
  const sig = Number(digits.join(""));
  const mult = clean(10 ** exp);
  const value = clean(sig * mult);
  const dR = clean((value * tol) / 100);
  const roles = bands.map((b, i) =>
    i < nd
      ? { role: x.digit(i + 1), val: `= ${INFO[b].digit}` }
      : i === nd
        ? { role: x.mult, val: `× 10${sup(exp)}` }
        : i === nd + 1
          ? { role: x.tol, val: `± ${String(INFO[b].tol).replace(".", lang === "ro" ? "," : ".")} %` }
          : { role: x.tc, val: `${INFO[b].tc} ppm/K` },
  );
  const bx = BAND_X[n];
  // the labels are spread evenly under the resistor, each joined to its band by a line
  const lx = bands.map((_, i) => (n === 1 ? 260 : 52 + (i * 456) / (n - 1)));
  const chipW = n >= 6 ? 84 : n === 5 ? 98 : 108;
  const body = n >= 5 ? "#9cc3e6" : "#e3caa0";
  const steps: [string, string, string?][] = [
    [x.s1, `${digits.join("\\;")} \\;\\Rightarrow\\; ${sig}`],
    [`${x.s2} (${NAMES[lang][bands[nd]]})`, `10^{${exp}} = ${num(mult, lang)}`],
    [x.s3, `R = ${sig} \\times ${num(mult, lang)} = ${num(value, lang)}\\,\\Omega${value >= 1000 ? ` = ${ohms(value, lang)}` : ""}`],
    [`${x.s4} ±${String(tol).replace(".", lang === "ro" ? "," : ".")} %`, `\\Delta R = ${num(value, lang)}\\,\\Omega \\times ${num(tol / 100, lang)} = ${num(dR, lang)}\\,\\Omega`, n === 3 ? x.noTol : undefined],
    [x.s5, `${ohms(clean(value - dR), lang)} \\;\\le\\; R \\;\\le\\; ${ohms(clean(value + dR), lang)}`],
  ];
  if (tc) steps.push([x.s6, `${num(value, lang)}\\,\\Omega \\times ${tc}\\cdot 10^{-6} = ${num(clean(value * tc * 1e-6), lang)}\\,\\Omega`, x.perC]);
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-panel/70">
      <svg viewBox="0 0 560 196" className="block w-full bg-inset" role="img" aria-label={bands.map((b) => NAMES[lang][b]).join(", ")}>
        <defs>
          <clipPath id={`body-${bands.join("-")}`}>
            <path d={BODY} transform="translate(20 0)" />
          </clipPath>
          <linearGradient id="r-shade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
            <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
            <stop offset="1" stopColor="#000" stopOpacity="0.25" />
          </linearGradient>
        </defs>
        <line x1={24} x2={140} y1={75} y2={75} stroke="#9aa3ad" strokeWidth={5} strokeLinecap="round" />
        <line x1={420} x2={536} y1={75} y2={75} stroke="#9aa3ad" strokeWidth={5} strokeLinecap="round" />
        <path d={BODY} transform="translate(20 0)" fill={body} />
        <g clipPath={`url(#body-${bands.join("-")})`}>
          {bands.map((b, i) => (
            <rect key={i} x={bx[i] + 20 - 8} y={40} width={16} height={70} fill={INFO[b].hex} />
          ))}
          <path d={BODY} transform="translate(20 0)" fill="url(#r-shade)" />
        </g>
        <text x={bx[0] + 20} y={30} fontSize={11} textAnchor="middle" fill="currentColor" opacity={0.55}>
          ↓ {x.read}
        </text>
        {bands.map((b, i) => (
          <g key={i}>
            <path d={`M${bx[i] + 20},110 L${bx[i] + 20},120 L${lx[i]},134`} fill="none" stroke={INFO[b].hex === "#1c1c1c" ? "#6b7280" : INFO[b].hex} strokeWidth={1.6} />
            <g transform={`translate(${Math.max(4, Math.min(556 - chipW, lx[i] - chipW / 2))},134)`}>
              <rect width={chipW} height={56} rx={7} fill="var(--panel)" stroke={INFO[b].hex === "#1c1c1c" ? "#6b7280" : INFO[b].hex} strokeWidth={1.5} />
              <rect x={6} y={6} width={12} height={12} rx={2} fill={INFO[b].hex} stroke="#0003" />
              <text x={22} y={16} fontSize={11} fontWeight={700} fill="currentColor">
                {NAMES[lang][b]}
              </text>
              <text x={chipW / 2} y={33} fontSize={10.5} textAnchor="middle" fill="currentColor" opacity={0.6}>
                {roles[i].role}
              </text>
              <text x={chipW / 2} y={49} fontSize={13} fontWeight={800} textAnchor="middle" fill="var(--accent-2)">
                {roles[i].val}
              </text>
            </g>
          </g>
        ))}
      </svg>
      <ol className="space-y-0.5 px-3 py-2 text-[13px]">
        {steps.map(([label, t, note], k) => (
          <li key={k} className="grid grid-cols-[1.25rem_9.5rem_minmax(0,1fr)] items-baseline gap-1">
            <span className="grid h-4 w-4 place-items-center rounded-full bg-accent-2/20 text-[10px] font-bold text-accent-2">{k + 1}</span>
            <span className="text-foreground/60">{label}</span>
            <span className="overflow-x-auto">
              <span dangerouslySetInnerHTML={{ __html: tex(t) }} />
              {note && <span className="ml-2 text-[12px] text-foreground/55">{note}</span>}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/**
 * Worked readings of resistor colour codes, drawn on the resistor: every band is labelled with its role and
 * value, and the value, tolerance and range are worked out under it.
 * <ResistorReadings examples={[["brown", "black", "red", "gold"], ["yellow", "violet", "orange", "gold"]]} />
 */
export function ResistorReadings({ examples }: { examples: Col[][] }) {
  const { locale } = useI18n();
  const lang = locale === "ro" ? "ro" : "en";
  return (
    <div data-wide className="not-prose my-4 grid gap-3 @container lg:grid-cols-2">
      {examples.map((b, i) => (
        <Reading key={i} bands={b} lang={lang} />
      ))}
    </div>
  );
}
