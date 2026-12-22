"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Lesson, Module } from "@/content/lessons";
import type { OutlineSection } from "@/lib/lessonOutline";
import { useI18n } from "@/i18n/client";
import { LessonCheck } from "./progress";

type Props = {
  modules: Module[];
  lessons: Lesson[];
  outline: Record<string, OutlineSection[]>;
  current?: string;
};

/**
 * Course outline, two levels: modules (chapters) and their lessons. The module of the current lesson starts
 * open, the others are closed. The sections of the current lesson are on the right of the page ("On this
 * page"); on screens without that column they show here, under the current lesson.
 */
export function CourseNav({ modules, lessons, outline, current }: Props) {
  const { t, href } = useI18n();
  const currentModule = lessons.find((l) => l.slug === current)?.module;
  const [open, setOpen] = useState<Set<string>>(() => new Set(currentModule ? [currentModule] : modules.map((m) => m.id)));
  const [active, setActive] = useState("");
  const navRef = useRef<HTMLElement>(null);
  const sections = current ? (outline[current] ?? []) : [];

  // The section of the current lesson that is on screen.
  useEffect(() => {
    if (!current) return;
    const els = (outline[current] ?? []).map((s) => document.getElementById(s.id)).filter((e): e is HTMLElement => e !== null);
    if (!els.length) return;
    const onScroll = () => {
      let id = "";
      for (const el of els) if (el.getBoundingClientRect().top < 140) id = el.id;
      setActive(id);
    };
    const first = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(first);
      window.removeEventListener("scroll", onScroll);
    };
  }, [current, outline]);

  // Bring the current lesson into view inside the sidebar's own scroll area when the page opens.
  useEffect(() => {
    const link = navRef.current?.querySelector<HTMLElement>('[aria-current="page"]');
    const box = navRef.current?.closest<HTMLElement>("[data-sidebar-scroll]");
    if (!link || !box) return;
    const l = link.getBoundingClientRect();
    const b = box.getBoundingClientRect();
    if (l.top < b.top || l.bottom > b.bottom) box.scrollTop += l.top - b.top - b.height / 3;
  }, []);

  const toggle = (id: string) =>
    setOpen((s) => {
      const next = new Set(s);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  const activeIndex = sections.findIndex((s) => s.id === active);

  return (
    <nav ref={navRef} aria-label={t("courseNavAria")} className="space-y-1.5 text-sm">
      {modules.map((m, mi) => {
        const items = lessons.filter((l) => l.module === m.id);
        const isOpen = open.has(m.id);
        const here = m.id === currentModule;
        return (
          <section key={m.id} className={`overflow-hidden rounded-xl border transition ${here ? "border-border bg-panel/70" : "border-transparent"}`}>
            <button
              type="button"
              onClick={() => toggle(m.id)}
              aria-expanded={isOpen}
              className="flex w-full items-center gap-2.5 px-2 py-2 text-left transition hover:bg-soft"
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-base" style={{ background: `${m.color}26` }} aria-hidden>
                {m.icon}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[10px] font-semibold tracking-wider uppercase" style={{ color: m.color }}>
                  {t("moduleN", { n: mi + 1 })} · {t("navLessons", { n: items.length })}
                </span>
                <span className={`block text-[13px] leading-tight font-semibold ${here ? "text-foreground" : "text-foreground/80"}`}>{m.title}</span>
              </span>
              <Chevron open={isOpen} />
            </button>
            {isOpen && (
              <ol className="mx-2 mb-2 ml-[1.35rem] space-y-0.5 border-l-2 pl-2" style={{ borderColor: `${m.color}55` }}>
                {items.map((l) => {
                  const isCurrent = l.slug === current;
                  return (
                    <li key={l.slug}>
                      <Link
                        href={href(`/lessons/${l.slug}`)}
                        aria-current={isCurrent ? "page" : undefined}
                        className={`-ml-[calc(0.5rem+2px)] flex items-start gap-2 rounded-r-lg border-l-2 py-1.5 pr-1.5 pl-2 transition ${
                          isCurrent ? "bg-accent/15 font-semibold text-foreground" : "border-transparent text-foreground/70 hover:bg-soft hover:text-foreground"
                        }`}
                        style={isCurrent ? { borderColor: m.color } : undefined}
                      >
                        <span className="mt-0.5 flex">
                          <LessonCheck slug={l.slug} />
                        </span>
                        <span className="mt-px w-5 shrink-0 text-right text-[11px] text-foreground/40 tabular-nums">{l.week}</span>
                        <span className="line-clamp-2 min-w-0 flex-1 text-[13px] leading-snug" title={l.title}>
                          {l.title}
                        </span>
                      </Link>
                      {isCurrent && sections.length > 0 && (
                        <div className="mt-1 mb-1.5 ml-2 xl:hidden">
                          {/* where you are in the lesson, and its sections (the right column holds them on wide screens) */}
                          <p className="mb-1 pl-2 text-[11px] text-foreground/50">
                            {t("navSectionOf", { n: Math.max(1, activeIndex + 1), total: sections.length })}
                          </p>
                          <ol className="space-y-px">
                            {sections.map((s, si) => (
                              <li key={s.id}>
                                <a
                                  href={`#${s.id}`}
                                  className={`flex gap-2 rounded-md px-2 py-1 text-[12.5px] leading-snug ${
                                    active === s.id ? "bg-accent/15 font-medium text-foreground" : "text-foreground/60 hover:bg-soft hover:text-foreground"
                                  }`}
                                >
                                  <span className="w-7 shrink-0 text-[11px] text-foreground/40 tabular-nums">
                                    {l.week}.{si + 1}
                                  </span>
                                  <span className="min-w-0">{s.title}</span>
                                </a>
                              </li>
                            ))}
                          </ol>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ol>
            )}
          </section>
        );
      })}
    </nav>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 16 16" className={`h-3.5 w-3.5 shrink-0 text-foreground/45 transition-transform ${open ? "rotate-90" : ""}`} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M6 4l4 4-4 4" />
    </svg>
  );
}
