import type { ReactNode } from "react";
import { getTerm } from "@/content/glossary";
import { getLocale } from "@/i18n/server";

/** A glossary word with a hover/focus definition: <Term id="current">current</Term> */
export async function Term({ id, children }: { id: string; children?: ReactNode }) {
  const locale = await getLocale();
  const t = getTerm(id, locale);
  if (!t) return <>{children}</>;
  return (
    <span className="group/term relative inline-block">
      <a
        href={`/${locale}/glossary#${t.id}`}
        className="cursor-help !text-inherit !no-underline decoration-accent-2/70 decoration-dotted underline-offset-4 [text-decoration-line:underline]"
      >
        {children ?? t.term}
      </a>
      <span
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-2 hidden w-[min(18rem,80vw)] -translate-x-1/2 rounded-xl border border-border bg-panel p-3 text-left text-sm leading-snug font-normal text-foreground/90 shadow-xl shadow-black/30 group-focus-within/term:block group-hover/term:block"
      >
        <span className="mb-1 block font-semibold text-accent-2">{t.term}</span>
        {t.definition}
      </span>
    </span>
  );
}
