import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getLesson, getModule, getModules, getNeighbours, getLessons, lessonNumber, lessonSlugs } from "@/content/lessons";
import { lessonContent } from "@/content/lesson-content";
import { objectives } from "@/content/objectives";
import { lessonStats } from "@/lib/lessonStats";
import { textOn } from "@/lib/contrast";
import { MarkComplete } from "@/components/progress";
import { FeedbackBox } from "@/components/FeedbackBox";
import { CourseSidebar } from "@/components/CourseSidebar";
import { OnThisPage } from "@/components/OnThisPage";
import { PresentButton } from "@/components/PresentButton";
import { TrailRecorder } from "@/components/TrailRecorder";
import { hasLocale, locales } from "@/i18n/config";
import { getT } from "@/i18n/server";

export function generateStaticParams() {
  return locales.flatMap((lang) => lessonSlugs.map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/lessons/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const lesson = getLesson(slug, lang);
  return lesson
    ? { title: lesson.title, description: lesson.summary, alternates: { languages: { en: `/en/lessons/${slug}`, ro: `/ro/lessons/${slug}` } } }
    : {};
}

// The shell is shared by every lesson, so one prefetch serves all lesson links;
// the lesson itself streams in inside the Suspense boundary.
export default function LessonPage({ params }: PageProps<"/[lang]/lessons/[slug]">) {
  return (
    <div className="mx-auto max-w-[1720px] px-4 sm:px-6">
      <Suspense fallback={<LessonSkeleton />}>
        <LessonBody params={params} />
      </Suspense>
    </div>
  );
}

function LessonSkeleton() {
  return (
    <div className="mx-auto max-w-5xl animate-pulse py-10">
      <div className="h-56 rounded-3xl bg-soft" />
      <div className="mt-12 space-y-3">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="h-4 rounded bg-soft" style={{ width: `${90 - i * 7}%` }} />
        ))}
      </div>
    </div>
  );
}

const statItems = [
  { key: "demos", icon: "🎛️", one: "statDemo", many: "statDemos" },
  { key: "diagrams", icon: "🗺️", one: "statDiagram", many: "statDiagrams" },
  { key: "code", icon: "🐍", one: "statCode", many: "statCodes" },
  { key: "exercises", icon: "✅", one: "statExercise", many: "statExercises" },
  { key: "quizzes", icon: "❓", one: "statQuiz", many: "statQuizzes" },
] as const;

async function LessonBody({ params }: { params: PageProps<"/[lang]/lessons/[slug]">["params"] }) {
  const { slug } = await params;
  const { t, locale } = await getT();
  const lesson = getLesson(slug, locale);
  if (!lesson) notFound();
  const Content = lessonContent[locale][slug];
  const mod = getModule(lesson.module, locale)!;
  const moduleNo = getModules(locale).findIndex((m) => m.id === mod.id) + 1;
  const { prev, next } = getNeighbours(slug, locale);
  const stats = lessonStats(slug, locale);
  const goals = objectives[slug] ?? [];
  const href = (p: string) => `/${locale}${p}`;
  const level = lesson.level === "beginner" ? t("levelBeginner") : t("levelIntermediate");

  return (
    <div className="lg:grid lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-7 xl:grid-cols-[16rem_minmax(0,1fr)_15rem]">
      <aside data-sidebar-scroll className="sticky top-14 hidden h-[calc(100vh-3.5rem)] overflow-y-auto overscroll-contain py-6 pr-1 lg:block">
        <CourseSidebar current={slug} />
      </aside>

      <div id="lesson-root" className="min-w-0 py-6">
        <TrailRecorder kind="lesson" title={lesson.title} n={lesson.week} />
        <header
          className="relative mb-6 overflow-hidden rounded-2xl border border-border bg-panel/70 p-5 sm:p-6"
          style={{ backgroundImage: `radial-gradient(700px 260px at 0% 0%, ${mod.color}26, transparent 70%)` }}
        >
          <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_22rem]">
            <div className="min-w-0">
              <div data-hide-in-slides className="mb-3 flex flex-wrap items-center gap-2 text-sm">
                <Link href={href("/lessons")} className="rounded-lg px-2.5 py-1 text-xs font-semibold" style={{ background: `${mod.color}22`, color: mod.color }}>
                  {t("moduleN", { n: moduleNo })} · {mod.title}
                </Link>
                <span className="rounded-lg bg-soft-strong px-2.5 py-1 text-xs font-medium text-foreground/70">
                  {t("lessonOf", { n: lessonNumber(slug), total: getLessons(locale).length })}
                </span>
                <span className="rounded-lg bg-soft-strong px-2.5 py-1 text-xs font-medium text-foreground/70">{t("minutesBadge", { n: lesson.minutes })}</span>
                <span className="rounded-lg bg-soft-strong px-2.5 py-1 text-xs font-medium text-foreground/70">{level}</span>
                <span className="ml-auto flex items-start gap-2">
                  <PresentButton targetId="lesson-root" />
                </span>
              </div>
              <h1 className="flex items-start gap-3 text-3xl leading-tight font-bold tracking-tight md:text-4xl">
                <span aria-hidden className="text-3xl md:text-4xl">
                  {lesson.emoji}
                </span>
                <span>{lesson.title}</span>
              </h1>
              <p data-hide-in-slides className="mt-2 max-w-4xl text-base text-foreground/70">
                {lesson.summary}
              </p>
              {Content && (
                <div data-hide-in-slides className="mt-4 flex flex-wrap gap-2">
                  {statItems
                    .filter((s) => stats[s.key] > 0)
                    .map((s) => (
                      <span key={s.key} className="flex items-center gap-1.5 rounded-full border border-border bg-background/40 px-2.5 py-0.5 text-xs text-foreground/75">
                        <span aria-hidden>{s.icon}</span>
                        {t(stats[s.key] === 1 ? s.one : s.many, { n: stats[s.key] })}
                      </span>
                    ))}
                </div>
              )}
            </div>

            {goals.length > 0 && (
              <div data-hide-in-slides className="rounded-xl border border-border bg-background/40 p-4">
                <p className="mb-3 text-xs font-semibold tracking-wider text-foreground/50 uppercase">{t("inThisLesson")}</p>
                <ul className="space-y-1.5">
                  {goals.map((g) => (
                    <li key={g.en} className="flex gap-2.5 text-sm">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] font-bold" style={{ background: mod.color, color: textOn(mod.color) }}>
                        ✓
                      </span>
                      <span className="text-foreground/85">{g[locale]}</span>
                    </li>
                  ))}
                </ul>
                {prev && (
                  <p className="mt-4 border-t border-border pt-3 text-xs text-foreground/55">
                    <Link href={href(`/lessons/${prev.slug}`)} className="text-accent-2 hover:underline">
                      {t("buildsOn", { n: prev.week, title: prev.title })}
                    </Link>
                  </p>
                )}
              </div>
            )}
          </div>
        </header>

        {Content ? (
          <div className="lesson-body">
            <article
              style={{ "--lesson-no": `"${lesson.week}"` } as CSSProperties}
              className="lesson-article prose max-w-none dark:prose-invert prose-headings:tracking-tight prose-a:text-accent-2 prose-code:before:content-none prose-code:after:content-none prose-pre:bg-[#1e2127] after:block after:clear-both"
            >
              <Content />
            </article>
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-border p-10 text-center text-foreground/60">{t("beingWritten")}</div>
        )}

        <div data-hide-in-slides className="mt-10 border-t border-border pt-6">
          {Content && (
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-panel/60 p-6">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-foreground/50 uppercase">{t("finished")}</p>
                  <p className="mt-1 text-lg font-semibold">{t("markCompleteTitle")}</p>
                  <p className="mt-1 text-sm text-foreground/60">{t("markCompleteNote")}</p>
                </div>
                <div>
                  <MarkComplete slug={slug} />
                </div>
              </div>
              <FeedbackBox lesson={slug} />
            </div>
          )}
          <nav className="mt-6 grid gap-4 sm:grid-cols-2">
            {prev ? (
              <Link href={href(`/lessons/${prev.slug}`)} className="group rounded-2xl border border-border bg-panel/40 p-5 hover:border-accent/60">
                <div className="text-xs text-foreground/50">{t("prevLesson", { n: prev.week })}</div>
                <div className="mt-1 font-semibold group-hover:text-accent-2">
                  {prev.emoji} {prev.title}
                </div>
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link href={href(`/lessons/${next.slug}`)} className="group rounded-2xl border border-border bg-panel/40 p-5 text-right hover:border-accent/60">
                <div className="text-xs text-foreground/50">{t("nextLesson", { n: next.week })}</div>
                <div className="mt-1 font-semibold group-hover:text-accent-2">
                  {next.emoji} {next.title}
                </div>
              </Link>
            )}
          </nav>
        </div>
      </div>

      <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] overflow-y-auto py-6 xl:block">
        <OnThisPage lessonNo={lesson.week} />
      </aside>
    </div>
  );
}
