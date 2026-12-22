"use client";

import { useContext } from "react";
import { AnimatedDiagram, type AnimStep } from "./anim/AnimatedDiagram";
import { useText } from "@/i18n/client";
import { PlayingContext, pathLength, pointAt, usePhases, type Pt } from "../circuit/flow";

const TXT = {
  en: {
    title: "Inside a microcontroller: the ATmega328P runs a program",
    caption: "A simplified block diagram of the ATmega328P of the Arduino Uno. Flash addresses count 16-bit words.",
    aria: "Animation that opens an ATmega328P in a DIP-28 case and shows its die as blocks: the CPU core with program counter, decoder, registers and ALU, 32 KB of Flash, 2 KB of SRAM, 1 KB of EEPROM, a 16 MHz clock, Timer0, port B, the ADC and the serial ports, joined by an 8-bit data bus. The program counter points to the instruction sbi PORTB, 5 in Flash; it is fetched, decoded and executed, bit 5 of PORTB becomes 1 and an LED on pin D13 lights. Then Timer0 counts to 255, overflows every 1.024 ms and raises an interrupt that saves the program counter on the stack. Last, the ADC reads 2.5 V from a sensor as 512, the value travels to the CPU registers in two bytes, and the UART sends it to a computer at 9600 baud.",
    pkg: ["ATmega328P in a DIP-28 case", "28 pins, 2.54 mm apart", "8-bit AVR core, 16 MHz on the Uno", "32 KB Flash, 2 KB SRAM, 1 KB EEPROM"],
    flash: ["Flash 32 KB", "the program"],
    cpu: "CPU core",
    pc: "PC",
    decoder: "decoder",
    regs: "registers",
    regBits: "32 × 8 bit",
    clock: ["Clock 16 MHz", "crystal, 62.5 ns per cycle"],
    sram: ["SRAM", "2 KB", "variables"],
    stack: "stack",
    eeprom: ["EEPROM", "1 KB", "settings"],
    timer: ["Timer0", "250 kHz"],
    overflow: "overflow",
    bus: "data bus, 8 bit",
    adc: ["ADC 10 bit", "0 to 1023"],
    serial: ["UART, SPI, I2C", "serial ports"],
    pin: "PB5 = D13",
    outside: "outside the chip",
    sensor: "sensor at 2.5 V on A0",
    tx: "TX to the computer",
    steps: [
      "An ATmega328P as you buy it: a DIP-28 case with 28 pins 2.54 mm apart, the chip of the Arduino Uno.",
      "Inside, one silicon die holds the CPU core, 32 KB of Flash, 2 KB of SRAM, 1 KB of EEPROM, a 16 MHz clock and the peripherals, joined by an 8-bit data bus.",
      "The program counter (PC) holds 0x0040, the Flash address of the next instruction: sbi PORTB, 5.",
      "Fetch: the 16-bit instruction travels over the program bus into the CPU; at 16 MHz one clock cycle lasts 62.5 ns.",
      "Decode: the decoder recognises an instruction that sets bit 5 of I/O register 0x05, which is PORTB.",
      "Execute: the CPU reads PORTB, the ALU computes 00000000 OR 00100000 = 00100000, and the result goes back over the data bus to PORTB.",
      "Bit 5 of PORTB drives pin PB5 (D13 on the Uno) to 5 V, the LED lights with about 13 mA, and the PC moves on to 0x0041.",
      "Meanwhile Timer0 counts the 16 MHz clock divided by 64, 250 000 counts per second, from 0 up to 255.",
      "After 256 counts, every 1.024 ms, Timer0 overflows and raises an interrupt: the CPU saves the PC on the stack in SRAM and jumps to the vector at 0x0020.",
      "A sensor puts 2.5 V on pin A0, and in about 100 µs the 10-bit ADC compares it with the 5 V reference: 2.5 / 5 × 1024 = 512.",
      "The result 512 is 0x0200: it crosses the 8-bit data bus as two bytes, 0x00 and 0x02, into registers R24 and R25.",
      "The UART sends the characters '5', '1' and '2' to the computer at 9600 baud, 10 bits each, about 3.1 ms in all.",
    ],
  },
  ro: {
    title: "În interiorul unui microcontroler: ATmega328P rulează un program",
    caption: "Schema bloc simplificată a lui ATmega328P de pe Arduino Uno. Adresele din Flash numără cuvinte de 16 biți.",
    aria: "Animație care deschide un ATmega328P în capsulă DIP-28 și arată cipul lui ca blocuri: nucleul CPU cu numărătorul de program, decodorul, registrele și ALU, 32 KB de Flash, 2 KB de SRAM, 1 KB de EEPROM, un ceas de 16 MHz, Timer0, portul B, convertorul ADC și porturile seriale, legate printr-o magistrală de date de 8 biți. Numărătorul de program arată spre instrucțiunea sbi PORTB, 5 din Flash; ea este extrasă, decodificată și executată, bitul 5 din PORTB devine 1 și un LED pe pinul D13 se aprinde. Apoi Timer0 numără până la 255, depășește la fiecare 1,024 ms și cere o întrerupere care salvează numărătorul de program pe stivă. La final, ADC-ul citește 2,5 V de la un senzor ca 512, valoarea ajunge în registrele CPU în doi octeți, iar UART o trimite unui calculator la 9600 baud.",
    pkg: ["ATmega328P în capsulă DIP-28", "28 de pini, la 2,54 mm unul de altul", "nucleu AVR de 8 biți, 16 MHz pe Uno", "32 KB Flash, 2 KB SRAM, 1 KB EEPROM"],
    flash: ["Flash 32 KB", "programul"],
    cpu: "nucleul CPU",
    pc: "PC",
    decoder: "decodor",
    regs: "registre",
    regBits: "32 × 8 biți",
    clock: ["Ceas 16 MHz", "cuarț, 62,5 ns pe ciclu"],
    sram: ["SRAM", "2 KB", "variabile"],
    stack: "stivă",
    eeprom: ["EEPROM", "1 KB", "setări"],
    timer: ["Timer0", "250 kHz"],
    overflow: "depășire",
    bus: "magistrală de date, 8 biți",
    adc: ["ADC 10 biți", "0 … 1023"],
    serial: ["UART, SPI, I2C", "porturi seriale"],
    pin: "PB5 = D13",
    outside: "în afara cipului",
    sensor: "senzor 2,5 V pe A0",
    tx: "TX spre calculator",
    steps: [
      "Un ATmega328P așa cum îl cumperi: o capsulă DIP-28 cu 28 de pini la 2,54 mm unul de altul, cipul de pe Arduino Uno.",
      "În interior, un singur cip de siliciu conține nucleul CPU, 32 KB de Flash, 2 KB de SRAM, 1 KB de EEPROM, un ceas de 16 MHz și perifericele, legate printr-o magistrală de date de 8 biți.",
      "Numărătorul de program (PC) conține 0x0040, adresa din Flash a instrucțiunii următoare: sbi PORTB, 5.",
      "Extragerea: instrucțiunea de 16 biți trece pe magistrala de program în CPU; la 16 MHz un ciclu de ceas durează 62,5 ns.",
      "Decodificarea: decodorul recunoaște o instrucțiune care pune pe 1 bitul 5 din registrul I/O 0x05, adică PORTB.",
      "Execuția: CPU citește PORTB, ALU calculează 00000000 OR 00100000 = 00100000, iar rezultatul se întoarce pe magistrala de date în PORTB.",
      "Bitul 5 din PORTB duce pinul PB5 (D13 pe Uno) la 5 V, LED-ul se aprinde cu circa 13 mA, iar PC trece la 0x0041.",
      "Între timp Timer0 numără ceasul de 16 MHz împărțit la 64, adică 250 000 de impulsuri pe secundă, de la 0 până la 255.",
      "După 256 de impulsuri, la fiecare 1,024 ms, Timer0 depășește și cere o întrerupere: CPU salvează PC pe stiva din SRAM și sare la vectorul de la 0x0020.",
      "Un senzor pune 2,5 V pe pinul A0, iar în circa 100 µs ADC-ul de 10 biți îl compară cu referința de 5 V: 2,5 / 5 × 1024 = 512.",
      "Rezultatul 512 este 0x0200: trece pe magistrala de date de 8 biți în doi octeți, 0x00 și 0x02, în registrele R24 și R25.",
      "UART trimite caracterele '5', '1' și '2' spre calculator la 9600 baud, câte 10 biți fiecare, în total circa 3,1 ms.",
    ],
  },
};

const VIOLET = "#7c5cff";
const CYAN = "#22d3ee";
const PINK = "#f472b6";
const AMBER = "#fbbf24";
const GREEN = "#34d399";
const SI = "#8b95a8";
const LEG = "#c0c4cc";
const RED = "#ef4444";
const INK = "#0b1020";
const MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

/** Charges moving along lanes; they follow the diagram's Play and Pause. */
function Stream({ lanes, speed, color, spacing = 20, r = 3.2 }: { lanes: readonly (readonly Pt[])[]; speed: number; color: string; spacing?: number; r?: number }) {
  const playing = useContext(PlayingContext) ?? false;
  const phases = usePhases(
    lanes.map(() => speed),
    playing,
  );
  return (
    <g aria-hidden pointerEvents="none">
      {lanes.map((pts, li) => {
        const total = pathLength(pts);
        const n = Math.max(1, Math.floor(total / spacing));
        const gap = total / n;
        return Array.from({ length: n }, (_, i) => {
          const [x, y] = pointAt(pts, (phases[li] ?? 0) + i * gap);
          return <circle key={`${li}-${i}`} cx={x} cy={y} r={r} fill={color} stroke="#1f2937" strokeWidth={0.8} />;
        });
      })}
    </g>
  );
}

/** One block of the die: a coloured box with a bold title and up to two more lines. */
function Block({ x, y, w, h, color, lines, on }: { x: number; y: number; w: number; h: number; color: string; lines: readonly string[]; on: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={6} fill={color} fillOpacity={on ? 0.3 : 0.1} stroke={color} strokeWidth={on ? 2.6 : 1.2} />
      {lines.map((t, i) => (
        <text key={i} x={x + 8} y={y + 19 + i * 17} fontSize={i === 0 ? 13 : 12} fontWeight={i === 0 ? 700 : 400} fill="currentColor" opacity={i === 0 ? 1 : 0.8}>
          {t}
        </text>
      ))}
    </g>
  );
}

/** A value that travels between blocks: it glides from one step's position to the next. */
function Token({ at, w, text, color, on, light = false }: { at: Pt; w: number; text: string; color: string; on: boolean; light?: boolean }) {
  return (
    <g opacity={on ? 1 : 0} style={{ transform: `translate(${at[0]}px, ${at[1]}px)` }}>
      <rect x={0} y={0} width={w} height={22} rx={4} fill={color} stroke={INK} strokeOpacity={0.45} />
      <text x={w / 2} y={15} fontSize={12} fontFamily={MONO} fontWeight={700} textAnchor="middle" fill={light ? "#ffffff" : INK}>
        {text}
      </text>
    </g>
  );
}

const FLASH_ROWS: [string, string][] = [
  ["003F", "sbi DDRB, 5"],
  ["0040", "sbi PORTB, 5"],
  ["0041", "rcall wait"],
  ["0042", "cbi PORTB, 5"],
];

// Square wave of the clock: 13 periods of 20 units.
const WAVE = Array.from({ length: 13 }, (_, k) => `L${518 + 20 * k},76 L${528 + 20 * k},76 L${528 + 20 * k},90 L${538 + 20 * k},90`).join(" ");

const STUBS_TOP = [371, 554, 652, 751];
const STUBS_BOTTOM = [371, 573, 721];

const LED_LANE: Pt[] = [
  [236, 354],
  [64, 354],
];
const TX_LANE: Pt[] = [
  [721, 362],
  [721, 398],
];

export function McuInsideAnimDiagram() {
  const x = useText(TXT);
  const steps: AnimStep[] = x.steps.map((label, i) => ({ label, ms: i < 2 ? 3400 : 3800 }));
  return (
    <AnimatedDiagram title={x.title} steps={steps} ariaLabel={x.aria} caption={x.caption}>
      {(s) => {
        const pcValue = s < 2 ? "0x003F" : s <= 5 ? "0x0040" : s === 8 ? "0x0020" : "0x0041";
        const decoded = s === 4 || s === 5 ? "PORTB.5 = 1" : s === 8 ? "IRQ → 0x0020" : "";
        const ledOn = s >= 6;
        const busOn = s === 5 || s === 8 || s === 10 || s === 11;
        const cpuOn = [2, 3, 4, 5, 8, 10, 11].includes(s);
        const bits = [0, 0, ledOn ? 1 : 0, 0, 0, 0, 0, 0];
        return (
          <svg viewBox="0 0 820 400" className="mx-auto h-auto w-full max-w-4xl">
            {/* the chip as you buy it */}
            <g opacity={s === 0 ? 1 : 0} style={{ transform: s === 0 ? "none" : "scale(1.8)", transformOrigin: "center" }}>
              {Array.from({ length: 14 }, (_, i) => (
                <g key={i}>
                  <rect x={52 + i * 26} y={122} width={10} height={18} fill={i === 9 ? GREEN : i === 5 ? CYAN : LEG} stroke="currentColor" strokeOpacity={0.4} />
                  <rect x={52 + i * 26} y={240} width={10} height={18} fill={LEG} stroke="currentColor" strokeOpacity={0.4} />
                </g>
              ))}
              <rect x={40} y={140} width={380} height={100} rx={4} fill="#1f2937" stroke="currentColor" strokeOpacity={0.55} strokeWidth={1.5} />
              <path d="M40,180 A10,10 0 0 1 40,200" fill="none" stroke="#9ca3af" strokeWidth={1.5} />
              <circle cx={62} cy={224} r={5} fill="none" stroke="#9ca3af" />
              <text x={230} y={192} fill="#e5e7eb" fontSize={20} fontWeight={700} textAnchor="middle">
                ATMEGA328P
              </text>
              <text x={230} y={216} fill="#9ca3af" fontSize={13} textAnchor="middle">
                DIP-28
              </text>
              <g fontSize={12} fill="currentColor" textAnchor="middle">
                <text x={57} y={274}>1</text>
                <text x={395} y={274}>14</text>
                <text x={395} y={114}>15</text>
                <text x={57} y={114}>28</text>
                <text x={291} y={98} fontWeight={700}>
                  PB5
                </text>
                <text x={187} y={98} fontWeight={700}>
                  A0
                </text>
              </g>
            </g>
            <g fontSize={15} fill="currentColor" opacity={s === 0 ? 1 : 0}>
              {x.pkg.map((t, i) => (
                <text key={t} x={460} y={150 + i * 30} fontWeight={i === 0 ? 700 : 400}>
                  {t}
                </text>
              ))}
            </g>

            {/* the die as blocks; it grows out of the case */}
            <g opacity={s === 0 ? 0 : 1} style={{ transform: s === 0 ? "translate(-180px, -14px) scale(0.12)" : "none", transformOrigin: "center" }}>
              <path d="M12,12 H808 V368 H236 V238 H12 Z" fill={SI} fillOpacity={0.1} stroke="currentColor" strokeOpacity={0.35} strokeWidth={1.5} />

              {/* Flash with four instructions */}
              <Block x={24} y={24} w={196} h={206} color={CYAN} lines={x.flash} on={s === 2 || s === 3} />
              {FLASH_ROWS.map(([addr, ins], k) => (
                <g key={addr}>
                  <rect
                    x={32}
                    y={66 + k * 38}
                    width={180}
                    height={28}
                    rx={3}
                    fill="currentColor"
                    fillOpacity={0.06}
                    stroke={k === 1 && s >= 2 && s <= 3 ? VIOLET : "currentColor"}
                    strokeOpacity={k === 1 && s >= 2 && s <= 3 ? 1 : 0.3}
                    strokeWidth={k === 1 && s >= 2 && s <= 3 ? 2 : 1}
                  />
                  <text x={40} y={85 + k * 38} fontSize={12} fontFamily={MONO} fill="currentColor" opacity={0.65}>
                    {addr}
                  </text>
                  <text x={84} y={85 + k * 38} fontSize={12} fontFamily={MONO} fill="currentColor">
                    {ins}
                  </text>
                </g>
              ))}

              {/* program bus from Flash to the CPU */}
              <rect x={220} y={110} width={28} height={10} fill={CYAN} fillOpacity={s === 3 ? 0.95 : 0.35} />

              {/* CPU core */}
              <Block x={248} y={24} w={246} h={206} color={VIOLET} lines={[x.cpu]} on={cpuOn} />
              <rect x={258} y={56} width={104} height={44} rx={3} fill="currentColor" fillOpacity={0.06} stroke={s === 2 || s === 6 || s === 8 ? VIOLET : "currentColor"} strokeOpacity={0.6} strokeWidth={s === 2 || s === 6 || s === 8 ? 2 : 1} />
              <text x={266} y={72} fontSize={12} fill="currentColor" opacity={0.75}>
                {x.pc}
              </text>
              <text x={266} y={92} fontSize={14} fontWeight={700} fontFamily={MONO} fill="currentColor">
                {pcValue}
              </text>
              <rect x={378} y={56} width={106} height={44} rx={3} fill="currentColor" fillOpacity={0.06} stroke={s === 4 ? VIOLET : "currentColor"} strokeOpacity={0.6} strokeWidth={s === 4 ? 2 : 1} />
              <text x={386} y={70} fontSize={12} fill="currentColor" opacity={0.75}>
                {x.decoder}
              </text>
              <text x={386} y={92} fontSize={12} fontFamily={MONO} fill="currentColor" opacity={decoded ? 1 : 0}>
                {decoded}
              </text>
              <rect x={258} y={112} width={104} height={108} rx={3} fill="currentColor" fillOpacity={0.06} stroke={s === 10 ? VIOLET : "currentColor"} strokeOpacity={0.6} strokeWidth={s === 10 ? 2 : 1} />
              <text x={266} y={128} fontSize={12} fill="currentColor" opacity={0.75}>
                {x.regs}
              </text>
              <text x={266} y={148} fontSize={12} fontFamily={MONO} fill="currentColor">
                R0 … R31
              </text>
              <text x={266} y={166} fontSize={12} fill="currentColor" opacity={0.75}>
                {x.regBits}
              </text>
              <g fontSize={12} fontFamily={MONO} fill="currentColor" opacity={s >= 10 ? 1 : 0}>
                <text x={266} y={192}>R24 = 0x00</text>
                <text x={266} y={210}>R25 = 0x02</text>
              </g>
              <path d="M378,112 L484,112 L472,220 L390,220 Z" fill={VIOLET} fillOpacity={s === 5 ? 0.35 : 0.12} stroke={VIOLET} strokeWidth={s === 5 ? 2.4 : 1.2} />
              <text x={431} y={132} fontSize={13} fontWeight={700} fill="currentColor" textAnchor="middle">
                ALU
              </text>
              <g fontSize={12} fontFamily={MONO} fill="currentColor" textAnchor="middle" opacity={s === 5 ? 1 : 0}>
                <text x={431} y={156}>00000000</text>
                <text x={431} y={174}>OR 00100000</text>
                <text x={431} y={194} fontWeight={700}>
                  = 00100000
                </text>
              </g>

              {/* clock */}
              <Block x={510} y={24} w={286} h={74} color={PINK} lines={x.clock} on={s === 7} />
              <path d={`M518,90 ${WAVE}`} fill="none" stroke={PINK} strokeWidth={1.6} />

              {/* SRAM, EEPROM and Timer0 above the bus */}
              <Block x={510} y={110} w={88} h={120} color={GREEN} lines={x.sram} on={s === 8} />
              <rect x={516} y={176} width={76} height={48} rx={3} fill="none" stroke="currentColor" strokeOpacity={0.45} strokeDasharray="4 3" opacity={s === 8 ? 1 : 0} />
              <text x={522} y={192} fontSize={12} fill="currentColor" opacity={s === 8 ? 0.8 : 0}>
                {x.stack}
              </text>
              <Block x={608} y={110} w={88} h={120} color={AMBER} lines={x.eeprom} on={false} />
              <Block x={706} y={110} w={90} h={120} color={PINK} lines={x.timer} on={s === 7 || s === 8} />
              <text x={714} y={168} fontSize={12} fontFamily={MONO} fill="currentColor" opacity={0.7}>
                TCNT0
              </text>
              <text x={714} y={188} fontSize={14} fontWeight={700} fontFamily={MONO} fill="currentColor">
                {s === 7 ? "255" : s === 8 ? "0" : "…"}
              </text>
              <rect x={714} y={196} width={74} height={10} rx={2} fill="currentColor" fillOpacity={0.12} />
              <rect x={714} y={196} width={74} height={10} rx={2} fill={PINK} style={{ transform: `scaleX(${s === 7 ? 1 : 0.02})`, transformOrigin: "left" }} />
              <text x={714} y={222} fontSize={12} fontWeight={700} fill={PINK} opacity={s === 8 ? 1 : 0}>
                {x.overflow}
              </text>

              {/* interrupt request from Timer0 to the CPU */}
              <g opacity={s === 8 ? 1 : 0} stroke={PINK} strokeWidth={2.2} fill="none">
                <path d="M751,110 V104 H500" />
                <path d="M502,99 L494,104 L502,109 Z" fill={PINK} stroke="none" />
              </g>

              {/* data bus and the stubs that join the blocks to it */}
              <g stroke="currentColor" strokeOpacity={0.45} strokeWidth={3}>
                {STUBS_TOP.map((sx) => (
                  <line key={sx} x1={sx} y1={230} x2={sx} y2={238} />
                ))}
                {STUBS_BOTTOM.map((sx) => (
                  <line key={sx} x1={sx} y1={250} x2={sx} y2={280} />
                ))}
              </g>
              <rect x={248} y={238} width={548} height={12} rx={3} fill={busOn ? AMBER : "currentColor"} fillOpacity={busOn ? 0.75 : 0.22} />
              <text x={386} y={270} fontSize={12} fill="currentColor" opacity={0.75}>
                {x.bus}
              </text>

              {/* port B with its eight bits */}
              <Block x={248} y={280} w={246} h={80} color={GREEN} lines={["PORTB"]} on={s === 5 || s === 6} />
              <text x={310} y={299} fontSize={12} fontFamily={MONO} fill="currentColor" opacity={0.7}>
                0x25
              </text>
              {bits.map((b, i) => (
                <g key={i}>
                  <text x={281 + i * 26} y={318} fontSize={12} fill="currentColor" opacity={0.6} textAnchor="middle">
                    {7 - i}
                  </text>
                  <rect x={270 + i * 26} y={322} width={22} height={24} rx={2} fill={i === 2 ? GREEN : "currentColor"} fillOpacity={b ? 0.85 : 0.08} stroke="currentColor" strokeOpacity={0.4} />
                  <text x={281 + i * 26} y={339} fontSize={13} fontFamily={MONO} fontWeight={700} fill="currentColor" textAnchor="middle">
                    {b}
                  </text>
                </g>
              ))}

              {/* the LED outside the chip, on pin PB5 */}
              <text x={24} y={262} fontSize={12} fill="currentColor" opacity={0.6}>
                {x.outside}
              </text>
              <rect x={230} y={348} width={12} height={12} fill={LEG} stroke="currentColor" strokeOpacity={0.5} />
              <line x1={248} y1={354} x2={242} y2={354} stroke="currentColor" strokeWidth={1.6} />
              <g stroke="currentColor" strokeWidth={1.6} fill="none">
                <line x1={230} y1={354} x2={196} y2={354} />
                <rect x={160} y={347} width={36} height={14} fill="none" />
                <line x1={160} y1={354} x2={130} y2={354} />
                <path d="M130,344 L130,364 L112,354 Z" fill={ledOn ? RED : "none"} />
                <line x1={112} y1={344} x2={112} y2={364} />
                <line x1={112} y1={354} x2={64} y2={354} />
                <line x1={64} y1={354} x2={64} y2={368} />
                <line x1={54} y1={368} x2={74} y2={368} />
                <line x1={58} y1={373} x2={70} y2={373} />
                <line x1={62} y1={378} x2={66} y2={378} />
              </g>
              <circle cx={121} cy={354} r={20} fill={RED} opacity={ledOn ? 0.3 : 0} />
              <g fontSize={12} fill="currentColor">
                <text x={150} y={336}>{x.pin}</text>
                <text x={121} y={336} textAnchor="middle">
                  LED
                </text>
                <text x={178} y={380} textAnchor="middle">
                  220 Ω
                </text>
              </g>

              {/* ADC with the sensor input */}
              <Block x={510} y={280} w={126} h={80} color={CYAN} lines={x.adc} on={s === 9 || s === 10} />
              <text x={518} y={346} fontSize={14} fontWeight={700} fontFamily={MONO} fill="currentColor" opacity={s >= 9 ? 1 : 0}>
                512
              </text>
              <rect x={556} y={336} width={72} height={10} rx={2} fill="currentColor" fillOpacity={0.12} />
              <rect x={556} y={336} width={72} height={10} rx={2} fill={CYAN} style={{ transform: `scaleX(${s >= 9 ? 0.5 : 0.02})`, transformOrigin: "left" }} />
              <rect x={567} y={362} width={12} height={12} fill={LEG} stroke="currentColor" strokeOpacity={0.5} />
              <g opacity={s >= 9 ? 1 : 0}>
                <line x1={573} y1={398} x2={573} y2={378} stroke={CYAN} strokeWidth={2} />
                <path d="M568,382 L573,374 L578,382 Z" fill={CYAN} />
                <text x={563} y={394} fontSize={12} fill="currentColor" textAnchor="end">
                  {x.sensor}
                </text>
              </g>

              {/* serial ports */}
              <Block x={646} y={280} w={150} h={80} color={VIOLET} lines={x.serial} on={s === 11} />
              <g fontSize={12} fontFamily={MONO} fill="currentColor" opacity={s === 11 ? 1 : 0}>
                <text x={654} y={338}>&apos;5&apos; &apos;1&apos; &apos;2&apos;</text>
                <text x={654} y={354}>9600 baud</text>
              </g>
              <rect x={715} y={362} width={12} height={12} fill={LEG} stroke="currentColor" strokeOpacity={0.5} />
              <text x={709} y={394} fontSize={12} fill="currentColor" textAnchor="end" opacity={s === 11 ? 1 : 0}>
                {x.tx}
              </text>
            </g>

            {/* moving charges and values, drawn over the die */}
            <g opacity={ledOn ? 1 : 0}>
              <Stream lanes={[LED_LANE]} speed={45} color={AMBER} spacing={22} />
            </g>
            <g opacity={s === 11 ? 1 : 0}>
              <Stream lanes={[TX_LANE]} speed={30} color={VIOLET} spacing={12} r={2.6} />
            </g>
            <Token at={s <= 2 ? [76, 107] : [379, 76]} w={104} text="sbi PORTB, 5" color={VIOLET} light on={s === 2 || s === 3} />
            <Token at={s <= 4 ? [407, 184] : [430, 284]} w={48} text="0x20" color={GREEN} on={s === 5} />
            <Token at={s <= 7 ? [270, 76] : [518, 198]} w={72} text="0x0041" color={GREEN} on={s === 8} />
            <Token at={s <= 9 ? [530, 318] : [270, 132]} w={84} text="0x02 0x00" color={CYAN} on={s === 10} />
            <Token at={s <= 10 ? [290, 186] : [742, 318]} w={48} text="512" color={VIOLET} light on={s === 11} />
          </svg>
        );
      }}
    </AnimatedDiagram>
  );
}
