import type { Metadata } from "next";
import Link from "next/link";
import katex from "katex";
import { componentGroups, components } from "@/content/components";
import { ComponentsBrowser, type CardView, type GroupView } from "@/components/reference/ComponentsBrowser";
import { hasLocale, type L10n, type Locale } from "@/i18n/config";
import { getDictionary, getT } from "@/i18n/server";
import { getLesson, getLessons } from "@/content/lessons";
import { PhotoGallery } from "@/components/content/Photos";
import { componentPhotos, photos } from "@/content/photos";
import { componentDetails, selectionGuide, type ComponentDetail } from "@/content/component-details";
import { componentCircuits } from "@/content/component-circuits";
import { componentKeywords, terminalWords } from "@/content/component-keywords";
import { componentOverviews, type ComponentOverview } from "@/content/component-overview";
import { allDefs, drawingLegend } from "@/content/symbols";
import { define, SUBSCRIPT, texToText, tokens, type Defs } from "@/lib/notation";
import { findLessonHeading } from "@/lib/lessonHeadings";
import { SelectionGuide } from "@/components/reference/SelectionGuide";
import type { DetailView, OverviewView } from "@/components/reference/ComponentDetailTabs";

const overviewView = (id: string, o: ComponentOverview, locale: Locale): OverviewView => ({
  definition: o.definition[locale],
  how: o.how.map((p) => p[locale]),
  types: o.types.map((x) => ({ name: x.name[locale], text: x.text[locale] })),
  uses: o.uses.map((u) => ({ title: u.title[locale], text: u.text[locale], example: u.example?.[locale] })),
  properties: o.properties.map((p) => ({ title: p.title[locale], text: p.text[locale] })),
  watch: o.watch.map((w) => w[locale]),
  keywords: componentKeywords[id][locale],
  terminalWords: terminalWords[id]?.[locale] ?? {},
  terminals: componentCircuits[id].terminals.map((x) => ({ id: x.id, name: x.name[locale], role: x.role[locale] })),
  note: componentCircuits[id].note?.[locale],
  circuit: {
    title: componentCircuits[id].circuit.title[locale],
    text: componentCircuits[id].circuit.text[locale],
    href: componentCircuits[id].circuit.example && `/${locale}/playground?example=${componentCircuits[id].circuit.example}`,
  },
  legend: drawingLegend(id, locale),
});

/** Every text inside a value. */
const strings = (x: unknown): string[] => (typeof x === "string" ? [x] : x && typeof x === "object" ? Object.values(x).flatMap(strings) : []);

/**
 * The definitions of the symbols and abbreviations these texts use, so the page carries only what it needs.
 * A symbol with a subscript and no definition in symbols.ts stops the build.
 */
function usedDefs(id: string | undefined, locale: Locale, texts: string[], formulas: string[] = []): Defs {
  const all = allDefs(locale, id);
  const out: Defs = {};
  const add = (text: string, math: boolean) => {
    for (const k of tokens(text, all, math)) if (k.key) out[k.key] = define(all, k.key, locale === "ro")!;
    for (const m of text.matchAll(SUBSCRIPT)) if (!define(all, m[0], false)) throw new Error(`symbols: "${m[0]}", used on "${id ?? "the guide"}" (${locale}), has no definition.`);
  };
  texts.forEach((x) => add(x, false));
  formulas.forEach((x) => add(x, true));
  return out;
}

export async function generateMetadata({ params }: PageProps<"/[lang]/components">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return { title: dict.componentsTitle, description: dict.componentsIntro };
}

/** KaTeX on the server; Romanian formulas get a decimal comma. */
const tex = (s: string, locale: Locale) => katex.renderToString(locale === "ro" ? s.replace(/(\d)\.(\d)/g, "$1{,}$2") : s, { throwOnError: false });

/** The quantities of electronics and their SI units. */
const UNITS: { q: L10n; sym: string; unit: string; name: L10n }[] = [
  { q: { en: "Voltage", ro: "Tensiune" }, sym: "V, U", unit: "V", name: { en: "volt", ro: "volt" } },
  { q: { en: "Current", ro: "Curent" }, sym: "I", unit: "A", name: { en: "ampere", ro: "amper" } },
  { q: { en: "Resistance", ro: "Rezistență" }, sym: "R", unit: "Ω", name: { en: "ohm", ro: "ohm" } },
  { q: { en: "Power", ro: "Putere" }, sym: "P", unit: "W", name: { en: "watt", ro: "watt" } },
  { q: { en: "Energy", ro: "Energie" }, sym: "W, E", unit: "J", name: { en: "joule", ro: "joule" } },
  { q: { en: "Charge", ro: "Sarcină" }, sym: "Q", unit: "C", name: { en: "coulomb", ro: "coulomb" } },
  { q: { en: "Capacitance", ro: "Capacitate" }, sym: "C", unit: "F", name: { en: "farad", ro: "farad" } },
  { q: { en: "Inductance", ro: "Inductanță" }, sym: "L", unit: "H", name: { en: "henry", ro: "henry" } },
  { q: { en: "Frequency", ro: "Frecvență" }, sym: "f", unit: "Hz", name: { en: "hertz", ro: "hertz" } },
  { q: { en: "Conductance", ro: "Conductanță" }, sym: "G", unit: "S", name: { en: "siemens", ro: "siemens" } },
  { q: { en: "Magnetic flux", ro: "Flux magnetic" }, sym: "Φ", unit: "Wb", name: { en: "weber", ro: "weber" } },
  { q: { en: "Time", ro: "Timp" }, sym: "t", unit: "s", name: { en: "second", ro: "secundă" } },
];

const PREFIXES: [string, L10n, string][] = [
  ["G", { en: "giga", ro: "giga" }, "10^{9}"],
  ["M", { en: "mega", ro: "mega" }, "10^{6}"],
  ["k", { en: "kilo", ro: "kilo" }, "10^{3}"],
  ["m", { en: "milli", ro: "mili" }, "10^{-3}"],
  ["µ", { en: "micro", ro: "micro" }, "10^{-6}"],
  ["n", { en: "nano", ro: "nano" }, "10^{-9}"],
  ["p", { en: "pico", ro: "pico" }, "10^{-12}"],
];

/** The engineering sheet of a card in one language. A lesson section that does not exist stops the build. */
function detailView(id: string, d: ComponentDetail, locale: Locale, lessonLabel: (n: number) => string): DetailView {
  return {
    params: d.params.map((p) => ({ name: p.name[locale], sym: p.sym, typical: p.typical[locale], why: p.why[locale] })),
    choose: d.choose.map((s) => ({ title: s.title[locale], text: s.text[locale] })),
    example: {
      title: d.example.title[locale],
      given: d.example.given.map((g) => g[locale]),
      steps: d.example.steps.map((s) => s[locale]),
      result: d.example.result[locale],
    },
    parts: d.parts.map((p) => ({ part: p.part, kind: p.kind[locale], specs: p.specs[locale], use: p.use[locale] })),
    mistakes: d.mistakes.map((m) => ({ wrong: m.wrong[locale], right: m.right[locale] })),
    lessons: d.lessons.map((ref) => {
      const lesson = getLesson(ref.slug, locale);
      const h = findLessonHeading(ref.slug, ref.section, locale);
      if (!lesson || !h) throw new Error(`component-details: "${id}" points to "${ref.slug}" / "${ref.section}", which does not exist.`);
      return {
        href: `/${locale}/lessons/${ref.slug}#${h.id}`,
        lessonN: lessonLabel(lesson.week),
        lessonTitle: lesson.title,
        emoji: lesson.emoji,
        number: `${lesson.week}.${h.number}`,
        section: h.title,
      };
    }),
  };
}

export default async function ComponentsPage() {
  const { t, locale } = await getT();
  const href = (p: string) => `/${locale}${p}`;

  const notation = {
    title: t("notationTitle"),
    hint: t("notationHint"),
    voltages: t("notationVoltages"),
    currents: t("notationCurrents"),
    resistances: t("notationResistances"),
    others: t("notationOthers"),
    abbreviations: t("notationAbbr"),
  };

  const groups: GroupView[] = componentGroups.map((g) => ({ id: g.id, title: g.title[locale], summary: g.summary[locale], color: g.color, icon: g.icon }));
  const cards: CardView[] = components.map((c) => {
    const lesson = c.lesson ? getLesson(c.lesson, locale) : undefined;
    const detail = componentDetails[c.id] ? detailView(c.id, componentDetails[c.id], locale, (n) => t("compLessonN", { n })) : undefined;
    const overview = componentOverviews[c.id] ? overviewView(c.id, componentOverviews[c.id], locale) : undefined;
    const formulaText = c.formula && texToText(c.formula);
    return {
      id: c.id,
      group: c.group,
      symbol: c.symbol,
      name: c.name[locale],
      letter: c.letter,
      quantity: c.quantity[locale],
      unit: c.unit,
      unitName: c.unitName[locale],
      formulaHtml: c.formula ? tex(c.formula, locale) : undefined,
      formulaNote: c.formulaNote?.[locale],
      principle: c.principle[locale],
      uses: c.uses.map((u) => u[locale]),
      values: c.values[locale],
      tip: c.tip?.[locale],
      lesson: lesson ? { href: href(`/lessons/${lesson.slug}`), title: lesson.title, emoji: lesson.emoji } : undefined,
      playground: c.playground ? href("/playground") : undefined,
      photos: (componentPhotos[c.id] ?? []).filter((id) => photos.some((p) => p.id === id)),
      detail,
      overview,
      formulaText,
      defs: usedDefs(
        c.id,
        locale,
        strings([{ ...detail, params: detail?.params.map((p) => [p.name, p.typical, p.why]), lessons: [] }, { ...overview, keywords: [], legend: [] }, c.values[locale], c.tip?.[locale]]),
        [...(overview?.legend.symbol.map((x) => x.sym) ?? []), formulaText ?? "", c.formulaNote?.[locale] ?? "", ...(detail?.params.map((p) => p.sym ?? "") ?? [])],
      ),
    };
  });

  return (
    <div className="mx-auto max-w-[1500px] px-5 py-10 sm:px-8">
      <div className="grid items-end gap-6 xl:grid-cols-[minmax(0,1fr)_auto]">
        <div>
          <p className="text-sm font-semibold tracking-wider text-accent-2 uppercase">{t("componentsEyebrow", { n: components.length })}</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">{t("componentsTitle")}</h1>
          <p className="mt-3 max-w-3xl text-lg text-foreground/70">{t("componentsIntro")}</p>
        </div>
        <div className="flex flex-wrap gap-2 justify-self-start xl:justify-self-end">
        <a href="#photos" className="rounded-xl border border-border bg-panel/70 px-4 py-2 text-sm font-medium hover:border-accent/60">📷 {t("photosJump")}</a>
        <Link href={href("/formulas")} className="rounded-xl border border-border bg-panel/70 px-4 py-2 text-sm font-medium hover:border-accent/60">
          ∑ {t("componentsToFormulas")}
        </Link>
        </div>
      </div>

      <details open className="group mt-6 rounded-2xl border border-border bg-panel/60">
        <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-2.5 text-sm font-semibold">
          {t("unitsTitle")} · {t("prefixesTitle")}
          <span className="text-foreground/50 transition group-open:rotate-90">›</span>
        </summary>
        <div className="grid gap-px border-t border-border bg-border xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div className="grid grid-cols-2 gap-px sm:grid-cols-3 lg:grid-cols-4">
            {UNITS.map((u) => (
              <div key={u.unit} className="flex items-center gap-2.5 bg-panel px-3 py-1.5 text-sm">
                <span className="w-8 shrink-0 text-right font-mono text-base font-bold text-accent-2">{u.unit}</span>
                <span className="min-w-0 leading-tight">
                  <span className="block truncate font-medium">{u.q[locale]}</span>
                  <span className="block truncate text-[11px] text-foreground/55">
                    {u.sym} · {u.name[locale]}
                  </span>
                </span>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-px">
            {PREFIXES.map(([p, name, pow]) => (
              <div key={p} className="flex items-center gap-2 bg-panel px-3 py-1.5 text-sm">
                <span className="w-5 font-mono text-base font-bold text-accent-2">{p}</span>
                <span className="flex-1 text-foreground/70">{name[locale]}</span>
                <span dangerouslySetInnerHTML={{ __html: tex(pow, locale) }} />
              </div>
            ))}
            <div className="bg-panel px-3 py-1.5 text-[11px] leading-snug text-foreground/55">{t("prefixesExample")}</div>
          </div>
        </div>
      </details>

      <SelectionGuide
        locale={locale}
        defs={usedDefs(undefined, locale, strings(selectionGuide))}
        notation={notation}
        t={{
          title: t("guideTitle"),
          derating: t("guideDerating"),
          colPart: t("guideColPart"),
          colQuantity: t("guideColQuantity"),
          colRule: t("guideColRule"),
          example: t("guideExample"),
        }}
      />

      <div id="photos" className="mt-6 scroll-mt-16">
        <ComponentsBrowser
          photos={
            <>
              <p className="mb-3 max-w-3xl text-sm text-foreground/65">{t("photosIntro")}</p>
              <PhotoGallery lessonTitles={Object.fromEntries(getLessons(locale).map((l) => [l.slug, l.title]))} />
            </>
          }
          groups={groups}
          cards={cards}
          t={{
            ro: locale === "ro",
            search: t("refSearch"),
            all: t("refAll"),
            table: t("refTable"),
            explorer: t("refExplorer"),
            photos: t("photosJump"),
            colComponent: t("refColComponent"),
            colUnit: t("refColUnit"),
            colFormula: t("refColFormula"),
            colWhat: t("refColWhat"),
            colValues: t("cardValues"),
            how: t("refHow"),
            uses: t("cardUses"),
            values: t("cardValues"),
            tip: t("refTip"),
            letter: t("cardLetter"),
            quantity: t("refQuantity"),
            unit: t("refUnit"),
            lesson: t("cardLesson"),
            playground: t("cardPlayground"),
            none: t("refNone"),
            prev: t("refPrev"),
            next: t("refNext"),
            openDetail: t("refOpenDetail"),
            noDetail: t("compNoDetail"),
            notation,
            overview: {
              terminals: t("ovTerminals"),
              circuit: t("ovCircuit"),
              openCircuit: t("ovOpenCircuit"),
              definition: t("ovDefinition"),
              how: t("refHow"),
              types: t("ovTypes"),
              uses: t("ovUses"),
              properties: t("ovProperties"),
              watch: t("ovWatch"),
              example: t("guideExample"),
              values: t("cardValues"),
              tip: t("refTip"),
            },
            detail: {
              tabs: {
                overview: t("compTabOverview"),
                params: t("compTabParams"),
                choose: t("compTabChoose"),
                example: t("compTabExample"),
                parts: t("compTabParts"),
                mistakes: t("compTabMistakes"),
                course: t("compTabCourse"),
              },
              colParam: t("compColParam"),
              colSymbol: t("compColSymbol"),
              colTypical: t("compColTypical"),
              colWhy: t("compColWhy"),
              colPart: t("compColPart"),
              colKind: t("compColKind"),
              colSpecs: t("compColSpecs"),
              colUse: t("compColUse"),
              given: t("compGiven"),
              steps: t("compSteps"),
              result: t("compResult"),
              partsNote: t("compPartsNote"),
              courseIntro: t("compCourseIntro"),
              mistakesWrong: t("compWrong"),
              mistakesRight: t("teachInstead"),
            },
          }}
        />
      </div>
    </div>
  );
}
