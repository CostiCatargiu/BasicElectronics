"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { TabBar } from "../ui/TabBar";
import { Sub } from "./Sub";

/** The engineering sheet of one component, already in the reader's language. */
export type DetailView = {
  params: { name: string; sym?: string; typical: string; why: string }[];
  choose: { title: string; text: string }[];
  example: { title: string; given: string[]; steps: string[]; result: string };
  parts: { part: string; kind: string; specs: string; use: string }[];
  mistakes: { wrong: string; right: string }[];
  lessons: { href: string; lessonN: string; lessonTitle: string; emoji: string; number: string; section: string }[];
};

/** The overview tab of one component, already in the reader's language. */
export type OverviewView = {
  definition: string;
  how: string[];
  types: { name: string; text: string }[];
  uses: { title: string; text: string; example?: string }[];
  properties: { title: string; text: string }[];
  watch: string[];
};

export type OverviewTexts = {
  definition: string;
  how: string;
  types: string;
  uses: string;
  properties: string;
  watch: string;
  example: string;
  values: string;
  tip: string;
};

type OverviewSection = "how" | "types" | "uses" | "properties" | "watch";

/**
 * The overview: the definition stays on top, with the formula and the typical values. The rest is split into
 * sections the reader opens one at a time: how it works, kinds, uses, properties, what to watch when choosing.
 */
export function OverviewBody({
  o,
  t,
  color,
  formula,
  values,
  tip,
}: {
  o: OverviewView;
  t: OverviewTexts;
  color: string;
  formula?: ReactNode;
  values: string;
  tip?: string;
}) {
  // The open section stays when the reader moves to another component.
  const [section, setSection] = useState<OverviewSection>("how");
  const head = "mb-2 text-[11px] font-semibold tracking-wider text-foreground/50 uppercase";
  const sections: { value: OverviewSection; label: string; n: number }[] = [
    { value: "how", label: t.how, n: o.how.length },
    { value: "types", label: t.types, n: o.types.length },
    { value: "uses", label: t.uses, n: o.uses.length },
    { value: "properties", label: t.properties, n: o.properties.length },
    { value: "watch", label: t.watch, n: o.watch.length },
  ];
  return (
    <div className="space-y-5">
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <section>
          <h3 className={head}>{t.definition}</h3>
          <p className="text-[17px] leading-relaxed text-foreground/90">
            <Sub text={o.definition} />
          </p>
        </section>
        <div className="space-y-3">
          {formula}
          <p className="text-sm text-foreground/75">
            <span className="font-semibold text-foreground/90">{t.values}: </span>
            <Sub text={values} />
          </p>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-border">
        <div className="overflow-x-auto border-b border-border bg-soft/60 px-2">
          <TabBar
            value={section}
            onChange={setSection}
            label={t.definition}
            className="flex min-w-max gap-1 py-1.5 text-sm"
            items={sections.map((s) => ({
              value: s.value,
              label: (
                <>
                  {s.label} <span className="ml-0.5 text-xs opacity-60">{s.n}</span>
                </>
              ),
            }))}
            tabClassName="rounded-md border border-transparent px-3 py-1 font-medium text-foreground/70 hover:bg-soft-strong data-[state=active]:border-border data-[state=active]:bg-panel data-[state=active]:text-foreground"
          />
        </div>
        <div className="p-4" style={{ borderTop: `2px solid ${color}55` }}>
          {section === "how" && (
            <div className="grid gap-4 text-foreground/85 lg:grid-cols-2 2xl:grid-cols-3">
              {o.how.map((p) => (
                <p key={p} className="leading-relaxed">
                  <Sub text={p} />
                </p>
              ))}
            </div>
          )}
          {section === "types" && <TypesList o={o} color={color} />}
          {section === "uses" && <UsesList o={o} t={t} color={color} />}
          {section === "properties" && <PropertiesList o={o} />}
          {section === "watch" && <WatchList o={o} t={t} color={color} tip={tip} />}
        </div>
      </div>
    </div>
  );
}

function TypesList({ o, color }: { o: OverviewView; color: string }) {
  return (
    <div className="grid gap-2.5 md:grid-cols-2 2xl:grid-cols-3">
      {o.types.map((x) => (
        <div key={x.name} className="rounded-xl border border-border bg-background/40 p-3" style={{ borderLeft: `3px solid ${color}` }}>
          <p className="font-semibold">
            <Sub text={x.name} />
          </p>
          <p className="mt-1 text-sm text-foreground/75">
            <Sub text={x.text} />
          </p>
        </div>
      ))}
    </div>
  );
}

function UsesList({ o, t, color }: { o: OverviewView; t: OverviewTexts; color: string }) {
  return (
    <div className="grid gap-2.5 md:grid-cols-2">
      {o.uses.map((u) => (
        <div key={u.title} className="flex flex-col rounded-xl p-3" style={{ background: `${color}12` }}>
          <p className="font-semibold">
            <Sub text={u.title} />
          </p>
          <p className="mt-1 text-sm text-foreground/80">
            <Sub text={u.text} />
          </p>
          {u.example && (
            <p className="mt-2 rounded-lg bg-background/50 px-2.5 py-1.5 text-[13px] text-foreground/80">
              <span className="font-semibold" style={{ color }}>
                {t.example}:{" "}
              </span>
              <Sub text={u.example} />
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

function PropertiesList({ o }: { o: OverviewView }) {
  return (
    <ul className="grid gap-3 lg:grid-cols-2">
      {o.properties.map((p) => (
        <li key={p.title} className="rounded-xl bg-background/40 p-3 text-sm">
          <p className="font-semibold">
            <Sub text={p.title} />
          </p>
          <p className="mt-1 text-foreground/80">
            <Sub text={p.text} />
          </p>
        </li>
      ))}
    </ul>
  );
}

function WatchList({ o, t, color, tip }: { o: OverviewView; t: OverviewTexts; color: string; tip?: string }) {
  return (
    <div className="max-w-4xl">
      <ul className="space-y-2">
        {o.watch.map((w) => (
          <li key={w} className="flex gap-2.5">
            <span style={{ color }}>✓</span>
            <span className="text-foreground/85">
              <Sub text={w} />
            </span>
          </li>
        ))}
      </ul>
      {tip && (
        <p className="mt-4 rounded-lg border-l-4 border-amber-400/70 bg-amber-400/5 px-3 py-2 text-sm text-foreground/80">
          <span className="font-semibold">💡 {t.tip}: </span>
          <Sub text={tip} />
        </p>
      )}
    </div>
  );
}

export type DetailTab = "overview" | "params" | "choose" | "example" | "parts" | "mistakes" | "course";

export type DetailTexts = {
  tabs: Record<DetailTab, string>;
  colParam: string;
  colSymbol: string;
  colTypical: string;
  colWhy: string;
  colPart: string;
  colKind: string;
  colSpecs: string;
  colUse: string;
  given: string;
  steps: string;
  result: string;
  partsNote: string;
  courseIntro: string;
  mistakesWrong: string;
  mistakesRight: string;
};

export function DetailTabBar({ tab, onChange, t, color }: { tab: DetailTab; onChange: (t: DetailTab) => void; t: DetailTexts; color: string }) {
  const order: DetailTab[] = ["overview", "params", "choose", "example", "parts", "mistakes", "course"];
  return (
    <div className="overflow-x-auto border-b border-border px-3" style={{ background: `${color}0d` }}>
      <TabBar
        value={tab}
        onChange={onChange}
        label={t.tabs.overview}
        className="flex min-w-max gap-1 py-1.5 text-sm"
        items={order.map((v) => ({ value: v, label: t.tabs[v] }))}
        tabClassName="rounded-md px-3 py-1 font-medium text-foreground/70 hover:bg-soft-strong data-[state=active]:bg-accent data-[state=active]:text-white"
      />
    </div>
  );
}

/** The content of every tab except the overview, which stays in the card itself. */
export function DetailBody({ tab, d, t, color }: { tab: Exclude<DetailTab, "overview">; d: DetailView; t: DetailTexts; color: string }) {
  switch (tab) {
    case "params":
      return (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm">
            <thead>
              <tr className="border-b border-border text-left text-[11px] tracking-wider text-foreground/50 uppercase">
                <th className="w-[20%] py-2 pr-3 font-semibold">{t.colParam}</th>
                <th className="w-[9%] px-3 py-2 font-semibold">{t.colSymbol}</th>
                <th className="w-[28%] px-3 py-2 font-semibold">{t.colTypical}</th>
                <th className="py-2 pl-3 font-semibold">{t.colWhy}</th>
              </tr>
            </thead>
            <tbody>
              {d.params.map((p) => (
                <tr key={p.name} className="border-b border-border/50 align-top last:border-0">
                  <td className="py-2 pr-3 font-semibold">{p.name}</td>
                  <td className="px-3 py-2 font-mono text-[13px] whitespace-nowrap" style={{ color }}>
                    {p.sym ? <Sub text={p.sym} /> : "–"}
                  </td>
                  <td className="px-3 py-2 text-foreground/80">
                    <Sub text={p.typical} />
                  </td>
                  <td className="py-2 pl-3 text-foreground/75">
                    <Sub text={p.why} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "choose":
      return (
        <ol className="grid gap-3 md:grid-cols-2">
          {d.choose.map((s, i) => (
            <li key={s.title} className="flex gap-3 rounded-xl border border-border bg-background/40 p-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white" style={{ background: color }}>
                {i + 1}
              </span>
              <div className="min-w-0">
                <p className="font-semibold leading-snug">{s.title}</p>
                <p className="mt-1 text-sm text-foreground/75">
                  <Sub text={s.text} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      );
    case "example":
      return (
        <div>
          <h3 className="text-lg font-semibold">{d.example.title}</h3>
          <div className="mt-3 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
            <section className="rounded-xl bg-soft p-4">
              <h4 className="mb-2 text-[11px] font-semibold tracking-wider text-foreground/50 uppercase">{t.given}</h4>
              <ul className="list-disc space-y-1 pl-5 text-sm text-foreground/85">
                {d.example.given.map((g) => (
                  <li key={g}>
                    <Sub text={g} />
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h4 className="mb-2 text-[11px] font-semibold tracking-wider text-foreground/50 uppercase">{t.steps}</h4>
              <ol className="space-y-2 text-sm">
                {d.example.steps.map((s, i) => (
                  <li key={s} className="flex gap-2.5">
                    <span className="mt-0.5 font-mono text-xs font-bold" style={{ color }}>
                      {i + 1}.
                    </span>
                    <span className="text-foreground/85">
                      <Sub text={s} />
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          </div>
          <p className="mt-4 rounded-lg border-l-4 px-3 py-2 text-sm" style={{ borderColor: color, background: `${color}14` }}>
            <span className="font-semibold">✔ {t.result}: </span>
            <Sub text={d.example.result} />
          </p>
        </div>
      );
    case "parts":
      return (
        <div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-sm">
              <thead>
                <tr className="border-b border-border text-left text-[11px] tracking-wider text-foreground/50 uppercase">
                  <th className="w-[20%] py-2 pr-3 font-semibold">{t.colPart}</th>
                  <th className="w-[22%] px-3 py-2 font-semibold">{t.colKind}</th>
                  <th className="w-[30%] px-3 py-2 font-semibold">{t.colSpecs}</th>
                  <th className="py-2 pl-3 font-semibold">{t.colUse}</th>
                </tr>
              </thead>
              <tbody>
                {d.parts.map((p) => (
                  <tr key={p.part} className="border-b border-border/50 align-top last:border-0">
                    <td className="py-2 pr-3 font-mono text-[13px] font-semibold">{p.part}</td>
                    <td className="px-3 py-2 text-foreground/80">{p.kind}</td>
                    <td className="px-3 py-2 text-foreground/80">
                      <Sub text={p.specs} />
                    </td>
                    <td className="py-2 pl-3 text-foreground/75">{p.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-foreground/55">{t.partsNote}</p>
        </div>
      );
    case "mistakes":
      return (
        <div className="grid gap-3 md:grid-cols-2">
          {d.mistakes.map((m) => (
            <div key={m.wrong} className="overflow-hidden rounded-xl border border-border">
              <p className="border-b border-border bg-red-500/10 px-3 py-2 text-sm">
                <span className="font-semibold text-red-500">✗ {t.mistakesWrong}: </span>
                <Sub text={m.wrong} />
              </p>
              <p className="bg-emerald-500/5 px-3 py-2 text-sm">
                <span className="font-semibold text-emerald-500">✓ {t.mistakesRight}: </span>
                <Sub text={m.right} />
              </p>
            </div>
          ))}
        </div>
      );
    case "course":
      return (
        <div>
          <p className="mb-3 text-sm text-foreground/65">{t.courseIntro}</p>
          <ul className="grid gap-2 md:grid-cols-2">
            {d.lessons.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="flex items-start gap-3 rounded-xl border border-border bg-background/40 p-3 hover:border-accent/60 hover:bg-soft">
                  <span className="text-xl" aria-hidden>
                    {l.emoji}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-semibold tracking-wider text-foreground/50 uppercase">
                      {l.lessonN} · {l.lessonTitle}
                    </span>
                    <span className="block font-medium text-accent-2">
                      {l.number} {l.section} →
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      );
  }
}
