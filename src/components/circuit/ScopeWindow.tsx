"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

type Rect = { x: number; y: number; w: number; h: number };

const MIN_W = 420;
const MIN_H = 220;

/** Keeps a window inside the browser viewport, with at least its title bar reachable. */
function clampRect(r: Rect): Rect {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const w = Math.max(MIN_W, Math.min(vw - 16, r.w));
  const h = Math.max(MIN_H, Math.min(vh - 16, r.h));
  return { w, h, x: Math.max(8 - w + 120, Math.min(vw - 120, r.x)), y: Math.max(8, Math.min(vh - 40, r.y)) };
}

export type WindowTexts = { dock: string; popout: string; minimize: string; restore: string; maximize: string; drag: string; resize: string };

/**
 * A window inside the page: drag it by its title bar, resize it from the lower right corner, minimise it to
 * its title bar, maximise it, or put it back in the page (dock). Its place and size are kept in localStorage.
 * It is drawn in `container` (the page, or the element shown full screen), above everything else.
 */
export function FloatingWindow({
  title,
  storageKey,
  container,
  onDock,
  onPopout,
  t,
  children,
}: {
  title: ReactNode;
  storageKey: string;
  container: HTMLElement | null;
  onDock: () => void;
  onPopout?: () => void;
  t: WindowTexts;
  children: ReactNode;
}) {
  const [rect, setRect] = useState<Rect>({ x: 80, y: 90, w: 980, h: 640 });
  const [minimized, setMinimized] = useState(false);
  const [maximized, setMaximized] = useState(false);
  const drag = useRef<{ kind: "move" | "size"; px: number; py: number; start: Rect } | null>(null);

  useEffect(() => {
    let r: Rect = { x: Math.max(16, window.innerWidth - 980), y: 80, w: Math.min(960, window.innerWidth - 32), h: Math.min(520, window.innerHeight - 120) };
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) ?? "null");
      if (saved && [saved.x, saved.y, saved.w, saved.h].every((v) => typeof v === "number")) r = saved;
    } catch {
      // a damaged entry: use the default place
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setRect(clampRect(r));
    const onResize = () => setRect((p) => clampRect(p));
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [storageKey]);

  const save = (r: Rect) => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(r));
    } catch {
      // private mode
    }
  };

  const begin = (kind: "move" | "size", e: React.PointerEvent) => {
    if (maximized) return;
    if ((e.target as HTMLElement).closest("button")) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { kind, px: e.clientX, py: e.clientY, start: rect };
  };
  const move = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.px;
    const dy = e.clientY - d.py;
    setRect(clampRect(d.kind === "move" ? { ...d.start, x: d.start.x + dx, y: d.start.y + dy } : { ...d.start, w: d.start.w + dx, h: d.start.h + dy }));
  };
  const end = () => {
    if (drag.current) save(rect);
    drag.current = null;
  };

  if (!container) return null;
  const style: React.CSSProperties = maximized ? { left: 8, top: 8, width: "calc(100vw - 16px)", height: "calc(100vh - 16px)" } : { left: rect.x, top: rect.y, width: rect.w, height: minimized ? undefined : rect.h };
  const btn = "grid h-7 min-w-7 place-items-center rounded-md px-1.5 text-[12px] text-foreground/75 hover:bg-soft-strong hover:text-foreground";

  return createPortal(
    <div
      role="dialog"
      aria-label={typeof title === "string" ? title : undefined}
      className="fixed z-[60] flex flex-col overflow-hidden rounded-xl border border-border bg-panel text-foreground shadow-2xl shadow-black/50"
      style={style}
    >
      <div
        className={`flex shrink-0 items-center gap-2 border-b border-border bg-background/70 px-2 py-1 select-none ${maximized ? "" : "cursor-move"}`}
        onPointerDown={(e) => begin("move", e)}
        onPointerMove={move}
        onPointerUp={end}
        onDoubleClick={() => setMaximized((m) => !m)}
        title={t.drag}
      >
        <span className="text-foreground/40" aria-hidden>
          ⠿
        </span>
        <span className="min-w-0 flex-1 truncate text-[12px] font-semibold tracking-wider text-foreground/75 uppercase">{title}</span>
        <button type="button" className={btn} onClick={() => setMinimized((m) => !m)} title={minimized ? t.restore : t.minimize} aria-label={minimized ? t.restore : t.minimize}>
          {minimized ? "▢" : "–"}
        </button>
        <button type="button" className={btn} onClick={() => setMaximized((m) => !m)} title={maximized ? t.restore : t.maximize} aria-label={maximized ? t.restore : t.maximize}>
          {maximized ? "❐" : "□"}
        </button>
        {onPopout && (
          <button type="button" className={btn} onClick={onPopout} title={t.popout} aria-label={t.popout}>
            ↗
          </button>
        )}
        <button type="button" className={btn} onClick={onDock} title={t.dock} aria-label={t.dock}>
          ⤓
        </button>
      </div>
      {!minimized && <div className="flex min-h-0 flex-1 flex-col overflow-auto p-1.5 [&>*]:min-h-0 [&>*]:flex-1">{children}</div>}
      {!minimized && !maximized && (
        <div
          className="absolute right-1 bottom-1 h-5 w-5 cursor-nwse-resize rounded-br-lg"
          style={{ background: "linear-gradient(135deg, transparent 55%, var(--accent) 55%, var(--accent) 62%, transparent 62%, transparent 72%, var(--accent) 72%, var(--accent) 79%, transparent 79%)", opacity: 0.8 }}
          onPointerDown={(e) => begin("size", e)}
          onPointerMove={move}
          onPointerUp={end}
          title={t.resize}
          aria-hidden
        />
      )}
    </div>,
    container,
  );
}

/**
 * A separate browser window (for a second screen) that shows `children` with the page's styles and theme.
 * Closing that window calls `onClose`. If the browser blocks the window, `onBlocked` is called instead.
 */
export function PopoutWindow({ title, onClose, onBlocked, children }: { title: string; onClose: () => void; onBlocked: () => void; children: ReactNode }) {
  const [box, setBox] = useState<HTMLElement | null>(null);
  const closeRef = useRef(onClose);
  const blockedRef = useRef(onBlocked);
  useEffect(() => {
    closeRef.current = onClose;
    blockedRef.current = onBlocked;
  });

  useEffect(() => {
    const win = window.open("", "elc-scope", `width=${Math.min(1200, screen.availWidth)},height=${Math.min(860, screen.availHeight)}`);
    if (!win) {
      blockedRef.current();
      return;
    }
    const doc = win.document;
    doc.title = title;
    // The page's styles: linked stylesheets with absolute addresses, and inline <style> blocks.
    doc.head.innerHTML = "";
    for (const node of Array.from(document.querySelectorAll('link[rel="stylesheet"], style'))) {
      if (node instanceof HTMLLinkElement) {
        const l = doc.createElement("link");
        l.rel = "stylesheet";
        l.href = node.href;
        doc.head.appendChild(l);
      } else doc.head.appendChild(doc.importNode(node, true));
    }
    // The theme and the fonts are set as attributes and classes on <html> and <body>.
    for (const a of Array.from(document.documentElement.attributes)) doc.documentElement.setAttribute(a.name, a.value);
    doc.body.className = document.body.className;
    doc.body.style.margin = "0";
    doc.body.style.padding = "12px";
    doc.body.innerHTML = "";
    const div = doc.createElement("div");
    // The content fills the window, so a scope that fills its parent takes the whole height.
    div.style.height = "calc(100vh - 24px)";
    doc.body.appendChild(div);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setBox(div);
    const gone = () => closeRef.current();
    win.addEventListener("pagehide", gone);
    const opener = () => win.close();
    window.addEventListener("pagehide", opener);
    return () => {
      win.removeEventListener("pagehide", gone);
      window.removeEventListener("pagehide", opener);
      win.close();
    };
    // The window opens once; its title is set when it opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return box ? createPortal(children, box) : null;
}
