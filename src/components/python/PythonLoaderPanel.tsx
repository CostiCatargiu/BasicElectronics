"use client";

import { useEffect, useState } from "react";
import { closeLoaderDetails, isLoading, useLoader, type LoaderState } from "@/lib/python";
import { useI18n, type TFn } from "@/i18n/client";

const mb = (bytes: number) => (bytes / 1024 / 1024).toFixed(1);

type StepState = "todo" | "active" | "done" | "error";

function steps(s: LoaderState, t: TFn): { label: string; detail?: string; state: StepState }[] {
  const failed = s.phase === "error";
  const runtimeDone = s.phase === "packages" || s.phase === "ready";
  return [
    {
      label: t("pyStepDownload"),
      detail: t("pyStepDownloadDetail"),
      state: s.phase === "runtime" ? "active" : runtimeDone ? "done" : failed ? "error" : "todo",
    },
    {
      label: t("pyStepLibs"),
      detail: s.phase === "packages" ? s.text.replace(/^Loading /, "") : t("pyStepLibsDetail"),
      state: s.phase === "packages" ? "active" : s.phase === "ready" ? "done" : "todo",
    },
    { label: t("pyStepRun"), state: s.phase === "ready" ? "active" : "todo" },
  ];
}

function StepIcon({ state }: { state: StepState }) {
  if (state === "done") return <span className="grid h-5 w-5 place-items-center rounded-full bg-emerald-500/20 text-xs text-emerald-300">✓</span>;
  if (state === "active") return <span className="h-5 w-5 animate-spin rounded-full border-2 border-accent-2 border-t-transparent" />;
  if (state === "error") return <span className="grid h-5 w-5 place-items-center rounded-full bg-red-500/20 text-xs text-red-300">!</span>;
  return <span className="h-5 w-5 rounded-full border-2 border-white/15 light:border-foreground/20" />;
}

export function PythonLoaderPanel() {
  const { t } = useI18n();
  const s = useLoader();
  const [now, setNow] = useState(0);

  const loading = isLoading(s.phase);
  const visible = s.panel === "open" || (s.panel === "auto" && ((loading && s.waiting > 0) || s.phase === "error"));

  useEffect(() => {
    if (!visible || !loading) return;
    const id = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(id);
  }, [visible, loading]);

  if (!visible || s.phase === "idle") return null;

  const total = s.files.reduce((sum, f) => sum + f.loaded, 0);
  const elapsed = s.startedAt && now > s.startedAt ? (now - s.startedAt) / 1000 : 0;
  const speed = elapsed > 0.5 ? total / elapsed : 0;
  const shown = s.files.slice(-6);
  const hidden = s.files.length - shown.length;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed right-4 bottom-4 z-50 w-[min(24rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-border bg-panel/95 shadow-2xl shadow-black/50 backdrop-blur"
    >
      <div className="flex items-start gap-3 border-b border-border bg-gradient-to-r from-accent/25 to-accent-2/10 px-4 py-3">
        <span className="text-xl" aria-hidden>
          🐍
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-semibold">{s.phase === "error" ? t("pyErrorTitle") : s.phase === "ready" ? t("pyReadyTitle") : t("pySettingUp")}</p>
          {loading && (
            <p className="text-xs text-foreground/60">
              {t("pyStats", { s: elapsed.toFixed(0), mb: mb(total) })}
              {speed > 0 ? t("pySpeed", { mb: mb(speed) }) : ""}
            </p>
          )}
        </div>
        <button
          onClick={closeLoaderDetails}
          className="rounded-md px-2 text-lg leading-none text-foreground/50 hover:bg-soft-strong hover:text-foreground"
          aria-label={t("close")}
        >
          ×
        </button>
      </div>

      <div className="space-y-3 px-4 py-3">
        {s.phase === "error" ? (
          <div className="space-y-2 text-sm">
            <p className="text-red-300">{s.text}</p>
            <p className="text-foreground/70">{t("pyBlocked")}</p>
          </div>
        ) : (
          <>
            <ol className="space-y-2">
              {steps(s, t).map((st) => (
                <li key={st.label} className="flex items-start gap-3">
                  <StepIcon state={st.state} />
                  <div className="min-w-0 text-sm">
                    <p className={st.state === "todo" ? "text-foreground/50" : "text-foreground"}>{st.label}</p>
                    {st.detail && st.state !== "todo" && (
                      <p className="truncate text-xs text-foreground/50" title={st.detail}>
                        {st.detail}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>

            {s.files.length > 0 && (
              <div className="rounded-lg bg-inset p-2.5">
                <p className="mb-1.5 text-[11px] font-semibold tracking-wider text-foreground/50 uppercase">{t("pyFiles")}</p>
                <ul className="space-y-1 font-mono text-[11px]">
                  {hidden > 0 && <li className="text-foreground/40">{t("pyMore", { n: hidden })}</li>}
                  {shown.map((f) => (
                    <li key={f.file} className="flex items-center gap-2">
                      <span className={`w-3 ${f.done ? "text-emerald-300" : "text-accent-2"}`}>{f.done ? "✓" : "↓"}</span>
                      <span className="min-w-0 flex-1 truncate text-foreground/80" title={f.file}>
                        {f.file}
                      </span>
                      <span className="text-foreground/50">{mb(f.loaded)} MB</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <p className="text-xs leading-relaxed text-foreground/55">{t("pySlowOnce")}</p>
          </>
        )}
      </div>
    </div>
  );
}
