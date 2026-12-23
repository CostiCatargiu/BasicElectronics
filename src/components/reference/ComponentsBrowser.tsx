"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import type { ComponentGroup, ComponentSymbol as SymbolId } from "@/content/components";
import { ComponentSymbol } from "./ComponentSymbol";
import { TabBar } from "../ui/TabBar";
import { CardPhotos } from "../content/Photos";
import type { Defs } from "@/lib/notation";
import { Notation } from "./Notation";
import { Sub } from "./Sub";
import {
  DetailBody,
  DetailTabBar,
  OverviewBody,
  type DetailTab,
  type DetailTexts,
  type DetailView,
  type NotationTexts,
  type OverviewTexts,
  type OverviewView,
} from "./ComponentDetailTabs";

export type CardView = {
  id: string;
  group: ComponentGroup;
  symbol: SymbolId;
  name: string;
  letter: string;
  quantity: string;
  unit: string;
  unitName: string;
  formulaHtml?: string;
  formulaNote?: string;
  principle: string;
  uses: string[];
  values: string;
  tip?: string;
  lesson?: { href: string; title: string; emoji: string };
  playground?: string;
  /** Ids of real photos of the component (photos.ts), best first. */
  photos?: string[];
  /** Datasheet parameters, how to choose, a worked selection, real parts, mistakes, lesson sections. */
  detail?: DetailView;
  /** Definition, how it works, kinds, uses with examples, properties, what to watch. */
  overview?: OverviewView;
  /** The definitions of the symbols and abbreviations in the texts above. */
  defs: Defs;
  /** The formula as plain text. */
  formulaText?: string;
};

export type GroupView = { id: ComponentGroup; title: string; summary: string; color: string; icon: string };

type Texts = {
  /** Decimal commas in the drawings. */
  ro: boolean;
  search: string;
  all: string;
  table: string;
  explorer: string;
  photos: string;
  colComponent: string;
  colUnit: string;
  colFormula: string;
  colWhat: string;
  colValues: string;
  how: string;
  uses: string;
  values: string;
  tip: string;
  letter: string;
  quantity: string;
  unit: string;
  lesson: string;
  playground: string;
  none: string;
  prev: string;
  next: string;
  openDetail: string;
  detail: DetailTexts;
  overview: OverviewTexts;
  notation: NotationTexts;
  noDetail: string;
};

const firstSentence = (s: string) => {
  const m = /^(.+?[.!?])(\s|$)/.exec(s);
  return m ? m[1] : s;
};

/** The components reference: a compact table, a list with a detailed card, or real photos of the parts. */
export function ComponentsBrowser({ groups, cards, t, photos }: { groups: GroupView[]; cards: CardView[]; t: Texts; photos?: ReactNode }) {
  const [view, setView] = useState<"table" | "explorer" | "photos">("table");
  // A link to #photos (from the top of the page or from a lesson) opens the photos.
  useEffect(() => {
    const fromHash = () => {
      if (window.location.hash === "#photos") setView("photos");
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);
  const [group, setGroup] = useState<ComponentGroup | "all">("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(cards[0]?.id);
  // The tab stays when the reader moves to another component, so the same sheet can be compared part by part.
  const [tab, setTab] = useState<DetailTab>("overview");

  const shown = useMemo(() => {
    const q = query.trim().toLocaleLowerCase();
    return cards.filter(
      (c) =>
        (group === "all" || c.group === group) &&
        (!q ||
          [
            c.name,
            c.letter,
            c.quantity,
            c.unitName,
            c.principle,
            ...c.uses,
            ...(c.detail?.parts.map((p) => p.part) ?? []),
            ...(c.overview ? [c.overview.definition, ...c.overview.types.map((x) => x.name), ...c.overview.uses.map((u) => u.title)] : []),
          ].some((s) =>
            s.toLocaleLowerCase().includes(q),
          )),
    );
  }, [cards, group, query]);
  const groupOf = (id: ComponentGroup) => groups.find((g) => g.id === id)!;
  const current = shown.find((c) => c.id === selected) ?? shown[0];

  const open = (id: string) => {
    setSelected(id);
    setView("explorer");
  };

  return (
    <div>
      <div className="sticky top-14 z-10 -mx-2 flex flex-wrap items-center gap-2 border-b border-border bg-background/90 px-2 py-2.5 backdrop-blur">
        <TabBar
          value={view}
          onChange={setView}
          label={`${t.table} / ${t.explorer}`}
          className="flex rounded-lg border border-border bg-panel/80 p-0.5 text-sm"
          items={(["table", "explorer", ...(photos ? (["photos"] as const) : [])] as const).map((v) => ({
            value: v,
            label: v === "table" ? `☰ ${t.table}` : v === "explorer" ? `▤ ${t.explorer}` : `📷 ${t.photos}`,
          }))}
          tabClassName="rounded-md px-3 py-1 font-medium text-foreground/75 hover:bg-soft-strong data-[state=active]:bg-accent data-[state=active]:text-white"
        />
        <div className={`flex flex-wrap gap-1 ${view === "photos" ? "hidden" : ""}`}>
          <Chip active={group === "all"} onClick={() => setGroup("all")} color="#94a3b8">
            {t.all} <span className="opacity-60">{cards.length}</span>
          </Chip>
          {groups.map((g) => (
            <Chip key={g.id} active={group === g.id} onClick={() => setGroup(g.id)} color={g.color}>
              {g.title} <span className="opacity-60">{cards.filter((c) => c.group === g.id).length}</span>
            </Chip>
          ))}
        </div>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.search}
          aria-label={t.search}
          className={`ml-auto w-full rounded-lg border border-border bg-panel px-3 py-1.5 text-sm focus:border-accent focus:outline-none sm:w-64 ${view === "photos" ? "hidden" : ""}`}
        />
      </div>

      {!shown.length && view !== "photos" && <p className="mt-8 text-center text-foreground/60">{t.none}</p>}

      {view === "photos" ? (
        <div className="mt-5">{photos}</div>
      ) : view === "table" ? (
        <div className="mt-5 space-y-6">
          {groups
            .filter((g) => shown.some((c) => c.group === g.id))
            .map((g) => (
              <section key={g.id} className="overflow-hidden rounded-2xl border border-border bg-panel/60">
                <div className="flex flex-wrap items-baseline gap-x-3 border-b border-border px-4 py-2.5" style={{ background: `${g.color}16`, borderLeft: `4px solid ${g.color}` }}>
                  <h2 className="font-semibold">
                    <span aria-hidden>{g.icon}</span> {g.title}
                  </h2>
                  <p className="text-xs text-foreground/60">{g.summary}</p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[900px] text-sm">
                    <thead>
                      <tr className="border-b border-border text-left text-[11px] tracking-wider text-foreground/50 uppercase">
                        <th className="w-[24%] px-4 py-2 font-semibold">{t.colComponent}</th>
                        <th className="w-[15%] px-3 py-2 font-semibold">{t.colUnit}</th>
                        <th className="w-[19%] px-3 py-2 font-semibold">{t.colFormula}</th>
                        <th className="px-3 py-2 font-semibold">{t.colWhat}</th>
                        <th className="w-[17%] px-3 py-2 font-semibold">{t.colValues}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {shown
                        .filter((c) => c.group === g.id)
                        .map((c) => (
                          <tr
                            key={c.id}
                            onClick={() => open(c.id)}
                            title={t.openDetail}
                            className="cursor-pointer border-b border-border/50 align-middle last:border-0 hover:bg-soft"
                          >
                            <td className="px-4 py-2">
                              <div className="flex items-center gap-3">
                                <ComponentSymbol id={c.symbol} className="h-9 w-[60px] shrink-0 text-foreground/80" />
                                <div className="min-w-0">
                                  <p className="font-semibold leading-tight">{c.name}</p>
                                  <span className="font-mono text-[11px] text-foreground/55" title={t.letter}>
                                    {c.letter}
                                  </span>
                                </div>
                              </div>
                            </td>
                            <td className="px-3 py-2">
                              <span className="font-mono text-base font-bold" style={{ color: g.color }}>
                                {c.unit || "–"}
                              </span>
                              <span className="block text-xs text-foreground/60">
                                {c.quantity} · {c.unitName}
                              </span>
                            </td>
                            <td className="px-3 py-2">{c.formulaHtml ? <span dangerouslySetInnerHTML={{ __html: c.formulaHtml }} /> : <span className="text-foreground/35">–</span>}</td>
                            <td className="px-3 py-2 text-foreground/75">
                              <Sub text={firstSentence(c.overview?.definition ?? c.principle)} />
                            </td>
                            <td className="px-3 py-2 text-xs text-foreground/65">{c.values}</td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </section>
            ))}
        </div>
      ) : (
        current && (
          <div className="mt-5 grid gap-4 lg:grid-cols-[18rem_minmax(0,1fr)]">
            <nav className="max-h-[75vh] overflow-y-auto rounded-2xl border border-border bg-panel/60 p-2 lg:sticky lg:top-32 lg:self-start" aria-label={t.explorer}>
              {groups
                .filter((g) => shown.some((c) => c.group === g.id))
                .map((g) => (
                  <div key={g.id} className="mb-2">
                    <p className="flex items-center gap-1.5 px-2 py-1 text-[10px] font-semibold tracking-wider text-foreground/50 uppercase">
                      <span className="h-2 w-2 rounded-full" style={{ background: g.color }} />
                      {g.title}
                    </p>
                    {shown
                      .filter((c) => c.group === g.id)
                      .map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setSelected(c.id)}
                          aria-current={c.id === current.id}
                          className={`flex w-full items-center gap-2 rounded-lg px-2 py-1 text-left text-sm ${c.id === current.id ? "bg-accent/15 ring-1 ring-accent/50" : "hover:bg-soft-strong"}`}
                        >
                          <ComponentSymbol id={c.symbol} className="h-6 w-10 shrink-0 text-foreground/75" />
                          <span className="min-w-0 flex-1 truncate">{c.name}</span>
                          <span className="font-mono text-xs text-foreground/50">{c.unit}</span>
                        </button>
                      ))}
                  </div>
                ))}
            </nav>
            <Detail card={current} group={groupOf(current.group)} t={t} list={shown} onSelect={setSelected} tab={tab} onTab={setTab} />
          </div>
        )
      )}
    </div>
  );
}

function Chip({ active, onClick, color, children }: { active: boolean; onClick: () => void; color: string; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[13px] font-medium ${active ? "border-transparent text-white" : "border-border bg-panel/70 hover:border-accent/50"}`}
      style={active ? { background: color } : undefined}
    >
      {!active && <span className="h-2 w-2 rounded-full" style={{ background: color }} />}
      {children}
    </button>
  );
}

function Detail({
  card: c,
  group: g,
  t,
  list,
  onSelect,
  tab,
  onTab,
}: {
  card: CardView;
  group: GroupView;
  t: Texts;
  list: CardView[];
  onSelect: (id: string) => void;
  tab: DetailTab;
  onTab: (t: DetailTab) => void;
}) {
  const i = list.findIndex((x) => x.id === c.id);
  const prev = list[i - 1];
  const next = list[i + 1];
  return (
    <Notation key={c.id} defs={c.defs} ro={t.ro}>
    <article className="overflow-hidden rounded-2xl border border-border bg-panel/70">
      <header className="flex flex-wrap items-center gap-5 border-b border-border p-5" style={{ background: `linear-gradient(90deg, ${g.color}22, transparent)` }}>
        <ComponentSymbol id={c.symbol} className="h-24 w-40 shrink-0 rounded-xl bg-background/50 p-2 text-foreground/90" />
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold tracking-wider uppercase" style={{ color: g.color }}>
            {g.icon} {g.title}
          </p>
          <h2 className="text-3xl font-bold tracking-tight">{c.name}</h2>
          <dl className="mt-3 grid max-w-lg grid-cols-3 gap-2 text-center">
            <Tile label={t.letter} value={c.letter} />
            <Tile label={t.quantity} value={c.quantity} small />
            <Tile label={t.unit} value={c.unit ? `${c.unit}` : "–"} sub={c.unitName} />
          </dl>
        </div>
        {c.photos && c.photos.length > 0 && <CardPhotos key={c.id} ids={c.photos} />}
      </header>
      <DetailTabBar tab={tab} onChange={onTab} t={t.detail} color={g.color} />
      {tab !== "overview" && (
        <div className="p-5">
          {c.detail ? <DetailBody tab={tab} d={c.detail} t={t.detail} color={g.color} notation={t.notation} /> : <p className="text-foreground/60">{t.noDetail}</p>}
        </div>
      )}
      {tab === "overview" && c.overview && (
        <div className="p-5">
          <OverviewBody
            o={c.overview}
            t={t.overview}
            color={g.color}
            values={c.values}
            tip={c.tip}
            symbol={c.symbol}
            ro={t.ro}
            notation={t.notation}
            formulaTexts={[c.formulaText ?? "", c.formulaNote ?? ""]}
            formula={
              c.formulaHtml && (
                <div className="rounded-xl bg-soft px-4 py-3 text-center text-lg">
                  <span dangerouslySetInnerHTML={{ __html: c.formulaHtml }} />
                  {c.formulaNote && (
                    <p className="mt-1 text-xs text-foreground/55">
                      <Sub math text={c.formulaNote} />
                    </p>
                  )}
                </div>
              )
            }
          />
        </div>
      )}
      <div className={`grid gap-5 p-5 xl:grid-cols-2 ${tab === "overview" && !c.overview ? "" : "hidden"}`}>
        <div className="space-y-4">
          {c.formulaHtml && (
            <div className="rounded-xl bg-soft px-4 py-3 text-center text-lg">
              <span dangerouslySetInnerHTML={{ __html: c.formulaHtml }} />
              {c.formulaNote && <p className="mt-1 text-xs text-foreground/55">{c.formulaNote}</p>}
            </div>
          )}
          <Block title={t.how}>
            <p className="text-foreground/85">{c.principle}</p>
          </Block>
        </div>
        <div className="space-y-4">
          <Block title={t.uses}>
            <ul className="flex flex-wrap gap-1.5">
              {c.uses.map((u) => (
                <li key={u} className="rounded-lg px-2.5 py-1 text-sm" style={{ background: `${g.color}22` }}>
                  {u}
                </li>
              ))}
            </ul>
          </Block>
          <Block title={t.values}>
            <p className="text-foreground/80">{c.values}</p>
          </Block>
          {c.tip && (
            <p className="rounded-lg border-l-4 border-amber-400/70 bg-amber-400/5 px-3 py-2 text-sm text-foreground/80">
              <span className="font-semibold">💡 {t.tip}: </span>
              {c.tip}
            </p>
          )}
        </div>
      </div>
      <footer className="flex flex-wrap items-center gap-3 border-t border-border px-5 py-3 text-sm">
        {c.lesson && (
          <Link href={c.lesson.href} className="text-accent-2 hover:underline">
            {c.lesson.emoji} {t.lesson}: {c.lesson.title}
          </Link>
        )}
        {c.playground && (
          <Link href={c.playground} className="text-accent-2 hover:underline">
            🛠️ {t.playground}
          </Link>
        )}
        <span className="ml-auto flex gap-2">
          <button type="button" disabled={!prev} onClick={() => prev && onSelect(prev.id)} className="rounded-lg border border-border px-3 py-1 hover:bg-soft-strong disabled:opacity-35">
            ← {t.prev}
          </button>
          <button type="button" disabled={!next} onClick={() => next && onSelect(next.id)} className="rounded-lg border border-border px-3 py-1 hover:bg-soft-strong disabled:opacity-35">
            {t.next} →
          </button>
        </span>
      </footer>
    </article>
    </Notation>
  );
}

function Tile({ label, value, sub, small }: { label: string; value: string; sub?: string; small?: boolean }) {
  return (
    <div className="rounded-lg bg-background/60 px-2 py-1.5">
      <dt className="text-[10px] tracking-wider text-foreground/50 uppercase">{label}</dt>
      <dd className={`font-semibold ${small ? "text-sm" : "font-mono text-lg"}`}>{value}</dd>
      {sub && <dd className="text-[11px] text-foreground/55">{sub}</dd>}
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h3 className="mb-1 text-[11px] font-semibold tracking-wider text-foreground/50 uppercase">{title}</h3>
      {children}
    </section>
  );
}
