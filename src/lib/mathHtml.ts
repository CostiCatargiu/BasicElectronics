import katex from "katex";
import { slug } from "github-slugger";

/** The id of a <Formula> card on its lesson page, made from the card title. */
export const formulaAnchor = (title: string) => `formula-${slug(title)}`;

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** A formula as HTML. Only the visual HTML (no MathML copy), so a page with hundreds of formulas stays light. */
export function texHtml(tex: string, display = false) {
  return katex.renderToString(tex, { displayMode: display, throwOnError: false, strict: false, output: "html" });
}

/** Text with inline math between dollar signs, as in MDX: "$v_C$ after 2 ms". The rest is escaped. */
export function mathTextHtml(text: string) {
  return text
    .split(/\$([^$]+)\$/)
    .map((p, i) => (i % 2 ? texHtml(p) : escape(p)))
    .join("");
}

/** A symbol of a legend: always typeset as math, so τ and subscripts look as in the formula. */
export function symbolHtml(s: string) {
  return texHtml(s.replace(/^\$|\$$/g, ""));
}

/** The words of a text with math, for search: the math keeps its letters, the markup goes. */
export function searchText(text: string) {
  return text.replace(/\\[a-zA-Z]+/g, " ").replace(/[${}^_\\]/g, " ").replace(/\s+/g, " ").trim();
}

export { escape as escapeHtml };
