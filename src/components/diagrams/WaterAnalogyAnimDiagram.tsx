"use client";

import { AnimatedDiagram, type AnimStep } from "./anim/AnimatedDiagram";
import { useText } from "@/i18n/client";
import { Battery, Resistor, Wire } from "../circuit/parts";
import { FlowLayer, type Pt } from "../circuit/flow";

const TXT = {
  en: {
    title: "Water pipe and electric circuit",
    caption: "A pump pushes water round a closed pipe. A battery pushes charge round a closed wire. The same ideas, with different names.",
    aria: "Animation that compares a water loop with a pump and a narrow pipe to an electric loop with a battery and a resistor. Each step maps one part of the water loop to one part of the circuit.",
    pump: "pump",
    narrow: "narrow pipe",
    water: "water",
    battery: "battery",
    resistor: "resistor",
    charge: "charge",
    labels: ["Water loop", "Electric loop"],
    steps: [
      "A closed loop. Water in the pipe on the left, charges in the wire on the right. Nothing moves yet.",
      "The pump gives the water pressure. The battery gives the charges voltage. Pressure and voltage are the push.",
      "The water flows. Charges flow too. The amount that passes a point each second is the flow rate for water and the current for charges.",
      "A narrow pipe holds the water back. A resistor holds the current back. A bigger resistance means a smaller current for the same push.",
      "Same push, narrower pipe: less flow. Same voltage, bigger resistor: less current. That is Ohm's law, I = V / R.",
    ],
  },
  ro: {
    title: "Conducta de apă și circuitul electric",
    caption: "O pompă împinge apa printr-o conductă închisă. O baterie împinge sarcina printr-un fir închis. Aceleași idei, cu nume diferite.",
    aria: "Animație care compară o buclă de apă cu pompă și o conductă îngustă cu o buclă electrică cu baterie și rezistor. Fiecare pas pune în corespondență o parte din bucla de apă cu o parte din circuit.",
    pump: "pompă",
    narrow: "conductă îngustă",
    water: "apă",
    battery: "baterie",
    resistor: "rezistor",
    charge: "sarcină",
    labels: ["Bucla de apă", "Bucla electrică"],
    steps: [
      "O buclă închisă. Apă în conducta din stânga, sarcini în firul din dreapta. Încă nu se mișcă nimic.",
      "Pompa dă apei presiune. Bateria dă sarcinilor tensiune. Presiunea și tensiunea sunt împingerea.",
      "Apa curge. Sarcinile curg și ele. Cantitatea care trece printr-un punct în fiecare secundă este debitul pentru apă și curentul pentru sarcini.",
      "O conductă îngustă frânează apa. Un rezistor frânează curentul. O rezistență mai mare înseamnă un curent mai mic la aceeași împingere.",
      "Aceeași împingere, conductă mai îngustă: debit mai mic. Aceeași tensiune, rezistor mai mare: curent mai mic. Aceasta este legea lui Ohm, I = V / R.",
    ],
  },
};

// Left loop (water): x 40..260. Right loop (circuit): x 340..560.
const WL: Pt[] = [[60, 230], [60, 70], [240, 70], [240, 230], [60, 230]];
const CL: Pt[] = [[360, 230], [360, 70], [540, 70], [540, 230], [360, 230]];

export function WaterAnalogyAnimDiagram() {
  const x = useText(TXT);
  const steps: AnimStep[] = x.steps.map((label, i) => ({ label, ms: i === 0 ? 2200 : 3000 }));
  return (
    <AnimatedDiagram title={x.title} steps={steps} ariaLabel={x.aria} caption={x.caption}>
      {(s) => {
        const flowing = s >= 2;
        const narrow = s >= 3;
        const speed = !flowing ? 0 : narrow ? (s === 4 ? 28 : 40) : 95;
        return (
          <svg viewBox="0 0 600 290" className="mx-auto h-auto w-full max-w-4xl">
            <g fontSize={14} fontWeight={700} fill="currentColor" textAnchor="middle">
              <text x={150} y={28}>{x.labels[0]}</text>
              <text x={450} y={28}>{x.labels[1]}</text>
            </g>

            {/* water loop: a thick pipe */}
            <path d={WL.map(([px, py], i) => `${i ? "L" : "M"}${px},${py}`).join(" ")} fill="none" stroke="#60a5fa" strokeWidth={16} strokeOpacity={0.25} strokeLinejoin="round" />
            <path d={WL.map(([px, py], i) => `${i ? "L" : "M"}${px},${py}`).join(" ")} fill="none" stroke="#60a5fa" strokeWidth={1.5} strokeLinejoin="round" opacity={0.6} />
            {/* the narrow section of the pipe */}
            <rect x={130} y={62} width={50} height={16} rx={3} fill="#0b1020" opacity={narrow ? 0.9 : 0} />
            <rect x={130} y={66} width={50} height={8} rx={2} fill="#60a5fa" opacity={narrow ? 0.45 : 0} />
            <g opacity={narrow ? 1 : 0} fontSize={12} fill="currentColor" textAnchor="middle">
              <text x={155} y={54}>{x.narrow}</text>
            </g>
            {/* the pump */}
            <g opacity={s >= 1 ? 1 : 0.45}>
              <circle cx={60} cy={150} r={22} fill="#7c5cff" fillOpacity={0.25} stroke="#7c5cff" strokeWidth={2} />
              <path d="M52,150 L68,150 M62,142 L70,150 L62,158" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
              <text x={96} y={154} fontSize={12} fill="currentColor">{x.pump}</text>
            </g>
            <FlowLayer flows={[{ points: WL, speed: speed * 0.8, color: "#60a5fa", spacing: 24, r: 4 }]} />
            <text x={150} y={260} textAnchor="middle" fontSize={12} fill="currentColor" opacity={0.7}>{x.water}</text>

            {/* circuit loop */}
            <Wire points={[[360, 230], [360, 70], [420, 70]]} />
            <Wire points={[[480, 70], [540, 70], [540, 230], [360, 230]]} />
            <Battery a={[360, 230]} b={[360, 70]} labelSide="left" />
            <g opacity={narrow ? 1 : 0.45}>
              <Resistor a={[420, 70]} b={[480, 70]} />
            </g>
            <g fontSize={12} fill="currentColor" textAnchor="middle" opacity={0.85}>
              <text x={332} y={158}>{x.battery}</text>
              <text x={450} y={54}>{x.resistor}</text>
            </g>
            <FlowLayer flows={[{ points: CL, speed, color: "#fbbf24", spacing: 24 }]} />
            <text x={450} y={260} textAnchor="middle" fontSize={12} fill="currentColor" opacity={0.7}>{x.charge}</text>

            {/* arrows that tie the two loops together */}
            <g opacity={s === 1 ? 1 : 0} stroke="#a78bfa" strokeWidth={2} strokeDasharray="5 5" fill="none">
              <path d="M84,150 C200,110 260,110 340,150" />
            </g>
          </svg>
        );
      }}
    </AnimatedDiagram>
  );
}
