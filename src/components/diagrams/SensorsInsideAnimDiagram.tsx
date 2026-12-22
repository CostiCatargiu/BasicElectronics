"use client";

import { AnimatedDiagram, type AnimStep } from "./anim/AnimatedDiagram";
import { useText } from "@/i18n/client";
import { FlowLayer, type Pt } from "../circuit/flow";

const TXT = {
  en: {
    title: "Inside four sensors",
    caption: "Each sensor is a small piece of material whose property changes with one quantity: heat, light, stretch or a temperature difference.",
    aria: "Animation in eleven steps that opens four sensors. An NTC thermistor: an epoxy bead around a chip of sintered manganese, nickel and cobalt oxide grains between two silver electrodes; when it warms from 25 to 50 °C more charge carriers break free and its resistance falls from 10 kΩ to 3.6 kΩ. A photoresistor: a serpentine cadmium sulphide track between two comb electrodes on a ceramic disc; light frees electrons and the resistance falls from about 1 MΩ in the dark to about 400 Ω at 1000 lux. A foil strain gauge: a constantan grid on a polyimide backing glued to a steel beam; stretching the beam by 0.1 % makes the grid longer and thinner and the 120 Ω gauge gains 0.24 Ω. A type K thermocouple: chromel and alumel wires welded at the tip of a steel sheath filled with magnesium oxide; heating the tip 100 °C above the cold end gives 4.1 mV.",
    tabs: ["NTC thermistor", "Photoresistor", "Strain gauge", "Thermocouple"],
    ntc: {
      size: "about 2 mm",
      epoxy: "epoxy coat",
      electrode: "silver electrode",
      grains: "oxide grains: Mn, Ni, Co",
      lead: "lead wire",
      temp: "Temperature",
      res: "Resistance",
      cold: "25 °C",
      hot: "50 °C",
      rCold: "10 kΩ",
      rHot: "3.6 kΩ",
      few: "few free carriers",
      many: "many free carriers",
    },
    ldr: {
      disc: "ceramic disc, 5 mm",
      comb: "comb electrodes",
      track: "CdS track",
      coat: "clear coating",
      light: "Light",
      res: "Resistance",
      lux: ["10 lux", "0 lux, dark", "1000 lux"],
      r: ["10 kΩ", "≈ 1 MΩ", "≈ 400 Ω"],
      carriers: ["some free electrons", "almost none free", "many free electrons"],
      beam: "light",
    },
    sg: {
      foil: "constantan foil grid, 5 µm",
      backing: "polyimide backing, 25 µm",
      tabs: "solder tabs",
      beam: "steel beam",
      exaggerated: "stretch drawn 60 times larger",
      strain: "Strain",
      res: "Resistance",
      e: ["0", "0.1 %"],
      r: ["120.00 Ω", "120.24 Ω"],
      lines: "8 lines in series",
      shape: "longer and thinner",
    },
    tc: {
      sheath: "stainless steel sheath",
      junction: "welded junction",
      chromel: "chromel, + (Ni-Cr)",
      alumel: "alumel, − (Ni-Al)",
      mgo: "MgO powder",
      hot: "hot junction 125 °C",
      cold: "cold end 25 °C",
      meter: "type K: 41 µV/°C",
      v: ["0.00 mV", "0.00 mV", "4.10 mV"],
    },
    steps: [
      "An NTC thermistor as you buy it: a dark epoxy bead about 2 mm across on two leads, 10 kΩ at 25 °C.",
      "Inside the epoxy is a chip of sintered manganese, nickel and cobalt oxide grains with a silver electrode on each face; at 25 °C only a few charge carriers are free.",
      "At 50 °C the heat frees far more carriers, so the resistance falls by about 4.4 % per degree, from 10 kΩ to 3.6 kΩ.",
      "A photoresistor: two comb-shaped metal electrodes on a 5 mm ceramic disc, with a serpentine cadmium sulphide track in the narrow gap between them.",
      "In the dark almost every electron in the cadmium sulphide is bound to its atom, so the track has about 1 MΩ.",
      "Each photon the track absorbs frees an electron: at 1000 lux the resistance falls to about 400 Ω.",
      "A foil strain gauge: a constantan grid 5 µm thick, 8 lines in series, on a 25 µm polyimide backing glued to a steel beam; it has 120 Ω.",
      "Stretch the beam by 0.1 %: every line gets 0.1 % longer and a little thinner, and the gauge rises by 0.24 Ω to 120.24 Ω (the drawing exaggerates the stretch 60 times).",
      "A type K thermocouple probe as you buy it: a stainless steel tube a few millimetres thick, with two wires to the meter.",
      "Inside, a chromel wire and an alumel wire run through magnesium oxide powder and are welded together at the tip.",
      "Heat the tip to 125 °C with the cold end at 25 °C: each metal moves its electrons differently, and the 100 °C difference gives 41 µV per degree, 4.1 mV.",
    ],
  },
  ro: {
    title: "În interiorul a patru senzori",
    caption: "Fiecare senzor este o bucată mică de material a cărei proprietate se schimbă cu o singură mărime: căldura, lumina, alungirea sau o diferență de temperatură.",
    aria: "Animație în unsprezece pași care deschide patru senzori. Un termistor NTC: o perlă de epoxid în jurul unui cip din granule sinterizate de oxizi de mangan, nichel și cobalt, între doi electrozi de argint; când se încălzește de la 25 la 50 °C se eliberează mai mulți purtători de sarcină, iar rezistența scade de la 10 kΩ la 3,6 kΩ. Un fotorezistor: o pistă de sulfură de cadmiu în serpentină, între doi electrozi în formă de pieptene pe un disc ceramic; lumina eliberează electroni, iar rezistența scade de la circa 1 MΩ la întuneric la circa 400 Ω la 1000 de lucși. O marcă tensometrică din folie: o grilă de constantan pe un suport de poliimidă lipit pe o grindă de oțel; alungirea grinzii cu 0,1 % face grila mai lungă și mai subțire, iar marca de 120 Ω crește cu 0,24 Ω. Un termocuplu de tip K: fire de cromel și alumel sudate în vârful unei teci de oțel umplute cu oxid de magneziu; încălzirea vârfului cu 100 °C peste capătul rece dă 4,1 mV.",
    tabs: ["Termistor NTC", "Fotorezistor", "Marcă tensometrică", "Termocuplu"],
    ntc: {
      size: "circa 2 mm",
      epoxy: "înveliș de epoxid",
      electrode: "electrod de argint",
      grains: "granule de oxizi: Mn, Ni, Co",
      lead: "terminal",
      temp: "Temperatura",
      res: "Rezistența",
      cold: "25 °C",
      hot: "50 °C",
      rCold: "10 kΩ",
      rHot: "3,6 kΩ",
      few: "puțini purtători liberi",
      many: "mulți purtători liberi",
    },
    ldr: {
      disc: "disc ceramic, 5 mm",
      comb: "electrozi pieptene",
      track: "pistă de CdS",
      coat: "strat transparent",
      light: "Lumina",
      res: "Rezistența",
      lux: ["10 lucși", "0 lucși, întuneric", "1000 de lucși"],
      r: ["10 kΩ", "≈ 1 MΩ", "≈ 400 Ω"],
      carriers: ["câțiva electroni liberi", "aproape niciunul liber", "mulți electroni liberi"],
      beam: "lumină",
    },
    sg: {
      foil: "grilă din folie de constantan, 5 µm",
      backing: "suport de poliimidă, 25 µm",
      tabs: "pastile de lipire",
      beam: "grindă de oțel",
      exaggerated: "alungire desenată de 60 de ori mai mare",
      strain: "Deformația",
      res: "Rezistența",
      e: ["0", "0,1 %"],
      r: ["120,00 Ω", "120,24 Ω"],
      lines: "8 linii în serie",
      shape: "mai lungă și mai subțire",
    },
    tc: {
      sheath: "teacă de oțel inoxidabil",
      junction: "joncțiune sudată",
      chromel: "cromel, + (Ni-Cr)",
      alumel: "alumel, − (Ni-Al)",
      mgo: "pulbere de MgO",
      hot: "joncțiunea caldă 125 °C",
      cold: "capătul rece 25 °C",
      meter: "tip K: 41 µV/°C",
      v: ["0,00 mV", "0,00 mV", "4,10 mV"],
    },
    steps: [
      "Un termistor NTC așa cum îl cumperi: o perlă închisă la culoare din epoxid, de circa 2 mm, pe două terminale, cu 10 kΩ la 25 °C.",
      "Sub epoxid este un cip din granule sinterizate de oxizi de mangan, nichel și cobalt, cu câte un electrod de argint pe fiecare față; la 25 °C doar câțiva purtători de sarcină sunt liberi.",
      "La 50 °C căldura eliberează mult mai mulți purtători, așa că rezistența scade cu circa 4,4 % pe grad, de la 10 kΩ la 3,6 kΩ.",
      "Un fotorezistor: doi electrozi metalici în formă de pieptene pe un disc ceramic de 5 mm, cu o pistă de sulfură de cadmiu în serpentină în spațiul îngust dintre ei.",
      "La întuneric aproape fiecare electron din sulfura de cadmiu este legat de atomul lui, așa că pista are circa 1 MΩ.",
      "Fiecare foton absorbit de pistă eliberează un electron: la 1000 de lucși rezistența scade la circa 400 Ω.",
      "O marcă tensometrică din folie: o grilă de constantan groasă de 5 µm, cu 8 linii în serie, pe un suport de poliimidă de 25 µm lipit pe o grindă de oțel; are 120 Ω.",
      "Alungești grinda cu 0,1 %: fiecare linie devine cu 0,1 % mai lungă și puțin mai subțire, iar marca crește cu 0,24 Ω, la 120,24 Ω (desenul exagerează alungirea de 60 de ori).",
      "O sondă cu termocuplu de tip K așa cum o cumperi: un tub de oțel inoxidabil gros de câțiva milimetri, cu două fire spre aparat.",
      "În interior, un fir de cromel și unul de alumel trec prin pulbere de oxid de magneziu și sunt sudate împreună în vârf.",
      "Încălzești vârful la 125 °C cu capătul rece la 25 °C: fiecare metal își mută altfel electronii, iar diferența de 100 °C dă 41 µV pe grad, adică 4,1 mV.",
    ],
  },
};

type T = (typeof TXT)["en"];

const LEAD = "#b0b4bb";
const CARRIER = "#fbbf24";

/** A leader line from a point on the part to its label. */
function Label({ px, py, tx, ty, text, anchor = "start" }: { px: number; py: number; tx: number; ty: number; text: string; anchor?: "start" | "end" | "middle" }) {
  const lx = anchor === "start" ? tx - 4 : anchor === "end" ? tx + 4 : tx;
  const ly = anchor === "middle" ? (ty < py ? ty + 5 : ty - 14) : ty - 4;
  return (
    <g>
      <line x1={px} y1={py} x2={lx} y2={ly} stroke="currentColor" strokeWidth={1} strokeOpacity={0.55} />
      <circle cx={px} cy={py} r={2.5} fill="currentColor" />
      <text x={tx} y={ty} fontSize={13} fill="currentColor" textAnchor={anchor}>
        {text}
      </text>
    </g>
  );
}

/** The readout box on the right: pairs of a small heading and a big value. */
function Readout({ rows, note }: { rows: [string, string][]; note?: string }) {
  return (
    <g>
      <rect x={606} y={70} width={176} height={note ? 196 : 170} rx={12} fill="currentColor" fillOpacity={0.05} stroke="currentColor" strokeOpacity={0.3} />
      {rows.map(([k, v], i) => (
        <g key={i}>
          <text x={622} y={98 + i * 68} fontSize={12} fill="currentColor" opacity={0.7}>
            {k}
          </text>
          <text x={622} y={128 + i * 68} fontSize={24} fontWeight={700} fill="currentColor">
            {v}
          </text>
        </g>
      ))}
      {note && (
        <text x={622} y={248} fontSize={13} fill="currentColor" opacity={0.85}>
          {note}
        </text>
      )}
    </g>
  );
}

function Arrow({ x1, y1, x2, y2, color }: { x1: number; y1: number; x2: number; y2: number; color: string }) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = 9;
  const p1 = [x2 - h * Math.cos(a - 0.45), y2 - h * Math.sin(a - 0.45)];
  const p2 = [x2 - h * Math.cos(a + 0.45), y2 - h * Math.sin(a + 0.45)];
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={3} strokeLinecap="round" />
      <path d={`M${x2},${y2} L${p1[0]},${p1[1]} L${p2[0]},${p2[1]} Z`} fill={color} />
    </g>
  );
}

/** A wavy light ray going straight down. */
function Photon({ x, y1, y2 }: { x: number; y1: number; y2: number }) {
  const pts: string[] = [];
  for (let y = y1; y <= y2 - 8; y += 2) pts.push(`${x + 5 * Math.sin(((y - y1) / 12) * Math.PI)},${y}`);
  return (
    <g>
      <polyline points={pts.join(" ")} fill="none" stroke="#facc15" strokeWidth={2.5} />
      <path d={`M${x},${y2} L${x - 6},${y2 - 10} L${x + 6},${y2 - 10} Z`} fill="#facc15" />
    </g>
  );
}

// ---------- NTC thermistor ----------

const GRAIN_COLORS = ["#57534e", "#6b7280", "#78716c", "#4b5563"];
const GRAINS = Array.from({ length: 30 }, (_, i) => {
  const r = Math.floor(i / 6);
  const c = i % 6;
  return {
    cx: 262 + c * 15.5 + (((i * 37) % 7) - 3) * 0.8,
    cy: 150 + r * 16.5 + (((i * 53) % 5) - 2) * 0.9,
    r: 8 + ((i * 13) % 3) * 0.6,
    fill: GRAIN_COLORS[(i * 7) % 4],
  };
});
const NTC_LINES: Pt[][] = [156, 174, 192, 210].map((y) => [
  [254, y],
  [346, y],
]);

function Ntc({ t, x }: { t: number; x: T }) {
  const open = t >= 1;
  const hot = t >= 2;
  const speed = t === 1 ? 14 : t === 2 ? 55 : 0;
  return (
    <g>
      <ellipse cx={300} cy={182} rx={130} ry={110} fill="#f97316" opacity={hot ? 0.3 : 0} />
      {/* lead wires */}
      <path d="M245,200 L234,200 L234,236 L285,256 L285,345" fill="none" stroke={LEAD} strokeWidth={4} strokeLinejoin="round" />
      <path d="M355,200 L366,200 L366,236 L315,256 L315,345" fill="none" stroke={LEAD} strokeWidth={4} strokeLinejoin="round" />
      {/* sintered oxide chip */}
      <rect x={252} y={140} width={96} height={84} rx={4} fill="#44403c" />
      {GRAINS.map((g, i) => (
        <circle key={i} cx={g.cx} cy={g.cy} r={g.r} fill={g.fill} stroke="#a8a29e" strokeWidth={1} />
      ))}
      <rect x={245} y={142} width={7} height={80} fill="#d1d5db" stroke="#6b7280" strokeWidth={0.8} />
      <rect x={348} y={142} width={7} height={80} fill="#d1d5db" stroke="#6b7280" strokeWidth={0.8} />
      <g opacity={open ? 1 : 0}>
        <FlowLayer flows={NTC_LINES.map((points) => ({ points, speed, color: CARRIER, spacing: hot ? 15 : 46, r: 3.2 }))} />
      </g>
      {/* epoxy drop */}
      <path
        d="M300,96 C372,96 392,150 388,185 C384,228 345,252 322,256 L322,262 L278,262 L278,256 C255,252 216,228 212,185 C208,150 228,96 300,96 Z"
        fill="#3b2a20"
        fillOpacity={open ? 0.12 : 1}
        stroke="currentColor"
        strokeOpacity={0.6}
        strokeWidth={1.5}
      />
      <g opacity={open ? 0 : 1} fill="currentColor" fontSize={13} textAnchor="middle">
        <line x1={212} y1={80} x2={388} y2={80} stroke="currentColor" strokeWidth={1} />
        <line x1={212} y1={74} x2={212} y2={86} stroke="currentColor" strokeWidth={1} />
        <line x1={388} y1={74} x2={388} y2={86} stroke="currentColor" strokeWidth={1} />
        <text x={300} y={72}>{x.ntc.size}</text>
      </g>
      <g opacity={open ? 1 : 0}>
        <Label px={226} py={122} tx={196} ty={112} text={x.ntc.epoxy} anchor="end" />
        <Label px={248} py={168} tx={196} ty={172} text={x.ntc.electrode} anchor="end" />
        <Label px={330} py={150} tx={404} ty={124} text={x.ntc.grains} />
        <Label px={315} py={300} tx={404} ty={304} text={x.ntc.lead} />
      </g>
      <Readout
        rows={[
          [x.ntc.temp, hot ? x.ntc.hot : x.ntc.cold],
          [x.ntc.res, hot ? x.ntc.rHot : x.ntc.rCold],
        ]}
        note={open ? (hot ? x.ntc.many : x.ntc.few) : undefined}
      />
    </g>
  );
}

// ---------- Photoresistor ----------

const TOP_FINGERS = [0, 1, 2, 3, 4].map((k) => 238 + 26 * k);
const BOTTOM_FINGERS = [0, 1, 2, 3, 4].map((k) => 251 + 26 * k);
const LDR_DOTS = Array.from({ length: 45 }, (_, i) => {
  const j = i % 9;
  const m = Math.floor(i / 9);
  return { cx: 248.5 + 13 * j, cy: 154 + m * 18 + (j % 2) * 9, some: i % 3 === 0, dark: i === 21 || i === 34 };
});

function Ldr({ t, x }: { t: number; x: T }) {
  const cds = t === 1 ? "#7c4a22" : t === 2 ? "#fbbf24" : "#e8913a";
  const speed = t === 2 ? 55 : t === 0 ? 14 : 0;
  return (
    <g>
      <line x1={268} y1={270} x2={268} y2={345} stroke={LEAD} strokeWidth={4} />
      <line x1={332} y1={270} x2={332} y2={345} stroke={LEAD} strokeWidth={4} />
      <circle cx={300} cy={190} r={104} fill="none" stroke="#93c5fd" strokeOpacity={0.7} strokeWidth={3} />
      <circle cx={300} cy={190} r={100} fill="#d8c8a8" stroke="currentColor" strokeOpacity={0.5} />
      <rect x={235} y={125} width={130} height={130} fill={cds} />
      <g fill="#cbd5e1" stroke="#64748b" strokeWidth={0.8}>
        <rect x={235} y={125} width={130} height={12} />
        <rect x={235} y={243} width={130} height={12} />
        {TOP_FINGERS.map((fx) => (
          <rect key={`t${fx}`} x={fx} y={137} width={8} height={94} />
        ))}
        {BOTTOM_FINGERS.map((fx) => (
          <rect key={`b${fx}`} x={fx} y={149} width={8} height={94} />
        ))}
      </g>
      {LDR_DOTS.map((d, i) => (
        <circle key={i} cx={d.cx} cy={d.cy} r={2.4} fill="#0891b2" opacity={t === 2 ? 1 : t === 0 ? (d.some ? 1 : 0) : d.dark ? 1 : 0} />
      ))}
      <FlowLayer
        flows={[
          { points: [[268, 345], [268, 296]], speed, color: CARRIER, spacing: 14 },
          { points: [[332, 296], [332, 345]], speed, color: CARRIER, spacing: 14 },
        ]}
      />
      <g opacity={t === 2 ? 1 : 0}>
        <Photon x={255} y1={46} y2={96} />
        <Photon x={300} y1={46} y2={84} />
        <Photon x={345} y1={46} y2={96} />
        <text x={372} y={66} fontSize={13} fill="currentColor">
          {x.ldr.beam}, {x.ldr.lux[2]}
        </text>
      </g>
      <g opacity={t === 0 ? 1 : 0.5}>
        <Label px={212} py={232} tx={192} ty={262} text={x.ldr.disc} anchor="end" />
        <Label px={238} py={131} tx={192} ty={124} text={x.ldr.comb} anchor="end" />
        <Label px={352.5} py={190} tx={420} ty={172} text={x.ldr.track} />
        <Label px={378} py={262} tx={420} ty={282} text={x.ldr.coat} />
      </g>
      <Readout
        rows={[
          [x.ldr.light, x.ldr.lux[t]],
          [x.ldr.res, x.ldr.r[t]],
        ]}
        note={x.ldr.carriers[t]}
      />
    </g>
  );
}

// ---------- Foil strain gauge ----------

const GRID_Y = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => 148 + i * 14);
const GRID_PATH = (() => {
  let d = `M222,${GRID_Y[0]}`;
  GRID_Y.forEach((y, i) => {
    const right = i % 2 === 0;
    if (i > 0) d += ` L${right ? 235 : 430},${y}`;
    d += ` L${right ? 430 : 235},${y}`;
  });
  return d + ` L222,${GRID_Y[7]}`;
})();
const FOIL = "#c27c4a";

function StrainGauge({ t, x }: { t: number; x: T }) {
  const pulled = t === 1;
  return (
    <g>
      <rect
        x={60}
        y={110}
        width={480}
        height={170}
        fill="#9ca3af"
        fillOpacity={0.35}
        stroke="currentColor"
        strokeOpacity={0.5}
        style={{ transform: pulled ? "scale(1.06, 1)" : "scale(1, 1)", transformOrigin: "center", transformBox: "fill-box" }}
      />
      <g style={{ transform: pulled ? "scale(1.06, 0.94)" : "scale(1, 1)", transformOrigin: "center", transformBox: "fill-box" }}>
        <rect x={170} y={128} width={280} height={134} rx={6} fill="#f59e0b" fillOpacity={0.3} stroke="#b45309" />
        <rect x={182} y={136} width={40} height={30} rx={3} fill={FOIL} />
        <rect x={182} y={230} width={40} height={30} rx={3} fill={FOIL} />
        {[0, 2, 4, 6].map((i) => (
          <rect key={`r${i}`} x={424} y={GRID_Y[i] - 3} width={14} height={20} fill={FOIL} />
        ))}
        {[1, 3, 5].map((i) => (
          <rect key={`l${i}`} x={227} y={GRID_Y[i] - 3} width={14} height={20} fill={FOIL} />
        ))}
        <path d={GRID_PATH} fill="none" stroke={FOIL} strokeWidth={5} />
      </g>
      <g opacity={pulled ? 1 : 0}>
        <Arrow x1={48} y1={195} x2={10} y2={195} color="#f472b6" />
        <Arrow x1={552} y1={195} x2={592} y2={195} color="#f472b6" />
        <text x={300} y={78} fontSize={13} fill="currentColor" textAnchor="middle">
          {x.sg.exaggerated}
        </text>
        <text x={300} y={312} fontSize={13} fill="currentColor" textAnchor="middle">
          {x.sg.shape}
        </text>
      </g>
      <g opacity={pulled ? 0 : 1}>
        <Label px={330} py={148} tx={330} ty={78} text={x.sg.foil} anchor="middle" />
        <Label px={420} py={260} tx={430} ty={316} text={x.sg.backing} anchor="middle" />
        <Label px={202} py={258} tx={170} ty={316} text={x.sg.tabs} anchor="middle" />
        <text x={66} y={102} fontSize={13} fill="currentColor">
          {x.sg.beam}
        </text>
      </g>
      <Readout
        rows={[
          [x.sg.strain, x.sg.e[t]],
          [x.sg.res, x.sg.r[t]],
        ]}
        note={x.sg.lines}
      />
    </g>
  );
}

// ---------- Thermocouple ----------

const CHROMEL = "#f472b6";
const ALUMEL = "#22d3ee";

function Thermocouple({ t, x }: { t: number; x: T }) {
  const open = t >= 1;
  const hot = t === 2;
  return (
    <g>
      <circle cx={110} cy={190} r={46} fill="#f97316" opacity={hot ? 0.35 : 0} />
      <path d="M96,268 C80,250 92,236 100,226 C102,238 108,240 110,232 C116,244 124,236 122,224 C134,238 140,254 124,268 Z" fill="#f97316" opacity={hot ? 0.9 : 0} />
      <path d="M104,268 C98,258 104,250 108,246 C110,254 116,254 116,248 C122,256 120,264 116,268 Z" fill="#fde047" opacity={hot ? 0.9 : 0} />
      {/* outside wires to the meter */}
      <path d="M540,182 L620,182" fill="none" stroke={CHROMEL} strokeWidth={4} strokeLinejoin="round" />
      <path d="M540,198 L580,198 L580,230 L620,230" fill="none" stroke={ALUMEL} strokeWidth={4} strokeLinejoin="round" />
      {/* inside: powder, wires, junction */}
      <g opacity={open ? 1 : 0}>
        <path d="M500,171 L120,171 A19,19 0 0 0 120,209 L500,209 Z" fill="#e7e5e4" fillOpacity={0.55} />
        {Array.from({ length: 40 }, (_, i) => (
          <circle key={i} cx={130 + ((i * 97) % 365)} cy={174 + ((i * 31) % 32)} r={1.4} fill="#a8a29e" />
        ))}
        <path d="M500,182 L128,182 Q113,182 110,190" fill="none" stroke={CHROMEL} strokeWidth={4} />
        <path d="M500,198 L128,198 Q113,198 110,190" fill="none" stroke={ALUMEL} strokeWidth={4} />
        <circle cx={110} cy={190} r={6} fill="#a8a29e" stroke="currentColor" strokeWidth={1} />
        <FlowLayer
          flows={[
            { points: [[118, 198], [500, 198]], speed: hot ? 42 : 0, color: CARRIER, spacing: 26, r: 3 },
            { points: [[500, 182], [118, 182]], speed: hot ? 22 : 0, color: CARRIER, spacing: 40, r: 3 },
          ]}
        />
      </g>
      {/* sheath */}
      <path
        d="M500,165 L120,165 A25,25 0 0 0 120,215 L500,215 Z"
        fill="#a1a1aa"
        fillOpacity={open ? 0.15 : 1}
        stroke="currentColor"
        strokeOpacity={0.6}
        strokeWidth={1.5}
      />
      <rect x={500} y={156} width={40} height={68} rx={4} fill="#52525b" stroke="currentColor" strokeOpacity={0.5} />
      <g opacity={open ? 0 : 1}>
        <Label px={300} py={165} tx={300} ty={118} text={x.tc.sheath} anchor="middle" />
      </g>
      <g opacity={t === 1 ? 1 : hot ? 0.55 : 0}>
        <Label px={110} py={184} tx={110} ty={118} text={x.tc.junction} anchor="middle" />
        <Label px={340} py={182} tx={340} ty={118} text={x.tc.chromel} anchor="middle" />
        <Label px={230} py={206} tx={230} ty={262} text={x.tc.mgo} anchor="middle" />
        <Label px={420} py={198} tx={420} ty={262} text={x.tc.alumel} anchor="middle" />
      </g>
      <g opacity={hot ? 1 : 0} fontSize={13} fill="currentColor" textAnchor="middle" fontWeight={600}>
        <text x={110} y={296}>{x.tc.hot}</text>
        <text x={560} y={296}>{x.tc.cold}</text>
      </g>
      {/* meter */}
      <rect x={620} y={110} width={160} height={150} rx={12} fill="currentColor" fillOpacity={0.05} stroke="currentColor" strokeOpacity={0.4} />
      <rect x={640} y={124} width={120} height={42} rx={6} fill="#0f172a" />
      <text x={700} y={152} fontSize={20} fontWeight={700} fill="#34d399" textAnchor="middle" fontFamily="monospace">
        {x.tc.v[t]}
      </text>
      <circle cx={620} cy={182} r={5} fill={CHROMEL} />
      <circle cx={620} cy={230} r={5} fill={ALUMEL} />
      <g fontSize={16} fontWeight={700} fill="currentColor">
        <text x={632} y={188}>+</text>
        <text x={632} y={236}>−</text>
      </g>
      <text x={704} y={212} fontSize={12} fill="currentColor" textAnchor="middle" opacity={0.8}>
        {x.tc.meter}
      </text>
    </g>
  );
}

export function SensorsInsideAnimDiagram() {
  const x = useText(TXT);
  const steps: AnimStep[] = x.steps.map((label) => ({ label, ms: 3400 }));
  return (
    <AnimatedDiagram title={x.title} steps={steps} ariaLabel={x.aria} caption={x.caption}>
      {(s) => {
        const panel = s <= 2 ? 0 : s <= 5 ? 1 : s <= 7 ? 2 : 3;
        return (
          <svg viewBox="0 0 800 360" className="mx-auto h-auto w-full max-w-4xl">
            {x.tabs.map((tab, i) => (
              <g key={tab}>
                <rect
                  x={20 + i * 195}
                  y={8}
                  width={175}
                  height={28}
                  rx={14}
                  fill="#7c5cff"
                  fillOpacity={panel === i ? 0.22 : 0}
                  stroke={panel === i ? "#7c5cff" : "currentColor"}
                  strokeOpacity={panel === i ? 1 : 0.3}
                />
                <text x={107.5 + i * 195} y={27} fontSize={13} fontWeight={panel === i ? 700 : 400} fill="currentColor" textAnchor="middle" opacity={panel === i ? 1 : 0.6}>
                  {tab}
                </text>
              </g>
            ))}
            <g opacity={panel === 0 ? 1 : 0} pointerEvents="none">
              <Ntc t={panel === 0 ? s : 0} x={x} />
            </g>
            <g opacity={panel === 1 ? 1 : 0} pointerEvents="none">
              <Ldr t={panel === 1 ? s - 3 : 0} x={x} />
            </g>
            <g opacity={panel === 2 ? 1 : 0} pointerEvents="none">
              <StrainGauge t={panel === 2 ? s - 6 : 0} x={x} />
            </g>
            <g opacity={panel === 3 ? 1 : 0} pointerEvents="none">
              <Thermocouple t={panel === 3 ? s - 8 : 0} x={x} />
            </g>
          </svg>
        );
      }}
    </AnimatedDiagram>
  );
}
