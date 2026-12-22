import "server-only";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import GithubSlugger from "github-slugger";
import type { Locale } from "@/i18n/config";

/** A ## or ### heading of a lesson, with the id rehype-slug gives it and its number in the page ("3" or "3.2"). */
export type LessonHeading = { depth: 2 | 3; id: string; title: string; number: string };

const cache = new Map<string, LessonHeading[]>();

/**
 * The ## and ### headings of a lesson, read from its MDX source. Ids are made the way rehype-slug makes them:
 * one slugger per document, fed every heading in order. The English and Romanian files have the same headings
 * in the same order, so the n-th heading is the same place in both languages.
 */
export function lessonHeadings(slug: string, locale: Locale): LessonHeading[] {
  const key = `${locale}/${slug}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const file = path.join(process.cwd(), "src", "content", "lessons", locale, `${slug}.mdx`);
  const out: LessonHeading[] = [];
  if (existsSync(file)) {
    const slugger = new GithubSlugger();
    let fence = false;
    let h2 = 0;
    let h3 = 0;
    for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
      if (/^\s*(```|~~~)/.test(line)) fence = !fence;
      if (fence) continue;
      const m = /^(#{1,6})\s+(.+?)\s*#*\s*$/.exec(line);
      if (!m) continue;
      const id = slugger.slug(m[2]);
      const depth = m[1].length;
      if (depth === 2) {
        h2++;
        h3 = 0;
        out.push({ depth: 2, id, title: m[2], number: `${h2}` });
      } else if (depth === 3) {
        h3++;
        out.push({ depth: 3, id, title: m[2], number: `${h2}.${h3}` });
      }
    }
  }
  cache.set(key, out);
  return out;
}

/** The heading of a lesson whose English title is `section`, in the given language. Undefined if there is none. */
export function findLessonHeading(slug: string, section: string, locale: Locale): LessonHeading | undefined {
  const i = lessonHeadings(slug, "en").findIndex((h) => h.title === section);
  if (i < 0) return undefined;
  return lessonHeadings(slug, locale)[i];
}
