// Compiles lesson MDX files the way the site does (GFM, math, KaTeX) and reports syntax and math errors.
// Usage: node scripts/check-mdx.mjs <slug> [<slug> ...]   (checks en and ro of each slug)
import { readFileSync } from "node:fs";
import { compile } from "@mdx-js/mdx";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

const slugs = process.argv.slice(2);
if (!slugs.length) {
  console.log("usage: node scripts/check-mdx.mjs <slug> [<slug> ...]");
  process.exit(2);
}
let bad = 0;
for (const slug of slugs)
  for (const lang of ["en", "ro"]) {
    const file = `src/content/lessons/${lang}/${slug}.mdx`;
    const src = readFileSync(file, "utf8");
    try {
      const out = String(await compile(src, { remarkPlugins: [remarkGfm, remarkMath], rehypePlugins: [[rehypeKatex, { strict: false, throwOnError: false }]] }));
      const katex = (out.match(/katex-error[\s\S]{0,300}?title["':= \\]+[^"\\]{0,80}/g) ?? []).map((m) => m.replace(/[\s\S]*title["':= \\]+/, ""));
      const emDash = (src.match(/\u2014/g) ?? []).length;
      const lines = src.split("\n").length;
      const problems = [];
      // Unknown commands do not throw: KaTeX draws them in red (#cc0000).
      for (const m of out.matchAll(/#cc0000"[\s\S]{0,120}?children: "([^"]*)"/g)) katex.push(m[1]);
      if (katex.length) problems.push(`${katex.length} math error(s): ${katex.slice(0, 3).join(" | ")}`);
      if (emDash) problems.push(`${emDash} em dash(es)`);
      if (lang === "ro" && /[şţŞŢ]/.test(src)) problems.push("cedilla ş/ţ instead of comma-below ș/ț");
      if (problems.length) {
        bad++;
        console.log(`✗ ${file} (${lines} lines): ${problems.join("; ")}`);
      } else console.log(`✓ ${file} (${lines} lines)`);
    } catch (e) {
      bad++;
      console.log(`✗ ${file}: ${e.message}`);
    }
  }
console.log(bad ? `${bad} file(s) with problems.` : "All MDX files compile.");
process.exit(bad ? 1 : 0);
