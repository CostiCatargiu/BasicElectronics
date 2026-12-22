import type { ReactNode } from "react";

/**
 * How a component came to be: a vertical timeline of milestones.
 * <Timeline title="From the Leyden jar to the MLCC"><Milestone year="1745" title="Leyden jar">Markdown</Milestone>…</Timeline>
 */
export function Timeline({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <section data-wide className="not-prose my-5 rounded-xl border border-border bg-panel/60 p-4">
      {title && (
        <p className="mb-3 flex items-center gap-2 text-sm font-semibold tracking-wider text-accent-2 uppercase">
          <span aria-hidden>🕰️</span> {title}
        </p>
      )}
      <ol className="relative grid gap-x-6 gap-y-3 border-l-2 border-accent/30 pl-5 md:grid-cols-2 md:border-l-0 md:pl-0">{children}</ol>
    </section>
  );
}

export function Milestone({ year, title, children }: { year: string; title: string; children?: ReactNode }) {
  return (
    <li className="relative md:border-l-2 md:border-accent/30 md:pl-5">
      <span className="absolute top-1.5 -left-[1.6rem] h-3 w-3 rounded-full border-2 border-accent bg-background md:-left-[0.45rem]" aria-hidden />
      <p className="flex flex-wrap items-baseline gap-x-2">
        <span className="font-mono text-sm font-bold text-accent">{year}</span>
        <span className="font-semibold">{title}</span>
      </p>
      {children && <div className="prose prose-sm mt-0.5 max-w-none text-foreground/75 dark:prose-invert prose-p:my-1">{children}</div>}
    </li>
  );
}
