"use client";

import { useContext, useId } from "react";
import { AnimatedDiagram, type AnimStep } from "./anim/AnimatedDiagram";
import { useText } from "@/i18n/client";
import { PlayingContext, usePhases } from "../circuit/flow";
import { Arrow } from "../circuit/parts";
import { seeded } from "../demos/ui";

const TXT = {
  en: {
    title: "Inside a copper wire",
    caption: "Each electron drifts very slowly, yet the lamp lights at once: the wire is already full of electrons, and the push travels almost at the speed of light.",
    aria: "Animation of a copper wire magnified a billion times: fixed copper ions and free electrons. First the electrons jiggle at random, then a battery makes them all drift slowly one way, then a push travels quickly along the wire and a lamp lights.",
    ions: "copper ions (fixed)",
    electrons: "free electrons",
    toMinus: "to the − terminal",
    toPlus: "to the + terminal",
    drift: "electrons drift",
    conv: "conventional current",
    slow: "≈ 0.07 mm/s at 1 A in 1 mm²",
    push: "the push: ≈ 200 000 km/s",
    section: "cross-section: count what passes each second",
    steps: [
      "A copper wire magnified a billion times. The grey balls with + are copper ions, held in a lattice. The blue dots are free electrons, about one from each atom.",
      "Even without a battery the free electrons rush about in every direction, at about 1 600 km/s. As many cross to the right as to the left, so the current is zero.",
      "Connect a battery. Its electric field pushes every electron towards the + terminal, on top of the jiggling. The whole crowd starts to drift: that is a current.",
      "The drift is very slow: about 0.07 mm per second for 1 A in a 1 mm² wire. One electron needs almost 4 hours to travel one metre.",
      "Yet a lamp lights at once. The wire is already full of electrons, so the push passes from one to the next almost at the speed of light, like marbles in a full tube.",
      "Current counts the charge that crosses a section of the wire each second. 1 A is about 6.24 × 10¹⁸ electrons per second.",
    ],
  },
  ro: {
    title: "În interiorul unui fir de cupru",
    caption: "Fiecare electron înaintează foarte încet, dar becul se aprinde imediat: firul este deja plin de electroni, iar împingerea se transmite aproape cu viteza luminii.",
    aria: "Animație cu un fir de cupru mărit de un miliard de ori: ioni de cupru ficși și electroni liberi. Mai întâi electronii se agită la întâmplare, apoi o baterie îi face pe toți să înainteze încet într-un sens, apoi o împingere trece repede de-a lungul firului și se aprinde un bec.",
    ions: "ioni de cupru (ficși)",
    electrons: "electroni liberi",
    toMinus: "spre borna −",
    toPlus: "spre borna +",
    drift: "electronii înaintează",
    conv: "sensul convențional al curentului",
    slow: "≈ 0,07 mm/s la 1 A în 1 mm²",
    push: "împingerea: ≈ 200 000 km/s",
    section: "secțiune: numărăm ce trece în fiecare secundă",
    steps: [
      "Un fir de cupru mărit de un miliard de ori. Bilele gri cu + sunt ionii de cupru, prinși într-o rețea. Punctele albastre sunt electronii liberi, cam câte unul de la fiecare atom.",
      "Chiar fără baterie, electronii liberi se agită în toate direcțiile, cu circa 1 600 km/s. Câți trec spre dreapta, atâția trec spre stânga, deci curentul este zero.",
      "Legăm o baterie. Câmpul ei electric împinge toți electronii spre borna +, peste agitația lor. Toată mulțimea începe să înainteze: acesta este un curent.",
      "Înaintarea este foarte lentă: circa 0,07 mm pe secundă pentru 1 A într-un fir de 1 mm². Un electron are nevoie de aproape 4 ore ca să parcurgă un metru.",
      "Totuși becul se aprinde imediat. Firul este deja plin de electroni, așa că împingerea trece de la unul la altul aproape cu viteza luminii, ca bilele într-un tub plin.",
      "Curentul numără sarcina care trece printr-o secțiune a firului în fiecare secundă. 1 A înseamnă circa 6,24 × 10¹⁸ electroni pe secundă.",
    ],
  },
};

const X0 = 40;
const X1 = 600;
const Y0 = 95;
const Y1 = 215;
const LEN = X1 - X0;

const ELECTRONS = (() => {
  const r = seeded(11);
  return Array.from({ length: 52 }, () => ({ x: r() * LEN, y: Y0 + 10 + r() * (Y1 - Y0 - 20), w1: 2.2 + r() * 2.5, w2: 2.2 + r() * 2.5, p1: r() * 6.3, p2: r() * 6.3 }));
})();

const IONS = (() => {
  const out: [number, number][] = [];
  for (let row = 0; row < 3; row++) for (let cx = X0 + 25 + (row % 2) * 30; cx < X1 - 10; cx += 60) out.push([cx, Y0 + 25 + row * 35]);
  return out;
})();

/** The moving electrons: they need hooks, so they live in their own component (the diagram calls its picture once per step). */
function Electrons({ jitter, drift, pulse }: { jitter: boolean; drift: number; pulse: number }) {
  const playing = useContext(PlayingContext) ?? false;
  const [t, d, p] = usePhases([1, drift, pulse], playing);
  const clip = useId().replace(/:/g, "");
  return (
    <g>
      <clipPath id={clip}>
        <rect x={X0} y={Y0} width={LEN} height={Y1 - Y0} rx={18} />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        {ELECTRONS.map((e, i) => {
          const x = (((e.x + d) % LEN) + LEN) % LEN;
          const jx = jitter ? 7 * Math.sin(e.w1 * t * 3 + e.p1) : 0;
          const jy = jitter ? 6 * Math.sin(e.w2 * t * 3 + e.p2) : 0;
          return <circle key={i} cx={X0 + x + jx} cy={e.y + jy} r={4.2} fill="#60a5fa" />;
        })}
        {pulse > 0 && <rect x={X0 + (((p % (LEN + 80)) + LEN + 80) % (LEN + 80)) - 40} y={Y0} width={26} height={Y1 - Y0} fill="#fbbf24" opacity={0.4} />}
      </g>
    </g>
  );
}

export function WireInsideAnimDiagram() {
  const x = useText(TXT);
  const steps: AnimStep[] = x.steps.map((label, i) => ({ label, ms: i === 0 ? 3200 : 4200 }));
  return (
    <AnimatedDiagram title={x.title} steps={steps} ariaLabel={x.aria} caption={x.caption}>
      {(s) => (
        <svg viewBox="0 0 640 300" className="mx-auto h-auto w-full max-w-4xl">
          {/* the wire */}
          <rect x={X0} y={Y0} width={LEN} height={Y1 - Y0} rx={18} fill="#b45309" fillOpacity={0.16} stroke="#d97706" strokeWidth={2} />
          {IONS.map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r={9} fill="#94a3b8" fillOpacity={0.35} stroke="#94a3b8" strokeWidth={1.2} />
              <text x={cx} y={cy + 4} fontSize={11} fontWeight={800} textAnchor="middle" fill="currentColor" opacity={0.7}>
                +
              </text>
            </g>
          ))}
          <Electrons jitter={s >= 1} drift={s >= 2 && s <= 5 ? 22 : 0} pulse={s === 4 ? 520 : 0} />

          {/* legend */}
          <g fontSize={12} fill="currentColor">
            <circle cx={50} cy={250} r={8} fill="#94a3b8" fillOpacity={0.35} stroke="#94a3b8" />
            <text x={64} y={254}>{x.ions}</text>
            <circle cx={250} cy={250} r={4.2} fill="#60a5fa" />
            <text x={262} y={254}>{x.electrons}</text>
          </g>

          {/* battery terminals at the two ends */}
          <g opacity={s >= 2 ? 1 : 0} fontSize={12} fontWeight={700}>
            <text x={X0} y={Y0 - 52} fill="#60a5fa">{x.toMinus}</text>
            <text x={X1} y={Y0 - 52} fill="#f87171" textAnchor="end">
              {x.toPlus}
            </text>
            <Arrow from={[230, Y0 - 34]} to={[410, Y0 - 34]} color="#60a5fa" width={2.6} />
            <text x={320} y={Y0 - 42} textAnchor="middle" fill="#60a5fa">{x.drift}</text>
            <Arrow from={[410, Y0 - 12]} to={[230, Y0 - 12]} color="#fbbf24" width={2.6} />
            <text x={320} y={Y0 - 18} textAnchor="middle" fontSize={11} fill="#fbbf24">{x.conv}</text>
          </g>

          {/* how slow, how fast */}
          <text x={X1} y={282} textAnchor="end" fontSize={13} fontWeight={700} fill="#60a5fa" opacity={s === 3 ? 1 : 0}>
            {x.slow}
          </text>
          <g opacity={s === 4 ? 1 : 0}>
            <text x={X1} y={282} textAnchor="end" fontSize={13} fontWeight={700} fill="#fbbf24">
              {x.push}
            </text>
            <circle cx={X1 + 18} cy={155} r={14} fill="#fbbf24" opacity={0.85} />
            <circle cx={X1 + 18} cy={155} r={24} fill="#fbbf24" opacity={0.25} />
          </g>

          {/* the cross-section where the current is counted */}
          <g opacity={s === 5 ? 1 : 0}>
            <line x1={320} x2={320} y1={Y0 - 6} y2={Y1 + 6} stroke="#34d399" strokeWidth={3} strokeDasharray="7 5" />
            <text x={X1} y={282} textAnchor="end" fontSize={13} fontWeight={700} fill="#34d399">
              {x.section}
            </text>
          </g>
        </svg>
      )}
    </AnimatedDiagram>
  );
}
