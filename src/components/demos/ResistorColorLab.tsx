"use client";

import { useId, useMemo, useState } from "react";
import { Button, DemoFrame } from "./ui";
import { useI18n, useText } from "@/i18n/client";
import { eng } from "../circuit/physics";

type Col = "black" | "brown" | "red" | "orange" | "yellow" | "green" | "blue" | "violet" | "grey" | "white" | "gold" | "silver";
type Count = 4 | 5 | 6;
type Pos = "d1" | "d2" | "d3" | "mult" | "tol" | "tc";

const TXT = {
  en: {
    title: "Resistor colour code lab",
    subtitle:
      "Pick the colours to read a value, or type a value to see its colours. The first band sits closest to a lead; the tolerance band stands apart at the other end.",
    c2v: "Colours to value",
    v2c: "Value to colours",
    quiz: "Quiz me",
    bandsN: (n: number) => `${n} bands`,
    pos: { d1: "1st digit", d2: "2nd digit", d3: "3rd digit", mult: "Multiplier", tol: "Tolerance", tc: "Tempco" } as Record<Pos, string>,
    short: { d1: "1", d2: "2", d3: "3", mult: "×", tol: "±", tc: "ppm" } as Record<Pos, string>,
    start: "read from this end",
    value: "Value",
    tolerance: "Tolerance",
    range: "Range",
    tempco: "Temperature coefficient",
    reading: "Reading",
    to: (a: string, b: string) => `${a} to ${b}`,
    perK: (tc: number, d: string) => `±${tc} ppm/K: about ${d} per °C`,
    std: (s: string) => `A standard ${s} value.`,
    nonStd: "Not a standard value. Check the reading direction.",
    typeValue: "Value",
    placeholder: "4.7k, 4k7, 220, 1M",
    pick: (s: string) => `Pick an ${s} value`,
    snap: (s: string) => `Snap to ${s}`,
    bad: "Type a value from 0.1 Ω to 999 MΩ, such as 4.7k, 4k7, 220 or 1M.",
    rounded: (v: string) => `Rounded to ${v}: the bands hold 3 significant digits at most.`,
    nearest: (v: string, pct: string) => `Not an E24 value. The nearest E24 value is ${v} (${pct}).`,
    isE96: "It is an E96 value, made as ±1 % parts.",
    use: "Use it",
    colours: "Colours",
    quizAsk: "What is the value of this resistor? Type it in ohms, with k or M if you like.",
    answerPh: "for example 4.7k",
    check: "Check",
    next: "Another one",
    back: "Back",
    right: (v: string) => `Right: ${v}.`,
    wrong: (v: string, why: string) => `Not quite. It is ${v}: ${why}.`,
    cantRead: "Type a number, such as 4.7k or 330.",
    score: (a: number, b: number) => `${a} of ${b} right`,
    name: {
      black: "black",
      brown: "brown",
      red: "red",
      orange: "orange",
      yellow: "yellow",
      green: "green",
      blue: "blue",
      violet: "violet",
      grey: "grey",
      white: "white",
      gold: "gold",
      silver: "silver",
    } as Record<Col, string>,
    aria: (bands: string) => `A resistor with the bands ${bands}, read from the left.`,
  },
  ro: {
    title: "Laborator: codul culorilor la rezistoare",
    subtitle:
      "Alege culorile ca să citești valoarea sau scrie o valoare ca să vezi culorile. Primul inel este cel mai aproape de un terminal; inelul de toleranță stă separat, la celălalt capăt.",
    c2v: "Din culori în valoare",
    v2c: "Din valoare în culori",
    quiz: "Testează-mă",
    bandsN: (n: number) => `${n} inele`,
    pos: { d1: "Cifra 1", d2: "Cifra 2", d3: "Cifra 3", mult: "Multiplicator", tol: "Toleranță", tc: "Coef. de temp." } as Record<Pos, string>,
    short: { d1: "1", d2: "2", d3: "3", mult: "×", tol: "±", tc: "ppm" } as Record<Pos, string>,
    start: "citește de la acest capăt",
    value: "Valoare",
    tolerance: "Toleranță",
    range: "Interval",
    tempco: "Coeficient de temperatură",
    reading: "Citire",
    to: (a: string, b: string) => `${a} până la ${b}`,
    perK: (tc: number, d: string) => `±${tc} ppm/K: circa ${d} pe °C`,
    std: (s: string) => `Valoare standard din seria ${s}.`,
    nonStd: "Nu este o valoare standard. Verifică sensul de citire.",
    typeValue: "Valoare",
    placeholder: "4,7k, 4k7, 220, 1M",
    pick: (s: string) => `Alege o valoare ${s}`,
    snap: (s: string) => `Rotunjește la ${s}`,
    bad: "Scrie o valoare între 0,1 Ω și 999 MΩ, de exemplu 4,7k, 4k7, 220 sau 1M.",
    rounded: (v: string) => `Rotunjit la ${v}: inelele țin cel mult 3 cifre semnificative.`,
    nearest: (v: string, pct: string) => `Nu este o valoare E24. Cea mai apropiată valoare E24 este ${v} (${pct}).`,
    isE96: "Este o valoare E96, fabricată cu toleranță de ±1 %.",
    use: "Folosește-o",
    colours: "Culori",
    quizAsk: "Ce valoare are acest rezistor? Scrie-o în ohmi, cu k sau M dacă vrei.",
    answerPh: "de exemplu 4,7k",
    check: "Verifică",
    next: "Încă unul",
    back: "Înapoi",
    right: (v: string) => `Corect: ${v}.`,
    wrong: (v: string, why: string) => `Nu chiar. Este ${v}: ${why}.`,
    cantRead: "Scrie un număr, de exemplu 4,7k sau 330.",
    score: (a: number, b: number) => `${a} din ${b} corecte`,
    name: {
      black: "negru",
      brown: "maro",
      red: "roșu",
      orange: "portocaliu",
      yellow: "galben",
      green: "verde",
      blue: "albastru",
      violet: "violet",
      grey: "gri",
      white: "alb",
      gold: "auriu",
      silver: "argintiu",
    } as Record<Col, string>,
    aria: (bands: string) => `Un rezistor cu inelele ${bands}, citite de la stânga.`,
  },
};

type Info = { hex: string; digit?: number; exp?: number; tol?: number; tc?: number };

const INFO: Record<Col, Info> = {
  black: { hex: "#1c1c1c", digit: 0, exp: 0, tc: 250 },
  brown: { hex: "#7a4520", digit: 1, exp: 1, tol: 1, tc: 100 },
  red: { hex: "#d42a2a", digit: 2, exp: 2, tol: 2, tc: 50 },
  orange: { hex: "#f27a12", digit: 3, exp: 3, tc: 15 },
  yellow: { hex: "#f5d31c", digit: 4, exp: 4, tc: 25 },
  green: { hex: "#2f9e44", digit: 5, exp: 5, tol: 0.5, tc: 20 },
  blue: { hex: "#1f5fc4", digit: 6, exp: 6, tol: 0.25, tc: 10 },
  violet: { hex: "#8340b8", digit: 7, exp: 7, tol: 0.1, tc: 5 },
  grey: { hex: "#8c8c8c", digit: 8, exp: 8, tol: 0.05, tc: 1 },
  white: { hex: "#f4f4f4", digit: 9, exp: 9 },
  gold: { hex: "#c8a02a", exp: -1, tol: 5 },
  silver: { hex: "#b9c0c8", exp: -2, tol: 10 },
};

const DIGITS: Col[] = ["black", "brown", "red", "orange", "yellow", "green", "blue", "violet", "grey", "white"];
const ALLOWED: Record<Pos, Col[]> = {
  d1: DIGITS.slice(1),
  d2: DIGITS,
  d3: DIGITS,
  mult: [...DIGITS, "gold", "silver"],
  tol: ["brown", "red", "green", "blue", "violet", "grey", "gold", "silver"],
  tc: DIGITS.slice(0, 9),
};
const LAYOUT: Record<Count, Pos[]> = {
  4: ["d1", "d2", "mult", "tol"],
  5: ["d1", "d2", "d3", "mult", "tol"],
  6: ["d1", "d2", "d3", "mult", "tol", "tc"],
};
/** Band centres along the body: the first band on the left cap, the tolerance band apart on the right cap. */
const BAND_X: Record<Count, number[]> = {
  4: [148, 198, 226, 372],
  5: [146, 192, 218, 244, 372],
  6: [144, 188, 212, 236, 352, 380],
};
const DEFAULTS: Record<Count, Col[]> = {
  4: ["yellow", "violet", "red", "gold"],
  5: ["brown", "black", "black", "brown", "brown"],
  6: ["red", "red", "black", "brown", "brown", "red"],
};

const E12 = [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82];
const E24 = [10, 11, 12, 13, 15, 16, 18, 20, 22, 24, 27, 30, 33, 36, 39, 43, 47, 51, 56, 62, 68, 75, 82, 91];
const E96 = [
  100, 102, 105, 107, 110, 113, 115, 118, 121, 124, 127, 130, 133, 137, 140, 143, 147, 150, 154, 158, 162, 165, 169, 174, 178, 182,
  187, 191, 196, 200, 205, 210, 215, 221, 226, 232, 237, 243, 249, 255, 261, 267, 274, 280, 287, 294, 301, 309, 316, 324, 332, 340,
  348, 357, 365, 374, 383, 392, 402, 412, 422, 432, 442, 453, 464, 475, 487, 499, 511, 523, 536, 549, 562, 576, 590, 604, 619, 634,
  649, 665, 681, 698, 715, 732, 750, 768, 787, 806, 825, 845, 866, 887, 909, 931, 953, 976,
];
const TOLS = [10, 5, 2, 1, 0.5, 0.25, 0.1];

type Series = "E12" | "E24";
const SERIES: Record<Series, number[]> = { E12, E24 };

const fromSig = (sig: number, exp: number) => (exp >= 0 ? sig * 10 ** exp : sig / 10 ** -exp);
const expColour = (exp: number): Col => (exp === -1 ? "gold" : exp === -2 ? "silver" : DIGITS[exp]);

/** Significant digits as a 3-digit number, 47 -> 470, so all series compare alike. */
function norm3(sig: number) {
  let n = sig;
  while (n < 100) n *= 10;
  while (n >= 1000) n = Math.round(n / 10);
  return n;
}

function seriesOf(sig: number): string | null {
  const n = norm3(sig);
  if (E12.some((e) => e * 10 === n)) return "E12";
  if (E24.some((e) => e * 10 === n)) return "E24";
  if (E96.includes(n)) return "E96";
  return null;
}

function decode(bands: Col[]) {
  const n = bands.length as Count;
  const nd = n === 4 ? 2 : 3;
  const digits = bands.slice(0, nd).map((c) => INFO[c].digit ?? 0);
  const exp = INFO[bands[nd]].exp ?? 0;
  const sig = digits.reduce((a, d) => a * 10 + d, 0);
  return {
    digits,
    exp,
    sig,
    value: fromSig(sig, exp),
    tol: INFO[bands[nd + 1]].tol ?? 20,
    tc: n === 6 ? INFO[bands[5]].tc : undefined,
    series: seriesOf(sig),
  };
}

function toSig(v: number, nd: number) {
  let exp = Math.floor(Math.log10(v)) - (nd - 1);
  let sig = Math.round(v / 10 ** exp);
  if (sig >= 10 ** nd) {
    sig = Math.round(sig / 10);
    exp += 1;
  }
  if (sig < 10 ** (nd - 1)) {
    sig = Math.round(v / 10 ** (exp - 1));
    exp -= 1;
  }
  return { sig, exp, value: fromSig(sig, exp) };
}

/** A value and tolerance to bands: 4 bands for ±5 % and ±10 % with 2 digits, 5 bands otherwise. */
function encode(v: number, tol: number): { bands: Col[]; value: number } | null {
  if (!(v >= 0.1) || v >= 999.5e6) return null;
  const two = toSig(v, 2);
  const three = toSig(v, 3);
  let nd = tol <= 2 || Math.abs(two.value - v) / v > 1e-9 ? 3 : 2;
  if (nd === 3 && three.value < 1) nd = 2;
  const s = nd === 3 ? three : two;
  if (s.exp < -2 || s.exp > 9) return null;
  const digits = String(s.sig).split("").map((d) => DIGITS[Number(d)]);
  const tolCol = (["brown", "red", "green", "blue", "violet", "gold", "silver"] as Col[]).find((c) => INFO[c].tol === tol) ?? "gold";
  return { bands: [...digits, expColour(s.exp), tolCol], value: s.value };
}

/** Nearest value of a series, compared as ratios: 5 kΩ in E12 is 4.7 kΩ (6 % low), not 5.6 kΩ (12 % high). */
function nearest(v: number, series: number[]) {
  const dec = Math.floor(Math.log10(v));
  let best = v;
  let bestErr = Infinity;
  for (const d of [dec - 2, dec - 1, dec])
    for (const e of series) {
      const c = Number(fromSig(e, d).toPrecision(3));
      const err = Math.abs(Math.log(c / v));
      if (err < bestErr) {
        bestErr = err;
        best = c;
      }
    }
  return best;
}

/** Parses 4.7k, 4,7k, 4k7, 4R7, 220, 1M, 2.2 MΩ. A lowercase m also means mega here. */
function parseOhms(text: string): number | null {
  const s = text.trim().toLowerCase().replace(/ω|ohms?|\s/g, "").replace(",", ".");
  if (!s) return null;
  const mult: Record<string, number> = { "": 1, r: 1, k: 1e3, m: 1e6, g: 1e9 };
  const rkm = /^(\d*)([rkmg])(\d+)$/.exec(s);
  if (rkm && (rkm[1] || rkm[3])) return Number(`${rkm[1] || "0"}.${rkm[3]}`) * mult[rkm[2]];
  const plain = /^(\d+(?:\.\d+)?|\.\d+)([rkmg]?)$/.exec(s);
  if (plain) return Number(plain[1]) * mult[plain[2]];
  return null;
}

const group = (n: number) => {
  const [int, frac] = String(n).split(".");
  const g = int.length > 4 ? int.replace(/\B(?=(\d{3})+(?!\d))/g, " ") : int;
  return frac ? `${g}.${frac}` : g;
};

const W = 520;
const H = 150;
const BODY =
  "M136 44 H164 C175 44 177 51 186 51 H334 C343 51 345 44 356 44 H384 Q400 44 400 60 V90 Q400 106 384 106 H356 C345 106 343 99 334 99 H186 C177 99 175 106 164 106 H136 Q120 106 120 90 V60 Q120 44 136 44 Z";

export function ResistorColorLab() {
  const x = useText(TXT);
  const { locale } = useI18n();
  const loc = (s: string) => (locale === "ro" ? s.replace(/(\d)\.(\d)/g, "$1,$2") : s);
  const ohm = (v: number, digits = 3) => loc(v === 0 ? "0 Ω" : v < 1 ? `${Number(v.toPrecision(digits))} Ω` : eng(v, "Ω", digits));
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");

  const [mode, setMode] = useState<"c2v" | "v2c">("c2v");
  const [count, setCount] = useState<Count>(4);
  const [sel, setSel] = useState<Record<Count, Col[]>>(DEFAULTS);
  const [valText, setValText] = useState(() => (locale === "ro" ? "4,7k" : "4.7k"));
  const [series, setSeries] = useState<Series>("E12");
  const [tol, setTol] = useState(5);
  const [quiz, setQuiz] = useState<Col[] | null>(null);
  const [answer, setAnswer] = useState("");
  const [verdict, setVerdict] = useState<"right" | "wrong" | "unread" | null>(null);
  const [score, setScore] = useState({ right: 0, total: 0 });

  const typed = useMemo(() => parseOhms(valText), [valText]);
  const encoded = useMemo(() => (typed === null ? null : encode(typed, tol)), [typed, tol]);
  const seriesList = useMemo(() => {
    const out: number[] = [];
    for (let d = -1; d <= 5; d++) for (const e of SERIES[series]) out.push(Number(fromSig(e, d).toPrecision(3)));
    out.push(10e6);
    return out;
  }, [series]);

  const bands: Col[] = quiz ?? (mode === "c2v" ? sel[count] : (encoded?.bands ?? DEFAULTS[4]));
  const n = bands.length as Count;
  const layout = LAYOUT[n];
  const r = decode(bands);
  const showResult = !quiz && (mode === "c2v" || encoded !== null);
  const metal = n !== 4;

  const pickIdx = useMemo(() => {
    const v = encoded?.value ?? 1000;
    let best = 0;
    seriesList.forEach((c, i) => {
      if (Math.abs(Math.log(c / v)) < Math.abs(Math.log(seriesList[best] / v))) best = i;
    });
    return best;
  }, [encoded, seriesList]);

  const near24 = encoded ? nearest(encoded.value, E24) : null;
  const inE24 = encoded ? seriesOf(decode(encoded.bands).sig) : null;

  const plainInput = (v: number) => loc(v < 1 ? String(Number(v.toPrecision(3))) : eng(v, "").replace(/\s/g, ""));
  const setBand = (i: number, c: Col) =>
    setSel((s) => {
      const next = [...s[count]];
      next[i] = c;
      return { ...s, [count]: next };
    });

  const newQuiz = () => {
    const rnd = Math.random;
    let b: Col[];
    if (rnd() < 0.55) {
      const list = rnd() < 0.5 ? E12 : E24;
      const base = list[Math.floor(rnd() * list.length)];
      const exp = Math.floor(rnd() * 6) - 1;
      b = [DIGITS[Math.floor(base / 10)], DIGITS[base % 10], expColour(exp), rnd() < 0.8 ? "gold" : "silver"];
    } else {
      const base = E96[Math.floor(rnd() * E96.length)];
      const exp = Math.floor(rnd() * 5) - 1;
      const ds = String(base).split("").map((d) => DIGITS[Number(d)]);
      b = [...ds, expColour(exp), rnd() < 0.75 ? "brown" : "red"];
    }
    setQuiz(b);
    setAnswer("");
    setVerdict(null);
  };

  const checkQuiz = () => {
    if (!quiz) return;
    const a = parseOhms(answer);
    if (a === null) {
      setVerdict("unread");
      return;
    }
    const v = decode(quiz).value;
    const ok = Math.abs(a - v) / v < 0.005;
    setVerdict(ok ? "right" : "wrong");
    setScore((s) => ({ right: s.right + (ok ? 1 : 0), total: s.total + 1 }));
  };

  const multText = (exp: number) => loc(group(fromSig(1, exp)));
  const reading = `${r.digits.join(", ")}, × ${multText(r.exp)} = ${loc(group(Number(r.value.toPrecision(6))))} Ω`;
  const lo = r.value * (1 - r.tol / 100);
  const hi = r.value * (1 + r.tol / 100);
  const tolText = loc(`±${r.tol} %`);
  const names = bands.map((c) => x.name[c]).join(", ");

  const xs = BAND_X[n];
  const leadGrad = `${uid}-lead`;
  const shade = `${uid}-shade`;
  const clip = `${uid}-clip`;
  const gold = `${uid}-gold`;
  const silver = `${uid}-silver`;
  const fillOf = (c: Col) => (c === "gold" ? `url(#${gold})` : c === "silver" ? `url(#${silver})` : INFO[c].hex);

  return (
    <DemoFrame title={x.title} subtitle={x.subtitle}>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Button primary={!quiz && mode === "c2v"} onClick={() => { setQuiz(null); setMode("c2v"); }}>
          {x.c2v}
        </Button>
        <Button primary={!quiz && mode === "v2c"} onClick={() => { setQuiz(null); setMode("v2c"); }}>
          {x.v2c}
        </Button>
        <span className="mx-1 h-5 w-px bg-border" />
        <Button primary={!!quiz} onClick={newQuiz}>
          🎲 {x.quiz}
        </Button>
        {score.total > 0 && <span className="text-sm text-foreground/60">{x.score(score.right, score.total)}</span>}
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-lg bg-inset" role="img" aria-label={x.aria(names)}>
        <defs>
          <linearGradient id={leadGrad} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e3e6ea" />
            <stop offset="0.5" stopColor="#a4aab1" />
            <stop offset="1" stopColor="#6f757c" />
          </linearGradient>
          <linearGradient id={shade} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.45" />
            <stop offset="0.3" stopColor="#fff" stopOpacity="0.1" />
            <stop offset="0.65" stopColor="#000" stopOpacity="0.05" />
            <stop offset="1" stopColor="#000" stopOpacity="0.4" />
          </linearGradient>
          <linearGradient id={gold} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#a8801c" />
            <stop offset="0.5" stopColor="#f1d36a" />
            <stop offset="1" stopColor="#a8801c" />
          </linearGradient>
          <linearGradient id={silver} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#8d949c" />
            <stop offset="0.5" stopColor="#eef1f4" />
            <stop offset="1" stopColor="#8d949c" />
          </linearGradient>
          <clipPath id={clip}>
            <path d={BODY} />
          </clipPath>
        </defs>

        <rect x={14} y={72} width={492} height={6} rx={3} fill={`url(#${leadGrad})`} />
        <path d={BODY} fill={metal ? "#7fb2e5" : "#e2c693"} />
        <g clipPath={`url(#${clip})`}>
          {bands.map((c, i) => (
            <rect
              key={i}
              x={xs[i] - 7}
              y={40}
              width={14}
              height={70}
              fill={fillOf(c)}
              style={{ transition: "fill 0.25s" }}
            />
          ))}
          <rect x={118} y={40} width={284} height={70} fill={`url(#${shade})`} />
        </g>
        <path d={BODY} fill="none" stroke="#000" strokeOpacity={0.35} strokeWidth={1} />

        <g fill="currentColor" fontSize={12} textAnchor="middle">
          {layout.map((p, i) => (
            <text key={p} x={xs[i]} y={124} opacity={0.75}>
              {x.short[p]}
            </text>
          ))}
        </g>
        <g fill="#7c5cff" stroke="#7c5cff">
          <text x={xs[0] - 10} y={20} fontSize={12} stroke="none">
            {x.start}
          </text>
          <path d={`M${xs[0]} 25 V34`} strokeWidth={2} />
          <path d={`M${xs[0] - 4} 33 L${xs[0]} 40 L${xs[0] + 4} 33 Z`} stroke="none" />
        </g>
        {showResult && (
          <text x={W / 2} y={143} textAnchor="middle" fontSize={13} fontWeight={700} fill="#22d3ee">
            {ohm(r.value)} {tolText}
          </text>
        )}
      </svg>

      {quiz ? (
        <div className="mt-4 space-y-3">
          <p className="text-sm text-foreground/80">{x.quizAsk}</p>
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              value={answer}
              onChange={(e) => {
                setAnswer(e.target.value);
                setVerdict(null);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") checkQuiz();
              }}
              placeholder={x.answerPh}
              aria-label={x.quizAsk}
              className="w-40 rounded-lg border border-border bg-panel px-3 py-1.5 font-mono text-sm focus:border-accent focus:outline-none"
            />
            <Button primary onClick={checkQuiz} disabled={verdict === "right" || verdict === "wrong"}>
              {x.check}
            </Button>
            <Button onClick={newQuiz}>{x.next}</Button>
            <Button onClick={() => setQuiz(null)}>{x.back}</Button>
          </div>
          {verdict && (
            <p
              className={`rounded-lg p-2 text-sm ${
                verdict === "right" ? "bg-[#34d399]/15 text-[#34d399]" : verdict === "wrong" ? "bg-[#f472b6]/15 text-[#f472b6]" : "bg-soft text-foreground/70"
              }`}
            >
              {verdict === "unread"
                ? x.cantRead
                : verdict === "right"
                  ? x.right(`${ohm(r.value)} ${tolText}`)
                  : x.wrong(`${ohm(r.value)} ${tolText}`, `${names}; ${reading}`)}
            </p>
          )}
        </div>
      ) : (
        <div className="mt-4 grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <div className="space-y-3">
            {mode === "c2v" ? (
              <>
                <div className="flex flex-wrap gap-2">
                  {([4, 5, 6] as Count[]).map((c) => (
                    <Button key={c} primary={count === c} onClick={() => setCount(c)}>
                      {x.bandsN(c)}
                    </Button>
                  ))}
                </div>
                {LAYOUT[count].map((p, i) => (
                  <div key={p}>
                    <div className="mb-1 text-xs text-foreground/70">
                      <span className="font-semibold">{x.pos[p]}</span>: {x.name[sel[count][i]]}
                    </div>
                    <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label={x.pos[p]}>
                      {ALLOWED[p].map((c) => {
                        const on = sel[count][i] === c;
                        return (
                          <button
                            key={c}
                            type="button"
                            role="radio"
                            aria-checked={on}
                            title={x.name[c]}
                            aria-label={x.name[c]}
                            onClick={() => setBand(i, c)}
                            className={`h-6 w-6 rounded-md border transition ${
                              on ? "scale-110 border-accent ring-2 ring-accent" : "border-foreground/30 hover:scale-105"
                            }`}
                            style={{
                              background:
                                c === "gold"
                                  ? "linear-gradient(90deg,#a8801c,#f1d36a,#a8801c)"
                                  : c === "silver"
                                    ? "linear-gradient(90deg,#8d949c,#eef1f4,#8d949c)"
                                    : INFO[c].hex,
                            }}
                          />
                        );
                      })}
                    </div>
                  </div>
                ))}
              </>
            ) : (
              <>
                <label className="block">
                  <span className="mb-1 block text-sm text-foreground/80">{x.typeValue}</span>
                  <input
                    type="text"
                    value={valText}
                    onChange={(e) => setValText(e.target.value)}
                    placeholder={x.placeholder}
                    className="w-48 rounded-lg border border-border bg-panel px-3 py-1.5 font-mono text-sm focus:border-accent focus:outline-none"
                  />
                  <span className="ml-2 font-mono text-sm text-foreground/60">Ω</span>
                </label>
                <div>
                  <div className="mb-1 flex flex-wrap items-center gap-2 text-sm">
                    <span className="text-foreground/80">{x.pick(series)}</span>
                    {(["E12", "E24"] as Series[]).map((s) => (
                      <Button key={s} primary={series === s} onClick={() => setSeries(s)}>
                        {s}
                      </Button>
                    ))}
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={seriesList.length - 1}
                    step={1}
                    value={pickIdx}
                    onChange={(e) => setValText(plainInput(seriesList[Number(e.target.value)]))}
                    className="w-full"
                    aria-label={x.pick(series)}
                  />
                </div>
                <div>
                  <div className="mb-1 text-sm text-foreground/80">{x.tolerance}</div>
                  <div className="flex flex-wrap gap-1.5">
                    {TOLS.map((t) => (
                      <Button key={t} primary={tol === t} onClick={() => setTol(t)}>
                        {loc(`±${t} %`)}
                      </Button>
                    ))}
                  </div>
                </div>
                {encoded && (
                  <div className="flex flex-wrap gap-2">
                    {(["E12", "E24"] as Series[]).map((s) => (
                      <Button key={s} onClick={() => setValText(plainInput(nearest(encoded.value, SERIES[s])))}>
                        {x.snap(s)}
                      </Button>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>

          <div className="space-y-2 text-sm">
            {mode === "v2c" && !encoded ? (
              <p className="rounded-lg bg-soft p-2 text-[#f472b6]">{x.bad}</p>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-2 font-mono">
                  <div className="rounded-lg bg-soft p-2">
                    <div className="font-sans text-xs text-foreground/60">{x.value}</div>
                    <div className="text-lg text-[#22d3ee]">{ohm(r.value)}</div>
                  </div>
                  <div className="rounded-lg bg-soft p-2">
                    <div className="font-sans text-xs text-foreground/60">{x.tolerance}</div>
                    <div className="text-lg text-[#fbbf24]">{tolText}</div>
                  </div>
                  <div className="col-span-2 rounded-lg bg-soft p-2">
                    <div className="font-sans text-xs text-foreground/60">{x.range}</div>
                    <div className="text-[#34d399]">{x.to(ohm(lo, 4), ohm(hi, 4))}</div>
                  </div>
                  {r.tc !== undefined && (
                    <div className="col-span-2 rounded-lg bg-soft p-2">
                      <div className="font-sans text-xs text-foreground/60">{x.tempco}</div>
                      <div className="text-[#f472b6]">{x.perK(r.tc, ohm((r.value * r.tc) / 1e6, 2))}</div>
                    </div>
                  )}
                  <div className="col-span-2 rounded-lg bg-soft p-2">
                    <div className="font-sans text-xs text-foreground/60">{x.reading}</div>
                    <div className="text-[#7c5cff]">{reading}</div>
                  </div>
                </div>
                {mode === "v2c" && <p className="text-foreground/70">{x.colours}: {names}</p>}
                {mode === "c2v" && (
                  <p className={r.series ? "text-foreground/70" : "text-[#f472b6]"}>{r.series ? x.std(r.series) : x.nonStd}</p>
                )}
                {mode === "v2c" && encoded && typed !== null && Math.abs(encoded.value - typed) / typed > 1e-9 && (
                  <p className="text-foreground/70">{x.rounded(ohm(encoded.value))}</p>
                )}
                {mode === "v2c" && encoded && near24 !== null && inE24 !== "E12" && inE24 !== "E24" && (
                  <div className="flex flex-wrap items-center gap-2 text-[#fbbf24]">
                    <span>
                      {x.nearest(ohm(near24), loc(`${near24 >= encoded.value ? "+" : "−"}${Math.abs((near24 / encoded.value - 1) * 100).toFixed(1)} %`))}
                      {inE24 === "E96" ? ` ${x.isE96}` : ""}
                    </span>
                    <Button onClick={() => setValText(plainInput(near24))}>{x.use}</Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </DemoFrame>
  );
}
