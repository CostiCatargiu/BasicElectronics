"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LANG_COOKIE, locales } from "@/i18n/config";
import { useI18n } from "@/i18n/client";

const names: Record<string, string> = { en: "EN", ro: "RO" };
const full: Record<string, string> = { en: "English", ro: "Română" };

/** Switches the page to the same address in the other language and remembers the choice. */
export function LanguageSwitcher() {
  const { locale, t } = useI18n();
  const pathname = usePathname() || "/";
  const rest = pathname.replace(/^\/(en|ro)(?=\/|$)/, "") || "";

  return (
    <div role="group" aria-label={t("language")} className="flex rounded-lg border border-border bg-soft p-0.5 text-xs font-semibold">
      {locales.map((l) => (
        <Link
          key={l}
          href={`/${l}${rest}`}
          hrefLang={l}
          lang={l}
          title={full[l]}
          aria-current={l === locale ? "true" : undefined}
          onClick={() => {
            document.cookie = `${LANG_COOKIE}=${l}; Path=/; Max-Age=31536000; SameSite=Lax`;
          }}
          className={`rounded-md px-2 py-1 transition ${l === locale ? "bg-accent text-white" : "text-foreground/65 hover:bg-soft-strong hover:text-foreground"}`}
        >
          {names[l]}
        </Link>
      ))}
    </div>
  );
}
