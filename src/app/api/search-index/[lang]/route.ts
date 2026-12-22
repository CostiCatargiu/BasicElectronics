import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import GithubSlugger from "github-slugger";
import { getLessons } from "@/content/lessons";
import { getGlossary } from "@/content/glossary";
import { hasLocale } from "@/i18n/config";

export type SearchEntry = {
  kind: "section" | "term";
  title: string;
  heading?: string;
  href: string;
  text: string;
};

/** MDX to rough plain text: drop code, display math, components and markdown symbols. */
function toText(md: string) {
  return md
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/\$\$[\s\S]*?\$\$/g, " ")
    .replace(/^(import|export)\s.*$/gm, " ")
    .replace(/<[A-Z][A-Za-z]*\b[\s\S]*?\/>/g, " ")
    .replace(/<\/?[A-Za-z][^>]*>/g, " ")
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, " ")
    .replace(/\\[a-zA-Z]+/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^\s*(?:[-*+]|\d+\.)\s+/gm, "")
    .replace(/[$*_`#|>{}\\^]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function buildIndex(locale: "en" | "ro"): SearchEntry[] {
  const entries: SearchEntry[] = [];
  const dir = path.join(process.cwd(), "src", "content", "lessons", locale);
  for (const lesson of getLessons(locale)) {
    const file = path.join(dir, `${lesson.slug}.mdx`);
    if (!existsSync(file)) continue;
    const src = readFileSync(file, "utf8");
    const slugger = new GithubSlugger();
    const parts = src.split(/^(#{2,3} .+)$/m);
    entries.push({ kind: "section", title: lesson.title, href: `/${locale}/lessons/${lesson.slug}`, text: `${lesson.summary} ${toText(parts[0])}` });
    for (let i = 1; i < parts.length; i += 2) {
      const heading = parts[i].replace(/^#+\s*/, "").trim();
      const plain = toText(heading);
      entries.push({
        kind: "section",
        title: lesson.title,
        heading: plain,
        href: `/${locale}/lessons/${lesson.slug}#${slugger.slug(plain)}`,
        text: toText(parts[i + 1] ?? ""),
      });
    }
  }
  for (const t of getGlossary(locale)) {
    entries.push({ kind: "term", title: t.term, href: `/${locale}/glossary#${t.id}`, text: t.definition });
  }
  return entries;
}

export async function GET(_request: Request, ctx: RouteContext<"/api/search-index/[lang]">) {
  const { lang } = await ctx.params;
  if (!hasLocale(lang)) return Response.json([], { status: 404 });
  return Response.json(buildIndex(lang));
}
