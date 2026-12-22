import type { Metadata } from "next";
import Link from "next/link";
import { getLessons, getModules } from "@/content/lessons";
import { lessonStats } from "@/lib/lessonStats";
import { textOn } from "@/lib/contrast";
import { DoneBadge, ModuleProgress, ProgressSummary } from "@/components/progress";
import { hasLocale } from "@/i18n/config";
import { getDictionary, getT } from "@/i18n/server";
import { lessonContent } from "@/content/lesson-content";

export async function generateMetadata({ params }: PageProps<"/[lang]/lessons">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return { title: (await getDictionary(lang)).navCourse };
}

export default async function CoursePage() {
  const { t, locale } = await getT();
  const lessons = getLessons(locale);
  const modules = getModules(locale);
  const href = (p: string) => `/${locale}${p}`;
  const level = (l: string) => (l === "beginner" ? t("levelBeginner") : t("levelIntermediate"));
  const plural = (n: number, one: Parameters<typeof t>[0], many: Parameters<typeof t>[0]) => t(n === 1 ? one : many, { n });

  return (
    <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8">
      <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
        <div>
          <p className="text-sm font-semibold tracking-wider text-accent-2 uppercase">{t("courseEyebrow", { lessons: lessons.length, modules: modules.length })}</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">{t("courseTitle")}</h1>
          <p className="mt-3 max-w-3xl text-lg text-foreground/70">{t("courseIntro")}</p>
        </div>
        <div className="rounded-2xl border border-border bg-panel/60 p-5">
          <p className="mb-2 text-xs font-semibold tracking-wider text-foreground/50 uppercase">{t("yourProgress")}</p>
          <ProgressSummary total={lessons.length} />
        </div>
      </div>

      <ol className="mt-14 space-y-14">
        {modules.map((m, mi) => {
          const ls = lessons.filter((l) => l.module === m.id && lessonContent[locale][l.slug]);
          const minutes = ls.reduce((a, l) => a + l.minutes, 0);
          const planned = m.planned.slice(ls.length);
          return (
            <li key={m.id} className="grid gap-6 lg:grid-cols-[19rem_minmax(0,1fr)]">
              <div className="lg:sticky lg:top-20 lg:self-start">
                <div className="overflow-hidden rounded-2xl border border-border bg-panel/70">
                  <div className="h-1.5" style={{ background: m.color }} />
                  <div className="p-6">
                    <div className="flex items-center justify-between">
                      <span className="grid h-12 w-12 place-items-center rounded-xl text-2xl" style={{ background: `${m.color}22` }} aria-hidden>
                        {m.icon}
                      </span>
                      <ModuleProgress slugs={ls.map((l) => l.slug)} color={m.color} planned={planned.length} />
                    </div>
                    <p className="mt-4 text-xs font-semibold tracking-wider uppercase" style={{ color: m.color }}>
                      {t("moduleN", { n: mi + 1 })}
                    </p>
                    <h2 className="text-2xl font-bold">{m.title}</h2>
                    <p className="mt-2 text-sm text-foreground/65">{m.summary}</p>
                    <p className="mt-4 text-sm text-foreground/50">
                      {t("moduleLessons", { n: ls.length + planned.length, ready: ls.length })}
                      {minutes > 0 ? ` · ${minutes} min` : ""}
                    </p>
                    {ls.length > 0 && (
                      <Link
                        href={href(`/lessons/${ls[0].slug}`)}
                        className="mt-4 inline-block rounded-lg px-4 py-2 text-sm font-semibold hover:brightness-110"
                        style={{ background: m.color, color: textOn(m.color) }}
                      >
                        {t("startModule")}
                      </Link>
                    )}
                  </div>
                </div>
              </div>

              <div className="grid content-start gap-4 md:grid-cols-2">
                {ls.map((l) => {
                  const s = lessonStats(l.slug, locale);
                  return (
                    <Link
                      key={l.slug}
                      href={href(`/lessons/${l.slug}`)}
                      className="group flex flex-col rounded-2xl border border-border bg-panel/60 p-5 transition hover:-translate-y-0.5 hover:border-accent/60 hover:bg-panel"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl text-2xl" style={{ background: `${m.color}1f` }}>
                          {l.emoji}
                        </span>
                        <DoneBadge slug={l.slug} />
                      </div>
                      <p className="mt-4 text-xs font-semibold text-foreground/45">{t("lessonMeta", { n: l.week, m: l.minutes, level: level(l.level) })}</p>
                      <h3 className="mt-0.5 text-lg leading-snug font-semibold group-hover:text-accent-2">{l.title}</h3>
                      <p className="mt-1.5 flex-1 text-sm text-foreground/65">{l.summary}</p>
                      <div className="mt-4 flex flex-wrap gap-1.5 border-t border-border pt-3 text-xs text-foreground/55">
                        {s.demos > 0 && <span className="rounded-md bg-soft px-2 py-0.5">🎛️ {plural(s.demos, "statDemo", "statDemos")}</span>}
                        {s.diagrams > 0 && <span className="rounded-md bg-soft px-2 py-0.5">🗺️ {plural(s.diagrams, "statDiagram", "statDiagrams")}</span>}
                        {s.exercises > 0 && <span className="rounded-md bg-soft px-2 py-0.5">✅ {plural(s.exercises, "statExercise", "statExercises")}</span>}
                        {s.code > 0 && <span className="rounded-md bg-soft px-2 py-0.5">🐍 {plural(s.code, "statCode", "statCodes")}</span>}
                        {s.quizzes > 0 && <span className="rounded-md bg-soft px-2 py-0.5">❓ {plural(s.quizzes, "statQuiz", "statQuizzes")}</span>}
                      </div>
                    </Link>
                  );
                })}
                {planned.map((title) => (
                  <div key={title} className="flex flex-col rounded-2xl border border-dashed border-border bg-panel/30 p-5 text-foreground/55">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl text-2xl opacity-60" style={{ background: `${m.color}14` }} aria-hidden>
                      ⏳
                    </span>
                    <p className="mt-4 text-xs font-semibold text-foreground/45">{t("comingSoon")}</p>
                    <h3 className="mt-0.5 text-lg leading-snug font-semibold">{title}</h3>
                  </div>
                ))}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
