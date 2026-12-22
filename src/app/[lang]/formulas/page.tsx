import type { Metadata } from "next";
import Link from "next/link";
import { formulaGroups } from "@/content/formulas";
import { formulaExamples, lessonFormulaExamples } from "@/content/formula-examples";
import { getLessons, getModules } from "@/content/lessons";
import { FormulaBrowser, type FormulaGroupView, type FormulaView } from "@/components/reference/FormulaBrowser";
import { TrailRecorder } from "@/components/TrailRecorder";
import { courseFormulas, type CourseFormula } from "@/lib/courseFormulas";
import { mathTextHtml, searchText, symbolHtml, texHtml } from "@/lib/mathHtml";
import { norm } from "@/lib/norm";
import { hasLocale } from "@/i18n/config";
import { getDictionary, getT } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[lang]/formulas">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return { title: dict.formulasTitle, description: dict.formulasIntro };
}

/** Romanian text uses a decimal comma, so its formulas do too: 0.7 becomes 0{,}7. */
const localTex = (s: string, locale: string) => (locale === "ro" ? s.replace(/(\d)\.(\d)/g, "$1{,}$2") : s);

/** "V voltage (V), I current (A)" -> [{ sym: "V", meaning: "voltage", unit: "V" }, ...]. Commas inside brackets stay. */
function parseVars(vars: string) {
  return vars
    .split(/,\s+(?![^()]*\))/)
    .map((part) => {
      const p = part.trim();
      const range = /^(\S+)\s*(?:\.\.\.|…|to)\s*(\S+)\s+(.+?)(?:\s*\(([^()]*)\))?\s*$/.exec(p);
      if (range) return { sym: `${range[1]}…${range[2]}`, meaning: range[3], unit: range[4] ?? "" };
      const m = /^(\S+)\s+(.+?)(?:\s*\(([^()]*)\))?\s*$/.exec(p);
      return m ? { sym: m[1], meaning: m[2], unit: m[3] ?? "" } : { sym: "", meaning: p, unit: "" };
    })
    .filter((v) => v.meaning);
}

const escapeHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export default async function FormulasPage() {
  const { t, locale } = await getT();
  const lessons = getLessons(locale);
  const modules = getModules(locale);
  const lessonNo = (slug: string) => lessons.findIndex((l) => l.slug === slug) + 1;
  const fromCourse = courseFormulas(locale);
  const sourceOf = (f: CourseFormula) => {
    const n = lessonNo(f.slug);
    return { href: `/${locale}/lessons/${f.slug}#${f.anchor}`, label: f.section ? `${n}.${f.section.n} ${f.section.title}` : `${n}` };
  };
  const cardById = new Map(fromCourse.map((f) => [f.id, f]));

  // KaTeX runs here on the server, so the browser gets finished HTML.
  const core: FormulaGroupView[] = formulaGroups.map((g) => ({
    id: g.id,
    title: g.title[locale],
    icon: g.icon,
    color: g.color,
    items: g.items.map((f): FormulaView => {
      const vars = parseVars(f.vars[locale]);
      const card = cardById.get(f.lesson);
      // A wrong key would silently drop the link: stop the build instead.
      if (!card) throw new Error(`formulas.ts: "${f.name.en}" points to the lesson card "${f.lesson}", which does not exist.`);
      return {
        id: `${g.id}--${norm(f.name.en).replace(/[^a-z0-9]+/g, "-")}`,
        name: f.name[locale],
        html: texHtml(localTex(locale === "ro" && f.texRo ? f.texRo : f.tex, locale), true),
        def: mathTextHtml(f.def[locale]),
        kind: f.kind,
        symbols: vars.map((v) => ({ sym: escapeHtml(v.sym), meaning: escapeHtml(v.meaning), unit: v.unit })),
        note: f.note ? escapeHtml(f.note[locale]) : undefined,
        source: sourceOf(card),
        example: formulaExamples[f.name.en],
        words: norm(searchText([f.name[locale], f.def[locale], f.vars[locale], f.note?.[locale] ?? ""].join(" "))),
      };
    }),
  }));

  // Every formula card of the lessons, one group per lesson, in course order.
  const byLesson = new Map<string, FormulaView[]>();
  for (const f of fromCourse) {
    const list = byLesson.get(f.slug) ?? [];
    list.push({
      id: f.id,
      name: f.title,
      html: texHtml(f.tex, true),
      def: f.def ? mathTextHtml(f.def) : undefined,
      kind: f.kind,
      symbols: f.symbols.map(([s, m, u]) => ({ sym: symbolHtml(s), meaning: mathTextHtml(m), unit: u ?? "" })),
      note: f.note ? mathTextHtml(f.note) : undefined,
      source: sourceOf(f),
      example: lessonFormulaExamples[f.id],
      words: norm(searchText([f.title, f.def ?? "", f.symbols.map((s) => s.join(" ")).join(" "), f.note ?? "", f.section?.title ?? ""].join(" "))),
    });
    byLesson.set(f.slug, list);
  }
  const fromLessons: FormulaGroupView[] = lessons
    .filter((l) => byLesson.has(l.slug))
    .map((l) => {
      const mod = modules.find((m) => m.id === l.module);
      return {
        id: l.slug,
        title: l.title,
        eyebrow: t("formulasLessonN", { n: l.week }),
        icon: l.emoji,
        color: mod?.color ?? "#7c5cff",
        href: `/${locale}/lessons/${l.slug}`,
        items: byLesson.get(l.slug)!,
      };
    });

  const groups = [...core, ...fromLessons];
  const count = groups.reduce((n, g) => n + g.items.length, 0);

  return (
    <div className="mx-auto max-w-[1500px] px-5 py-8 sm:px-8">
      <TrailRecorder kind="formula" title={t("formulasTitle")} />
      <div className="mb-6 grid items-end gap-4 xl:grid-cols-[minmax(0,1fr)_auto]">
        <div>
          <p className="text-sm font-semibold tracking-wider text-accent-2 uppercase">{t("formulasEyebrow", { n: count, g: groups.length })}</p>
          <h1 className="mt-1 text-4xl font-bold tracking-tight">{t("formulasTitle")}</h1>
          <p className="mt-2 max-w-4xl text-base text-foreground/70">{t("formulasIntro")}</p>
        </div>
        <Link href={`/${locale}/components`} className="justify-self-start rounded-xl border border-border bg-panel/70 px-4 py-2 text-sm font-medium hover:border-accent/60 xl:justify-self-end">
          {t("formulasToComponents")}
        </Link>
      </div>
      <FormulaBrowser
        groups={groups}
        t={{
          search: t("refSearchFormulas"),
          compact: t("refCompact"),
          detailed: t("refDetailed"),
          topics: t("refTopics"),
          none: t("refNone"),
          symbols: t("refSymbols"),
          showExample: t("refShowExample"),
          hideExample: t("refHideExample"),
          withExamples: t("refWithExamples"),
          inLesson: t("formulasInLesson"),
          openLesson: t("formulasOpenLesson"),
          kindDef: t("formulasKindDef"),
          kindExplain: t("formulasKindExplain"),
          example: {
            title: t("refExampleTitle"),
            open: t("refExampleOpen"),
            parts: t("refExampleParts"),
            switchHint: t("refExampleSwitch"),
            pause: t("pause"),
            play: t("play"),
            slow: t("refExampleSlow"),
            nodesNote: t("refExampleNodes"),
            moment: t("refExampleMoment"),
          },
        }}
      />
    </div>
  );
}
