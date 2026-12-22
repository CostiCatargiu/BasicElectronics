"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { ExampleId } from "../circuit/examples";
import type { Kind } from "../circuit/solver";
import { CircuitExample } from "./CircuitExample";
import { norm } from "@/lib/norm";

/** One formula, with every text already turned into HTML on the server (math typeset, the rest escaped). */
export type FormulaView = {
  id: string;
  name: string;
  html: string;
  /** What the formula states. */
  def?: string;
  /** Whether `def` defines a quantity or explains a relation. */
  kind?: "def" | "explain";
  symbols: { sym: string; meaning: string; unit: string }[];
  /** When it holds, or a quick example. */
  note?: string;
  /** The lesson section that teaches it: link and label. */
  source?: { href: string; label: string };
  example?: { example: ExampleId; focus?: Kind; close?: boolean };
  /** Plain words of the name, definition, symbols and note, for search. */
  words: string;
};
export type FormulaGroupView = { id: string; title: string; eyebrow?: string; icon: string; color: string; href?: string; items: FormulaView[] };

type Texts = {
  search: string;
  compact: string;
  detailed: string;
  topics: string;
  none: string;
  symbols: string;
  showExample: string;
  hideExample: string;
  withExamples: string;
  inLesson: string;
  openLesson: string;
  kindDef: string;
  kindExplain: string;
  example: { title: string; open: string; parts: string; switchHint: string; pause: string; play: string; slow: string; nodesNote: string; moment: string };
};

const Html = ({ html, className }: { html: string; className?: string }) => <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;

/** The definition or explanation of a formula, with a label that says which of the two it is. */
function DefText({ f, t, className, compact }: { f: FormulaView; t: Texts; className: string; compact?: boolean }) {
  if (!f.def) return null;
  const label = f.kind === "def" ? t.kindDef : f.kind === "explain" ? t.kindExplain : undefined;
  const tone = f.kind === "def" ? "border-cyan-400/40 bg-cyan-400/15 text-cyan-300" : "border-amber-400/40 bg-amber-400/15 text-amber-300";
  return (
    <span className={className}>
      {label && (
        <span className={`mr-2 inline-block rounded-md border font-semibold tracking-wide uppercase ${compact ? "px-1.5 py-px text-[10px]" : "px-2 py-0.5 text-[11.5px]"} ${tone}`}>
          {label}
        </span>
      )}
      <Html html={f.def} />
    </span>
  );
}

/** The formula sheet: a topic list that follows the scroll, a search, and a compact or a detailed layout. */
export function FormulaBrowser({ groups, t }: { groups: FormulaGroupView[]; t: Texts }) {
  const [query, setQuery] = useState("");
  const [compact, setCompact] = useState(false);
  const [active, setActive] = useState(groups[0]?.id);
  const [onlyExamples, setOnlyExamples] = useState(false);
  const [openExample, setOpenExample] = useState<string | null>(null);

  // A link such as /formulas#f-rc-circuit--the-time-constant opens on that card.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const el = document.getElementById(id);
    if (el) requestAnimationFrame(() => el.scrollIntoView({ block: id.includes("--") ? "center" : "start" }));
  }, []);

  const shown = useMemo(() => {
    const words = norm(query.trim()).split(/\s+/).filter(Boolean);
    return groups
      .map((g) => {
        const title = norm(g.title);
        return {
          ...g,
          items: g.items.filter((f) => (!onlyExamples || f.example) && words.every((w) => f.words.includes(w) || title.includes(w))),
        };
      })
      .filter((g) => g.items.length);
  }, [groups, query, onlyExamples]);
  const total = shown.reduce((n, g) => n + g.items.length, 0);

  // Highlight the topic whose section is at the top of the screen.
  useEffect(() => {
    const els = shown.map((g) => document.getElementById(`f-${g.id}`)).filter((e): e is HTMLElement => !!e);
    const onScroll = () => {
      let id = shown[0]?.id;
      for (const el of els) if (el.getBoundingClientRect().top < 160) id = el.id.slice(2);
      setActive(id);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [shown]);

  // Keep the active topic visible in the side list.
  useEffect(() => {
    document.querySelector(`[data-topic="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  return (
    <div className="grid gap-6 lg:grid-cols-[16rem_minmax(0,1fr)]">
      <aside className="lg:sticky lg:top-20 lg:flex lg:max-h-[calc(100vh-6rem)] lg:flex-col lg:self-start">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.search}
          aria-label={t.search}
          className="w-full rounded-lg border border-border bg-panel px-3 py-1.5 text-sm focus:border-accent focus:outline-none"
        />
        <div className="mt-2 flex rounded-lg border border-border bg-panel/80 p-0.5 text-xs" role="group">
          {[false, true].map((c) => (
            <button
              key={String(c)}
              type="button"
              aria-pressed={compact === c}
              onClick={() => setCompact(c)}
              className={`flex-1 rounded-md px-2 py-1 font-medium ${compact === c ? "bg-accent text-white" : "text-foreground/70 hover:bg-soft-strong"}`}
            >
              {c ? t.compact : t.detailed}
            </button>
          ))}
        </div>
        <label className="mt-2 flex items-center gap-2 px-1 text-xs text-foreground/70">
          <input type="checkbox" checked={onlyExamples} onChange={(e) => setOnlyExamples(e.target.checked)} />
          🔌 {t.withExamples}
        </label>
        <nav className="mt-3 hidden min-h-0 space-y-0.5 overflow-y-auto overscroll-contain pr-1 lg:block" aria-label={t.topics}>
          <p className="px-2 pb-1 text-[10px] font-semibold tracking-wider text-foreground/45 uppercase">
            {t.topics} · {total}
          </p>
          {shown.map((g) => (
            <a
              key={g.id}
              href={`#f-${g.id}`}
              data-topic={g.id}
              aria-current={active === g.id ? "location" : undefined}
              className={`flex items-center gap-2 rounded-lg border-l-2 px-2 py-1 text-[13px] leading-tight transition ${active === g.id ? "bg-soft-strong font-semibold text-foreground" : "border-transparent text-foreground/70 hover:bg-soft"}`}
              style={active === g.id ? { borderColor: g.color } : undefined}
            >
              <span aria-hidden>{g.icon}</span>
              <span className="min-w-0 flex-1 truncate">{g.title}</span>
              <span className="text-xs text-foreground/45">{g.items.length}</span>
            </a>
          ))}
        </nav>
        <nav className="mt-3 flex max-h-40 flex-wrap gap-1.5 overflow-y-auto lg:hidden" aria-label={t.topics}>
          {shown.map((g) => (
            <a key={g.id} href={`#f-${g.id}`} className="rounded-lg border border-border bg-panel/70 px-2 py-1 text-xs">
              {g.icon} {g.title}
            </a>
          ))}
        </nav>
      </aside>

      <div className="min-w-0 space-y-5">
        {!shown.length && <p className="text-center text-foreground/60">{t.none}</p>}
        {shown.map((g) => (
          <section key={g.id} id={`f-${g.id}`} className="scroll-mt-20 overflow-hidden rounded-2xl border border-border bg-panel/70">
            <h2 className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 border-b border-border px-4 py-2 text-lg font-semibold" style={{ background: `${g.color}16`, borderLeft: `4px solid ${g.color}` }}>
              <span aria-hidden>{g.icon}</span>
              {g.eyebrow && <span className="text-[11px] font-bold tracking-wider uppercase" style={{ color: g.color }}>{g.eyebrow}</span>}
              {g.title}
              <span className="text-xs font-normal text-foreground/50">{g.items.length}</span>
              {g.href && (
                <Link href={g.href} className="ml-auto text-xs font-medium text-accent-2 hover:underline">
                  {t.openLesson} →
                </Link>
              )}
            </h2>
            {compact ? (
              <div className="grid gap-px bg-border/60 sm:grid-cols-2 2xl:grid-cols-3">
                {g.items.map((f) => (
                  <div key={f.id} id={`f-${f.id}`} className="scroll-mt-24 bg-panel px-4 py-2.5">
                    <p className="text-[12px] font-semibold" style={{ color: g.color }}>
                      {f.name}
                      {f.example && (
                        <span className="ml-1.5" title={t.showExample} aria-label={t.showExample}>
                          🔌
                        </span>
                      )}
                    </p>
                    <div className="overflow-x-auto py-1 [&_.katex-display]:my-0" dangerouslySetInnerHTML={{ __html: f.html }} />
                    <DefText f={f} t={t} compact className="block text-[12px] leading-snug text-foreground/65" />
                  </div>
                ))}
              </div>
            ) : (
              <ol className="divide-y divide-border/60">
                {g.items.map((f, k) => {
                  const key = `${g.id}/${f.id}`;
                  const open = openExample === key;
                  return (
                    <li
                      key={f.id}
                      id={`f-${f.id}`}
                      data-trail-anchor
                      data-trail-label={f.name}
                      className="grid scroll-mt-24 gap-x-6 gap-y-2 px-4 py-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"
                    >
                      <div className="min-w-0">
                        <p className="flex items-center gap-2 text-sm font-semibold">
                          <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] font-bold text-white" style={{ background: g.color }}>
                            {k + 1}
                          </span>
                          {f.name}
                        </p>
                        <DefText f={f} t={t} className="mt-1.5 block text-[13px] leading-relaxed text-foreground/80" />
                        <div className="mt-1.5 overflow-x-auto rounded-lg bg-soft px-3 py-0.5 [&_.katex-display]:my-1.5" dangerouslySetInnerHTML={{ __html: f.html }} />
                      </div>
                      <div className="min-w-0 self-center">
                        <p className="mb-1 text-[10px] font-semibold tracking-wider text-foreground/45 uppercase">{t.symbols}</p>
                        <dl className="grid grid-cols-[auto_minmax(0,1fr)_auto] gap-x-3 gap-y-0.5 text-xs">
                          {f.symbols.map((v, i) => (
                            <div key={i} className="contents">
                              <dt className="font-bold" style={{ color: g.color }}>
                                <Html html={v.sym} />
                              </dt>
                              <dd className="text-foreground/75">
                                <Html html={v.meaning} />
                              </dd>
                              <dd className="text-right font-mono text-foreground/55">{v.unit}</dd>
                            </div>
                          ))}
                        </dl>
                        {f.note && (
                          <p className="mt-1.5 rounded-md bg-amber-400/5 px-2 py-1 text-xs leading-snug text-foreground/70">
                            💡 <Html html={f.note} />
                          </p>
                        )}
                        <div className="mt-2 flex flex-wrap items-center gap-2">
                          {f.example && (
                            <button
                              type="button"
                              onClick={() => setOpenExample((o) => (o === key ? null : key))}
                              aria-expanded={open}
                              className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${open ? "bg-accent text-white" : "border border-accent/50 text-accent-2 hover:bg-accent/10"}`}
                            >
                              🔌 {open ? t.hideExample : t.showExample}
                            </button>
                          )}
                          {f.source && (
                            <Link href={f.source.href} className="rounded-lg border border-border px-2.5 py-1 text-xs text-foreground/75 hover:border-accent/60 hover:text-foreground">
                              📖 {t.inLesson} {f.source.label}
                            </Link>
                          )}
                        </div>
                      </div>
                      {f.example && open && (
                        <div className="md:col-span-2">
                          <CircuitExample example={f.example.example} focus={f.example.focus} close={f.example.close} t={t.example} />
                        </div>
                      )}
                    </li>
                  );
                })}
              </ol>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
