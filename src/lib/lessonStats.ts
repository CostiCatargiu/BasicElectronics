import "server-only";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import type { Locale } from "@/i18n/config";

export type LessonStats = { demos: number; diagrams: number; code: number; exercises: number; quizzes: number };

/** Counts the interactive parts of a lesson from its MDX source (read at build time). */
export function lessonStats(slug: string, locale: Locale): LessonStats {
  const file = path.join(process.cwd(), "src", "content", "lessons", locale, `${slug}.mdx`);
  const src = existsSync(file) ? readFileSync(file, "utf8") : "";
  const count = (re: RegExp) => (src.match(re) ?? []).length;
  return {
    // A <CircuitPlayground> in a lesson is a link to the workshop, not a demo on the page.
    demos: count(/<(?!CircuitPlayground)\w+(?:Lab|Playground|Demo|Explorer|Simulator)\b/g),
    diagrams: count(/<\w+Diagram\b/g),
    code: count(/<CodeCell\b/g),
    exercises: count(/<Exercise\b/g),
    quizzes: count(/<Quiz\b/g),
  };
}
