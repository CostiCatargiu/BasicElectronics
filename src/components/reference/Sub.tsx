import { Fragment, type ReactNode } from "react";

/** Plain text where "V_RRM" or "R_DS(on)" means a subscript: the part after the underscore is set lower. */
export function Sub({ text }: { text: string }) {
  const out: ReactNode[] = [];
  const re = /([A-Za-zαβγδεηθλµμρστφωΔΦΩ])_(\([^)\s]*\)|[A-Za-z0-9]+(?:\([A-Za-z]+\))?)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    out.push(text.slice(last, m.index), m[1], <sub key={m.index}>{m[2]}</sub>);
    last = m.index + m[0].length;
  }
  out.push(text.slice(last));
  return <>{out.map((p, i) => (typeof p === "string" ? <Fragment key={`t${i}`}>{p}</Fragment> : p))}</>;
}
