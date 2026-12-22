// Labels on the circuit board, placed together so none covers another one or a part.
// Every label says which point it belongs to and where it would like to sit; the placer tries those
// spots first, then a ring of spots around the point, and keeps the first one that is free. A label
// that had to move away from its point gets a thin leader line back to it.

export type Pt = readonly [number, number];
export type Box = { x: number; y: number; w: number; h: number };

export type TagSpec = {
  key: string;
  text: string;
  color: string;
  /** Filled with the colour (dark text), or outlined on the panel colour. */
  dark?: boolean;
  /** Font size; the box grows with it. */
  size?: number;
  /** Corner radius: a pill by default. */
  radius?: number;
  /** The point the label belongs to. */
  at: Pt;
  /** Preferred centres, best first. */
  prefs: Pt[];
  /** Higher is placed first and so keeps its preferred spot. */
  priority?: number;
  /** Always draw the line to `at` (node names), not only when the label had to move. */
  leader?: boolean;
};

export function tagSize(t: Pick<TagSpec, "text" | "size">) {
  const s = t.size ?? 12;
  // Monospace: a character is about 0.62 of the font size wide.
  return { w: 12 + t.text.length * s * 0.62, h: s + 8 };
}

const overlap = (a: Box, b: Box) =>
  Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));

/** Chooses a free box for every label: preferred spots first, then rings around its point. `bounds` is the visible area. */
export function placeTags(tags: readonly TagSpec[], obstacles: readonly Box[], bounds?: Box) {
  const placed: Box[] = [];
  const out: { spec: TagSpec; box: Box; moved: boolean }[] = [];
  const order = [...tags].sort((a, b) => (b.priority ?? 0) - (a.priority ?? 0));
  for (const t of order) {
    const { w, h } = tagSize(t);
    const ring: Pt[] = [];
    for (const r of [26, 40, 56, 74, 94])
      for (let k = 0; k < 16; k++) {
        const a = (k / 16) * 2 * Math.PI;
        ring.push([t.at[0] + Math.cos(a) * (r + w / 2), t.at[1] + Math.sin(a) * (r * 0.75 + h / 2)]);
      }
    const cands = [...t.prefs, ...ring];
    let best: Box | null = null;
    let bestIdx = 0;
    let bestCost = Infinity;
    for (let i = 0; i < cands.length; i++) {
      const box = { x: cands[i][0] - w / 2, y: cands[i][1] - h / 2, w, h };
      // Covering another label is worse than covering a part; going out of view is as bad as covering a label.
      let cost = 0;
      for (const p of placed) cost += 3 * overlap(box, p);
      for (const o of obstacles) cost += overlap(box, o);
      if (bounds) cost += 3 * (box.w * box.h - overlap(box, bounds));
      if (cost === 0) {
        best = box;
        bestIdx = i;
        break;
      }
      if (cost < bestCost) {
        bestCost = cost;
        best = box;
        bestIdx = i;
      }
    }
    placed.push(best!);
    out.push({ spec: t, box: best!, moved: bestIdx >= t.prefs.length });
  }
  return out;
}

/** The nearest point of a box to p. */
const nearest = (b: Box, p: Pt): Pt => [Math.max(b.x, Math.min(b.x + b.w, p[0])), Math.max(b.y, Math.min(b.y + b.h, p[1]))];

/** Draws the labels where placeTags put them. */
export function TagLayer({ tags, obstacles, bounds }: { tags: readonly TagSpec[]; obstacles: readonly Box[]; bounds?: Box }) {
  const placed = placeTags(tags, obstacles, bounds);
  return (
    <g pointerEvents="none" aria-hidden>
      {placed.map(({ spec: t, box: b, moved }) => {
        const s = t.size ?? 12;
        const [nx, ny] = nearest(b, t.at);
        const far = Math.hypot(nx - t.at[0], ny - t.at[1]) > 10;
        return (
          <g key={t.key}>
            {(moved || t.leader) && far && <line x1={t.at[0]} y1={t.at[1]} x2={nx} y2={ny} stroke={t.color} strokeWidth={1.4} opacity={0.75} />}
            <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={t.radius ?? b.h / 2} fill={t.dark ? t.color : "var(--panel)"} stroke={t.dark ? "#0b1020" : t.color} strokeWidth={t.dark ? 1.2 : 1.6} />
            <text
              x={b.x + b.w / 2}
              y={b.y + b.h / 2 + s * 0.36}
              textAnchor="middle"
              fontSize={s}
              fontWeight={800}
              fill={t.dark ? "#0b1020" : t.color}
              fontFamily="var(--font-geist-mono), monospace"
            >
              {t.text}
            </text>
          </g>
        );
      })}
    </g>
  );
}
