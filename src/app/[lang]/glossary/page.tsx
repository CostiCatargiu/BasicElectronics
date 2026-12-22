import type { Metadata } from "next";
import Link from "next/link";
import { getGlossary } from "@/content/glossary";
import { getLesson, lessonNumber } from "@/content/lessons";
import { hasLocale } from "@/i18n/config";
import { getDictionary, getT } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[lang]/glossary">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return { title: (await getDictionary(lang)).glossaryTitle };
}

export default async function GlossaryPage() {
  const { t, locale } = await getT();
  const glossary = getGlossary(locale);
  const sorted = [...glossary].sort((a, b) => a.term.localeCompare(b.term, locale));
  const letters = [...new Set(sorted.map((x) => x.term[0].toLocaleUpperCase(locale)))];

  return (
    <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8">
      <p className="text-sm font-semibold tracking-wider text-accent-2 uppercase">{t("glossaryEyebrow", { n: glossary.length })}</p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">{t("glossaryTitle")}</h1>
      <p className="mt-3 max-w-2xl text-lg text-foreground/70">{t("glossaryIntro")}</p>
      <div className="sticky top-14 z-10 -mx-2 mt-8 flex flex-wrap gap-1 border-b border-border bg-background/85 px-2 py-2 backdrop-blur">
        {letters.map((l) => (
          <a key={l} href={`#letter-${l}`} className="grid h-9 w-9 place-items-center rounded-lg text-sm font-semibold text-foreground/70 hover:bg-soft-strong hover:text-foreground">
            {l}
          </a>
        ))}
      </div>
      <div className="mt-8 space-y-12">
        {letters.map((letter) => (
          <section key={letter} id={`letter-${letter}`} className="grid scroll-mt-32 gap-4 lg:grid-cols-[4rem_minmax(0,1fr)]">
            <h2 className="text-4xl font-bold text-accent">{letter}</h2>
            <dl className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {sorted
                .filter((x) => x.term[0].toLocaleUpperCase(locale) === letter)
                .map((x) => {
                  const lesson = x.lesson ? getLesson(x.lesson, locale) : undefined;
                  return (
                    <div
                      key={x.id}
                      id={x.id}
                      className="flex scroll-mt-32 flex-col rounded-2xl border border-border bg-panel/60 p-5 target:border-accent target:ring-2 target:ring-accent/30"
                    >
                      <dt className="font-semibold">{x.term}</dt>
                      <dd className="mt-1.5 flex-1 text-sm text-foreground/75">{x.definition}</dd>
                      {lesson && (
                        <dd className="mt-3 border-t border-border pt-2.5 text-xs">
                          <Link href={`/${locale}/lessons/${lesson.slug}`} className="text-accent-2 hover:underline">
                            {lesson.emoji} {t("glossaryLesson", { n: lessonNumber(lesson.slug), title: lesson.title })} →
                          </Link>
                        </dd>
                      )}
                    </div>
                  );
                })}
            </dl>
          </section>
        ))}
      </div>
    </div>
  );
}
