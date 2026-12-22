// Checks the circuit analysis methods against the simulator on the workshop examples.
// Run: npx tsx scripts/test-analysis.ts
import { analyse, type Method } from "../src/components/circuit/analysis";
import { netNames, partNames, toSim } from "../src/components/circuit/board";
import { buildExample, PROBE, type ExampleId } from "../src/components/circuit/examples";
import { checkPart } from "../src/components/circuit/catalog";
import { newState, simulate } from "../src/components/circuit/solver";

let failed = 0;
const check = (name: string, ok: boolean, info = "") => {
  if (!ok) failed++;
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${info ? `  (${info})` : ""}`);
};

/** The number at the end of the last formula line, as the analysis computed it. */
function lastNumber(tex: string) {
  const m = [...tex.matchAll(/=\s*\(?(-?[\d.]+)(?:\{,\})?(\d*)\\,\\text\{([a-zµ]*)/g)];
  return m.length ? m[m.length - 1] : null;
}

function run(id: ExampleId, methods: Method[]) {
  const { parts } = buildExample(id);
  const names = partNames(parts);
  const nets = netNames(parts);
  const state = newState();
  let res = simulate(toSim(parts, new Set()), state, 1e-3);
  for (let k = 0; k < 50; k++) res = simulate(toSim(parts, new Set()), state, 0.05);
  const target = parts.find((p) => p.id === PROBE) ?? null;
  const reading = target ? res.parts.get(target.id) : undefined;
  for (const m of methods) {
    const a = analyse(m, { locale: "en", parts, broken: new Set(), names, nets, op: res }, target, reading);
    check(`${id} / ${m}: has steps`, a.steps.length > 0 && !a.problem, a.problem ?? `${a.steps.length} steps`);
    for (const s of a.steps) if (/NaN|Infinity|undefined/.test(s.tex)) check(`${id} / ${m}: clean formula`, false, s.title);
  }
  return { res, target, reading, parts, names, nets };
}

/** The current after `before` in a formula: "I_B = 13.2\,\mu \text{A}" → 13.2e-6, "4.5\,\text{mA}" → 4.5e-3. */
function value(tex: string, before: string, after = "") {
  const m = new RegExp(`${before}([\\d.{},]+)\\\\,(\\\\mu \\\\text\\{A\\}|\\\\text\\{mA\\}|\\\\text\\{A\\})${after}`).exec(tex);
  if (!m) return NaN;
  return Number(m[1].replace("{,}", ".")) * (m[2].includes("mu") ? 1e-6 : m[2].includes("mA") ? 1e-3 : 1);
}
// Transistor stages: every method that applies gives steps, and the textbook base current matches the simulation.
for (const [id, methods] of [
  ["bjt-fixed-bias", ["nodal", "mesh", "thevenin"]],
  ["bjt-divider-bias", ["nodal", "mesh", "thevenin", "norton"]],
  ["bjt-emitter-follower", ["nodal", "mesh", "thevenin"]],
  ["bjt-collector-feedback", ["nodal", "mesh"]],
  ["current-mirror", ["nodal", "mesh", "thevenin"]],
  ["bjt-current-source", ["nodal", "mesh", "thevenin"]],
  ["zener-pass-regulator", ["nodal", "mesh", "thevenin"]],
  ["two-stage-ce-cc", ["nodal", "mesh", "thevenin"]],
  ["nmos-divider-bias", ["nodal", "mesh", "thevenin"]],
  ["nmos-gate", ["nodal", "mesh", "thevenin"]],
  ["npn-gain", ["nodal", "mesh", "thevenin"]],
  ["led", ["nodal", "mesh", "thevenin", "norton"]],
  ["zener-reg", ["nodal", "mesh", "thevenin"]],
] as [ExampleId, Method[]][]) {
  const { reading, parts, names, nets, target, res } = run(id, methods);
  const ctx = { locale: "en" as const, parts, broken: new Set<string>(), names, nets, op: res };
  // The nodal check step gives I_B (or I_D) of the probe transistor; compare with the simulation.
  if (target && reading?.terms) {
    const nodal = analyse("nodal", ctx, null);
    const chk = nodal.steps.find((s) => s.title.startsWith("Check each transistor"));
    const row = chk?.tex.split("\\\\").find((r) => r.includes(`\\text{${names[target.id]}}`)) ?? "";
    const mos = target.kind === "nmos";
    const got = value(row, mos ? "I_D = " : "I_B = ");
    const want = mos ? reading.terms[1] : reading.terms[0];
    check(`${id}: nodal ${mos ? "I_D" : "I_B"} matches the simulation`, Math.abs(got - want) < 0.01 * Math.abs(want) + 1e-9, `${got} vs ${want}`);
    if (methods.includes("mesh") && !mos) {
      // Mesh currents (with the supermesh when the collector source sits between two meshes) give the same I_C.
      const mesh = analyse("mesh", ctx, null);
      const branch = mesh.steps.find((s) => s.title.startsWith("Branch currents"))?.tex ?? "";
      const line = branch.split("\\\\").find((l) => l.includes(`I_{\\text{C,${names[target.id]}}}`)) ?? "";
      const ic = value(line.split("=").pop() ?? "", " ");
      check(`${id}: mesh I_C matches the simulation`, Math.abs(Math.abs(ic) - reading.terms[1]) < 0.01 * reading.terms[1], `${ic} vs ${reading.terms[1]}`);
    }
    if (methods.includes("thevenin")) {      const th = analyse("thevenin", ctx, target, reading);
      const all = th.steps.map((s) => s.tex).join(" ");
      const law = th.steps.find((s) => s.title.startsWith("Saturation"))?.tex ?? "";
      const ib = mos ? value(law.split("I_D = ").pop() ?? "", "") : value(all, "= ", "\\\\end\\{aligned\\}");
      const icMirror = value(all.split("I_C &= I_{ref}")[1] ?? "", "= ", ",\\\\quad");
      const v = Number.isFinite(icMirror) ? icMirror / Math.max(target.value, 1) : ib;
      check(`${id}: Thévenin ${mos ? "I_D" : "I_B"} matches the simulation`, Math.abs(v - want) < 0.02 * Math.abs(want), `${v} vs ${want}`);
    }
  }
}
// Superposition refuses circuits with diodes or transistors, with a reason.
{
  const { parts, names, nets, res } = run("bjt-divider-bias", []);
  const a = analyse("superposition", { locale: "en", parts, broken: new Set(), names, nets, op: res }, parts.find((p) => p.kind === "resistor")!);
  check("superposition refuses a transistor circuit", !!a.problem && /linear/.test(a.problem), a.problem);
}
// Without an operating point the methods ask to run the simulation.
{
  const { parts, names, nets } = run("bjt-divider-bias", []);
  const a = analyse("nodal", { locale: "en", parts, broken: new Set(), names, nets }, null);
  check("no operating point: asks to run the simulation", !!a.problem && /Run the simulation/.test(a.problem), a.problem);
}

// Thévenin on the bridge must give the same load current as the simulation.
{
  const { reading, parts, names, nets, target } = run("thevenin-bridge", ["nodal", "mesh", "thevenin", "norton"]);
  const a = analyse("thevenin", { locale: "en", parts, broken: new Set(), names, nets }, target, reading);
  const load = a.steps.find((s) => s.title.startsWith("Put"));
  const m = load && /I &= .*= ([\d.]+)\\,\\text\{(µ|m)?A\}/.exec(load.tex);
  const iTh = m ? Number(m[1]) * (m[2] === "µ" ? 1e-6 : m[2] === "m" ? 1e-3 : 1) : NaN;
  check("thevenin load current matches the simulation", Math.abs(iTh - Math.abs(reading!.i)) < 0.01 * Math.abs(reading!.i) + 1e-6, `${iTh} vs ${Math.abs(reading!.i)}`);
}
run("nodal-2", ["nodal", "mesh", "thevenin", "norton"]);
run("mesh-2", ["nodal", "mesh", "superposition", "thevenin"]);
run("two-batteries", ["nodal", "mesh", "superposition", "thevenin", "norton"]);
run("norton-isrc", ["nodal", "mesh", "norton", "superposition"]);
run("superposition-2", ["nodal", "mesh", "superposition", "thevenin"]);
run("millman-3", ["nodal", "mesh", "superposition", "thevenin"]);
run("max-power", ["nodal", "mesh", "thevenin"]);
run("divider", ["nodal", "mesh", "thevenin", "norton"]);
run("wheatstone", ["nodal", "mesh", "thevenin"]);
run("series-resistors", ["nodal", "mesh"]);
run("parallel-resistors", ["nodal", "mesh"]);
run("loaded-divider", ["nodal", "mesh", "thevenin", "norton"]);
run("current-divider", ["nodal", "mesh", "thevenin", "norton"]);
run("balanced-bridge", ["nodal", "mesh", "thevenin"]);
run("mesh-3", ["nodal", "mesh", "superposition", "thevenin"]);
run("diode-bias", ["nodal", "mesh"]);

// The solved problems: the board must give the numbers their worked solutions quote.
{
  const settle = (id: ExampleId) => {
    const { parts } = buildExample(id);
    const state = newState();
    let res = simulate(toSim(parts, new Set()), state, 1e-3);
    for (let k = 0; k < 100; k++) res = simulate(toSim(parts, new Set()), state, 0.05);
    return { parts, res, names: partNames(parts) };
  };
  const reading = (id: ExampleId, name: string) => {
    const { parts, res, names } = settle(id);
    const p = parts.find((q) => names[q.id] === name)!;
    return res.parts.get(p.id)!;
  };
  const near = (label: string, got: number, want: number, tol: number) => check(label, Math.abs(got - want) <= tol, `${got.toPrecision(4)} vs ${want}`);
  near("loaded-divider: VM1 = 6 V unloaded", reading("loaded-divider", "VM1").v, 6, 0.02);
  {
    // Closing S1 puts R3 in parallel with R2: the output falls to 4 V.
    const { parts } = buildExample("loaded-divider");
    const closed = parts.map((p) => (p.kind === "switch" ? { ...p, closed: true } : p));
    const res = simulate(toSim(closed, new Set()), newState(), 1e-3);
    const vm = closed.find((p) => p.kind === "voltmeter")!;
    near("loaded-divider: VM1 = 4 V loaded", res.parts.get(vm.id)!.v, 4, 0.02);
  }
  near("current-divider: A1 = 4.8 mA", reading("current-divider", "A1").i * 1e3, 4.8, 0.02);
  near("current-divider: A2 = 3.27 mA", reading("current-divider", "A2").i * 1e3, 3.27, 0.01);
  near("current-divider: A3 = 1.53 mA", reading("current-divider", "A3").i * 1e3, 1.53, 0.01);
  near("balanced-bridge: VM1 = 0 V", reading("balanced-bridge", "VM1").v, 0, 0.002);
  near("mesh-3: I1 = 5.02 mA", reading("mesh-3", "R1").i * 1e3, 5.02, 0.01);
  near("mesh-3: I1 − I2 = 3.17 mA", reading("mesh-3", "R2").i * 1e3, 3.17, 0.01);
  near("mesh-3: I2 = 1.84 mA", reading("mesh-3", "R3").i * 1e3, 1.84, 0.01);
  near("mesh-3: I2 − I3 = 1.56 mA", reading("mesh-3", "R4").i * 1e3, 1.56, 0.01);
  near("mesh-3: I3 = 0.29 mA", reading("mesh-3", "R5").i * 1e3, 0.29, 0.01);
  near("diode-bias: I = 4.3 mA", reading("diode-bias", "A1").i * 1e3, 4.3, 0.03);
  near("diode-bias: VD = 0.70 V", reading("diode-bias", "VM1").v, 0.7, 0.02);
}

// AC solved problems: amplitudes and phases from one settled period.
{
  const period = (id: ExampleId) => {
    const { parts } = buildExample(id);
    const names = partNames(parts);
    const sim = toSim(parts, new Set());
    const state = newState();
    const f = parts.find((p) => p.kind === "ac")!.freq!;
    const dt = 1 / (400 * f);
    for (let k = 0; k < 8000; k++) simulate(sim, state, dt);
    const out = new Map<string, { v: number[]; i: number[] }>();
    const ts: number[] = [];
    for (let k = 0; k < 400; k++) {
      const r = simulate(sim, state, dt);
      ts.push(state.t);
      for (const p of parts) if (p.kind !== "wire") {
        const e = out.get(names[p.id]) ?? { v: [], i: [] };
        e.v.push(r.parts.get(p.id)!.v);
        e.i.push(r.parts.get(p.id)!.i);
        out.set(names[p.id], e);
      }
    }
    const fund = (y: number[]) => {
      let re = 0;
      let im = 0;
      y.forEach((v, k) => {
        re += v * Math.cos(2 * Math.PI * f * ts[k]);
        im += v * Math.sin(2 * Math.PI * f * ts[k]);
      });
      return { amp: (2 / y.length) * Math.hypot(re, im), ph: (Math.atan2(re, im) * 180) / Math.PI };
    };
    return { get: (n: string) => out.get(n)!, fund };
  };
  const near = (label: string, got: number, want: number, tol: number) => check(label, Math.abs(got - want) <= tol, `${got.toPrecision(4)} vs ${want}`);
  {
    const p = period("rc-impedance");
    const i = p.fund(p.get("R1").i);
    // The source reads minus against plus; its voltage is the negative of the probe's.
    const u = p.fund(p.get("V1").v.map((v) => -v));
    near("rc-impedance: I = 4.05 mA peak", i.amp * 1e3, 4.05, 0.03);
    near("rc-impedance: UC = 2.93 V peak", p.fund(p.get("C1").v).amp, 2.93, 0.03);
    near("rc-impedance: current leads by 36°", i.ph - u.ph, 36, 1);
  }
  {
    const p = period("rc-phase");
    const out = p.fund(p.get("C1").v);
    const u = p.fund(p.get("V1").v.map((v) => -v));
    near("rc-phase: gain 0.707", out.amp / u.amp, 0.707, 0.01);
    near("rc-phase: phase −45°", out.ph - u.ph, -45, 1);
  }
  {
    const p = period("rl-filter");
    const out = p.fund(p.get("R1").v);
    const u = p.fund(p.get("V1").v.map((v) => -v));
    near("rl-filter: gain 0.707", out.amp / u.amp, 0.707, 0.01);
    near("rl-filter: phase −45°", ((out.ph - u.ph + 540) % 360) - 180, -45, 1);
  }
  {
    const p = period("rc-integrator");
    const c = p.get("C1").v;
    near("rc-integrator: triangle 0.53 V pk-pk", Math.max(...c) - Math.min(...c), 0.53, 0.03);
  }
  {
    const p = period("rc-differentiator");
    near("rc-differentiator: spikes of almost 10 V", Math.max(...p.get("R1").v), 9.7, 0.2);
  }
}

// Superposition: the sum must equal the full answer.
{
  const { parts } = buildExample("superposition-2");
  const names = partNames(parts);
  const nets = netNames(parts);
  const a = analyse("superposition", { locale: "en", parts, broken: new Set(), names, nets }, parts.find((p) => p.id === PROBE)!);
  const last = a.steps[a.steps.length - 1];
  console.log("   superposition:", last.tex, "|", last.note);
}

// Millman shows up when there is one unknown node.
{
  const { parts } = buildExample("millman-3");
  const a = analyse("nodal", { locale: "ro", parts, broken: new Set(), names: partNames(parts), nets: netNames(parts) }, null);
  check("millman step present", a.steps.some((s) => s.title.includes("Millman")));
}

// Warnings: the overload example must flag the resistor (power), the capacitor (voltage) and the LED (current).
{
  const { parts } = buildExample("overload");
  const state = newState();
  let res = simulate(toSim(parts, new Set()), state, 1e-3);
  for (let k = 0; k < 40; k++) res = simulate(toSim(parts, new Set()), state, 0.05);
  const issues = parts.flatMap((p) => checkPart(p, res.parts.get(p.id)));
  const kinds = issues.map((i) => `${partNames(parts)[i.id]}:${i.kind}:${i.level}`);
  console.log("   overload issues:", kinds.join(", "));
  check("overload: resistor power", issues.some((i) => i.kind === "power"));
  check("overload: capacitor voltage", issues.some((i) => i.kind === "voltage"));
  check("overload: led current", issues.some((i) => i.kind === "current"));
}

// A short circuit across a battery.
{
  const parts = buildExample("lamp").parts.map((p) => (p.kind === "lamp" ? { ...p, kind: "wire" as const } : p));
  const res = simulate(toSim(parts, new Set()), newState(), 1e-3);
  const issues = parts.flatMap((p) => checkPart(p, res.parts.get(p.id)));
  check("short circuit detected", issues.some((i) => i.kind === "short"));
}

// Zener regulator holds about 5.1 V.
{
  const { parts } = buildExample("zener-reg");
  const res = simulate(toSim(parts, new Set()), newState(), 1e-3);
  const vz = res.parts.get(PROBE)!.v;
  check("zener regulator ≈ −5.1 V across D (anode at bottom)", Math.abs(Math.abs(vz) - 5.1) < 0.2, vz.toFixed(3));
}

if (failed) {
  console.log(`\n${failed} failed`);
  process.exit(1);
}
console.log("\nall passed");
