// A workshop circuit saved as one HTML file, a solved exercise: the solving code, the site's styles with their fonts,
// and the circuit. The file opens in any browser, offline, and works the solution out like the site does.

/** Where the site serves the workshop built as one script (scripts/build-standalone.mjs writes it). */
export const WORKSHOP_JS = "/standalone/workshop.js";

/** What a saved page starts with. It is read by src/standalone/workshop.tsx. */
export type PageData = {
  locale: "en" | "ro";
  title: string;
  /** When the page was saved, ISO 8601. */
  saved: string;
  theme: string;
  /** The workshop's own settings (layout, tab, formula size, oscilloscope), copied into the saved page. */
  prefs: Record<string, string>;
  snapshot: unknown;
};

/** KaTeX fonts the formulas use; the others (Fraktur, Script, …) are left out to keep the file small. */
const KATEX_USED = /^KaTeX_(Main|Math|AMS|Size[1-4])$/;

function base64(buf: ArrayBuffer) {
  const bytes = new Uint8Array(buf);
  let s = "";
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
}

/**
 * The CSS of the page as text, with every font it needs put inside as data. Only same-origin style sheets can be
 * read; on the site and in a saved page that is all of them.
 */
export async function collectCss(): Promise<string> {
  const out: string[] = [];
  const fonts: Promise<void>[] = [];
  for (const sheet of Array.from(document.styleSheets)) {
    let rules: CSSRuleList;
    try {
      rules = sheet.cssRules;
    } catch {
      continue;
    }
    for (const rule of Array.from(rules)) {
      if (!(rule instanceof CSSFontFaceRule)) {
        out.push(rule.cssText);
        continue;
      }
      const family = rule.style.getPropertyValue("font-family").replace(/["']/g, "").trim();
      if (family.startsWith("KaTeX_") && !KATEX_USED.test(family)) continue;
      const src = rule.style.getPropertyValue("src");
      const url = /url\(["']?([^"')]+\.woff2[^"')]*)["']?\)/.exec(src)?.[1] ?? /url\(["']?([^"')]+)["']?\)/.exec(src)?.[1];
      if (!url || url.startsWith("data:")) {
        out.push(rule.cssText);
        continue;
      }
      const slot = out.push("") - 1;
      fonts.push(
        fetch(new URL(url, sheet.href ?? location.href))
          .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(String(r.status)))))
          .then((buf) => {
            const s = rule.style;
            const keep = ["font-family", "font-style", "font-weight", "font-display", "unicode-range", "font-stretch"]
              .map((p) => (s.getPropertyValue(p) ? `${p}:${s.getPropertyValue(p)};` : ""))
              .join("");
            out[slot] = `@font-face{${keep}src:url(data:font/woff2;base64,${base64(buf)}) format("woff2");}`;
          })
          .catch(() => {
            out[slot] = rule.cssText;
          }),
      );
    }
  }
  await Promise.all(fonts);
  return out.join("\n");
}

const escapeHtml = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

/** The whole saved page as one HTML document. */
export function pageHtml(data: PageData, css: string, js: string, htmlClass: string) {
  // JSON and code go inside <script> elements: neither may contain "</script".
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  const code = js.replace(/<\/script/gi, "<\\/script");
  return `<!doctype html>
<html lang="${data.locale}" data-theme="${escapeHtml(data.theme)}" class="${escapeHtml(htmlClass)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(data.title)}</title>
<style>${css.replace(/<\/style/gi, "<\\/style")}</style>
</head>
<body class="min-h-full flex flex-col">
<div id="elc-root"></div>
<script id="elc-data" type="application/json">${json}</script>
<script id="elc-workshop-js">${code}</script>
</body>
</html>
`;
}

/** The workshop's code: from this page when it is itself a saved page, otherwise from the site. */
export async function workshopCode() {
  const own = document.getElementById("elc-workshop-js")?.textContent;
  if (own) return own;
  const r = await fetch(WORKSHOP_JS);
  if (!r.ok) throw new Error(`${WORKSHOP_JS}: ${r.status}`);
  return r.text();
}

/** Starts a download of `text` as a file. */
export function saveFile(name: string, text: string, type: string) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
