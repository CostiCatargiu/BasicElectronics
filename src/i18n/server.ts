import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { format, hasLocale, type Locale } from "./config";
import type { Dict } from "./dictionaries/en";

const dictionaries: Record<Locale, () => Promise<Dict>> = {
  en: () => import("./dictionaries/en").then((m) => m.en),
  ro: () => import("./dictionaries/ro").then((m) => m.ro),
};

export const getDictionary = (locale: Locale) => dictionaries[locale]();

/** The language of the current page, from the /en or /ro in the address. For Server Components. */
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  if (!value || !hasLocale(value)) notFound();
  return value;
}

export type Translate = (key: keyof Dict, vars?: Record<string, string | number>) => string;

/** The texts of the current page's language: `const { t, locale } = await getT(); t("search")`. */
export async function getT(): Promise<{ t: Translate; locale: Locale; dict: Dict }> {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  return { locale, dict, t: (key, vars) => format(dict[key], vars) };
}
