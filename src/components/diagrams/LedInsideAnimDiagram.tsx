"use client";

import type { ReactNode } from "react";
import { AnimatedDiagram, type AnimStep } from "./anim/AnimatedDiagram";
import { useText } from "@/i18n/client";
import { FlowLayer, type Flow, type Pt } from "../circuit/flow";

const TXT = {
  en: {
    title: "Inside a 5 mm LED",
    aria: "Animation of a 5 mm LED. The tinted epoxy dome becomes clear and shows the cathode anvil with its reflector cup, the anode post, the tiny die and the gold bond wire. A zoom into the cup shows the N layer, the junction and the P layer of the die. With 2 V applied, electrons and holes meet at the junction and each recombination gives a photon whose energy equals the band gap, shown in a band diagram. The cup and the dome turn the light into a beam. A blue InGaN die has a wider gap and gives blue light, and a yellow phosphor on a blue die gives white light.",
    caption: "The zoom is not to scale: the die is about 0.3 mm across and the junction layer only a few micrometres thick.",
    lens: "epoxy lens, Ø 5 mm, 8.6 mm tall",
    flat: "flat edge: cathode",
    anodeLead: ["anode (+)", "long lead"],
    cathodeLead: "cathode (−), short lead",
    epoxy: "clear epoxy",
    wire: "gold bond wire, 25 µm",
    cup: "reflector cup",
    die: "LED die ≈ 0.3 mm",
    anvil: "anvil (cathode)",
    post: ["post", "(anode)"],
    zoomLabels: ["gold pad + bond wire (anode)", "P layer", "junction (light comes from here)", "N layer", "conductive glue", "cup: mirror and cathode"],
    p: "P",
    n: "N",
    bands: "energy bands",
    cb: "conduction band (electrons)",
    vb: "valence band (holes)",
    material: ["", "", "", "GaAsP die", "GaAsP die", "GaAsP die", "InGaN die", "InGaN die + phosphor"],
    gap: ["", "", "", "", "Eg ≈ 1.9 eV", "Eg ≈ 1.9 eV", "Eg ≈ 2.67 eV", "Eg ≈ 2.67 eV"],
    lambda: ["", "", "", "", "λ ≈ 650 nm, red", "λ ≈ 650 nm, red", "λ ≈ 465 nm, blue", "465 nm + yellow = white"],
    readout: ["", "", "", "V = 2.0 V, I = 20 mA", "V = 2.0 V, I = 20 mA", "V = 2.0 V, I = 20 mA", "V = 3.0 V, I = 20 mA", "V = 3.0 V, I = 20 mA"],
    steps: [
      "A red 5 mm LED as you buy it: an epoxy dome 5 mm across and 8.6 mm tall, a longer anode lead, and a flat edge on the cathode side.",
      "The epoxy turns clear: the cathode lead ends in a wide anvil with a reflector cup, the anode in a thin post, and a 25 µm gold wire joins the post to a die about 0.3 mm across.",
      "Zoom into the cup: the die is an N layer glued to the cup (the cathode), a thin junction layer, and a P layer on top with a gold pad for the bond wire (the anode).",
      "At 2.0 V forward, 20 mA flows: electrons rise from the N layer and holes come down from the P layer, and they meet at the junction.",
      "Each electron that falls into a hole drops across the band gap and gives one photon: GaAsP has a gap of about 1.9 eV, so the light is red, near 650 nm.",
      "Light leaves the die in all directions: the sloped mirror walls of the cup turn the sideways part upward, and the epoxy dome bends it into a beam.",
      "An InGaN die has a wider gap, 2.67 eV: each photon carries more energy, the light is blue at 465 nm, and the LED needs about 3 V.",
      "A white LED is a blue InGaN die under a yellow phosphor: the phosphor turns part of the blue light into yellow, and blue plus yellow looks white.",
    ],
  },
  ro: {
    title: "În interiorul unui LED de 5 mm",
    aria: "Animație cu un LED de 5 mm. Cupola de epoxid colorat devine transparentă și arată nicovala catodului cu cupa reflectorizantă, stâlpul anodului, pastila foarte mică și firul de aur. Mărirea cupei arată stratul N, joncțiunea și stratul P ale pastilei. La 2 V, electronii și golurile se întâlnesc în joncțiune și fiecare recombinare dă un foton cu energia egală cu banda interzisă, arătată într-o diagramă de benzi. Cupa și cupola strâng lumina într-un fascicul. O pastilă albastră de InGaN are banda interzisă mai largă și dă lumină albastră, iar un luminofor galben peste o pastilă albastră dă lumină albă.",
    caption: "Mărirea nu este la scară: pastila are circa 0,3 mm, iar stratul joncțiunii doar câțiva micrometri.",
    lens: "lentilă de epoxid, Ø 5 mm, înaltă de 8,6 mm",
    flat: "margine teșită: catodul",
    anodeLead: ["anod (+)", "terminal lung"],
    cathodeLead: "catod (−), terminal scurt",
    epoxy: "epoxid transparent",
    wire: "fir de aur, 25 µm",
    cup: "cupă reflectorizantă",
    die: "pastila LED ≈ 0,3 mm",
    anvil: "nicovala (catodul)",
    post: ["stâlpul", "(anodul)"],
    zoomLabels: ["contact de aur + fir (anodul)", "stratul P", "joncțiunea (de aici vine lumina)", "stratul N", "adeziv conductor", "cupa: oglindă și catod"],
    p: "P",
    n: "N",
    bands: "benzi de energie",
    cb: "banda de conducție (electroni)",
    vb: "banda de valență (goluri)",
    material: ["", "", "", "pastilă GaAsP", "pastilă GaAsP", "pastilă GaAsP", "pastilă InGaN", "pastilă InGaN + luminofor"],
    gap: ["", "", "", "", "Eg ≈ 1,9 eV", "Eg ≈ 1,9 eV", "Eg ≈ 2,67 eV", "Eg ≈ 2,67 eV"],
    lambda: ["", "", "", "", "λ ≈ 650 nm, roșu", "λ ≈ 650 nm, roșu", "λ ≈ 465 nm, albastru", "465 nm + galben = alb"],
    readout: ["", "", "", "V = 2,0 V, I = 20 mA", "V = 2,0 V, I = 20 mA", "V = 2,0 V, I = 20 mA", "V = 3,0 V, I = 20 mA", "V = 3,0 V, I = 20 mA"],
    steps: [
      "Un LED roșu de 5 mm așa cum îl cumperi: o cupolă de epoxid cu diametrul de 5 mm și înaltă de 8,6 mm, un terminal de anod mai lung și o margine teșită în partea catodului.",
      "Epoxidul devine transparent: terminalul catodului se termină cu o nicovală lată cu o cupă reflectorizantă, anodul cu un stâlp subțire, iar un fir de aur de 25 µm leagă stâlpul de o pastilă de circa 0,3 mm.",
      "Mărim cupa: pastila are un strat N lipit de cupă (catodul), un strat subțire al joncțiunii și deasupra un strat P cu un contact de aur pentru fir (anodul).",
      "La 2,0 V în sens direct trec 20 mA: electronii urcă din stratul N, golurile coboară din stratul P și se întâlnesc în joncțiune.",
      "Fiecare electron care cade într-un gol coboară peste banda interzisă și dă un foton: GaAsP are o bandă interzisă de circa 1,9 eV, deci lumina este roșie, pe la 650 nm.",
      "Lumina iese din pastilă în toate direcțiile: pereții înclinați ai cupei, care sunt oglinzi, întorc în sus partea care pleacă lateral, iar cupola de epoxid o strânge într-un fascicul.",
      "O pastilă de InGaN are o bandă interzisă mai largă, 2,67 eV: fiecare foton are mai multă energie, lumina este albastră, la 465 nm, iar LED-ul cere circa 3 V.",
      "Un LED alb este o pastilă albastră de InGaN sub un luminofor galben: luminoforul transformă o parte din albastru în galben, iar albastrul plus galbenul se văd albe.",
    ],
  },
};

const RED = "#ef4444";
const BLUE = "#3b82f6";
const YELLOW = "#facc15";
const ELECTRON = "#22d3ee";
const HOLE = "#f472b6";
const METAL = "#b8bcc4";
const GOLD = "#fbbf24";

/** Light colour for each step: none before the LED is switched on. */
const LIGHT = [null, null, null, RED, RED, RED, BLUE, BLUE] as const;

// Band diagram: 50 drawing units per electronvolt, valence band edge at y = 262.
const EV = 50;
const EG = [1.91, 1.91, 1.91, 1.91, 1.91, 1.91, 2.67, 2.67];

const up = (x: number, y0: number, y1: number): Pt[] => [
  [x, y0],
  [x, y1],
];

const PHOTON_PATHS: Pt[][] = [
  [[375, 210], [322, 170], [326, 48]],
  [[445, 210], [498, 170], [494, 48]],
  [[388, 204], [370, 48]],
  [[432, 204], [450, 48]],
];

function Leader({ x, y, tx, ty, children, show, anchor = "start" }: { x: number; y: number; tx: number; ty: number; children: ReactNode; show: boolean; anchor?: "start" | "end" }) {
  return (
    <g opacity={show ? 1 : 0}>
      <line x1={tx} y1={ty} x2={anchor === "start" ? x - 6 : x + 6} y2={y - 4} stroke="currentColor" strokeWidth={1} opacity={0.6} />
      <text x={x} y={y} fontSize={13} fill="currentColor" textAnchor={anchor}>
        {children}
      </text>
    </g>
  );
}

export function LedInsideAnimDiagram() {
  const x = useText(TXT);
  const steps: AnimStep[] = x.steps.map((label, i) => ({ label, ms: i < 3 ? 3400 : 3800 }));

  return (
    <AnimatedDiagram title={x.title} steps={steps} ariaLabel={x.aria} caption={x.caption}>
      {(s) => {
        const light = LIGHT[s] ?? null;
        const on = light !== null;
        const white = s === 7;
        const zoom = s >= 2;
        const bands = s >= 4;
        const photons = s >= 4;
        const glow = white ? "#fef9c3" : (light ?? RED);
        const epoxyFill = s === 0 ? RED : white ? "#e5e7eb" : (light ?? RED);
        const epoxyOpacity = s === 0 ? 0.55 : on ? 0.28 : 0.14;
        const dy = -(EG[s] - 1.91) * EV;
        const arrow = (EG[s] * EV - 20) / (1.91 * EV - 20);
        const carrierFlows: Flow[] = on
          ? [
              ...[392, 410, 432, 452].map((cx) => ({ points: up(cx, 254, 212), speed: 22, color: ELECTRON, spacing: 14, r: 3.5 })),
              ...[388, 444].map((cx) => ({ points: up(cx, 184, 208), speed: 18, color: HOLE, spacing: 12, r: 4.5 })),
            ]
          : [];
        const photonFlows: Flow[] = photons
          ? PHOTON_PATHS.map((points, i) => ({
              points,
              speed: 80,
              color: white && i < 2 ? YELLOW : (light ?? RED),
              spacing: 30,
              r: 4.5,
            }))
          : [];

        return (
          <svg viewBox="0 0 800 360" className="mx-auto h-auto w-full max-w-4xl">
            {/* ---------- the LED, always on the left ---------- */}
            <g opacity={on ? 1 : 0}>
              <circle cx={150} cy={88} r={86} fill={glow} opacity={0.1} />
              <circle cx={150} cy={88} r={62} fill={glow} opacity={0.14} />
            </g>
            <g opacity={s === 5 ? 1 : 0} stroke={light ?? RED} strokeWidth={2.5} strokeLinecap="round">
              <path d="M150,14 V0 M128,18 L114,2 M172,18 L186,2" />
            </g>
            {/* leads */}
            <rect x={116} y={98} width={12} height={252} fill={METAL} stroke="currentColor" strokeOpacity={0.35} />
            <rect x={108} y={96} width={28} height={9} rx={2} fill={METAL} stroke="currentColor" strokeOpacity={0.35} />
            <path d="M172,322 V172 L142,154 V118 H198 V154 L184,172 V322 Z" fill={METAL} stroke="currentColor" strokeOpacity={0.35} />
            <path d="M148,118 H192 L184,140 H156 Z" fill="#e5e7eb" stroke="currentColor" strokeOpacity={0.4} />
            <rect x={164} y={130} width={12} height={10} fill={s >= 6 ? "#475569" : "#57534e"} />
            <path d="M152,128 Q170,112 188,128 L184,140 H156 Z" fill={YELLOW} opacity={white ? 0.8 : 0} />
            <path d="M170,130 C170,92 128,84 122,97" stroke={GOLD} strokeWidth={1.8} fill="none" />
            {/* epoxy dome and flange */}
            <path d="M90,202 V80 A60,60 0 0 1 210,80 V202 Z" fill={epoxyFill} fillOpacity={epoxyOpacity} stroke="currentColor" strokeOpacity={0.6} strokeWidth={1.5} />
            <path d="M80,202 H214 V226 H80 Z" fill={epoxyFill} fillOpacity={epoxyOpacity + 0.08} stroke="currentColor" strokeOpacity={0.6} strokeWidth={1.5} />
            <path d="M104,70 Q110,40 134,30" stroke="#ffffff" strokeOpacity={0.6} strokeWidth={3} fill="none" strokeLinecap="round" />

            {/* labels on the whole LED */}
            <Leader show={s === 0} x={262} y={56} tx={204} ty={64}>
              {x.lens}
            </Leader>
            <Leader show={s === 0} x={262} y={218} tx={216} ty={214}>
              {x.flat}
            </Leader>
            <Leader show={s === 0} x={198} y={312} tx={186} ty={308}>
              {x.cathodeLead}
            </Leader>
            <g opacity={s === 0 ? 1 : 0} fontSize={13} fill="currentColor" textAnchor="end">
              <text x={104} y={296}>{x.anodeLead[0]}</text>
              <text x={104} y={314}>{x.anodeLead[1]}</text>
            </g>

            {/* labels on the opened LED */}
            <Leader show={s === 1} x={262} y={40} tx={200} ty={56}>
              {x.epoxy}
            </Leader>
            <Leader show={s === 1} x={262} y={78} tx={150} ty={90}>
              {x.wire}
            </Leader>
            <Leader show={s === 1} x={262} y={114} tx={190} ty={124}>
              {x.cup}
            </Leader>
            <Leader show={s === 1} x={262} y={146} tx={176} ty={136}>
              {x.die}
            </Leader>
            <Leader show={s === 1} x={262} y={182} tx={190} ty={166}>
              {x.anvil}
            </Leader>
            <g opacity={s === 1 ? 1 : 0} fontSize={13} fill="currentColor" textAnchor="end">
              <text x={66} y={150}>{x.post[0]}</text>
              <text x={66} y={168}>{x.post[1]}</text>
              <line x1={70} y1={154} x2={114} y2={150} stroke="currentColor" opacity={0.6} />
            </g>

            {/* ---------- zoom into the cup ---------- */}
            <g opacity={zoom ? 1 : 0}>
              <rect x={144} y={114} width={52} height={30} rx={3} fill="none" stroke={GOLD} strokeWidth={1.5} />
              <path d="M196,114 L280,40 M196,144 L280,330" stroke={GOLD} strokeDasharray="4 4" fill="none" />
              <rect x={280} y={40} width={260} height={290} rx={10} fill="none" stroke="currentColor" strokeOpacity={0.3} />
              {/* cup */}
              <path d="M284,110 H302 L352,262 H468 L518,110 H536 L486,292 H334 Z" fill={METAL} stroke="currentColor" strokeOpacity={0.4} />
              <path d="M302,110 L352,262 H468 L518,110" fill="none" stroke="#f8fafc" strokeWidth={2} opacity={0.8} />
              {/* phosphor around the die */}
              <path d="M318,160 L352,262 H468 L502,160 Q410,128 318,160 Z" fill={YELLOW} opacity={white ? 0.45 : 0} />
              {/* die layers */}
              <rect x={360} y={256} width={100} height={6} fill="#d1d5db" />
              <rect x={360} y={214} width={100} height={42} fill="#64748b" />
              <rect x={360} y={206} width={100} height={8} fill={light ?? "#a78bfa"} opacity={on ? 0.95 : 0.7} />
              <rect x={360} y={180} width={100} height={26} fill="#94a3b8" />
              <rect x={398} y={172} width={24} height={8} fill={GOLD} />
              <path d="M410,172 C410,120 330,90 292,56" stroke={GOLD} strokeWidth={3} fill="none" />
              <g fontSize={14} fontWeight={700} fill="#ffffff" textAnchor="middle">
                <text x={372} y={198}>{x.p}</text>
                <text x={372} y={240}>{x.n}</text>
              </g>
              <text x={410} y={28} textAnchor="middle" fontSize={15} fontWeight={700} fill="currentColor" opacity={on ? 1 : 0}>
                {x.readout[s]}
              </text>
              {/* reflected rays */}
              <g opacity={s === 5 ? 0.9 : 0} stroke={light ?? RED} strokeWidth={2} strokeDasharray="6 5" fill="none">
                <path d="M375,210 L322,170 L326,48" />
                <path d="M445,210 L498,170 L494,48" />
              </g>
            </g>

            {/* labels on the zoomed die */}
            <g>
              {[
                [150, 422, 176],
                [192, 462, 193],
                [218, 462, 210],
                [244, 462, 235],
                [270, 462, 259],
                [300, 500, 280],
              ].map(([ly, tx, ty], i) => (
                <Leader key={i} show={s === 2} x={556} y={ly} tx={tx} ty={ty}>
                  {x.zoomLabels[i]}
                </Leader>
              ))}
            </g>

            {/* ---------- band diagram ---------- */}
            <g opacity={bands ? 1 : 0}>
              <rect x={560} y={40} width={232} height={290} rx={10} fill="none" stroke="currentColor" strokeOpacity={0.3} />
              <text x={676} y={62} textAnchor="middle" fontSize={14} fontWeight={700} fill="currentColor">
                {x.material[s]}
              </text>
              {/* conduction band moves up when the gap is wider */}
              <g style={{ transform: `translateY(${dy}px)` }}>
                <rect x={590} y={149} width={180} height={18} fill={ELECTRON} fillOpacity={0.25} />
                <line x1={590} y1={167} x2={770} y2={167} stroke={ELECTRON} strokeWidth={2} />
                <circle cx={620} cy={160} r={5} fill={ELECTRON} />
                <text x={680} y={142} textAnchor="middle" fontSize={12} fill="currentColor">
                  {x.cb}
                </text>
              </g>
              <rect x={590} y={262} width={180} height={18} fill={HOLE} fillOpacity={0.25} />
              <line x1={590} y1={262} x2={770} y2={262} stroke={HOLE} strokeWidth={2} />
              <circle cx={620} cy={269} r={5} fill="none" stroke={HOLE} strokeWidth={2} />
              <text x={680} y={298} textAnchor="middle" fontSize={12} fill="currentColor">
                {x.vb}
              </text>
              {/* the electron falls across the gap */}
              <rect x={619} y={175} width={2} height={75} fill="currentColor" opacity={0.7} style={{ transform: `scaleY(${arrow})`, transformOrigin: "bottom" }} />
              <path d="M614,248 L620,258 L626,248 Z" fill="currentColor" opacity={0.7} />
              <text x={632} y={202} fontSize={13} fontWeight={700} fill="currentColor">
                {x.gap[s]}
              </text>
              {/* the photon */}
              <path d="M634,226 q6,-9 12,0 t12,0 t12,0 t12,0 t12,0 t12,0 t12,0 l10,0" fill="none" stroke={light ?? RED} strokeWidth={3} strokeLinecap="round" />
              <path d="M738,220 L750,226 L738,232 Z" fill={light ?? RED} />
              <path d="M634,244 q6,-9 12,0 t12,0 t12,0 t12,0 t12,0 t12,0 t12,0 l10,0" fill="none" stroke={YELLOW} strokeWidth={3} strokeLinecap="round" opacity={white ? 1 : 0} />
              <text x={676} y={320} textAnchor="middle" fontSize={13} fontWeight={700} fill="currentColor">
                {x.lambda[s]}
              </text>
            </g>

            <FlowLayer flows={zoom ? carrierFlows : []} />
            <FlowLayer flows={photonFlows} />
          </svg>
        );
      }}
    </AnimatedDiagram>
  );
}
