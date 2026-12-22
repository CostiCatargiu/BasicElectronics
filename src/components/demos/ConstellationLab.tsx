"use client";

import { useId, useMemo, useState } from "react";
import { Button, DemoFrame, Slider, gaussian, seeded } from "./ui";
import { useI18n, useText } from "@/i18n/client";

type Scheme = "bpsk" | "qpsk" | "qam16";

const TXT = {
  en: {
    title: "Constellation and bit errors",
    titleLink: "From the link budget to the constellation",
    subtitle:
      "Pick a modulation and lower Eb/N0. Each yellow ring is an ideal symbol with its Gray-coded bits. The dots are received symbols with noise added. A dot in the wrong shaded region is detected as the wrong symbol and turns pink.",
    subtitleLink:
      "A 2.4 GHz Wi-Fi link with 2 dBi antennas, a 20 MHz channel and a receiver noise figure of 6 dB. Move the receiver away or add walls: the received power falls, the SNR falls, and the cloud of received symbols spreads until symbols land in the wrong region.",
    scheme: "Modulation",
    ebn0: "Eb/N0 (energy per bit over noise density)",
    newNoise: "New noise",
    bitsPerSymbol: "Bits per symbol",
    esn0: "Es/N0 (per symbol)",
    ebn0Short: "Eb/N0 (per bit)",
    ser: "Measured symbol error rate",
    ber: "Measured bit error rate",
    theory: "Theory, bit error rate",
    none: "no errors",
    simulated: (n: string, b: string) => `${n} symbols (${b} bits) simulated.`,
    seen: (e: string, n: string) => `${e} of the ${n} symbols landed in a wrong region.`,
    gray: "Gray coding: neighbouring symbols differ by one bit, so most symbol errors cost a single bit.",
    wave: "The transmitted carrier for the first 6 symbols, without noise",
    waveNote: "Each symbol lasts 2 carrier cycles. The phase of the carrier carries the bits; in 16-QAM its amplitude carries them too.",
    distance: "Distance",
    ptx: "Transmit power",
    extra: "Other losses (walls, cables)",
    fspl: "Free-space path loss",
    prx: "Received power",
    noise: "Noise floor (20 MHz, NF 6 dB)",
    snr: "SNR",
    rate: "Bit rate at 20 Msymbol/s",
    capacity: "Shannon capacity",
    ladder: "Link budget: power level along the link, in dBm",
    tx: "Tx",
    gtx: "+ Gtx",
    path: "− path",
    walls: "− other",
    grx: "+ Grx",
    noiseLine: "noise floor",
  },
  ro: {
    title: "Constelația și erorile de bit",
    titleLink: "De la bilanțul legăturii la constelație",
    subtitle:
      "Alege o modulație și coboară Eb/N0. Fiecare cerc galben este un simbol ideal, cu biții lui în cod Gray. Punctele sunt simbolurile recepționate, cu zgomot adăugat. Un punct ajuns în regiunea colorată greșită este detectat ca alt simbol și devine roz.",
    subtitleLink:
      "O legătură Wi-Fi la 2,4 GHz, cu antene de 2 dBi, un canal de 20 MHz și un receptor cu factor de zgomot de 6 dB. Depărtează receptorul sau adaugă pereți: puterea recepționată scade, SNR scade, iar norul de simboluri recepționate se lărgește până când unele ajung în regiunea greșită.",
    scheme: "Modulația",
    ebn0: "Eb/N0 (energie pe bit raportată la densitatea zgomotului)",
    newNoise: "Alt zgomot",
    bitsPerSymbol: "Biți pe simbol",
    esn0: "Es/N0 (pe simbol)",
    ebn0Short: "Eb/N0 (pe bit)",
    ser: "Rata erorilor de simbol măsurată",
    ber: "Rata erorilor de bit măsurată",
    theory: "Teoretic, rata erorilor de bit",
    none: "nicio eroare",
    simulated: (n: string, b: string) => `${n} simboluri (${b} biți) simulate.`,
    seen: (e: string, n: string) => `${e} din cele ${n} simboluri au ajuns într-o regiune greșită.`,
    gray: "Codul Gray: simbolurile vecine diferă printr-un singur bit, deci majoritatea erorilor de simbol costă un singur bit.",
    wave: "Purtătoarea transmisă pentru primele 6 simboluri, fără zgomot",
    waveNote: "Fiecare simbol durează 2 perioade ale purtătoarei. Faza purtătoarei duce biții; la 16-QAM îi duce și amplitudinea.",
    distance: "Distanța",
    ptx: "Puterea de emisie",
    extra: "Alte pierderi (pereți, cabluri)",
    fspl: "Atenuarea în spațiu liber",
    prx: "Puterea recepționată",
    noise: "Nivelul zgomotului (20 MHz, NF 6 dB)",
    snr: "SNR",
    rate: "Debitul la 20 Msimboluri/s",
    capacity: "Capacitatea Shannon",
    ladder: "Bilanțul legăturii: nivelul puterii de-a lungul legăturii, în dBm",
    tx: "Tx",
    gtx: "+ Gtx",
    path: "− drum",
    walls: "− altele",
    grx: "+ Grx",
    noiseLine: "nivelul zgomotului",
  },
};

const SCHEMES: { id: Scheme; label: string; k: number }[] = [
  { id: "bpsk", label: "BPSK", k: 1 },
  { id: "qpsk", label: "QPSK", k: 2 },
  { id: "qam16", label: "16-QAM", k: 4 },
];

const N_SYM = 20000;
const N_SHOW = 1500;
const N_WAVE = 6;

// Link mode: a 2.4 GHz Wi-Fi channel. Noise floor = -174 dBm/Hz + 10 log10(20 MHz) + 6 dB = -95 dBm.
const F_HZ = 2.4e9;
const G_ANT = 2;
const B_HZ = 20e6;
const NOISE_DBM = -174 + 10 * Math.log10(B_HZ) + 6;
const FSPL_K = 20 * Math.log10((4 * Math.PI) / 299792458);

/** Complementary error function (Numerical Recipes erfcc, relative error below 1.2e-7). */
function erfc(x: number) {
  const z = Math.abs(x);
  const t = 1 / (1 + 0.5 * z);
  const r =
    t *
    Math.exp(
      -z * z -
        1.26551223 +
        t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))),
    );
  return x >= 0 ? r : 2 - r;
}
const qfunc = (x: number) => 0.5 * erfc(x / Math.SQRT2);

/** Bit error rate with Gray coding: exact for BPSK, QPSK and square 16-QAM in white Gaussian noise. */
function theoryBer(s: Scheme, ebn0: number) {
  if (s !== "qam16") return qfunc(Math.sqrt(2 * ebn0));
  const u = Math.sqrt(0.8 * ebn0);
  return (3 * qfunc(u) + 2 * qfunc(3 * u) - qfunc(5 * u)) / 4;
}

const A16 = 1 / Math.sqrt(10);

/** Gray mapping with unit average symbol energy. 16-QAM follows LTE: bits b0 b2 set I, b1 b3 set Q. */
function mapBits(s: Scheme, b: number[]): [number, number] {
  if (s === "bpsk") return [1 - 2 * b[0], 0];
  if (s === "qpsk") return [(1 - 2 * b[0]) / Math.SQRT2, (1 - 2 * b[1]) / Math.SQRT2];
  const level = (sign: number, outer: number) => (1 - 2 * sign) * (1 + 2 * outer) * A16;
  return [level(b[0], b[2]), level(b[1], b[3])];
}

function detect(s: Scheme, i: number, q: number): number[] {
  if (s === "bpsk") return [i < 0 ? 1 : 0];
  if (s === "qpsk") return [i < 0 ? 1 : 0, q < 0 ? 1 : 0];
  const t = 2 * A16;
  return [i < 0 ? 1 : 0, q < 0 ? 1 : 0, Math.abs(i) > t ? 1 : 0, Math.abs(q) > t ? 1 : 0];
}

function allSymbols(s: Scheme) {
  const k = SCHEMES.find((x) => x.id === s)!.k;
  const out: { bits: string; i: number; q: number }[] = [];
  for (let n = 0; n < 2 ** k; n++) {
    const b = Array.from({ length: k }, (_, j) => (n >> (k - 1 - j)) & 1);
    const [i, q] = mapBits(s, b);
    out.push({ bits: b.join(""), i, q });
  }
  return out;
}

const SUP: Record<string, string> = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };

export function ConstellationLab({ link = false, scheme: initial }: { link?: boolean; scheme?: Scheme }) {
  const x = useText(TXT);
  const { locale } = useI18n();
  const clipId = `cl-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const [scheme, setScheme] = useState<Scheme>(initial ?? (link ? "qam16" : "qpsk"));
  const [ebn0Set, setEbn0Set] = useState(8);
  const [seed, setSeed] = useState(7);
  const [distLog, setDistLog] = useState(Math.log10(300));
  const [ptx, setPtx] = useState(20);
  const [extra, setExtra] = useState(15);

  const dec = (v: number, d: number) => {
    const s = v.toFixed(d);
    return locale === "ro" ? s.replace(".", ",") : s;
  };
  const int = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  const sci = (v: number) => {
    if (v === 0) return "0";
    if (v < 1e-12) return `< 10${SUP["-"]}${SUP["1"]}${SUP["2"]}`;
    if (v >= 0.01) return dec(v, 3);
    const e = Math.floor(Math.log10(v));
    const m = v / 10 ** e;
    return `${dec(m, 1)} · 10${String(e)
      .split("")
      .map((c) => SUP[c])
      .join("")}`;
  };
  const dbm = (v: number) => `${dec(v, 1).replace("-", "−")} dBm`;

  const k = SCHEMES.find((s) => s.id === scheme)!.k;
  const dist = 10 ** distLog;
  const fspl = 20 * Math.log10(dist) + 20 * Math.log10(F_HZ) + FSPL_K;
  const prx = ptx + 2 * G_ANT - fspl - extra;
  const snrDb = prx - NOISE_DBM;
  // In link mode the symbol rate equals the bandwidth, so Es/N0 = SNR and Eb/N0 = SNR / k.
  const ebn0Db = link ? snrDb - 10 * Math.log10(k) : ebn0Set;
  const esn0Db = ebn0Db + 10 * Math.log10(k);
  const capacity = B_HZ * Math.log2(1 + 10 ** (snrDb / 10));

  const sim = useMemo(() => {
    const rand = seeded(seed * 7919 + 13);
    const ebn0 = 10 ** (Math.max(-10, ebn0Db) / 10);
    const sigma = Math.sqrt(1 / (k * ebn0) / 2);
    let symErr = 0;
    let bitErr = 0;
    const shown: { i: number; q: number; bad: boolean }[] = [];
    const wave: { bits: string; i: number; q: number }[] = [];
    for (let n = 0; n < N_SYM; n++) {
      const b = Array.from({ length: k }, () => (rand() < 0.5 ? 1 : 0));
      const [i, q] = mapBits(scheme, b);
      const ri = i + sigma * gaussian(rand);
      const rq = q + sigma * gaussian(rand);
      const d = detect(scheme, ri, rq);
      let e = 0;
      for (let j = 0; j < k; j++) if (d[j] !== b[j]) e++;
      if (e) symErr++;
      bitErr += e;
      if (n < N_SHOW) shown.push({ i: ri, q: rq, bad: e > 0 });
      if (n < N_WAVE) wave.push({ bits: b.join(""), i, q });
    }
    return { symErr, bitErr, shown, wave, ser: symErr / N_SYM, ber: bitErr / (N_SYM * k) };
  }, [scheme, ebn0Db, seed, k]);

  const ideal = useMemo(() => allSymbols(scheme), [scheme]);
  const theory = theoryBer(scheme, 10 ** (ebn0Db / 10));

  // Constellation plot: +-1.7 units on each axis.
  const S = 400;
  const C = S / 2;
  const R = 1.7;
  const px = (v: number) => C + (v / R) * (C - 16);
  const py = (v: number) => C - (v / R) * (C - 16);
  const cuts = scheme === "qam16" ? [-2 * A16, 0, 2 * A16] : [0];
  const cutsI = cuts;
  const cutsQ = scheme === "bpsk" ? [] : cuts;
  const edgesI = [-R, ...cutsI, R];
  const edgesQ = [-R, ...cutsQ, R];
  const cells: { x0: number; x1: number; y0: number; y1: number; shade: boolean }[] = [];
  for (let a = 0; a < edgesI.length - 1; a++)
    for (let b = 0; b < edgesQ.length - 1; b++)
      cells.push({ x0: edgesI[a], x1: edgesI[a + 1], y0: edgesQ[b], y1: edgesQ[b + 1], shade: (a + b) % 2 === 0 });

  // Waveform: s(t) = I cos(wt) - Q sin(wt), 2 carrier cycles per symbol.
  const WW = 560;
  const WH = 150;
  const wx0 = 10;
  const symW = (WW - 2 * wx0) / N_WAVE;
  const wy = (v: number) => 88 - (v / 1.45) * 50;
  const wavePath: string[] = [];
  const STEPS = 60;
  sim.wave.forEach((s, n) => {
    for (let j = 0; j <= STEPS; j++) {
      const ph = (j / STEPS) * 2 * 2 * Math.PI;
      const v = s.i * Math.cos(ph) - s.q * Math.sin(ph);
      wavePath.push(`${n === 0 && j === 0 ? "M" : "L"}${(wx0 + n * symW + (j / STEPS) * symW).toFixed(1)},${wy(v).toFixed(1)}`);
    }
  });

  // Link budget ladder, from +30 dBm down to -110 dBm.
  const LW = 560;
  const LH = 170;
  const ly = (v: number) => 18 + ((30 - Math.max(-112, Math.min(30, v))) / 140) * (LH - 40);
  const levels = [
    { label: x.tx, v: ptx },
    { label: x.gtx, v: ptx + G_ANT },
    { label: x.path, v: ptx + G_ANT - fspl },
    { label: x.walls, v: ptx + G_ANT - fspl - extra },
    { label: x.grx, v: prx },
  ];
  const stepW = (LW - 120) / levels.length;

  return (
    <DemoFrame title={link ? x.titleLink : x.title} subtitle={link ? x.subtitleLink : x.subtitle}>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div>
          <svg viewBox={`0 0 ${S} ${S}`} className="mx-auto w-full max-w-[460px] rounded-lg bg-inset" role="img" aria-label={x.title}>
            <defs>
              <clipPath id={clipId}>
                <rect x={px(-R)} y={py(R)} width={px(R) - px(-R)} height={py(-R) - py(R)} />
              </clipPath>
            </defs>
            <g clipPath={`url(#${clipId})`}>
              {cells.map((c, n) => (
                <rect
                  key={n}
                  x={px(c.x0)}
                  y={py(c.y1)}
                  width={px(c.x1) - px(c.x0)}
                  height={py(c.y0) - py(c.y1)}
                  fill="#7c5cff"
                  opacity={c.shade ? 0.1 : 0.03}
                />
              ))}
              {sim.shown.map((p, n) => (
                <circle key={n} cx={px(p.i)} cy={py(p.q)} r={p.bad ? 2.4 : 1.8} fill={p.bad ? "#f472b6" : "#22d3ee"} opacity={p.bad ? 0.95 : 0.55} />
              ))}
            </g>
            <path d={`M${px(-R)},${C} L${px(R)},${C} M${C},${py(R)} L${C},${py(-R)}`} stroke="currentColor" opacity={0.3} />
            {cutsI.map((v) => (
              <line key={`i${v}`} x1={px(v)} y1={py(R)} x2={px(v)} y2={py(-R)} stroke="#7c5cff" strokeWidth={1.5} strokeDasharray="5 4" />
            ))}
            {cutsQ.map((v) => (
              <line key={`q${v}`} x1={px(-R)} y1={py(v)} x2={px(R)} y2={py(v)} stroke="#7c5cff" strokeWidth={1.5} strokeDasharray="5 4" />
            ))}
            {ideal.map((p) => (
              <g key={p.bits}>
                <circle cx={px(p.i)} cy={py(p.q)} r={6} fill="none" stroke="#fbbf24" strokeWidth={2.5} />
                <text x={px(p.i)} y={py(p.q) - 11} textAnchor="middle" fontSize={12} fontWeight={700} fill="currentColor" className="font-mono">
                  {p.bits}
                </text>
              </g>
            ))}
            <text x={px(R) - 4} y={C - 6} textAnchor="end" fontSize={13} fill="currentColor" opacity={0.7}>
              I
            </text>
            <text x={C + 6} y={py(R) + 14} fontSize={13} fill="currentColor" opacity={0.7}>
              Q
            </text>
          </svg>
          <p className="mt-2 text-xs text-foreground/60">
            {x.simulated(int(N_SYM), int(N_SYM * k))} {x.seen(int(sim.symErr), int(N_SYM))}
          </p>
          <p className="mt-1 text-xs text-foreground/60">{x.gray}</p>
        </div>

        <div className="space-y-4">
          <div>
            <div className="mb-1 text-sm text-foreground/80">{x.scheme}</div>
            <div className="flex flex-wrap gap-2">
              {SCHEMES.map((s) => (
                <Button key={s.id} primary={s.id === scheme} onClick={() => setScheme(s.id)}>
                  {s.label}
                </Button>
              ))}
              <span className="ml-auto">
                <Button onClick={() => setSeed(seed + 1)}>{x.newNoise}</Button>
              </span>
            </div>
          </div>

          {link ? (
            <>
              <Slider
                label={x.distance}
                value={distLog}
                min={1}
                max={4}
                step={0.01}
                onChange={setDistLog}
                format={() => (dist >= 1000 ? `${dec(dist / 1000, 2)} km` : `${Math.round(dist)} m`)}
              />
              <Slider label={x.ptx} value={ptx} min={0} max={20} step={1} onChange={setPtx} format={(v) => `${v} dBm`} />
              <Slider label={x.extra} value={extra} min={0} max={30} step={1} onChange={setExtra} format={(v) => `${v} dB`} />
            </>
          ) : (
            <Slider label={x.ebn0} value={ebn0Set} min={-2} max={16} step={0.5} onChange={setEbn0Set} format={(v) => `${dec(v, 1)} dB`} />
          )}

          <div className="grid grid-cols-2 gap-2 font-mono text-sm">
            {link && (
              <>
                <Readout label={x.fspl} value={`${dec(fspl, 1)} dB`} />
                <Readout label={x.prx} value={dbm(prx)} />
                <Readout label={x.noise} value={dbm(NOISE_DBM)} />
                <Readout label={x.snr} value={`${dec(snrDb, 1).replace("-", "−")} dB`} />
                <Readout label={x.rate} value={`${k * 20} Mbit/s`} />
                <Readout label={x.capacity} value={`${dec(capacity / 1e6, 0)} Mbit/s`} />
              </>
            )}
            <Readout label={x.bitsPerSymbol} value={String(k)} accent />
            <Readout label={link ? x.ebn0Short : x.esn0} value={`${dec(link ? ebn0Db : esn0Db, 1).replace("-", "−")} dB`} />
            <Readout label={x.ser} value={sim.symErr ? sci(sim.ser) : x.none} accent />
            <Readout label={x.ber} value={sim.bitErr ? sci(sim.ber) : x.none} accent />
            <Readout label={x.theory} value={sci(theory)} />
          </div>

          {link ? (
            <div>
              <div className="mb-1 text-xs text-foreground/60">{x.ladder}</div>
              <svg viewBox={`0 0 ${LW} ${LH}`} className="w-full rounded-lg bg-inset" role="img" aria-label={x.ladder}>
                {[20, 0, -20, -40, -60, -80, -100].map((v) => (
                  <g key={v}>
                    <line x1={46} y1={ly(v)} x2={LW - 10} y2={ly(v)} stroke="currentColor" opacity={0.1} />
                    <text x={40} y={ly(v) + 4} textAnchor="end" fontSize={11} fill="currentColor" opacity={0.6}>
                      {String(v).replace("-", "−")}
                    </text>
                  </g>
                ))}
                <line x1={46} y1={ly(NOISE_DBM)} x2={LW - 10} y2={ly(NOISE_DBM)} stroke="#f472b6" strokeWidth={1.5} strokeDasharray="5 4" />
                <text x={50} y={ly(NOISE_DBM) - 5} fontSize={12} fill="#f472b6">
                  {x.noiseLine}
                </text>
                {levels.map((l, n) => {
                  const x0 = 60 + n * stepW;
                  const prev = n ? levels[n - 1].v : l.v;
                  return (
                    <g key={n}>
                      {n > 0 && <line x1={x0} y1={ly(prev)} x2={x0} y2={ly(l.v)} stroke="#22d3ee" strokeWidth={2} />}
                      <line x1={x0} y1={ly(l.v)} x2={x0 + stepW} y2={ly(l.v)} stroke="#22d3ee" strokeWidth={3} />
                      <text x={x0 + stepW / 2} y={ly(l.v) - 6} textAnchor="middle" fontSize={12} fill="currentColor">
                        {dec(l.v, 0).replace("-", "−")}
                      </text>
                      <text x={x0 + stepW / 2} y={LH - 6} textAnchor="middle" fontSize={12} fill="currentColor" opacity={0.7}>
                        {l.label}
                      </text>
                    </g>
                  );
                })}
                <line
                  x1={60 + levels.length * stepW - 6}
                  y1={ly(prx)}
                  x2={60 + levels.length * stepW - 6}
                  y2={ly(NOISE_DBM)}
                  stroke="#fbbf24"
                  strokeWidth={2}
                />
                <text x={60 + levels.length * stepW} y={(ly(prx) + ly(NOISE_DBM)) / 2 + 4} fontSize={12} fill="#fbbf24">
                  SNR
                </text>
              </svg>
            </div>
          ) : (
            <div>
              <div className="mb-1 text-xs text-foreground/60">{x.wave}</div>
              <svg viewBox={`0 0 ${WW} ${WH}`} className="w-full rounded-lg bg-inset" role="img" aria-label={x.wave}>
                <line x1={wx0} y1={wy(0)} x2={WW - wx0} y2={wy(0)} stroke="currentColor" opacity={0.25} />
                {sim.wave.map((s, n) => (
                  <g key={n}>
                    {n > 0 && (
                      <line x1={wx0 + n * symW} y1={22} x2={wx0 + n * symW} y2={WH - 6} stroke="currentColor" opacity={0.3} strokeDasharray="3 3" />
                    )}
                    <text x={wx0 + (n + 0.5) * symW} y={16} textAnchor="middle" fontSize={13} fontWeight={700} fill="#fbbf24" className="font-mono">
                      {s.bits}
                    </text>
                  </g>
                ))}
                <path d={wavePath.join(" ")} fill="none" stroke="#22d3ee" strokeWidth={2} />
              </svg>
              <p className="mt-1 text-xs text-foreground/55">{x.waveNote}</p>
            </div>
          )}
        </div>
      </div>
    </DemoFrame>
  );
}

function Readout({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="rounded-lg bg-soft px-3 py-2">
      <div className="font-sans text-[11px] text-foreground/60">{label}</div>
      <div className={accent ? "text-accent-2" : ""}>{value}</div>
    </div>
  );
}
