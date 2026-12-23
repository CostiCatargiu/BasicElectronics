import { selectionGuide } from "@/content/component-details";
import type { Locale } from "@/i18n/config";
import type { Defs } from "@/lib/notation";
import type { NotationTexts } from "./ComponentDetailTabs";
import { Notation, NotationList } from "./Notation";
import { Sub } from "./Sub";

type Texts = { title: string; derating: string; colPart: string; colQuantity: string; colRule: string; example: string };

/** The general guide "How to choose a real component", above the component cards. Folded by default. */
export function SelectionGuide({ locale, t, defs, notation }: { locale: Locale; t: Texts; defs: Defs; notation: NotationTexts }) {
  const g = selectionGuide;
  const texts = [g.intro, ...g.topics.flatMap((x) => [x.title, x.text, ...x.points, ...(x.example ? [x.example] : [])]), ...g.derating.flatMap((r) => [r.part, r.quantity, r.rule]), g.deratingNote].map((x) => x[locale]);
  return (
    <Notation defs={defs} ro={locale === "ro"}>
    <details id="choosing" className="group mt-6 scroll-mt-16 rounded-2xl border border-border bg-panel/60">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3">
        <span>
          <span className="block text-base font-semibold">🧭 {t.title}</span>
          <span className="mt-0.5 block text-xs text-foreground/55">{g.topics.map((x) => x.title[locale]).join(" · ")}</span>
        </span>
        <span className="text-foreground/50 transition group-open:rotate-90">›</span>
      </summary>
      <div className="border-t border-border p-4 sm:p-5">
        <p className="max-w-4xl text-foreground/80">{g.intro[locale]}</p>
        <ol className="mt-4 grid gap-3 lg:grid-cols-2 2xl:grid-cols-3">
          {g.topics.map((x, i) => (
            <li key={x.id} id={`choosing-${x.id}`} className="flex flex-col rounded-xl border border-border bg-background/40 p-4">
              <p className="flex items-center gap-2 font-semibold">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-white">{i + 1}</span>
                <span aria-hidden>{x.icon}</span>
                {x.title[locale]}
              </p>
              <p className="mt-2 text-sm text-foreground/80">
                <Sub text={x.text[locale]} />
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-foreground/75">
                {x.points.map((p) => (
                  <li key={p.en}>
                    <Sub text={p[locale]} />
                  </li>
                ))}
              </ul>
              {x.example && (
                <p className="mt-3 rounded-lg border-l-4 border-amber-400/70 bg-amber-400/5 px-3 py-2 text-sm text-foreground/80">
                  <span className="font-semibold">{t.example}: </span>
                  <Sub text={x.example[locale]} />
                </p>
              )}
            </li>
          ))}
        </ol>
        <h3 className="mt-6 mb-2 font-semibold">🛡️ {t.derating}</h3>
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="border-b border-border bg-soft text-left text-[11px] tracking-wider text-foreground/50 uppercase">
                <th className="px-3 py-2 font-semibold">{t.colPart}</th>
                <th className="px-3 py-2 font-semibold">{t.colQuantity}</th>
                <th className="px-3 py-2 font-semibold">{t.colRule}</th>
              </tr>
            </thead>
            <tbody>
              {g.derating.map((r) => (
                <tr key={r.part.en} className="border-b border-border/50 last:border-0">
                  <td className="px-3 py-1.5 font-medium">{r.part[locale]}</td>
                  <td className="px-3 py-1.5 text-foreground/75">{r.quantity[locale]}</td>
                  <td className="px-3 py-1.5 text-foreground/80">
                    <Sub text={r.rule[locale]} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-foreground/55">{g.deratingNote[locale]}</p>
        <div className="mt-5">
          <NotationList t={notation} texts={texts} />
        </div>
      </div>
    </details>
    </Notation>
  );
}
