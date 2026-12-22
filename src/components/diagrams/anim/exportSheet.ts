"use client";

/**
 * Saving the overview of an animated diagram (every step with its caption) as a PNG image or a standalone
 * HTML page. Each step's SVG is copied with its computed styles written inline, so it looks the same
 * outside the site: CSS variables, theme colours and CSS transforms are resolved first.
 */

const PROPS = [
  "fill",
  "fill-opacity",
  "fill-rule",
  "stroke",
  "stroke-opacity",
  "stroke-width",
  "stroke-dasharray",
  "stroke-dashoffset",
  "stroke-linecap",
  "stroke-linejoin",
  "opacity",
  "visibility",
  "display",
  "font-family",
  "font-size",
  "font-weight",
  "font-style",
  "text-anchor",
  "dominant-baseline",
  "letter-spacing",
  "transform",
  "transform-origin",
  "transform-box",
  "stop-color",
  "stop-opacity",
  "color",
  "filter",
  "paint-order",
];
const KEEP_NONE = new Set(["fill", "stroke", "display"]);

/** A copy of an SVG with every computed style inline, ready to live on its own. */
export function standaloneSvg(svg: SVGSVGElement, width: number) {
  const clone = svg.cloneNode(true) as SVGSVGElement;
  const src = [svg, ...Array.from(svg.querySelectorAll("*"))];
  const dst = [clone, ...Array.from(clone.querySelectorAll("*"))];
  src.forEach((el, i) => {
    const d = dst[i];
    if (!d) return;
    const cs = getComputedStyle(el);
    const style: string[] = [];
    for (const p of PROPS) {
      const v = cs.getPropertyValue(p);
      if (!v || (v === "none" && !KEEP_NONE.has(p)) || v === "normal" || v === "auto") continue;
      style.push(`${p}:${v}`);
    }
    d.setAttribute("style", style.join(";"));
    d.removeAttribute("class");
  });
  const vb = svg.viewBox.baseVal;
  const vw = vb && vb.width ? vb.width : svg.clientWidth || 800;
  const vh = vb && vb.height ? vb.height : svg.clientHeight || 360;
  const height = Math.round((width * vh) / vw);
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  clone.setAttribute("width", String(width));
  clone.setAttribute("height", String(height));
  return { markup: new XMLSerializer().serializeToString(clone), width, height };
}

/** The theme colours of the page, for the saved sheet. */
function theme() {
  const cs = getComputedStyle(document.documentElement);
  const v = (n: string, d: string) => cs.getPropertyValue(n).trim() || d;
  return {
    bg: v("--background", "#0b1020"),
    fg: v("--foreground", "#e6e9f2"),
    panel: v("--panel", "#121a2e"),
    border: v("--border", "#243150"),
    accent: v("--accent-2", "#22d3ee"),
    inset: v("--inset", "rgba(0,0,0,0.3)"),
  };
}

export type SheetCell = { svg: SVGSVGElement; caption: string };
export type SheetMeta = { title: string; subtitle?: string; stepWord: (n: number, total: number) => string; source: string };

const slug = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60) || "diagram";

function download(blob: Blob, name: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** A standalone HTML page: the title, then a grid of the steps, each with its picture and caption. */
export function saveHtml(cells: SheetCell[], meta: SheetMeta, lang: string) {
  const c = theme();
  const items = cells
    .map((cell, i) => {
      const { markup } = standaloneSvg(cell.svg, 800);
      return `<figure class="cell"><header><span class="n">${i + 1}</span>${esc(meta.stepWord(i + 1, cells.length))}</header><div class="pic">${markup}</div><figcaption>${esc(cell.caption)}</figcaption></figure>`;
    })
    .join("\n");
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(meta.title)}</title>
<style>
  *{box-sizing:border-box}
  body{margin:0;padding:24px;background:${c.bg};color:${c.fg};font-family:system-ui,"Segoe UI",Roboto,Arial,sans-serif}
  h1{font-size:22px;margin:0 0 4px}
  .sub{margin:0 0 18px;font-size:14px;opacity:.75;max-width:70rem}
  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(440px,1fr));gap:14px}
  .cell{margin:0;border:1px solid ${c.border};border-radius:12px;background:${c.panel};overflow:hidden;break-inside:avoid}
  .cell header{display:flex;gap:8px;align-items:center;padding:8px 12px;border-bottom:1px solid ${c.border};font-size:13px;font-weight:600;opacity:.9}
  .n{display:inline-grid;place-items:center;min-width:22px;height:22px;border-radius:999px;background:${c.accent};color:#0b1020;font-weight:800;font-size:12px}
  .pic{background:${c.inset};padding:6px;color:${c.fg}}
  .pic svg{display:block;width:100%;height:auto}
  figcaption{padding:10px 12px 12px;font-size:14px;line-height:1.45}
  footer{margin-top:18px;font-size:12px;opacity:.55}
  @media print{body{padding:10mm}.grid{grid-template-columns:repeat(2,1fr)}}
</style>
</head>
<body>
<h1>${esc(meta.title)}</h1>
${meta.subtitle ? `<p class="sub">${esc(meta.subtitle)}</p>` : ""}
<div class="grid">
${items}
</div>
<footer>${esc(meta.source)}</footer>
</body>
</html>`;
  download(new Blob([html], { type: "text/html;charset=utf-8" }), `${slug(meta.title)}.html`);
}

/** Splits a text into lines that fit a width on a canvas. */
function wrap(ctx: CanvasRenderingContext2D, text: string, width: number) {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > width && line) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

/** One PNG image: the title, then the steps in a grid (2 or 3 columns), each with its caption. */
export async function savePng(cells: SheetCell[], meta: SheetMeta) {
  const c = theme();
  const cols = cells.length >= 9 ? 3 : 2;
  const cellW = 720;
  const pad = 24;
  const gap = 18;
  const imgs = await Promise.all(
    cells.map(async (cell) => {
      const s = standaloneSvg(cell.svg, cellW - 16);
      const img = new Image();
      img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(s.markup)}`;
      await img.decode();
      return { img, h: s.height };
    }),
  );
  const probe = document.createElement("canvas").getContext("2d")!;
  const font = (px: number, w = 400) => `${w} ${px}px system-ui, "Segoe UI", Roboto, Arial, sans-serif`;
  probe.font = font(17);
  const caps = cells.map((cell) => wrap(probe, cell.caption, cellW - 28));
  const cellH = (i: number) => 40 + imgs[i].h + 16 + caps[i].length * 24 + 14;
  const rows = Math.ceil(cells.length / cols);
  const rowH = Array.from({ length: rows }, (_, r) => Math.max(...cells.slice(r * cols, r * cols + cols).map((_, k) => cellH(r * cols + k))));
  probe.font = font(16);
  const sub = meta.subtitle ? wrap(probe, meta.subtitle, cols * cellW + (cols - 1) * gap) : [];
  const head = 46 + sub.length * 22 + 14;
  const W = pad * 2 + cols * cellW + (cols - 1) * gap;
  const H = pad + head + rowH.reduce((a, b) => a + b + gap, 0) + 30;
  const canvas = document.createElement("canvas");
  const scale = 1.5;
  canvas.width = Math.round(W * scale);
  canvas.height = Math.round(H * scale);
  const ctx = canvas.getContext("2d")!;
  ctx.scale(scale, scale);
  ctx.fillStyle = c.bg;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = c.fg;
  ctx.font = font(26, 700);
  ctx.textBaseline = "top";
  ctx.fillText(meta.title, pad, pad);
  ctx.font = font(16);
  ctx.globalAlpha = 0.75;
  sub.forEach((l, k) => ctx.fillText(l, pad, pad + 40 + k * 22));
  ctx.globalAlpha = 1;
  let y = pad + head;
  for (let r = 0; r < rows; r++) {
    for (let k = 0; k < cols; k++) {
      const i = r * cols + k;
      if (i >= cells.length) break;
      const x = pad + k * (cellW + gap);
      const h = rowH[r];
      ctx.fillStyle = c.panel;
      ctx.strokeStyle = c.border;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(x, y, cellW, h, 12);
      ctx.fill();
      ctx.stroke();
      // step number and label
      ctx.fillStyle = c.accent;
      ctx.beginPath();
      ctx.arc(x + 22, y + 20, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#0b1020";
      ctx.font = font(13, 800);
      ctx.textAlign = "center";
      ctx.fillText(String(i + 1), x + 22, y + 13);
      ctx.textAlign = "left";
      ctx.fillStyle = c.fg;
      ctx.font = font(14, 600);
      ctx.fillText(meta.stepWord(i + 1, cells.length), x + 42, y + 12);
      ctx.strokeStyle = c.border;
      ctx.beginPath();
      ctx.moveTo(x, y + 40);
      ctx.lineTo(x + cellW, y + 40);
      ctx.stroke();
      ctx.fillStyle = c.inset;
      ctx.fillRect(x + 1, y + 41, cellW - 2, imgs[i].h + 12);
      ctx.drawImage(imgs[i].img, x + 8, y + 46, cellW - 16, imgs[i].h);
      ctx.fillStyle = c.fg;
      ctx.font = font(17);
      caps[i].forEach((l, n) => ctx.fillText(l, x + 14, y + 40 + imgs[i].h + 22 + n * 24));
    }
    y += rowH[r] + gap;
  }
  ctx.globalAlpha = 0.55;
  ctx.font = font(13);
  ctx.fillText(meta.source, pad, H - 26);
  const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, "image/png"));
  if (blob) download(blob, `${slug(meta.title)}.png`);
}
