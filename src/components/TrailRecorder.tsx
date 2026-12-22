"use client";

import { useEffect } from "react";
import { getTrail, pageTop, setTrail, takeRestore, type Trail } from "@/lib/trail";

/** Lesson pages: /en/lessons/<slug>. Links between lessons do not leave a trail. */
const isLesson = (path: string) => /^\/(en|ro)\/lessons\/[^/]+$/.test(path);

/**
 * On a lesson or on the formula sheet: remembers where the reader was when they follow a link to another
 * page, and brings them back to that spot when they return through the way-back bar or the Course link.
 */
export function TrailRecorder({ kind, title, n }: { kind: Trail["kind"]; title: string; n?: number }) {
  useEffect(() => {
    const path = window.location.pathname;

    // Coming back: scroll to the element the reader was at, plus the distance they had scrolled below it.
    const restore = takeRestore();
    const trail = getTrail();
    if (trail?.path === path) setTrail(null);
    if (restore?.path === path) {
      let tries = 0;
      const go = () => {
        const el = restore.anchor ? document.getElementById(restore.anchor) : null;
        if (!el && restore.anchor && tries++ < 20) return void setTimeout(go, 100);
        window.scrollTo({ top: Math.max(0, (el ? pageTop(el) : 0) + restore.offset), behavior: "instant" });
      };
      requestAnimationFrame(go);
      // Pictures and demos above the spot can still change height while they load: aim again once.
      setTimeout(go, 700);
    }

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname === path) return;
      if (kind === "lesson" && (isLesson(url.pathname) || /^\/(en|ro)\/lessons\/?$/.test(url.pathname))) return;

      // The spot: the card the link is in, or else the last heading above the top of the screen.
      // In a lesson the label is the section the link sits in, the last h2 above the link.
      let anchor = a.closest<HTMLElement>("[data-trail-anchor][id]");
      let sub = anchor?.dataset.trailLabel;
      if (kind === "lesson") {
        let head: HTMLElement | null = null;
        let section: HTMLElement | null = null;
        const linkTop = a.getBoundingClientRect().top;
        for (const h of Array.from(document.querySelectorAll<HTMLElement>("article h2[id], article h3[id]"))) {
          const top = h.getBoundingClientRect().top;
          if (top <= 140) head = h;
          if (top <= linkTop && h.tagName === "H2") section = h;
        }
        anchor ??= head;
        sub = section?.textContent ?? head?.textContent ?? undefined;
      }
      // On the formula sheet the card's name is the place to go back to.
      const label = sub?.trim() || undefined;
      setTrail({
        kind,
        path,
        anchor: anchor?.id,
        offset: anchor ? Math.round(window.scrollY - pageTop(anchor)) : Math.round(window.scrollY),
        title: kind === "formula" ? (label ?? title) : title,
        n,
        sub: kind === "formula" ? undefined : label,
      });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [kind, title, n]);
  return null;
}
