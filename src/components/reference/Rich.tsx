import { Fragment, type ReactNode } from "react";
import { formulas } from "@/lib/notation";
import { Sub } from "./Sub";

// Overview text with four things marked, so the eye finds them without reading every line: key terms, terminals,
// formulas and values.

type Span = { from: number; to: number; kind: "key" | "formula" | "pin" | "value" };

/** The words that name each terminal. */
export type PinWords = string[][];

/** A number with its unit, or a range of them: "0,65 V", "2 până la 3 µA", "±5 %". */
const UNIT = "(?:[kMGmµnp]?(?:V|A|W|Ω|F|H|Hz|S|Wh|Ah|m|s|J)|%|°C|ppm|dB|min|h|lx|cd|kg|K|T|N|rot/min|cm²|mm²|mm|cm|µm|nm|V/µs|mV/°C|A²s|N·m|W/kg|Wh/kg|lm/W|A/W)";
const NUMBER = "[±+−]?\\d+(?:[.,]\\d+)?(?: \\d{3})*";
const VALUE = new RegExp(`(?<![\\p{L}\\p{N}_.,/])${NUMBER}(?: ?${UNIT})?(?:(?: până la | to | \\.\\.\\. |–)${NUMBER})? ?${UNIT}(?![\\p{L}\\p{N}_/·²])`, "gu");

const cache = new Map<string, RegExp>();
/** The term as a whole word. In a compound such as "bază-emitor" a part is not a word of its own, but "NTC-ul" is. */
function pattern(term: string) {
  let re = cache.get(term);
  if (!re) {
    const body = term
      .split("*")
      .map((p) => p.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&"))
      .join("\\p{L}*");
    re = new RegExp(`(?<![\\p{L}\\p{N}_]|\\p{L}-)${body}(?![\\p{L}\\p{N}_]|-(?!ul|uri|urile|ului|urilor)\\p{L})`, "giu");
    cache.set(term, re);
  }
  return re;
}

export function richSpans(text: string, keywords: string[], pins: PinWords = []): Span[] {
  const spans: Span[] = formulas(text).map((f) => ({ ...f, kind: "formula" as const }));
  const free = (from: number, to: number) => spans.every((o) => to <= o.from || from >= o.to);
  const place = (term: string) => {
    for (const m of text.matchAll(pattern(term))) if (free(m.index, m.index + m[0].length)) return { from: m.index, to: m.index + m[0].length };
    return null;
  };
  // Long terms take their place first; then the most important ones stay, about one for every 75 characters.
  const keys: (Span & { rank: number })[] = [];
  const order = keywords.map((k, rank) => ({ k, rank })).sort((a, b) => b.k.length - a.k.length);
  const isPin = (s: { from: number; to: number }) => pins.some((p) => p.includes(text.slice(s.from, s.to).toLowerCase()));
  for (const { k, rank } of order) {
    const s = place(k);
    if (!s || isPin(s)) continue;
    const span = { ...s, kind: "key" as const, rank };
    spans.push(span);
    keys.push(span);
  }
  const max = Math.min(6, Math.max(2, Math.round(text.length / 75)));
  const dropped = new Set<Span>(keys.sort((a, b) => a.rank - b.rank).slice(max));
  const kept = spans.filter((s) => !dropped.has(s));
  spans.length = 0;
  spans.push(...kept);
  for (const p of pins) {
    const found = p.map(place).filter((s) => s !== null);
    if (found.length) spans.push({ ...found.reduce((a, b) => (b.from < a.from ? b : a)), kind: "pin" });
  }
  for (const m of text.matchAll(VALUE)) if (free(m.index, m.index + m[0].length)) spans.push({ from: m.index, to: m.index + m[0].length, kind: "value" });
  return spans.sort((x, y) => x.from - y.from);
}

/** A formula with its powers raised: "e^(V_BE / V_T)" or "E^(−γ)". */
function Powers({ text }: { text: string }) {
  return text.split(/\^(\([^()]*\)|[\d.,]*\d)/).map((p, i) =>
    i % 2 ? (
      <sup key={i} className="mx-px">
        <Sub math text={p.replace(/^\(|\)$/g, "")} />
      </sup>
    ) : (
      <Sub key={i} math text={p} />
    ),
  );
}

/** One look for every key term and terminal, another for formulas: see .mark-key and .mark-formula in globals.css. */
export function Rich({ text, keywords = [], pins }: { text: string; keywords?: string[]; pins?: PinWords }) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const s of richSpans(text, keywords, pins)) {
    if (s.from > last) out.push(<Sub key={last} text={text.slice(last, s.from)} />);
    const words = text.slice(s.from, s.to);
    const key = `${s.kind}${s.from}`;
    if (s.kind === "formula")
      out.push(
        <span key={key} className={`mark-formula ${words.length <= 34 ? "whitespace-nowrap" : ""}`}>
          <Powers text={words} />
        </span>,
      );
    else if (s.kind === "value")
      out.push(
        // A number stays on the same line as its unit.
        <span key={key} className={`text-foreground ${words.length <= 14 ? "whitespace-nowrap" : ""}`}>
          <Sub text={words.replace(/(\d) (?!până|to |\d|\.)/g, "$1\u00a0")} />
        </span>,
      );
    else
      out.push(
        <span key={key} className="mark-key">
          <Sub text={words} />
        </span>,
      );
    last = s.to;
  }
  out.push(<Sub key="end" text={text.slice(last)} />);
  return <Fragment>{out}</Fragment>;
}
