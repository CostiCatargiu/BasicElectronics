import "server-only";
import { readFileSync } from "node:fs";
import path from "node:path";
import GithubSlugger from "github-slugger";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkMdx from "remark-mdx";
import remarkMath from "remark-math";
import remarkGfm from "remark-gfm";
import { toString } from "mdast-util-to-string";
import { lessonSlugs } from "@/content/lessons";
import type { Locale } from "@/i18n/config";
import type { FormulaKind } from "@/content/formulas";
import { formulaAnchor } from "./mathHtml";

/** One <Formula> card of a lesson, as written in its MDX source. */
export type CourseFormula = {
  /** Stable id: the lesson slug and the slug of the English title, shared by both languages. */
  id: string;
  slug: string;
  /** English title, the key for the circuit examples. */
  titleEn: string;
  title: string;
  tex: string;
  /** One to three sentences: the definition of the quantity, or what the relation states and when it holds. */
  def?: string;
  /** "def" when the formula defines a quantity, "explain" when it is a law, a model or a design relation. */
  kind?: FormulaKind;
  symbols: [string, string, string?][];
  /** The text inside the card: when the formula holds, or a quick example. Inline math stays between dollar signs. */
  note?: string;
  /** The h2 section of the lesson that holds the card: its id, its title and its number (1-based). */
  section?: { id: string; title: string; n: number };
  /** The id of the card on the lesson page. */
  anchor: string;
};

type Node = {
  type: string;
  name?: string;
  depth?: number;
  attributes?: { type: string; name: string; value: unknown }[];
  children?: Node[];
  position?: { start: { offset?: number }; end: { offset?: number } };
};

const parser = unified().use(remarkParse).use(remarkMdx).use(remarkMath).use(remarkGfm);

function attr(node: Node, name: string): unknown {
  const a = node.attributes?.find((x) => x.type === "mdxJsxAttribute" && x.name === name);
  if (!a) return undefined;
  if (typeof a.value === "string") return a.value;
  // {[...]}: a JavaScript literal written by the lesson authors, evaluated at build time.
  const expr = (a.value as { value?: string } | null)?.value;
  if (!expr) return undefined;
  try {
    return new Function(`return (${expr});`)();
  } catch {
    return undefined;
  }
}

/** Markdown inside a card, made plain: tags such as <Term> keep their words, emphasis marks go, math stays. */
function plain(md: string) {
  return md
    .replace(/<\/?[A-Z][^>]*>/g, "")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/(^|[^\\$])\*([^*\n]+)\*/g, "$1$2")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

function lessonFormulas(slug: string, locale: Locale): Omit<CourseFormula, "id" | "titleEn">[] {
  const file = path.join(process.cwd(), "src", "content", "lessons", locale, `${slug}.mdx`);
  const src = readFileSync(file, "utf8");
  const tree = parser.parse(src) as Node;
  const slugger = new GithubSlugger();
  const out: Omit<CourseFormula, "id" | "titleEn">[] = [];
  let section: CourseFormula["section"];
  let h2 = 0;
  const walk = (n: Node) => {
    if (n.type === "heading") {
      const title = toString(n as never);
      const id = slugger.slug(title);
      if (n.depth === 2) section = { id, title, n: ++h2 };
      return;
    }
    if ((n.type === "mdxJsxFlowElement" || n.type === "mdxJsxTextElement") && n.name === "Formula") {
      const title = String(attr(n, "title") ?? "");
      const kids = n.children ?? [];
      const start = kids[0]?.position?.start.offset;
      const end = kids.at(-1)?.position?.end.offset;
      const note = start !== undefined && end !== undefined ? plain(src.slice(start, end)) : undefined;
      const symbols = attr(n, "symbols");
      const kind = attr(n, "kind");
      out.push({
        slug,
        title,
        tex: String(attr(n, "tex") ?? ""),
        def: (attr(n, "def") as string | undefined) || undefined,
        kind: kind === "def" || kind === "explain" ? kind : undefined,
        symbols: Array.isArray(symbols) ? (symbols as CourseFormula["symbols"]) : [],
        note: note || undefined,
        section,
        anchor: formulaAnchor(title),
      });
      return;
    }
    n.children?.forEach(walk);
  };
  walk(tree);
  return out;
}

const cache = new Map<Locale, CourseFormula[]>();

/**
 * Every <Formula> card of the course, in course order. The English and Romanian files have the same
 * cards in the same order, so the n-th card of a lesson gets the English title as its key in both.
 */
export function courseFormulas(locale: Locale): CourseFormula[] {
  const hit = cache.get(locale);
  if (hit) return hit;
  const all: CourseFormula[] = [];
  for (const slug of lessonSlugs) {
    const en = lessonFormulas(slug, "en");
    const here = locale === "en" ? en : lessonFormulas(slug, locale);
    const seen = new GithubSlugger();
    here.forEach((f, i) => {
      const titleEn = en[i]?.title ?? f.title;
      all.push({ ...f, titleEn, id: `${slug}--${seen.slug(titleEn)}` });
    });
  }
  cache.set(locale, all);
  return all;
}
