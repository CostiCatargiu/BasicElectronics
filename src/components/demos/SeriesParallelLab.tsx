"use client";

import { useState } from "react";
import { Button, DemoFrame, Slider } from "./ui";
import { useText } from "@/i18n/client";
import { Battery, Junction, Resistor, Wire } from "../circuit/parts";
import { FlowLayer, speedFor, type Pt } from "../circuit/flow";
import { eng, parallel, series } from "../circuit/physics";

const TXT = {
  en: {
    title: "Two resistors: series or parallel",
    subtitle: "Switch the connection and see how the same two resistors share the voltage and the current. The dots move faster where more current flows.",
    series: "In series",
    parallel: "In parallel",
    source: "Source V",
    r1: "R1",
    r2: "R2",
    total: "Total resistance",
    itotal: "Total current",
    i1: "Current in R1",
    i2: "Current in R2",
    v1: "Voltage across R1",
    v2: "Voltage across R2",
    ruleSeries: "Series: the same current flows through both, and the voltages add up to V.",
    ruleParallel: "Parallel: both have the full voltage V, and the currents add up to the total.",
  },
  ro: {
    title: "Două rezistoare: serie sau paralel",
    subtitle: "Schimbă conexiunea și vezi cum aceleași două rezistoare își împart tensiunea și curentul. Punctele merg mai repede acolo unde trece mai mult curent.",
    series: "În serie",
    parallel: "În paralel",
    source: "Sursa V",
    r1: "R1",
    r2: "R2",
    total: "Rezistența totală",
    itotal: "Curentul total",
    i1: "Curentul prin R1",
    i2: "Curentul prin R2",
    v1: "Tensiunea pe R1",
    v2: "Tensiunea pe R2",
    ruleSeries: "Serie: prin ambele trece același curent, iar tensiunile se adună și dau V.",
    ruleParallel: "Paralel: ambele au toată tensiunea V, iar curenții se adună și dau curentul total.",
  },
};

// Layout shared by both connections: the battery on the left (its + terminal on top), a top rail
// and a bottom rail. The slider ranges are 1 to 20 V and 50 to 1000 ohm, so the largest total
// current is 20 V over two 50 ohm resistors in parallel, 0.8 A: that is the fastest speed drawn.
const BL: Pt = [90, 230];
const TL: Pt = [90, 50];
const MAX_I = 0.8;

export function SeriesParallelLab() {
  const x = useText(TXT);
  const [mode, setMode] = useState<"series" | "parallel">("series");
  const [v, setV] = useState(10);
  const [r1, setR1] = useState(200);
  const [r2, setR2] = useState(300);

  const isSeries = mode === "series";
  const rt = isSeries ? series(r1, r2) : parallel(r1, r2);
  const it = v / rt;
  const i1 = isSeries ? it : v / r1;
  const i2 = isSeries ? it : v / r2;
  const v1 = isSeries ? i1 * r1 : v;
  const v2 = isSeries ? i2 * r2 : v;
  const sp = (i: number) => speedFor(i, MAX_I, 160);

  return (
    <DemoFrame title={x.title} subtitle={x.subtitle}>
      <div className="mb-4 flex gap-2">
        <Button primary={isSeries} onClick={() => setMode("series")}>
          {x.series}
        </Button>
        <Button primary={!isSeries} onClick={() => setMode("parallel")}>
          {x.parallel}
        </Button>
      </div>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <svg viewBox="0 0 580 290" className="w-full rounded-lg bg-inset" role="img" aria-label={x.title}>
          {isSeries ? (
            <>
              <Wire points={[TL, [160, 50]]} />
              <Wire points={[[300, 50], [320, 50]]} />
              <Wire points={[[460, 50], [510, 50], [510, 230], BL]} />
              <Battery a={BL} b={TL} label="V" value={`${v} V`} labelSide="left" />
              <Resistor a={[160, 50]} b={[300, 50]} label="R1" value={eng(r1, "Ω")} />
              <Resistor a={[320, 50]} b={[460, 50]} label="R2" value={eng(r2, "Ω")} />
              <FlowLayer flows={[{ points: [BL, TL, [510, 50], [510, 230], BL], speed: sp(it), spacing: 30 }]} />
            </>
          ) : (
            <>
              <Wire points={[TL, [280, 50]]} />
              <Wire points={[[280, 50], [440, 50]]} />
              <Wire points={[[440, 230], [280, 230], BL]} />
              <Battery a={BL} b={TL} label="V" value={`${v} V`} labelSide="left" />
              <Resistor a={[280, 50]} b={[280, 230]} label="R1" value={eng(r1, "Ω")} labelSide="right" />
              <Resistor a={[440, 50]} b={[440, 230]} label="R2" value={eng(r2, "Ω")} labelSide="right" />
              <Junction at={[280, 50]} />
              <Junction at={[280, 230]} />
              <FlowLayer
                flows={[
                  { points: [[280, 230], BL, TL, [280, 50]], speed: sp(it), spacing: 30 },
                  { points: [[280, 50], [280, 230]], speed: sp(i1), spacing: 30 },
                  { points: [[280, 50], [440, 50], [440, 230], [280, 230]], speed: sp(i2), spacing: 30 },
                ]}
              />
            </>
          )}
        </svg>
        <div className="space-y-4">
          <Slider label={x.source} value={v} min={1} max={20} step={1} onChange={setV} format={(q) => `${q} V`} />
          <Slider label={x.r1} value={r1} min={50} max={1000} step={10} onChange={setR1} format={(q) => eng(q, "Ω")} />
          <Slider label={x.r2} value={r2} min={50} max={1000} step={10} onChange={setR2} format={(q) => eng(q, "Ω")} />
          <dl className="grid grid-cols-2 gap-2 text-sm">
            {(
              [
                [x.total, eng(rt, "Ω")],
                [x.itotal, eng(it, "A")],
                [x.i1, eng(i1, "A")],
                [x.i2, eng(i2, "A")],
                [x.v1, eng(v1, "V")],
                [x.v2, eng(v2, "V")],
              ] as const
            ).map(([k, val]) => (
              <div key={k} className="rounded-lg bg-soft p-2.5">
                <dt className="text-xs text-foreground/60">{k}</dt>
                <dd className="font-mono">{val}</dd>
              </div>
            ))}
          </dl>
          <p className="text-sm text-foreground/70">{isSeries ? x.ruleSeries : x.ruleParallel}</p>
        </div>
      </div>
    </DemoFrame>
  );
}
