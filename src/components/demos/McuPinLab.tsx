"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button, DemoFrame, Slider, seeded } from "./ui";
import { useI18n, useText } from "@/i18n/client";
import { useOnScreen } from "../circuit/flow";
import { useStartPaused } from "@/lib/motion";
import { eng } from "../circuit/physics";

const TXT = {
  en: {
    title: "Microcontroller pins: output, input, ADC and PWM",
    subtitle:
      "An Arduino Uno (ATmega328P, 5 V) wired to a breadboard. Pick a mode, change the parts and watch the pin voltage over time. The newest moment is on the right.",
    blink: "Blink / GPIO out",
    button: "Button input",
    adc: "ADC",
    pwm: "PWM",
    run: "Run",
    pause: "Pause",
    period: "Blink period",
    resistor: "Series resistor",
    ledCurrent: "LED current",
    pinState: "Pin D13",
    vr: "Voltage on the resistor",
    high: "HIGH, 5 V",
    low: "LOW, 0 V",
    over: "Above the 20 mA recommended per pin. 40 mA is the absolute maximum.",
    noteBlink:
      "digitalWrite(13, HIGH) puts 5 V on the pin. The red LED takes 2 V, so the resistor takes 3 V and sets the current: I = 3 V / R.",
    press: "Hold to press",
    pressed: "Pressed",
    bounce: "Contact bounce",
    on: "on",
    off: "off",
    read: "digitalRead(2)",
    rawEdges: "Falling edges, raw pin",
    debEdges: "Presses counted, debounced",
    reset: "Reset counts",
    raw: "D2 raw",
    deb: "debounced",
    zoom: "Zoom: the 25 ms after the last edge",
    pullup: "pull-up",
    noteButton:
      "INPUT_PULLUP connects a 20 to 50 kΩ resistor inside the chip from D2 to 5 V, so the free pin reads 1. Pressing the button joins D2 to ground and the pin reads 0. With bounce on, each press makes several edges in about 5 ms. The debounced value only changes after the pin has been stable for 10 ms.",
    pot: "Potentiometer position",
    uno: "Uno: 10 bit, 5 V",
    esp: "ESP32: 12 bit, 3.3 V",
    vin: "Voltage on the pin",
    code: "analogRead()",
    lsb: "One step (1 LSB)",
    bits: "Bits",
    stair: "Zoom around the input: each step is one code",
    ideal: "ideal",
    noteAdc: (n: number, steps: number) =>
      `A ${n}-bit ADC splits the reference into ${steps} steps and returns the number of the step the input falls in. All voltages inside one step give the same code, so the ADC cannot see a change smaller than one step.`,
    noteEsp: "The real ESP32 ADC bends near 0 V and 3.3 V; this demo shows an ideal converter.",
    duty: "Duty cycle",
    freq: "Frequency",
    avg: "Average voltage",
    write: "analogWrite()",
    rc: "RC filter 10 kΩ, 1 µF",
    ripple: "Ripple after the filter",
    slow: (k: string, per: string) => `Shown ${k} times slower. One period is ${per}.`,
    notePwm:
      "The pin is only ever at 0 V or 5 V. The share of time at 5 V, the duty cycle, sets the average: 5 V × D. The LED blinks too fast to see, so it looks dimmer. The RC filter (τ = 10 ms) keeps the average and leaves a small ripple.",
    now: "now",
    average: "average",
    filtered: "after RC",
  },
  ro: {
    title: "Pinii microcontrolerului: ieșire, intrare, ADC și PWM",
    subtitle:
      "Un Arduino Uno (ATmega328P, 5 V) legat la un breadboard. Alege un mod, schimbă componentele și urmărește tensiunea pinului în timp. Momentul cel mai nou este în dreapta.",
    blink: "Blink / ieșire GPIO",
    button: "Intrare cu buton",
    adc: "ADC",
    pwm: "PWM",
    run: "Pornește",
    pause: "Pauză",
    period: "Perioada de clipire",
    resistor: "Rezistorul serie",
    ledCurrent: "Curentul prin LED",
    pinState: "Pinul D13",
    vr: "Tensiunea pe rezistor",
    high: "HIGH, 5 V",
    low: "LOW, 0 V",
    over: "Peste 20 mA, valoarea recomandată pe pin. Maximul absolut este 40 mA.",
    noteBlink:
      "digitalWrite(13, HIGH) pune 5 V pe pin. LED-ul roșu ia 2 V, deci rezistorul ia 3 V și fixează curentul: I = 3 V / R.",
    press: "Ține apăsat",
    pressed: "Apăsat",
    bounce: "Vibrația contactelor",
    on: "pornită",
    off: "oprită",
    read: "digitalRead(2)",
    rawEdges: "Fronturi descrescătoare, pin brut",
    debEdges: "Apăsări numărate, cu debounce",
    reset: "Resetează numărătorile",
    raw: "D2 brut",
    deb: "cu debounce",
    zoom: "Zoom: 25 ms după ultimul front",
    pullup: "pull-up",
    noteButton:
      "INPUT_PULLUP leagă în cip un rezistor de 20 până la 50 kΩ de la D2 la 5 V, deci pinul liber citește 1. Butonul apăsat leagă D2 la masă și pinul citește 0. Cu vibrația pornită, fiecare apăsare dă mai multe fronturi în circa 5 ms. Valoarea cu debounce se schimbă doar după ce pinul a stat neschimbat 10 ms.",
    pot: "Poziția potențiometrului",
    uno: "Uno: 10 biți, 5 V",
    esp: "ESP32: 12 biți, 3,3 V",
    vin: "Tensiunea pe pin",
    code: "analogRead()",
    lsb: "Un pas (1 LSB)",
    bits: "Biți",
    stair: "Zoom în jurul intrării: fiecare treaptă este un cod",
    ideal: "ideal",
    noteAdc: (n: number, steps: number) =>
      `Un ADC de ${n} biți împarte referința în ${steps} de pași și dă numărul pasului în care cade intrarea. Toate tensiunile din același pas dau același cod, deci ADC-ul nu vede o variație mai mică de un pas.`,
    noteEsp: "ADC-ul real al ESP32 se curbează lângă 0 V și 3,3 V; aici vezi un convertor ideal.",
    duty: "Factorul de umplere",
    freq: "Frecvența",
    avg: "Tensiunea medie",
    write: "analogWrite()",
    rc: "Filtru RC 10 kΩ, 1 µF",
    ripple: "Ondulația după filtru",
    slow: (k: string, per: string) => `Afișat de ${k} ori mai încet. O perioadă durează ${per}.`,
    notePwm:
      "Pinul stă doar la 0 V sau la 5 V. Fracțiunea de timp la 5 V, factorul de umplere, dă media: 5 V × D. LED-ul clipește prea repede ca să se vadă, deci pare mai slab. Filtrul RC (τ = 10 ms) păstrează media și lasă o ondulație mică.",
    now: "acum",
    average: "medie",
    filtered: "după RC",
  },
};

type Mode = "blink" | "button" | "adc" | "pwm";
type Edge = { t: number; v: number };
type Ev = { t: number; pressed: boolean; seed: number };

const VCC = 5;
const VF = 2;
const RES = [100, 150, 220, 330, 470, 680, 1000];
const DEBOUNCE = 0.01;
const TAU = 0.01; // 10 kΩ · 1 µF
const PWM_SECONDS_PER_PERIOD = 1.5;

const BOARD = "#0e7490";
const BB = "#e7e5e4";
const INK = "#1c1917";
const LED = "#ef4444";
const SIG = "#f59e0b";
const GNDW = "#64748b";
const PWR = "#ef4444";
const A0W = "#22d3ee";

/** Times after an edge, in seconds, at which a bouncing contact flips. Always an even count, so it ends where it started. */
function flips(seed: number, press: boolean): number[] {
  const r = seeded(seed * 7919 + 13);
  const n = press ? 6 + 2 * Math.floor(r() * 2) : 2 + 2 * Math.floor(r() * 2);
  const out: number[] = [];
  let tt = 0;
  for (let i = 0; i < n; i++) {
    tt += (0.15 + r() * 0.6) * 1e-3 * (1 + i * 0.25);
    out.push(tt);
  }
  return out;
}

/** The raw pin level over time: 1 = 5 V (released, pulled up), 0 = 0 V (pressed). */
function rawEdges(evs: Ev[], bounce: boolean): Edge[] {
  const out: Edge[] = [{ t: -Infinity, v: 1 }];
  evs.forEach((e, i) => {
    const next = evs[i + 1]?.t ?? Infinity;
    let v = e.pressed ? 0 : 1;
    out.push({ t: e.t, v });
    if (!bounce) return;
    for (const d of flips(e.seed, e.pressed)) {
      if (e.t + d >= next) break;
      v = 1 - v;
      out.push({ t: e.t + d, v });
    }
  });
  return out;
}

/** Software debounce: follow the raw pin only after it has been stable for DEBOUNCE seconds. */
function debounced(raw: Edge[], now: number): Edge[] {
  const out: Edge[] = [{ t: -Infinity, v: 1 }];
  let cur = 1;
  for (let i = 1; i < raw.length; i++) {
    const end = raw[i + 1]?.t ?? now;
    if (end - raw[i].t >= DEBOUNCE && raw[i].v !== cur) {
      cur = raw[i].v;
      out.push({ t: raw[i].t + DEBOUNCE, v: cur });
    }
  }
  return out;
}

const fallingEdges = (edges: Edge[]) => edges.filter((e, i) => i > 0 && e.v === 0 && edges[i - 1].v === 1).length;

const levelAt = (edges: Edge[], t: number) => {
  let v = edges[0].v;
  for (const e of edges) if (e.t <= t) v = e.v;
  return v;
};

/** A logic trace between t0 and t1 as an SVG path. */
function levelPath(edges: Edge[], t0: number, t1: number, X: (t: number) => number, Y: (v: number) => number) {
  let v = levelAt(edges, t0);
  let d = `M${X(t0).toFixed(1)},${Y(v)}`;
  for (const e of edges) {
    if (e.t > t0 && e.t < t1) {
      const xe = X(e.t).toFixed(1);
      d += ` L${xe},${Y(v)} L${xe},${Y(e.v)}`;
      v = e.v;
    }
  }
  return d + ` L${X(t1).toFixed(1)},${Y(v)}`;
}

/** Steady-state RC response to a 0/VCC square wave: [vmin, vmax]. */
function rcBounds(duty: number, period: number): [number, number] {
  const a = Math.exp((-duty * period) / TAU);
  const b = Math.exp((-(1 - duty) * period) / TAU);
  const vmax = (VCC * (1 - a)) / (1 - a * b);
  return [vmax * b, vmax];
}

function rcAt(phase: number, duty: number, period: number, vmin: number, vmax: number) {
  const tHigh = duty * period;
  if (phase < tHigh) return VCC + (vmin - VCC) * Math.exp(-phase / TAU);
  return vmax * Math.exp(-(phase - tHigh) / TAU);
}

function ResistorPart({ x, y1, y2, label }: { x: number; y1: number; y2: number; label: string }) {
  const mid = (y1 + y2) / 2;
  return (
    <g>
      <line x1={x} y1={y1} x2={x} y2={y2} stroke="#78716c" strokeWidth={2} />
      <rect x={x - 6} y={mid - 16} width={12} height={32} rx={4} fill="#d6b98c" stroke="#a16207" strokeWidth={1} />
      {[-10, -4, 2].map((o, i) => (
        <rect key={o} x={x - 6} y={mid + o} width={12} height={3} fill={["#dc2626", "#dc2626", "#78350f"][i]} />
      ))}
      <rect x={x - 6} y={mid + 9} width={12} height={2} fill="#ca8a04" />
      <text x={x + 12} y={mid + 4} fontSize={12} fill={INK}>
        {label}
      </text>
    </g>
  );
}

function LedPart({ x, y1, y2, glow }: { x: number; y1: number; y2: number; glow: number }) {
  const mid = (y1 + y2) / 2;
  return (
    <g>
      <line x1={x - 4} y1={y1} x2={x - 4} y2={mid} stroke="#78716c" strokeWidth={2} />
      <line x1={x + 4} y1={mid} x2={x + 4} y2={y2} stroke="#78716c" strokeWidth={2} />
      <circle cx={x} cy={mid} r={30} fill={LED} opacity={0.45 * glow} />
      <circle cx={x} cy={mid} r={11} fill={LED} opacity={0.35 + 0.65 * glow} stroke="#991b1b" strokeWidth={1.2} />
      <circle cx={x - 3} cy={mid - 4} r={3} fill="#fff" opacity={0.5} />
    </g>
  );
}

export function McuPinLab() {
  const x = useText(TXT);
  const { locale } = useI18n();
  const num = (s: string) => (locale === "ro" ? s.replace(/\./g, ",") : s);
  const fmt = (v: number, unit: string, digits = 3) => num(eng(v, unit, digits));

  const [mode, setMode] = useState<Mode>("blink");
  const [t, setT] = useState(0);
  const [play, setPlay] = useState<boolean | null>(null);
  // Blink
  const [period, setPeriod] = useState(1);
  const [rIdx, setRIdx] = useState(2);
  // Button
  const [evs, setEvs] = useState<Ev[]>([]);
  const [bounce, setBounce] = useState(true);
  const [seedN, setSeedN] = useState(1);
  // ADC
  const [pos, setPos] = useState(0.5);
  const [esp, setEsp] = useState(false);
  // PWM
  const [duty, setDuty] = useState(0.25);
  const [fast, setFast] = useState(false);
  const [rc, setRc] = useState(false);

  const ref = useRef<HTMLDivElement>(null);
  const visible = useOnScreen(ref);
  const startPaused = useStartPaused();
  const playing = play ?? !startPaused;
  const running = visible && playing && mode !== "adc";

  useEffect(() => {
    if (!running) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      setT((v) => v + dt);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running]);

  // ---------- Blink ----------
  const R = RES[rIdx];
  const iLed = (VCC - VF) / R;
  const blinkHigh = t % period < period / 2;
  const blinkGlow = blinkHigh ? Math.min(1, iLed / 0.02) : 0;

  // ---------- Button ----------
  const pressed = evs.length > 0 && evs[evs.length - 1].pressed;
  const setPressed = (p: boolean) => {
    if (p === pressed) return;
    setEvs((e) => [...e, { t, pressed: p, seed: seedN }].slice(-60));
    setSeedN((s) => s + 1);
  };
  const raw = rawEdges(evs, bounce);
  const deb = debounced(raw, t);
  const pinNow = levelAt(raw, t);

  // ---------- ADC ----------
  const bitsN = esp ? 12 : 10;
  const vref = esp ? 3.3 : 5;
  const steps = 2 ** bitsN;
  const lsb = vref / steps;
  const vin = pos * vref;
  const code = Math.min(steps - 1, Math.floor(vin / lsb));

  // ---------- PWM ----------
  const fPwm = fast ? 980 : 490;
  const Tp = 1 / fPwm;
  const vAvg = duty * VCC;
  const [vmin, vmax] = rcBounds(duty, Tp);

  const chooseMode = (m: Mode) => setMode(m);

  // ---------- Board picture ----------
  const pinTop = { gnd: 40, d13: 62, d9: 106, d5: 150, d2: 184 };
  const pinBot = { v5: 60, a0: 150 };
  const pwmPin = fast ? pinTop.d5 : pinTop.d9;
  const activeTop = mode === "blink" ? pinTop.d13 : mode === "button" ? pinTop.d2 : mode === "pwm" ? pwmPin : -1;
  const activeHigh = mode === "blink" ? blinkHigh : mode === "button" ? pinNow === 1 : false;
  const railY = 238;

  const wire = (d: string, color: string) => <path d={d} fill="none" stroke={color} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />;

  const board = (
    <g>
      <rect x={10} y={30} width={205} height={222} rx={10} fill={BOARD} stroke="#155e75" strokeWidth={2} />
      <rect x={2} y={78} width={26} height={34} rx={3} fill="#9ca3af" stroke="#6b7280" />
      <rect x={2} y={176} width={22} height={30} rx={3} fill="#1f2937" />
      <rect x={30} y={36} width={170} height={14} rx={2} fill="#111827" />
      <rect x={45} y={236} width={130} height={14} rx={2} fill="#111827" />
      {(Object.entries(pinTop) as [string, number][]).map(([k, px]) => (
        <rect key={k} x={px - 4} y={39} width={8} height={8} fill={px === activeTop && activeHigh ? "#34d399" : px === activeTop ? "#fbbf24" : "#4b5563"} />
      ))}
      {(Object.entries(pinBot) as [string, number][]).map(([k, px]) => (
        <rect key={k} x={px - 4} y={239} width={8} height={8} fill={mode === "adc" ? "#fbbf24" : "#4b5563"} />
      ))}
      {[
        ["GND", pinTop.gnd],
        ["13", pinTop.d13],
        ["~9", pinTop.d9],
        ["~5", pinTop.d5],
        ["2", pinTop.d2],
      ]
        .filter(([l]) => !(esp && mode === "adc") || l === "GND")
        .map(([l, px]) => (
        <text key={l} x={px} y={64} fontSize={11} textAnchor="middle" fill="#fff" fontWeight={600}>
          {l}
        </text>
      ))}
      <text x={pinBot.v5} y={230} fontSize={11} textAnchor="middle" fill="#fff" fontWeight={600}>
        {esp && mode === "adc" ? "3V3" : "5V"}
      </text>
      <text x={pinBot.a0} y={230} fontSize={11} textAnchor="middle" fill="#fff" fontWeight={600}>
        {esp && mode === "adc" ? "IO34" : "A0"}
      </text>
      <rect x={62} y={128} width={116} height={44} rx={3} fill="#1f2937" stroke="#374151" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => (
        <g key={k}>
          <rect x={68 + k * 14} y={122} width={4} height={6} fill="#d1d5db" />
          <rect x={68 + k * 14} y={172} width={4} height={6} fill="#d1d5db" />
        </g>
      ))}
      <text x={120} y={155} fontSize={12} textAnchor="middle" fill="#e5e7eb" fontFamily="monospace">
        {esp && mode === "adc" ? "ESP32" : "ATmega328P"}
      </text>
      <text x={120} y={208} fontSize={15} textAnchor="middle" fill="#fff" fontWeight={800} opacity={0.85}>
        {esp && mode === "adc" ? "ESP32 DevKit" : "UNO"}
      </text>
      {mode === "button" && (
        <g>
          <path
            d={`M${pinTop.d2},50 L${pinTop.d2},62 M${pinTop.d2},70 l5,3 l-10,5 l10,5 l-10,5 l10,5 l-5,3 L${pinTop.d2},106`}
            fill="none"
            stroke="#fde68a"
            strokeWidth={1.6}
          />
          <text x={pinTop.d2} y={119} fontSize={11} textAnchor="middle" fill="#fde68a">
            5 V
          </text>
          <text x={pinTop.d2 - 10} y={92} fontSize={11} textAnchor="end" fill="#fde68a">
            {x.pullup}
          </text>
        </g>
      )}
    </g>
  );

  const breadboard = (
    <g>
      <rect x={245} y={30} width={210} height={222} rx={6} fill={BB} stroke="#a8a29e" />
      {Array.from({ length: 14 }, (_, i) =>
        Array.from({ length: 12 }, (_, j) => <rect key={`${i}-${j}`} x={256 + i * 14} y={52 + j * 14} width={3} height={3} fill="#78716c" opacity={0.45} />),
      )}
      <line x1={252} y1={railY} x2={448} y2={railY} stroke="#3b82f6" strokeWidth={2} />
      <text x={258} y={railY - 5} fontSize={12} fill="#1d4ed8" fontWeight={700}>
        −
      </text>
    </g>
  );
  const gndWire = wire(`M${pinTop.gnd},40 V12 H448 V${railY}`, GNDW);

  let parts: ReactNode = null;
  if (mode === "blink") {
    parts = (
      <g>
        {wire(`M${pinTop.d13},36 V22 H320 V70`, SIG)}
        <ResistorPart x={320} y1={70} y2={130} label={num(eng(R, "Ω"))} />
        <LedPart x={320} y1={130} y2={200} glow={blinkGlow} />
        {wire(`M324,200 V${railY}`, GNDW)}
      </g>
    );
  } else if (mode === "button") {
    const cy = 130;
    parts = (
      <g>
        {wire(`M${pinTop.d2},36 V22 H340 V${cy - 24}`, SIG)}
        <g
          style={{ cursor: "pointer", touchAction: "none" }}
          onPointerDown={(e) => {
            e.preventDefault();
            setPressed(true);
          }}
          onPointerUp={() => setPressed(false)}
          onPointerLeave={() => setPressed(false)}
        >
          <rect x={312} y={cy - 24} width={56} height={48} rx={4} fill="#374151" stroke="#111827" />
          <circle cx={340} cy={cy} r={pressed ? 13 : 15} fill={pressed ? "#7c5cff" : "#9ca3af"} stroke="#111827" strokeWidth={2} />
          <rect x={300} y={cy - 36} width={80} height={72} fill="transparent" />
        </g>
        {wire(`M340,${cy + 24} V${railY}`, GNDW)}
        <text x={386} y={cy + 4} fontSize={12} fill={INK}>
          {pressed ? x.pressed : "S1"}
        </text>
      </g>
    );
  } else if (mode === "adc") {
    const angle = -135 + 270 * pos;
    parts = (
      <g>
        {wire(`M${pinBot.a0},250 V258 H340 V178`, A0W)}
        {wire(`M${pinBot.v5},250 V270 H356 V178`, PWR)}
        {wire(`M324,178 V${railY}`, GNDW)}
        <rect x={310} y={108} width={60} height={58} rx={6} fill="#1e40af" stroke="#1e3a8a" />
        {[324, 340, 356].map((lx) => (
          <rect key={lx} x={lx - 2} y={166} width={4} height={12} fill="#a8a29e" />
        ))}
        <g transform={`rotate(${angle} 340 137)`}>
          <circle cx={340} cy={137} r={20} fill="#e5e7eb" stroke="#6b7280" />
          <line x1={340} y1={137} x2={340} y2={120} stroke={INK} strokeWidth={3} strokeLinecap="round" />
        </g>
        <text x={378} y={130} fontSize={12} fill={INK}>
          10 kΩ
        </text>
        <text x={378} y={148} fontSize={12} fill="#0e7490" fontWeight={700}>
          {fmt(vin, "V")}
        </text>
      </g>
    );
  } else {
    const glow = duty;
    parts = (
      <g>
        {wire(`M${pwmPin},36 V22 H300 V70`, SIG)}
        <ResistorPart x={300} y1={70} y2={130} label="220 Ω" />
        <LedPart x={300} y1={130} y2={200} glow={glow} />
        {wire(`M304,200 V${railY}`, GNDW)}
        {rc && (
          <g>
            {wire("M300,22 H400 V70", SIG)}
            <circle cx={300} cy={22} r={4.5} fill={SIG} />
            <ResistorPart x={400} y1={70} y2={130} label="10 kΩ" />
            <line x1={400} y1={130} x2={400} y2={168} stroke="#78716c" strokeWidth={2} />
            <line x1={386} y1={168} x2={414} y2={168} stroke={INK} strokeWidth={3} />
            <line x1={386} y1={176} x2={414} y2={176} stroke={INK} strokeWidth={3} />
            <line x1={400} y1={176} x2={400} y2={railY} stroke="#78716c" strokeWidth={2} />
            <circle cx={400} cy={146} r={4} fill={A0W} stroke={INK} />
            <text x={408} y={150} fontSize={12} fill="#0e7490" fontWeight={700}>
              Vout
            </text>
            <text x={418} y={190} fontSize={11} fill={INK}>
              1 µF
            </text>
          </g>
        )}
      </g>
    );
  }

  // ---------- Waveform panel ----------
  const W = 720;
  let panel: ReactNode = null;
  let panelH = 150;
  const axisText = (px: number, py: number, s: string, anchor: "start" | "middle" | "end" = "middle", color = "currentColor") => (
    <text x={px} y={py} fontSize={11} textAnchor={anchor} fill={color} opacity={color === "currentColor" ? 0.65 : 1}>
      {s}
    </text>
  );

  if (mode === "blink") {
    panelH = 140;
    const X0 = 60;
    const X1 = 700;
    const span = 4;
    const t0 = t - span;
    const X = (q: number) => X0 + ((q - t0) / span) * (X1 - X0);
    const Y = (v: number) => (v ? 24 : 104);
    const half = period / 2;
    const edges: Edge[] = [{ t: -Infinity, v: 1 }];
    for (let k = Math.max(0, Math.floor(t0 / half)); k * half <= t; k++) edges.push({ t: k * half, v: k % 2 === 0 ? 1 : 0 });
    panel = (
      <g>
        <line x1={X0} x2={X1} y1={104} y2={104} stroke="currentColor" opacity={0.2} />
        <line x1={X0} x2={X1} y1={24} y2={24} stroke="currentColor" opacity={0.12} strokeDasharray="3 4" />
        {axisText(X0 - 8, 28, "5 V", "end")}
        {axisText(X0 - 8, 108, "0 V", "end")}
        <text x={8} y={68} fontSize={13} fontWeight={700} fill={SIG}>
          D13
        </text>
        <path d={levelPath(edges, t0, t, X, Y)} fill="none" stroke={SIG} strokeWidth={2.5} strokeLinejoin="round" />
        {[1, 2, 3, 4].map((s) => (
          <g key={s}>
            <line x1={X(t - s)} x2={X(t - s)} y1={104} y2={110} stroke="currentColor" opacity={0.4} />
            {axisText(X(t - s), 124, `−${s} s`)}
          </g>
        ))}
        {axisText(X1, 124, x.now, "end", "#22d3ee")}
      </g>
    );
  } else if (mode === "button") {
    panelH = 176;
    const rows = (X: (q: number) => number, a: number, b: number) => (
      <g>
        <path d={levelPath(raw, a, b, X, (v) => (v ? 22 : 64))} fill="none" stroke={SIG} strokeWidth={2} strokeLinejoin="round" />
        <path d={levelPath(deb, a, b, X, (v) => (v ? 96 : 138))} fill="none" stroke="#34d399" strokeWidth={2} strokeLinejoin="round" />
      </g>
    );
    const X0 = 78;
    const X1 = 440;
    const span = 2;
    const XL = (q: number) => X0 + ((q - (t - span)) / span) * (X1 - X0);
    const lastEv = evs[evs.length - 1];
    const Z0 = 480;
    const Z1 = 705;
    const za = lastEv ? lastEv.t - 0.002 : 0;
    const zb = za + 0.025;
    const XZ = (q: number) => Z0 + ((q - za) / (zb - za)) * (Z1 - Z0);
    panel = (
      <g>
        {[64, 138].map((y) => (
          <line key={y} x1={X0} x2={Z1} y1={y} y2={y} stroke="currentColor" opacity={0.15} />
        ))}
        <text x={6} y={47} fontSize={12} fontWeight={700} fill={SIG}>
          {x.raw}
        </text>
        <text x={6} y={121} fontSize={12} fontWeight={700} fill="#34d399">
          {x.deb}
        </text>
        {axisText(X0 - 4, 26, "1", "end")}
        {axisText(X0 - 4, 68, "0", "end")}
        {axisText(X0 - 4, 100, "1", "end")}
        {axisText(X0 - 4, 142, "0", "end")}
        {rows(XL, t - span, t)}
        {axisText(X0, 160, "−2 s", "start")}
        {axisText(X1, 160, x.now, "end", "#22d3ee")}
        <rect x={Z0 - 8} y={8} width={Z1 - Z0 + 14} height={142} rx={6} fill="none" stroke="#7c5cff" strokeDasharray="4 3" opacity={0.7} />
        {lastEv && t >= lastEv.t ? (
          <g>
            {rows(XZ, za, Math.min(zb, t))}
            <line x1={XZ(lastEv.t + DEBOUNCE)} x2={XZ(lastEv.t + DEBOUNCE)} y1={14} y2={146} stroke="currentColor" opacity={0.25} strokeDasharray="2 3" />
            {[0, 10, 20].map((ms) => (
              <g key={ms}>{axisText(XZ(lastEv.t + ms / 1000), 160, `${ms} ms`)}</g>
            ))}
          </g>
        ) : null}
        <text x={(Z0 + Z1) / 2} y={174} fontSize={11} textAnchor="middle" fill="#7c5cff">
          {x.zoom}
        </text>
      </g>
    );
  } else if (mode === "adc") {
    panelH = 176;
    const X0 = 80;
    const X1 = 700;
    const Y0 = 16;
    const Y1 = 140;
    let a = vin - 6 * lsb;
    let b = vin + 6 * lsb;
    if (a < 0) [a, b] = [0, 12 * lsb];
    if (b > vref) [a, b] = [vref - 12 * lsb, vref];
    const c0 = Math.floor(a / lsb) - 1;
    const c1 = Math.ceil(b / lsb) + 1;
    const X = (v: number) => X0 + ((v - a) / (b - a)) * (X1 - X0);
    const Y = (c: number) => Y1 - ((c - c0) / (c1 - c0)) * (Y1 - Y0);
    let d = "";
    for (let k = Math.max(0, Math.floor(a / lsb)); k * lsb < b && k < steps; k++) {
      const xa = X(Math.max(a, k * lsb));
      const xb = X(Math.min(b, (k + 1) * lsb));
      d += `${d ? "L" : "M"}${xa.toFixed(1)},${Y(k).toFixed(1)} L${xb.toFixed(1)},${Y(k).toFixed(1)} `;
    }
    const labelCodes: number[] = [];
    for (let c = c0 + 1; c < c1; c++) if (c >= 0 && c < steps && (c - c0) % 2 === 0) labelCodes.push(c);
    panel = (
      <g>
        <path d={`M${X0},${Y0} L${X0},${Y1} L${X1},${Y1}`} fill="none" stroke="currentColor" opacity={0.35} />
        {labelCodes.map((c) => (
          <g key={c}>
            <line x1={X0} x2={X1} y1={Y(c)} y2={Y(c)} stroke="currentColor" opacity={0.08} />
            {axisText(X0 - 6, Y(c) + 4, `${c}`, "end", "#7c5cff")}
          </g>
        ))}
        <line x1={X(a)} y1={Y(a / lsb)} x2={X(b)} y2={Y(b / lsb)} stroke="currentColor" opacity={0.35} strokeDasharray="4 4" />
        {axisText(X(b) - 4, Y(b / lsb) - 6, x.ideal, "end")}
        <path d={d} fill="none" stroke="#7c5cff" strokeWidth={2.5} />
        <line x1={X(vin)} x2={X(vin)} y1={Y0} y2={Y1} stroke={A0W} opacity={0.6} strokeDasharray="3 3" />
        <circle cx={X(vin)} cy={Y(code)} r={5} fill="#f472b6" />
        {[a, (a + b) / 2, b].map((v, i) => (
          <g key={i}>{axisText(X(v), Y1 + 16, fmt(v, "V", 4), i === 0 ? "start" : i === 2 ? "end" : "middle")}</g>
        ))}
        <text x={(X0 + X1) / 2} y={Y1 + 32} fontSize={11} textAnchor="middle" fill="currentColor" opacity={0.7}>
          {x.stair}
        </text>
      </g>
    );
  } else {
    panelH = 176;
    const X0 = 60;
    const X1 = 700;
    const Y = (v: number) => 140 - (v / VCC) * 116;
    const nPer = 5;
    const endP = t / PWM_SECONDS_PER_PERIOD;
    const p0 = endP - nPer;
    const X = (p: number) => X0 + ((p - p0) / nPer) * (X1 - X0);
    const edges: Edge[] = [{ t: -Infinity, v: duty >= 1 ? 1 : 0 }];
    if (duty > 0 && duty < 1)
      for (let k = Math.floor(p0) - 1; k <= Math.ceil(endP); k++) {
        edges.push({ t: k, v: 1 });
        edges.push({ t: k + duty, v: 0 });
      }
    let rcPath = "";
    if (rc) {
      for (let i = 0; i <= 400; i++) {
        const p = p0 + (nPer * i) / 400;
        const ph = (((p % 1) + 1) % 1) * Tp;
        const v = rcAt(ph, duty, Tp, vmin, vmax);
        rcPath += `${i ? "L" : "M"}${X(p).toFixed(1)},${Y(v).toFixed(1)} `;
      }
    }
    panel = (
      <g>
        <line x1={X0} x2={X1} y1={Y(0)} y2={Y(0)} stroke="currentColor" opacity={0.2} />
        <line x1={X0} x2={X1} y1={Y(5)} y2={Y(5)} stroke="currentColor" opacity={0.12} strokeDasharray="3 4" />
        {axisText(X0 - 8, Y(5) + 4, "5 V", "end")}
        {axisText(X0 - 8, Y(0) + 4, "0 V", "end")}
        <text x={X0} y={13} fontSize={13} fontWeight={700} fill={SIG}>
          {fast ? "D5" : "D9"}
        </text>
        <path d={levelPath(edges, p0, endP, X, (v) => Y(v * VCC))} fill="none" stroke={SIG} strokeWidth={2.2} strokeLinejoin="round" />
        <line x1={X0} x2={X1} y1={Y(vAvg)} y2={Y(vAvg)} stroke="#f472b6" strokeWidth={2} strokeDasharray="6 4" />
        {vAvg > 0.4 && vAvg < 4.6 && axisText(X0 - 8, Y(vAvg) + 4, fmt(vAvg, "V"), "end", "#f472b6")}
        <line x1={X0 + 40} x2={X0 + 60} y1={9} y2={9} stroke="#f472b6" strokeWidth={2} strokeDasharray="5 3" />
        {axisText(X0 + 66, 13, x.average, "start", "#f472b6")}
        {rc && <path d={rcPath} fill="none" stroke={A0W} strokeWidth={2.4} />}
        {rc && <line x1={X0 + 160} x2={X0 + 180} y1={9} y2={9} stroke={A0W} strokeWidth={2.4} />}
        {rc && axisText(X0 + 186, 13, x.filtered, "start", A0W)}
        {axisText(X1, Y(0) + 18, x.now, "end", "#22d3ee")}
        {axisText(X0, Y(0) + 18, x.slow(num(Math.round(PWM_SECONDS_PER_PERIOD * fPwm).toString()), fmt(Tp, "s")), "start")}
      </g>
    );
  }

  const note =
    mode === "blink" ? x.noteBlink : mode === "button" ? x.noteButton : mode === "adc" ? `${x.noteAdc(bitsN, steps)}${esp ? ` ${x.noteEsp}` : ""}` : x.notePwm;

  const box = (label: string, value: ReactNode, color: string) => (
    <div className="rounded-lg bg-soft p-2">
      <div className="text-xs text-foreground/60">{label}</div>
      <div className="font-mono" style={{ color }}>
        {value}
      </div>
    </div>
  );

  return (
    <DemoFrame title={x.title} subtitle={x.subtitle}>
      <div ref={ref}>
        <div className="mb-4 flex flex-wrap gap-2">
          {(["blink", "button", "adc", "pwm"] as Mode[]).map((m) => (
            <Button key={m} primary={m === mode} onClick={() => chooseMode(m)}>
              {x[m]}
            </Button>
          ))}
        </div>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <svg viewBox="0 0 460 280" className="w-full rounded-lg bg-inset" role="img" aria-label={`${x.title}: ${x[mode]}`}>
            {breadboard}
            {board}
            {gndWire}
            {parts}
          </svg>
          <div className="space-y-4">
            {mode !== "adc" && (
              <div className="flex flex-wrap gap-2">
                <Button primary onClick={() => setPlay(!playing)}>
                  {playing ? x.pause : x.run}
                </Button>
              </div>
            )}

            {mode === "blink" && (
              <>
                <Slider label={x.period} value={period} min={0.2} max={2} step={0.1} onChange={setPeriod} format={(v) => fmt(v, "s", 2)} />
                <Slider label={x.resistor} value={rIdx} min={0} max={RES.length - 1} step={1} onChange={setRIdx} format={() => fmt(R, "Ω")} />
                <div className="grid grid-cols-2 gap-2 text-sm">
                  {box(x.pinState, blinkHigh ? x.high : x.low, blinkHigh ? "#34d399" : "inherit")}
                  {box(x.ledCurrent, fmt(iLed, "A"), iLed > 0.02 ? "#f87171" : "#22d3ee")}
                  {box(x.vr, blinkHigh ? "3 V" : "0 V", "#fbbf24")}
                  {box("digitalWrite(13, …)", blinkHigh ? "HIGH" : "LOW", "#7c5cff")}
                </div>
                {iLed > 0.02 && <p className="text-sm text-[#f87171]">{x.over}</p>}
              </>
            )}

            {mode === "button" && (
              <>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onPointerDown={() => setPressed(true)}
                    onPointerUp={() => setPressed(false)}
                    onPointerLeave={() => setPressed(false)}
                    onKeyDown={(e) => (e.key === " " || e.key === "Enter") && setPressed(true)}
                    onKeyUp={() => setPressed(false)}
                    className={`select-none rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                      pressed ? "bg-accent text-white" : "border border-border bg-soft text-foreground/90 hover:bg-soft-strong"
                    }`}
                  >
                    {pressed ? x.pressed : x.press}
                  </button>
                  <Button primary={bounce} onClick={() => setBounce(!bounce)}>
                    {x.bounce}: {bounce ? x.on : x.off}
                  </Button>
                  <Button onClick={() => setEvs([])}>{x.reset}</Button>
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  {box(x.read, pinNow ? "1 (HIGH)" : "0 (LOW)", pinNow ? "#fbbf24" : "#34d399")}
                  {box(x.pinState.replace("D13", "D2"), pinNow ? "5 V" : "0 V", "#22d3ee")}
                  {box(x.rawEdges, fallingEdges(raw), "#fbbf24")}
                  {box(x.debEdges, fallingEdges(deb), "#34d399")}
                </div>
              </>
            )}

            {mode === "adc" && (
              <>
                <div className="flex flex-wrap gap-2">
                  <Button primary={!esp} onClick={() => setEsp(false)}>
                    {x.uno}
                  </Button>
                  <Button primary={esp} onClick={() => setEsp(true)}>
                    {x.esp}
                  </Button>
                </div>
                <Slider label={x.pot} value={pos} min={0} max={1} step={0.001} onChange={setPos} format={(v) => `${num((v * 100).toFixed(1))} %`} />
                <div className="grid grid-cols-2 gap-2 text-sm">
                  {box(x.vin, fmt(vin, "V", 4), "#22d3ee")}
                  {box(x.code, `${code} / ${steps - 1}`, "#7c5cff")}
                  {box(x.lsb, fmt(lsb, "V"), "#fbbf24")}
                  {box(`${x.code} × LSB`, fmt(code * lsb, "V", 4), "#f472b6")}
                </div>
                <div>
                  <div className="mb-1 text-xs text-foreground/60">
                    {x.bits}: {bitsN}
                  </div>
                  <div className="flex flex-wrap gap-1 font-mono text-sm">
                    {Array.from({ length: bitsN }, (_, i) => {
                      const k = bitsN - 1 - i;
                      const b = (code >> k) & 1;
                      return (
                        <span
                          key={k}
                          title={`bit ${k}`}
                          className={`inline-flex h-7 w-6 items-center justify-center rounded ${b ? "bg-accent text-white" : "bg-soft text-foreground/60"}`}
                        >
                          {b}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            {mode === "pwm" && (
              <>
                <div className="flex flex-wrap gap-2">
                  <Button primary={!fast} onClick={() => setFast(false)}>
                    490 Hz (D9)
                  </Button>
                  <Button primary={fast} onClick={() => setFast(true)}>
                    980 Hz (D5)
                  </Button>
                  <Button primary={rc} onClick={() => setRc(!rc)}>
                    {x.rc}
                  </Button>
                </div>
                <Slider label={x.duty} value={duty} min={0} max={1} step={0.01} onChange={setDuty} format={(v) => `${Math.round(v * 100)} %`} />
                <div className="grid grid-cols-2 gap-2 text-sm">
                  {box(x.avg, fmt(vAvg, "V"), "#f472b6")}
                  {box(x.write, `${fast ? 5 : 9}, ${Math.round(duty * 255)}`, "#7c5cff")}
                  {box(x.freq, `${fPwm} Hz`, "#fbbf24")}
                  {box(x.ripple, rc ? fmt(vmax - vmin, "V") : "–", "#22d3ee")}
                </div>
              </>
            )}

            <p className="text-sm text-foreground/75">{note}</p>
          </div>
        </div>

        <svg viewBox={`0 0 ${W} ${panelH}`} className="mt-5 w-full rounded-lg bg-inset" role="img" aria-label={x[mode]}>
          {panel}
        </svg>
      </div>
    </DemoFrame>
  );
}
