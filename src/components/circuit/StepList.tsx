"use client";

import katex from "katex";
import type { Step } from "./explain";

/**
 * The numbered steps of a worked calculation, each with its formula in KaTeX. `columns` uses two columns when its
 * box is wide enough. `size` is the font size of the formulas in px (14 by default); the titles and notes follow it,
 * so a smaller size shows more of the solution at once. With `onPick`, a step that says what it uses on the circuit
 * can be clicked: `active` is the picked one, drawn with a frame.
 */
export function StepList({
  steps,
  columns = false,
  size = 14,
  active = null,
  onPick,
  pickLabel,
}: {
  steps: Step[];
  columns?: boolean;
  size?: number;
  active?: number | null;
  onPick?: (k: number) => void;
  /** The tooltip of a step that can be picked. */
  pickLabel?: string;
}) {
  const title = Math.max(10, Math.min(13, size - 2));
  const note = Math.max(9, Math.min(11, size - 3));
  return (
    <div className="@container">
      <ol className={columns ? "grid gap-x-4 gap-y-2.5 @2xl:grid-cols-2" : "space-y-2.5"}>
        {steps.map((s, k) => {
          // A long formula (the base-current loop, a matrix) takes the whole width instead of being cut in a column.
          const wide = columns && s.tex.replace(/\\[a-zA-Z]+|[{}&\\]/g, "").length > 90;
          const pick = onPick && s.focus ? () => onPick(k) : undefined;
          const on = active === k;
          return (
            <li
              key={k}
              className={`min-w-0 rounded-lg ${wide ? "@2xl:col-span-2" : ""} ${pick ? "-m-1 cursor-pointer p-1 transition hover:bg-accent-2/5" : ""} ${on ? "bg-accent-2/10 ring-2 ring-accent-2" : ""}`}
              onClick={pick}
              onKeyDown={pick ? (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), pick()) : undefined}
              role={pick ? "button" : undefined}
              tabIndex={pick ? 0 : undefined}
              aria-pressed={pick ? on : undefined}
              title={pick ? pickLabel : undefined}
            >
              <p className="flex gap-1.5 font-medium text-foreground/90" style={{ fontSize: title }}>
                <span className={`grid h-4 w-4 shrink-0 place-items-center rounded-full text-[9px] font-bold text-white ${on ? "bg-accent-2 text-[#0b1120]" : "bg-accent"}`}>{k + 1}</span>
                {s.title}
              </p>
              <div
                className="mt-1 overflow-x-auto rounded-md bg-background/60 px-2.5 py-1.5"
                style={{ fontSize: size }}
                dangerouslySetInnerHTML={{ __html: katex.renderToString(s.tex.replaceAll("\\frac", "\\dfrac"), { throwOnError: false }) }}
              />
              {s.note && (
                <p className="mt-0.5 text-foreground/55" style={{ fontSize: note }}>
                  {s.note}
                </p>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
