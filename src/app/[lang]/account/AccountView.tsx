"use client";

import Link from "next/link";
import type { Lesson, Module } from "@/content/lessons";
import { isLessonDone, useRecords, type Records } from "@/lib/progress";
import { useUser } from "@/lib/user";
import { useI18n, type TFn } from "@/i18n/client";

function summarize(records: Records, slug: string, kind: "quiz" | "exercise", t: TFn) {
  const items = Object.entries(records).filter(([k]) => k.startsWith(`${kind}:${slug}/`));
  if (!items.length) return null;
  if (kind === "quiz") {
    const s = items.reduce((a, [, r]) => a + r.score, 0);
    const n = items.reduce((a, [, r]) => a + r.total, 0);
    return { label: `${s}/${n}`, pct: s / n };
  }
  const passed = items.filter(([, r]) => r.score >= r.total).length;
  return { label: t("passedOf", { p: passed, n: items.length }), pct: passed / items.length };
}

function Pill({ v }: { v: { label: string; pct: number } | null }) {
  if (!v) return <span className="text-foreground/30">–</span>;
  const color = v.pct >= 0.99 ? "text-emerald-300 bg-emerald-400/10" : v.pct >= 0.5 ? "text-amber-300 bg-amber-400/10" : "text-red-300 bg-red-400/10";
  return <span className={`rounded-md px-2 py-0.5 font-mono text-xs ${color}`}>{v.label}</span>;
}

export function AccountView({ lessons, modules }: { lessons: Lesson[]; modules: Module[] }) {
  const { t, href } = useI18n();
  const { status, user } = useUser();
  const records = useRecords();
  const done = lessons.filter((l) => isLessonDone(records, l.slug)).length;
  const exercises = Object.entries(records).filter(([k]) => k.startsWith("exercise:"));
  const passed = exercises.filter(([, r]) => r.score >= r.total).length;
  const quizzes = Object.entries(records).filter(([k]) => k.startsWith("quiz:"));
  const quizRight = quizzes.filter(([, r]) => r.score >= r.total).length;

  return (
    <>
      <h1 className="text-4xl font-bold tracking-tight">{user ? t("hi", { name: user.name.split(" ")[0] }) : t("myProgress")}</h1>
      {status !== "loading" && !user && (
        <p className="mt-3 rounded-xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-sm text-amber-200">
          {t("notSignedIn")}{" "}
          <Link href={href("/login")} className="font-semibold underline">
            {t("signIn")}
          </Link>{" "}
          {t("toKeepEverywhere")}
        </p>
      )}

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          { label: t("accLessons"), value: `${done} / ${lessons.length}` },
          { label: t("accExercises"), value: `${passed} / ${exercises.length || 0}` },
          { label: t("accQuiz"), value: `${quizRight} / ${quizzes.length || 0}` },
        ].map((c) => (
          <div key={c.label} className="rounded-2xl border border-border bg-panel/60 p-5">
            <p className="text-sm text-foreground/60">{c.label}</p>
            <p className="mt-1 text-3xl font-bold">{c.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 overflow-x-auto rounded-2xl border border-border">
        <table className="w-full text-sm">
          <thead className="bg-soft text-left text-xs text-foreground/60 uppercase">
            <tr>
              <th className="px-4 py-3">#</th>
              <th className="px-4 py-3">{t("colLesson")}</th>
              <th className="px-4 py-3">{t("colDone")}</th>
              <th className="px-4 py-3">{t("colQuiz")}</th>
              <th className="px-4 py-3">{t("colExercises")}</th>
            </tr>
          </thead>
          <tbody>
            {modules.map((m) => {
              const ls = lessons.filter((l) => l.module === m.id);
              if (!ls.length) return null;
              return (
                <ModuleRows key={m.id} lessons={ls} title={m.title} color={m.color} records={records} t={t} href={href} />
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}

function ModuleRows({ lessons, title, color, records, t, href }: { lessons: Lesson[]; title: string; color: string; records: Records; t: TFn; href: (p: string) => string }) {
  return (
    <>
      <tr>
        <td colSpan={5} className="border-t border-border bg-soft/50 px-4 py-2 text-xs font-semibold tracking-wider uppercase" style={{ color }}>
          {title}
        </td>
      </tr>
      {lessons.map((l) => (
        <tr key={l.slug} className="border-t border-border/60">
          <td className="px-4 py-2.5 text-foreground/50">{l.week}</td>
          <td className="px-4 py-2.5">
            <Link href={href(`/lessons/${l.slug}`)} className="hover:text-accent-2">
              {l.emoji} {l.title}
            </Link>
          </td>
          <td className="px-4 py-2.5">{isLessonDone(records, l.slug) ? <span className="text-emerald-300">✓</span> : <span className="text-foreground/30">–</span>}</td>
          <td className="px-4 py-2.5">
            <Pill v={summarize(records, l.slug, "quiz", t)} />
          </td>
          <td className="px-4 py-2.5">
            <Pill v={summarize(records, l.slug, "exercise", t)} />
          </td>
        </tr>
      ))}
    </>
  );
}
