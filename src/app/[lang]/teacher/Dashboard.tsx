"use client";

import Link from "next/link";
import { Fragment, useEffect, useMemo, useState } from "react";
import type { Lesson } from "@/content/lessons";
import { useUser } from "@/lib/user";
import { useI18n, type TFn } from "@/i18n/client";

type PerLesson = { done: boolean; quiz: [number, number]; exercise: [number, number] };
type Student = {
  id: number;
  name: string;
  email: string;
  lastActive: string;
  lessonsDone: number;
  perLesson: Record<string, PerLesson>;
  feedbackCount: number;
};
type LessonStat = {
  slug: string;
  title: string;
  week: number;
  completed: number;
  quizCorrectRate: number | null;
  exercisePassRate: number | null;
  exerciseAttempts: number;
  confused: number;
  clear: number;
};
type Feedback = { id: number; lesson: string; lessonTitle: string; mood: string; message: string; name: string; at: string };
type Overview = {
  students: Student[];
  lessons: LessonStat[];
  exercises: { item: string; students: number; passed: number; attempts: number }[];
  feedback: Feedback[];
  loadedAt: number;
};

const pct = (v: number | null) => (v === null ? "–" : `${Math.round(v * 100)}%`);
const since = (iso: string, now: number, t: TFn) => {
  const d = (now - new Date(iso.replace(" ", "T") + "Z").getTime()) / 86400000;
  if (d < 1) return t("dashToday");
  if (d < 2) return t("dashYesterday");
  return t("dashDaysAgo", { n: Math.floor(d) });
};

function Bar({ value, max, color = "from-accent to-accent-2" }: { value: number; max: number; color?: string }) {
  return (
    <div className="h-2 w-24 overflow-hidden rounded-full bg-soft-strong">
      <div className={`h-full rounded-full bg-gradient-to-r ${color}`} style={{ width: `${max ? (100 * value) / max : 0}%` }} />
    </div>
  );
}

function cellColor(p?: PerLesson) {
  if (!p) return "bg-soft-strong";
  if (p.done) return "bg-emerald-500";
  if (p.quiz[1] || p.exercise[1]) return "bg-amber-400";
  return "bg-soft-strong";
}

export function Dashboard({ lessons }: { lessons: Lesson[] }) {
  const { t, href } = useI18n();
  const { status, user } = useUser();
  const [data, setData] = useState<Overview | null>(null);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<number | null>(null);
  const [fbFilter, setFbFilter] = useState<"all" | "confused">("all");
  const title = (slug: string, fallback: string) => lessons.find((l) => l.slug === slug)?.title ?? fallback;

  useEffect(() => {
    if (user?.role !== "teacher") return;
    const load = () =>
      fetch("/api/teacher/overview", { cache: "no-store" })
        .then(async (r) => (r.ok ? setData({ ...(await r.json()), loadedAt: Date.now() }) : setError((await r.json()).error)))
        .catch(() => setError(t("dashLoadError")));
    load();
    // Refresh every minute while the dashboard is open during class.
    const id = setInterval(load, 60000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const students = useMemo(
    () =>
      (data?.students ?? []).filter(
        (s) => !query || s.name.toLowerCase().includes(query.toLowerCase()) || s.email.toLowerCase().includes(query.toLowerCase()),
      ),
    [data, query],
  );

  if (status === "loading") return <p className="text-foreground/60">{t("dashLoading")}</p>;
  if (!user)
    return (
      <p>
        {t("dashSignInA")}{" "}
        <Link href={href("/login")} className="text-accent-2 underline">
          {t("dashSignInB")}
        </Link>{" "}
        {t("dashSignInC")}
      </p>
    );
  if (user.role !== "teacher")
    return (
      <div className="rounded-xl border border-border bg-panel p-6">
        <h1 className="text-2xl font-bold">{t("dashOnlyTitle")}</h1>
        <p className="mt-2 text-foreground/70">{t("dashOnlyText")}</p>
      </div>
    );
  if (error) return <p className="text-red-300">{error}</p>;
  if (!data) return <p className="text-foreground/60">{t("dashLoadingClass")}</p>;

  const n = data.students.length;
  const weekAgo = data.loadedAt - 7 * 86400000;
  const active = data.students.filter((s) => new Date(s.lastActive.replace(" ", "T") + "Z").getTime() > weekAgo).length;
  const avgDone = n ? data.students.reduce((a, s) => a + s.lessonsDone, 0) / n : 0;
  const confused = data.feedback.filter((f) => f.mood === "confused").length;
  const feedback = data.feedback.filter((f) => fbFilter === "all" || f.mood === "confused");

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold tracking-wider text-amber-300 uppercase">{t("dashEyebrow")}</p>
          <h1 className="text-3xl font-bold tracking-tight">{t("dashTitle")}</h1>
        </div>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- a file download, not a page */}
        <a href="/api/teacher/export" className="rounded-lg border border-border bg-soft px-4 py-2 text-sm font-medium hover:bg-soft-strong">
          📥 {t("dashExport")}
        </a>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: t("dashLearners"), value: n, note: t("dashWithAccount") },
          { label: t("dashActive"), value: active, note: n ? t("dashActivePct", { p: Math.round((100 * active) / n) }) : "" },
          { label: t("dashAvgDone"), value: avgDone.toFixed(1), note: t("dashOfN", { n: lessons.length }) },
          { label: t("dashConfusedCount"), value: confused, note: t("dashReadBelow") },
        ].map((c) => (
          <div key={c.label} className="rounded-2xl border border-border bg-panel/60 p-5">
            <p className="text-sm text-foreground/60">{c.label}</p>
            <p className="mt-1 text-3xl font-bold">{c.value}</p>
            <p className="text-xs text-foreground/50">{c.note}</p>
          </div>
        ))}
      </div>

      <section>
        <h2 className="mb-3 text-xl font-bold">{t("dashLessons")}</h2>
        <div className="overflow-x-auto rounded-2xl border border-border">
          <table className="w-full text-sm">
            <thead className="bg-soft text-left text-xs text-foreground/60 uppercase">
              <tr>
                <th className="px-4 py-3">#</th>
                <th className="px-4 py-3">{t("colLesson")}</th>
                <th className="px-4 py-3">{t("dashColCompleted")}</th>
                <th className="px-4 py-3">{t("dashColQuizRight")}</th>
                <th className="px-4 py-3">{t("dashColExPassed")}</th>
                <th className="px-4 py-3">{t("dashColFeedback")}</th>
              </tr>
            </thead>
            <tbody>
              {data.lessons.map((l) => (
                <tr key={l.slug} className="border-t border-border/60">
                  <td className="px-4 py-2.5 text-foreground/50">{l.week}</td>
                  <td className="px-4 py-2.5">
                    <Link href={href(`/lessons/${l.slug}`)} className="hover:text-accent-2">
                      {title(l.slug, l.title)}
                    </Link>
                  </td>
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <Bar value={l.completed} max={n} />
                      <span className="font-mono text-xs text-foreground/60">
                        {l.completed}/{n}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-2.5 font-mono text-xs">{pct(l.quizCorrectRate)}</td>
                  <td className="px-4 py-2.5 font-mono text-xs">
                    {pct(l.exercisePassRate)}
                    {l.exerciseAttempts > 0 && <span className="ml-1 text-foreground/40">{t("dashTries", { n: l.exerciseAttempts })}</span>}
                  </td>
                  <td className="px-4 py-2.5 text-xs">
                    {l.clear > 0 && <span className="mr-2">👍 {l.clear}</span>}
                    {l.confused > 0 && <span className="font-semibold text-amber-300">🤔 {l.confused}</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold">{t("dashLearners")}</h2>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("dashFilter")}
            className="w-64 rounded-lg border border-border bg-inset px-3 py-1.5 text-sm outline-none focus:border-accent"
          />
        </div>
        <p className="mb-3 flex flex-wrap gap-4 text-xs text-foreground/60">
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-sm bg-emerald-500" /> {t("dashLegendDone")}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-sm bg-amber-400" /> {t("dashLegendStarted")}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-sm bg-soft-strong" /> {t("dashLegendNot")}
          </span>
        </p>
        {n === 0 ? (
          <p className="rounded-xl border border-dashed border-border p-8 text-center text-foreground/60">{t("dashNoLearners")}</p>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-border">
            <table className="w-full text-sm">
              <thead className="bg-soft text-left text-xs text-foreground/60 uppercase">
                <tr>
                  <th className="px-4 py-3">{t("dashColLearner")}</th>
                  <th className="px-4 py-3">{t("colDone")}</th>
                  <th className="px-4 py-3">{t("dashColLessons", { n: lessons.length })}</th>
                  <th className="px-4 py-3">{t("dashColLast")}</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s) => (
                  <Fragment key={s.id}>
                    <tr className="cursor-pointer border-t border-border/60 hover:bg-soft" onClick={() => setOpen(open === s.id ? null : s.id)}>
                      <td className="px-4 py-2.5">
                        <p className="font-medium">{s.name}</p>
                        <p className="text-xs text-foreground/50">{s.email}</p>
                      </td>
                      <td className="px-4 py-2.5">
                        <div className="flex items-center gap-2">
                          <Bar value={s.lessonsDone} max={lessons.length} color="from-emerald-500 to-emerald-400" />
                          <span className="font-mono text-xs">{s.lessonsDone}</span>
                        </div>
                      </td>
                      <td className="px-4 py-2.5">
                        <div className="flex gap-1">
                          {lessons.map((l) => (
                            <span key={l.slug} title={`${l.week}. ${l.title}`} className={`h-4 w-4 rounded-sm ${cellColor(s.perLesson[l.slug])}`} />
                          ))}
                        </div>
                      </td>
                      <td className="px-4 py-2.5 text-xs text-foreground/60">{since(s.lastActive, data.loadedAt, t)}</td>
                    </tr>
                    {open === s.id && (
                      <tr className="bg-inset">
                        <td colSpan={4} className="px-4 py-3">
                          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                            {lessons.map((l) => {
                              const p = s.perLesson[l.slug];
                              return (
                                <div key={l.slug} className="flex items-center justify-between gap-2 rounded-lg bg-panel px-3 py-2 text-xs">
                                  <span className="truncate">
                                    {l.week}. {l.title}
                                  </span>
                                  <span className="shrink-0 font-mono text-foreground/60">
                                    {p.done ? "✓ " : ""}
                                    {t("dashQuiz")} {p.quiz[1] ? `${p.quiz[0]}/${p.quiz[1]}` : "–"} · {t("dashEx")}{" "}
                                    {p.exercise[1] ? `${Math.round((100 * p.exercise[0]) / p.exercise[1])}%` : "–"}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {data.exercises.length > 0 && (
        <section>
          <h2 className="mb-1 text-xl font-bold">{t("dashExByDifficulty")}</h2>
          <p className="mb-3 text-sm text-foreground/60">{t("dashExHelp")}</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {data.exercises.slice(0, 10).map((e) => (
              <div key={e.item} className="flex items-center justify-between rounded-xl border border-border bg-panel/60 px-4 py-2.5 text-sm">
                <span className="font-mono text-xs">{e.item}</span>
                <span className="text-xs text-foreground/60">{t("dashPassedTries", { p: e.passed, s: e.students, a: e.attempts })}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-xl font-bold">{t("dashFeedback")}</h2>
          <div className="flex rounded-lg bg-inset p-1 text-xs">
            {(["all", "confused"] as const).map((f) => (
              <button key={f} onClick={() => setFbFilter(f)} className={`rounded-md px-3 py-1 ${fbFilter === f ? "bg-panel shadow" : "text-foreground/60"}`}>
                {f === "all" ? t("dashAll") : t("dashConfusedOnly")}
              </button>
            ))}
          </div>
        </div>
        {feedback.length === 0 ? (
          <p className="rounded-xl border border-dashed border-border p-8 text-center text-foreground/60">{t("dashNoFeedback")}</p>
        ) : (
          <ul className="space-y-2">
            {feedback.map((f) => (
              <li key={f.id} className="rounded-xl border border-border bg-panel/60 px-4 py-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-foreground/55">
                  <span>{f.mood === "confused" ? "🤔" : "👍"}</span>
                  <span className="font-medium text-foreground/80">{f.name || t("dashAnonymous")}</span>
                  <span>·</span>
                  <Link href={href(`/lessons/${f.lesson}`)} className="hover:text-accent-2">
                    {title(f.lesson, f.lessonTitle)}
                  </Link>
                  <span className="ml-auto">{since(f.at, data.loadedAt, t)}</span>
                </div>
                {f.message && <p className="mt-1.5 text-sm">{f.message}</p>}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
