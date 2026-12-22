"use client";

import { useState } from "react";
import { DemoFrame, Slider } from "./ui";
import { useText } from "@/i18n/client";
import { Arrow, Battery, Junction, Polarity, Resistor, Wire } from "../circuit/parts";
import { FlowLayer, speedFor, type Pt } from "../circuit/flow";
import { current, eng, power } from "../circuit/physics";

const TXT = {
  en: {
    title: "One resistor: change V and R, watch the current",
    subtitle: "The yellow dots are charges moving round the loop. A larger current makes them move faster. The arrow shows the conventional direction of the current.",
    source: "Source V",
    resistance: "Resistance R",
    current: "Current I",
    power: "Power P",
    law: "Ohm's law",
    heat: "heat in the resistor",
    fixed: "Same V, bigger R: the current falls.",
    pause: "Pause",
    play: "Play",
  },
  ro: {
    title: "Un singur rezistor: schimbă V și R, urmărește curentul",
    subtitle: "Punctele galbene sunt sarcini care se mișcă prin buclă. Un curent mai mare le face să meargă mai repede. Săgeata arată sensul convențional al curentului.",
    source: "Sursa V",
    resistance: "Rezistența R",
    current: "Curentul I",
    power: "Puterea P",
    law: "Legea lui Ohm",
    heat: "căldură în rezistor",
    fixed: "Aceeași V, R mai mare: curentul scade.",
    pause: "Pauză",
    play: "Redă",
  },
};

// The loop: battery on the left, resistor on top. Conventional current leaves + (top of the battery),
// goes along the top wire through the resistor and comes back to - (bottom).
const TL: Pt = [130, 60];
const TR: Pt = [430, 60];
const BR: Pt = [430, 220];
const BL: Pt = [130, 220];
const loop: Pt[] = [BL, TL, TR, BR, BL];

export function OhmCircuitLab() {
  const x = useText(TXT);
  const [v, setV] = useState(9);
  const [rLog, setRLog] = useState(2.5); // R = 10^rLog ohms: 10 Ω .. 10 kΩ
  const [paused, setPaused] = useState(false);
  const r = Math.round(Math.pow(10, rLog));
  const i = current(v, r);
  const p = power(v, i);
  const maxI = 12 / 10;
  const speed = speedFor(i, maxI, 170);
  const glow = Math.min(1, p / 3);

  return (
    <DemoFrame title={x.title} subtitle={x.subtitle}>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div>
          <svg viewBox="0 0 560 290" className="w-full rounded-lg bg-inset" role="img" aria-label={x.title}>
            <Wire points={[TL, [160, 60]]} />
            <Wire points={[[400, 60], TR, BR, BL]} />
            <Battery a={BL} b={TL} label="V" value={`${v} V`} labelSide="left" />
            <Resistor a={[160, 60]} b={[400, 60]} label="R" value={eng(r, "Ω")} />
            <Junction at={TR} />
            <Junction at={BR} />
            <Polarity at={[100, 90]} plus />
            <Polarity at={[100, 190]} plus={false} />
            <FlowLayer flows={[{ points: loop, speed, color: "#fbbf24", spacing: 30 }]} paused={paused} />
            <Arrow from={[240, 112]} to={[320, 112]} />
            <text x={280} y={136} textAnchor="middle" fontSize={13} fontWeight={700} fill="#fbbf24">
              I = {eng(i, "A")}
            </text>
            <circle cx={280} cy={60} r={30} fill="#f87171" opacity={0.35 * glow} />
          </svg>
          <div className="mt-2 flex items-center justify-between text-xs text-foreground/60">
            <span>{x.fixed}</span>
            <button onClick={() => setPaused((q) => !q)} className="rounded-md border border-border px-2 py-1 hover:bg-soft-strong">
              {paused ? x.play : x.pause}
            </button>
          </div>
        </div>
        <div className="space-y-5">
          <Slider label={x.source} value={v} min={1} max={12} step={0.5} onChange={setV} format={(q) => `${q} V`} />
          <Slider label={x.resistance} value={rLog} min={1} max={4} step={0.01} onChange={setRLog} format={() => eng(r, "Ω")} />
          <dl className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-lg bg-soft p-3">
              <dt className="text-foreground/60">{x.current}</dt>
              <dd className="font-mono text-lg text-amber-300">{eng(i, "A")}</dd>
            </div>
            <div className="rounded-lg bg-soft p-3">
              <dt className="text-foreground/60">{x.power}</dt>
              <dd className="font-mono text-lg">{eng(p, "W")}</dd>
              <dd className="text-xs text-foreground/50">{x.heat}</dd>
            </div>
            <div className="col-span-2 rounded-lg bg-soft p-3 font-mono text-sm">
              {x.law}: I = V / R = {v} / {r} = {eng(i, "A")}
            </div>
          </dl>
        </div>
      </div>
    </DemoFrame>
  );
}
