"use client";

import { useMemo, useState } from "react";
import { Button, DemoFrame, Slider, seeded } from "./ui";
import { useI18n, useText } from "@/i18n/client";
import { eng } from "../circuit/physics";

const TXT = {
  en: {
    title: "AM and FM: a carrier that carries a message",
    subtitle:
      "Pick AM or FM and move the sliders. The top trace is the message, the middle one is the transmitted carrier, and the bottom plot is its spectrum with the occupied bandwidth B shaded.",
    subtitleNoise:
      "The receiver's filter lets through the band B and the noise inside it. Raise the noise density or widen B and watch the signal-to-noise ratio fall.",
    am: "AM",
    fm: "FM",
    fmsg: "Message frequency fm",
    fc: "Carrier frequency fc",
    mIndex: "Modulation index m",
    beta: "Modulation index β",
    n0: "Noise density N0",
    message: "message",
    carrier: "modulated carrier",
    envelope: "envelope",
    spectrum: "spectrum (line amplitude)",
    time: "time",
    freq: "frequency",
    bandwidth: "Bandwidth B",
    efficiency: "Power efficiency η",
    sidebandPower: "Each sideband",
    deviation: "Frequency deviation Δf = β · fm",
    carson: "Carson bandwidth 2(Δf + fm)",
    inBand: "Power inside B",
    signalPower: "Signal power S",
    noisePower: "Noise power N = N0 · B",
    snr: "SNR in the band",
    noiseFloor: "noise in each 1 kHz",
    ofCarrier: "of the carrier",
    over: "Overmodulation: m is above 1, the envelope crosses zero and an envelope detector gives a distorted message.",
    explainAm: (b: string, eta: string) =>
      `The sidebands sit fm on each side of the carrier, so B = 2 fm = ${b}. Only ${eta} of the transmitted power is in the sidebands, which carry the message. The rest is the carrier.`,
    explainFm: (df: string, b: string, p: string) =>
      `The carrier frequency swings by ±${df}: the cycles bunch up where the message is high and spread out where it is low. The spectrum has a line every fm, with heights from Bessel functions. Carson's band ${b} holds ${p} of the power.`,
    explainNoise: (snr: string) =>
      `Noise is spread over all frequencies. The receiver keeps only the band B, so the noise power is N0 times B and the SNR in that band is ${snr}.`,
  },
  ro: {
    title: "AM și FM: o purtătoare care duce un mesaj",
    subtitle:
      "Alege AM sau FM și mișcă cursoarele. Sus este mesajul, la mijloc purtătoarea modulată, iar jos spectrul ei, cu banda ocupată B hașurată.",
    subtitleNoise:
      "Filtrul receptorului lasă să treacă banda B și zgomotul din ea. Crește densitatea zgomotului sau lărgește banda B și urmărește cum scade raportul semnal-zgomot.",
    am: "AM",
    fm: "FM",
    fmsg: "Frecvența mesajului fm",
    fc: "Frecvența purtătoarei fc",
    mIndex: "Indicele de modulație m",
    beta: "Indicele de modulație β",
    n0: "Densitatea zgomotului N0",
    message: "mesaj",
    carrier: "purtătoare modulată",
    envelope: "anvelopă",
    spectrum: "spectru (amplitudinea liniilor)",
    time: "timp",
    freq: "frecvență",
    bandwidth: "Banda B",
    efficiency: "Randamentul în putere η",
    sidebandPower: "Fiecare bandă laterală",
    deviation: "Deviația de frecvență Δf = β · fm",
    carson: "Banda Carson 2(Δf + fm)",
    inBand: "Puterea din banda B",
    signalPower: "Puterea semnalului S",
    noisePower: "Puterea zgomotului N = N0 · B",
    snr: "SNR în bandă",
    noiseFloor: "zgomot pe fiecare 1 kHz",
    ofCarrier: "din purtătoare",
    over: "Supramodulație: m este peste 1, anvelopa trece prin zero și un detector de anvelopă dă un mesaj distorsionat.",
    explainAm: (b: string, eta: string) =>
      `Benzile laterale stau la fm de o parte și de alta a purtătoarei, deci B = 2 fm = ${b}. Doar ${eta} din puterea emisă este în benzile laterale, care duc mesajul. Restul este purtătoarea.`,
    explainFm: (df: string, b: string, p: string) =>
      `Frecvența purtătoarei variază cu ±${df}: perioadele se îndesesc unde mesajul este mare și se răresc unde este mic. Spectrul are o linie la fiecare fm, cu înălțimi date de funcțiile Bessel. Banda Carson de ${b} conține ${p} din putere.`,
    explainNoise: (snr: string) =>
      `Zgomotul este întins pe toate frecvențele. Receptorul păstrează doar banda B, deci puterea zgomotului este N0 înmulțit cu B, iar SNR în această bandă este ${snr}.`,
  },
};

type Mode = "am" | "fm";

/** Bessel function of the first kind, J_n(x), by the trapezoid rule on its integral over one period (exact to ~1e-12 here). */
function besselJ(n: number, x: number) {
  const N = 128;
  let s = 0;
  for (let i = 0; i < N; i++) {
    const t = (2 * Math.PI * i) / N;
    s += Math.cos(n * t - x * Math.sin(t));
  }
  return s / N;
}

const SPANS = [5e3, 10e3, 20e3, 40e3, 80e3];
const TONES = 60;
const TW = 600;
const TH = 280;
const SW = 600;
const SH = 222;
const X0 = 40;
const X1 = 588;

export function ModulationLab({ initialMode = "am", noise = false }: { initialMode?: Mode; noise?: boolean }) {
  const x = useText(TXT);
  const { locale } = useI18n();
  const num = (s: string) => (locale === "ro" ? s.replace(/\./g, ",") : s);
  const pct = (v: number) => num(`${(v * 100).toFixed(1)} %`);

  const [mode, setMode] = useState<Mode>(initialMode);
  const [fmK, setFmK] = useState(2);
  const [fcK, setFcK] = useState(30);
  const [m, setM] = useState(0.6);
  const [beta, setBeta] = useState(4);
  const [n0Db, setN0Db] = useState(-55);

  const fm = fmK * 1e3;
  const fc = fcK * 1e3;
  const n0 = Math.pow(10, n0Db / 10);
  const isAm = mode === "am";

  // Occupied bandwidth: 2 fm for AM, Carson's rule for FM.
  const deltaF = beta * fm;
  const B = isAm ? 2 * fm : 2 * (deltaF + fm);
  const eta = (m * m) / (2 + m * m);
  const sPower = isAm ? 0.5 * (1 + (m * m) / 2) : 0.5;
  const nPower = n0 * B;
  const snrDb = 10 * Math.log10(sPower / nPower);

  // Fixed random numbers, so the noise looks the same while the sliders move.
  const rnd = useMemo(() => {
    const r = seeded(7);
    const tones = Array.from({ length: TONES }, () => ({ u: r(), phi: 2 * Math.PI * r() }));
    const floor = Array.from({ length: 140 }, () => 0.55 + 0.9 * r());
    return { tones, floor };
  }, []);

  // Spectrum lines: frequency and amplitude (the unmodulated carrier has amplitude 1).
  const lines = useMemo(() => {
    if (isAm) {
      return [
        { f: fc, a: 1, n: 0 },
        { f: fc - fm, a: m / 2, n: -1 },
        { f: fc + fm, a: m / 2, n: 1 },
      ];
    }
    const nMax = Math.ceil(beta) + 6;
    const out: { f: number; a: number; n: number }[] = [];
    for (let n = -nMax; n <= nMax; n++) {
      const j = besselJ(n, beta);
      if (Math.abs(j) > 0.004) out.push({ f: fc + n * fm, a: Math.abs(j), n });
    }
    return out;
  }, [isAm, fc, fm, m, beta]);

  const inBand = useMemo(() => {
    if (isAm) return 1;
    const k = Math.floor(beta + 1 + 1e-9);
    let s = besselJ(0, beta) ** 2;
    for (let n = 1; n <= k; n++) s += 2 * besselJ(n, beta) ** 2;
    return Math.min(1, s);
  }, [isAm, beta]);

  // Time traces over two periods of the message.
  const traces = useMemo(() => {
    const T = 2 / fm;
    const N = Math.min(3200, Math.max(800, Math.round(fc * T * 12)));
    const yScale = isAm ? 2.6 : 1.45;
    const cy = 172;
    const half = 78;
    const gx = (k: number) => X0 + (k / N) * (X1 - X0);
    const gy = (v: number) => cy - (Math.max(-yScale, Math.min(yScale, v)) / yScale) * half;
    const noiseAmp = noise ? Math.sqrt((2 * nPower) / TONES) : 0;
    const tones = rnd.tones.map((q) => ({ w: 2 * Math.PI * (fc + (q.u - 0.5) * B), phi: q.phi }));
    const msg: string[] = [];
    const sig: string[] = [];
    const envUp: string[] = [];
    const envDn: string[] = [];
    for (let k = 0; k <= N; k++) {
      const t = (k / N) * T;
      const mt = Math.cos(2 * Math.PI * fm * t);
      let s: number;
      if (isAm) {
        const e = 1 + m * mt;
        s = e * Math.cos(2 * Math.PI * fc * t);
        if (k % 4 === 0 || k === N) {
          envUp.push(`${envUp.length ? "L" : "M"}${gx(k).toFixed(1)},${gy(e).toFixed(1)}`);
          envDn.push(`${envDn.length ? "L" : "M"}${gx(k).toFixed(1)},${gy(-e).toFixed(1)}`);
        }
      } else {
        s = Math.cos(2 * Math.PI * fc * t + beta * Math.sin(2 * Math.PI * fm * t));
      }
      if (noiseAmp) for (const q of tones) s += noiseAmp * Math.cos(q.w * t + q.phi);
      const p = k ? "L" : "M";
      sig.push(`${p}${gx(k).toFixed(1)},${gy(s).toFixed(1)}`);
      if (k % 4 === 0 || k === N) msg.push(`${msg.length ? "L" : "M"}${gx(k).toFixed(1)},${(42 - 24 * mt).toFixed(1)}`);
    }
    return { T, msg: msg.join(" "), sig: sig.join(" "), envUp: envUp.join(" "), envDn: envDn.join(" "), cy, half };
  }, [fm, fc, m, beta, isAm, noise, nPower, B, rnd]);

  // Spectrum axis: centred on the carrier, the smallest span that fits the lines that matter.
  const need = isAm ? 1.6 * fm : Math.max(0.62 * B, (Math.ceil(beta) + 2) * fm);
  const hs = SPANS.find((s) => s >= need) ?? SPANS[SPANS.length - 1];
  const sx = (f: number) => X0 + ((f - (fc - hs)) / (2 * hs)) * (X1 - X0);
  const base = SH - 42;
  const top = 46;
  const sy = (a: number) => base - Math.min(1.05, a) * (base - top);
  const bandL = Math.max(X0, sx(fc - B / 2));
  const bandR = Math.min(X1, sx(fc + B / 2));
  const ticks = [-1, -0.5, 0, 0.5, 1].map((k) => fc + k * hs).filter((f) => f >= 0);
  const floorAmp = Math.sqrt(2 * n0 * 1e3);
  const floorPath = useMemo(() => {
    if (!noise) return "";
    const n = rnd.floor.length;
    const pts: string[] = [];
    for (let i = 0; i < n; i++) {
      const px = X0 + (i / (n - 1)) * (X1 - X0);
      const py = base - Math.min(1.05, floorAmp * rnd.floor[i]) * (base - top);
      pts.push(`${i ? "L" : "M"}${px.toFixed(1)},${py.toFixed(1)}`);
    }
    return `${pts.join(" ")} L${X1},${base} L${X0},${base} Z`;
  }, [noise, rnd, floorAmp, base]);

  const explain = isAm ? x.explainAm(num(eng(B, "Hz")), pct(eta)) : x.explainFm(num(eng(deltaF, "Hz")), num(eng(B, "Hz")), pct(inBand));

  return (
    <DemoFrame title={x.title} subtitle={noise ? x.subtitleNoise : x.subtitle}>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div className="space-y-3">
          <svg viewBox={`0 0 ${TW} ${TH}`} className="w-full rounded-lg bg-inset" role="img" aria-label={`${x.message}, ${x.carrier}`}>
            <line x1={X0} y1={42} x2={X1} y2={42} stroke="currentColor" opacity={0.2} />
            <path d={traces.msg} fill="none" stroke="#22d3ee" strokeWidth={2} />
            <text x={X0 + 4} y={14} fontSize={14} fill="#22d3ee">
              {x.message}: cos(2π fm t)
            </text>
            <line x1={X0} y1={traces.cy} x2={X1} y2={traces.cy} stroke="currentColor" opacity={0.2} />
            <path d={traces.sig} fill="none" stroke="#7c5cff" strokeWidth={1.1} />
            {isAm && (
              <>
                <path d={traces.envUp} fill="none" stroke="#fbbf24" strokeWidth={2} strokeDasharray="5 4" />
                <path d={traces.envDn} fill="none" stroke="#fbbf24" strokeWidth={2} strokeDasharray="5 4" />
              </>
            )}
            <text x={X0 + 4} y={traces.cy - traces.half - 6} fontSize={14} fill="#7c5cff">
              {x.carrier}
            </text>
            {isAm && (
              <text x={X1 - 4} y={traces.cy - traces.half - 6} fontSize={14} fill="#fbbf24" textAnchor="end">
                {x.envelope}: 1 + m cos(2π fm t)
              </text>
            )}
            <text x={X0} y={TH - 8} fontSize={13} fill="currentColor" opacity={0.65}>
              0
            </text>
            <text x={(X0 + X1) / 2} y={TH - 8} fontSize={13} fill="currentColor" opacity={0.65} textAnchor="middle">
              {x.time}
            </text>
            <text x={X1} y={TH - 8} fontSize={13} fill="currentColor" opacity={0.65} textAnchor="end">
              {num(eng(traces.T, "s"))}
            </text>
          </svg>

          <svg viewBox={`0 0 ${SW + 22} ${SH}`} className="w-full rounded-lg bg-inset" role="img" aria-label={x.spectrum}>
            <rect x={bandL} y={top - 10} width={Math.max(0, bandR - bandL)} height={base - top + 10} fill="#fbbf24" opacity={0.12} />
            <line x1={bandL} y1={top - 10} x2={bandL} y2={base} stroke="#fbbf24" strokeDasharray="4 3" opacity={0.8} />
            <line x1={bandR} y1={top - 10} x2={bandR} y2={base} stroke="#fbbf24" strokeDasharray="4 3" opacity={0.8} />
            <path d={`M${bandL + 6},${top - 16} L${bandR - 6},${top - 16}`} stroke="#fbbf24" strokeWidth={1.5} />
            <path d={`M${bandL},${top - 16} l7,-4 l0,8 Z M${bandR},${top - 16} l-7,-4 l0,8 Z`} fill="#fbbf24" />
            <text x={(bandL + bandR) / 2} y={top - 21} fontSize={14} fill="#fbbf24" textAnchor="middle" fontWeight={700}>
              B = {num(eng(B, "Hz"))}
            </text>
            {noise && (
              <>
                <path d={floorPath} fill="#34d399" opacity={0.18} />
                <rect x={X0 + 4} y={top - 31} width={12} height={10} fill="#34d399" opacity={0.5} />
                <text x={X0 + 20} y={top - 21} fontSize={13} fill="#34d399">
                  {x.noiseFloor}
                </text>
              </>
            )}
            <line x1={X0} y1={base} x2={X1} y2={base} stroke="currentColor" opacity={0.4} />
            {lines
              .filter((l) => l.f > 0 && l.f >= fc - hs && l.f <= fc + hs)
              .map((l) => (
                <g key={l.n}>
                  <line x1={sx(l.f)} y1={base} x2={sx(l.f)} y2={sy(l.a)} stroke={l.n === 0 ? "#7c5cff" : "#f472b6"} strokeWidth={4} strokeLinecap="round" />
                  {isAm && (
                    <text
                      x={l.n === 0 ? sx(l.f) + 8 : sx(l.f)}
                      y={l.n === 0 ? sy(l.a) + 12 : sy(l.a) - 6}
                      fontSize={13}
                      fill="currentColor"
                      textAnchor={l.n === 0 ? "start" : "middle"}
                      opacity={0.8}
                    >
                      {l.n === 0 ? "1" : num(`m/2 = ${(m / 2).toFixed(2)}`)}
                    </text>
                  )}
                </g>
              ))}
            {ticks.map((f, i) => (
              <g key={f}>
                <line x1={sx(f)} y1={base} x2={sx(f)} y2={base + 4} stroke="currentColor" opacity={0.5} />
                <text x={sx(f)} y={base + 17} fontSize={13} fill="currentColor" opacity={0.65} textAnchor={i === 0 && sx(f) <= X0 + 1 ? "start" : i === ticks.length - 1 && sx(f) >= X1 - 1 ? "end" : "middle"}>
                  {num(eng(f, "Hz"))}
                </text>
              </g>
            ))}
            <text x={X0 + 2} y={SH - 4} fontSize={13} fill="currentColor" opacity={0.6}>
              {x.spectrum}
            </text>
            <text x={X1} y={SH - 4} fontSize={13} fill="currentColor" opacity={0.6} textAnchor="end">
              {x.freq}
            </text>
          </svg>
        </div>

        <div className="space-y-4">
          <div className="flex gap-2">
            <Button primary={isAm} onClick={() => setMode("am")}>
              {x.am}
            </Button>
            <Button primary={!isAm} onClick={() => setMode("fm")}>
              {x.fm}
            </Button>
          </div>
          <Slider label={x.fmsg} value={fmK} min={0.5} max={5} step={0.1} onChange={setFmK} format={() => num(eng(fm, "Hz"))} />
          <Slider label={x.fc} value={fcK} min={20} max={100} step={1} onChange={setFcK} format={() => num(eng(fc, "Hz"))} />
          {isAm ? (
            <Slider label={x.mIndex} value={m} min={0} max={1.5} step={0.01} onChange={setM} format={(v) => num(v.toFixed(2))} />
          ) : (
            <Slider label={x.beta} value={beta} min={0.1} max={6} step={0.1} onChange={setBeta} format={(v) => num(v.toFixed(1))} />
          )}
          {noise && (
            <Slider label={x.n0} value={n0Db} min={-70} max={-30} step={1} onChange={setN0Db} format={() => num(eng(n0, "W/Hz"))} />
          )}

          <div className="space-y-1 rounded-lg bg-soft p-3 font-mono text-[13px]">
            <div>
              {x.bandwidth} = <span className="text-accent-2">{num(eng(B, "Hz"))}</span>
            </div>
            {isAm ? (
              <>
                <div>
                  {x.efficiency} = m² / (2 + m²) = <span className="text-accent-2">{pct(eta)}</span>
                </div>
                <div className="text-foreground/70">
                  {x.sidebandPower}: m²/4 = {pct((m * m) / 4)} {x.ofCarrier}
                </div>
              </>
            ) : (
              <>
                <div>
                  {x.deviation} = <span className="text-accent-2">{num(eng(deltaF, "Hz"))}</span>
                </div>
                <div className="text-foreground/70">{x.carson}</div>
                <div>
                  {x.inBand} = <span className="text-accent-2">{pct(inBand)}</span>
                </div>
              </>
            )}
            {noise && (
              <>
                <div className="pt-1">
                  {x.signalPower} = {num(eng(sPower, "W"))}
                </div>
                <div>
                  {x.noisePower} = {num(eng(nPower, "W"))}
                </div>
                <div>
                  {x.snr} = <span className="text-accent-2">{num(`${snrDb.toFixed(1)} dB`)}</span>
                </div>
              </>
            )}
          </div>
          {isAm && m > 1 && <p className="rounded-lg border border-[#f472b6]/50 p-2 text-xs text-[#f472b6]">{x.over}</p>}
          <p className="text-sm text-foreground/70">{explain}</p>
          {noise && <p className="text-sm text-foreground/70">{x.explainNoise(num(`${snrDb.toFixed(1)} dB`))}</p>}
        </div>
      </div>
    </DemoFrame>
  );
}
