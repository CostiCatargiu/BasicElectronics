"use client";

import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/i18n/client";

type Heading = { id: string; text: string };
type Chapter = Heading & { subs: Heading[] };

/**
 * "On this page": the lesson's sections (h2) as numbered chapters, with the subsections (h3) of the chapter
 * on screen opened under it. A bar shows how far through the lesson the reader is.
 */
export function OnThisPage({ lessonNo }: { lessonNo?: number }) {
  const { t } = useI18n();
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [active, setActive] = useState({ h2: "", h3: "" });
  const [progress, setProgress] = useState(0);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("article h2[id], article h3[id]"));
    const list: Chapter[] = [];
    for (const el of els) {
      const h = { id: el.id, text: el.textContent ?? "" };
      if (el.tagName === "H2") list.push({ ...h, subs: [] });
      else if (list.length) list[list.length - 1].subs.push(h);
    }
    // Reading the DOM is the only way to get headings that MDX rendered on the server.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setChapters(list);
    const article = document.querySelector<HTMLElement>("article");
    const onScroll = () => {
      let h2 = "";
      let h3 = "";
      for (const el of els) {
        if (el.getBoundingClientRect().top >= 140) break;
        if (el.tagName === "H2") {
          h2 = el.id;
          h3 = "";
        } else h3 = el.id;
      }
      setActive({ h2: h2 || list[0]?.id || "", h3 });
      if (article) {
        const r = article.getBoundingClientRect();
        setProgress(Math.max(0, Math.min(1, (140 - r.top) / Math.max(1, r.height - window.innerHeight * 0.6))));
      }
    };
    const first = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(first);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Keep the active chapter visible inside the column's own scroll area.
  useEffect(() => {
    const link = navRef.current?.querySelector<HTMLElement>("[data-on]");
    const box = navRef.current?.closest<HTMLElement>("aside");
    if (!link || !box) return;
    const l = link.getBoundingClientRect();
    const b = box.getBoundingClientRect();
    if (l.top < b.top + 60 || l.bottom > b.bottom - 60) box.scrollBy({ top: l.top - b.top - b.height / 3, behavior: "smooth" });
  }, [active.h2]);

  if (!chapters.length) return null;
  const index = Math.max(0, chapters.findIndex((c) => c.id === active.h2));

  return (
    <nav ref={navRef} aria-label={t("onThisPage")} className="text-sm">
      <div className="mb-3 rounded-xl border border-border bg-panel/60 p-2.5">
        <p className="text-[10px] font-semibold tracking-wider text-foreground/50 uppercase">{t("onThisPage")}</p>
        <p className="mt-0.5 text-[12px] text-foreground/70">{t("navSectionOf", { n: index + 1, total: chapters.length })}</p>
        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-foreground/10" role="progressbar" aria-label={t("navProgress")} aria-valuenow={Math.round(progress * 100)}>
          <div className="h-full rounded-full bg-accent-2 transition-[width] duration-200" style={{ width: `${Math.round(progress * 100)}%` }} />
        </div>
      </div>
      <ol className="space-y-0.5">
        {chapters.map((c, ci) => {
          const on = c.id === active.h2;
          const done = ci < index;
          return (
            <li key={c.id}>
              <a
                href={`#${c.id}`}
                data-on={on ? "" : undefined}
                className={`flex items-start gap-2 rounded-lg px-2 py-1.5 transition ${
                  on ? "bg-accent/15 font-semibold text-foreground" : done ? "text-foreground/45 hover:bg-soft hover:text-foreground" : "text-foreground/70 hover:bg-soft hover:text-foreground"
                }`}
              >
                <span
                  className={`mt-px shrink-0 rounded-md px-1 py-px font-mono text-[10.5px] font-bold tabular-nums ${
                    on ? "bg-accent text-white" : done ? "bg-accent-2/15 text-accent-2" : "bg-foreground/10 text-foreground/60"
                  }`}
                >
                  {lessonNo ? `${lessonNo}.${ci + 1}` : ci + 1}
                </span>
                <span className="min-w-0 flex-1 text-[13px] leading-snug">{c.text}</span>
                {!on && c.subs.length > 0 && <span className="mt-0.5 text-[10px] text-foreground/35">{c.subs.length}</span>}
              </a>
              {on && c.subs.length > 0 && (
                <ul className="mt-0.5 mb-1 ml-[1.15rem] space-y-px border-l border-border pl-2">
                  {c.subs.map((s) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className={`-ml-[calc(0.5rem+1px)] block border-l-2 py-1 pr-1 pl-2.5 text-[12.5px] leading-snug transition ${
                          s.id === active.h3 ? "border-accent-2 text-foreground" : "border-transparent text-foreground/55 hover:text-foreground"
                        }`}
                      >
                        {s.text}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ol>
      <a href="#" onClick={(e) => (e.preventDefault(), window.scrollTo({ top: 0, behavior: "smooth" }))} className="mt-3 block px-2 text-[12px] text-foreground/50 hover:text-accent-2">
        ↑ {t("navBackTop")}
      </a>
    </nav>
  );
}
