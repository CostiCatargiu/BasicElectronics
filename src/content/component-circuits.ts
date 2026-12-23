import type { L10n } from "@/i18n/config";
import type { ExampleId } from "@/components/circuit/examples";

/**
 * For each component card: its terminals, named as on the drawing in ComponentPinout.tsx, and one simple circuit
 * that uses it, drawn in ComponentCircuit.tsx. The numbers in the text match the values on the drawing.
 * Plain text, as in component-overview: "I_C" is a subscript, Unicode for symbols, no LaTeX.
 */
export type ComponentCircuit = {
  /** `id` is the letter on the drawing. The order gives the colours. */
  terminals: { id: string; name: L10n; role: L10n }[];
  /** How to find the terminals on the real part. */
  note?: L10n;
  circuit: { title: L10n; text: L10n; example?: ExampleId };
};

const t = (id: string, en: string, enRole: string, ro: string, roRole: string) => ({ id, name: { en, ro }, role: { en: enRole, ro: roRole } });

export const componentCircuits: Record<string, ComponentCircuit> = {
  resistor: {
    terminals: [
      t("1", "Terminal 1", "either end; a resistor has no polarity", "Terminalul 1", "oricare dintre capete; rezistorul nu are polaritate"),
      t("2", "Terminal 2", "the other end", "Terminalul 2", "celălalt capăt"),
    ],
    note: { en: "The coloured bands give the value, not a direction of mounting.", ro: "Inelele colorate indică valoarea, nu un sens de montare." },
    circuit: {
      title: { en: "Setting the current of an LED", ro: "Limitarea curentului printr-un LED" },
      text: {
        en: "The red LED keeps about 2 V, so the resistor has the remaining 7 V across it. The current is I = 7 V / 680 Ω ≈ 10 mA. Without the resistor, nothing would limit the current and the LED would burn.",
        ro: "Pe LED-ul roșu cad circa 2 V, iar pe rezistor restul de 7 V. Curentul este I = 7 V / 680 Ω ≈ 10 mA. Fără rezistor, curentul nu ar fi limitat de nimic și LED-ul s-ar arde.",
      },
      example: "led",
    },
  },
  potentiometer: {
    terminals: [
      t("1", "End 1", "one end of the track", "Capătul 1", "un capăt al pistei"),
      t("2", "Wiper", "the moving contact, usually the middle terminal", "Cursorul", "contactul mobil, de obicei terminalul din mijloc"),
      t("3", "End 3", "the other end of the track", "Capătul 3", "celălalt capăt al pistei"),
    ],
    note: { en: "Swapping the two ends reverses the direction of the adjustment.", ro: "Dacă se inversează cele două capete, reglajul funcționează în sens invers." },
    circuit: {
      title: { en: "An adjustable voltage", ro: "Tensiune reglabilă" },
      text: {
        en: "The track sits across the 5 V supply and takes 0.5 mA. With the wiper in the middle, V_out = 0.5 × 5 V = 2.5 V. Turning the knob moves V_out anywhere between 0 V and 5 V.",
        ro: "Capetele pistei sunt legate la sursa de 5 V, iar pista consumă 0,5 mA. Cu cursorul la mijloc, U_ieș = 0,5 × 5 V = 2,5 V. Prin rotirea butonului, U_ieș ia orice valoare între 0 V și 5 V.",
      },
      example: "divider",
    },
  },
  capacitor: {
    terminals: [
      t("1", "Plate 1", "either terminal; ceramic and film parts have no polarity", "Armătura 1", "oricare terminal; tipurile ceramice și cu peliculă nu au polaritate"),
      t("2", "Plate 2", "the other terminal", "Armătura 2", "celălalt terminal"),
    ],
    circuit: {
      title: { en: "RC low-pass filter", ro: "Filtru RC trece-jos" },
      text: {
        en: "The capacitor passes high frequencies to ground, so only the low ones reach the output. The cut-off frequency is f_c = 1 / (2π × R × C) ≈ 1.6 kHz. A 160 Hz signal passes almost unchanged and a 16 kHz one comes out about 10 times smaller.",
        ro: "Condensatorul conduce la masă frecvențele înalte, iar la ieșire ajung cele joase. Frecvența de tăiere este f_c = 1 / (2π × R × C) ≈ 1,6 kHz. Un semnal de 160 Hz trece aproape neschimbat, iar unul de 16 kHz iese de circa 10 ori mai mic.",
      },
      example: "lowpass",
    },
  },
  electrolytic: {
    terminals: [
      t("+", "Anode", "always at the higher potential", "Anodul", "se leagă întotdeauna la potențialul mai mare"),
      t("−", "Cathode", "at the lower potential, often ground", "Catodul", "se leagă la potențialul mai mic, de obicei la masă"),
    ],
    note: {
      en: "On an aluminium can, the stripe marks the minus and the longer lead is the plus. On an SMD tantalum part, the bar marks the plus.",
      ro: "La tipurile cu aluminiu, banda marchează minusul, iar terminalul mai lung este plusul. La cele SMD cu tantal, banda marchează plusul.",
    },
    circuit: {
      title: { en: "Smoothing after a rectifier", ro: "Filtrarea după redresor" },
      text: {
        en: "The diode charges the capacitor to about 16 V on each positive half-wave. Between peaks, the capacitor feeds the load. At 100 mA the ripple is ΔV ≈ I / (f × C) = 0.1 / (50 × 0.001) = 2 V.",
        ro: "Dioda încarcă condensatorul la circa 16 V în fiecare alternanță pozitivă. Între vârfuri, condensatorul alimentează sarcina. La 100 mA, ondulația este ΔU ≈ I / (f × C) = 0,1 / (50 × 0,001) = 2 V.",
      },
      example: "half-wave-filter",
    },
  },
  inductor: {
    terminals: [
      t("1", "Start of the winding", "either terminal; a single coil has no polarity", "Începutul înfășurării", "oricare terminal; o bobină simplă nu are polaritate"),
      t("2", "End of the winding", "the other terminal", "Sfârșitul înfășurării", "celălalt terminal"),
    ],
    circuit: {
      title: { en: "Slowing the rise of a current", ro: "Creșterea lentă a curentului" },
      text: {
        en: "When the switch closes, the current does not jump: it rises with the time constant τ = L / R = 10 mH / 100 Ω = 0.1 ms. After about 5τ it reaches I = 5 V / 100 Ω = 50 mA and the coil is only a piece of wire. When the switch opens, a diode across the coil is needed for the current.",
        ro: "La închiderea întrerupătorului, curentul nu apare brusc, ci crește cu constanta de timp τ = L / R = 10 mH / 100 Ω = 0,1 ms. După circa 5τ ajunge la I = 5 V / 100 Ω = 50 mA, iar bobina se comportă ca un simplu conductor. La deschidere, curentul bobinei are nevoie de o diodă de descărcare.",
      },
      example: "rl",
    },
  },
  transformer: {
    terminals: [
      t("P1", "Primary, start", "receives the AC voltage", "Primar, început", "primește tensiunea alternativă"),
      t("P2", "Primary, end", "the other end of the primary", "Primar, sfârșit", "celălalt capăt al primarului"),
      t("S1", "Secondary, start", "gives the transformed voltage", "Secundar, început", "furnizează tensiunea transformată"),
      t("S2", "Secondary, end", "the other end of the secondary", "Secundar, sfârșit", "celălalt capăt al secundarului"),
    ],
    note: { en: "On a step-down transformer the primary has the higher winding resistance.", ro: "La un transformator coborâtor, primarul are rezistența înfășurării mai mare." },
    circuit: {
      title: { en: "A safe low voltage from the mains", ro: "Tensiune mică, separată de rețea" },
      text: {
        en: "The turns ratio is about 19:1, so 230 V becomes 12 V. The 12 W lamp takes 1 A from the secondary, but the primary takes only about 52 mA. The two circuits have no wire in common. The primary side is live: use a certified adapter for experiments.",
        ro: "Raportul de transformare este de circa 19:1, deci 230 V devin 12 V. Becul de 12 W consumă 1 A din secundar, dar primarul absoarbe numai circa 52 mA. Cele două circuite nu au niciun conductor comun. Primarul este sub tensiunea rețelei: pentru experimente se folosește un adaptor certificat.",
      },
    },
  },
  fuse: {
    terminals: [
      t("1", "Supply side", "a fuse has no polarity", "Spre sursă", "siguranța nu are polaritate"),
      t("2", "Load side", "everything after it is protected", "Spre sarcină", "tot ce urmează după ea este protejat"),
    ],
    note: { en: "Mount it on the plus or live wire, as close to the source as possible.", ro: "Se montează pe plus sau pe fază, cât mai aproape de sursă." },
    circuit: {
      title: { en: "Protecting a 12 V circuit", ro: "Protecția unui circuit de 12 V" },
      text: {
        en: "The 5 W lamp takes I = 5 W / 12 V ≈ 0.42 A, under the 1 A rating. If the wires after the fuse touch, the current rises to tens of amperes, the element melts and the circuit opens before the wires overheat.",
        ro: "Becul de 5 W consumă I = 5 W / 12 V ≈ 0,42 A, sub curentul nominal de 1 A. Dacă conductoarele de după siguranță se ating, curentul crește la zeci de amperi, elementul fuzibil se topește și întrerupe circuitul înainte ca ele să se supraîncălzească.",
      },
      example: "fuse",
    },
  },
  crystal: {
    terminals: [
      t("1", "Terminal 1", "to one oscillator pin; no polarity", "Terminalul 1", "la un pin al oscilatorului; fără polaritate"),
      t("2", "Terminal 2", "to the other oscillator pin", "Terminalul 2", "la celălalt pin al oscilatorului"),
    ],
    note: { en: "On 4-pad SMD parts, two pads are the crystal and the other two are the case, tied to ground.", ro: "La capsulele SMD cu 4 terminale, două sunt ale cristalului, iar celelalte două, ale carcasei, se leagă la masă." },
    circuit: {
      title: { en: "The clock of a microcontroller", ro: "Semnalul de ceas al unui microcontroler" },
      text: {
        en: "The amplifier inside the microcontroller keeps the crystal vibrating at 8 MHz. For C_L = 10 pF and about 3 pF of stray capacitance, the two capacitors are C = 2 × (10 − 3) = 14 pF, so 15 pF is used.",
        ro: "Amplificatorul din microcontroler întreține vibrația cristalului la 8 MHz. Pentru C_L = 10 pF și circa 3 pF capacitate parazită, cele două condensatoare au C = 2 × (10 − 3) = 14 pF, deci se folosesc 15 pF.",
      },
    },
  },
  diode: {
    terminals: [
      t("A", "Anode", "the current enters here", "Anodul", "pe aici intră curentul"),
      t("K", "Cathode", "the current leaves here", "Catodul", "pe aici iese curentul"),
    ],
    note: { en: "The band painted on the body marks the cathode.", ro: "Banda vopsită pe corpul diodei marchează catodul." },
    circuit: {
      title: { en: "Protection against a reversed battery", ro: "Protecție la inversarea bateriei" },
      text: {
        en: "With the battery the right way round the diode conducts, drops about 0.7 V, and the load gets 8.3 V at 8.3 mA. With the battery reversed the diode blocks, no current flows and the load is safe.",
        ro: "Când bateria este montată corect, dioda conduce, pe ea cad circa 0,7 V, iar sarcina primește 8,3 V la 8,3 mA. Când bateria este inversată, dioda se blochează, curentul nu mai circulă și sarcina este protejată.",
      },
      example: "diode-bias",
    },
  },
  zener: {
    terminals: [
      t("K", "Cathode", "to the plus, because the diode works in reverse", "Catodul", "se leagă la plus, deoarece dioda lucrează polarizată invers"),
      t("A", "Anode", "to ground", "Anodul", "se leagă la masă"),
    ],
    note: { en: "The band on the body marks the cathode, as on any diode.", ro: "Banda de pe corp marchează catodul, ca la orice diodă." },
    circuit: {
      title: { en: "A 5.1 V stabiliser", ro: "Stabilizator de 5,1 V" },
      text: {
        en: "The resistor carries I = (12 − 5.1) / 470 ≈ 14.7 mA. The load takes 5.1 mA and the Zener takes the other 9.6 mA. If the load takes more, the Zener takes less, and the output stays near 5.1 V.",
        ro: "Prin rezistor trec I = (12 − 5,1) / 470 ≈ 14,7 mA. Sarcina consumă 5,1 mA, iar restul de 9,6 mA trece prin dioda Zener. Dacă sarcina consumă mai mult, prin diodă trece mai puțin, iar tensiunea de ieșire rămâne la circa 5,1 V.",
      },
      example: "zener-reg",
    },
  },
  led: {
    terminals: [
      t("A", "Anode", "to the plus, through the resistor", "Anodul", "se leagă spre plus, prin rezistor"),
      t("K", "Cathode", "to the minus", "Catodul", "se leagă spre minus"),
    ],
    note: { en: "On a new 5 mm LED, the longer lead is the anode and the flat edge of the case is at the cathode.", ro: "La un LED nou de 5 mm, terminalul mai lung este anodul, iar teșitura capsulei este în dreptul catodului." },
    circuit: {
      title: { en: "An indicator light", ro: "Indicator luminos" },
      text: {
        en: "For a red LED with V_F = 2 V at 5 V, the current is I = (5 − 2) / 330 ≈ 9 mA, bright enough for a panel. The resistor may be on either side of the LED: the current is the same everywhere in a series circuit.",
        ro: "Pentru un LED roșu cu V_F = 2 V, alimentat la 5 V, curentul este I = (5 − 2) / 330 ≈ 9 mA, suficient pentru un panou. Rezistorul poate fi montat de oricare parte a LED-ului, deoarece într-un circuit serie curentul este același peste tot.",
      },
      example: "led",
    },
  },
  photodiode: {
    terminals: [
      t("K", "Cathode", "to the plus, for reverse bias", "Catodul", "se leagă la plus, pentru polarizare inversă"),
      t("A", "Anode", "the photocurrent leaves here", "Anodul", "pe aici iese fotocurentul"),
    ],
    circuit: {
      title: { en: "Turning light into a voltage", ro: "Transformarea luminii în tensiune" },
      text: {
        en: "The photodiode is reverse biased, so only the current made by light flows. A photocurrent of 10 µA through 100 kΩ gives V_out = 10 µA × 100 kΩ = 1 V. In the dark V_out is almost 0 V.",
        ro: "Fotodioda este polarizată invers, deci prin ea circulă numai curentul produs de lumină. Un fotocurent de 10 µA prin 100 kΩ dă U_ieș = 10 µA × 100 kΩ = 1 V. La întuneric, U_ieș este aproape 0 V.",
      },
    },
  },
  npn: {
    terminals: [
      t("B", "Base", "the control input: a small current goes in here", "Baza", "intrarea de comandă: aici intră un curent mic"),
      t("C", "Collector", "the large current of the load comes in here", "Colectorul", "pe aici intră curentul mare, al sarcinii"),
      t("E", "Emitter", "both currents leave here; usually at ground", "Emitorul", "pe aici ies ambii curenți; de obicei este legat la masă"),
    ],
    note: {
      en: "The order of the leads depends on the part. TO-92, flat side towards you, from left to right: BC547 is C-B-E, 2N3904 is E-B-C.",
      ro: "Ordinea terminalelor diferă de la o piesă la alta. Capsula TO-92, privită dinspre fața plată, de la stânga la dreapta: BC547 are C-B-E, iar 2N3904 are E-B-C.",
    },
    circuit: {
      title: { en: "An LED switched by a logic pin", ro: "LED comandat de un pin logic" },
      text: {
        en: "The pin puts I_B = (3.3 − 0.7) / 1000 = 2.6 mA into the base. The transistor saturates and the LED gets I_C = (5 − 2 − 0.2) / 150 ≈ 19 mA. The pin gives only the small current; the 5 V supply gives the large one.",
        ro: "Pinul introduce în bază I_B = (3,3 − 0,7) / 1000 = 2,6 mA. Tranzistorul intră în saturație, iar prin LED trece I_C = (5 − 2 − 0,2) / 150 ≈ 19 mA. Pinul furnizează numai curentul mic, iar curentul mare vine de la sursa de 5 V.",
      },
      example: "npn",
    },
  },
  pnp: {
    terminals: [
      t("B", "Base", "the control input: a small current is pulled out of here", "Baza", "intrarea de comandă: de aici iese un curent mic"),
      t("E", "Emitter", "to the plus of the supply", "Emitorul", "se leagă la plusul alimentării"),
      t("C", "Collector", "the load current leaves here", "Colectorul", "pe aici iese curentul spre sarcină"),
    ],
    note: {
      en: "The arrow is always on the emitter and points into a PNP. TO-92, flat side towards you: BC557 is C-B-E, 2N3906 is E-B-C.",
      ro: "Săgeata este întotdeauna la emitor, iar la PNP este îndreptată spre bază. Capsula TO-92, privită dinspre fața plată: BC557 are C-B-E, iar 2N3906 are E-B-C.",
    },
    circuit: {
      title: { en: "Switching the plus side of a load", ro: "Comutarea sarcinii pe plus" },
      text: {
        en: "The pin of a 5 V microcontroller at 0 V pulls I_B = (5 − 0.7) / 2200 ≈ 2 mA out of the base, and the LED lights with about 19 mA. With the pin at 5 V, the base and emitter are at the same potential and the transistor is off. The LED stays connected to ground.",
        ro: "Când pinul unui microcontroler alimentat la 5 V este la 0 V, din bază iese I_B = (5 − 0,7) / 2200 ≈ 2 mA, iar LED-ul se aprinde cu circa 19 mA. Când pinul este la 5 V, baza și emitorul au același potențial și tranzistorul se blochează. LED-ul rămâne legat la masă.",
      },
    },
  },
  nmos: {
    terminals: [
      t("G", "Gate", "the control input: a voltage, almost no current", "Grila (gate)", "intrarea de comandă: o tensiune, aproape fără curent"),
      t("D", "Drain", "the load current comes in here", "Drena (drain)", "pe aici intră curentul sarcinii"),
      t("S", "Source", "the current leaves here; usually at ground", "Sursa (source)", "pe aici iese curentul; de obicei este legată la masă"),
    ],
    note: {
      en: "The order depends on the part. 2N7000 (TO-92, flat side towards you) is S-G-D; IRLZ44N (TO-220, marking towards you) is G-D-S, and its metal tab is the drain.",
      ro: "Ordinea terminalelor diferă de la o piesă la alta. 2N7000 (TO-92, privit dinspre fața plată) are S-G-D; IRLZ44N (TO-220, cu inscripția spre privitor) are G-D-S, iar partea metalică este legată la drenă.",
    },
    circuit: {
      title: { en: "Driving a motor", ro: "Comanda unui motor" },
      text: {
        en: "A high level on the pin opens the channel, and the motor runs from 12 V. The 220 Ω resistor limits the current that charges the gate, and the 10 kΩ one keeps the transistor off while the pin floats. The diode carries the motor current at switch-off. At 3.3 V, a logic-level part is needed.",
        ro: "Nivelul 1 pe pin deschide canalul, iar motorul funcționează de la 12 V. Rezistorul de 220 Ω limitează curentul de încărcare a grilei, iar cel de 10 kΩ ține tranzistorul blocat cât timp pinul este în gol. La oprire, curentul motorului se închide prin diodă. La 3,3 V este nevoie de un MOSFET cu comandă la nivel logic.",
      },
      example: "nmos",
    },
  },
  opamp: {
    terminals: [
      t("+", "Non-inverting input", "the output follows it in the same direction", "Intrarea neinversoare", "ieșirea variază în același sens cu ea"),
      t("−", "Inverting input", "the feedback returns here", "Intrarea inversoare", "aici se aduce reacția negativă"),
      t("OUT", "Output", "gives the amplified voltage", "Ieșirea", "furnizează tensiunea amplificată"),
      t("V+", "Positive supply", "often left out of the drawing", "Alimentarea pozitivă", "adesea nu apare pe schemă"),
      t("V−", "Negative supply", "or ground, with a single supply", "Alimentarea negativă", "sau masa, la alimentare simplă"),
    ],
    note: { en: "In an LM358 (8 pins, two amplifiers): 1 OUT, 2 −, 3 +, 4 V−, 8 V+; the second one is on pins 5, 6 and 7.", ro: "La LM358 (8 pini, două amplificatoare): 1 OUT, 2 −, 3 +, 4 V−, 8 V+; al doilea amplificator este pe pinii 5, 6 și 7." },
    circuit: {
      title: { en: "Amplifying a sensor 10 times", ro: "Amplificarea de 10 ori a unui semnal" },
      text: {
        en: "Part of the output returns to the − input through R_f and R_g. The gain depends only on them: G = 1 + R_f / R_g = 1 + 9 / 1 = 10. An input of 0.1 V gives 1 V at the output.",
        ro: "O parte din tensiunea de ieșire se întoarce la intrarea − prin R_f și R_g. Amplificarea depinde numai de aceste rezistoare: G = 1 + R_f / R_g = 1 + 9 / 1 = 10. Cu 0,1 V la intrare se obține 1 V la ieșire.",
      },
    },
  },
  regulator: {
    terminals: [
      t("IN", "Input", "the higher, unstabilised voltage", "Intrarea", "tensiunea mai mare, nestabilizată"),
      t("GND", "Ground", "common to input and output", "Masa", "comună pentru intrare și ieșire"),
      t("OUT", "Output", "the constant voltage", "Ieșirea", "tensiunea constantă"),
    ],
    note: {
      en: "A 7805 in TO-220, marking towards you, is IN-GND-OUT from left to right. LDO parts such as the LM1117 have another order.",
      ro: "7805 în capsulă TO-220, cu inscripția spre privitor, are de la stânga la dreapta IN-GND-OUT. Stabilizatoarele LDO, de exemplu LM1117, au altă ordine.",
    },
    circuit: {
      title: { en: "5 V from a 9 V battery", ro: "5 V dintr-o sursă de 9 V" },
      text: {
        en: "The output stays at 5 V while the input goes from about 7 V up. The capacitors keep the regulator stable and cover fast changes. At 100 mA it turns P = (9 − 5) × 0.1 = 0.4 W into heat.",
        ro: "La ieșire rămân 5 V cât timp intrarea este de cel puțin circa 7 V. Condensatoarele asigură stabilitatea și acoperă variațiile rapide. La 100 mA, stabilizatorul transformă în căldură P = (9 − 5) × 0,1 = 0,4 W.",
      },
    },
  },
  ic: {
    terminals: [
      t("1", "GND", "ground", "GND", "masa"),
      t("2", "TRIG", "starts the pulse below V_CC / 3", "TRIG", "pornește impulsul sub V_CC / 3"),
      t("3", "OUT", "the output", "OUT", "ieșirea"),
      t("4", "RESET", "to V_CC when not used", "RESET", "se leagă la V_CC când nu se folosește"),
      t("5", "CTRL", "changes the thresholds; 10 nF to ground", "CTRL", "modifică pragurile; 10 nF la masă"),
      t("6", "THR", "ends the pulse above 2/3 V_CC", "THR", "oprește impulsul peste 2/3 V_CC"),
      t("7", "DIS", "discharges the capacitor", "DIS", "descarcă condensatorul"),
      t("8", "VCC", "the supply, 5 V to 15 V", "VCC", "alimentarea, 5 V până la 15 V"),
    ],
    note: { en: "The example is a 555 timer. Every chip has its own pinout; pin 1 is at the dot or left of the notch, and the numbers go anticlockwise.", ro: "Exemplul este temporizatorul 555. Fiecare circuit are propria configurație; pinul 1 este lângă punct sau în stânga crestăturii, iar numerotarea merge în sens invers acelor de ceasornic." },
    circuit: {
      title: { en: "A blinking LED with a 555", ro: "LED intermitent cu temporizatorul 555" },
      text: {
        en: "The capacitor charges through R1 and R2 and discharges through R2, between one third and two thirds of the supply. The frequency is f = 1.44 / ((R1 + 2 × R2) × C) = 1.44 / (137 kΩ × 10 µF) ≈ 1 Hz, so the LED blinks about once per second.",
        ro: "Condensatorul se încarcă prin R1 și R2 și se descarcă prin R2, între o treime și două treimi din tensiunea de alimentare. Frecvența este f = 1,44 / ((R1 + 2 × R2) × C) = 1,44 / (137 kΩ × 10 µF) ≈ 1 Hz, deci LED-ul clipește cam o dată pe secundă.",
      },
    },
  },
  battery: {
    terminals: [
      t("+", "Positive terminal", "the long line of the symbol", "Borna pozitivă", "linia lungă a simbolului"),
      t("−", "Negative terminal", "the short line; usually the ground of the circuit", "Borna negativă", "linia scurtă; de obicei este masa circuitului"),
    ],
    circuit: {
      title: { en: "A pocket torch", ro: "Lanterna de buzunar" },
      text: {
        en: "Two AA cells in series give 3 V. The lamp takes 0.2 A, so P = 3 V × 0.2 A = 0.6 W. Cells of 2000 mAh last about t = 2000 / 200 = 10 h.",
        ro: "Două baterii AA legate în serie dau 3 V. Becul consumă 0,2 A, deci P = 3 V × 0,2 A = 0,6 W. Cu baterii de 2000 mAh, lanterna funcționează circa t = 2000 / 200 = 10 h.",
      },
      example: "lamp",
    },
  },
  ac: {
    terminals: [
      t("1", "Terminal 1", "live, on the mains", "Borna 1", "faza, la rețea"),
      t("2", "Terminal 2", "neutral on the mains; ground on a generator", "Borna 2", "nulul, la rețea; masa, la un generator"),
    ],
    note: { en: "The polarity changes all the time, so the symbol has no plus and minus. Experiments use a generator or a transformer, never the mains.", ro: "Polaritatea se schimbă permanent, de aceea simbolul nu are plus și minus. Pentru experimente se folosește un generator sau un transformator, niciodată direct rețeaua." },
    circuit: {
      title: { en: "A generator with a resistive load", ro: "Generator cu sarcină rezistivă" },
      text: {
        en: "A sine with a 5 V peak has V_rms = 5 / √2 ≈ 3.5 V. The current follows the voltage at every moment: 5 mA at the peak and 3.5 mA RMS. The resistor turns P = 3.5 V × 3.5 mA ≈ 12.5 mW into heat.",
        ro: "O sinusoidă cu vârful de 5 V are valoarea efectivă U_ef = 5 / √2 ≈ 3,5 V. Curentul urmărește tensiunea în fiecare moment: 5 mA la vârf și 3,5 mA valoare efectivă. Rezistorul transformă în căldură P = 3,5 V × 3,5 mA ≈ 12,5 mW.",
      },
      example: "ac-resistor",
    },
  },
  solar: {
    terminals: [
      t("+", "Positive terminal", "the current leaves here when lit", "Borna pozitivă", "pe aici iese curentul la lumină"),
      t("−", "Negative terminal", "the return of the current", "Borna negativă", "pe aici se întoarce curentul"),
    ],
    circuit: {
      title: { en: "Charging a small battery", ro: "Încărcarea unui acumulator mic" },
      text: {
        en: "In the sun the panel charges three NiMH cells (3.6 V) through the Schottky diode, with about 100 mA. At night the panel gives nothing, and the diode stops the battery from discharging through it. For 2000 mAh cells, 100 mA is gentle enough to need no controller.",
        ro: "La soare, panoul încarcă trei elemente NiMH (3,6 V) prin dioda Schottky, cu circa 100 mA. Noaptea panoul nu mai furnizează curent, iar dioda împiedică descărcarea acumulatorului prin panou. Pentru elemente de 2000 mAh, un curent de 100 mA este destul de mic ca să nu fie nevoie de regulator.",
      },
    },
  },
  switch: {
    terminals: [
      t("1", "Contact 1", "a simple switch has no polarity", "Contactul 1", "întrerupătorul simplu nu are polaritate"),
      t("2", "Contact 2", "joined to 1 when closed", "Contactul 2", "este unit cu 1 în poziția închis"),
    ],
    note: { en: "A changeover switch (SPDT) has three: the common, usually in the middle, and one contact for each position.", ro: "Comutatorul (SPDT) are trei: comunul, de obicei la mijloc, și câte un contact pentru fiecare poziție." },
    circuit: {
      title: { en: "Turning a lamp on and off", ro: "Aprinderea și stingerea unui bec" },
      text: {
        en: "Open, the circuit is broken: I = 0 and the full 12 V is across the switch. Closed, the lamp takes I = 5 W / 12 V ≈ 0.42 A. The switch goes on the plus side, so that the lamp has no voltage when it is off.",
        ro: "În poziția deschis, circuitul este întrerupt: I = 0, iar toată tensiunea de 12 V este pe întrerupător. În poziția închis, becul consumă I = 5 W / 12 V ≈ 0,42 A. Întrerupătorul se montează pe plus, pentru ca becul stins să nu rămână sub tensiune.",
      },
      example: "lamp",
    },
  },
  button: {
    terminals: [
      t("1", "Contact 1", "no polarity", "Contactul 1", "fără polaritate"),
      t("2", "Contact 2", "joined to 1 only while pressed", "Contactul 2", "este unit cu 1 numai cât timp butonul este apăsat"),
    ],
    note: { en: "A 6 × 6 mm tactile button has 4 pins, joined two by two. Two pins on a diagonal are always on opposite sides of the contact.", ro: "Butonul tactil de 6 × 6 mm are 4 pini, uniți doi câte doi. Doi pini aflați pe diagonală sunt întotdeauna de o parte și de alta a contactului." },
    circuit: {
      title: { en: "A button read by a microcontroller", ro: "Buton citit de un microcontroler" },
      text: {
        en: "Released, the pull-up resistor holds the pin at 3.3 V, so the program reads 1. Pressed, the button ties the pin to ground and the program reads 0, while I = 3.3 V / 10 kΩ = 0.33 mA flows.",
        ro: "Când butonul este eliberat, rezistența de pull-up ține pinul la 3,3 V, iar programul citește 1. Când este apăsat, butonul leagă pinul la masă, programul citește 0, iar prin rezistor trec I = 3,3 V / 10 kΩ = 0,33 mA.",
      },
      example: "button",
    },
  },
  relay: {
    terminals: [
      t("A1", "Coil", "one end of the coil", "Bobina", "un capăt al bobinei"),
      t("A2", "Coil", "the other end of the coil", "Bobina", "celălalt capăt al bobinei"),
      t("COM", "Common", "the moving contact", "Comunul", "contactul mobil"),
      t("NO", "Normally open", "joined to COM when the coil has current", "Contactul normal deschis (ND)", "este unit cu COM când bobina este alimentată"),
      t("NC", "Normally closed", "joined to COM at rest", "Contactul normal închis (NÎ)", "este unit cu COM în repaus"),
    ],
    note: { en: "On a car relay: 85 and 86 are the coil, 30 is COM, 87 is NO and 87a is NC.", ro: "La releele auto: 85 și 86 sunt bobina, 30 este COM, 87 este NO, iar 87a este NC." },
    circuit: {
      title: { en: "A pin that switches a 12 V lamp", ro: "Un pin care comută un bec de 12 V" },
      text: {
        en: "The 5 V coil has 70 Ω and takes 71 mA, too much for a pin, so an NPN transistor drives it with I_B = (5 − 0.7) / 1000 = 4.3 mA. When the transistor turns off, the coil current closes through the diode. The lamp circuit has no connection to the control side.",
        ro: "Bobina de 5 V are 70 Ω și consumă 71 mA, prea mult pentru un pin, de aceea este comandată de un tranzistor NPN cu I_B = (5 − 0,7) / 1000 = 4,3 mA. La blocarea tranzistorului, curentul bobinei se închide prin diodă. Circuitul becului nu are nicio legătură electrică cu partea de comandă.",
      },
    },
  },
  speaker: {
    terminals: [
      t("+", "Positive terminal", "a positive voltage pushes the cone outwards", "Borna pozitivă", "o tensiune pozitivă împinge membrana spre exterior"),
      t("−", "Negative terminal", "the return of the signal", "Borna negativă", "întoarcerea semnalului"),
    ],
    note: { en: "One speaker works either way round. With two or more, all must have the same polarity, or the bass cancels.", ro: "Un singur difuzor funcționează în ambele sensuri. La două sau mai multe, polaritatea trebuie să fie aceeași, altfel frecvențele joase se anulează." },
    circuit: {
      title: { en: "A speaker driven by an amplifier", ro: "Difuzor comandat de un amplificator" },
      text: {
        en: "The signal source gives only a small current, so an amplifier drives the coil. For P = 1 W in 8 Ω it must give V = √(1 × 8) ≈ 2.8 V RMS and I = 2.8 / 8 ≈ 0.35 A.",
        ro: "Sursa de semnal furnizează numai un curent mic, de aceea bobina este comandată de un amplificator. Pentru P = 1 W pe 8 Ω, acesta trebuie să dea U = √(1 × 8) ≈ 2,8 V valoare efectivă și I = 2,8 / 8 ≈ 0,35 A.",
      },
    },
  },
  motor: {
    terminals: [
      t("+", "Terminal 1", "plus here gives one direction of rotation", "Borna 1", "cu plusul aici, motorul se rotește într-un sens"),
      t("−", "Terminal 2", "swapping the two reverses the rotation", "Borna 2", "inversarea celor două schimbă sensul de rotație"),
    ],
    circuit: {
      title: { en: "Starting and stopping a small motor", ro: "Pornirea și oprirea unui motor mic" },
      text: {
        en: "With a winding of 4 Ω, the motor takes I = 6 V / 4 Ω = 1.5 A at the moment of starting, then about 0.2 A once it turns. The diode carries the current of the winding when the switch opens, so no spark or voltage spike appears.",
        ro: "Cu o înfășurare de 4 Ω, motorul consumă în momentul pornirii I = 6 V / 4 Ω = 1,5 A, apoi circa 0,2 A când se rotește. La deschiderea întrerupătorului, curentul înfășurării se închide prin diodă, astfel încât scânteia și vârful de tensiune sunt mult reduse.",
      },
      example: "pwm-motor",
    },
  },
  thermistor: {
    terminals: [
      t("1", "Terminal 1", "no polarity, like any resistor", "Terminalul 1", "fără polaritate, ca la orice rezistor"),
      t("2", "Terminal 2", "the other end", "Terminalul 2", "celălalt capăt"),
    ],
    circuit: {
      title: { en: "Measuring temperature", ro: "Măsurarea temperaturii" },
      text: {
        en: "The 10 kΩ NTC and the fixed resistor form a voltage divider. At 25 °C both have 10 kΩ and V_ADC = 1.65 V. At 50 °C the NTC falls to 3.6 kΩ and V_ADC = 3.3 × 3.6 / 13.6 ≈ 0.87 V. The program turns the voltage into degrees.",
        ro: "Termistorul NTC de 10 kΩ și rezistorul fix formează un divizor de tensiune. La 25 °C ambele au 10 kΩ, iar U_ADC = 1,65 V. La 50 °C termistorul scade la 3,6 kΩ, iar U_ADC = 3,3 × 3,6 / 13,6 ≈ 0,87 V. Programul transformă tensiunea în grade.",
      },
    },
  },
  ldr: {
    terminals: [
      t("1", "Terminal 1", "no polarity, like any resistor", "Terminalul 1", "fără polaritate, ca la orice rezistor"),
      t("2", "Terminal 2", "the other end", "Terminalul 2", "celălalt capăt"),
    ],
    circuit: {
      title: { en: "Detecting light", ro: "Detectarea luminii" },
      text: {
        en: "The more light, the lower the resistance and the higher the voltage at the ADC. In the dark (1 MΩ) V_ADC ≈ 0.03 V. Under a desk lamp (about 1.5 kΩ) V_ADC = 3.3 × 10 / 11.5 ≈ 2.9 V. The program compares it with a threshold and turns on a lamp.",
        ro: "Cu cât lumina este mai puternică, cu atât rezistența scade și tensiunea la ADC crește. La întuneric (1 MΩ), U_ADC ≈ 0,03 V. Sub o lampă de birou (circa 1,5 kΩ), U_ADC = 3,3 × 10 / 11,5 ≈ 2,9 V. Programul compară tensiunea cu un prag și aprinde o lampă.",
      },
    },
  },
};
