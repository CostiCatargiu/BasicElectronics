"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import type { SearchEntry } from "@/app/api/search-index/[lang]/route";
import { useI18n } from "@/i18n/client";
import { Modal } from "./ui/Modal";

const indexes = new Map<string, Promise<SearchEntry[]>>();
function loadIndex(locale: string) {
  let p = indexes.get(locale);
  if (!p) {
    p = fetch(`/api/search-index/${locale}`).then((r) => r.json());
    indexes.set(locale, p);
  }
  return p;
}

function search(index: SearchEntry[], query: string) {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  const scored = [];
  for (const e of index) {
    const title = e.title.toLowerCase();
    const heading = (e.heading ?? "").toLowerCase();
    const text = e.text.toLowerCase();
    let score = 0;
    let all = true;
    for (const t of terms) {
      const s = (title.includes(t) ? 6 : 0) + (heading.includes(t) ? 4 : 0) + (text.includes(t) ? 1 : 0);
      if (!s) {
        all = false;
        break;
      }
      score += s;
    }
    if (all) scored.push({ e, score: score + (e.kind === "term" && title.startsWith(terms[0]) ? 5 : 0) });
  }
  return scored.sort((a, b) => b.score - a.score).slice(0, 12).map((s) => s.e);
}

function snippet(text: string, query: string) {
  const t = query.toLowerCase().split(/\s+/).filter(Boolean)[0] ?? "";
  const i = text.toLowerCase().indexOf(t);
  const start = Math.max(0, i - 50);
  return (start > 0 ? "…" : "") + text.slice(start, start + 150) + (text.length > start + 150 ? "…" : "");
}

export function SearchButton() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 rounded-lg border border-border bg-soft px-2.5 py-1.5 text-sm text-foreground/60 hover:bg-soft-strong hover:text-foreground"
        aria-label={t("search")}
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <span className="hidden md:inline">{t("search")}</span>
        <kbd className="hidden rounded border border-border px-1 font-mono text-[10px] md:inline">Ctrl K</kbd>
      </button>
      <Modal
        open={open}
        onOpenChange={setOpen}
        title={t("searchAria")}
        showTitle={false}
        overlayClassName="bg-black/50 backdrop-blur-sm"
        className="pop-in top-[12vh] left-1/2 w-[calc(100%-2rem)] max-w-xl min-w-0 -translate-x-1/2 overflow-hidden rounded-2xl border border-border bg-panel shadow-2xl"
      >
        {open && <SearchDialog onClose={() => setOpen(false)} />}
      </Modal>
    </>
  );
}

function SearchDialog({ onClose }: { onClose: () => void }) {
  const { t, locale } = useI18n();
  const router = useRouter();
  const [index, setIndex] = useState<SearchEntry[] | null>(null);
  const [query, setQuery] = useState("");
  const [sel, setSel] = useState(0);

  useEffect(() => {
    loadIndex(locale).then(setIndex);
  }, [locale]);

  const results = useMemo(() => (index ? search(index, query) : []), [index, query]);

  const go = (e: SearchEntry) => {
    onClose();
    router.push(e.href);
  };

  return (
    <>
        <div className="flex items-center gap-3 border-b border-border px-4">
          <svg viewBox="0 0 24 24" className="h-5 w-5 text-foreground/40" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            value={query}
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls="search-results"
            aria-activedescendant={results[sel] ? `search-result-${sel}` : undefined}
            onChange={(e) => {
              setQuery(e.target.value);
              setSel(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setSel((s) => Math.min(results.length - 1, s + 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setSel((s) => Math.max(0, s - 1));
              } else if (e.key === "Enter" && results[sel]) go(results[sel]);
            }}
            placeholder={t("searchPlaceholder")}
            className="w-full min-w-0 bg-transparent py-4 text-base outline-none placeholder:text-foreground/40"
          />
          <kbd className="rounded border border-border px-1.5 font-mono text-[10px] text-foreground/50">Esc</kbd>
        </div>
        <ul id="search-results" role="listbox" aria-label={t("searchAria")} className="max-h-[60vh] overflow-y-auto p-2">
          {!index && <li className="px-3 py-6 text-center text-sm text-foreground/50">{t("searchLoading")}</li>}
          {index && query && results.length === 0 && (
            <li className="px-3 py-6 text-center text-sm text-foreground/50">{t("searchNone", { q: query })}</li>
          )}
          {index && !query && (
            <li className="px-3 py-6 text-center text-sm text-foreground/50">{t("searchHint")}</li>
          )}
          {results.map((r, i) => (
            <li key={r.href + i} id={`search-result-${i}`} role="option" aria-selected={i === sel}>
              <button
                tabIndex={-1}
                onClick={() => go(r)}
                onMouseEnter={() => setSel(i)}
                className={`w-full rounded-xl px-3 py-2.5 text-left ${i === sel ? "bg-accent/15" : ""}`}
              >
                <div className="flex items-center gap-2 text-sm">
                  <span
                    className={`rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase ${
                      r.kind === "term" ? "bg-emerald-500/15 text-emerald-300" : "bg-accent/15 text-accent"
                    }`}
                  >
                    {r.kind === "term" ? t("kindTerm") : t("kindLesson")}
                  </span>
                  <span className="font-medium">{r.title}</span>
                  {r.heading && <span className="truncate text-foreground/50">› {r.heading}</span>}
                </div>
                <p className="mt-1 line-clamp-2 text-xs text-foreground/60">{snippet(r.text, query)}</p>
              </button>
            </li>
          ))}
        </ul>
    </>
  );
}
