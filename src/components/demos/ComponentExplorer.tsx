"use client";

import { useMemo, useRef, useState } from "react";
import { Button, DemoFrame, Slider } from "./ui";
import { useText } from "@/i18n/client";
import { BoardParts, boundsOf, partNames, useCircuit, type BoardPart } from "../circuit/board";
import { part, transistor, wires } from "../circuit/examples";
import { eng } from "../circuit/physics";
import { LED_COLORS, type LedColor, type SimResult } from "../circuit/solver";
import { TabBar } from "../ui/TabBar";

type Item = "resistor" | "capacitor" | "inductor" | "diode" | "led" | "npn" | "nmos";

const GROUPS: Record<"passive" | "active", Item[]> = {
  passive: ["resistor", "capacitor", "inductor"],
  active: ["diode", "led", "npn", "nmos"],
};

type Facts = { name: string; what: string; how: string; symbol: string; values: string; uses: string; control: string; try: string };

const TXT = {
  en: {
    title: { passive: "Passive components: watch the current inside them", active: "Active components: watch them control the current" },
    subtitle:
      "Pick a component. Each one sits in a small live circuit: the yellow dots are charges, faster where the current is larger. Change the slider and watch the readings.",
    passive: "Passive",
    active: "Active",
    how: "How it works",
    symbol: "Symbol and unit",
    values: "Typical values",
    uses: "Where you find it",
    try: "Try this",
    switchHint: "Click the switch in the drawing, or use the button.",
    toggle: "Open or close the switch",
    reverse: "Reverse the diode",
    reset: "Restart",
    pause: "Pause",
    play: "Play",
    current: "Current",
    voltage: "Voltage across it",
    power: "Power",
    ib: "Base current Ib",
    ic: "Collector current Ic",
    gain: "Ic / Ib",
    id: "Drain current",
    ig: "Gate current",
    vcap: "Capacitor voltage",
    icoil: "Coil current",
    burnt: "The LED burnt out (over 40 mA). Lower the voltage and press Restart.",
    color: "LED colour",
    colors: { red: "red", yellow: "yellow", green: "green", blue: "blue" } as Record<LedColor, string>,
    slowNote: "Shown at {k}× speed, so the change stays visible.",
    items: {
      resistor: {
        name: "Resistor",
        what: "Holds back the current. With a given voltage, a larger resistance lets less current through: I = V / R.",
        how: "The charges bump into the atoms of a carbon film or a thin metal wire. Every collision turns some of their energy into heat, so the resistor gets warm.",
        symbol: "R, measured in ohms (Ω). The value is printed as coloured bands.",
        values: "From 1 Ω to 10 MΩ. A small through-hole resistor is rated 0.25 W.",
        uses: "Limiting the current of an LED, dividing a voltage for a sensor, setting the gain of an amplifier, heaters.",
        control: "Resistance R",
        try: "Halve R and watch the current double. Above 0.25 W the resistor glows red: it is too hot.",
      },
      capacitor: {
        name: "Capacitor",
        what: "Stores electric charge on two plates separated by an insulator. It blocks a steady current but lets a changing one through.",
        how: "Closing the switch pushes charge onto one plate and pulls the same amount off the other. No charge crosses the gap. As the plates fill, the capacitor voltage rises and the current falls.",
        symbol: "C, measured in farads (F). Real parts are microfarads (µF), nanofarads (nF) or picofarads (pF).",
        values: "From 1 pF to thousands of µF. Electrolytic capacitors have a + and a − lead.",
        uses: "Smoothing a power supply, timing circuits, filters in radios, the flash of a camera, the memory cells of a DRAM chip.",
        control: "Capacitance C",
        try: "Close the switch: the current starts at V / R and fades away. A larger C takes longer to fill.",
      },
      inductor: {
        name: "Coil (inductor)",
        what: "Stores energy in a magnetic field and opposes any change of the current through it: V = L · di/dt.",
        how: "Current in the turns of wire makes a magnetic field. When the current changes, the changing field induces a voltage that pushes against the change, so the current rises slowly.",
        symbol: "L, measured in henries (H). Small coils are microhenries (µH) or millihenries (mH).",
        values: "From 1 nH in radio circuits to several henries in old power supplies.",
        uses: "Switching power supplies, filters, transformers (two coupled coils), wireless chargers, the ignition of a petrol engine.",
        control: "Inductance L",
        try: "Close the switch: the lamp brightens slowly. Open it: the diode on the right carries the coil current until the field is gone.",
      },
      diode: {
        name: "Diode",
        what: "A one-way valve for current. It conducts from the anode to the cathode, in the direction of the triangle, and blocks the other way.",
        how: "A PN junction of silicon. In the forward direction, above about 0.7 V, carriers cross the junction. In reverse, the depletion region widens and stops them.",
        symbol: "D. The bar on the symbol is the cathode, marked with a ring on the part.",
        values: "A forward drop of about 0.7 V (silicon) or 0.3 V (Schottky), currents from milliamperes to hundreds of amperes.",
        uses: "Rectifiers in every charger, protection against a battery connected the wrong way, radio detectors.",
        control: "",
        try: "Reverse the diode: the current stops, and the whole battery voltage is across the diode.",
      },
      led: {
        name: "LED (light-emitting diode)",
        what: "A diode that gives light when current flows through it. The colour sets its forward voltage, from about 1.8 V (red) to 2.9 V (blue).",
        how: "Electrons cross the junction and fall into holes. Each fall releases a photon. The semiconductor material sets the energy of the photon, and so the colour.",
        symbol: "A diode symbol with two arrows pointing out.",
        values: "Indicator LEDs run on 2 to 20 mA. Above their limit, here 40 mA, they burn out, so an LED always needs a series resistor.",
        uses: "Lighting that uses a fraction of the energy of a filament bulb, screens, remote controls (infrared), traffic lights, fibre-optic links.",
        control: "Supply voltage",
        try: "Raise the voltage slowly. Nothing lights until the forward voltage. Then switch to blue: it needs more volts.",
      },
      npn: {
        name: "Bipolar transistor (NPN)",
        what: "A small current into the base controls a current from the collector to the emitter that is about β times larger. β is often 100 or more.",
        how: "Base current fills the thin base region with carriers. Most of the electrons coming from the emitter cross the base into the collector, so a small base current lets a large collector current through.",
        symbol: "Q, with three leads: base (B, left), collector (C, top), emitter (E, bottom, with the arrow).",
        values: "β from 50 to 500, collector currents from microamperes to tens of amperes.",
        uses: "Amplifiers in audio and radio, switches that let a microcontroller drive a motor or a relay, the first transistor computers of the 1950s.",
        control: "Base resistor RB",
        try: "Lower RB: Ib grows and Ic grows about 100 times as much, until the LED and its resistor allow no more. Then the transistor is saturated: a closed switch.",
      },
      nmos: {
        name: "MOSFET (n-channel)",
        what: "A transistor controlled by a voltage. Above a threshold, here about 2 V, the gate voltage opens a channel from the drain to the source.",
        how: "The gate is a metal plate insulated from the silicon by a thin oxide. Its positive voltage pulls electrons under the oxide and forms a conducting channel. No current flows into the gate.",
        symbol: "Q, with gate (G, left), drain (D, top) and source (S, bottom).",
        values: "Thresholds from about 0.5 V to 4 V. Power MOSFETs switch tens of amperes with milliohms of resistance.",
        uses: "Every processor and memory chip (billions of them), power supplies, motor drives of electric cars, LED dimmers.",
        control: "Gate voltage",
        try: "Raise the gate voltage past 2 V and watch the drain current start. The gate current stays zero.",
      },
    } as Record<Item, Facts>,
  },
  ro: {
    title: { passive: "Componente pasive: urmărește curentul prin ele", active: "Componente active: urmărește cum controlează curentul" },
    subtitle:
      "Alege o componentă. Fiecare stă într-un mic circuit care funcționează: punctele galbene sunt sarcini, mai rapide unde curentul este mai mare. Mută cursorul și urmărește valorile.",
    passive: "Pasive",
    active: "Active",
    how: "Cum funcționează",
    symbol: "Simbol și unitate",
    values: "Valori obișnuite",
    uses: "Unde o găsești",
    try: "Încearcă",
    switchHint: "Dă clic pe întrerupătorul din desen sau folosește butonul.",
    toggle: "Deschide sau închide întrerupătorul",
    reverse: "Inversează dioda",
    reset: "Repornește",
    pause: "Pauză",
    play: "Redă",
    current: "Curentul",
    voltage: "Tensiunea la borne",
    power: "Puterea",
    ib: "Curentul de bază Ib",
    ic: "Curentul de colector Ic",
    gain: "Ic / Ib",
    id: "Curentul de drenă",
    ig: "Curentul de grilă",
    vcap: "Tensiunea pe condensator",
    icoil: "Curentul prin bobină",
    burnt: "LED-ul s-a ars (peste 40 mA). Scade tensiunea și apasă Repornește.",
    color: "Culoarea LED-ului",
    colors: { red: "roșu", yellow: "galben", green: "verde", blue: "albastru" } as Record<LedColor, string>,
    slowNote: "Afișat la viteza {k}×, ca schimbarea să rămână vizibilă.",
    items: {
      resistor: {
        name: "Rezistor",
        what: "Frânează curentul. La o tensiune dată, o rezistență mai mare lasă să treacă un curent mai mic: I = V / R.",
        how: "Sarcinile se ciocnesc de atomii unui strat de carbon sau ai unui fir metalic subțire. Fiecare ciocnire transformă o parte din energia lor în căldură, așa că rezistorul se încălzește.",
        symbol: "R, măsurată în ohmi (Ω). Valoarea este marcată cu inele colorate.",
        values: "De la 1 Ω la 10 MΩ. Un rezistor mic cu terminale are puterea nominală de 0,25 W.",
        uses: "Limitarea curentului unui LED, divizarea unei tensiuni pentru un senzor, stabilirea amplificării unui amplificator, rezistențe de încălzire.",
        control: "Rezistența R",
        try: "Înjumătățește R și vezi cum se dublează curentul. Peste 0,25 W rezistorul se înroșește: este prea fierbinte.",
      },
      capacitor: {
        name: "Condensator",
        what: "Stochează sarcină electrică pe două armături separate de un izolator. Blochează curentul constant, dar lasă să treacă unul variabil.",
        how: "Închiderea întrerupătorului împinge sarcină pe o armătură și scoate tot atâta de pe cealaltă. Nicio sarcină nu traversează izolatorul. Pe măsură ce armăturile se încarcă, tensiunea crește și curentul scade.",
        symbol: "C, măsurată în farazi (F). Componentele reale sunt de ordinul microfarazilor (µF), nanofarazilor (nF) sau picofarazilor (pF).",
        values: "De la 1 pF la mii de µF. Condensatoarele electrolitice au un terminal + și unul −.",
        uses: "Filtrarea unei surse de alimentare, circuite de temporizare, filtre în radiouri, blițul unui aparat foto, celulele de memorie ale unui cip DRAM.",
        control: "Capacitatea C",
        try: "Închide întrerupătorul: curentul pornește de la V / R și scade treptat. Un C mai mare se umple mai greu.",
      },
      inductor: {
        name: "Bobină",
        what: "Stochează energie într-un câmp magnetic și se opune oricărei schimbări a curentului prin ea: V = L · di/dt.",
        how: "Curentul prin spirele de sârmă creează un câmp magnetic. Când curentul se schimbă, câmpul variabil induce o tensiune care se opune schimbării, așa că curentul crește încet.",
        symbol: "L, măsurată în henry (H). Bobinele mici au microhenry (µH) sau milihenry (mH).",
        values: "De la 1 nH în circuitele radio la câțiva henry în sursele de alimentare vechi.",
        uses: "Surse de alimentare în comutație, filtre, transformatoare (două bobine cuplate), încărcătoare wireless, aprinderea unui motor pe benzină.",
        control: "Inductanța L",
        try: "Închide întrerupătorul: becul se aprinde încet. Deschide-l: dioda din dreapta preia curentul bobinei până dispare câmpul.",
      },
      diode: {
        name: "Diodă",
        what: "O supapă cu sens unic pentru curent. Conduce de la anod la catod, în sensul triunghiului, și blochează în sens invers.",
        how: "O joncțiune PN de siliciu. În sens direct, peste circa 0,7 V, purtătorii traversează joncțiunea. În sens invers, regiunea de sarcină spațială se lărgește și îi oprește.",
        symbol: "D. Bara din simbol este catodul, marcat pe componentă cu un inel.",
        values: "O cădere de tensiune de circa 0,7 V (siliciu) sau 0,3 V (Schottky), curenți de la miliamperi la sute de amperi.",
        uses: "Redresoarele din orice încărcător, protecția la o baterie legată invers, detectoarele radio.",
        control: "",
        try: "Inversează dioda: curentul se oprește, iar toată tensiunea bateriei ajunge pe diodă.",
      },
      led: {
        name: "LED (diodă electroluminescentă)",
        what: "O diodă care dă lumină când trece curent prin ea. Culoarea stabilește tensiunea ei de deschidere, de la circa 1,8 V (roșu) la 2,9 V (albastru).",
        how: "Electronii traversează joncțiunea și cad în goluri. Fiecare cădere eliberează un foton. Materialul semiconductor stabilește energia fotonului, deci culoarea.",
        symbol: "Simbolul unei diode cu două săgeți îndreptate în afară.",
        values: "LED-urile de semnalizare merg cu 2 până la 20 mA. Peste limita lor, aici 40 mA, se ard, așa că un LED are mereu nevoie de un rezistor în serie.",
        uses: "Iluminat care consumă o fracțiune din energia unui bec cu filament, ecrane, telecomenzi (infraroșu), semafoare, legături prin fibră optică.",
        control: "Tensiunea sursei",
        try: "Crește tensiunea încet. Nu se aprinde nimic până la tensiunea de deschidere. Apoi alege albastru: are nevoie de mai mulți volți.",
      },
      npn: {
        name: "Tranzistor bipolar (NPN)",
        what: "Un curent mic în bază controlează un curent de la colector la emitor de circa β ori mai mare. β este adesea 100 sau mai mult.",
        how: "Curentul de bază umple baza subțire cu purtători. Cei mai mulți electroni veniți din emitor traversează baza și ajung în colector, așa că un curent mic de bază lasă să treacă un curent mare de colector.",
        symbol: "Q, cu trei terminale: baza (B, stânga), colectorul (C, sus), emitorul (E, jos, cu săgeata).",
        values: "β între 50 și 500, curenți de colector de la microamperi la zeci de amperi.",
        uses: "Amplificatoare audio și radio, întrerupătoare care lasă un microcontroler să comande un motor sau un releu, primele calculatoare cu tranzistoare, din anii 1950.",
        control: "Rezistorul de bază RB",
        try: "Scade RB: Ib crește, iar Ic crește de circa 100 de ori mai mult, până când LED-ul și rezistorul lui nu mai permit. Atunci tranzistorul este saturat: un întrerupător închis.",
      },
      nmos: {
        name: "MOSFET (canal n)",
        what: "Un tranzistor comandat în tensiune. Peste un prag, aici circa 2 V, tensiunea de grilă deschide un canal de la drenă la sursă.",
        how: "Grila este o armătură metalică izolată de siliciu printr-un oxid subțire. Tensiunea ei pozitivă atrage electroni sub oxid și formează un canal conductor. În grilă nu intră curent.",
        symbol: "Q, cu grila (G, stânga), drena (D, sus) și sursa (S, jos).",
        values: "Praguri de la circa 0,5 V la 4 V. MOSFET-urile de putere comută zeci de amperi cu o rezistență de câțiva miliohmi.",
        uses: "Orice procesor și cip de memorie (miliarde de tranzistoare), surse de alimentare, comanda motoarelor mașinilor electrice, variatoare pentru LED-uri.",
        control: "Tensiunea de grilă",
        try: "Crește tensiunea de grilă peste 2 V și vezi cum pornește curentul de drenă. Curentul de grilă rămâne zero.",
      },
    } as Record<Item, Facts>,
  },
};

type Control = { min: number; max: number; step: number; start: number; log?: boolean; unit: string };

const CONTROLS: Partial<Record<Item, Control>> = {
  resistor: { min: 2, max: 4, step: 0.01, start: 3, log: true, unit: "Ω" },
  capacitor: { min: -4, max: -2.7, step: 0.01, start: -3, log: true, unit: "F" },
  inductor: { min: -1, max: 1, step: 0.01, start: 1, log: true, unit: "H" },
  led: { min: 0, max: 9, step: 0.1, start: 5, unit: "V" },
  npn: { min: 4, max: 6, step: 0.01, start: 5.3, log: true, unit: "Ω" },
  nmos: { min: 0, max: 5, step: 0.05, start: 2.5, unit: "V" },
};

const SPEED: Partial<Record<Item, number>> = { inductor: 0.2 };

/** The small circuit of each item. Fixed ids keep the simulation going while the slider moves. */
function build(item: Item, k: number, opts: { closed: boolean; reversed: boolean; led: LedColor }): BoardPart[] {
  const bat = (value: number) => part("battery", [0, 2], [0, 1], { id: "bat", value });
  const w = (id: string, ...pts: Parameters<typeof wires>) => wires(...pts).map((p, i) => ({ ...p, id: `${id}${i}` }));
  switch (item) {
    case "resistor":
      return [bat(9), ...w("w1", [0, 1], [0, 0], [1, 0]), part("resistor", [1, 0], [2, 0], { id: "focus", value: k }), ...w("w2", [2, 0], [3, 0], [3, 2], [0, 2])];
    case "capacitor":
      return [
        bat(9),
        ...w("w1", [0, 1], [0, 0], [1, 0]),
        part("switch", [1, 0], [2, 0], { id: "sw", closed: opts.closed }),
        part("resistor", [2, 0], [3, 0], { id: "r", value: 1000 }),
        ...w("w2", [3, 0], [4, 0], [4, 1]),
        part("capacitor", [4, 1], [4, 2], { id: "focus", value: k }),
        ...w("w3", [4, 2], [0, 2]),
      ];
    case "inductor":
      return [
        bat(6),
        ...w("w1", [0, 1], [0, 0], [1, 0]),
        part("switch", [1, 0], [2, 0], { id: "sw", closed: opts.closed }),
        part("lamp", [2, 0], [3, 0], { id: "lamp" }),
        ...w("w2", [3, 0], [4, 0], [4, 1]),
        part("inductor", [4, 1], [4, 2], { id: "focus", value: k }),
        ...w("w3", [4, 0], [5, 0], [5, 1]),
        part("diode", [5, 2], [5, 1], { id: "fly" }),
        ...w("w4", [5, 2], [4, 2], [0, 2]),
      ];
    case "diode":
      return [
        bat(9),
        ...w("w1", [0, 1], [0, 0], [1, 0]),
        part("resistor", [1, 0], [2, 0], { id: "r", value: 1000 }),
        ...w("w2", [2, 0], [3, 0], [3, 1]),
        opts.reversed ? part("diode", [3, 2], [3, 1], { id: "focus" }) : part("diode", [3, 1], [3, 2], { id: "focus" }),
        ...w("w3", [3, 2], [0, 2]),
      ];
    case "led":
      return [
        bat(k),
        ...w("w1", [0, 1], [0, 0], [1, 0]),
        part("resistor", [1, 0], [2, 0], { id: "r", value: 330 }),
        ...w("w2", [2, 0], [3, 0], [3, 1]),
        part("led", [3, 1], [3, 2], { id: "focus", led: opts.led }),
        ...w("w3", [3, 2], [0, 2]),
      ];
    case "npn":
      return [
        part("battery", [0, 3], [0, 2], { id: "bat", value: 9 }),
        ...w("w1", [0, 2], [0, 0], [4, 0]),
        part("resistor", [4, 0], [4, 1], { id: "rc", value: 470 }),
        part("led", [4, 1], [4, 2], { id: "led", led: "green" }),
        transistor("npn", [4, 3], { id: "focus" }),
        ...w("w2", [4, 4], [0, 4], [0, 3]),
        ...w("w3", [2, 0], [2, 1]),
        part("resistor", [2, 1], [2, 2], { id: "rb", value: k }),
        ...w("w4", [2, 2], [2, 3], [3, 3]),
      ];
    case "nmos":
      return [
        part("battery", [0, 3], [0, 2], { id: "bat", value: 9 }),
        ...w("w1", [0, 2], [0, 0], [4, 0]),
        part("resistor", [4, 0], [4, 1], { id: "rc", value: 470 }),
        part("led", [4, 1], [4, 2], { id: "led", led: "blue" }),
        transistor("nmos", [4, 3], { id: "focus" }),
        ...w("w2", [4, 4], [0, 4], [0, 3]),
        part("battery", [2, 4], [2, 3], { id: "vg", value: k }),
        ...w("w3", [2, 3], [3, 3]),
      ];
  }
}

export function ComponentExplorer({ group = "passive" }: { group?: "passive" | "active" }) {
  const x = useText(TXT);
  const items = GROUPS[group];
  const [item, setItem] = useState<Item>(items[0]);
  const [values, setValues] = useState<Partial<Record<Item, number>>>({});
  const [closed, setClosed] = useState(false);
  const [reversed, setReversed] = useState(false);
  const [led, setLed] = useState<LedColor>("red");
  const [paused, setPaused] = useState(false);
  const ref = useRef<SVGSVGElement>(null);

  const control = CONTROLS[item];
  const raw = values[item] ?? control?.start ?? 0;
  const k = control?.log ? Number(Math.pow(10, raw).toPrecision(2)) : raw;
  const parts = useMemo(() => build(item, k, { closed, reversed, led }), [item, k, closed, reversed, led]);
  const speed = SPEED[item] ?? 1;
  const { result, phases, broken, reset } = useCircuit(parts, { speed, paused, ref });
  const names = useMemo(() => partNames(parts), [parts]);
  const viewBox = useMemo(() => boundsOf(parts), [parts]);
  const facts = x.items[item];

  const choose = (next: Item) => {
    setItem(next);
    setClosed(false);
    setReversed(false);
    reset();
  };

  // Clicking the drawing toggles the switch when there is one.
  const hasSwitch = parts.some((p) => p.kind === "switch");

  return (
    <DemoFrame title={x.title[group]} subtitle={x.subtitle}>
      <TabBar
        value={item}
        onChange={choose}
        label={x[group]}
        className="mb-4 flex flex-wrap gap-2"
        items={items.map((it) => ({ value: it, label: x.items[it].name }))}
        tabClassName="rounded-lg border border-border bg-soft px-3 py-1.5 text-sm font-medium transition hover:bg-soft-strong data-[state=active]:border-accent data-[state=active]:bg-accent data-[state=active]:text-white"
      />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div>
          <svg
            ref={ref}
            viewBox={viewBox}
            className={`w-full rounded-lg bg-inset ${hasSwitch ? "cursor-pointer" : ""}`}
            role="img"
            aria-label={`${facts.name}. ${facts.what}`}
            onClick={() => hasSwitch && setClosed((c) => !c)}
          >
            <BoardParts parts={parts} result={result} phases={phases} broken={broken} names={names} showCurrents />
          </svg>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {hasSwitch && (
              <Button primary onClick={() => setClosed((c) => !c)}>
                {x.toggle}
              </Button>
            )}
            {item === "diode" && (
              <Button primary onClick={() => setReversed((r) => !r)}>
                ⇄ {x.reverse}
              </Button>
            )}
            <Button onClick={() => setPaused((p) => !p)}>{paused ? x.play : x.pause}</Button>
            <Button
              onClick={() => {
                setClosed(false);
                reset();
              }}
            >
              {x.reset}
            </Button>
          </div>
          {hasSwitch && <p className="mt-2 text-xs text-foreground/55">{x.switchHint}</p>}
          {speed !== 1 && <p className="mt-1 text-xs text-foreground/55">{x.slowNote.replace("{k}", String(speed))}</p>}
          {broken.size > 0 && <p className="mt-2 rounded-lg border border-red-400/50 bg-red-400/10 px-3 py-2 text-sm text-red-300">{x.burnt}</p>}
        </div>

        <div className="space-y-4">
          <div>
            <p className="text-[11px] font-semibold tracking-wider text-accent-2 uppercase">{x[group]}</p>
            <p className="text-xl font-semibold">{facts.name}</p>
            <p className="mt-1 text-sm text-foreground/80">{facts.what}</p>
          </div>
          {control && (
            <Slider
              label={facts.control}
              value={raw}
              min={control.min}
              max={control.max}
              step={control.step}
              onChange={(v) => setValues((s) => ({ ...s, [item]: v }))}
              format={() => eng(k, control.unit)}
            />
          )}
          {item === "led" && (
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="text-foreground/70">{x.color}</span>
              {(Object.keys(LED_COLORS) as LedColor[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setLed(c)}
                  aria-pressed={led === c}
                  title={x.colors[c]}
                  className={`h-6 w-6 rounded-full border-2 ${led === c ? "border-foreground" : "border-transparent"}`}
                  style={{ background: LED_COLORS[c].glow }}
                >
                  <span className="sr-only">{x.colors[c]}</span>
                </button>
              ))}
            </div>
          )}
          <Readings item={item} result={result} x={x} />
          <dl className="space-y-2 text-sm">
            {(["how", "symbol", "values", "uses", "try"] as const).map((key) => (
              <div key={key}>
                <dt className="font-semibold text-foreground/90">{x[key]}</dt>
                <dd className="text-foreground/70">{facts[key]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </DemoFrame>
  );
}

function Readings({ item, result, x }: { item: Item; result: SimResult | null; x: (typeof TXT)["en"] }) {
  const f = result?.parts.get("focus");
  if (!f) return null;
  const rows: [string, string][] = [];
  if (item === "npn") {
    const ib = f.terms?.[0] ?? 0;
    const ic = f.terms?.[1] ?? 0;
    rows.push([x.ib, eng(ib, "A")], [x.ic, eng(ic, "A")], [x.gain, Math.abs(ib) > 1e-9 ? (ic / ib).toFixed(0) : "–"]);
  } else if (item === "nmos") {
    rows.push([x.id, eng(f.i, "A")], [x.ig, eng(Math.abs(f.terms?.[0] ?? 0), "A")]);
  } else {
    rows.push([item === "inductor" ? x.icoil : x.current, eng(Math.abs(f.i), "A")], [item === "capacitor" ? x.vcap : x.voltage, eng(Math.abs(f.v), "V")]);
    if (item === "resistor" || item === "led") rows.push([x.power, eng(Math.abs(f.p), "W")]);
  }
  return (
    <dl className="grid grid-cols-3 gap-2 text-sm">
      {rows.map(([label, value]) => (
        <div key={label} className="rounded-lg bg-soft p-2">
          <dt className="text-xs text-foreground/60">{label}</dt>
          <dd className="font-mono text-amber-300">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
