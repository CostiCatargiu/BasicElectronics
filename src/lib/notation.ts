/**
 * Finds the notation in a text: formulas, symbols such as "V_F" or "β", abbreviations such as "PWM". No React here:
 * the server uses it to collect the definitions a component needs, the browser to mark them.
 */

/** What each symbol or abbreviation stands for, in the reader's language. */
export type Defs = Record<string, { text: string; unit?: string; abbr?: boolean }>;

const RELATION = /^[=≈≤≥<>∝]$/;
const OPERATOR = /^[×·/+−\-∥±]$/;
const FUNCTIONS = "exp|ln|log|sin|cos|tan|max|min";
/** One piece of a formula between spaces: a number, a unit, a symbol such as V_BE or 2πf, with brackets and powers. */
const ATOM = new RegExp(`^[(√−\\-]*(?:${FUNCTIONS})?[(√]*(?:Δ|½|d)?[A-Za-zΩµαβγδεηθλμπρτφω°%0-9½][\\wăâîșț().,°%Ωµα-ω²³⁴⁰-⁹⁻√^/−×π½·-]*$`);
/** A lower-case word is not a symbol, except for units and short names. */
const WORD = /[a-zăâîșț]{3,}/;
const FUNCTION = new RegExp(`^(${FUNCTIONS})$`);
const LONE = /^(a|o|e|i|în|la|cu|de|din|pe|un|iar|sau|or|is|in|at|of|to|by|so|an|on|it|if|as|and|are|for|și|se|sa|ei|ea|el|lui|să|nu|no|with|per|its|be|up)$/;

const strip = (s: string) => s.replace(new RegExp(`${FUNCTIONS}|mol|rot|min|dv|dt|du|lux|lm|ppm|ieș|out|sat|_[A-Za-z(),ășțâî]+|mAh|dB|kHz|MHz|GHz|pF|nF|mW|mA|kΩ|MΩ|Hz|kW`, "g"), "");
const isAtom = (s: string) => !LONE.test(s) && (FUNCTION.test(s) || ATOM.test(s)) && !WORD.test(strip(s));

/** Runs such as "I_C ≈ β × I_B" or "P = 7 V × 0.3 A = 2.1 W": a relation sign and all the maths around it. */
export function formulas(text: string): { from: number; to: number }[] {
  const words = [...text.matchAll(/\S+/g)].map((m) => ({ s: m[0], at: m.index }));
  const out: { from: number; to: number }[] = [];
  let i = 0;
  while (i < words.length) {
    if (!RELATION.test(words[i].s)) {
      i++;
      continue;
    }
    let a = i;
    while (a > 0) {
      const p = words[a - 1].s;
      const joined = a === i || OPERATOR.test(words[a].s) || OPERATOR.test(p) || FUNCTION.test(p) || /^[\d.,]+$/.test(p);
      if (!joined || /[.,;:]$/.test(p) || !(OPERATOR.test(p) || isAtom(p))) break;
      a--;
    }
    let b = i;
    let done = false;
    while (!done && b + 1 < words.length) {
      const raw = words[b + 1].s;
      const s = raw.replace(/[.,;:]+$/, "");
      const joined = RELATION.test(words[b].s) || OPERATOR.test(words[b].s) || FUNCTION.test(words[b].s) || OPERATOR.test(s) || RELATION.test(s) || /[\d)]$/.test(words[b].s);
      if (!joined || !(OPERATOR.test(s) || RELATION.test(s) || isAtom(s))) break;
      b++;
      done = raw !== s;
    }
    while (b > i && OPERATOR.test(words[b].s)) b--;
    while (a < i && OPERATOR.test(words[a].s)) a++;
    if (a < i && b > i) {
      const from = words[a].at;
      let raw = text.slice(from, words[b].at + words[b].s.length).replace(/[.,;:]+$/, "");
      let start = from;
      // A bracket of the sentence, not of the formula.
      const open = () => (raw.match(/\(/g)?.length ?? 0) - (raw.match(/\)/g)?.length ?? 0);
      while (open() < 0 && raw.endsWith(")")) raw = raw.slice(0, -1);
      while (open() > 0 && raw.startsWith("(")) {
        raw = raw.slice(1);
        start++;
      }
      if (open() === 0) out.push({ from: start, to: start + raw.length });
    }
    i = Math.max(i, b) + 1;
  }
  return out;
}

/** A letter with a subscript: "V_RRM", "R_DS(on)", "R_th(j-sp)", "I_c.c", "ΔV_BE". */
export const SUBSCRIPT = /(Δ?)(gm|[A-Za-zαβγδεηθλµμρστφωΦΩ])_(\([^)\s]*\)|c\.[ca](?=\.)|[A-Za-z0-9ăâîșțλ]+(?:\([A-Za-z-]+\))?)/g;

export type Token = { from: number; to: number; key?: string; base?: string; sub?: string };

/** Units, which are not symbols: after a number ("5 V", "0,01 N·m/A") or after "in" ("in A/W", "în h"). */
const UNIT_AFTER_NUMBER = /(?<=(?:\d|(?<!\p{L})[iî]n) )°?[A-Za-zΩµ%]+[²³]?(?:[·/][A-Za-zΩ°²]+)*/gu;
const NOT_SYMBOLS = /^(exp|ln|log|sin|cos|tan|max|min|mol|rot|rad)$/;

const abbrOf = new WeakMap<Defs, RegExp | null>();
/** The abbreviations of `defs` as whole words, also with an ending: "LED-uri", "MOSFETs". */
function abbreviationPattern(defs: Defs) {
  let re = abbrOf.get(defs);
  if (re === undefined) {
    const keys = Object.keys(defs).filter((k) => defs[k].abbr);
    keys.sort((a, b) => b.length - a.length);
    re = keys.length ? new RegExp(`(?<![\\p{L}\\p{N}_])(${keys.map((k) => k.replace(/\./g, "\\.")).join("|")})(?=s?(?![\\p{L}\\p{N}_]))`, "gu") : null;
    abbrOf.set(defs, re);
  }
  return re;
}

/** The definition of a key. "ΔU" without its own entry is the change of U. */
export function define(defs: Defs, key: string, ro: boolean): Defs[string] | undefined {
  if (defs[key]) return defs[key];
  const d = key.startsWith("Δ") ? defs[key.slice(1)] : undefined;
  return d && { ...d, text: `${ro ? "variația mărimii" : "change of"} ${key.slice(1)} (${d.text.split(/[:,]/)[0]})` };
}

/** Every symbol and abbreviation of a text, in order. `math`: the whole text is a formula, so single letters count too. */
export function tokens(text: string, defs: Defs, math = false): Token[] {
  const out: Token[] = [];
  const free = (from: number, to: number) => out.every((o) => to <= o.from || from >= o.to);
  const known = (k: string) => !!defs[k] || (k.startsWith("Δ") && !!defs[k.slice(1)]);
  for (const m of text.matchAll(SUBSCRIPT)) {
    const key = m[0];
    out.push({ from: m.index, to: m.index + key.length, base: m[1] + m[2], sub: m[3], key: known(key) ? key : undefined });
  }
  const maths = math ? [{ from: 0, to: text.length }] : formulas(text);
  // "τ = RC" is a product; "RC filter" is an abbreviation.
  const product = (s: string, at: number) => /^[RL]C$/.test(s) && maths.some((r) => at >= r.from && at < r.to);
  const abbr = abbreviationPattern(defs);
  if (abbr) for (const m of text.matchAll(abbr)) if (!product(m[1], m.index) && free(m.index, m.index + m[1].length)) out.push({ from: m.index, to: m.index + m[1].length, key: m[1] });
  for (const m of text.matchAll(/(?<![_\p{L}])[αβγδεηλρτφωΦ](?![_\p{L}])/gu)) if (known(m[0]) && free(m.index, m.index + 1)) out.push({ from: m.index, to: m.index + 1, key: m[0] });
  for (const r of maths) {
    const part = text.slice(r.from, r.to).replace(UNIT_AFTER_NUMBER, (u) => " ".repeat(u.length));
    for (const m of part.matchAll(/\p{L}+\d*/gu)) {
      const from = r.from + m.index;
      if (NOT_SYMBOLS.test(m[0]) || !free(from, from + m[0].length)) continue;
      if (known(m[0]) && !product(m[0], from)) out.push({ from, to: from + m[0].length, key: m[0] });
      else {
        // "2πfL" is a product of single letters; a run with an unknown letter, or all in lower case ("de"), is a word.
        const letters = [...m[0]];
        if ((/[^a-z]/.test(m[0]) || m[0] === "hc") && letters.every((c) => c === "π" || known(c))) letters.forEach((c, i) => c !== "π" && out.push({ from: from + i, to: from + i + 1, key: c }));
      }
    }
  }
  return out.sort((a, b) => a.from - b.from);
}

/** A KaTeX formula as plain text, enough to find its symbols. */
export const texToText = (tex: string) =>
  tex
    .replace(/\\text\{([^}]*)\}/g, "$1")
    .replace(/_\{([^}]*)\}/g, "_$1")
    .replace(/\\(alpha|beta|tau|omega|lambda|eta)(?![a-z])/g, (_, g: string) => ({ alpha: "α", beta: "β", tau: "τ", omega: "ω", lambda: "λ", eta: "η" })[g]!)
    .replace(/\\[a-zA-Z]+/g, " ")
    .replace(/[\\{}]/g, " ");
