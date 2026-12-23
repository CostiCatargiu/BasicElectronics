"use client";

import { Fragment, type ReactNode } from "react";
import { tokens } from "@/lib/notation";
import { useNotation } from "./Notation";

/** Common ones, repeated in every sentence: they keep the definition but not the dotted line. */
const QUIET = /^(LED|nm|lm|lx|dB|VA|Ah|mAh|Wh|eV|mcd|ppm)$/;

/**
 * Plain text where "V_RRM" or "R_DS(on)" means a subscript: the part after the underscore is set lower. Inside a
 * <Notation>, every symbol and abbreviation with a definition also shows it on hover or tap. `math`: the text is a formula.
 */
export function Sub({ text, math }: { text: string; math?: boolean }) {
  const { defs } = useNotation();
  const out: ReactNode[] = [];
  let last = 0;
  for (const k of tokens(text, defs, math)) {
    if (k.from > last) out.push(text.slice(last, k.from));
    const body = k.sub ? (
      <>
        {k.base}
        <sub>{k.sub}</sub>
      </>
    ) : (
      text.slice(k.from, k.to)
    );
    out.push(
      k.key ? (
        <span key={k.from} data-sym={k.key} className={QUIET.test(k.key) ? "notation notation-quiet" : "notation"}>
          {body}
        </span>
      ) : (
        <Fragment key={k.from}>{body}</Fragment>
      ),
    );
    last = k.to;
  }
  out.push(text.slice(last));
  return <>{out.map((p, i) => (typeof p === "string" ? <Fragment key={`t${i}`}>{p}</Fragment> : p))}</>;
}
