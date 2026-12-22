import type { ReactNode } from "react";
import { getT } from "@/i18n/server";

const SECTOR_COLORS: Record<string, string> = {
  automotive: "#60a5fa",
  auto: "#60a5fa",
  transport: "#60a5fa",
  healthcare: "#f472b6",
  sănătate: "#f472b6",
  medicine: "#f472b6",
  manufacturing: "#fbbf24",
  industry: "#fbbf24",
  industrie: "#fbbf24",
  energy: "#fbbf24",
  energie: "#fbbf24",
  telecom: "#22d3ee",
  telecomunicații: "#22d3ee",
  consumer: "#a78bfa",
  consum: "#a78bfa",
  science: "#34d399",
  știință: "#34d399",
  safety: "#f87171",
  siguranță: "#f87171",
};

function sectorColor(sector: string) {
  const key = sector.toLowerCase().split(/[\s,/]+/)[0];
  return SECTOR_COLORS[key] ?? "#7c5cff";
}

/**
 * "Where this is used": a wide band of real applications of the lesson's idea.
 * <UseCases title="Where you meet this">
 *   <UseCase sector="Automotive" icon="🚗" title="Dashboard lights" realtime impact="Decides within a fraction of a second">Text</UseCase>
 * </UseCases>
 */
export async function UseCases({ title, intro, children }: { title?: string; intro?: ReactNode; children: ReactNode }) {
  const { t } = await getT();
  return (
    <section data-wide className="not-prose my-5 overflow-hidden rounded-xl border border-border bg-gradient-to-br from-accent/10 via-panel/70 to-accent-2/10">
      <div className="flex flex-wrap items-end justify-between gap-2 border-b border-border px-4 py-2.5">
        <div>
          <p className="text-[11px] font-bold tracking-wider text-accent-2 uppercase">{t("inTheRealWorld")}</p>
          <p className="text-base font-semibold">{title ?? t("whereUsed")}</p>
        </div>
        {intro && <p className="max-w-xl text-sm text-foreground/70">{intro}</p>}
      </div>
      <div className="grid gap-2 p-2.5 sm:grid-cols-2 xl:grid-cols-3">{children}</div>
    </section>
  );
}

export async function UseCase({
  sector,
  icon,
  title,
  impact,
  realtime,
  children,
}: {
  sector: string;
  icon?: string;
  title: string;
  /** One short line on why it matters. Qualitative unless the number is certain. */
  impact?: ReactNode;
  /** Shows a "real time" badge: the decision must be made while the event happens. */
  realtime?: boolean;
  children?: ReactNode;
}) {
  const { t } = await getT();
  const color = sectorColor(sector);
  return (
    <article className="flex flex-col rounded-xl border border-border bg-background/50 px-3.5 py-3 transition hover:border-accent/50">
      <div className="mb-1 flex items-center gap-2">
        {icon && (
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-base" style={{ background: `${color}22` }} aria-hidden>
            {icon}
          </span>
        )}
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold tracking-wide uppercase" style={{ color }}>
            {sector}
          </p>
          <h4 className="leading-tight font-semibold">{title}</h4>
        </div>
        {realtime && (
          <span className="shrink-0 rounded-full border border-amber-400/50 bg-amber-400/10 px-2 py-0.5 text-[10px] font-bold text-amber-300" title={t("realTimeTitle")}>
            {t("realTime")}
          </span>
        )}
      </div>
      <div className="prose prose-sm max-w-none flex-1 leading-snug text-foreground/75 dark:prose-invert prose-p:my-1 prose-code:before:content-none prose-code:after:content-none">{children}</div>
      {impact && <p className="mt-1.5 border-t border-border pt-1.5 text-xs font-medium text-foreground/85">{impact}</p>}
    </article>
  );
}
