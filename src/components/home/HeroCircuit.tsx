"use client";

import { useI18n } from "@/i18n/client";
import { Battery, Junction, Lamp, Resistor, Wire } from "../circuit/parts";
import { FlowLayer, type Pt } from "../circuit/flow";

const BL: Pt = [70, 230];
const TL: Pt = [70, 50];
const loop: Pt[] = [BL, TL, [200, 50], [330, 50], [450, 50], [450, 230], BL];

/** A small live circuit for the home page: a battery, a resistor and a lamp with charges flowing. */
export function HeroCircuit() {
  const { t } = useI18n();
  return (
    <div className="rounded-3xl border border-border bg-panel/50 p-3 shadow-2xl shadow-black/20">
      <svg viewBox="0 0 520 290" className="w-full rounded-2xl bg-inset" role="img" aria-label={t("homeTitleA") + " " + t("homeTitleB")}>
        <Wire points={[TL, [150, 50]]} />
        <Wire points={[[250, 50], [320, 50]]} />
        <Wire points={[[400, 50], [450, 50], [450, 230], BL]} />
        <Battery a={BL} b={TL} label="9 V" labelSide="left" />
        <Resistor a={[150, 50]} b={[250, 50]} label="R" />
        <Lamp a={[320, 50]} b={[400, 50]} brightness={0.85} />
        <Junction at={[450, 50]} />
        <FlowLayer flows={[{ points: loop, speed: 70, spacing: 28 }]} />
        <text x={260} y={262} textAnchor="middle" fontSize={14} fill="#fbbf24" fontWeight={700}>
          I →
        </text>
      </svg>
    </div>
  );
}
