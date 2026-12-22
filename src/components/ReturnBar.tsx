"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n } from "@/i18n/client";
import { setRestore, setTrail, trailHref, useTrail } from "@/lib/trail";

/**
 * "Back to lesson 5 · Worked problems": shown on any other page after the reader left a lesson or a
 * formula card through a link, until they go back or close it.
 */
export function ReturnBar() {
  const { t } = useI18n();
  const pathname = usePathname();
  const trail = useTrail();
  const movedOn = !!trail && trail.kind === "lesson" && pathname !== trail.path && /^\/(en|ro)\/lessons\/[^/]+$/.test(pathname);

  // Opening another lesson means the reader moved on: forget the old spot.
  useEffect(() => {
    if (movedOn) setTrail(null);
  }, [movedOn]);

  if (!trail || pathname === trail.path || movedOn) return null;
  const where = trail.kind === "lesson" ? t("trailLesson", { n: trail.n ?? "", title: trail.title }) : t("trailFormula", { title: trail.title });

  return (
    <div id="return-bar" className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-3" data-hide-in-slides>
      <div className="pointer-events-auto flex max-w-[min(46rem,100%)] items-center gap-1 rounded-full border border-accent/50 bg-panel/95 py-1 pr-1 pl-1 shadow-lg shadow-black/30 backdrop-blur">
        <Link
          href={trailHref(trail)}
          onClick={() => setRestore(trail)}
          className="flex min-w-0 items-center gap-2 rounded-full bg-accent px-3.5 py-1.5 text-sm font-semibold text-white hover:brightness-110"
        >
          <span aria-hidden>←</span>
          <span className="shrink-0">{t("trailBack")}</span>
          <span className="min-w-0 truncate font-normal opacity-90">
            {where}
            {trail.sub && ` · ${trail.sub}`}
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setTrail(null)}
          className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-foreground/60 hover:bg-soft-strong hover:text-foreground"
          aria-label={t("trailDismiss")}
          title={t("trailDismiss")}
        >
          ✕
        </button>
      </div>
    </div>
  );
}
