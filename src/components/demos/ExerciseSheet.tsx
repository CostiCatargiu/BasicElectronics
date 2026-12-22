"use client";

import { useMemo, useState } from "react";
import { useI18n, useText } from "@/i18n/client";
import { DEFAULT_LAYERS, analyse, viewOverlay, type Analysis, type Method, type OverlayLayers } from "../circuit/analysis";
import { OverlayOver, OverlayUnder, overlayObstacles, overlayTags } from "../circuit/AnalysisOverlay";
import { BoardParts, boundsOf, circuitTopology, netNames, partNames, toSim, valueText, type BoardPart } from "../circuit/board";
import { exampleInfo } from "../circuit/example-info";
import { eng } from "../circuit/physics";
import { newState, simulate, sourceR, type SimResult } from "../circuit/solver";
import { StepList } from "../circuit/StepList";
import { CircuitDetails, usePlaygroundText, type Snapshot } from "./CircuitPlayground";

// A circuit from the workshop written up as a solved exercise: the statement (the figure, the data, what is asked),
// what the circuit does, the solution step by step beside its figure, the results, and the same answer by the other
// methods. It is the page a downloaded "HTML exercise" shows; there are no tools, only the problem and its answer.

const TXT = {
  en: {
    eyebrow: "Solved exercise · Learn Electronics",
    exercise: "Exercise",
    statement: "Statement",
    figure: "The circuit",
    given: "Given",
    asked: "Find",
    askNodes: "the potentials of the nodes {list} against N0 (the ground);",
    askCurrents: "the current in every branch;",
    askBjt: "the base current I_B, the collector current I_C, the voltage V_CE and the operating region of {p};",
    askMos: "the drain current I_D, the voltages V_GS and V_DS and the operating region of {p};",
    askDiode: "the current through {p} and the voltage across it;",
    askThevenin: "the Thévenin equivalent seen by {p};",
    askNorton: "the Norton equivalent seen by {p};",
    askBase: "the base current of {p} with Thévenin's theorem at its terminals;",
    askPower: "check the power balance.",
    about: "What the circuit does",
    solution: "Solution",
    method: "Method",
    figureSolution: "On the circuit",
    results: "Results",
    others: "The same answer by other methods",
    print: "Print",
    light: "Light page",
    dark: "Dark page",
    savedOn: "Written up on {d} from the circuit workshop. The values are those of the simulated circuit; each method reaches them step by step.",
    closed: "closed",
    open: "open",
    internal: "internal resistance r = {r}",
    ideal: "ideal",
    noSolution: "The DC methods do not apply to this circuit: {why}",
  },
  ro: {
    eyebrow: "Exercițiu rezolvat · Învață electronică",
    exercise: "Exercițiu",
    statement: "Enunț",
    figure: "Circuitul",
    given: "Se dau",
    asked: "Se cer",
    askNodes: "potențialele nodurilor {list} față de N0 (masa);",
    askCurrents: "curenții prin toate laturile;",
    askBjt: "curentul de bază I_B, curentul de colector I_C, tensiunea V_CE și regimul de funcționare al lui {p};",
    askMos: "curentul de drenă I_D, tensiunile V_GS și V_DS și regimul de funcționare al lui {p};",
    askDiode: "curentul prin {p} și tensiunea la bornele sale;",
    askThevenin: "generatorul echivalent Thévenin văzut de {p};",
    askNorton: "generatorul echivalent Norton văzut de {p};",
    askBase: "curentul de bază al lui {p} cu teorema lui Thévenin la bornele lui;",
    askPower: "verificați bilanțul puterilor.",
    about: "Ce face circuitul",
    solution: "Rezolvare",
    method: "Metoda",
    figureSolution: "Pe circuit",
    results: "Rezultate",
    others: "Același rezultat prin alte metode",
    print: "Tipărește",
    light: "Pagină deschisă",
    dark: "Pagină închisă",
    savedOn: "Redactat la {d} din atelierul de circuite. Valorile sunt cele ale circuitului simulat; fiecare metodă ajunge la ele pas cu pas.",
    closed: "închis",
    open: "deschis",
    internal: "rezistența internă r = {r}",
    ideal: "ideal",
    noSolution: "Metodele de curent continuu nu se aplică acestui circuit: {why}",
  },
};

const METHODS: Method[] = ["nodal", "mesh", "thevenin", "norton", "superposition"];

/** The circuit drawn without animation, with what the solution uses on it when `overlay` is given. */
function Figure({ parts, names, nets, op, analysis, layers, step, locale, label }: {
  parts: readonly BoardPart[];
  names: Record<string, string>;
  nets: Map<string, string>;
  op: SimResult;
  analysis?: Analysis;
  layers?: OverlayLayers;
  step?: number | null;
  locale: "en" | "ro";
  label: string;
}) {
  const overlay = analysis?.overlay && !analysis.problem && layers ? viewOverlay(analysis.overlay, layers, step != null ? analysis.steps[step]?.focus : null) : undefined;
  return (
    <svg viewBox={boundsOf(parts, 1.2, 1.8)} className="h-auto w-full rounded-xl border border-border bg-panel/60" role="img" aria-label={label}>
      <BoardParts
        parts={parts}
        result={op}
        phases={{}}
        broken={new Set()}
        names={names}
        nets={nets}
        hideCharges
        showNodes={!overlay}
        colorNets={!overlay}
        underlay={overlay ? <OverlayUnder overlay={overlay} /> : null}
        overlayArt={overlay ? <OverlayOver overlay={overlay} /> : null}
        extraTags={overlay ? overlayTags(overlay, locale) : undefined}
        extraObstacles={overlay ? overlayObstacles(overlay) : undefined}
        textScale={1.15}
      />
    </svg>
  );
}

export function ExerciseSheet({ snapshot, saved }: { snapshot: Snapshot; saved: string }) {
  const x = usePlaygroundText();
  const s = useText(TXT);
  const { locale: loc } = useI18n();
  const locale: "en" | "ro" = loc === "ro" ? "ro" : "en";
  const parts = snapshot.parts;
  const names = useMemo(() => partNames(parts), [parts]);
  const nets = useMemo(() => netNames(parts), [parts]);
  // The operating point: the circuit simulated until it settles (4 s), as the workshop shows it after a moment.
  const op = useMemo(() => {
    const state = newState();
    let r = simulate(toSim(parts, new Set()), state, 1e-3);
    for (let k = 0; k < 80; k++) r = simulate(toSim(parts, new Set()), state, 0.05);
    return r;
  }, [parts]);
  const target = parts.find((p) => p.id === snapshot.selected && p.kind !== "wire") ?? null;
  const solutions = useMemo(() => {
    const ctx = { locale, parts, broken: new Set<string>(), names, nets, op };
    return METHODS.map((m) => ({ m, a: analyse(m, ctx, target, target ? op.parts.get(target.id) : undefined) }));
  }, [locale, parts, names, nets, op, target]);
  const main = solutions.find((z) => z.m === snapshot.method && !z.a.problem) ?? solutions.find((z) => !z.a.problem) ?? solutions[0];
  const others = solutions.filter((z) => z !== main && !z.a.problem);
  const [step, setStep] = useState<number | null>(null);
  const [layers, setLayers] = useState<OverlayLayers>({ ...DEFAULT_LAYERS, currents: true });
  const [theme, setTheme] = useState(() => (typeof document !== "undefined" ? (document.documentElement.dataset.theme ?? "dark") : "dark"));
  const info = snapshot.exampleId ? exampleInfo(snapshot.exampleId, locale) : undefined;
  const title = snapshot.exampleId ? x.exampleNames[snapshot.exampleId] : x.myCircuit;
  const topo = circuitTopology(parts, nets);
  const comps = parts.filter((p) => p.kind !== "wire");
  const fmtV = (v: number, unit: string) => {
    const t = eng(v, unit);
    return locale === "ro" ? t.replace(".", ",") : t;
  };

  // The data of the statement: every part with its value.
  const given = comps.map((p) => {
    const n = names[p.id];
    const bits: string[] = [];
    const v = valueText(p);
    if (p.kind === "npn") bits.push(`β = ${p.value}`);
    else if (p.kind === "nmos") bits.push(`V_th = ${fmtV(p.vth ?? 2, "V")}, k = ${fmtV(p.k ?? 0.1, "A/V²")}`);
    else if (v) bits.push(v);
    if (p.kind === "battery") bits.push(s.internal.replace("{r}", fmtV(sourceR(p), "Ω")));
    if (p.kind === "diode" && p.bv) bits.push(`V_Z = ${fmtV(p.bv, "V")}`);
    if (p.kind === "switch" || p.kind === "button") bits.push(p.closed ? s.closed : s.open);
    if (p.kind === "ammeter" || p.kind === "voltmeter") bits.push(s.ideal);
    return { id: p.id, text: `${n}: ${x.names[p.kind].toLowerCase()}${bits.length ? `, ${bits.join(", ")}` : ""}` };
  });
  // What is asked: the node potentials, the branch currents, each transistor and diode, the theorem's target.
  const asked: string[] = [];
  const unknownNodes = topo.nodes.filter((n) => n !== "N0");
  if (unknownNodes.length) asked.push(s.askNodes.replace("{list}", unknownNodes.join(", ")));
  asked.push(s.askCurrents);
  for (const p of comps) {
    if (p.kind === "npn") asked.push(s.askBjt.replace("{p}", names[p.id]));
    if (p.kind === "nmos") asked.push(s.askMos.replace("{p}", names[p.id]));
    if (p.kind === "diode" || p.kind === "led") asked.push(s.askDiode.replace("{p}", names[p.id]));
  }
  if (target && (main.m === "thevenin" || main.m === "norton" || others.some((o) => o.m === "thevenin")))
    asked.push((target.kind === "npn" || target.kind === "nmos" ? s.askBase : main.m === "norton" ? s.askNorton : s.askThevenin).replace("{p}", names[target.id]));
  asked.push(s.askPower);

  const when = new Date(saved).toLocaleString(locale === "ro" ? "ro-RO" : "en-GB", { dateStyle: "long", timeStyle: "short" });
  const h2 = "mt-10 mb-3 border-b border-border pb-1.5 text-xl font-bold tracking-tight";
  const flip = () => {
    const t = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = t;
    setTheme(t);
  };

  return (
    <article className="mx-auto w-full max-w-[1400px] px-4 py-8 sm:px-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold tracking-wider text-accent-2 uppercase">{s.eyebrow}</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight md:text-4xl">
            {s.exercise}: {title}
          </h1>
        </div>
        <div className="flex gap-2 print:hidden">
          <button type="button" onClick={flip} className="rounded-lg border border-border px-3 py-1.5 text-sm hover:bg-soft-strong">
            {theme === "dark" ? s.light : s.dark}
          </button>
          <button type="button" onClick={() => window.print()} className="rounded-lg bg-accent px-3 py-1.5 text-sm font-semibold text-white hover:brightness-110">
            {s.print}
          </button>
        </div>
      </div>

      <h2 className={h2}>{s.statement}</h2>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <figure>
          <Figure parts={parts} names={names} nets={nets} op={op} locale={locale} label={s.figure} />
          <figcaption className="mt-1 text-xs text-foreground/55">
            {s.figure} · {x.aboutCircuit.replace("{n}", String(topo.nodes.length)).replace("{b}", String(topo.branches)).replace("{m}", String(topo.loops)).replace("{k}", String(comps.length))}
          </figcaption>
        </figure>
        <div className="space-y-4 text-[15px] leading-relaxed">
          <div>
            <p className="mb-1 font-semibold">{s.given}</p>
            <ul className="list-disc space-y-0.5 pl-5 text-foreground/85 marker:text-accent-2">
              {given.map((g) => (
                <li key={g.id}>{g.text}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-1 font-semibold">{s.asked}</p>
            <ol className="list-[lower-alpha] space-y-0.5 pl-6 text-foreground/85 marker:text-accent-2">
              {asked.map((a, k) => (
                <li key={k}>{a}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      {info && (
        <>
          <h2 className={h2}>{s.about}</h2>
          <div className="grid gap-6 text-[15px] leading-relaxed lg:grid-cols-2">
            <div className="space-y-3">
              <p>{info.what}</p>
              <ol className="list-decimal space-y-1 pl-5 text-foreground/85 marker:font-semibold marker:text-accent-2">
                {info.how.map((h, k) => (
                  <li key={k}>{h}</li>
                ))}
              </ol>
              {info.key && <p className="rounded-lg border border-accent-2/30 bg-accent-2/5 px-3 py-2 font-mono text-sm text-accent-2">{info.key}</p>}
            </div>
            <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 self-start text-sm">
              {info.parts.map((p) => (
                <div key={p.name} className="contents">
                  <dt className="font-mono font-bold text-accent">{p.name}</dt>
                  <dd className="text-foreground/80">{p.role}</dd>
                </div>
              ))}
            </dl>
          </div>
        </>
      )}

      <h2 className={h2}>
        {s.solution} · {s.method}: {x.methods[main.m]}
        {target && main.m !== "nodal" && main.m !== "mesh" ? ` · ${names[target.id]}` : ""}
      </h2>
      {main.a.problem ? (
        <p className="rounded-lg border border-amber-400/40 bg-amber-400/10 px-3 py-2 text-sm">{s.noSolution.replace("{why}", main.a.problem)}</p>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <div className="lg:sticky lg:top-4 lg:self-start">
            <Figure parts={parts} names={names} nets={nets} op={op} analysis={main.a} layers={layers} step={step} locale={locale} label={s.figureSolution} />
            <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs print:hidden">
              {step !== null ? (
                <span className="flex items-center gap-1.5 rounded-md bg-accent-2/15 px-2 py-0.5 text-accent-2">
                  {x.pickedOnly.replace("{k}", String(step + 1))}
                  <button type="button" onClick={() => setStep(null)} className="font-semibold underline">
                    {x.showAll}
                  </button>
                </span>
              ) : (
                (["nodes", "currents", "meshes"] as const)
                  .filter((k) => k !== "meshes" || (main.a.overlay?.meshes.length ?? 0) > 0)
                  .map((k) => (
                    <button
                      key={k}
                      type="button"
                      aria-pressed={layers[k]}
                      onClick={() => setLayers({ ...layers, [k]: !layers[k] })}
                      className={`rounded-md border px-1.5 py-0.5 font-medium ${layers[k] ? "border-accent-2 bg-accent-2/15 text-accent-2" : "border-border text-foreground/50"}`}
                    >
                      {x.layers[k]}
                    </button>
                  ))
              )}
            </div>
            <p className="mt-2 text-xs text-foreground/60">{x.legend[main.m]}</p>
            <p className="mt-1 text-xs text-foreground/45 print:hidden">{x.pickHint}</p>
          </div>
          <div>
            <p className="mb-3 text-sm text-foreground/70">{x.methodHelp[main.m]}</p>
            <StepList steps={main.a.steps} size={15} active={step} onPick={(k) => setStep(step === k ? null : k)} pickLabel={x.pickStep} />
          </div>
        </div>
      )}

      <h2 className={h2}>{s.results}</h2>
      <div className="@container max-w-4xl">
        <CircuitDetails parts={parts} names={names} nets={nets} result={op as SimResult} x={x} locale={locale} selected={null} onPick={() => {}} />
      </div>

      {others.length > 0 && (
        <>
          <h2 className={h2}>{s.others}</h2>
          <div className="space-y-3">
            {others.map((o) => (
              <details key={o.m} className="rounded-xl border border-border bg-panel/40 p-3">
                <summary className="cursor-pointer font-semibold">
                  {x.methods[o.m]} <span className="ml-2 text-sm font-normal text-foreground/55">{x.methodHelp[o.m]}</span>
                </summary>
                <div className="mt-3">
                  <StepList steps={o.a.steps} columns size={14} />
                </div>
              </details>
            ))}
          </div>
        </>
      )}

      <p className="mt-12 border-t border-border pt-3 text-xs text-foreground/50">{s.savedOn.replace("{d}", when)}</p>
    </article>
  );
}
