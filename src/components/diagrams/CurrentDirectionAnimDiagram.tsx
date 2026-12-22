"use client";

import { AnimatedDiagram, type AnimStep } from "./anim/AnimatedDiagram";
import { useText } from "@/i18n/client";
import { Arrow, Battery, Resistor, Wire } from "../circuit/parts";
import { FlowLayer, type Pt } from "../circuit/flow";

const TXT = {
  en: {
    title: "Which way does the current flow?",
    caption: "We draw current from + to −. The electrons in the metal really go the other way. Both pictures give the same results, so we keep the convention.",
    aria: "Animation of a battery and a resistor. First the conventional current is drawn from the plus terminal, round the loop, to the minus terminal. Then the electrons are shown moving the opposite way.",
    conv: "conventional current",
    elec: "electrons",
    steps: [
      "A battery and a resistor in a loop. The long plate of the battery is the + terminal.",
      "Conventional current: from + through the wire and the resistor back to −. This is the direction we draw and use in formulas.",
      "Inside a metal the moving charges are electrons. They carry negative charge, and the battery pushes them away from −.",
      "The electrons move from − to +, opposite to the arrow. A negative charge moving left counts as a positive current moving right, so the maths is the same.",
    ],
  },
  ro: {
    title: "În ce sens curge curentul?",
    caption: "Desenăm curentul de la + la −. Electronii dintr-un metal merg de fapt în sens invers. Cele două imagini dau aceleași rezultate, deci păstrăm convenția.",
    aria: "Animație cu o baterie și un rezistor. Mai întâi este desenat curentul convențional de la borna plus, prin buclă, la borna minus. Apoi electronii sunt arătați mișcându-se în sens invers.",
    conv: "curent convențional",
    elec: "electroni",
    steps: [
      "O baterie și un rezistor într-o buclă. Placa lungă a bateriei este borna +.",
      "Curentul convențional: de la + prin fir și prin rezistor înapoi la −. Acesta este sensul pe care îl desenăm și îl folosim în formule.",
      "Într-un metal, sarcinile care se mișcă sunt electronii. Au sarcină negativă, iar bateria îi împinge departe de −.",
      "Electronii merg de la − la +, invers față de săgeată. O sarcină negativă care merge spre stânga este totuna cu un curent pozitiv spre dreapta, deci calculele sunt aceleași.",
    ],
  },
};

const BL: Pt = [150, 220];
const TL: Pt = [150, 70];
const loop: Pt[] = [BL, TL, [470, 70], [470, 220], BL];

export function CurrentDirectionAnimDiagram() {
  const x = useText(TXT);
  const steps: AnimStep[] = x.steps.map((label, i) => ({ label, ms: i === 0 ? 2000 : 3200 }));
  return (
    <AnimatedDiagram title={x.title} steps={steps} ariaLabel={x.aria} caption={x.caption}>
      {(s) => (
        <svg viewBox="0 0 620 280" className="mx-auto h-auto w-full max-w-4xl">
          <Wire points={[TL, [270, 70]]} />
          <Wire points={[[350, 70], [470, 70], [470, 220], BL]} />
          <Battery a={BL} b={TL} labelSide="left" />
          <Resistor a={[270, 70]} b={[350, 70]} label="R" labelSide="above" />
          <text x={118} y={105} fontSize={20} fontWeight={800} fill="#f87171" textAnchor="middle">+</text>
          <text x={118} y={198} fontSize={20} fontWeight={800} fill="#60a5fa" textAnchor="middle">−</text>

          <g opacity={s === 1 || s === 3 ? 1 : 0}>
            <Arrow from={[180, 40]} to={[420, 40]} color="#fbbf24" width={3} />
            <text x={300} y={30} textAnchor="middle" fontSize={13} fontWeight={700} fill="#fbbf24">{x.conv}</text>
          </g>
          <g opacity={s >= 2 ? 1 : 0}>
            <Arrow from={[420, 250]} to={[180, 250]} color="#60a5fa" width={3} />
            <text x={300} y={272} textAnchor="middle" fontSize={13} fontWeight={700} fill="#60a5fa">{x.elec}</text>
          </g>

          {s === 1 && <FlowLayer flows={[{ points: loop, speed: 70, color: "#fbbf24", spacing: 30 }]} />}
          {s >= 2 && <FlowLayer flows={[{ points: loop, speed: -70, color: "#60a5fa", spacing: 30 }]} />}
        </svg>
      )}
    </AnimatedDiagram>
  );
}
