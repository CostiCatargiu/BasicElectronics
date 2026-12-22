"use client";

import { useMemo, useRef, useState } from "react";
import { Modal, ModalClose } from "../ui/Modal";
import { EXAMPLE_GROUPS, buildExample, type ExampleId } from "../circuit/examples";
import { exampleInfo } from "../circuit/example-info";

type Group = keyof typeof EXAMPLE_GROUPS;

export type GalleryTexts = {
  gallery: string;
  gallerySearch: string;
  galleryAll: string;
  gallerySolved: string;
  gallerySolvedHelp: string;
  galleryScope: string;
  galleryScopeHelp: string;
  galleryCount: string;
  galleryNone: string;
  galleryCurrent: string;
  galleryClose: string;
  exampleGroups: Record<Group, string>;
  groupHelp: Record<Group, string>;
  exampleNames: Record<ExampleId, string>;
};

/** The colour and the small drawing of each group, so a group can be found at a glance. */
const LOOK: Record<Group, { color: string; icon: string }> = {
  basics: { color: "#facc15", icon: "M3 12h4M17 12h4M7 8h10v8H7zM10 8v8M14 8v8" },
  measure: { color: "#22d3ee", icon: "M12 4a8 8 0 1 0 0 16a8 8 0 1 0 0-16M12 12l4-4M8 16h8" },
  time: { color: "#a78bfa", icon: "M3 19c4 0 5-12 9-12s5 12 9 12M3 19h18" },
  ac: { color: "#38bdf8", icon: "M3 12c2-7 4-7 6 0s4 7 6 0s4-7 6 0" },
  diodes: { color: "#fb923c", icon: "M3 12h5M8 6v12l9-6zM17 6v12M17 12h4" },
  transistors: { color: "#34d399", icon: "M12 4a8 8 0 1 0 0 16a8 8 0 1 0 0-16M4 12h6M10 7v10M10 9l5-4M10 15l5 4" },
  stages: { color: "#2dd4bf", icon: "M4 20V9h5v11M10 20V5h5v15M16 20v-7h4v7" },
  complex: { color: "#f472b6", icon: "M4 6h6v5H4zM14 13h6v5h-6zM10 8h3v7h1" },
  signals: { color: "#fbbf24", icon: "M3 16h3V8h3v8h3V8h3v8h3V8h3" },
  theorems: { color: "#818cf8", icon: "M5 5h14v14H5zM5 12h14M12 5v14" },
};

/** Plain letters for the search: "Thévenin" matches "thevenin", "înălțime" matches "inaltime". */
const fold = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

/**
 * The library of ready-made circuits: one coloured card per group, the examples of the chosen group (or all of
 * them) with a search box. A card says whether the example has a worked solution and whether it opens the
 * oscilloscope with probes already connected.
 */
export function ExampleGallery({
  open,
  onOpenChange,
  onPick,
  current,
  locale,
  x,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onPick: (id: ExampleId) => void;
  current: ExampleId | null;
  locale: "en" | "ro";
  x: GalleryTexts;
}) {
  const [group, setGroup] = useState<Group | "all">("all");
  const [query, setQuery] = useState("");
  const [solvedOnly, setSolvedOnly] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  // What each example offers: a solution (its description) and oscilloscope channels set up for it.
  const facts = useMemo(() => {
    const out = new Map<ExampleId, { solved: boolean; scope: number; what: string }>();
    for (const ids of Object.values(EXAMPLE_GROUPS))
      for (const id of ids) {
        const info = exampleInfo(id, locale);
        out.set(id, { solved: !!info, scope: buildExample(id).scope?.length ?? 0, what: info?.what ?? "" });
      }
    return out;
  }, [locale]);

  const groups = Object.keys(EXAMPLE_GROUPS) as Group[];
  const q = fold(query.trim());
  const shown = groups
    .filter((g) => group === "all" || g === group)
    .map((g) => ({
      g,
      ids: (EXAMPLE_GROUPS[g] as readonly ExampleId[]).filter((id) => {
        const f = facts.get(id)!;
        if (solvedOnly && !f.solved) return false;
        return !q || fold(`${x.exampleNames[id]} ${f.what} ${x.exampleGroups[g]}`).includes(q);
      }),
    }))
    .filter((s) => s.ids.length);
  const total = shown.reduce((n, s) => n + s.ids.length, 0);

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={x.gallery}
      showTitle={false}
      initialFocus={searchRef}
      className="top-1/2 left-1/2 flex h-[min(86vh,900px)] w-[min(1180px,95vw)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-2xl border border-border bg-panel text-foreground shadow-2xl"
    >
      <div className="flex shrink-0 flex-wrap items-center gap-3 border-b border-border px-4 py-3">
        <h2 className="text-base font-semibold">{x.gallery}</h2>
        <input
          ref={searchRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={x.gallerySearch}
          aria-label={x.gallerySearch}
          className="min-w-[14rem] flex-1 rounded-lg border border-border bg-background/60 px-3 py-1.5 text-sm focus:border-accent focus:outline-none"
        />
        <label className="flex items-center gap-1.5 text-xs text-foreground/75" title={x.gallerySolvedHelp}>
          <input type="checkbox" checked={solvedOnly} onChange={(e) => setSolvedOnly(e.target.checked)} />
          {x.gallerySolved}
        </label>
        <span className="font-mono text-xs text-foreground/50">{x.galleryCount.replace("{n}", String(total))}</span>
        <ModalClose className="grid h-8 w-8 place-items-center rounded-lg border border-border text-foreground/70 hover:bg-soft-strong" aria-label={x.galleryClose} title={x.galleryClose}>
          ✕
        </ModalClose>
      </div>

      <div className="flex min-h-0 flex-1 flex-col md:flex-row">
        {/* Groups: a column of coloured buttons, each with its number of examples */}
        <nav className="flex shrink-0 gap-1 overflow-x-auto border-b border-border p-2 md:w-60 md:flex-col md:overflow-y-auto md:border-r md:border-b-0" aria-label={x.gallery}>
          <button
            type="button"
            onClick={() => setGroup("all")}
            aria-pressed={group === "all"}
            className={`flex shrink-0 items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-sm ${group === "all" ? "bg-accent text-white" : "hover:bg-soft-strong"}`}
          >
            <span className="font-semibold">{x.galleryAll}</span>
            <span className="font-mono text-[11px] opacity-70">{Object.values(EXAMPLE_GROUPS).flat().length}</span>
          </button>
          {groups.map((g) => {
            const on = group === g;
            return (
              <button
                key={g}
                type="button"
                onClick={() => setGroup(g)}
                aria-pressed={on}
                title={x.groupHelp[g]}
                className={`flex shrink-0 items-center gap-2 rounded-lg border px-2 py-1.5 text-left text-[13px] transition ${on ? "text-foreground" : "border-transparent text-foreground/80 hover:bg-soft-strong"}`}
                style={on ? { borderColor: `${LOOK[g].color}99`, background: `${LOOK[g].color}1f` } : undefined}
              >
                <GroupIcon g={g} />
                <span className="min-w-0 flex-1 leading-tight md:line-clamp-2">{x.exampleGroups[g]}</span>
                <span className="font-mono text-[11px] text-foreground/50">{EXAMPLE_GROUPS[g].length}</span>
              </button>
            );
          })}
        </nav>

        <div className="min-h-0 flex-1 overflow-y-auto p-4">
          {!total && <p className="py-10 text-center text-sm text-foreground/55">{x.galleryNone}</p>}
          {shown.map(({ g, ids }) => (
            <section key={g} className="mb-6 last:mb-0">
              <div className="mb-2 flex items-center gap-2">
                <GroupIcon g={g} />
                <h3 className="text-sm font-semibold" style={{ color: LOOK[g].color }}>
                  {x.exampleGroups[g]}
                </h3>
                <span className="text-xs text-foreground/50">{x.groupHelp[g]}</span>
              </div>
              <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                {ids.map((id) => {
                  const f = facts.get(id)!;
                  const isCurrent = current === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        onPick(id);
                        onOpenChange(false);
                      }}
                      className="group flex min-h-[5.5rem] flex-col gap-1 rounded-xl border border-border bg-background/40 p-2.5 text-left transition hover:-translate-y-px hover:border-accent/60 hover:bg-accent/5 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
                      style={{ boxShadow: `inset 3px 0 0 ${LOOK[g].color}` }}
                    >
                      <span className="flex items-start gap-2">
                        <span className="min-w-0 flex-1 text-[13px] leading-snug font-semibold">{x.exampleNames[id]}</span>
                        {isCurrent && <span className="shrink-0 rounded bg-accent px-1.5 text-[10px] font-semibold text-white">{x.galleryCurrent}</span>}
                      </span>
                      {f.what && <span className="line-clamp-2 text-[11.5px] leading-snug text-foreground/60">{f.what}</span>}
                      <span className="mt-auto flex flex-wrap gap-1 pt-1">
                        {f.solved && (
                          <span className="rounded-full bg-emerald-400/15 px-2 py-px text-[10px] font-semibold text-emerald-500 dark:text-emerald-300" title={x.gallerySolvedHelp}>
                            ✓ {x.gallerySolved}
                          </span>
                        )}
                        {f.scope > 0 && (
                          <span className="rounded-full bg-sky-400/15 px-2 py-px text-[10px] font-semibold text-sky-600 dark:text-sky-300" title={x.galleryScopeHelp}>
                            ∿ {x.galleryScope} · {f.scope} CH
                          </span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </Modal>
  );
}

function GroupIcon({ g }: { g: Group }) {
  return (
    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md" style={{ background: `${LOOK[g].color}26`, color: LOOK[g].color }} aria-hidden>
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">
        <path d={LOOK[g].icon} />
      </svg>
    </span>
  );
}
