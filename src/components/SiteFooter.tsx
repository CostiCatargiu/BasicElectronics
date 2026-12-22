import Link from "next/link";
import { getLessons, getModules } from "@/content/lessons";
import { getT } from "@/i18n/server";

export async function SiteFooter() {
  const { t, locale } = await getT();
  const lessons = getLessons(locale);
  const modules = getModules(locale);
  const href = (p: string) => `/${locale}${p}`;
  return (
    <footer className="mt-10 border-t border-border/60 bg-panel/40">
      <div className="mx-auto grid max-w-[1720px] gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 xl:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <Link href={href("")} className="flex items-center gap-2 font-semibold tracking-tight">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-accent to-accent-2 text-base font-bold text-white">Ω</span>
            {t("siteName")}
          </Link>
          <p className="mt-3 max-w-sm text-sm text-foreground/60">{t("footerTagline")}</p>
        </div>
        <div>
          <p className="mb-3 text-xs font-semibold tracking-wider text-foreground/50 uppercase">{t("footerModules")}</p>
          <ul className="space-y-2 text-sm">
            {modules.map((m) => {
              const first = lessons.find((l) => l.module === m.id);
              return (
                <li key={m.id}>
                  <Link href={first ? href(`/lessons/${first.slug}`) : href("/lessons")} className="flex items-center gap-2 text-foreground/70 hover:text-foreground">
                    <span className="h-2 w-2 rounded-full" style={{ background: m.color }} />
                    {m.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
        <div>
          <p className="mb-3 text-xs font-semibold tracking-wider text-foreground/50 uppercase">{t("footerExplore")}</p>
          <ul className="space-y-2 text-sm text-foreground/70">
            <li>
              <Link href={href("/lessons")} className="hover:text-foreground">
                {t("footerAllLessons", { n: lessons.length })}
              </Link>
            </li>
            <li>
              <Link href={href("/playground")} className="hover:text-foreground">
                {t("playgroundTitle")}
              </Link>
            </li>
            <li>
              <Link href={href("/components")} className="hover:text-foreground">
                {t("navComponents")}
              </Link>
            </li>
            <li>
              <Link href={href("/formulas")} className="hover:text-foreground">
                {t("navFormulas")}
              </Link>
            </li>
            <li>
              <Link href={href("/glossary")} className="hover:text-foreground">
                {t("navGlossary")}
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="mb-3 text-xs font-semibold tracking-wider text-foreground/50 uppercase">{t("footerLearning")}</p>
          <ul className="space-y-2 text-sm text-foreground/70">
            <li>
              <Link href={href("/account")} className="hover:text-foreground">
                {t("myProgress")}
              </Link>
            </li>
            <li>
              <Link href={href("/login")} className="hover:text-foreground">
                {t("footerSignIn")}
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60 py-5 text-center text-xs text-foreground/45">{t("footerBottom")}</div>
    </footer>
  );
}
