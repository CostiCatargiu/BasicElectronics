"use client";

import { useMemo } from "react";
import { useI18n, useText } from "@/i18n/client";
import { BoardParts, partNames, px, terminals } from "../circuit/board";
import { buildExample, type ExampleId } from "../circuit/examples";
import { exampleInfo } from "../circuit/example-info";
import { exampleTitle } from "./CircuitPlayground";

const TXT = {
  en: {
    eyebrow: "Circuit in the workshop",
    open: "Open it in the workshop",
    note: "Opens with the simulation, the oscilloscope and the explanation of every part. A button there brings you back to this spot.",
  },
  ro: {
    eyebrow: "Circuit în atelier",
    open: "Deschide-l în atelier",
    note: "Se deschide cu simularea, osciloscopul și explicația fiecărei componente. Un buton de acolo te aduce înapoi aici.",
  },
};

/**
 * In a lesson, a workshop example is shown as a compact card: the drawing of the circuit, what it does,
 * and a link that opens it in the workshop (the interactive workshop itself lives on its own page).
 * MDX: <CircuitPlayground example="divider" /> renders this card.
 */
export function WorkshopLink({ example = "lamp" }: { example?: ExampleId }) {
  const x = useText(TXT);
  const { locale } = useI18n();
  const lang = locale === "ro" ? "ro" : "en";
  const { parts, names, box } = useMemo(() => {
    const ps = buildExample(example).parts;
    let x0 = Infinity;
    let y0 = Infinity;
    let x1 = -Infinity;
    let y1 = -Infinity;
    for (const p of ps)
      for (const t of terminals(p)) {
        const [cx, cy] = px(t);
        x0 = Math.min(x0, cx);
        y0 = Math.min(y0, cy);
        x1 = Math.max(x1, cx);
        y1 = Math.max(y1, cy);
      }
    // room for the labels and values written beside the parts
    return { parts: ps, names: partNames(ps), box: { x: x0 - 70, y: y0 - 60, w: x1 - x0 + 190, h: y1 - y0 + 120 } };
  }, [example]);
  const info = exampleInfo(example, lang);
  const href = `/${lang}/playground?example=${example}`;

  return (
    <div
      id={`workshop-${example}`}
      data-trail-anchor
      data-wide
      className="not-prose my-4 grid scroll-mt-20 overflow-hidden rounded-xl border border-border bg-panel/60 @container md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]"
    >
      {/* Plain links, a full page load: the workshop reads ?example= once when it starts. */}
      <a href={href} className="group block bg-inset p-2" aria-label={`${x.open}: ${exampleTitle(example, lang)}`}>
        <svg viewBox={`${box.x} ${box.y} ${box.w} ${box.h}`} className="mx-auto block max-h-64 w-full transition group-hover:opacity-90" role="img" aria-hidden>
          <BoardParts parts={parts} result={null} phases={{}} broken={new Set()} names={names} hideCharges />
        </svg>
      </a>
      <div className="flex flex-col gap-2 p-4 text-[13.5px] leading-relaxed">
        <p className="text-[10px] font-semibold tracking-wider text-accent-2 uppercase">🛠️ {x.eyebrow}</p>
        <p className="font-semibold">{exampleTitle(example, lang)}</p>
        {info && <p className="text-foreground/75">{info.what}</p>}
        {info?.key && <p className="rounded-md border border-border bg-background/50 px-2 py-1 font-mono text-[12px] text-accent-2">{info.key}</p>}
        <div className="mt-auto flex flex-wrap items-center gap-3 pt-1">
          <a href={href} className="rounded-lg bg-accent px-3 py-1.5 text-[13px] font-semibold text-white hover:brightness-110">
            {x.open} →
          </a>
          <span className="text-[11px] text-foreground/50">{x.note}</span>
        </div>
      </div>
    </div>
  );
}
