import type { BoardPart } from "./board";
import type { Kind, Reading } from "./solver";

// Real parts with their codes and datasheet limits. Picking a code puts its model (forward voltage,
// Zener voltage, β, MOSFET threshold, internal resistance) on the part, and its ratings drive the
// warnings: a part above a rating is flagged, a part with a code far above it burns out (opens).
// The numbers are typical datasheet values, rounded; a lab uses the datasheet of the batch it has.

export type Ratings = {
  /**
   * Maximum voltage: working voltage of a resistor or capacitor, repetitive reverse voltage of a diode,
   * reverse voltage of an LED, V_CEO of a bipolar transistor, V_DS of a MOSFET.
   */
  vmax?: number;
  /** Maximum continuous current: forward current of a diode or LED, I_C, I_D, coil current, source current. */
  imax?: number;
  /** Maximum power dissipation (without a heatsink for transistors). */
  pmax?: number;
  /** MOSFET: maximum gate-source voltage, either polarity. */
  vgsmax?: number;
  /** Electrolytic or tantalum capacitor: terminal a is the + terminal and must stay positive. */
  polarized?: boolean;
};

export type CatalogItem = Ratings & {
  code: string;
  kind: Kind;
  /** Type and package, in both languages. */
  desc: { en: string; ro: string };
  /** The model put on the part when this code is chosen. */
  set: Partial<Pick<BoardPart, "value" | "vf" | "bv" | "vth" | "k" | "led" | "rint">>;
  /** The part keeps its own value; the code only gives the ratings (resistor series, function generator). */
  keepValue?: boolean;
};

const d = (en: string, ro: string) => ({ en, ro });

export const CATALOG: CatalogItem[] = [
  // Resistors: the code is the series and package; the resistance stays the one you set.
  { code: "CFR-25", kind: "resistor", desc: d("Carbon film, 0.25 W, axial", "Peliculă de carbon, 0,25 W, axial"), set: {}, keepValue: true, pmax: 0.25, vmax: 250 },
  { code: "MFR-25", kind: "resistor", desc: d("Metal film 1 %, 0.25 W, axial", "Peliculă metalică 1 %, 0,25 W, axial"), set: {}, keepValue: true, pmax: 0.25, vmax: 250 },
  { code: "MFR-50", kind: "resistor", desc: d("Metal film 1 %, 0.5 W, axial", "Peliculă metalică 1 %, 0,5 W, axial"), set: {}, keepValue: true, pmax: 0.5, vmax: 350 },
  { code: "MOR-1W", kind: "resistor", desc: d("Metal oxide, 1 W, axial", "Oxid metalic, 1 W, axial"), set: {}, keepValue: true, pmax: 1, vmax: 350 },
  { code: "MOR-2W", kind: "resistor", desc: d("Metal oxide, 2 W, axial", "Oxid metalic, 2 W, axial"), set: {}, keepValue: true, pmax: 2, vmax: 500 },
  { code: "SQP-5W", kind: "resistor", desc: d("Cement (ceramic) power resistor, 5 W", "Rezistor de putere în ciment, 5 W"), set: {}, keepValue: true, pmax: 5, vmax: 750 },
  { code: "SMD 0603", kind: "resistor", desc: d("Thick film chip, 0.1 W", "Chip peliculă groasă, 0,1 W"), set: {}, keepValue: true, pmax: 0.1, vmax: 75 },
  { code: "SMD 0805", kind: "resistor", desc: d("Thick film chip, 0.125 W", "Chip peliculă groasă, 0,125 W"), set: {}, keepValue: true, pmax: 0.125, vmax: 150 },
  { code: "SMD 1206", kind: "resistor", desc: d("Thick film chip, 0.25 W", "Chip peliculă groasă, 0,25 W"), set: {}, keepValue: true, pmax: 0.25, vmax: 200 },

  // Ceramic and film capacitors: the code is the marking printed on the part (104 = 10 × 10⁴ pF = 100 nF).
  { code: "102 · 50 V", kind: "capacitor", desc: d("Ceramic C0G, 1 nF", "Ceramic C0G, 1 nF"), set: { value: 1e-9 }, vmax: 50 },
  { code: "103 · 50 V", kind: "capacitor", desc: d("Ceramic X7R, 10 nF", "Ceramic X7R, 10 nF"), set: { value: 10e-9 }, vmax: 50 },
  { code: "104 · 50 V", kind: "capacitor", desc: d("Ceramic X7R, 100 nF (decoupling)", "Ceramic X7R, 100 nF (decuplare)"), set: { value: 100e-9 }, vmax: 50 },
  { code: "105 · 16 V", kind: "capacitor", desc: d("Ceramic X7R, 1 µF", "Ceramic X7R, 1 µF"), set: { value: 1e-6 }, vmax: 16 },
  { code: "106 · 10 V", kind: "capacitor", desc: d("Ceramic X5R, 10 µF, 0805", "Ceramic X5R, 10 µF, 0805"), set: { value: 10e-6 }, vmax: 10 },
  { code: "474J · 63 V", kind: "capacitor", desc: d("Polyester film, 470 nF, 5 %", "Film poliester, 470 nF, 5 %"), set: { value: 470e-9 }, vmax: 63 },
  { code: "105J · 100 V", kind: "capacitor", desc: d("Polyester film, 1 µF, 5 %", "Film poliester, 1 µF, 5 %"), set: { value: 1e-6 }, vmax: 100 },
  // Electrolytic and tantalum capacitors: polarized, + on terminal a.
  { code: "EL 10µ/10V", kind: "capacitor", desc: d("Aluminium electrolytic, 10 µF, 10 V", "Electrolitic cu aluminiu, 10 µF, 10 V"), set: { value: 10e-6 }, vmax: 10, polarized: true },
  { code: "EL 10µ/25V", kind: "capacitor", desc: d("Aluminium electrolytic, 10 µF, 25 V", "Electrolitic cu aluminiu, 10 µF, 25 V"), set: { value: 10e-6 }, vmax: 25, polarized: true },
  { code: "EL 22µ/25V", kind: "capacitor", desc: d("Aluminium electrolytic, 22 µF, 25 V", "Electrolitic cu aluminiu, 22 µF, 25 V"), set: { value: 22e-6 }, vmax: 25, polarized: true },
  { code: "EL 47µ/16V", kind: "capacitor", desc: d("Aluminium electrolytic, 47 µF, 16 V", "Electrolitic cu aluminiu, 47 µF, 16 V"), set: { value: 47e-6 }, vmax: 16, polarized: true },
  { code: "EL 100µ/16V", kind: "capacitor", desc: d("Aluminium electrolytic, 100 µF, 16 V", "Electrolitic cu aluminiu, 100 µF, 16 V"), set: { value: 100e-6 }, vmax: 16, polarized: true },
  { code: "EL 100µ/63V", kind: "capacitor", desc: d("Aluminium electrolytic, 100 µF, 63 V", "Electrolitic cu aluminiu, 100 µF, 63 V"), set: { value: 100e-6 }, vmax: 63, polarized: true },
  { code: "EL 220µ/25V", kind: "capacitor", desc: d("Aluminium electrolytic, 220 µF, 25 V", "Electrolitic cu aluminiu, 220 µF, 25 V"), set: { value: 220e-6 }, vmax: 25, polarized: true },
  { code: "EL 470µ/16V", kind: "capacitor", desc: d("Aluminium electrolytic, 470 µF, 16 V", "Electrolitic cu aluminiu, 470 µF, 16 V"), set: { value: 470e-6 }, vmax: 16, polarized: true },
  { code: "EL 470µ/35V", kind: "capacitor", desc: d("Aluminium electrolytic, 470 µF, 35 V", "Electrolitic cu aluminiu, 470 µF, 35 V"), set: { value: 470e-6 }, vmax: 35, polarized: true },
  { code: "EL 1000µ/16V", kind: "capacitor", desc: d("Aluminium electrolytic, 1000 µF, 16 V", "Electrolitic cu aluminiu, 1000 µF, 16 V"), set: { value: 1e-3 }, vmax: 16, polarized: true },
  { code: "EL 2200µ/25V", kind: "capacitor", desc: d("Aluminium electrolytic, 2200 µF, 25 V (power supply filter)", "Electrolitic cu aluminiu, 2200 µF, 25 V (filtru de alimentare)"), set: { value: 2.2e-3 }, vmax: 25, polarized: true },
  { code: "TA 10µ/16V", kind: "capacitor", desc: d("Tantalum, 10 µF, 16 V", "Tantal, 10 µF, 16 V"), set: { value: 10e-6 }, vmax: 16, polarized: true },
  { code: "SC 1F/5.5V", kind: "capacitor", desc: d("Supercapacitor, 1 F, 5.5 V", "Supercondensator, 1 F, 5,5 V"), set: { value: 1 }, vmax: 5.5, polarized: true },

  // Coils: the current rating is where the core saturates or the winding gets too hot.
  { code: "IND 10µ/3A", kind: "inductor", desc: d("Power choke, 10 µH, 3 A", "Bobină de putere, 10 µH, 3 A"), set: { value: 10e-6 }, imax: 3 },
  { code: "IND 100µ/1A", kind: "inductor", desc: d("Radial choke, 100 µH, 1 A", "Bobină radială, 100 µH, 1 A"), set: { value: 100e-6 }, imax: 1 },
  { code: "IND 1m/0.3A", kind: "inductor", desc: d("Radial choke, 1 mH, 0.3 A", "Bobină radială, 1 mH, 0,3 A"), set: { value: 1e-3 }, imax: 0.3 },
  { code: "IND 10m/0.1A", kind: "inductor", desc: d("Axial choke, 10 mH, 0.1 A", "Bobină axială, 10 mH, 0,1 A"), set: { value: 10e-3 }, imax: 0.1 },
  { code: "IND 100m/50mA", kind: "inductor", desc: d("Ferrite choke, 100 mH, 50 mA", "Bobină cu ferită, 100 mH, 50 mA"), set: { value: 0.1 }, imax: 0.05 },
  { code: "IND 1H/0.2A", kind: "inductor", desc: d("Iron-core choke, 1 H, 0.2 A", "Bobină cu miez de fier, 1 H, 0,2 A"), set: { value: 1 }, imax: 0.2 },
  { code: "IND 10H/0.1A", kind: "inductor", desc: d("Iron-core choke, 10 H, 0.1 A", "Bobină cu miez de fier, 10 H, 0,1 A"), set: { value: 10 }, imax: 0.1 },

  // Diodes
  { code: "1N4148", kind: "diode", desc: d("Small-signal switching diode, DO-35", "Diodă de comutație de semnal mic, DO-35"), set: { vf: 0.72 }, vmax: 100, imax: 0.3, pmax: 0.5 },
  { code: "1N4007", kind: "diode", desc: d("Rectifier, 1 A, 1000 V, DO-41", "Redresoare, 1 A, 1000 V, DO-41"), set: { vf: 0.75 }, vmax: 1000, imax: 1 },
  { code: "1N5408", kind: "diode", desc: d("Rectifier, 3 A, 1000 V, DO-201", "Redresoare, 3 A, 1000 V, DO-201"), set: { vf: 0.75 }, vmax: 1000, imax: 3 },
  { code: "1N5819", kind: "diode", desc: d("Schottky, 1 A, 40 V (low drop)", "Schottky, 1 A, 40 V (cădere mică)"), set: { vf: 0.32 }, vmax: 40, imax: 1 },
  { code: "BAT85", kind: "diode", desc: d("Schottky, 200 mA, 30 V", "Schottky, 200 mA, 30 V"), set: { vf: 0.3 }, vmax: 30, imax: 0.2 },
  { code: "BZX55C3V3", kind: "diode", desc: d("Zener 3.3 V, 0.5 W", "Zener 3,3 V, 0,5 W"), set: { vf: 0.7, bv: 3.3 }, pmax: 0.5, imax: 0.15 },
  { code: "BZX55C5V1", kind: "diode", desc: d("Zener 5.1 V, 0.5 W", "Zener 5,1 V, 0,5 W"), set: { vf: 0.7, bv: 5.1 }, pmax: 0.5, imax: 0.1 },
  { code: "BZX55C9V1", kind: "diode", desc: d("Zener 9.1 V, 0.5 W", "Zener 9,1 V, 0,5 W"), set: { vf: 0.7, bv: 9.1 }, pmax: 0.5, imax: 0.055 },
  { code: "BZX55C12", kind: "diode", desc: d("Zener 12 V, 0.5 W", "Zener 12 V, 0,5 W"), set: { vf: 0.7, bv: 12 }, pmax: 0.5, imax: 0.042 },
  { code: "1N4733A", kind: "diode", desc: d("Zener 5.1 V, 1 W", "Zener 5,1 V, 1 W"), set: { vf: 0.7, bv: 5.1 }, pmax: 1, imax: 0.2 },
  { code: "1N4742A", kind: "diode", desc: d("Zener 12 V, 1 W", "Zener 12 V, 1 W"), set: { vf: 0.7, bv: 12 }, pmax: 1, imax: 0.083 },

  // LEDs: imax is the absolute maximum continuous current; vmax the reverse voltage.
  { code: "L-53ID", kind: "led", desc: d("Red LED, 5 mm, 2.0 V", "LED roșu, 5 mm, 2,0 V"), set: { led: "red", vf: 2.0 }, imax: 0.03, vmax: 5 },
  { code: "L-53YD", kind: "led", desc: d("Yellow LED, 5 mm, 2.1 V", "LED galben, 5 mm, 2,1 V"), set: { led: "yellow", vf: 2.1 }, imax: 0.03, vmax: 5 },
  { code: "L-53GD", kind: "led", desc: d("Green LED, 5 mm, 2.2 V", "LED verde, 5 mm, 2,2 V"), set: { led: "green", vf: 2.2 }, imax: 0.025, vmax: 5 },
  { code: "L-53MBC", kind: "led", desc: d("Blue LED, 5 mm, 3.2 V", "LED albastru, 5 mm, 3,2 V"), set: { led: "blue", vf: 3.2 }, imax: 0.03, vmax: 5 },
  { code: "KP-1608SURCK", kind: "led", desc: d("Red SMD LED, 0603, 2.0 V", "LED roșu SMD, 0603, 2,0 V"), set: { led: "red", vf: 2.0 }, imax: 0.025, vmax: 5 },

  // Bipolar NPN transistors: value is β (h_FE); pmax without a heatsink.
  { code: "BC547B", kind: "npn", desc: d("General purpose NPN, TO-92", "NPN de uz general, TO-92"), set: { value: 290 }, vmax: 45, imax: 0.1, pmax: 0.5 },
  { code: "BC337-40", kind: "npn", desc: d("NPN switch, 800 mA, TO-92", "NPN de comutație, 800 mA, TO-92"), set: { value: 400 }, vmax: 45, imax: 0.8, pmax: 0.625 },
  { code: "2N3904", kind: "npn", desc: d("General purpose NPN, TO-92", "NPN de uz general, TO-92"), set: { value: 150 }, vmax: 40, imax: 0.2, pmax: 0.625 },
  { code: "2N2222A", kind: "npn", desc: d("NPN switch, 600 mA, TO-92 / TO-18", "NPN de comutație, 600 mA, TO-92 / TO-18"), set: { value: 150 }, vmax: 40, imax: 0.6, pmax: 0.5 },
  { code: "BD139", kind: "npn", desc: d("Medium power NPN, 1.5 A, TO-126", "NPN de putere medie, 1,5 A, TO-126"), set: { value: 100 }, vmax: 80, imax: 1.5, pmax: 1.25 },
  { code: "TIP31C", kind: "npn", desc: d("Power NPN, 3 A, TO-220", "NPN de putere, 3 A, TO-220"), set: { value: 50 }, vmax: 100, imax: 3, pmax: 2 },

  // N-channel MOSFETs: threshold V_th and k (I_D = k/2 · (V_GS − V_th)² in saturation).
  { code: "2N7000", kind: "nmos", desc: d("Small-signal N-MOSFET, TO-92", "N-MOSFET de semnal mic, TO-92"), set: { vth: 2.1, k: 0.1 }, vmax: 60, imax: 0.2, pmax: 0.4, vgsmax: 20 },
  { code: "BS170", kind: "nmos", desc: d("Small-signal N-MOSFET, 500 mA, TO-92", "N-MOSFET de semnal mic, 500 mA, TO-92"), set: { vth: 2.1, k: 0.15 }, vmax: 60, imax: 0.5, pmax: 0.83, vgsmax: 20 },
  { code: "AO3400A", kind: "nmos", desc: d("Logic-level N-MOSFET, 5.7 A, SOT-23", "N-MOSFET logic-level, 5,7 A, SOT-23"), set: { vth: 1.05, k: 8 }, vmax: 30, imax: 5.7, pmax: 1.4, vgsmax: 12 },
  { code: "IRLZ44N", kind: "nmos", desc: d("Logic-level power N-MOSFET, TO-220", "N-MOSFET de putere logic-level, TO-220"), set: { vth: 1.5, k: 10 }, vmax: 55, imax: 47, pmax: 2, vgsmax: 16 },
  { code: "IRF540N", kind: "nmos", desc: d("Power N-MOSFET, 100 V, TO-220 (needs 10 V on the gate)", "N-MOSFET de putere, 100 V, TO-220 (cere 10 V pe grilă)"), set: { vth: 3, k: 3 }, vmax: 100, imax: 33, pmax: 2, vgsmax: 20 },

  // Fuses: the value is the rated current.
  { code: "F100mA", kind: "fuse", desc: d("Fast fuse, 5 × 20 mm, 100 mA", "Siguranță rapidă, 5 × 20 mm, 100 mA"), set: { value: 0.1 }, vmax: 250 },
  { code: "F250mA", kind: "fuse", desc: d("Fast fuse, 5 × 20 mm, 250 mA", "Siguranță rapidă, 5 × 20 mm, 250 mA"), set: { value: 0.25 }, vmax: 250 },
  { code: "F500mA", kind: "fuse", desc: d("Fast fuse, 5 × 20 mm, 500 mA", "Siguranță rapidă, 5 × 20 mm, 500 mA"), set: { value: 0.5 }, vmax: 250 },
  { code: "F1A", kind: "fuse", desc: d("Fast fuse, 5 × 20 mm, 1 A", "Siguranță rapidă, 5 × 20 mm, 1 A"), set: { value: 1 }, vmax: 250 },
  { code: "T2A", kind: "fuse", desc: d("Slow-blow fuse, 5 × 20 mm, 2 A", "Siguranță lentă, 5 × 20 mm, 2 A"), set: { value: 2 }, vmax: 250 },

  // DC sources: voltage, internal resistance and the current they can give.
  { code: "CR2032", kind: "battery", desc: d("Lithium coin cell, 3 V", "Baterie litiu tip monedă, 3 V"), set: { value: 3, rint: 15 }, imax: 0.003 },
  { code: "LR6 (AA)", kind: "battery", desc: d("Alkaline AA cell, 1.5 V", "Element alcalin AA, 1,5 V"), set: { value: 1.5, rint: 0.15 }, imax: 1 },
  { code: "4 × AA", kind: "battery", desc: d("Four AA cells in series, 6 V", "Patru elemente AA în serie, 6 V"), set: { value: 6, rint: 0.6 }, imax: 1 },
  { code: "6LR61 (9 V)", kind: "battery", desc: d("Alkaline 9 V block", "Baterie alcalină de 9 V"), set: { value: 9, rint: 1.7 }, imax: 0.3 },
  { code: "18650", kind: "battery", desc: d("Li-ion cell, 3.7 V", "Element Li-ion, 3,7 V"), set: { value: 3.7, rint: 0.05 }, imax: 10 },
  { code: "USB 5V/0.5A", kind: "battery", desc: d("USB port, 5 V, 500 mA", "Port USB, 5 V, 500 mA"), set: { value: 5, rint: 0.1 }, imax: 0.5 },
  { code: "PSU 12V/3A", kind: "battery", desc: d("Bench power supply, 12 V, 3 A", "Sursă de laborator, 12 V, 3 A"), set: { value: 12, rint: 0.01 }, imax: 3 },
  { code: "PB 12V 7Ah", kind: "battery", desc: d("Lead-acid battery, 12 V", "Acumulator plumb-acid, 12 V"), set: { value: 12, rint: 0.03 }, imax: 20 },

  // Signal sources
  { code: "FG 50Ω", kind: "ac", desc: d("Function generator, 50 Ω output", "Generator de funcții, ieșire de 50 Ω"), set: { rint: 50 }, keepValue: true, imax: 0.2 },
  { code: "FG 600Ω", kind: "ac", desc: d("Audio generator, 600 Ω output", "Generator audio, ieșire de 600 Ω"), set: { rint: 600 }, keepValue: true, imax: 0.05 },
];

export const catalogItem = (code: string | undefined) => (code ? CATALOG.find((c) => c.code === code) : undefined);
export const catalogFor = (kind: Kind) => CATALOG.filter((c) => c.kind === kind);

/** The limits of a part without a code: a typical small part of its kind. */
const GENERIC: Partial<Record<Kind, Ratings>> = {
  resistor: { pmax: 0.25 },
  lamp: { vmax: 6.6, pmax: 0.6 },
  diode: { vmax: 100, imax: 1 },
  led: { imax: 0.03, vmax: 5 },
  npn: { vmax: 40, imax: 0.8, pmax: 0.625 },
  nmos: { vmax: 60, imax: 0.5, pmax: 1, vgsmax: 20 },
};

/** The ratings that apply to a part: its code's, or those of a typical part of its kind. */
export function ratingsOf(p: BoardPart): Ratings {
  return catalogItem(p.model) ?? GENERIC[p.kind] ?? {};
}

/** Applies a code to a part: its model parameters, and its value unless the series keeps the value. */
export function applyModel(p: BoardPart, code: string | null): Partial<BoardPart> {
  const reset: Partial<BoardPart> = { model: undefined, vf: undefined, bv: undefined, vth: undefined, k: undefined, rint: undefined };
  const item = catalogItem(code ?? undefined);
  if (!item || item.kind !== p.kind) return reset;
  const { value, ...rest } = item.set;
  return { ...reset, ...rest, ...(value !== undefined && !item.keepValue ? { value } : {}), model: item.code };
}

export type IssueKind = "power" | "current" | "voltage" | "reverse" | "vgs" | "short" | "open" | "ammeter";

export type Issue = {
  id: string;
  kind: IssueKind;
  /** warn: above a rating; bad: far above, or a fault (short circuit). */
  level: "warn" | "bad";
  value: number;
  limit: number;
  unit: string;
};

/** Above this many times the rating a part with a code burns out; voltages burn at 1.5 ×. */
const BURN = { power: 2, current: 2, voltage: 1.5 };

/** The source current above which a source without a code is short-circuited. */
export const SHORT_CURRENT = 2;

/**
 * Compares a part's readings with its ratings. `heat` is its average power over the last half second
 * (the part warms up and cools down slowly); `vgs` the gate voltage of a MOSFET.
 */
export function checkPart(p: BoardPart, r: Reading | undefined, extra: { heat?: number; vgs?: number } = {}): Issue[] {
  if (!r || p.kind === "wire") return [];
  const out: Issue[] = [];
  const rt = ratingsOf(p);
  const add = (kind: IssueKind, value: number, limit: number | undefined, unit: string, burnAt: number) => {
    if (!limit || !(value > limit)) return;
    out.push({ id: p.id, kind, level: value >= burnAt * limit ? "bad" : "warn", value, limit, unit });
  };
  const ai = Math.abs(r.i);
  const pw = extra.heat ?? Math.abs(r.p);
  switch (p.kind) {
    case "battery":
    case "ac": {
      // A short circuit: the source gives so much current that more than half its voltage is lost inside it
      // (or, for a source without a code, more than 2 A).
      const item = catalogItem(p.model);
      const shorted = item?.set.rint ? ai * item.set.rint > 0.5 * Math.abs(p.value) && ai > 1e-3 : ai > SHORT_CURRENT;
      if (shorted) out.push({ id: p.id, kind: "short", level: "bad", value: ai, limit: item?.imax ?? SHORT_CURRENT, unit: "A" });
      else if (item?.imax) add("current", ai, item.imax, "A", Infinity);
      break;
    }
    case "isrc":
      if (Math.abs(r.v) > 1000) out.push({ id: p.id, kind: "open", level: "bad", value: Math.abs(r.v), limit: 1000, unit: "V" });
      break;
    case "ammeter":
      if (ai > 5) out.push({ id: p.id, kind: "ammeter", level: "bad", value: ai, limit: 5, unit: "A" });
      break;
    case "resistor":
    case "lamp":
      add("power", pw, rt.pmax, "W", BURN.power);
      add("voltage", Math.abs(r.v), rt.vmax, "V", BURN.voltage);
      break;
    case "capacitor":
      if (rt.polarized && r.v < -1) out.push({ id: p.id, kind: "reverse", level: r.v < -0.3 * (rt.vmax ?? 10) ? "bad" : "warn", value: -r.v, limit: 1, unit: "V" });
      add("voltage", Math.abs(r.v), rt.vmax, "V", BURN.voltage);
      break;
    case "inductor":
      add("current", ai, rt.imax, "A", BURN.current);
      break;
    case "diode":
    case "led":
      if (r.i > 0) add("current", r.i, rt.imax, "A", p.kind === "led" ? 1.4 : BURN.current);
      if (!p.bv) add("reverse", -r.v, rt.vmax, "V", BURN.voltage);
      add("power", pw, rt.pmax, "W", BURN.power);
      break;
    case "npn":
    case "nmos":
      add("current", ai, rt.imax, "A", BURN.current);
      add("voltage", Math.abs(r.v), rt.vmax, "V", BURN.voltage);
      add("power", pw, rt.pmax, "W", BURN.power);
      if (extra.vgs !== undefined) add("vgs", Math.abs(extra.vgs), rt.vgsmax, "V", BURN.voltage);
      break;
  }
  return out;
}

/**
 * True if a part with a code is so far above a rating that it burns out (it then opens like a blown fuse).
 * Power uses `heat`, the average over the last moments, so a short pulse does not burn a part at once.
 */
export function burns(p: BoardPart, r: Reading, heat?: number) {
  if (!p.model || p.kind === "battery" || p.kind === "ac" || p.kind === "fuse") return false;
  return checkPart(p, r, { heat }).some((i) => i.level === "bad" && (i.kind !== "power" || heat !== undefined));
}

/**
 * A code of the same kind that would survive the measured stress with 20 % to spare, choosing the
 * smallest such part (a resistor series with just enough power, a capacitor of the same value with
 * just enough voltage). Null if none fits or the part is not in the catalog.
 */
export function suggest(p: BoardPart, issues: Issue[]): CatalogItem | null {
  if (!issues.length || p.kind === "led" || p.kind === "battery" || p.kind === "ac") return null;
  const need = (k: IssueKind) => Math.max(0, ...issues.filter((i) => i.kind === k).map((i) => i.value)) * 1.2;
  const sameValue = p.kind === "capacitor" || p.kind === "inductor";
  const fits = CATALOG.filter(
    (c) =>
      c.kind === p.kind &&
      !!c.set.bv === !!p.bv &&
      (!sameValue || Math.abs((c.set.value ?? 0) - p.value) <= 0.02 * p.value) &&
      (!need("power") || (c.pmax ?? 0) >= need("power")) &&
      (!need("current") || (c.imax ?? 0) >= need("current")) &&
      (!need("voltage") || (c.vmax ?? 0) >= need("voltage")) &&
      (!need("reverse") || p.kind === "capacitor" || (c.vmax ?? 0) >= need("reverse")) &&
      (!need("vgs") || (c.vgsmax ?? 0) >= need("vgs")),
  );
  const size = (c: CatalogItem) => (c.pmax ?? 0) * 100 + (c.imax ?? 0) * 10 + (c.vmax ?? 0) / 100;
  return fits.sort((a, b) => size(a) - size(b))[0] ?? null;
}
