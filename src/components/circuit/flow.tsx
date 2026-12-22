"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useStartPaused } from "@/lib/motion";

export type Pt = readonly [number, number];

/**
 * Whether the animation that contains this component is playing. AnimatedDiagram provides it, so its
 * Pause button also stops the charges that flow inside a step. null = no frame around: FlowLayer then
 * decides for itself (on screen, and not paused by the reader).
 */
export const PlayingContext = createContext<boolean | null>(null);

/** Total length of a polyline. */
export function pathLength(points: readonly Pt[]) {
  let len = 0;
  for (let i = 1; i < points.length; i++) len += Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]);
  return len;
}

/** The point at distance d (px) along a polyline. d is wrapped into [0, length). */
export function pointAt(points: readonly Pt[], d: number): Pt {
  const total = pathLength(points);
  if (total === 0) return points[0];
  let rest = ((d % total) + total) % total;
  for (let i = 1; i < points.length; i++) {
    const seg = Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]);
    if (rest <= seg) {
      const k = seg === 0 ? 0 : rest / seg;
      return [points[i - 1][0] + (points[i][0] - points[i - 1][0]) * k, points[i - 1][1] + (points[i][1] - points[i - 1][1]) * k];
    }
    rest -= seg;
  }
  return points[points.length - 1];
}

/** SVG path data for a polyline. */
export const toPath = (points: readonly Pt[]) => points.map(([x, y], i) => `${i ? "L" : "M"}${x},${y}`).join(" ");

/**
 * Distances travelled by charges that move at the given speeds (px per second, negative = backwards).
 * The distance grows while `playing` is true, so changing a speed never makes the charges jump.
 */
export function usePhases(speeds: readonly number[], playing: boolean): number[] {
  const [phases, setPhases] = useState<number[]>(() => speeds.map(() => 0));
  const speedRef = useRef(speeds);
  useEffect(() => {
    speedRef.current = speeds;
  });
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      // A frame timestamp can be slightly older than performance.now(): never run time backwards.
      const dt = Math.max(0, Math.min(0.05, (now - last) / 1000));
      last = now;
      setPhases((prev) => {
        const sp = speedRef.current;
        return sp.map((v, i) => (prev[i] ?? 0) + v * dt);
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);
  return phases.length === speeds.length ? phases : speeds.map((_, i) => phases[i] ?? 0);
}

export type Flow = {
  points: readonly Pt[];
  /** Speed in px per second along the points. Negative moves the other way, 0 stops the charges. */
  speed: number;
  color?: string;
  /** Distance between two charges, px. */
  spacing?: number;
  /** Radius of a charge, px. */
  r?: number;
};

/** Whether this component is on screen, so off-screen animations cost nothing. */
export function useOnScreen(ref: React.RefObject<Element | null>) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return visible;
}

/**
 * Charges moving along wires. Draw it inside an <svg>. Inside an AnimatedDiagram it follows that
 * diagram's Play and Pause. On its own it plays while on screen, unless the reader paused every
 * animation or the system asks for reduced motion; `paused` stops it from a button next to it.
 */
export function FlowLayer({ flows, paused = false }: { flows: readonly Flow[]; paused?: boolean }) {
  const ctx = useContext(PlayingContext);
  const ref = useRef<SVGGElement>(null);
  const visible = useOnScreen(ref);
  const startPaused = useStartPaused();
  const playing = ctx ?? (visible && !paused && !startPaused);
  const phases = usePhases(
    flows.map((f) => f.speed),
    playing,
  );

  return (
    <g ref={ref} pointerEvents="none" aria-hidden>
      {flows.map((f, fi) => {
        const total = pathLength(f.points);
        const spacing = f.spacing ?? 26;
        const n = Math.max(1, Math.floor(total / spacing));
        const gap = total / n;
        const dots = [];
        for (let i = 0; i < n; i++) {
          const [x, y] = pointAt(f.points, (phases[fi] ?? 0) + i * gap);
          dots.push(<circle key={i} cx={x} cy={y} r={f.r ?? 3.2} fill={f.color ?? "#fbbf24"} />);
        }
        return <g key={fi}>{dots}</g>;
      })}
    </g>
  );
}

/** A charge speed in px per second for a current, so a larger current visibly moves faster. */
export function speedFor(current: number, maxCurrent: number, fastest = 150) {
  if (!Number.isFinite(current) || maxCurrent <= 0) return 0;
  const k = Math.max(-1, Math.min(1, current / maxCurrent));
  return Math.sign(k) * (10 + 0.9 * fastest * Math.abs(k));
}

/** Standalone animations get a pause button; this keeps the state next to the demo that owns it. */
export function useDemoPause() {
  const [paused, setPaused] = useState(false);
  return { paused, toggle: () => setPaused((p) => !p) };
}
