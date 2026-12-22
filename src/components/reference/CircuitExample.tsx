"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useI18n } from "@/i18n/client";
import { BoardParts, boundsOf, netNames, partNames, useCircuit, useHeld, type BoardPart } from "../circuit/board";
import { PROBE, buildExample, type ExampleId } from "../circuit/examples";
import { explain } from "../circuit/explain";
import { StepList } from "../circuit/StepList";
import type { Kind } from "../circuit/solver";

type Texts = { title: string; open: string; parts: string; switchHint: string; pause: string; play: string; slow: string; nodesNote: string; moment: string };

/** On screen, the part names and node labels are about this many px high, however much the drawing is shrunk. */
const LABEL_PX = 14;

/**
 * A live example circuit for one formula: the board with every node named, the chosen part's nodes in
 * colour, and the worked calculation for that part. Other parts can be picked; switches toggle.
 */
export function CircuitExample({ example, focus, close, t }: { example: ExampleId; focus?: Kind; close?: boolean; t: Texts }) {
  const { locale } = useI18n();
  const built = useMemo(() => buildExample(example), [example]);
  const [parts, setParts] = useState<BoardPart[]>(() => (close ? built.parts.map((p) => (p.kind === "switch" ? { ...p, closed: true } : p)) : built.parts));
  const [selected, setSelected] = useState(
    () => parts.find((p) => p.id === PROBE && (!focus || p.kind === focus))?.id ?? parts.find((p) => p.kind === focus)?.id ?? parts.find((p) => p.id === PROBE)?.id ?? null,
  );
  const [paused, setPaused] = useState(false);
  const ref = useRef<SVGSVGElement>(null);
  // An AC example runs at a fifth of its speed or less, so the charges swing slowly enough to follow.
  const source = parts.find((p) => p.kind === "ac");
  const speed = Math.min(built.speed ?? 1, source ? 0.2 : 1);
  // With an AC source the calculation shows one moment of the period, the same in every period, so its numbers
  // stay still while the charges move: the peak of a sine (t = T/4), the middle of the high part of a square or pulse.
  const pulsed = source?.wave === "square" || source?.wave === "pulse";
  const momentAt = source ? (pulsed ? Math.max(0.01, Math.min(0.99, source.duty ?? 0.5)) / 2 : 0.25) : null;
  const { result, phases, broken, running, snap } = useCircuit(parts, { speed, paused, ref, snapAt: momentAt });
  const held = useHeld(result, 330, `${selected}|${parts.map((p) => p.closed).join()}|${running}`);
  const shown = source ? (snap ?? held) : held;
  const names = useMemo(() => partNames(parts), [parts]);
  const nets = useMemo(() => netNames(parts), [parts]);
  const baseBox = useMemo(() => boundsOf(parts, 1, 1.3), [parts]);

  // The drawing is scaled down to the width of its column, and its text with it. The labels grow by the same
  // factor, so they keep a readable size on screen.
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const vbWidth = Number(baseBox.split(" ")[2]);
  const textScale = width > 0 ? Math.max(1, Math.min(1.8, (LABEL_PX / 13) * (vbWidth / width))) : 1.4;
  // Room above the top wire for the name and value of a part drawn on it: 15 units of gap, two lines of
  // 15 × textScale and the height of the letters, in rows of the grid (the top margin is 0.6 × pad × 70 units).
  const viewBox = useMemo(() => boundsOf(parts, 1, 1.3, (21 + 41 * textScale) / 42), [parts, textScale]);

  const sel = parts.find((p) => p.id === selected);
  const steps = sel ? explain(sel, shown?.parts.get(sel.id), shown, locale, { names, nets, parts }) : [];
  const switches = parts.filter((p) => p.kind === "switch");
  const momentText = source && momentAt !== null ? t.moment.replace("{t}", momentAt === 0.25 ? "T/4" : `${Math.round(momentAt * 100) / 100}·T`) : "";

  return (
    <div className="mt-3 grid gap-4 rounded-xl border border-accent/30 bg-background/40 p-3 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div className="min-w-0">
        <svg ref={ref} viewBox={viewBox} className="w-full rounded-lg bg-inset" role="img" aria-label={t.title}>
          <BoardParts parts={parts} result={result} phases={phases} broken={broken} names={names} selected={selected} tagNodes nets={nets} showNodes textScale={textScale} labelResult={source ? shown : undefined} />
        </svg>
        <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs">
          <span className="text-foreground/55">{t.parts}</span>
          {parts
            .filter((p) => p.kind !== "wire")
            .map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelected(p.id)}
                aria-pressed={p.id === selected}
                className={`rounded-md px-2 py-0.5 font-mono ${p.id === selected ? "bg-accent text-white" : "border border-border hover:bg-soft-strong"}`}
              >
                {names[p.id]}
              </button>
            ))}
          {switches.map((s) => (
            <button
              key={`t-${s.id}`}
              type="button"
              onClick={() => setParts((list) => list.map((p) => (p.id === s.id ? { ...p, closed: !p.closed } : p)))}
              className="rounded-md border border-amber-400/50 px-2 py-0.5 text-amber-300 hover:bg-amber-400/10"
            >
              {names[s.id]} {s.closed ? "⏻" : "○"}
            </button>
          ))}
          <button type="button" onClick={() => setPaused((v) => !v)} className="rounded-md border border-border px-2 py-0.5 hover:bg-soft-strong">
            {paused ? t.play : t.pause}
          </button>
          {/* A full page load: the workshop reads ?example= once when it starts. */}
          <a href={`/${locale}/playground?example=${example}`} className="ml-auto text-accent-2 hover:underline">
            🛠️ {t.open}
          </a>
        </div>
        <p className="mt-1.5 text-[11px] text-foreground/55">
          {t.nodesNote}
          {switches.length > 0 && ` ${t.switchHint}`}
          {source && ` ${t.slow.replace("{k}", String(speed))}`}
        </p>
      </div>
      <div className="min-w-0">
        {momentText && <p className="mb-2 rounded-md border-l-4 border-accent/60 bg-accent/5 px-2.5 py-1.5 text-xs text-foreground/75">⏱ {momentText}</p>}
        <StepList steps={steps} />
      </div>
    </div>
  );
}
