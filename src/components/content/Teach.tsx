import { Children, isValidElement, type ReactNode } from "react";
import katex from "katex";
import { getT } from "@/i18n/server";
import { slug } from "github-slugger";
import { formulaAnchor } from "@/lib/mathHtml";

// Building blocks that give every lesson the same shape: what you need before, the route through the
// lesson, the key formulas as cards, worked problems with given, find, solution and check, and the
// mistakes to avoid. They are server components, so they cost nothing in the browser.

/** Text with inline math between dollar signs, as in MDX: "$v_C$ after 2 ms". */
function MathText({ text }: { text: string }) {
  const parts = text.split(/\$([^$]+)\$/);
  if (parts.length === 1) return <>{text}</>;
  return (
    <>
      {parts.map((p, i) => (i % 2 ? <span key={i} dangerouslySetInnerHTML={{ __html: katex.renderToString(p, { throwOnError: false }) }} /> : p))}
    </>
  );
}

/** A symbol in a legend: always typeset as math, so τ, subscripts and primes look as in the formula. */
function Sym({ s }: { s: string }) {
  const tex = s.startsWith("$") ? s.replace(/^\$|\$$/g, "") : s;
  return <span dangerouslySetInnerHTML={{ __html: katex.renderToString(tex, { throwOnError: false }) }} />;
}

/**
 * The start of a lesson: what the reader should already know, and the route through the lesson.
 * <LessonMap recap={["Ohm's law: V = I · R", …]}><Stage icon="🔌" title="What a capacitor does">One line</Stage>…</LessonMap>
 */
export async function LessonMap({ recap, children }: { recap?: string[]; children: ReactNode }) {
  const { t } = await getT();
  const stages = Children.toArray(children).filter(isValidElement) as React.ReactElement<{ icon?: string; title: string; children?: ReactNode }>[];
  return (
    <section data-wide className="not-prose my-5 overflow-hidden rounded-2xl border border-border bg-panel/70">
      <div className="grid lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)]">
        {recap && recap.length > 0 && (
          <div className="border-b border-border bg-amber-400/5 p-4 lg:border-r lg:border-b-0">
            <p className="mb-2 flex items-center gap-2 text-[11px] font-bold tracking-wider text-amber-300 uppercase">
              <span aria-hidden>🧰</span> {t("teachRecap")}
            </p>
            <ul className="space-y-1.5 text-[13px] text-foreground/80">
              {recap.map((r) => (
                <li key={r} className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400/80" aria-hidden />
                  <span>
                    <MathText text={r} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="p-4">
          <p className="mb-3 flex items-center gap-2 text-[11px] font-bold tracking-wider text-accent-2 uppercase">
            <span aria-hidden>🗺️</span> {t("teachRoute")}
          </p>
          <ol className="grid gap-2 sm:grid-cols-2 xl:grid-cols-[repeat(auto-fit,minmax(10.5rem,1fr))]">
            {stages.map((s, i) => (
              <li key={i} className="relative flex gap-2.5 rounded-xl border border-border bg-background/40 p-2.5">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-accent/15 text-base" aria-hidden>
                  {s.props.icon ?? i + 1}
                </span>
                <span className="min-w-0">
                  <span className="block text-[10px] font-bold text-foreground/45">{t("teachStage", { n: i + 1 })}</span>
                  <span className="block text-[13px] leading-tight font-semibold">{s.props.title}</span>
                  {s.props.children && <span className="mt-0.5 block text-[12px] leading-snug text-foreground/65">{s.props.children}</span>}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** One stop on the route of a <LessonMap>. */
export function Stage({ children }: { icon?: string; title: string; children?: ReactNode }) {
  return <>{children}</>;
}

/**
 * A key formula on a card: the formula large, what each symbol means with its unit, and when it holds.
 * <Formula title="Time constant" tex="\tau = R \cdot C" symbols={[["τ", "time constant", "s"], …]}>When it applies</Formula>
 * `tex` is KaTeX in display style. In an MDX attribute in double quotes a backslash is written once.
 */
export async function Formula({
  title,
  tex,
  symbols,
  children,
}: {
  title: string;
  tex: string;
  symbols?: [string, string, string?][];
  /** What the formula states, for the formula sheet (the lesson text around the card already says it). */
  def?: string;
  /** Whether `def` defines a quantity ("def") or explains a relation ("explain"); the formula sheet labels it. */
  kind?: "def" | "explain";
  children?: ReactNode;
}) {
  const { t } = await getT();
  const html = katex.renderToString(tex, { displayMode: true, throwOnError: false });
  return (
    <figure id={formulaAnchor(title)} data-trail-anchor data-wide className="@container not-prose my-4 scroll-mt-20 overflow-hidden rounded-2xl border border-violet-400/40 bg-gradient-to-br from-violet-400/10 via-panel/60 to-accent-2/5">
      <figcaption className="flex items-center gap-2 border-b border-violet-400/25 px-4 py-1.5 text-[13px] font-semibold">
        <span className="grid h-6 w-6 place-items-center rounded-md bg-violet-400/20 text-violet-300" aria-hidden>
          ∑
        </span>
        <span className="text-[10px] font-bold tracking-wider text-violet-300 uppercase">{t("teachFormula")}</span>
        <span>{title}</span>
      </figcaption>
      {/* The legend goes beside the formula only when the card is wide; in a half column it goes below. */}
      <div className={`grid gap-x-6 px-4 py-2 ${symbols?.length ? "@3xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]" : ""}`}>
        <div className="flex items-center justify-center overflow-x-auto py-1 text-[1.1rem]" dangerouslySetInnerHTML={{ __html: html }} />
        {symbols && symbols.length > 0 && (
          <dl className="grid grid-cols-[auto_minmax(0,1fr)_auto] content-center gap-x-3 gap-y-0.5 border-t border-violet-400/20 pt-2 text-[13px] @3xl:border-t-0 @3xl:border-l @3xl:pt-0 @3xl:pl-5">
            {symbols.map(([sym, meaning, unit]) => (
              <div key={sym} className="contents">
                <dt className="font-bold text-violet-300">
                  <Sym s={sym} />
                </dt>
                <dd className="text-foreground/80">
                  <MathText text={meaning} />
                </dd>
                <dd className="text-right font-mono text-foreground/55">{unit ?? ""}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
      {children && <div className="border-t border-violet-400/20 bg-background/30 px-4 py-2 text-[13px] text-foreground/75 [&_p]:my-0">{children}</div>}
    </figure>
  );
}

/**
 * A worked problem, laid out the way it is solved on paper:
 * <Problem title="A 10 s timer" level={1} given={["V = 9 V", …]} find={["R"]}>
 *   <Step title="…">…</Step>…
 *   <Answer>R = 91 kΩ</Answer>
 * </Problem>
 * The steps are shown together (unlike <Steps>, which reveals them one at a time). `level` is 1 (easy) to 3.
 */
export async function Problem({ title, level = 1, given, find, children }: { title: string; level?: 1 | 2 | 3; given?: string[]; find?: string[]; children: ReactNode }) {
  const { t } = await getT();
  const all = Children.toArray(children).filter(isValidElement) as React.ReactElement<{ title?: string; children?: ReactNode }>[];
  const answer = all.find((c) => c.type === Answer);
  const steps = all.filter((c) => c !== answer);
  // On a wide page the data sits in a narrow column on the left and the steps flow in two columns,
  // so a problem takes about half the height it would as one long list.
  return (
    <section id={`problem-${slug(title)}`} data-trail-anchor data-wide className="@container not-prose my-4 scroll-mt-20 overflow-hidden rounded-2xl border border-border bg-panel/70">
      <header className="flex flex-wrap items-center gap-2 border-b border-border bg-accent/5 px-4 py-1.5">
        <span className="rounded-md bg-accent/20 px-2 py-0.5 text-[10px] font-bold tracking-wider text-accent uppercase">{t("teachProblem")}</span>
        <h4 className="font-semibold">{title}</h4>
        <span className="ml-auto flex items-center gap-1 text-[11px] text-foreground/55" title={t("teachLevel")}>
          {[1, 2, 3].map((k) => (
            <span key={k} className={`h-2 w-2 rounded-full ${k <= level ? "bg-amber-400" : "bg-foreground/15"}`} aria-hidden />
          ))}
          <span className="ml-1">{t(level === 1 ? "teachEasy" : level === 2 ? "teachMedium" : "teachHard")}</span>
        </span>
      </header>
      <div className="grid @3xl:grid-cols-[15rem_minmax(0,1fr)]">
        {(given?.length || find?.length) && (
          <div className="grid content-start gap-px border-b border-border bg-border @md:grid-cols-2 @3xl:grid-cols-1 @3xl:border-r @3xl:border-b-0">
            {given && given.length > 0 && <DataList label={t("teachGiven")} items={given} color="#22d3ee" />}
            {find && find.length > 0 && <DataList label={t("teachFind")} items={find} color="#f472b6" />}
          </div>
        )}
        <ol className="gap-x-6 px-4 py-2.5 @3xl:columns-2">
          {steps.map((s, i) => (
            <li key={i} className="mb-2 flex break-inside-avoid gap-2.5 last:mb-0">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent/20 text-[11px] font-bold text-accent">{i + 1}</span>
              <div className="prose prose-sm min-w-0 flex-1 leading-snug dark:prose-invert prose-p:my-0.5 prose-a:text-accent-2 prose-code:before:content-none prose-code:after:content-none">
                {s.props.title && <p className="!mt-0 font-semibold">{s.props.title}</p>}
                {s.props.children}
              </div>
            </li>
          ))}
        </ol>
      </div>
      {answer && (
        <div className="flex items-start gap-3 border-t border-emerald-400/30 bg-emerald-400/10 px-4 py-2">
          <span className="mt-0.5 rounded-md bg-emerald-400/25 px-2 py-0.5 text-[10px] font-bold tracking-wider text-emerald-300 uppercase">{t("teachAnswer")}</span>
          <div className="prose prose-sm min-w-0 flex-1 font-medium dark:prose-invert prose-p:my-0 [&_a]:text-accent-2 [&_a]:underline">{answer.props.children}</div>
        </div>
      )}
    </section>
  );
}

function DataList({ label, items, color }: { label: string; items: string[]; color: string }) {
  return (
    <div className="bg-panel px-4 py-2">
      <p className="mb-1 text-[10px] font-bold tracking-wider uppercase" style={{ color }}>
        {label}
      </p>
      <ul className="flex flex-wrap gap-1">
        {items.map((g) => (
          <li key={g} className="rounded-md px-2 py-0.5 text-[13px]" style={{ background: `${color}1c` }}>
            <MathText text={g} />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The final result of a <Problem>, shown in a green band under the steps. */
export function Answer({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

/**
 * Typical mistakes as cards: what people do wrong, and what to do instead.
 * <Mistakes><Mistake wrong="Calling the capacitor charged after one τ">It is at 63 %; wait 5τ.</Mistake>…</Mistakes>
 */
export async function Mistakes({ children }: { children: ReactNode }) {
  const { t } = await getT();
  return (
    <section data-wide className="@container not-prose my-4 rounded-2xl border border-red-400/30 bg-red-400/5 p-3">
      <p className="mb-2 flex items-center gap-2 px-1 text-[11px] font-bold tracking-wider text-red-300 uppercase">
        <span aria-hidden>🚫</span> {t("teachMistakes")}
      </p>
      <div className="grid gap-2 @xl:grid-cols-2 @5xl:grid-cols-3">{children}</div>
    </section>
  );
}

export async function Mistake({ wrong, children }: { wrong: string; children: ReactNode }) {
  const { t } = await getT();
  return (
    <div className="rounded-xl border border-border bg-background/50 px-3 py-2 text-[13px]">
      <p className="flex gap-2 font-semibold text-red-300">
        <span aria-hidden>✗</span>
        <span>{wrong}</span>
      </p>
      <div className="mt-1 flex gap-2 leading-snug text-foreground/80 [&_p]:my-0">
        <span className="font-semibold text-emerald-300" aria-label={t("teachInstead")}>
          ✓
        </span>
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
