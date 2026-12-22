"use client";

import { useState, type ReactNode } from "react";
import { record } from "@/lib/progress";
import { useI18n } from "@/i18n/client";

/** Small stable hash, so a quiz without an id still gets the same id on every visit. */
function hash(s: string) {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return h.toString(36);
}

/** The lesson slug in the address: /en/lessons/<slug> or /ro/lessons/<slug>. */
export function lessonSlugFromPath() {
  const m = window.location.pathname.match(/^\/(?:en|ro)\/lessons\/([^/]+)/);
  return m?.[1] ?? "other";
}

export function Quiz({
  id,
  question,
  options,
  answer,
  explanation,
}: {
  /** Stable id for progress tracking. Use the same id in the English and the Romanian lesson. */
  id?: string;
  question: ReactNode;
  options: string[];
  /** Index of the correct option, starting at 0. */
  answer: number;
  explanation?: ReactNode;
}) {
  const { t } = useI18n();
  const [picked, setPicked] = useState<number | null>(null);
  const correct = picked === answer;

  const pick = (i: number) => {
    // Only the first answer counts for the teacher's statistics.
    if (picked === null) {
      const qid = id ?? hash(typeof question === "string" ? question : options.join("|"));
      record("quiz", `${lessonSlugFromPath()}/${qid}`, i === answer ? 1 : 0, 1, "first");
    }
    setPicked(i);
  };

  // Short options share one row, longer ones two per row, so the quiz stays a few lines high.
  const longest = Math.max(...options.map((o) => o.length));
  const cols = longest <= 16 && options.length <= 4 ? "grid-cols-2 sm:grid-cols-4" : longest <= 70 ? "sm:grid-cols-2" : "";

  return (
    <div data-wide className="not-prose my-4 rounded-xl border border-border bg-panel/70 px-4 py-3">
      <div className="mb-2.5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="shrink-0 text-[11px] font-bold tracking-wider text-accent-2 uppercase">{t("checkYourself")}</span>
        <div className="min-w-0 flex-1 font-medium">{question}</div>
      </div>
      <div className={`grid gap-2 ${cols}`}>
        {options.map((opt, i) => {
          const chosen = picked === i;
          const reveal = picked !== null && i === answer;
          return (
            <button
              key={i}
              onClick={() => pick(i)}
              className={`rounded-lg border px-3 py-1.5 text-left text-sm transition ${
                reveal
                  ? "border-emerald-400/70 bg-emerald-400/15"
                  : chosen
                    ? "border-red-400/70 bg-red-400/15"
                    : "border-border hover:border-accent/60 hover:bg-soft"
              }`}
            >
              <span className="mr-2 font-mono text-foreground/50">{String.fromCharCode(65 + i)}.</span>
              {opt}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <div className={`pop-in mt-2.5 text-sm ${correct ? "text-emerald-300" : "text-red-300"}`}>
          {correct ? t("correct") : t("notQuite")}
          {explanation && <span className="text-foreground/80">{explanation}</span>}
        </div>
      )}
    </div>
  );
}
