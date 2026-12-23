"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { define, tokens, type Defs } from "@/lib/notation";
import { Sub } from "./Sub";

const Context = createContext<{ defs: Defs; ro: boolean }>({ defs: {}, ro: false });
export const useNotation = () => useContext(Context);

type Tip = { key: string; x: number; y: number; below: boolean };

/** Gives the symbols inside it their definitions. One tooltip serves them all, on hover or tap. */
export function Notation({ defs, ro, children }: { defs: Defs; ro: boolean; children: ReactNode }) {
  const [tip, setTip] = useState<Tip | null>(null);
  const value = useMemo(() => ({ defs, ro }), [defs, ro]);
  useEffect(() => {
    if (!tip) return;
    const hide = () => setTip(null);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && hide();
    window.addEventListener("scroll", hide, true);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", hide, true);
      window.removeEventListener("keydown", onKey);
    };
  }, [tip]);
  const show = (target: EventTarget) => {
    const el = (target as Element).closest?.("[data-sym]");
    if (!el) return setTip(null);
    const r = el.getBoundingClientRect();
    const below = r.top < 170;
    const half = Math.min(150, window.innerWidth / 2 - 8);
    setTip({ key: el.getAttribute("data-sym")!, x: Math.min(window.innerWidth - half - 8, Math.max(half + 8, r.left + r.width / 2)), y: below ? r.bottom + 8 : r.top - 8, below });
  };
  const d = tip && define(defs, tip.key, ro);
  return (
    <Context.Provider value={value}>
      <div className="contents" onPointerOver={(e) => e.pointerType !== "touch" && show(e.target)} onPointerLeave={(e) => e.pointerType !== "touch" && setTip(null)} onClick={(e) => show(e.target)}>
        {children}
      </div>
      {tip && d && (
        <div
          role="tooltip"
          className="pointer-events-none fixed z-50 w-max max-w-[min(300px,calc(100vw-16px))] rounded-xl border border-border bg-panel px-3 py-2 text-left text-sm leading-snug text-foreground/85 shadow-xl shadow-black/30"
          style={{ left: tip.x, top: tip.y, transform: `translate(-50%, ${tip.below ? "0" : "-100%"})` }}
        >
          <span className="font-semibold text-accent-2">
            <Plain text={tip.key} />
          </span>
          {" · "}
          {d.text}
          {d.unit && <span className="mt-0.5 block text-xs text-foreground/55">{ro ? "Unitate" : "Unit"}: {d.unit}</span>}
        </div>
      )}
    </Context.Provider>
  );
}

/** A symbol with its subscript and no tooltip of its own. */
export function Plain({ text }: { text: string }) {
  return (
    <Context.Provider value={{ defs: {}, ro: false }}>
      <Sub text={text} />
    </Context.Provider>
  );
}

/** What the labels of a drawing stand for, under it. */
export function DrawingLegend({ items, className = "" }: { items: { sym: string; text: string }[]; className?: string }) {
  if (!items.length) return null;
  return (
    <dl className={`flex flex-wrap gap-x-5 gap-y-1.5 text-[13px] text-foreground/70 ${className}`}>
      {items.map((x) => (
        <div key={x.sym} className="flex items-baseline gap-2">
          <dt className="symbol-chip shrink-0 text-[13px]">
            <Plain text={x.sym} />
          </dt>
          <dd>
            <Plain text={x.text} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

export type NotationTexts = { title: string; hint: string; voltages: string; currents: string; resistances: string; others: string; abbreviations: string };

type Row = { keys: string[]; text: string; unit?: string; abbr?: boolean };

/**
 * Every symbol and abbreviation of the texts shown above it, sorted by kind: voltages, currents, resistances, the
 * rest, abbreviations. `formula` texts are read as formulas.
 */
export function NotationList({ texts, formula = [], t }: { texts: string[]; formula?: string[]; t: NotationTexts }) {
  const { defs, ro } = useNotation();
  const keys = new Set([...formula.flatMap((x) => tokens(x, defs, true)), ...texts.flatMap((x) => tokens(x, defs))].map((k) => k.key).filter((k) => k !== undefined));
  // Two symbols with the same definition ("V_out" and "V_ieș") share a row.
  const rows = new Map<string, Row>();
  for (const key of keys) {
    const d = define(defs, key, ro)!;
    const id = `${d.text}|${d.unit ?? ""}`;
    const row = rows.get(id);
    if (row) row.keys.push(key);
    else rows.set(id, { keys: [key], ...d });
  }
  const list = [...rows.values()].sort((a, b) => a.keys[0].localeCompare(b.keys[0], ro ? "ro" : "en"));
  const kind = (x: Row) => (x.abbr ? "abbreviations" : x.unit === "V" ? "voltages" : x.unit === "A" ? "currents" : x.unit === "Ω" ? "resistances" : "others");
  const groups = (["voltages", "currents", "resistances", "others", "abbreviations"] as const).map((id) => ({ id, items: list.filter((x) => kind(x) === id) })).filter((g) => g.items.length);
  if (!groups.length) return null;
  return (
    <section data-notation className="overflow-hidden rounded-xl border border-border bg-background/40">
      <header className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-border bg-soft/60 px-5 py-3">
        <h3 className="font-semibold">{t.title}</h3>
        <p className="text-xs text-foreground/55">{t.hint}</p>
      </header>
      <div className="divide-y divide-border">
        {groups.map((g) => (
          <div key={g.id} className="grid gap-x-6 gap-y-3 px-5 py-4 lg:grid-cols-[7.5rem_minmax(0,1fr)]">
            <h4 className="text-sm text-foreground/60 lg:pt-1.5">{t[g.id]}</h4>
            <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-2 2xl:grid-cols-3">
              {g.items.map((x) => (
                <NotationRow key={x.keys[0]} row={x} />
              ))}
            </dl>
          </div>
        ))}
      </div>
    </section>
  );
}

/** The symbol in a chip, its name with the unit, and the explanation in smaller text under it. */
function NotationRow({ row: x }: { row: Row }) {
  const cut = x.text.indexOf(": ");
  const name = cut > 0 ? x.text.slice(0, cut) : x.text;
  const more = cut > 0 ? x.text.slice(cut + 2) : "";
  return (
    <div className="grid grid-cols-[4.75rem_minmax(0,1fr)] items-start gap-3">
      <dt className="flex flex-col items-stretch gap-1">
        {x.keys.map((k) => (
          <span key={k} className={`symbol-chip py-1 text-center ${x.abbr ? "symbol-chip-abbr" : ""}`}>
            <Plain text={k} />
          </span>
        ))}
      </dt>
      <dd className="min-w-0 pt-1 text-sm leading-snug">
        <span className="text-foreground/90">
          <Plain text={name} />
        </span>
        {x.unit && <span className="ml-1.5 text-xs whitespace-nowrap text-foreground/50">[{x.unit}]</span>}
        {more && (
          <span className="mt-0.5 block text-[13px] text-foreground/60">
            <Plain text={more} />
          </span>
        )}
      </dd>
    </div>
  );
}
