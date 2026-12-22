"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { saveHtml, savePng } from "./exportSheet";
import { Modal, ModalClose } from "@/components/ui/Modal";
import { setMotionPref, useMotionPref, useStartPaused } from "@/lib/motion";
import { useI18n } from "@/i18n/client";
import { PlayingContext } from "@/components/circuit/flow";

export type AnimStep = {
  /** Short caption shown under the diagram while this step is on screen. */
  label: ReactNode;
  /** How long the step stays on screen, in milliseconds (default 1800). */
  ms?: number;
};

type Props = {
  steps: AnimStep[];
  /** Renders the picture for one step. Change opacity, transform, fill or stroke between steps: they animate smoothly. */
  children: (step: number) => ReactNode;
  /** Describes the whole animation for screen readers. */
  ariaLabel: string;
  /** Short title shown above the picture. */
  title?: ReactNode;
  /** Text under the controls, as for a static diagram. */
  caption?: ReactNode;
  /** Limits the width: "full" (default), "md" (about 48rem) or "sm" (about 36rem). */
  size?: "full" | "md" | "sm";
};

const PauseIcon = () => (
  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor" aria-hidden>
    <rect x="3" y="2" width="3.5" height="12" rx="1" />
    <rect x="9.5" y="2" width="3.5" height="12" rx="1" />
  </svg>
);
const PlayIcon = () => (
  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor" aria-hidden>
    <path d="M4 2.5v11l9-5.5z" />
  </svg>
);

/**
 * A looping, step-by-step animated diagram: it plays like a GIF while it is on screen and shows a
 * caption for every step. A Pause button in the header (or a click on the picture) stops it; the
 * arrows step through it by hand. It starts paused when the reader chose "Pause all animations"
 * or the operating system asks for reduced motion.
 */
export function AnimatedDiagram({ steps, children, ariaLabel, title, caption, size = "full" }: Props) {
  const { t } = useI18n();
  const [step, setStep] = useState(0);
  // null until the reader presses play or pause here; until then the site-wide setting decides.
  const [paused, setPaused] = useState<boolean | null>(null);
  const [visible, setVisible] = useState(false);
  const startPaused = useStartPaused();
  const pref = useMotionPref();
  const rootRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const [overview, setOverview] = useState(false);
  const stopped = paused ?? startPaused;
  const playing = visible && !stopped;
  const ms = steps[step]?.ms ?? 1800;

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => setStep((s) => (s + 1) % steps.length), ms);
    return () => window.clearTimeout(t);
  }, [playing, step, ms, steps.length]);

  useEffect(() => {
    const list = listRef.current;
    const item = list?.querySelector<HTMLElement>("[data-active]");
    if (!list || !item) return;
    const top = item.offsetTop - list.offsetTop;
    if (top < list.scrollTop || top + item.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTo({ top: Math.max(0, top - 8), behavior: "smooth" });
  }, [step]);

  const toggle = () => setPaused(!stopped);
  const go = (to: number) => {
    setPaused(true);
    setStep((to + steps.length) % steps.length);
  };

  const width = { full: "", md: "mx-auto max-w-3xl", sm: "mx-auto max-w-xl" }[size];
  const btn = "grid h-7 w-7 shrink-0 place-items-center rounded-md text-foreground/70 hover:bg-soft-strong hover:text-foreground";

  return (
    <figure ref={rootRef} data-wide data-animated data-paused={stopped ? "" : undefined} className={`@container not-prose my-5 ${width}`}>
      <div className="diagram-frame overflow-hidden rounded-xl border border-border bg-panel/60 text-foreground">
        <div className="flex items-center gap-2 border-b border-border px-3 py-1.5 text-[13px] font-semibold">
          <span className="rounded-md bg-accent-2/15 px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-accent-2 uppercase">{t("animated")}</span>
          <span className="min-w-0 flex-1 truncate">{title}</span>
          <button
            type="button"
            onClick={() => setOverview(true)}
            title={t("animOverviewTitle")}
            className="flex shrink-0 items-center gap-1.5 rounded-lg border border-border bg-background/40 px-2 py-0.5 text-xs font-semibold text-foreground/80 transition hover:bg-soft-strong"
          >
            <span aria-hidden>▦</span>
            {t("animOverview")}
          </button>
          <button
            type="button"
            onClick={toggle}
            aria-pressed={stopped}
            data-anim-toggle
            className={`flex shrink-0 items-center gap-1.5 rounded-lg border px-2 py-0.5 text-xs font-semibold transition ${
              stopped ? "border-accent/60 bg-accent/15 text-foreground hover:bg-accent/25" : "border-border bg-background/40 text-foreground/80 hover:bg-soft-strong"
            }`}
            title={stopped ? t("playTitle") : t("pauseTitle")}
          >
            {stopped ? <PlayIcon /> : <PauseIcon />}
            {stopped ? t("play") : t("pause")}
          </button>
        </div>
        {/* Wide: the picture on the left, every step listed on the right (the current one highlighted). */}
        <div className="grid @[52rem]:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
          <div
            className="anim-stage flex cursor-pointer items-center overflow-x-auto p-2 sm:p-3"
            role="img"
            aria-label={ariaLabel}
            onClick={toggle}
            title={stopped ? t("clickToPlay") : t("clickToPause")}
          >
            <div className="w-full">
              <PlayingContext.Provider value={playing}>{children(step)}</PlayingContext.Provider>
            </div>
          </div>
          <ol
            ref={listRef}
            className="hidden max-h-[23rem] overflow-y-auto border-l border-border bg-background/25 p-1.5 text-[12.5px] leading-snug @[52rem]:block"
            aria-label={t("stepsAria")}
          >
            {steps.map((s, i) => (
              <li key={i}>
                <button
                  type="button"
                  data-active={i === step ? "" : undefined}
                  onClick={() => go(i)}
                  className={`flex w-full gap-2 rounded-md px-2 py-1.5 text-left transition ${
                    i === step ? "bg-accent-2/12 text-foreground ring-1 ring-accent-2/50" : i < step ? "text-foreground/55 hover:bg-soft-strong" : "text-foreground/70 hover:bg-soft-strong"
                  }`}
                >
                  <span
                    className={`mt-px grid h-[1.15rem] w-[1.15rem] shrink-0 place-items-center rounded-full font-mono text-[10px] font-bold ${
                      i === step ? "bg-accent-2 text-[#0b1020]" : i < step ? "bg-accent-2/25 text-accent-2" : "bg-foreground/10 text-foreground/60"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className="min-w-0">{s.label}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div className="flex items-center gap-2 border-t border-border bg-background/30 px-3 py-1.5">
          <button type="button" className={btn} onClick={() => go(step - 1)} aria-label={t("prevStepAria")}>
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M10 3L5 8l5 5" />
            </svg>
          </button>
          <button type="button" className={btn} onClick={() => go(step + 1)} aria-label={t("nextStepAria")}>
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M6 3l5 5-5 5" />
            </svg>
          </button>
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <div className="flex gap-1" role="tablist" aria-label={t("stepsAria")}>
              {steps.map((s, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={i === step}
                  aria-label={t("stepAria", { n: i + 1 })}
                  onClick={() => go(i)}
                  className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-foreground/15"
                >
                  {i < step && <span className="absolute inset-0 bg-accent-2/70" />}
                  {i === step &&
                    (playing ? (
                      <span key={step} className="anim-progress absolute inset-0 origin-left bg-accent-2" style={{ animationDuration: `${ms}ms` }} />
                    ) : (
                      <span className="absolute inset-0 bg-accent-2" />
                    ))}
                </button>
              ))}
            </div>
            {/* Narrow screens: the caption of the current step under the picture */}
            <p className="min-h-[1.25rem] text-xs leading-snug text-foreground/75 @[52rem]:hidden" aria-live="polite">
              <span className="mr-1.5 font-mono text-[11px] text-foreground/45">
                {step + 1}/{steps.length}
              </span>
              {steps[step]?.label}
            </p>
          </div>
          <span className="hidden font-mono text-[11px] text-foreground/45 @[52rem]:inline">
            {step + 1}/{steps.length}
          </span>
          <button
            type="button"
            onClick={() => setMotionPref(pref === "paused" ? "auto" : "paused")}
            className="hidden shrink-0 rounded-md px-2 py-0.5 text-[11px] text-foreground/50 hover:bg-soft-strong hover:text-foreground sm:block"
            title={t("pauseAllTitle")}
          >
            {pref === "paused" ? t("autoplayAll") : t("pauseAll")}
          </button>
        </div>
      </div>
      {caption && <figcaption className="mt-1.5 text-center text-[13px] text-foreground/60">{caption}</figcaption>}
      {overview && (
        <Overview steps={steps} title={title} caption={caption} onClose={() => setOverview(false)}>
          {children}
        </Overview>
      )}
    </figure>
  );
}

/**
 * Every step of a diagram on one page: the picture of each step (still) with its caption, in a grid.
 * It can be saved as one PNG image or as a standalone HTML page.
 */
function Overview({ steps, title, caption, onClose, children }: { steps: AnimStep[]; title?: ReactNode; caption?: ReactNode; onClose: () => void; children: (step: number) => ReactNode }) {
  const { t, locale } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState<"" | "png" | "html">("");

  const save = async (kind: "png" | "html") => {
    const root = ref.current;
    if (!root) return;
    setBusy(kind);
    try {
      const cells = Array.from(root.querySelectorAll<HTMLElement>("[data-ov-cell]"))
        .map((cell) => ({ svg: cell.querySelector<SVGSVGElement>("[data-ov-stage] svg")!, caption: cell.querySelector("[data-ov-caption]")?.textContent?.trim() ?? "" }))
        .filter((c) => c.svg);
      const meta = {
        title: root.querySelector("[data-ov-title]")?.textContent?.trim() || document.title,
        subtitle: root.querySelector("[data-ov-sub]")?.textContent?.trim() || undefined,
        stepWord: (n: number, total: number) => t("animStepOf", { n, total }),
        source: `${document.title.split(" | ")[0]} · ${window.location.origin}${window.location.pathname}`,
      };
      if (kind === "png") await savePng(cells, meta);
      else saveHtml(cells, meta, locale);
    } finally {
      setBusy("");
    }
  };

  const btn = "rounded-lg border px-3 py-1 text-[13px] font-semibold transition disabled:opacity-50";
  return (
    <Modal
      open
      onOpenChange={(o) => !o && onClose()}
      title={t("animOverview")}
      showTitle={false}
      overlayClassName="bg-black/75 backdrop-blur-sm"
      className="inset-3 flex flex-col sm:inset-6"
    >
      <div ref={ref} className="mx-auto flex max-h-full w-full max-w-[1600px] flex-col overflow-hidden rounded-xl border border-border bg-background text-foreground shadow-2xl">
        <div className="flex flex-wrap items-center gap-2 border-b border-border bg-panel px-4 py-2.5">
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-bold tracking-wider text-accent-2 uppercase">▦ {t("animOverview")} · {steps.length}</p>
            <p data-ov-title className="truncate text-[15px] font-semibold">
              {title}
            </p>
          </div>
          <button type="button" disabled={!!busy} onClick={() => void save("png")} className={`${btn} border-accent bg-accent text-white hover:brightness-110`}>
            {busy === "png" ? t("animSaving") : `⬇ ${t("animSavePng")}`}
          </button>
          <button type="button" disabled={!!busy} onClick={() => void save("html")} className={`${btn} border-border hover:bg-soft-strong`}>
            {busy === "html" ? t("animSaving") : `⬇ ${t("animSaveHtml")}`}
          </button>
          <ModalClose className={`${btn} border-border hover:bg-soft-strong`}>✕ {t("animClose")}</ModalClose>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto p-3">
          <p className="mb-3 text-[13px] text-foreground/60">
            {t("animOverviewHint")} {caption && <span data-ov-sub>{caption}</span>}
          </p>
          <PlayingContext.Provider value={false}>
            <div className="grid gap-3 md:grid-cols-2 2xl:grid-cols-3">
              {steps.map((s, i) => (
                <figure key={i} data-ov-cell className="m-0 flex flex-col overflow-hidden rounded-xl border border-border bg-panel/70">
                  <div className="flex items-center gap-2 border-b border-border px-3 py-1.5 text-[12.5px] font-semibold">
                    <span className="grid h-5 min-w-5 place-items-center rounded-full bg-accent-2 px-1 text-[11px] font-bold text-[#0b1020]">{i + 1}</span>
                    {t("animStepOf", { n: i + 1, total: steps.length })}
                  </div>
                  <div data-ov-stage className="anim-stage anim-static bg-inset p-1.5">
                    {children(i)}
                  </div>
                  <figcaption data-ov-caption className="px-3 py-2 text-[13px] leading-snug text-foreground/85">
                    {s.label}
                  </figcaption>
                </figure>
              ))}
            </div>
          </PlayingContext.Provider>
        </div>
      </div>
    </Modal>
  );
}
