import type { Locale } from "@/i18n/config";
import type { BoardPart } from "./board";
import { isSource, isTransistor, keyOf, nodeColor, nodePotentials, terminals } from "./board";
import { eng } from "./physics";
import { ratingsOf } from "./catalog";
import { AMMETER_R, LAMP_POWER, LAMP_R, LED_COLORS, NMOS_K, NMOS_VTH, VOLTMETER_R, WIRE_R, pwmAverage, sourceR, type Reading, type SimResult, type Wave } from "./solver";

// "How these values are found": the formulas behind the readings of one part, with the numbers of the
// running circuit put in. The steps read like a worked textbook example: node potentials (N0 is the
// ground), the part's own law, its power, then Kirchhoff's laws at its node and around its loop.

/** What a step uses on the circuit: the nodes, the parts (by id) and the meshes it is written for. */
export type Focus = { nodes?: string[]; parts?: string[]; meshes?: string[] };
export type Step = { title: string; tex: string; note?: string; focus?: Focus };

/** What the explanation needs to know about the circuit around the part. */
export type Context = {
  /** Reference designators such as R1, D1, V1. */
  names: Record<string, string>;
  /** Node name (N0, N1, …) of each grid point. */
  nets: Map<string, string>;
  parts: readonly BoardPart[];
};

const TXT = {
  en: {
    across: "Voltage across {p}: the potential difference between its two nodes",
    ground: "Potentials are measured from node N0, the ground (minus terminal of the source, 0 V).",
    ohm: "Ohm's law gives the current through {p}",
    power: "Power dissipated in {p}",
    ofRating: "{n} % of its 0.25 W rating.",
    lamp: "Power in the lamp, and how bright it is",
    lampNote: "The lamp is rated 0.5 W; at {n} % of that it glows at {n} % brightness.",
    wire: "Voltage along a wire",
    wireNote: "A wire has almost no resistance, so its two ends are the same node.",
    closed: "{p} is closed: it behaves like a wire",
    open: "{p} is open: no current can flow",
    openNote: "The whole potential difference of the gap appears across the open contact.",
    fuse: "Current through {p} compared with its rating",
    fuseNote: "Above 100 % the fuse wire melts and opens the circuit.",
    terminal: "Terminal voltage of {p}: its EMF minus the drop on its internal resistance",
    sine: "EMF of {p} at this instant",
    delivered: "Power delivered by {p}",
    charge: "Charge stored in {p}",
    capEnergy: "Energy stored in the electric field of {p}",
    capRate: "The current sets how fast the voltage of {p} changes",
    capRateNote: "When the current is zero the voltage is constant: the capacitor is fully charged.",
    coilEnergy: "Energy stored in the magnetic field of {p}",
    coilRate: "The voltage sets how fast the current of {p} changes",
    coilRateNote: "In steady state the voltage is almost zero and the coil behaves like a wire.",
    forward: "{p} is forward biased: it conducts",
    reverse: "{p} blocks: V_AK is below its threshold",
    shockley: "Diode equation: the current rises exponentially with V_AK",
    ledRating: "Current through {p} compared with its 40 mA limit",
    ammeter: "{p} measures the current through its branch",
    ammeterNote: "Its resistance is only 0.01 Ω, so it is connected in series without changing the circuit.",
    voltmeter: "{p} measures the potential difference between its nodes",
    voltmeterNote: "Its 10 MΩ resistance draws almost no current, so it is connected in parallel.",
    vbe: "Base-emitter voltage of {p}: the junction conducts",
    vbeOff: "Base-emitter voltage of {p}: below about 0.6 V the junction does not conduct",
    npnOff: "No base current: {p} is cut off",
    npnActive: "Active region: the collector current is β times the base current",
    npnSat: "Saturation: β · I_B is more than the collector circuit allows",
    npnSatNote: "{p} acts as a closed switch: V_CE is almost zero and the collector circuit sets I_C.",
    emitter: "Emitter current: the sum of the base and collector currents",
    tPower: "Power dissipated in {p}",
    vgs: "Gate-source voltage of {p}",
    nmosOff: "Below the threshold voltage: no channel, {p} is cut off",
    nmosSat: "Saturation: the gate voltage sets the drain current",
    nmosOn: "Fully on (ohmic region): the channel behaves like a small resistance",
    gate: "The gate is insulated: no gate current, so the source current equals the drain current",
    kcl: "Kirchhoff's current law at node {n}: the currents in equal the currents out",
    kclSeries: "Only {a} and {b} meet at {n}, so they are in series and carry the same current.",
    kvl: "Kirchhoff's voltage law around the loop: the source voltage equals the sum of the drops",
    kvlNote: "The circuit is a single loop, so the same current flows through every part.",
    of: "of",
    isrc: "{p} sets the current of its branch",
    isrcNote: "An ideal current source gives the same current into any load; its voltage is whatever the circuit needs.",
    isrcV: "Voltage across {p}, set by the rest of the circuit",
    zener: "{p} is a Zener diode in breakdown: it holds its Zener voltage",
    zenerNote: "In reverse, below its Zener voltage it blocks; at that voltage the current rises steeply, so the voltage stays almost constant.",
  },
  ro: {
    across: "Tensiunea pe {p}: diferența de potențial dintre cele două noduri ale sale",
    ground: "Potențialele se măsoară față de nodul N0, masa (borna minus a sursei, 0 V).",
    ohm: "Legea lui Ohm dă curentul prin {p}",
    power: "Puterea disipată în {p}",
    ofRating: "{n} % din puterea nominală de 0,25 W.",
    lamp: "Puterea în bec și cât de tare luminează",
    lampNote: "Becul are puterea nominală de 0,5 W; la {n} % din ea luminează la {n} %.",
    wire: "Tensiunea de-a lungul unui fir",
    wireNote: "Un fir are o rezistență aproape nulă, deci cele două capete ale lui sunt același nod.",
    closed: "{p} este închis: se comportă ca un fir",
    open: "{p} este deschis: nu poate trece curent",
    openNote: "Toată diferența de potențial a întreruperii apare pe contactul deschis.",
    fuse: "Curentul prin {p} față de valoarea nominală",
    fuseNote: "Peste 100 % firul siguranței se topește și întrerupe circuitul.",
    terminal: "Tensiunea la bornele lui {p}: tensiunea electromotoare minus căderea pe rezistența internă",
    sine: "Tensiunea electromotoare a lui {p} în acest moment",
    delivered: "Puterea debitată de {p}",
    charge: "Sarcina stocată în {p}",
    capEnergy: "Energia stocată în câmpul electric al lui {p}",
    capRate: "Curentul stabilește cât de repede se schimbă tensiunea pe {p}",
    capRateNote: "Când curentul este zero, tensiunea este constantă: condensatorul s-a încărcat complet.",
    coilEnergy: "Energia stocată în câmpul magnetic al lui {p}",
    coilRate: "Tensiunea stabilește cât de repede se schimbă curentul prin {p}",
    coilRateNote: "În regim staționar tensiunea este aproape zero, iar bobina se comportă ca un fir.",
    forward: "{p} este polarizată direct: conduce",
    reverse: "{p} blochează: V_AK este sub tensiunea de prag",
    shockley: "Ecuația diodei: curentul crește exponențial cu V_AK",
    ledRating: "Curentul prin {p} față de limita de 40 mA",
    ammeter: "{p} măsoară curentul din ramura lui",
    ammeterNote: "Are doar 0,01 Ω, așa că se leagă în serie fără să modifice circuitul.",
    voltmeter: "{p} măsoară diferența de potențial dintre nodurile lui",
    voltmeterNote: "Rezistența de 10 MΩ consumă aproape deloc curent, așa că se leagă în paralel.",
    vbe: "Tensiunea bază-emitor a lui {p}: joncțiunea conduce",
    vbeOff: "Tensiunea bază-emitor a lui {p}: sub circa 0,6 V joncțiunea nu conduce",
    npnOff: "Nu există curent de bază: {p} este blocat",
    npnActive: "Regiunea activă: curentul de colector este de β ori curentul de bază",
    npnSat: "Saturație: β · I_B este mai mult decât permite circuitul de colector",
    npnSatNote: "{p} se comportă ca un întrerupător închis: V_CE este aproape zero, iar circuitul de colector stabilește I_C.",
    emitter: "Curentul de emitor: suma curenților de bază și de colector",
    tPower: "Puterea disipată în {p}",
    vgs: "Tensiunea grilă-sursă a lui {p}",
    nmosOff: "Sub tensiunea de prag: nu există canal, {p} este blocat",
    nmosSat: "Saturație: tensiunea de grilă stabilește curentul de drenă",
    nmosOn: "Complet deschis (regiunea ohmică): canalul se comportă ca o rezistență mică",
    gate: "Grila este izolată: nu are curent, deci curentul de sursă este egal cu cel de drenă",
    kcl: "Prima teoremă a lui Kirchhoff în nodul {n}: suma curenților care intră este egală cu suma celor care ies",
    kclSeries: "În {n} se întâlnesc doar {a} și {b}, deci sunt legate în serie și au același curent.",
    kvl: "A doua teoremă a lui Kirchhoff pe buclă: tensiunea sursei este egală cu suma căderilor de tensiune",
    kvlNote: "Circuitul are o singură buclă, deci prin toate componentele trece același curent.",
    of: "din",
    isrc: "{p} impune curentul laturii sale",
    isrcNote: "O sursă ideală de curent dă același curent în orice sarcină; tensiunea ei este cea de care are nevoie circuitul.",
    isrcV: "Tensiunea pe {p}, stabilită de restul circuitului",
    zener: "{p} este o diodă Zener în străpungere: menține tensiunea Zener",
    zenerNote: "Polarizată invers, sub tensiunea Zener blochează; la această tensiune curentul crește brusc, deci tensiunea rămâne aproape constantă.",
  },
};

const fill = (s: string, vars: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? `{${k}}`));

/** A value with its unit, as LaTeX: 4.7 kΩ becomes 4.7\,\text{k}\Omega; a decimal comma in Romanian. A negative value gets brackets, so "a − (−b)" never reads "a − −b". */
export function q(value: number, unit: string, locale: Locale) {
  // Node voltages carry rounding noise of nanovolts around 0 V: show it as the 0 it is.
  const v = (unit === "V" && Math.abs(value) < 1e-6) || (unit === "A" && Math.abs(value) < 1e-12) ? 0 : value;
  const s = eng(v, unit);
  const m = /^(-?[\d.]+|∞)\s(.*)$/.exec(s);
  const digits = (m?.[1] ?? s).replace("∞", "\\infty");
  const rest = m?.[2] ?? "";
  // Letters first, so the \Omega and \mu put in afterwards are not wrapped in \text.
  const unitTex = rest.replace(/([a-zA-Z]+)/g, "\\text{$1}").replace("µ", "\\mu ").replace("Ω", "\\Omega");
  const n = locale === "ro" ? digits.replace(".", "{,}") : digits;
  const out = rest ? `${n}\\,${unitTex}` : n;
  return v < 0 ? `(${out})` : out;
}

export const num = (v: number, locale: Locale, digits = 3) => {
  const s = String(Number(v.toPrecision(digits)));
  return locale === "ro" ? s.replace(".", "{,}") : s;
};

/** A quantity of a named part as LaTeX: V_{\text{R1}}. */
const sub = (sym: string, name: string) => `${sym}_{\\text{${name}}}`;

/** Currents flowing into a node from each part attached to it (wires join points of one node and are left out). */
function nodeCurrents(net: string, ctx: Context, result: SimResult) {
  const list: { name: string; into: number }[] = [];
  for (const q of ctx.parts) {
    if (q.kind === "wire") continue;
    const r = result.parts.get(q.id);
    if (!r) continue;
    terminals(q).forEach((t, k) => {
      if (ctx.nets.get(keyOf(t)) !== net) return;
      const into = isTransistor(q.kind) ? -(r.terms?.[k] ?? 0) : k === 0 ? -r.i : r.i;
      list.push({ name: ctx.names[q.id] ?? q.kind, into });
    });
  }
  return list;
}

/** The parts of the circuit in order around its loop, if the circuit is one single loop with one source. */
function singleLoop(ctx: Context) {
  const parts = ctx.parts.filter((p) => p.kind !== "wire");
  if (parts.some((p) => isTransistor(p.kind)) || parts.filter((p) => isSource(p.kind)).length !== 1) return null;
  const degree = new Map<string, number>();
  for (const p of parts) for (const t of terminals(p)) degree.set(ctx.nets.get(keyOf(t)) ?? "", (degree.get(ctx.nets.get(keyOf(t)) ?? "") ?? 0) + 1);
  if ([...degree.values()].some((d) => d !== 2) || degree.size !== parts.length) return null;
  return parts;
}

/** The formulas behind the readings of one part. */
export function explain(p: BoardPart, r: Reading | undefined, result: SimResult | null, locale: Locale, ctx: Context): Step[] {
  if (!r || !result) return [];
  const x = TXT[locale];
  const Q = (v: number, u: string) => q(v, u, locale);
  const name = ctx.names[p.id] ?? "";
  const t = (s: string, vars: Record<string, string | number> = {}) => fill(s, { p: name, ...vars });
  const potentials = nodePotentials(ctx.parts, ctx.nets, result.v);
  // The potential of a terminal is the potential of its node (one value per node, N0 = 0 V).
  const V = (k: string) => potentials.get(ctx.nets.get(k) ?? "") ?? result.v.get(k) ?? 0;
  const net = (g: readonly [number, number]) => ctx.nets.get(keyOf(g)) ?? "?";
  // A node potential and its value in the colour of the node on the board.
  const NV = (g: readonly [number, number]) => `\\textcolor{${nodeColor(net(g))}}{V_{${net(g)}}}`;
  const NQ = (g: readonly [number, number], v: number) => `\\textcolor{${nodeColor(net(g))}}{${Q(v, "V")}}`;
  const steps: Step[] = [];

  if (isTransistor(p.kind)) {
    const [tb, , te] = terminals(p);
    const [ib, ic] = r.terms ?? [0, 0, 0];
    const vb = V(keyOf(tb));
    const ve = V(keyOf(te));
    if (p.kind === "npn") {
      const beta = p.value;
      steps.push({
        title: t(vb - ve > 0.5 ? x.vbe : x.vbeOff),
        tex: `V_{BE} = ${NV(tb)} - ${NV(te)} = ${NQ(tb, vb)} - ${NQ(te, ve)} = ${Q(vb - ve, "V")}`,
        note: x.ground,
      });
      if (Math.abs(ib) < 1e-9) steps.push({ title: t(x.npnOff), tex: `I_B \\approx 0 \\;\\Rightarrow\\; I_C = \\beta \\cdot I_B \\approx 0` });
      else if (ic > 0.9 * beta * ib) steps.push({ title: x.npnActive, tex: `I_C = \\beta \\cdot I_B = ${beta} \\times ${Q(ib, "A")} = ${Q(beta * ib, "A")}` });
      else
        steps.push({
          title: x.npnSat,
          tex: `\\beta \\cdot I_B = ${beta} \\times ${Q(ib, "A")} = ${Q(beta * ib, "A")} \\gt I_C = ${Q(ic, "A")}`,
          note: t(x.npnSatNote),
        });
      steps.push({ title: x.emitter, tex: `I_E = I_B + I_C = ${Q(ib, "A")} + ${Q(ic, "A")} = ${Q(ib + ic, "A")}` });
      steps.push({ title: t(x.tPower), tex: `P = V_{CE} \\cdot I_C = ${Q(r.v, "V")} \\times ${Q(ic, "A")} = ${Q(r.v * ic, "W")}` });
    } else {
      const vgs = vb - ve;
      const vds = r.v;
      const vth = p.vth ?? NMOS_VTH;
      const kp = p.k ?? NMOS_K;
      steps.push({ title: t(x.vgs), tex: `V_{GS} = ${NV(tb)} - ${NV(te)} = ${NQ(tb, vb)} - ${NQ(te, ve)} = ${Q(vgs, "V")}`, note: x.ground });
      const vov = vgs - vth;
      if (vov <= 0.05) steps.push({ title: t(x.nmosOff), tex: `V_{GS} = ${Q(vgs, "V")} \\lt V_{th} = ${Q(vth, "V")} \\;\\Rightarrow\\; I_D \\approx 0` });
      else if (vds >= vov)
        steps.push({
          title: x.nmosSat,
          tex: `I_D = \\tfrac{k}{2}\\,(V_{GS} - V_{th})^2 = ${num(kp / 2, locale)} \\times (${num(vgs, locale)} - ${num(vth, locale)})^2 = ${Q((kp / 2) * vov * vov, "A")}`,
        });
      else steps.push({ title: x.nmosOn, tex: `R_{DS} = \\frac{V_{DS}}{I_D} = \\frac{${Q(vds, "V")}}{${Q(ic, "A")}} = ${Q(vds / Math.max(ic, 1e-12), "Ω")}` });
      steps.push({ title: x.gate, tex: `I_G = 0 \\;\\Rightarrow\\; I_S = I_D = ${Q(ic, "A")}` });
      steps.push({ title: t(x.tPower), tex: `P = V_{DS} \\cdot I_D = ${Q(vds, "V")} \\times ${Q(ic, "A")} = ${Q(vds * ic, "W")}` });
    }
    return steps;
  }

  // Two-terminal parts. The voltage is written from the higher node to the lower one, so it is positive,
  // and the current flows that way through a passive part.
  const [ta, tb] = terminals(p);
  const va = V(keyOf(ta));
  const vb = V(keyOf(tb));
  const [hi, lo, vHi, vLo] = va >= vb ? [ta, tb, va, vb] : [tb, ta, vb, va];
  const vAcross = vHi - vLo;
  const i = Math.abs(r.i);
  const Vp = sub("V", name);
  const Ip = sub("I", name);
  const Pp = sub("P", name);
  const across: Step = {
    title: t(x.across),
    tex: `${Vp} = ${NV(hi)} - ${NV(lo)} = ${NQ(hi, vHi)} - ${NQ(lo, vLo)} = ${Q(vAcross, "V")}`,
    note: x.ground,
  };
  // The node where the current leaves the part: Kirchhoff's current law is written there.
  const outNode = isSource(p.kind) ? net(r.i >= 0 ? tb : ta) : net(lo);
  const kcl = (): Step | null => {
    const list = nodeCurrents(outNode, ctx, result).filter((c) => Math.abs(c.into) > 1e-9);
    const ins = list.filter((c) => c.into > 0);
    const outs = list.filter((c) => c.into < 0);
    if (!ins.length || !outs.length) return null;
    const side = (cs: typeof list) => cs.map((c) => sub("I", c.name)).join(" + ");
    const vals = (cs: typeof list) => cs.map((c) => Q(Math.abs(c.into), "A")).join(" + ");
    const sum = (cs: typeof list) => cs.reduce((s, c) => s + Math.abs(c.into), 0);
    const series = ins.length === 1 && outs.length === 1;
    return {
      title: fill(x.kcl, { n: outNode }),
      tex: `${side(ins)} = ${side(outs)} \\quad\\Rightarrow\\quad ${vals(ins)}${ins.length > 1 ? ` = ${Q(sum(ins), "A")}` : ""} = ${vals(outs)}${outs.length > 1 ? ` = ${Q(sum(outs), "A")}` : ""}`,
      note: series ? fill(x.kclSeries, { n: outNode, a: ins[0].name, b: outs[0].name }) : undefined,
    };
  };
  const kvl = (): Step | null => {
    const loop = singleLoop(ctx);
    if (!loop) return null;
    const src = loop.find((q) => isSource(q.kind))!;
    const others = loop.filter((q) => q !== src);
    const drop = (q: BoardPart) => Math.abs(result.parts.get(q.id)?.v ?? 0);
    const nm = (q: BoardPart) => ctx.names[q.id] ?? "";
    return {
      title: x.kvl,
      tex: `${sub("V", nm(src))} = ${others.map((q) => sub("V", nm(q))).join(" + ")} \\quad\\Rightarrow\\quad ${Q(drop(src), "V")} = ${others.map((q) => Q(drop(q), "V")).join(" + ")}`,
      note: x.kvlNote,
    };
  };
  const laws = () => {
    for (const s of [kcl(), kvl()]) if (s) steps.push(s);
  };

  switch (p.kind) {
    case "resistor": {
      steps.push(across);
      steps.push({ title: t(x.ohm), tex: `${Ip} = \\frac{${Vp}}{${sub("R", name)}} = \\frac{${Q(vAcross, "V")}}{${Q(p.value, "Ω")}} = ${Q(i, "A")}` });
      const pw = vAcross * i;
      const pmax = ratingsOf(p).pmax ?? 0.25;
      steps.push({
        title: t(x.power),
        tex: `${Pp} = ${Vp} \\cdot ${Ip} = ${Q(vAcross, "V")} \\times ${Q(i, "A")} = ${Q(pw, "W")}`,
        note: fill(x.ofRating, { n: Math.round((100 * pw) / pmax) }).replace(locale === "ro" ? "0,25 W" : "0.25 W", locale === "ro" ? eng(pmax, "W").replace(".", ",") : eng(pmax, "W")),
      });
      laws();
      break;
    }
    case "lamp": {
      steps.push(across);
      steps.push({ title: t(x.ohm), tex: `${Ip} = \\frac{${Vp}}{R} = \\frac{${Q(vAcross, "V")}}{${Q(LAMP_R, "Ω")}} = ${Q(i, "A")}` });
      const pct = Math.round((100 * vAcross * i) / LAMP_POWER);
      steps.push({ title: x.lamp, tex: `${Pp} = ${Vp} \\cdot ${Ip} = ${Q(vAcross * i, "W")}`, note: fill(x.lampNote, { n: pct }) });
      laws();
      break;
    }
    case "wire":
      steps.push({ title: x.wire, tex: `V = I \\cdot R = ${Q(i, "A")} \\times ${Q(WIRE_R, "Ω")} = ${Q(i * WIRE_R, "V")}`, note: x.wireNote });
      break;
    case "switch":
    case "button":
      if (p.closed) steps.push({ title: t(x.closed), tex: `${Vp} = ${Ip} \\cdot R \\approx ${Q(i, "A")} \\times ${Q(WIRE_R, "Ω")} = ${Q(i * WIRE_R, "V")}`, note: x.wireNote });
      else steps.push({ title: t(x.open), tex: `${Ip} = 0 \\qquad ${Vp} = ${NV(hi)} - ${NV(lo)} = ${Q(vAcross, "V")}`, note: x.openNote });
      laws();
      break;
    case "fuse":
      steps.push({ title: t(x.fuse), tex: `\\frac{${Ip}}{I_{\\text{n}}} = \\frac{${Q(i, "A")}}{${Q(p.value, "A")}} = ${Math.round((100 * i) / p.value)}\\,\\%`, note: x.fuseNote });
      laws();
      break;
    case "isrc": {
      const u = -r.v;
      steps.push({ title: t(x.isrc), tex: `${Ip} = J = ${Q(p.value, "A")}`, note: x.isrcNote });
      steps.push({ title: t(x.isrcV), tex: `${Vp} = ${NV(tb)} - ${NV(ta)} = ${Q(u, "V")}`, note: x.ground });
      steps.push({ title: t(x.delivered), tex: `${Pp} = ${Vp} \\cdot J = ${Q(u, "V")} \\times ${Q(p.value, "A")} = ${Q(u * p.value, "W")}` });
      laws();
      break;
    }
    case "battery":
    case "ac": {
      // The EMF at this moment is the terminal voltage plus the drop on the internal resistance.
      const rs = sourceR(p);
      const terminalV = -r.v;
      const emf = terminalV + r.i * rs;
      const f = Q(p.freq ?? 1, "Hz");
      const off = p.offset ? ` + ${Q(p.offset, "V")}` : "";
      const D = Math.round(100 * (p.duty ?? 0.5));
      if (p.kind === "ac") {
        const tex: Record<Wave, string> = {
          sine: `E = V_p \\sin(2\\pi f t)${off ? " + V_{DC}" : ""} = ${Q(p.value, "V")} \\cdot \\sin(2\\pi \\cdot ${f} \\cdot t)${off} = ${Q(emf, "V")}`,
          square: `E = \\pm V_p${off ? " + V_{DC}" : ""},\\ D = ${D}\\,\\% \\Rightarrow \\overline{E} = V_p (2D - 1)${off} = ${Q(pwmAverage(p), "V")},\\ E(t) = ${Q(emf, "V")}`,
          pulse: `E \\in \\{0,\\ V_p\\},\\ D = \\frac{t_{on}}{T} = ${D}\\,\\% \\Rightarrow \\overline{E} = D \\cdot V_p${off} = ${Q(pwmAverage(p), "V")},\\ E(t) = ${Q(emf, "V")}`,
          triangle: `E = V_p \\cdot \\tfrac{2}{\\pi} \\arcsin(\\sin 2\\pi f t)${off} = ${Q(emf, "V")}`,
          sawtooth: `E = V_p \\left(2\\,\\{f t + \\tfrac12\\} - 1\\right)${off} = ${Q(emf, "V")}`,
          am: `E = V_p\\,[1 + m \\sin(2\\pi f_m t)] \\sin(2\\pi f_c t)${off},\\ m = ${num(p.modIndex ?? 0.5, locale)} \\Rightarrow E = ${Q(emf, "V")}`,
          fm: `E = V_p \\sin\\!\\left(2\\pi f_c t + \\beta \\sin 2\\pi f_m t\\right)${off},\\ \\beta = \\frac{\\Delta f}{f_m} = ${num(p.modIndex ?? 5, locale)} \\Rightarrow E = ${Q(emf, "V")}`,
        };
        steps.push({ title: t(x.sine), tex: tex[p.wave ?? "sine"] });
      }
      steps.push({
        title: t(x.terminal),
        tex: `${Vp} = E - ${Ip} \\cdot r = ${Q(emf, "V")} - ${Q(r.i, "A")} \\times ${Q(rs, "Ω")} = ${Q(terminalV, "V")}`,
        note: x.ground,
      });
      steps.push({ title: t(x.delivered), tex: `${Pp} = ${Vp} \\cdot ${Ip} = ${Q(terminalV, "V")} \\times ${Q(r.i, "A")} = ${Q(-r.p, "W")}` });
      laws();
      break;
    }
    case "capacitor":
      steps.push(across);
      steps.push({ title: t(x.charge), tex: `Q = C \\cdot ${Vp} = ${Q(p.value, "F")} \\times ${Q(vAcross, "V")} = ${Q(p.value * vAcross, "C")}` });
      steps.push({ title: t(x.capEnergy), tex: `W = \\tfrac{1}{2}\\, C\\, ${Vp}^2 = \\tfrac{1}{2} \\times ${Q(p.value, "F")} \\times (${Q(vAcross, "V")})^2 = ${Q(0.5 * p.value * vAcross * vAcross, "J")}` });
      steps.push({
        title: t(x.capRate),
        tex: `${Ip} = C\\,\\frac{dv}{dt} \\;\\Rightarrow\\; \\frac{dv}{dt} = \\frac{${Q(i, "A")}}{${Q(p.value, "F")}} = ${Q(i / p.value, "V/s")}`,
        note: x.capRateNote,
      });
      laws();
      break;
    case "inductor":
      steps.push(across);
      steps.push({ title: t(x.coilEnergy), tex: `W = \\tfrac{1}{2}\\, L\\, ${Ip}^2 = \\tfrac{1}{2} \\times ${Q(p.value, "H")} \\times (${Q(i, "A")})^2 = ${Q(0.5 * p.value * i * i, "J")}` });
      steps.push({
        title: t(x.coilRate),
        tex: `${Vp} = L\\,\\frac{di}{dt} \\;\\Rightarrow\\; \\frac{di}{dt} = \\frac{${Q(vAcross, "V")}}{${Q(p.value, "H")}} = ${Q(vAcross / p.value, "A/s")}`,
        note: x.coilRateNote,
      });
      laws();
      break;
    case "diode":
    case "led": {
      const vak = va - vb;
      const vf = p.vf ?? (p.kind === "led" ? LED_COLORS[p.led ?? "red"].vf : 0.7);
      steps.push({ ...across, tex: `V_{AK} = ${NV(ta)} - ${NV(tb)} = ${NQ(ta, va)} - ${NQ(tb, vb)} = ${Q(vak, "V")}` });
      steps.push(
        vak > vf - 0.15
          ? { title: t(x.forward), tex: `V_{AK} = ${Q(vak, "V")} \\approx V_F = ${Q(vf, "V")} \\;\\Rightarrow\\; ${Ip} = ${Q(i, "A")}` }
          : p.bv && -vak > p.bv - 0.3
            ? { title: t(x.zener), tex: `V_{KA} = ${Q(-vak, "V")} \\approx V_Z = ${Q(p.bv, "V")} \\;\\Rightarrow\\; ${Ip} = ${Q(i, "A")}`, note: x.zenerNote }
            : { title: t(x.reverse), tex: `V_{AK} = ${Q(vak, "V")} \\lt V_F = ${Q(vf, "V")} \\;\\Rightarrow\\; ${Ip} \\approx 0` },
      );
      steps.push({ title: x.shockley, tex: `I = I_S \\left(e^{V_{AK}/(n V_T)} - 1\\right)` });
      if (p.kind === "led") {
        const imax = ratingsOf(p).imax ?? 0.04;
        steps.push({ title: t(x.ledRating).replace("40 mA", eng(imax, "A")), tex: `\\frac{${Ip}}{I_{\\max}} = \\frac{${Q(i, "A")}}{${Q(imax, "A")}} = ${Math.round((100 * i) / imax)}\\,\\%` });
      }
      steps.push({ title: t(x.power), tex: `${Pp} = V_{AK} \\cdot ${Ip} = ${Q(Math.abs(vak), "V")} \\times ${Q(i, "A")} = ${Q(Math.abs(vak) * i, "W")}` });
      laws();
      break;
    }
    case "ammeter":
      steps.push({ title: t(x.ammeter), tex: `${Vp} = ${Ip} \\cdot R_A = ${Q(i, "A")} \\times ${Q(AMMETER_R, "Ω")} = ${Q(i * AMMETER_R, "V")}`, note: x.ammeterNote });
      laws();
      break;
    case "voltmeter":
      steps.push(across);
      steps.push({ title: t(x.voltmeter), tex: `${Ip} = \\frac{${Vp}}{R_V} = \\frac{${Q(vAcross, "V")}}{${Q(VOLTMETER_R, "Ω")}} = ${Q(vAcross / VOLTMETER_R, "A")}`, note: x.voltmeterNote });
      break;
  }
  return steps;
}
