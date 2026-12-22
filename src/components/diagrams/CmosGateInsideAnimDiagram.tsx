"use client";

import { AnimatedDiagram, type AnimStep } from "./anim/AnimatedDiagram";
import { useText } from "@/i18n/client";

const TXT = {
  en: {
    title: "Inside a CMOS logic chip: from the 74HC00 to the transistors",
    caption: "A NAND gate is two P-channel transistors in parallel to VDD and two N-channel transistors in series to ground.",
    aria: "Animation that opens a 74HC00 quad NAND chip. It shows the 14-pin package and its pinout, the package made transparent with the lead frame, die and bond wires, then the die with its four gates. Next a CMOS inverter switches for input 0 and 1, and a CMOS NAND gate goes through its four input combinations, showing which P-channel and N-channel transistors conduct and whether the output is pulled to VDD or to ground. The last steps show a cross-section of an N-channel and a P-channel transistor side by side, and how a channel of electrons or holes forms under the gate.",
    pinsTop: ["14 VCC", "13 4B", "12 4A", "11 4Y", "10 3B", "9 3A", "8 3Y"],
    pinsBottom: ["1 1A", "2 1B", "3 1Y", "4 2A", "5 2B", "6 2Y", "7 GND"],
    epoxy: "epoxy body",
    frame: "copper lead frame",
    die: "silicon die",
    wire: "gold bond wires",
    gate: "NAND",
    protect: ["input", "protection"],
    inverter: "CMOS inverter (NOT)",
    nand: "CMOS NAND",
    on: "conducts",
    off: "off",
    nmos: "NMOS",
    pmos: "PMOS",
    poly: "poly-Si gate",
    oxide: "gate oxide",
    sti: "oxide",
    well: "n-well",
    sub: "p-type substrate",
    electrons: "electrons",
    holes: "holes",
    steps: [
      "A 74HC00 in a 14-pin DIP holds four 2-input NAND gates; pin 14 takes VCC, pin 7 is ground, and the pins sit 2.54 mm apart.",
      "With the epoxy made transparent you see the copper lead frame, the silicon die on its pad and 14 gold wires, each about 25 µm thick, from the die to the leads.",
      "On the die, each of the 4 NAND gates is a small group of P-channel and N-channel transistors between a VDD track and a ground track, with protection diodes at every input.",
      "Inverter, IN = 0: the PMOS conducts and the NMOS is off, so the output is pulled up to VDD = 5 V and OUT = 1.",
      "Inverter, IN = 1: the NMOS conducts and the PMOS is off, so the output is pulled down to 0 V and OUT = 0.",
      "NAND, A = 0 and B = 0: both parallel PMOS conduct and both series NMOS are off, so Y = 1.",
      "NAND, A = 0 and B = 1: the PMOS of A still ties Y to VDD; the NMOS of B conducts, but the NMOS of A breaks the series path, so Y = 1.",
      "NAND, A = 1 and B = 0: now the PMOS of B pulls Y up and the NMOS of B breaks the path to ground, so Y = 1.",
      "NAND, A = 1 and B = 1: both series NMOS conduct and both PMOS are off, so Y = 0; in all 4 rows one network is off, so no current flows from VDD to ground.",
      "A cut through the die: the NMOS has n+ source and drain in the p-type substrate, the PMOS has p+ source and drain in an n-well, and each gate sits on an oxide a few nm to 100 nm thick.",
      "IN = 5 V: the positive gate pulls electrons up under the NMOS oxide and forms an n-channel from source to drain, so the output goes to 0 V, while the PMOS stays off.",
      "IN = 0 V: the PMOS gate is 5 V below its source, so holes gather under its oxide and form a p-channel to VDD, while the NMOS channel disappears.",
    ],
  },
  ro: {
    title: "În interiorul unui cip logic CMOS: de la 74HC00 la tranzistoare",
    caption: "O poartă NAND are două tranzistoare cu canal P în paralel spre VDD și două cu canal N în serie spre masă.",
    aria: "Animație care deschide un cip 74HC00 cu patru porți NAND. Arată capsula cu 14 pini și pinii ei, capsula transparentă cu cadrul de conexiuni, cipul de siliciu și firele de legătură, apoi cipul cu cele patru porți. Urmează un inversor CMOS care comută pentru intrarea 0 și 1, apoi o poartă NAND CMOS trecută prin cele patru combinații de intrări, cu tranzistoarele cu canal P și N care conduc și cu ieșirea trasă la VDD sau la masă. Ultimii pași arată o secțiune printr-un tranzistor cu canal N și unul cu canal P alăturate și cum se formează sub poartă un canal de electroni sau de goluri.",
    pinsTop: ["14 VCC", "13 4B", "12 4A", "11 4Y", "10 3B", "9 3A", "8 3Y"],
    pinsBottom: ["1 1A", "2 1B", "3 1Y", "4 2A", "5 2B", "6 2Y", "7 GND"],
    epoxy: "corp din epoxid",
    frame: "cadru de cupru",
    die: "cip de siliciu",
    wire: "fire de aur",
    gate: "NAND",
    protect: ["protecția", "intrărilor"],
    inverter: "Inversor CMOS (NU)",
    nand: "NAND CMOS",
    on: "conduce",
    off: "blocat",
    nmos: "NMOS",
    pmos: "PMOS",
    poly: "poartă poli-Si",
    oxide: "oxid de poartă",
    sti: "oxid",
    well: "insulă n",
    sub: "substrat de tip p",
    electrons: "electroni",
    holes: "goluri",
    steps: [
      "Un 74HC00 în capsulă DIP cu 14 pini conține patru porți NAND cu două intrări; pinul 14 primește VCC, pinul 7 este masa, iar pinii sunt la 2,54 mm unul de altul.",
      "Cu epoxidul făcut transparent se văd cadrul de cupru, cipul de siliciu pe suportul lui și 14 fire de aur, fiecare gros de circa 25 µm, de la cip la terminale.",
      "Pe cip, fiecare dintre cele 4 porți NAND este un mic grup de tranzistoare cu canal P și cu canal N între un traseu VDD și un traseu de masă, cu diode de protecție la fiecare intrare.",
      "Inversor, IN = 0: PMOS conduce și NMOS este blocat, deci ieșirea este trasă la VDD = 5 V și OUT = 1.",
      "Inversor, IN = 1: NMOS conduce și PMOS este blocat, deci ieșirea este trasă la 0 V și OUT = 0.",
      "NAND, A = 0 și B = 0: ambele PMOS în paralel conduc și ambele NMOS în serie sunt blocate, deci Y = 1.",
      "NAND, A = 0 și B = 1: PMOS-ul lui A leagă în continuare Y la VDD; NMOS-ul lui B conduce, dar NMOS-ul lui A întrerupe calea în serie, deci Y = 1.",
      "NAND, A = 1 și B = 0: acum PMOS-ul lui B trage Y în sus, iar NMOS-ul lui B întrerupe calea spre masă, deci Y = 1.",
      "NAND, A = 1 și B = 1: ambele NMOS în serie conduc și ambele PMOS sunt blocate, deci Y = 0; în toate cele 4 rânduri o rețea este blocată, deci nu trece curent de la VDD la masă.",
      "O secțiune prin cip: NMOS are sursa și drena n+ în substratul de tip p, PMOS are sursa și drena p+ într-o insulă n, iar fiecare poartă stă pe un oxid gros de la câțiva nm până la 100 nm.",
      "IN = 5 V: poarta pozitivă atrage electroni sub oxidul NMOS și formează un canal n de la sursă la drenă, deci ieșirea ajunge la 0 V, iar PMOS rămâne blocat.",
      "IN = 0 V: poarta PMOS este cu 5 V sub sursa lui, deci golurile se adună sub oxid și formează un canal p spre VDD, iar canalul NMOS dispare.",
    ],
  },
};

const ON = "#34d399";
const UP = "#f472b6";
const DOWN = "#22d3ee";
const DARK = "#0f172a";
const PIN_X = [190, 260, 330, 400, 470, 540, 610];

/**
 * A MOSFET drawn as a switch: gate plate at x, channel at x + 7, drain and source leads ending at (x + 30, y ± 32).
 * The channel is a solid green bar when the transistor conducts and a dashed line when it is off.
 */
function Mos({ x, y, p = false, on }: { x: number; y: number; p?: boolean; on: boolean }) {
  return (
    <g fill="none" strokeWidth={2}>
      <g stroke="currentColor">
        <line x1={p ? x - 30 : x - 30} y1={y} x2={p ? x - 10 : x} y2={y} />
        {p && <circle cx={x - 5} cy={y} r={4.5} />}
        <line x1={x} y1={y - 16} x2={x} y2={y + 16} strokeWidth={3} />
        <path d={`M${x + 7},${y - 14} L${x + 30},${y - 14} L${x + 30},${y - 32} M${x + 7},${y + 14} L${x + 30},${y + 14} L${x + 30},${y + 32}`} />
      </g>
      <line x1={x + 7} y1={y - 20} x2={x + 7} y2={y + 20} stroke={on ? ON : "currentColor"} strokeWidth={on ? 5 : 2.5} strokeDasharray={on ? undefined : "4 4"} opacity={on ? 1 : 0.55} />
    </g>
  );
}

export function CmosGateInsideAnimDiagram() {
  const x = useText(TXT);
  const steps: AnimStep[] = x.steps.map((label, i) => ({ label, ms: i < 3 ? 3200 : 3600 }));
  return (
    <AnimatedDiagram title={x.title} steps={steps} ariaLabel={x.aria} caption={x.caption}>
      {(s) => {
        const pkg = s <= 1;
        const inside = s === 1;
        const logic = s >= 3 && s <= 8;
        const cut = s >= 9;
        const invIn = s === 3 ? 0 : 1;
        const invOut = 1 - invIn;
        const rows: [number, number][] = [[0, 0], [0, 1], [1, 0], [1, 1]];
        const row = s >= 5 && s <= 8 ? s - 5 : 0;
        const [a, b] = rows[row];
        const y = a & b ? 0 : 1;
        const invActive = s === 3 || s === 4;
        const nandActive = s >= 5 && s <= 8;
        const nOn = s === 10;
        const pOn = s === 11;
        const lvl = (v: number) => (v ? UP : DOWN);
        const lvlT = (v: number) => (v ? "#db2777" : "#0891b2");
        return (
          <svg viewBox="0 0 800 360" className="mx-auto h-auto w-full max-w-4xl">
            {/* ---------- the package (steps 1 and 2) ---------- */}
            <g style={{ opacity: pkg ? 1 : 0, transform: pkg ? "scale(1)" : "scale(2.2)", transformOrigin: "50% 50%" }}>
              {PIN_X.map((px, i) => (
                <g key={i} fill="#cbd5e1" stroke="#64748b" strokeWidth={1}>
                  <rect x={px - 7} y={50} width={14} height={42} rx={2} />
                  <rect x={px - 11} y={80} width={22} height={12} rx={2} />
                  <rect x={px - 7} y={268} width={14} height={42} rx={2} />
                  <rect x={px - 11} y={268} width={22} height={12} rx={2} />
                </g>
              ))}
              <g fontSize={12} fill="currentColor" textAnchor="middle">
                {PIN_X.map((px, i) => (
                  <text key={`t${i}`} x={px} y={40}>{x.pinsTop[i]}</text>
                ))}
                {PIN_X.map((px, i) => (
                  <text key={`b${i}`} x={px} y={328}>{x.pinsBottom[i]}</text>
                ))}
              </g>
              <rect x={135} y={92} width={530} height={176} rx={6} fill="#1f2328" stroke="#475569" strokeWidth={2} opacity={inside ? 0.22 : 1} />
              <rect x={135} y={92} width={530} height={176} rx={6} fill="none" stroke="currentColor" strokeWidth={1.5} opacity={0.6} />
              <g opacity={inside ? 0 : 1}>
                <path d="M135,166 A14,14 0 0 1 135,194 Z" fill="#0b0f14" />
                <circle cx={160} cy={246} r={6} fill="#0b0f14" stroke="#475569" />
                <text x={400} y={190} textAnchor="middle" fontSize={26} fontWeight={700} fill="#e5e7eb" letterSpacing={2}>74HC00N</text>
              </g>

              <g opacity={inside ? 1 : 0}>
                <rect x={335} y={128} width={130} height={104} rx={3} fill="#c27c4a" opacity={0.85} />
                {PIN_X.map((px, i) => {
                  const tx = 400 + (px - 400) * 0.5;
                  return (
                    <g key={i} stroke="#c27c4a" strokeWidth={8} strokeLinecap="round" fill="none">
                      <path d={`M${px},92 L${px},102 L${tx},116`} />
                      <path d={`M${px},268 L${px},258 L${tx},244`} />
                    </g>
                  );
                })}
                <rect x={350} y={140} width={100} height={80} fill="#8b95a8" stroke="#475569" strokeWidth={1.5} />
                <g stroke="#fbbf24" strokeWidth={1.4} fill="none">
                  {PIN_X.map((px, i) => {
                    const tx = 400 + (px - 400) * 0.5;
                    const dx = 400 + (px - 400) * 0.22;
                    return (
                      <g key={i}>
                        <path d={`M${dx},146 Q${(dx + tx) / 2},120 ${tx},116`} />
                        <path d={`M${dx},214 Q${(dx + tx) / 2},240 ${tx},244`} />
                      </g>
                    );
                  })}
                </g>
                <g fill="#e2e8f0">
                  {PIN_X.map((px, i) => {
                    const dx = 400 + (px - 400) * 0.22;
                    return (
                      <g key={i}>
                        <rect x={dx - 3} y={143} width={6} height={6} />
                        <rect x={dx - 3} y={211} width={6} height={6} />
                      </g>
                    );
                  })}
                </g>
                <g stroke="currentColor" strokeWidth={1} fill="none" opacity={0.8}>
                  <path d="M123,112 L150,120" />
                  <path d="M123,250 L186,256" />
                  <path d="M677,150 L450,165" />
                  <path d="M677,215 L470,235" />
                </g>
                <g fontSize={13} fill="currentColor">
                  <text x={120} y={116} textAnchor="end">{x.epoxy}</text>
                  <text x={120} y={254} textAnchor="end">{x.frame}</text>
                  <text x={681} y={154}>{x.die}</text>
                  <text x={681} y={219}>{x.wire}</text>
                </g>
              </g>
            </g>

            {/* ---------- the die (step 3) ---------- */}
            <g style={{ opacity: s === 2 ? 1 : 0, transform: s < 2 ? "scale(0.2)" : "scale(1)", transformOrigin: "50% 50%" }}>
              <rect x={170} y={24} width={460} height={306} rx={4} fill="#8b95a8" stroke="currentColor" strokeWidth={2} />
              <g fill="#e2e8f0" opacity={0.9}>
                <rect x={190} y={66} width={420} height={8} />
                <rect x={190} y={280} width={420} height={8} />
              </g>
              {[
                [200, 90, "4"],
                [470, 90, "3"],
                [200, 190, "1"],
                [470, 190, "2"],
              ].map(([gx, gy, n]) => (
                <g key={n as string}>
                  <rect x={gx as number} y={gy as number} width={130} height={80} rx={4} fill="#e2e8f0" fillOpacity={0.35} stroke={n === "1" ? "#fbbf24" : DARK} strokeWidth={n === "1" ? 3 : 1.5} />
                  {[0, 1].map((k) => (
                    <g key={k}>
                      <rect x={(gx as number) + 14 + k * 56} y={(gy as number) + 26} width={44} height={16} rx={2} fill={UP} opacity={0.85} />
                      <rect x={(gx as number) + 14 + k * 56} y={(gy as number) + 52} width={44} height={16} rx={2} fill={DOWN} opacity={0.85} />
                    </g>
                  ))}
                  <text x={(gx as number) + 65} y={(gy as number) + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK}>
                    {x.gate} {n}
                  </text>
                </g>
              ))}
              <rect x={350} y={130} width={100} height={100} rx={4} fill="#fbbf24" fillOpacity={0.5} stroke={DARK} strokeWidth={1.5} />
              <text x={400} y={176} textAnchor="middle" fontSize={12} fontWeight={600} fill={DARK}>
                {x.protect[0]}
              </text>
              <text x={400} y={192} textAnchor="middle" fontSize={12} fontWeight={600} fill={DARK}>
                {x.protect[1]}
              </text>
              <g fill="#cbd5e1" stroke="#475569">
                {PIN_X.map((px, i) => (
                  <g key={i}>
                    <rect x={205 + i * 65 - 22} y={32} width={44} height={22} rx={2} />
                    <rect x={205 + i * 65 - 22} y={298} width={44} height={22} rx={2} />
                  </g>
                ))}
              </g>
              <g fontSize={12} fontWeight={600} fill={DARK} textAnchor="middle">
                {PIN_X.map((_, i) => (
                  <g key={i}>
                    <text x={205 + i * 65} y={48}>{x.pinsTop[i].split(" ")[1]}</text>
                    <text x={205 + i * 65} y={314}>{x.pinsBottom[i].split(" ")[1]}</text>
                  </g>
                ))}
                <text x={400} y={84}>VDD</text>
                <text x={400} y={277}>GND</text>
              </g>
            </g>

            {/* ---------- inverter and NAND (steps 4 to 9) ---------- */}
            <g style={{ opacity: logic ? 1 : 0 }}>
              <g fontSize={14} fontWeight={700} fill="currentColor" textAnchor="middle">
                <text x={160} y={30}>{x.inverter}</text>
                <text x={470} y={30}>{x.nand}</text>
              </g>

              {/* inverter */}
              <g opacity={invActive ? 1 : 0.35}>
                <path d={invOut ? "M170,60 L170,185 L235,185" : "M235,185 L170,185 L170,320"} fill="none" stroke={lvl(invOut)} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" opacity={0.3} />
                <g stroke="currentColor" strokeWidth={2.5}>
                  <line x1={110} y1={60} x2={230} y2={60} />
                  <line x1={110} y1={320} x2={230} y2={320} />
                </g>
                <g stroke="currentColor" strokeWidth={2} fill="none">
                  <path d="M170,60 L170,83 M170,147 L170,223 M170,287 L170,320 M170,185 L230,185" />
                  <path d="M70,185 L110,185 M110,115 L110,255" />
                </g>
                <Mos x={140} y={115} p on={invIn === 0} />
                <Mos x={140} y={255} on={invIn === 1} />
                <g fill="currentColor">
                  <circle cx={110} cy={185} r={3.5} />
                  <circle cx={170} cy={185} r={3.5} />
                </g>
                <circle cx={235} cy={185} r={5} style={{ fill: "var(--background)" }} stroke="currentColor" strokeWidth={2} />
                <g fontSize={12} fill="currentColor">
                  <text x={104} y={64} textAnchor="end">VDD</text>
                  <text x={104} y={324} textAnchor="end">GND</text>
                  <text x={180} y={112}>{x.pmos}</text>
                  <text x={180} y={252}>{x.nmos}</text>
                </g>
                <g fontSize={14} fontWeight={700}>
                  <text x={64} y={190} textAnchor="end" fill={lvlT(invIn)}>IN = {invIn}</text>
                  <text x={243} y={190} fill={lvlT(invOut)}>OUT = {invOut}</text>
                </g>
              </g>

              {/* NAND */}
              <g opacity={nandActive ? 1 : 0.35}>
                {y === 1 ? (
                  <g fill="none" stroke={UP} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" opacity={0.3}>
                    {a === 0 && <path d="M420,60 L420,165 L530,165" />}
                    {b === 0 && <path d="M530,60 L530,165" />}
                    <path d="M530,165 L590,165" />
                  </g>
                ) : (
                  <path d="M590,165 L475,165 L475,320" fill="none" stroke={DOWN} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" opacity={0.3} />
                )}
                <g stroke="currentColor" strokeWidth={2.5}>
                  <line x1={390} y1={60} x2={560} y2={60} />
                  <line x1={440} y1={320} x2={510} y2={320} />
                </g>
                <g stroke="currentColor" strokeWidth={2} fill="none">
                  <path d="M420,60 L420,83 M530,60 L530,83 M420,147 L420,165 L530,165 L530,147 M530,165 L585,165" />
                  <path d="M475,165 L475,178 M475,242 L475,248 M475,312 L475,320" />
                </g>
                <Mos x={390} y={115} p on={a === 0} />
                <Mos x={500} y={115} p on={b === 0} />
                <Mos x={445} y={210} on={a === 1} />
                <Mos x={445} y={280} on={b === 1} />
                <g fill="currentColor">
                  <circle cx={475} cy={165} r={3.5} />
                  <circle cx={530} cy={165} r={3.5} />
                </g>
                <circle cx={590} cy={165} r={5} style={{ fill: "var(--background)" }} stroke="currentColor" strokeWidth={2} />
                <g fontSize={12} fill="currentColor">
                  <text x={384} y={64} textAnchor="end">VDD</text>
                  <text x={434} y={324} textAnchor="end">GND</text>
                </g>
                <g fontSize={14} fontWeight={700} textAnchor="end">
                  <text x={356} y={120} fill={lvlT(a)}>A = {a}</text>
                  <text x={466} y={120} fill={lvlT(b)}>B = {b}</text>
                  <text x={411} y={215} fill={lvlT(a)}>A = {a}</text>
                  <text x={411} y={285} fill={lvlT(b)}>B = {b}</text>
                </g>
                <text x={598} y={170} fontSize={14} fontWeight={700} fill={lvlT(y)}>Y = {y}</text>
              </g>

              {/* truth table and legend */}
              <g opacity={nandActive ? 1 : 0.35}>
                <rect x={655} y={85 + row * 25} width={120} height={24} rx={4} fill="#fbbf24" opacity={nandActive ? 0.3 : 0} />
                <g fontSize={13} fill="currentColor" textAnchor="middle">
                  <text x={685} y={76} fontWeight={700}>A</text>
                  <text x={715} y={76} fontWeight={700}>B</text>
                  <text x={745} y={76} fontWeight={700}>Y</text>
                  {rows.map(([ra, rb], i) => (
                    <g key={i}>
                      <text x={685} y={102 + i * 25}>{ra}</text>
                      <text x={715} y={102 + i * 25}>{rb}</text>
                      <text x={745} y={102 + i * 25}>{ra & rb ? 0 : 1}</text>
                    </g>
                  ))}
                </g>
                <line x1={655} y1={82} x2={775} y2={82} stroke="currentColor" strokeWidth={1} opacity={0.5} />
              </g>
              <g fontSize={12} fill="currentColor">
                <line x1={655} y1={230} x2={655} y2={256} stroke={ON} strokeWidth={5} />
                <text x={668} y={248}>{x.on}</text>
                <line x1={655} y1={270} x2={655} y2={296} stroke="currentColor" strokeWidth={2.5} strokeDasharray="4 4" opacity={0.55} />
                <text x={668} y={288}>{x.off}</text>
              </g>
            </g>

            {/* ---------- cross-section (steps 10 to 12) ---------- */}
            <g style={{ opacity: cut ? 1 : 0 }}>
              <g fontSize={14} fontWeight={700} fill="currentColor" textAnchor="middle">
                <text x={210} y={40}>{x.nmos}</text>
                <text x={590} y={40}>{x.pmos}</text>
              </g>
              {/* substrate, well, isolation */}
              <rect x={40} y={200} width={720} height={135} fill="#f9a8d4" opacity={0.55} />
              <rect x={430} y={200} width={310} height={100} fill="#93c5fd" />
              <rect x={355} y={200} width={60} height={30} fill="#a5f3fc" stroke={DARK} strokeWidth={1} />
              {/* source and drain regions */}
              <g stroke={DARK} strokeWidth={1}>
                <rect x={95} y={200} width={70} height={30} rx={6} fill="#22d3ee" />
                <rect x={255} y={200} width={70} height={30} rx={6} fill="#22d3ee" />
                <rect x={475} y={200} width={70} height={30} rx={6} fill="#f472b6" />
                <rect x={635} y={200} width={70} height={30} rx={6} fill="#f472b6" />
              </g>
              {/* channels */}
              <rect x={165} y={200} width={90} height={8} fill="#2563eb" opacity={nOn ? 0.9 : 0} />
              <g fill="#1e3a8a" opacity={nOn ? 1 : 0}>
                {Array.from({ length: 8 }, (_, i) => (
                  <circle key={i} cx={171 + i * 11} cy={204} r={3} />
                ))}
              </g>
              <rect x={545} y={200} width={90} height={8} fill="#be185d" opacity={pOn ? 0.9 : 0} />
              <g fill="none" stroke="#831843" strokeWidth={1.5} opacity={pOn ? 1 : 0}>
                {Array.from({ length: 8 }, (_, i) => (
                  <circle key={i} cx={551 + i * 11} cy={204} r={3} />
                ))}
              </g>
              {/* gate stacks */}
              <g stroke={DARK} strokeWidth={1}>
                <rect x={160} y={192} width={100} height={8} fill="#a5f3fc" />
                <rect x={160} y={158} width={100} height={34} fill="#8b95a8" />
                <rect x={540} y={192} width={100} height={8} fill="#a5f3fc" />
                <rect x={540} y={158} width={100} height={34} fill="#8b95a8" />
              </g>
              {/* metal contacts */}
              <g fill="#c27c4a" stroke={DARK} strokeWidth={1}>
                <rect x={120} y={120} width={20} height={80} />
                <rect x={280} y={120} width={20} height={80} />
                <rect x={200} y={120} width={20} height={38} />
                <rect x={500} y={120} width={20} height={80} />
                <rect x={660} y={120} width={20} height={80} />
                <rect x={580} y={120} width={20} height={38} />
              </g>
              <g fontSize={12} fill={DARK} textAnchor="middle" fontWeight={600}>
                <text x={130} y={222}>n+</text>
                <text x={290} y={222}>n+</text>
                <text x={510} y={222}>p+</text>
                <text x={670} y={222}>p+</text>
                <text x={210} y={180}>{x.poly}</text>
                <text x={590} y={180}>{x.poly}</text>
                <text x={385} y={220}>{x.sti}</text>
                <text x={590} y={285}>{x.well}</text>
                <text x={210} y={318}>{x.sub}</text>
              </g>
              <g fontSize={12} fill="currentColor">
                <text x={130} y={110} textAnchor="middle">S = GND</text>
                <text x={280} y={110}>D = OUT</text>
                <text x={510} y={110} textAnchor="middle">S = VDD</text>
                <text x={660} y={110}>D = OUT</text>
              </g>
              <g fontSize={13} fontWeight={700} textAnchor="middle">
                <text x={210} y={95} fill={nOn ? "#db2777" : pOn ? "#0891b2" : "currentColor"}>G = IN{nOn ? " = 5 V" : pOn ? " = 0 V" : ""}</text>
                <text x={590} y={95} fill={nOn ? "#db2777" : pOn ? "#0891b2" : "currentColor"}>G = IN{nOn ? " = 5 V" : pOn ? " = 0 V" : ""}</text>
              </g>
              <path d="M268,74 L268,182 L257,196" fill="none" stroke="currentColor" strokeWidth={1} opacity={0.8} />
              <text x={268} y={68} textAnchor="middle" fontSize={12} fill="currentColor">{x.oxide}</text>
              {/* gate charge and carrier labels */}
              <text x={210} y={154} textAnchor="middle" fontSize={14} fontWeight={700} fill="#d97706" opacity={nOn ? 1 : 0}>+ + + +</text>
              <text x={210} y={250} textAnchor="middle" fontSize={12} fontWeight={700} fill="#1e3a8a" opacity={nOn ? 1 : 0}>{x.electrons}</text>
              <text x={590} y={250} textAnchor="middle" fontSize={12} fontWeight={700} fill="#831843" opacity={pOn ? 1 : 0}>{x.holes}</text>
            </g>
          </svg>
        );
      }}
    </AnimatedDiagram>
  );
}
