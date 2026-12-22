"use client";

import type { Overlay } from "./analysis";
import { CELL, MARGIN, nodeColor, px, type GridPt } from "./board";
import { eng } from "./physics";
import { tagSize, type Box, type Pt, type TagSpec } from "./tags";

// What a solving method uses, drawn on the circuit: the branch currents as arrows, the nodes (the ones KCL is
// written for ringed, the reference marked as ground), the meshes as loops along the wires with their direction,
// and the A–B terminals of Thévenin and Norton. The labels of all these go to the board's label placer, so they
// never cover each other, a part, a part's name or an oscilloscope tag.

const fmt = (v: number, unit: string, locale: "en" | "ro") => {
  const s = eng(Math.abs(v) < 1e-9 ? 0 : v, unit);
  return locale === "ro" ? s.replace(".", ",") : s;
};

/** The arrow beside a branch: from the part's middle, offset to the left of a vertical part or below a horizontal one. */
function arrowOf(from: GridPt, to: GridPt) {
  const [x0, y0] = px(from);
  const [x1, y1] = px(to);
  const vertical = Math.abs(x1 - x0) < 1;
  const dir = vertical ? Math.sign(y1 - y0) : Math.sign(x1 - x0);
  const mx = (x0 + x1) / 2 + (vertical ? -24 : 0);
  const my = (y0 + y1) / 2 + (vertical ? 0 : 24);
  const half = 15;
  const [sx, sy, ex, ey] = vertical ? [mx, my - dir * half, mx, my + dir * half] : [mx - dir * half, my, mx + dir * half, my];
  return { vertical, mx, my, sx, sy, ex, ey, half };
}

/** A mesh loop pulled in from the wires towards the window's centre, in board pixels. */
function loopPoints(path: readonly GridPt[]) {
  const cx = path.reduce((s, p) => s + p[0], 0) / path.length;
  const cy = path.reduce((s, p) => s + p[1], 0) / path.length;
  const pts = path.map(([c, r]) => [MARGIN + (cx + (c - cx) * 0.62) * CELL, MARGIN + (cy + (r - cy) * 0.62) * CELL] as const);
  return { pts, centre: [MARGIN + cx * CELL, MARGIN + cy * CELL] as Pt };
}

/** Drawn under the parts: the mesh loops with an arrowhead showing their direction. */
export function OverlayUnder({ overlay }: { overlay: Overlay }) {
  return (
    <g pointerEvents="none" aria-hidden>
      {overlay.meshes.map((m) => {
        if (!m.path) return null;
        const { pts } = loopPoints(m.path);
        const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ") + " Z";
        // The arrowhead on the longest side, pointing the way the loop is traced (clockwise on screen).
        let best = 0;
        let bestLen = -1;
        pts.forEach(([x0, y0], i) => {
          const [x1, y1] = pts[(i + 1) % pts.length];
          const l = Math.hypot(x1 - x0, y1 - y0);
          if (l > bestLen) {
            bestLen = l;
            best = i;
          }
        });
        const [ax, ay] = pts[best];
        const [bx, by] = pts[(best + 1) % pts.length];
        const ang = (Math.atan2(by - ay, bx - ax) * 180) / Math.PI;
        return (
          <g key={m.label}>
            <path d={d} fill="#a78bfa" fillOpacity={0.06} stroke="#a78bfa" strokeWidth={2.4} strokeDasharray="9 6" strokeLinejoin="round" />
            <g transform={`translate(${(ax + bx) / 2},${(ay + by) / 2}) rotate(${ang})`}>
              <path d="M-9,-8 L5,0 L-9,8 Z" fill="#a78bfa" />
            </g>
          </g>
        );
      })}
    </g>
  );
}

/** Drawn over the parts: the branch-current arrows, the node dots (ringed where KCL is written) and A, B. */
export function OverlayOver({ overlay }: { overlay: Overlay }) {
  return (
    <g pointerEvents="none" aria-hidden>
      {overlay.currents.map((c) => {
        if (c.i < 1e-9) return null;
        const a = arrowOf(c.from, c.to);
        const ang = (Math.atan2(a.ey - a.sy, a.ex - a.sx) * 180) / Math.PI;
        return (
          <g key={c.id}>
            <line x1={a.sx} y1={a.sy} x2={a.ex} y2={a.ey} stroke={c.color} strokeWidth={3.4} strokeLinecap="round" />
            <g transform={`translate(${a.ex},${a.ey}) rotate(${ang})`}>
              <path d="M-2,-7 L9,0 L-2,7 Z" fill={c.color} />
            </g>
          </g>
        );
      })}
      {overlay.nodes.map((n) => {
        const [x, y] = px(n.at);
        const c = nodeColor(n.name);
        return (
          <g key={n.name}>
            <circle cx={x} cy={y} r={n.kcl ? 9 : 7} fill={c} fillOpacity={0.35} stroke={c} strokeWidth={n.kcl ? 3 : 2} />
            {n.kcl && (
              <circle cx={x} cy={y} r={15} fill="none" stroke={c} strokeWidth={1.6} strokeDasharray="4 3">
                <animate attributeName="r" values="13;18;13" dur="1.6s" repeatCount="indefinite" />
              </circle>
            )}
            {n.ground && (
              <path d={`M${x - 11},${y + 14} L${x + 11},${y + 14} M${x - 7},${y + 19} L${x + 7},${y + 19} M${x - 3},${y + 24} L${x + 3},${y + 24}`} stroke={c} strokeWidth={2.2} strokeLinecap="round" />
            )}
          </g>
        );
      })}
      {overlay.terminals &&
        (["a", "b"] as const).map((k) => {
          const [x, y] = px(overlay.terminals![k]);
          return (
            <g key={k}>
              <circle cx={x} cy={y} r={13} fill="#0b1020" stroke="#f472b6" strokeWidth={3} />
              <text x={x} y={y + 5} textAnchor="middle" fontSize={14} fontWeight={900} fill="#f472b6">
                {k.toUpperCase()}
              </text>
            </g>
          );
        })}
    </g>
  );
}

/** The labels of the drawing: current values, node names with potentials, mesh currents. */
export function overlayTags(overlay: Overlay, locale: "en" | "ro"): TagSpec[] {
  const tags: TagSpec[] = [];
  for (const c of overlay.currents) {
    if (c.i < 1e-9) continue;
    const a = arrowOf(c.from, c.to);
    const text = `I_${c.name} ${fmt(c.i, "A", locale)}`;
    const { w } = tagSize({ text });
    const prefs: Pt[] = a.vertical
      ? [
          [a.mx - 10 - w / 2, a.my],
          [a.mx - 10 - w / 2, a.my + 24],
        ]
      : [
          [a.mx + a.half + 8 + w / 2, a.my],
          [a.mx, a.my + 22],
        ];
    tags.push({ key: `cur-${c.id}`, text, color: c.color, at: [a.mx, a.my], prefs, priority: 3 });
  }
  for (const n of overlay.nodes) {
    const at = px(n.at);
    const text = n.ground ? `${n.name} ⏚ 0 V` : `${n.name} = ${fmt(n.v, "V", locale)}`;
    tags.push({ key: `onode-${n.name}`, text, size: 13, color: nodeColor(n.name), dark: true, at, prefs: [[at[0], at[1] - 32]], priority: 2, leader: true });
  }
  for (const m of overlay.meshes) {
    if (!m.path) continue;
    const { centre } = loopPoints(m.path);
    const text = m.current === undefined ? `I${m.label}` : `I${m.label} = ${fmt(m.current, "A", locale)}`;
    tags.push({ key: `mesh-${m.label}`, text, size: 13, color: "#a78bfa", dark: true, at: centre, prefs: [centre], priority: 1 });
  }
  return tags;
}

/** Where the drawing is, so labels keep clear of the arrows, the node dots and A, B. */
export function overlayObstacles(overlay: Overlay): Box[] {
  const out: Box[] = [];
  for (const c of overlay.currents) {
    if (c.i < 1e-9) continue;
    const a = arrowOf(c.from, c.to);
    out.push({ x: Math.min(a.sx, a.ex) - 8, y: Math.min(a.sy, a.ey) - 8, w: Math.abs(a.ex - a.sx) + 16, h: Math.abs(a.ey - a.sy) + 16 });
  }
  for (const n of overlay.nodes) {
    const [x, y] = px(n.at);
    out.push({ x: x - 16, y: y - 16, w: 32, h: n.ground ? 44 : 32 });
  }
  if (overlay.terminals)
    for (const g of [overlay.terminals.a, overlay.terminals.b]) {
      const [x, y] = px(g);
      out.push({ x: x - 15, y: y - 15, w: 30, h: 30 });
    }
  return out;
}
