import Link from "next/link";
import { getLessons, getModules } from "@/content/lessons";
import { lessonContent } from "@/content/lesson-content";
import { getT } from "@/i18n/server";
import { HeroCircuit } from "@/components/home/HeroCircuit";

export default async function Home() {
  const { t, locale } = await getT();
  const lessons = getLessons(locale).filter((l) => lessonContent[locale][l.slug]);
  const modules = getModules(locale);
  const href = (p: string) => `/${locale}${p}`;
  const first = lessons[0];

  const how = [
    { icon: "🎞️", title: t("homeHow1Title"), text: t("homeHow1Text") },
    { icon: "🎛️", title: t("homeHow2Title"), text: t("homeHow2Text") },
    { icon: "🐍", title: t("homeHow3Title"), text: t("homeHow3Text") },
    { icon: "✅", title: t("homeHow4Title"), text: t("homeHow4Text") },
  ];

  return (
    <div className="overflow-x-clip">
      <section className="mx-auto grid max-w-[1400px] items-center gap-10 px-5 pt-14 pb-10 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:pt-20">
        <div>
          <p className="text-sm font-semibold tracking-wider text-accent-2 uppercase">{t("homeEyebrow")}</p>
          <h1 className="mt-3 text-5xl leading-[1.05] font-bold tracking-tight md:text-6xl">
            {t("homeTitleA")} <span className="gradient-text">{t("homeTitleB")}</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-foreground/70">{t("homeLead")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {first && (
              <Link href={href(`/lessons/${first.slug}`)} className="rounded-xl bg-gradient-to-r from-accent to-accent-2 px-5 py-3 font-semibold text-white shadow-lg shadow-accent/25 hover:brightness-110">
                {t("homeStart")} →
              </Link>
            )}
            <Link href={href("/lessons")} className="rounded-xl border border-border bg-soft px-5 py-3 font-semibold hover:bg-soft-strong">
              {t("homeBrowse")}
            </Link>
          </div>
          <dl className="mt-10 grid max-w-md grid-cols-4 gap-4 text-center">
            {[
              [getLessons(locale).length, t("homeStatLessons")],
              [lessons.length, t("homeStatReady")],
              [modules.length, t("homeStatModules")],
              [2, t("homeStatLanguages")],
            ].map(([n, label]) => (
              <div key={String(label)}>
                <dt className="text-3xl font-bold">{n}</dt>
                <dd className="text-xs text-foreground/55">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <HeroCircuit />
      </section>

      <section className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8">
        <h2 className="text-3xl font-bold tracking-tight">{t("homeModules")}</h2>
        <p className="mt-2 max-w-2xl text-foreground/65">{t("homeModulesLead")}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {modules.map((m, i) => {
            const ready = lessons.filter((l) => l.module === m.id);
            return (
              <Link
                key={m.id}
                href={ready[0] ? href(`/lessons/${ready[0].slug}`) : href("/lessons")}
                className="group relative overflow-hidden rounded-2xl border border-border bg-panel/60 p-6 transition hover:-translate-y-0.5 hover:border-accent/60"
              >
                <div className="absolute inset-x-0 top-0 h-1" style={{ background: m.color }} />
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-xl text-2xl" style={{ background: `${m.color}22` }} aria-hidden>
                    {m.icon}
                  </span>
                  {ready.length > 0 && <span className="rounded-full bg-emerald-400/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-300">{t("homeReadyBadge")}</span>}
                </div>
                <p className="mt-4 text-xs font-semibold tracking-wider uppercase" style={{ color: m.color }}>
                  {t("moduleN", { n: i + 1 })}
                </p>
                <h3 className="text-xl font-bold group-hover:text-accent-2">{m.title}</h3>
                <p className="mt-2 text-sm text-foreground/65">{m.summary}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 pb-20 sm:px-8">
        <h2 className="text-3xl font-bold tracking-tight">{t("homeHowTitle")}</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {how.map((h) => (
            <div key={h.title} className="rounded-2xl border border-border bg-panel/60 p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/15 text-xl" aria-hidden>
                {h.icon}
              </span>
              <h3 className="mt-4 font-semibold">{h.title}</h3>
              <p className="mt-1.5 text-sm text-foreground/65">{h.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
