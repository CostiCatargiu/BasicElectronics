"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { format, type Locale } from "./config";
import type { Dict } from "./dictionaries/en";

type Value = { locale: Locale; dict: Dict };
const Ctx = createContext<Value | null>(null);

/** Gives client components the page's language and texts. The root layout wraps the site in it. */
export function I18nProvider({ locale, dict, children }: { locale: Locale; dict: Dict; children: ReactNode }) {
  const value = useMemo(() => ({ locale, dict }), [locale, dict]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export type TFn = (key: keyof Dict, vars?: Record<string, string | number>) => string;

/**
 * Texts that belong to one demo or diagram: `const TXT = { en: {...}, ro: {...} }` next to the component,
 * then `const x = useText(TXT)`. The compiler makes both languages have the same keys.
 */
export function useText<T>(table: Record<Locale, T>): T {
  const v = useContext(Ctx);
  if (!v) throw new Error("useText needs the I18nProvider");
  return table[v.locale];
}

/** In a client component: `const { t, locale, href } = useI18n()`. */
export function useI18n() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useI18n needs the I18nProvider");
  const { locale, dict } = v;
  const t: TFn = (key, vars) => format(dict[key], vars);
  /** A link inside the site, in the current language: href("/lessons") gives "/en/lessons". */
  const href = (path: string) => `/${locale}${path === "/" ? "" : path}`;
  return { t, locale, href };
}
