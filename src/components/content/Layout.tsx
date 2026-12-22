import type { ReactNode } from "react";
import { getT } from "@/i18n/server";

/**
 * A grid of small cards, for lists of related ideas, steps or comparisons.
 * <Cards cols={3}><Card title="Box blur" icon="🟦">Markdown…</Card>…</Cards>
 */
export function Cards({ cols = 3, children }: { cols?: 2 | 3 | 4; children: ReactNode }) {
  const grid = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 xl:grid-cols-3", 4: "sm:grid-cols-2 xl:grid-cols-4" }[cols];
  return (
    <div data-wide className={`not-prose my-4 grid gap-2.5 ${grid}`}>
      {children}
    </div>
  );
}

export function Card({ title, icon, children }: { title: string; icon?: string; children?: ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-panel/70 px-3.5 py-3 transition hover:border-accent/50">
      <div className="mb-1 flex items-center gap-2.5">
        {icon && (
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-accent/15 text-base" aria-hidden>
            {icon}
          </span>
        )}
        <h4 className="leading-tight font-semibold">{title}</h4>
      </div>
      <div className="prose prose-sm max-w-none leading-snug text-foreground/75 dark:prose-invert prose-p:my-1 prose-ul:my-1 prose-code:before:content-none prose-code:after:content-none">
        {children}
      </div>
    </div>
  );
}

/**
 * Side-by-side columns, for example text next to a diagram, or two approaches compared.
 * Stacks on small screens. <Columns><Column>…</Column><Column>…</Column></Columns>
 */
export function Columns({ children, align = "start" }: { children: ReactNode; align?: "start" | "center" }) {
  return (
    <div data-wide className={`my-4 grid gap-5 lg:grid-flow-col lg:auto-cols-fr ${align === "center" ? "items-center" : "items-start"}`}>
      {children}
    </div>
  );
}

export function Column({ children }: { children: ReactNode }) {
  return <div className="min-w-0 [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">{children}</div>;
}

/** The lesson summary: a wide box whose bullet list flows into two columns on large screens. */
export async function KeyIdeas({ children }: { children: ReactNode }) {
  const { t } = await getT();
  return (
    <div data-wide className="my-6 rounded-xl border border-emerald-400/30 bg-gradient-to-br from-emerald-400/10 to-accent-2/5 p-4">
      <p className="not-prose mb-3 flex items-center gap-2 text-sm font-semibold tracking-wider text-emerald-300 uppercase">
        <span aria-hidden>💡</span> {t("keyIdeas")}
      </p>
      <div className="key-ideas [&>*:last-child]:mb-0">{children}</div>
    </div>
  );
}

/** Frame for a static diagram: rounded panel with a caption. Use inside diagram components. */
export function DiagramFrame({ caption, children }: { caption?: ReactNode; children: ReactNode }) {
  return (
    <figure data-wide className="not-prose my-5">
      <div className="diagram-frame overflow-x-auto rounded-xl border border-border bg-panel/60 p-3 text-foreground sm:p-4">{children}</div>
      {caption && <figcaption className="mt-2 text-center text-sm text-foreground/60">{caption}</figcaption>}
    </figure>
  );
}
