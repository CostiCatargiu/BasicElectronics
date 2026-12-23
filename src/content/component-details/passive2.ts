import type { ComponentDetail } from "./types";

export const passive2Details: Record<string, ComponentDetail> = {
  potentiometer: {
    params: [
      {
        name: { en: "Total resistance", ro: "Rezistență totală" },
        sym: "R_T",
        typical: { en: "1 kΩ, 10 kΩ, 47 kΩ, 100 kΩ, 1 MΩ; trimmers from 10 Ω to 2 MΩ", ro: "1 kΩ, 10 kΩ, 47 kΩ, 100 kΩ, 1 MΩ; trimere de la 10 Ω la 2 MΩ" },
        why: {
          en: "Used as a divider, the value sets the current from the supply and the source resistance seen by the next stage. 10 kΩ on 3.3 V draws 0.33 mA and has at most 2.5 kΩ at the wiper.",
          ro: "Când potențiometrul lucrează ca divizor, valoarea lui determină curentul consumat din alimentare și rezistența internă a sursei pe care o vede etajul următor. Un potențiometru de 10 kΩ la 3,3 V consumă 0,33 mA, iar rezistența la cursor este de cel mult 2,5 kΩ.",
        },
      },
      {
        name: { en: "Resistance tolerance", ro: "Toleranța rezistenței" },
        typical: { en: "±20 % carbon panel pots, ±10 % cermet trimmers, ±5 % wirewound", ro: "±20 % potențiometre cu carbon, ±10 % trimere cermet, ±5 % bobinate" },
        why: {
          en: "In a divider the tolerance cancels, because both halves come from the same track. As a variable resistor in series, a 10 kΩ ±20 % part can end at 8 kΩ or 12 kΩ.",
          ro: "În montajul de divizor, toleranța nu contează, deoarece ambele porțiuni ale pistei au aceeași abatere, iar raportul lor nu se schimbă. Folosit ca rezistor variabil în serie, un potențiometru de 10 kΩ ±20 % poate avea între 8 kΩ și 12 kΩ.",
        },
      },
      {
        name: { en: "Taper (resistance law)", ro: "Caracteristică (lege de variație)" },
        typical: { en: "B linear; A logarithmic, about 10 % to 15 % at mid travel; C reverse log", ro: "B liniară; A logaritmică, circa 10 % până la 15 % la jumătatea cursei; C logaritmică inversă" },
        why: {
          en: "A linear pot on a volume control does almost everything in the first third of the turn. Use A for audio level and B for position, voltage setting and ADC inputs.",
          ro: "Folosit pentru volum, un potențiometru liniar realizează aproape tot reglajul în prima treime a cursei. Caracteristica A se folosește pentru nivelul audio, iar caracteristica B pentru senzori de poziție, reglajul tensiunii și intrări ADC.",
        },
      },
      {
        name: { en: "Power rating", ro: "Putere nominală" },
        sym: "P",
        typical: { en: "0.05 W small carbon panel pots and 0.5 W cermet trimmers, both at 70 °C; 1 W to 3 W wirewound, often rated at 40 °C", ro: "0,05 W potențiometre mici cu carbon, 0,5 W trimere cermet, ambele la 70 °C; 1 W până la 3 W bobinate, adesea la 40 °C" },
        why: {
          en: "The rating is for the whole track. Used as a rheostat with the wiper near one end, all the current flows through a short piece of track and burns it. Keep the wiper current to a few milliamperes.",
          ro: "Puterea nominală se referă la întreaga pistă. În montaj de reostat, cu cursorul aproape de un capăt, întregul curent trece printr-o porțiune scurtă de pistă, care se arde. Curentul prin cursor se limitează la câțiva miliamperi.",
        },
      },
      {
        name: { en: "Rotational life", ro: "Durată de viață mecanică" },
        typical: { en: "About 200 cycles trimmers, 10 000 to 30 000 carbon panel pots, 1 million and more conductive plastic", ro: "Circa 200 de cicluri la trimere, 10 000 până la 30 000 la potențiometre cu carbon, 1 milion și peste la plastic conductiv" },
        why: {
          en: "A trimmer is set once in production. A knob turned 20 times a day reaches 15 000 cycles in about 2 years, so the track wears and the reading jumps.",
          ro: "Un trimer se reglează o singură dată, la fabricație. Un buton rotit de 20 de ori pe zi atinge 15 000 de cicluri în circa 2 ani, după care pista este uzată și valoarea citită devine instabilă.",
        },
      },
      {
        name: { en: "Rotation angle and shaft", ro: "Unghi de rotație și ax" },
        typical: { en: "About 300° mechanical, 270° electrical; 6 mm shaft, round, D-flat or knurled; threaded bushing", ro: "Circa 300° mecanic, 270° electric; ax de 6 mm, rotund, cu teșitură D sau striat; bucșă filetată" },
        why: {
          en: "The ends of the track are dead zones, so 0 V and full scale are reached a few degrees before the stops. The shaft type must match the knob, and the bushing the panel hole.",
          ro: "La capetele pistei există zone moarte, astfel încât 0 V și capătul de scală se ating cu câteva grade înainte de opritoare. Tipul axului trebuie să corespundă butonului, iar bucșa, găurii din panou.",
        },
      },
      {
        name: { en: "Number of turns and setting resolution", ro: "Număr de ture și rezoluția reglajului" },
        typical: { en: "Single-turn trimmers about 1 % of range; 25-turn trimmers about 0.05 %; 10-turn panel pots", ro: "Trimere cu o tură, circa 1 % din domeniu; trimere cu 25 de ture, circa 0,05 %; potențiometre de panou cu 10 ture" },
        why: {
          en: "To set a reference to 2.5 mV out of 5 V you need 0.05 % steps. A single-turn trimmer cannot do it; a 25-turn trimmer can.",
          ro: "Reglarea unei referințe de 5 V cu o rezoluție de 2,5 mV necesită pași de 0,05 %. Un trimer cu o singură tură nu permite acest lucru, în schimb unul cu 25 de ture îl permite.",
        },
      },
    ],
    choose: [
      {
        title: { en: "Decide: knob or trimmer", ro: "Alegerea între potențiometru de panou și trimer" },
        text: {
          en: "A user control is a panel pot with a shaft, rated 10 000 cycles or more. A factory adjustment is a trimmer, set a few times in its life.",
          ro: "Pentru un reglaj accesibil utilizatorului se folosește un potențiometru de panou cu ax, cu o durată de viață de cel puțin 10 000 de cicluri. Pentru un reglaj de fabrică se folosește un trimer, care se rotește de câteva ori pe toată durata de funcționare.",
        },
      },
      {
        title: { en: "Pick the taper from the job", ro: "Alegerea caracteristicii în funcție de aplicație" },
        text: {
          en: "Audio volume: A (log). Position sensing, voltage setting and ADC inputs: B (linear). Check the letter in the datasheet, because older European parts use other letters.",
          ro: "Pentru volumul audio se folosește caracteristica A (logaritmică), iar pentru senzori de poziție, reglajul tensiunii și intrări ADC, caracteristica B (liniară). Litera trebuie verificată în foaia de catalog, deoarece piesele europene mai vechi folosesc alte notații.",
        },
      },
      {
        title: { en: "Choose the value from the load", ro: "Alegerea valorii în funcție de sarcină" },
        text: {
          en: "The load on the wiper should be at least 10 times the track value, or the curve bends. The source resistance at the wiper is at most R_T / 4, and most ADCs want 10 kΩ or less.",
          ro: "Rezistența de sarcină conectată la cursor trebuie să fie de cel puțin 10 ori mai mare decât rezistența pistei, altfel caracteristica se deformează. Rezistența internă la cursor este de cel mult R_T / 4, iar majoritatea convertoarelor ADC cer cel mult 10 kΩ.",
        },
      },
      {
        title: { en: "Check the power of the track", ro: "Verificarea puterii disipate pe pistă" },
        text: {
          en: "Across the full track P = V² / R_T. Stay under half the rating. As a rheostat, compute I² × R for the part of the track in use and keep the wiper current under the datasheet limit.",
          ro: "Pe întreaga pistă, P = V² / R_T, iar valoarea trebuie să rămână sub jumătate din puterea nominală. În montaj de reostat se calculează I² × R pentru porțiunea de pistă folosită, iar curentul prin cursor se menține sub limita din foaia de catalog.",
        },
      },
      {
        title: { en: "Match the resolution to the adjustment", ro: "Adaptarea rezoluției la reglajul necesar" },
        text: {
          en: "For steps finer than 1 % use a multi-turn trimmer. Better still, put a small trimmer in series with fixed resistors, so it covers only ±10 % of the range.",
          ro: "Pentru pași mai fini de 1 % se folosește un trimer multitură. O soluție și mai bună este un trimer de valoare mică montat în serie cu rezistoare fixe, astfel încât să acopere doar ±10 % din domeniu.",
        },
      },
      {
        title: { en: "Fix the mechanics", ro: "Stabilirea părții mecanice" },
        text: {
          en: "Choose shaft length, shaft type, bushing and mounting (PCB, panel, top or side adjust) before the layout. Changing them later moves holes in the case.",
          ro: "Lungimea și tipul axului, bucșa și modul de montare (pe placă, pe panou, cu reglaj de sus sau din lateral) se stabilesc înainte de proiectarea cablajului. O modificare ulterioară schimbă poziția găurilor din carcasă.",
        },
      },
    ],
    example: {
      title: { en: "A knob read by a 3.3 V microcontroller ADC", ro: "Potențiometru de reglaj citit de ADC-ul unui microcontroler de 3,3 V" },
      given: [
        { en: "Pot ends on 3.3 V and ground, wiper on an ADC pin", ro: "Capetele potențiometrului conectate la 3,3 V și la masă, cursorul conectat la un pin ADC" },
        { en: "12-bit ADC, recommended source resistance ≤ 10 kΩ", ro: "ADC de 12 biți, rezistență de sursă recomandată ≤ 10 kΩ" },
        { en: "Turned by the user a few times a day", ro: "Reglaj acționat de utilizator de câteva ori pe zi" },
        { en: "Supply current budget for the knob: under 1 mA", ro: "Curentul alocat potențiometrului din bugetul de alimentare: sub 1 mA" },
      ],
      steps: [
        { en: "Try 10 kΩ linear: the track draws 3.3 V / 10 kΩ = 0.33 mA, inside the 1 mA budget.", ro: "Se încearcă un potențiometru liniar de 10 kΩ: pista consumă 3,3 V / 10 kΩ = 0,33 mA, în limita de 1 mA." },
        { en: "Power in the track: 3.3² / 10 000 = 1.1 mW, far below a 0.05 W rating.", ro: "Puterea disipată pe pistă: 3,3² / 10 000 = 1,1 mW, mult sub puterea nominală de 0,05 W." },
        { en: "Worst source resistance, at mid travel: 5 kΩ in parallel with 5 kΩ = 2.5 kΩ. That is under the 10 kΩ the ADC wants.", ro: "Rezistența internă este maximă la jumătatea cursei: 5 kΩ în paralel cu 5 kΩ = 2,5 kΩ, sub limita de 10 kΩ cerută de ADC." },
        {
          en: "A 100 kΩ pot would draw only 33 µA but would have 25 kΩ at mid travel. The sampling capacitor of the ADC would not charge fully and the reading would be low.",
          ro: "Un potențiometru de 100 kΩ ar consuma doar 33 µA, dar ar avea o rezistență internă de 25 kΩ la jumătatea cursei. Condensatorul de eșantionare al ADC-ului nu s-ar încărca complet, iar valoarea citită ar fi prea mică.",
        },
        {
          en: "Loading check: a 10 kΩ load on the wiper at mid travel gives 3.3 × 3.33 / (5 + 3.33) = 1.32 V instead of 1.65 V, a 20 % error. The ADC input is megohms, so the error is negligible.",
          ro: "Verificarea efectului sarcinii: o sarcină de 10 kΩ conectată la cursor, la jumătatea cursei, ar da 3,3 × 3,33 / (5 + 3,33) = 1,32 V în loc de 1,65 V, adică o eroare de 20 %. Intrarea ADC-ului are o rezistență de ordinul megaohmilor, deci eroarea este neglijabilă.",
        },
        {
          en: "Add 100 nF from the wiper to ground. With 2.5 kΩ it gives τ = 0.25 ms: it removes wiper noise and still follows a hand in a few milliseconds.",
          ro: "Între cursor și masă se montează un condensator de 100 nF. Cu 2,5 kΩ rezultă τ = 0,25 ms, suficient pentru filtrarea zgomotului de contact al cursorului, iar tensiunea urmărește mișcarea butonului în câteva milisecunde.",
        },
      ],
      result: {
        en: "A 10 kΩ linear (B) 9 mm carbon pot such as the Alps RK09K, with 100 nF on the wiper. It draws 0.33 mA, has at most 2.5 kΩ source resistance, and its 15 000-cycle life covers years of use.",
        ro: "Un potențiometru cu carbon de 10 kΩ, cu caracteristică liniară (B) și diametrul de 9 mm, de exemplu Alps RK09K, cu un condensator de 100 nF la cursor. Consumă 0,33 mA, are o rezistență internă de cel mult 2,5 kΩ, iar durata de viață de 15 000 de cicluri acoperă ani de utilizare.",
      },
    },
    parts: [
      {
        part: "Alps RK09K",
        kind: { en: "Carbon panel pot, 9 mm, PCB mount", ro: "Potențiometru de panou cu carbon, 9 mm, montaj pe placă" },
        specs: { en: "1 kΩ to 1 MΩ, A or B taper, about 0.05 W, about 15 000 cycles", ro: "1 kΩ până la 1 MΩ, caracteristică A sau B, circa 0,05 W, circa 15 000 de cicluri" },
        use: { en: "Front-panel knobs, volume, settings on small devices", ro: "Butoane pe panou, volum, reglaje la aparate mici" },
      },
      {
        part: "Bourns PTV09",
        kind: { en: "Carbon panel pot, 9 mm", ro: "Potențiometru de panou cu carbon, 9 mm" },
        specs: { en: "Linear or audio taper, ±20 %, many shaft options", ro: "Caracteristică liniară sau audio, ±20 %, multe variante de ax" },
        use: { en: "General user controls, joysticks and hobby boards", ro: "Reglaje generale pentru utilizator, joystickuri și plăci de hobby" },
      },
      {
        part: "Bourns 3296",
        kind: { en: "Cermet trimmer, 25 turns, 3/8 inch square", ro: "Trimer cermet, 25 de ture, pătrat de 3/8 inch" },
        specs: { en: "10 Ω to 2 MΩ, 0.5 W at 70 °C, ±10 %, ±100 ppm/°C, about 200 cycles", ro: "10 Ω până la 2 MΩ, 0,5 W la 70 °C, ±10 %, ±100 ppm/°C, circa 200 de cicluri" },
        use: { en: "Fine calibration of references, offsets and gains", ro: "Calibrarea fină a tensiunilor de referință, a tensiunilor de decalaj și a amplificărilor" },
      },
      {
        part: "Bourns 3362",
        kind: { en: "Cermet trimmer, single turn, 1/4 inch", ro: "Trimer cermet, o singură tură, 1/4 inch" },
        specs: { en: "0.5 W at 70 °C, ±10 %, top or side adjust", ro: "0,5 W la 70 °C, ±10 %, reglaj de sus sau din lateral" },
        use: { en: "Coarse settings made once: contrast, threshold, 555 timing", ro: "Reglaje grosiere, făcute o singură dată: contrast, prag, temporizare cu 555" },
      },
      {
        part: "Bourns 3590S",
        kind: { en: "Wirewound precision pot, 10 turns", ro: "Potențiometru bobinat de precizie, 10 ture" },
        specs: { en: "2 W at 40 °C, ±5 %, linearity ±0.25 %", ro: "2 W la 40 °C, ±5 %, liniaritate ±0,25 %" },
        use: { en: "Lab supplies and instruments with a fine front-panel setting", ro: "Surse de laborator și aparate cu reglaj fin pe panou" },
      },
    ],
    mistakes: [
      {
        wrong: { en: "Using a linear pot for audio volume", ro: "Potențiometru liniar folosit pentru reglajul volumului" },
        right: { en: "The ear hears loudness on a log scale, so the volume jumps in the first 30° of the turn. Use an A (log) taper.", ro: "Urechea percepe intensitatea sonoră pe o scară logaritmică, astfel că volumul crește brusc în primele 30° ale cursei. Se folosește caracteristica A (logaritmică)." },
      },
      {
        wrong: { en: "Using a pot as a rheostat to set a motor or LED current", ro: "Potențiometru folosit ca reostat pentru reglarea curentului unui motor sau al unui LED" },
        right: { en: "Near one end the full current crosses a few millimetres of track and burns it. Set the current with a transistor and let the pot drive only its input.", ro: "Cu cursorul aproape de un capăt, întregul curent trece prin câțiva milimetri de pistă, care se arde. Curentul se reglează cu un tranzistor, iar potențiometrul comandă doar intrarea acestuia." },
      },
      {
        wrong: { en: "Loading the wiper with a resistance close to the track value", ro: "Încărcarea cursorului cu o rezistență apropiată de valoarea pistei" },
        right: { en: "A load equal to the track value gives a 20 % error at mid travel. Keep the load at least 10 times larger, or buffer the wiper with an op-amp follower.", ro: "O sarcină egală cu rezistența pistei produce o eroare de 20 % la jumătatea cursei. Sarcina trebuie să fie de cel puțin 10 ori mai mare, altfel cursorul se separă de sarcină printr-un repetor cu amplificator operațional." },
      },
      {
        wrong: { en: "Using a trimmer as a user control", ro: "Trimer folosit ca reglaj accesibil utilizatorului" },
        right: { en: "A trimmer is rated for about 200 cycles. Anything turned weekly needs a panel pot rated 10 000 cycles or more.", ro: "Un trimer este garantat pentru circa 200 de cicluri. Un reglaj acționat săptămânal necesită un potențiometru de panou cu o durată de viață de cel puțin 10 000 de cicluri." },
      },
    ],
    lessons: [
      { slug: "passive-components", section: "The resistor" },
      { slug: "ohms-law", section: "The voltage divider" },
      { slug: "sensors-transducers", section: "Light and position" },
      { slug: "mcu-peripherals", section: "The ADC" },
      { slug: "op-amp-ideal", section: "The voltage follower" },
    ],
  },
  capacitor: {
    params: [
      {
        name: { en: "Capacitance", ro: "Capacitate" },
        sym: "C",
        typical: { en: "1 pF to 100 µF ceramic, 1 nF to 10 µF film, from the E6 or E12 series", ro: "1 pF până la 100 µF ceramic, 1 nF până la 10 µF peliculă, din seriile E6 sau E12" },
        why: {
          en: "The value on the label is measured at 0 V DC, 25 °C and 1 kHz. In the circuit an X5R or X7R part can have half of it.",
          ro: "Valoarea marcată este măsurată fără tensiune continuă aplicată, la 25 °C și 1 kHz. În circuit, un condensator X5R sau X7R poate avea doar jumătate din această valoare.",
        },
      },
      {
        name: { en: "Dielectric (temperature characteristic)", ro: "Dielectric (caracteristică de temperatură)" },
        typical: { en: "C0G (NP0) ±30 ppm/°C; X7R ±15 % from −55 to 125 °C; X5R ±15 % to 85 °C; Y5V +22/−82 %", ro: "C0G (NP0) ±30 ppm/°C; X7R ±15 % de la −55 la 125 °C; X5R ±15 % până la 85 °C; Y5V +22/−82 %" },
        why: {
          en: "C0G is stable but only reaches about 100 nF. X7R and X5R give µF in small packages. Y5V can lose 80 % at the ends of its temperature range, so avoid it except for plain decoupling.",
          ro: "Dielectricul C0G este stabil, dar se fabrică doar până la circa 100 nF. X7R și X5R permit capacități de ordinul µF în capsule mici. Y5V poate pierde 80 % din capacitate la capetele domeniului de temperatură, de aceea se folosește doar pentru decuplări fără cerințe deosebite.",
        },
      },
      {
        name: { en: "DC bias characteristic", ro: "Dependența capacității de tensiunea continuă" },
        typical: { en: "C0G: no loss. X5R and X7R: often 40 % to 70 % loss at the rated voltage, more in small packages", ro: "C0G: capacitatea nu scade. X5R și X7R: la tensiunea nominală scade adesea cu 40 % până la 70 %, mai mult în capsulele mici" },
        why: {
          en: "A 10 µF, 6.3 V, 0603 X5R part can keep only about half its value at 3.3 V. Read the curve from the manufacturer, or use a higher voltage rating and a larger package.",
          ro: "Un condensator de 10 µF, 6,3 V, X5R în capsulă 0603 poate păstra la 3,3 V doar circa jumătate din valoare. Se consultă curba dată de producător sau se alege o tensiune nominală mai mare și o capsulă mai mare.",
        },
      },
      {
        name: { en: "Rated voltage", ro: "Tensiune nominală" },
        sym: "V_R",
        typical: { en: "MLCC 6.3, 10, 16, 25, 50, 100 V; film 63 V to 630 V; X2 safety class 275 V AC to 310 V AC", ro: "MLCC 6,3, 10, 16, 25, 50, 100 V; peliculă 63 V până la 630 V; clasă de siguranță X2 275 V c.a. până la 310 V c.a." },
        why: {
          en: "With ceramics the margin is mostly about DC bias, not breakdown. Across the mains only a certified X or Y safety capacitor is allowed.",
          ro: "La condensatoarele ceramice, marja de tensiune se alege mai ales din cauza scăderii capacității cu tensiunea, nu a riscului de străpungere. Pe rețea se admit numai condensatoare de siguranță certificate, de clasă X sau Y.",
        },
      },
      {
        name: { en: "ESR and self-resonant frequency", ro: "ESR și frecvența de autorezonanță" },
        sym: "ESR, SRF",
        typical: { en: "MLCC: a few mΩ, ESL 0.5 nH to 1 nH; 100 nF 0603 resonates near 15 MHz to 20 MHz", ro: "MLCC: câțiva mΩ, ESL 0,5 nH până la 1 nH; un condensator de 100 nF în capsulă 0603 are autorezonanța în jur de 15 MHz până la 20 MHz" },
        why: {
          en: "Above its SRF a capacitor acts as an inductor. Long tracks add about 1 nH per millimetre and pull the SRF down, so short connections matter more than the exact value.",
          ro: "Peste frecvența de autorezonanță, condensatorul are un caracter inductiv. Traseele lungi adaugă circa 1 nH pe milimetru și coboară frecvența de autorezonanță, de aceea lungimea conexiunilor contează mai mult decât valoarea exactă a capacității.",
        },
      },
      {
        name: { en: "Capacitance tolerance", ro: "Toleranța capacității" },
        typical: { en: "C0G ±1 %, ±2 %, ±5 %; X7R ±10 %, ±20 %; Y5V +80/−20 %; film ±5 %, ±10 %", ro: "C0G ±1 %, ±2 %, ±5 %; X7R ±10 %, ±20 %; Y5V +80/−20 %; peliculă ±5 %, ±10 %" },
        why: {
          en: "Timing, filters and crystal load capacitors need C0G or film. With X7R a 10 % tolerance plus 15 % temperature drift plus DC bias can move an RC filter by 30 % or more.",
          ro: "Circuitele de temporizare, filtrele și condensatoarele de sarcină ale cristalelor necesită dielectric C0G sau condensatoare cu peliculă. La X7R, toleranța de 10 %, deriva de 15 % cu temperatura și efectul tensiunii continue pot deplasa frecvența unui filtru RC cu 30 % sau mai mult.",
        },
      },
      {
        name: { en: "Package (case size)", ro: "Capsulă (dimensiune)" },
        typical: { en: "SMD 0402, 0603, 0805, 1206, 1210; film: radial with 5 mm to 27.5 mm lead pitch", ro: "SMD 0402, 0603, 0805, 1206, 1210; peliculă: radial cu pas între terminale de 5 mm până la 27,5 mm" },
        why: {
          en: "A larger case keeps more capacitance under DC bias. Cases of 1206 and up crack if the board bends, so keep them away from board edges and screws, or use soft-termination parts.",
          ro: "O capsulă mai mare păstrează o parte mai mare din capacitate sub tensiune continuă. Capsulele de la 1206 în sus se fisurează la îndoirea plăcii, de aceea se plasează departe de margini și de șuruburi sau se folosesc variante cu terminații flexibile.",
        },
      },
      {
        name: { en: "Dissipation factor", ro: "Factor de pierderi" },
        sym: "tan δ",
        typical: { en: "C0G and polypropylene about 0.1 % or less; X7R up to 2.5 %; polyester about 1 %", ro: "C0G și polipropilenă circa 0,1 % sau mai puțin; X7R până la 2,5 %; poliester circa 1 %" },
        why: {
          en: "Losses heat the part with large AC currents and add distortion in audio. Snubbers, resonant circuits and audio paths use polypropylene film or C0G.",
          ro: "La curenți alternativi mari, pierderile încălzesc condensatorul, iar în audio introduc distorsiuni. În circuitele snubber, în circuitele rezonante și pe calea semnalului audio se folosesc condensatoare cu peliculă de polipropilenă sau C0G.",
        },
      },
    ],
    choose: [
      {
        title: { en: "Pick the dielectric from the job", ro: "Alegerea dielectricului în funcție de aplicație" },
        text: {
          en: "Decoupling and bulk: X7R or X5R. Timing, filters, oscillators: C0G up to about 100 nF, film above that. Audio coupling and pulse loads: polypropylene film.",
          ro: "Pentru decuplare și ca rezervor de energie se folosesc X7R sau X5R. Pentru temporizări, filtre și oscilatoare se folosește C0G până la circa 100 nF, iar peste această valoare condensatoare cu peliculă. Pentru cuplaj audio și regim de impulsuri se folosește pelicula de polipropilenă.",
        },
      },
      {
        title: { en: "Compute the value you need in the circuit", ro: "Calculul valorii necesare în circuit" },
        text: {
          en: "Use the formula of the circuit: τ = R·C, f_c = 1 / (2π·R·C), or the minimum the regulator datasheet asks for. Note whether it is a minimum, a maximum or an exact value.",
          ro: "Valoarea rezultă din relația circuitului, τ = R·C sau f_c = 1 / (2π·R·C), ori din valoarea minimă cerută în foaia de catalog a regulatorului. Trebuie reținut dacă valoarea este un minim, un maxim sau o valoare exactă.",
        },
      },
      {
        title: { en: "Derate for DC bias, temperature and tolerance", ro: "Corecția pentru tensiune, temperatură și toleranță" },
        text: {
          en: "For X5R and X7R, multiply the label value by the DC-bias factor from the curve, by 0.85 for temperature and by 0.9 for a 10 % tolerance. The result must still meet the need.",
          ro: "La X5R și X7R, valoarea marcată se înmulțește cu factorul citit pe curba capacitate-tensiune, cu 0,85 pentru temperatură și cu 0,9 pentru o toleranță de 10 %. Valoarea rezultată trebuie să acopere în continuare necesarul.",
        },
      },
      {
        title: { en: "Set the voltage rating", ro: "Stabilirea tensiunii nominale" },
        text: {
          en: "Take at least twice the working voltage for X5R and X7R, for example 10 V or 16 V on a 3.3 V rail. For film, 1.5 times the peak voltage is enough.",
          ro: "La X5R și X7R, tensiunea nominală se alege cel puțin dublă față de tensiunea de lucru, de exemplu 10 V sau 16 V pe o linie de 3,3 V. La condensatoarele cu peliculă este suficientă o tensiune nominală de 1,5 ori tensiunea de vârf.",
        },
      },
      {
        title: { en: "Place it for low inductance", ro: "Amplasarea pentru inductanță parazită minimă" },
        text: {
          en: "Put a 100 nF part within 2 mm to 3 mm of each supply pin, with its own via to the ground plane. A 0402 or 0603 has less inductance than a 1206.",
          ro: "Lângă fiecare pin de alimentare se montează un condensator de 100 nF, la cel mult 2 până la 3 mm, cu via proprie spre planul de masă. Capsulele 0402 și 0603 au o inductanță mai mică decât capsula 1206.",
        },
      },
      {
        title: { en: "Use a safety-rated part on the mains", ro: "Condensatoare de siguranță pe rețea" },
        text: {
          en: "Between line and neutral use an X2 capacitor. Between line and protective earth use a Y capacitor. A plain 630 V film part is not allowed there.",
          ro: "Între fază și nul se montează un condensator X2, iar între fază și conductorul de protecție, un condensator Y. Un condensator obișnuit cu peliculă de 630 V nu este admis în aceste poziții.",
        },
      },
    ],
    example: {
      title: { en: "Decoupling and output capacitors for a 3.3 V microcontroller board", ro: "Condensatoare de decuplare și de ieșire pentru o placă cu microcontroler de 3,3 V" },
      given: [
        { en: "LDO regulator 5 V to 3.3 V; its datasheet asks for at least 2.2 µF effective at the output", ro: "Regulator LDO de la 5 V la 3,3 V; foaia de catalog cere cel puțin 2,2 µF efectivi la ieșire" },
        { en: "Microcontroller with 4 VDD pins, clock up to 64 MHz", ro: "Microcontroler cu 4 pini VDD, ceas de până la 64 MHz" },
        { en: "Board temperature from −20 °C to 85 °C", ro: "Temperatura plăcii de la −20 °C la 85 °C" },
      ],
      steps: [
        {
          en: "One 100 nF X7R per VDD pin, 4 in total, 16 V in 0402. At 3.3 V the part runs at 20 % of its rating and loses only about 10 % to DC bias.",
          ro: "Pe fiecare pin VDD se montează câte un condensator de 100 nF, X7R, 16 V, în capsulă 0402, deci 4 în total. La 3,3 V condensatorul lucrează la 20 % din tensiunea nominală și pierde doar circa 10 % din capacitate din cauza tensiunii continue.",
        },
        { en: "Reactance at 10 MHz: X_C = 1 / (2π × 10 MHz × 100 nF) = 0.16 Ω, low enough for the switching current spikes.", ro: "Reactanța la 10 MHz: X_C = 1 / (2π × 10 MHz × 100 nF) = 0,16 Ω, suficient de mică pentru vârfurile de curent produse la comutare." },
        {
          en: "First try for the LDO output: 4.7 µF, 6.3 V, 0603, X5R. The DC-bias curve shows roughly 50 % left at 3.3 V: 2.35 µF. With −15 % for temperature: 2.0 µF. That is below 2.2 µF, so it fails.",
          ro: "Prima variantă pentru ieșirea LDO: 4,7 µF, 6,3 V, 0603, X5R. Conform curbei capacitate-tensiune, la 3,3 V rămâne circa 50 %, adică 2,35 µF. Cu −15 % pentru temperatură rezultă 2,0 µF, sub minimul de 2,2 µF, deci varianta se respinge.",
        },
        {
          en: "Second try: 10 µF, 16 V, 0805, X5R. The curve shows roughly 75 % left at 3.3 V: 7.5 µF. With −15 % for temperature: 6.4 µF. With −10 % tolerance: 5.7 µF.",
          ro: "A doua variantă: 10 µF, 16 V, 0805, X5R. Conform curbei, la 3,3 V rămâne circa 75 %, adică 7,5 µF. Cu −15 % pentru temperatură rezultă 6,4 µF, iar cu −10 % pentru toleranță, 5,7 µF.",
        },
        { en: "5.7 µF is 2.6 times the 2.2 µF minimum. Check also that the LDO accepts a low-ESR ceramic; most modern LDOs do.", ro: "Valoarea de 5,7 µF este de 2,6 ori mai mare decât minimul de 2,2 µF. Trebuie verificat și dacă LDO-ul este stabil cu un condensator ceramic cu ESR mic; majoritatea LDO-urilor moderne sunt." },
      ],
      result: {
        en: "Four 100 nF, 16 V, X7R, 0402 parts at the VDD pins and one 10 µF, 16 V, X5R, 0805 part at the LDO output, for example from the Murata GRM series. The output keeps about 5.7 µF in the worst case.",
        ro: "Patru condensatoare de 100 nF, 16 V, X7R, 0402 la pinii VDD și unul de 10 µF, 16 V, X5R, 0805 la ieșirea LDO, de exemplu din seria Murata GRM. În cazul cel mai defavorabil, la ieșire rămâne o capacitate de circa 5,7 µF.",
      },
    },
    parts: [
      {
        part: "Murata GRM series",
        kind: { en: "MLCC, general purpose, 0201 to 1210", ro: "MLCC de uz general, 0201 până la 1210" },
        specs: { en: "C0G, X5R, X7R; 6.3 V to 100 V and more; DC-bias curves published per part", ro: "C0G, X5R, X7R; 6,3 V până la 100 V și peste; curbe capacitate-tensiune publicate pentru fiecare cod de produs" },
        use: { en: "Decoupling, bulk and general use on boards", ro: "Decuplare, rezervor de energie și uz general pe plăci" },
      },
      {
        part: "Kemet C0G (NP0) MLCC, C series",
        kind: { en: "MLCC, class 1 dielectric", ro: "MLCC, dielectric de clasa 1" },
        specs: { en: "0 ±30 ppm/°C, no DC-bias loss, ±1 % to ±5 %, up to about 100 nF", ro: "0 ±30 ppm/°C, capacitate independentă de tensiune, ±1 % până la ±5 %, până la circa 100 nF" },
        use: { en: "Crystal load capacitors, RC timing, filters, RF", ro: "Condensatoare de sarcină pentru cristale, temporizări RC, filtre, RF" },
      },
      {
        part: "TDK CGA series",
        kind: { en: "MLCC, automotive grade (AEC-Q200)", ro: "MLCC, calificat pentru industria auto (AEC-Q200)" },
        specs: { en: "X7R and C0G, soft-termination options against board flex", ro: "X7R și C0G, variante cu terminații flexibile, rezistente la îndoirea plăcii" },
        use: { en: "Car electronics and boards that see vibration", ro: "Electronică auto și plăci supuse vibrațiilor" },
      },
      {
        part: "WIMA MKS 2",
        kind: { en: "Metallised polyester (PET) film, radial, 5 mm pitch", ro: "Peliculă de poliester (PET) metalizată, radial, pas de 5 mm" },
        specs: { en: "1 nF to about 10 µF, 63 V to 400 V, self-healing", ro: "1 nF până la circa 10 µF, 63 V până la 400 V, autoregenerabil" },
        use: { en: "Coupling, general filters, through-hole boards", ro: "Cuplaj, filtre de uz general, plăci cu montaj prin găuri" },
      },
      {
        part: "WIMA MKP 2",
        kind: { en: "Metallised polypropylene film, radial, 5 mm pitch", ro: "Peliculă de polipropilenă metalizată, radial, pas de 5 mm" },
        specs: { en: "Very low losses, tan δ well under 0.1 %, stable with temperature", ro: "Pierderi foarte mici, tan δ mult sub 0,1 %, stabil la variații de temperatură" },
        use: { en: "Audio paths, precision filters, sample and hold, pulse circuits", ro: "Căi audio, filtre de precizie, eșantionare și memorare, circuite în impulsuri" },
      },
      {
        part: "Kemet R46",
        kind: { en: "X2 safety capacitor, metallised polypropylene", ro: "Condensator de siguranță X2, polipropilenă metalizată" },
        specs: { en: "Rated about 300 V AC across the line, certified for mains", ro: "Tensiune nominală de circa 300 V c.a., certificat pentru conectare directă la rețea" },
        use: { en: "EMI filters between line and neutral, capacitive droppers", ro: "Filtre EMI între fază și nul, alimentatoare cu condensator în serie" },
      },
    ],
    mistakes: [
      {
        wrong: { en: "Counting on the full label value of a small X5R or X7R part", ro: "Considerarea întregii valori marcate pentru un condensator X5R sau X7R în capsulă mică" },
        right: { en: "At its working voltage it can lose half or more. Read the DC-bias curve and use a higher voltage rating or a larger case.", ro: "La tensiunea de lucru, capacitatea poate scădea la jumătate sau mai mult. Se consultă curba capacitate-tensiune și se alege o tensiune nominală mai mare sau o capsulă mai mare." },
      },
      {
        wrong: { en: "Using X7R or Y5V in a timer, a filter or as crystal load capacitors", ro: "Folosirea dielectricului X7R sau Y5V într-un temporizator, într-un filtru sau pentru condensatoarele de sarcină ale unui cristal" },
        right: { en: "Their value moves with voltage and temperature by 15 % to 80 %. Use C0G or film there.", ro: "Capacitatea lor variază cu tensiunea și cu temperatura cu 15 % până la 80 %. În aceste circuite se folosesc C0G sau condensatoare cu peliculă." },
      },
      {
        wrong: { en: "Placing the decoupling capacitor at the end of a long track", ro: "Montarea condensatorului de decuplare la capătul unui traseu lung" },
        right: { en: "10 mm of track adds about 10 nH and makes the 100 nF useless above about 5 MHz. Keep it within a few millimetres of the pin.", ro: "Un traseu de 10 mm adaugă circa 10 nH, iar peste circa 5 MHz condensatorul de 100 nF devine ineficient. Condensatorul se plasează la câțiva milimetri de pin." },
      },
      {
        wrong: { en: "Putting a large ceramic near the board edge or a screw hole", ro: "Amplasarea unui condensator ceramic mare lângă marginea plăcii sau lângă o gaură de șurub" },
        right: { en: "When the board bends, the ceramic cracks and can short the rail. Turn it parallel to the edge, move it inward, or use soft-termination parts.", ro: "La îndoirea plăcii, ceramica se fisurează și poate pune alimentarea în scurtcircuit. Condensatorul se orientează paralel cu marginea, se mută spre interiorul plăcii sau se alege o variantă cu terminații flexibile." },
      },
    ],
    lessons: [
      { slug: "passive-components", section: "The capacitor" },
      { slug: "passive-components", section: "What is inside a capacitor" },
      { slug: "rc-circuit", section: "What a capacitor does" },
      { slug: "rc-circuit", section: "The time constant" },
      { slug: "ac-impedance", section: "Impedance of R, L and C" },
      { slug: "rc-filters-bode", section: "The low-pass filter" },
    ],
  },
  electrolytic: {
    params: [
      {
        name: { en: "Capacitance and tolerance", ro: "Capacitate și toleranță" },
        sym: "C_R",
        typical: { en: "1 µF to 100 000 µF, almost always ±20 %, measured at 120 Hz", ro: "1 µF până la 100 000 µF, aproape mereu ±20 %, măsurată la 120 Hz" },
        why: {
          en: "A 1000 µF part can be 800 µF when new, and loses more as it ages. Size the ripple for C × 0.8, and never use an electrolytic for precise timing.",
          ro: "Un condensator de 1000 µF poate avea doar 800 µF când este nou, iar capacitatea scade în continuare odată cu îmbătrânirea. Ondulația se calculează pentru C × 0,8, iar pentru temporizări precise nu se folosesc condensatoare electrolitice.",
        },
      },
      {
        name: { en: "Rated voltage", ro: "Tensiune nominală" },
        sym: "V_R",
        typical: { en: "6.3, 10, 16, 25, 35, 50, 63, 100 V; up to 450 V for mains bulk; surge voltage about 1.15 × V_R", ro: "6,3, 10, 16, 25, 35, 50, 63, 100 V; până la 450 V pentru filtrarea rețelei; tensiune de vârf admisă circa 1,15 × V_R" },
        why: {
          en: "The peak of DC plus ripple, at no load and at the highest mains, must stay under V_R. Running at 80 % or less of V_R also lowers the leakage.",
          ro: "Valoarea de vârf a tensiunii continue cu ondulația suprapusă, în regim de mers în gol și la tensiunea maximă a rețelei, trebuie să rămână sub V_R. Funcționarea la cel mult 80 % din V_R reduce și curentul de fugă.",
        },
      },
      {
        name: { en: "Rated ripple current", ro: "Curent de ondulație nominal" },
        sym: "I_R",
        typical: { en: "0.1 A for a 5 × 11 mm can to 3 A and more for 18 × 35 mm, given at 105 °C and 100 kHz or 120 Hz", ro: "0,1 A la o capsulă de 5 × 11 mm până la 3 A și peste la 18 × 35 mm, dat la 105 °C și 100 kHz sau 120 Hz" },
        why: {
          en: "The ripple current heats the part through its ESR. After a rectifier the RMS ripple current is about 1.5 to 2.5 times the DC load current, and it often decides the size, not the capacitance.",
          ro: "Curentul de ondulație încălzește condensatorul prin ESR. După un redresor, valoarea efectivă a curentului de ondulație este de circa 1,5 până la 2,5 ori curentul continuu de sarcină și adesea acest curent determină dimensiunea condensatorului, nu capacitatea.",
        },
      },
      {
        name: { en: "ESR and impedance", ro: "ESR și impedanță" },
        sym: "ESR, Z",
        typical: { en: "Standard aluminium 0.1 Ω to 2 Ω; low-ESR 20 mΩ to 100 mΩ; polymer 5 mΩ to 30 mΩ, at 100 kHz and 20 °C", ro: "Aluminiu standard 0,1 Ω până la 2 Ω; ESR mic 20 mΩ până la 100 mΩ; polimer 5 mΩ până la 30 mΩ, la 100 kHz și 20 °C" },
        why: {
          en: "At the output of a switching regulator the ripple voltage is about I_ripple × ESR. 1 A of ripple on 0.5 Ω gives 0.5 V. At −25 °C the ESR of a liquid electrolyte can rise several times.",
          ro: "La ieșirea unei surse în comutație, ondulația tensiunii este de circa I_ondulație × ESR: un curent de ondulație de 1 A pe 0,5 Ω produce 0,5 V. La −25 °C, ESR-ul unui condensator cu electrolit lichid poate crește de câteva ori.",
        },
      },
      {
        name: { en: "Endurance (load life)", ro: "Durată de viață sub sarcină" },
        sym: "L_0",
        typical: { en: "1000 h to 10 000 h at 85 °C or 105 °C, with rated voltage and ripple applied", ro: "1000 h până la 10 000 h la 85 °C sau 105 °C, cu tensiunea și ondulația nominală aplicate" },
        why: {
          en: "Life about doubles for every 10 °C below the rated temperature. 2000 h at 105 °C becomes about 64 000 h, over 7 years, at 55 °C. At the end the capacitance has dropped about 20 % and the ESR has doubled.",
          ro: "Durata de viață se dublează aproximativ la fiecare 10 °C sub temperatura nominală: 2000 h la 105 °C devin la 55 °C circa 64 000 h, adică peste 7 ani. La sfârșitul duratei de viață, capacitatea a scăzut cu circa 20 %, iar ESR-ul s-a dublat.",
        },
      },
      {
        name: { en: "Leakage current", ro: "Curent de fugă" },
        sym: "I_L",
        typical: { en: "Often I_L ≤ 0.01 × C × V or 3 µA, whichever is larger, after 2 minutes at V_R", ro: "Adesea I_L ≤ 0,01 × C × V sau 3 µA, valoarea mai mare dintre cele două, după 2 minute la V_R" },
        why: {
          en: "1000 µF at 16 V may leak up to 160 µA. That empties a coin cell in weeks, and a part stored for years can leak much more at the first power-up.",
          ro: "Un condensator de 1000 µF la 16 V poate avea un curent de fugă de până la 160 µA. Un astfel de curent descarcă o baterie tip pastilă în câteva săptămâni, iar un condensator depozitat mai mulți ani poate avea la prima punere sub tensiune un curent de fugă mult mai mare.",
        },
      },
      {
        name: { en: "Category temperature range", ro: "Domeniu de temperatură" },
        typical: { en: "−40 °C to 85 °C general purpose; −40 °C or −55 °C to 105 °C or 125 °C long-life and automotive", ro: "−40 °C până la 85 °C uz general; −40 °C sau −55 °C până la 105 °C sau 125 °C la seriile de viață lungă și auto" },
        why: {
          en: "Inside a closed case next to a regulator the can easily sits at 60 °C to 70 °C. A 105 °C series lasts about 4 times longer than an 85 °C series there.",
          ro: "Într-o carcasă închisă, lângă un regulator, temperatura condensatorului ajunge ușor la 60 °C până la 70 °C. În aceste condiții, o serie de 105 °C are o durată de viață de circa 4 ori mai mare decât una de 85 °C.",
        },
      },
    ],
    choose: [
      {
        title: { en: "Compute the capacitance from the ripple", ro: "Calculul capacității din ondulația admisă" },
        text: {
          en: "After a bridge rectifier, C = I / (2 × f_mains × ΔV). Then divide by 0.8 for the −20 % tolerance, or round up to the next standard value with margin.",
          ro: "După o punte redresoare, C = I / (2 × f_rețea × ΔV). Rezultatul se împarte la 0,8 pentru toleranța de −20 % sau se rotunjește în sus, cu marjă, la următoarea valoare standard.",
        },
      },
      {
        title: { en: "Set the voltage rating from the worst case", ro: "Stabilirea tensiunii nominale pentru cazul cel mai defavorabil" },
        text: {
          en: "Use the peak at no load and at +10 % mains. Choose V_R at least 1.25 times that, or the next standard rating up.",
          ro: "Se ia tensiunea de vârf în regim de mers în gol, la tensiunea rețelei majorată cu 10 %. V_R se alege de cel puțin 1,25 ori această valoare sau egală cu următoarea tensiune standard.",
        },
      },
      {
        title: { en: "Check the ripple current", ro: "Verificarea curentului de ondulație" },
        text: {
          en: "Estimate the RMS ripple current, about 2 times the DC load after a rectifier, or from the converter formula. The rated ripple current, corrected for frequency, must be larger. If not, put two capacitors in parallel.",
          ro: "Se estimează valoarea efectivă a curentului de ondulație: după un redresor, circa de 2 ori curentul continuu de sarcină, iar la un convertor, din relația de calcul a acestuia. Curentul de ondulație nominal, corectat în funcție de frecvență, trebuie să fie mai mare. În caz contrar, se montează două condensatoare în paralel.",
        },
      },
      {
        title: { en: "Compute the life at your temperature", ro: "Calculul duratei de viață la temperatura de funcționare" },
        text: {
          en: "L = L_0 × 2^((T_rated − T_actual) / 10). A device that runs all day for 10 years needs about 88 000 h. Prefer 105 °C series with 5000 h or more for power supplies.",
          ro: "L = L_0 × 2^((T_nominal − T_real) / 10). Un aparat care funcționează permanent timp de 10 ani necesită circa 88 000 h. Pentru surse de alimentare se preferă seriile de 105 °C cu 5000 h sau mai mult.",
        },
      },
      {
        title: { en: "Pick the technology for ESR", ro: "Alegerea tehnologiei în funcție de ESR" },
        text: {
          en: "Rectifier smoothing at 100 Hz: standard aluminium. Switching regulators at 100 kHz and up: low-ESR aluminium or polymer. Use tantalum only at 50 % of its voltage rating, or polymer tantalum.",
          ro: "Pentru filtrarea după redresor, la 100 Hz, sunt suficiente condensatoarele cu aluminiu obișnuite. Sursele în comutație de la 100 kHz în sus cer condensatoare cu aluminiu cu ESR mic sau cu polimer. Condensatoarele cu tantal se folosesc doar la 50 % din tensiunea nominală; altfel se aleg variantele cu tantal și polimer.",
        },
      },
      {
        title: { en: "Place it away from heat", ro: "Amplasarea departe de sursele de căldură" },
        text: {
          en: "Keep the can 5 mm or more from heatsinks, power resistors and transformers. Every 10 °C less doubles its life.",
          ro: "Condensatorul se plasează la cel puțin 5 mm de radiatoare, rezistoare de putere și transformatoare. Fiecare reducere a temperaturii cu 10 °C îi dublează durata de viață.",
        },
      },
    ],
    example: {
      title: { en: "Smoothing capacitor after a bridge rectifier, 12 V AC, 1 A", ro: "Condensator de filtrare după o punte redresoare, 12 V c.a., 1 A" },
      given: [
        { en: "Transformer 12 V RMS at full load, about 15 % higher at no load, 50 Hz mains", ro: "Transformator de 12 V efectivi la sarcină nominală, cu circa 15 % mai mult în gol, rețea de 50 Hz" },
        { en: "Bridge rectifier, 2 × 0.7 V drop", ro: "Punte redresoare, cădere 2 × 0,7 V" },
        { en: "Load 1 A DC, ripple at most 1.5 V peak to peak", ro: "Sarcină 1 A continuu, ondulație de cel mult 1,5 V vârf la vârf" },
        { en: "Ambient around the capacitor 55 °C", ro: "Temperatura în jurul condensatorului 55 °C" },
      ],
      steps: [
        { en: "Peak at full load: 12 × 1.414 − 1.4 = 15.6 V. Peak at no load: about 12 × 1.15 × 1.414 − 1.4 = 18.1 V, more with high mains.", ro: "Tensiunea de vârf la sarcină nominală: 12 × 1,414 − 1,4 = 15,6 V. Tensiunea de vârf în gol: circa 12 × 1,15 × 1,414 − 1,4 = 18,1 V, mai mult la tensiune ridicată a rețelei." },
        { en: "C = I / (2 × f × ΔV) = 1 / (2 × 50 × 1.5) = 6667 µF. With −20 % tolerance you need about 8300 µF nominal: take 10 000 µF.", ro: "C = I / (2 × f × ΔV) = 1 / (2 × 50 × 1,5) = 6667 µF. Ținând cont de toleranța de −20 %, este necesară o valoare nominală de circa 8300 µF, deci se alege 10 000 µF." },
        { en: "Voltage: 18.1 V at no load, about 20 V with +10 % mains. 20 × 1.25 = 25 V, so take the 35 V rating.", ro: "Tensiunea: 18,1 V în gol, circa 20 V la rețea +10 %. Cum 20 × 1,25 = 25 V, o tensiune nominală de 25 V ar fi chiar la limită, de aceea se alege 35 V." },
        {
          en: "Ripple current: about 2 × 1 A = 2 A RMS at 100 Hz. Two 4700 µF, 35 V cans in parallel share it, 1 A each, and give 9400 µF, which most 105 °C series handle at 100 Hz.",
          ro: "Curentul de ondulație: circa 2 × 1 A = 2 A efectivi la 100 Hz. Două condensatoare de 4700 µF, 35 V în paralel își împart acest curent, câte 1 A fiecare, și însumează 9400 µF. Majoritatea seriilor de 105 °C suportă 1 A la 100 Hz.",
        },
        { en: "Check the ripple with 9400 µF × 0.8 = 7520 µF: ΔV = 1 / (100 × 0.00752) = 1.33 V, under 1.5 V.", ro: "Verificarea ondulației cu capacitatea minimă, 9400 µF × 0,8 = 7520 µF: ΔV = 1 / (100 × 0,00752) = 1,33 V, sub 1,5 V." },
        {
          en: "Life: a 2000 h, 105 °C series at 55 °C gives 2000 × 2^5 = 64 000 h, about 7 years non-stop, before self-heating is counted. A 5000 h series gives 160 000 h.",
          ro: "Durata de viață: o serie de 2000 h la 105 °C, folosită la 55 °C, ajunge la 2000 × 2^5 = 64 000 h, adică circa 7 ani de funcționare continuă, fără a lua în calcul încălzirea proprie. O serie de 5000 h ajunge la 160 000 h.",
        },
      ],
      result: {
        en: "Two 4700 µF, 35 V, 105 °C, 5000 h capacitors in parallel, for example Panasonic FR or Nichicon UHE. The ripple stays under 1.4 V and each can carries about 1 A of ripple current.",
        ro: "Două condensatoare de 4700 µF, 35 V, 105 °C, 5000 h în paralel, de exemplu Panasonic FR sau Nichicon UHE. Ondulația rămâne sub 1,4 V, iar fiecare condensator preia un curent de ondulație de circa 1 A.",
      },
    },
    parts: [
      {
        part: "Panasonic FR series",
        kind: { en: "Aluminium electrolytic, radial, low ESR", ro: "Electrolitic cu aluminiu, radial, ESR mic" },
        specs: { en: "105 °C, 2000 h to 10 000 h, 6.3 V to 100 V, high ripple current", ro: "105 °C, 2000 h până la 10 000 h, 6,3 V până la 100 V, curent de ondulație mare" },
        use: { en: "Switching regulator inputs and outputs, long-life supplies", ro: "Intrările și ieșirile surselor în comutație, surse cu durată de viață mare" },
      },
      {
        part: "Panasonic FC series",
        kind: { en: "Aluminium electrolytic, radial, low impedance", ro: "Electrolitic cu aluminiu, radial, impedanță mică" },
        specs: { en: "105 °C, 1000 h to 5000 h, wide value range", ro: "105 °C, 1000 h până la 5000 h, gamă largă de valori" },
        use: { en: "General supply filtering and decoupling", ro: "Filtrare generală a alimentării și decuplare" },
      },
      {
        part: "Nichicon UHE series",
        kind: { en: "Aluminium electrolytic, radial, low impedance, long life", ro: "Electrolitic cu aluminiu, radial, impedanță mică, durată de viață mare" },
        specs: { en: "105 °C, 6.3 V to 100 V, ripple current rated at 100 kHz", ro: "105 °C, 6,3 V până la 100 V, curent de ondulație dat la 100 kHz" },
        use: { en: "Rectifier smoothing and power supplies", ro: "Filtrare după redresor și surse de alimentare" },
      },
      {
        part: "Panasonic OS-CON (SEPC, SVPF)",
        kind: { en: "Aluminium polymer, radial or SMD", ro: "Aluminiu cu polimer, radial sau SMD" },
        specs: { en: "ESR about 10 mΩ to 30 mΩ, stable at low temperature, 2.5 V to 35 V", ro: "ESR circa 10 mΩ până la 30 mΩ, stabil la temperaturi joase, 2,5 V până la 35 V" },
        use: { en: "Outputs of fast switching regulators, CPU and FPGA supplies", ro: "Ieșirile surselor în comutație de frecvență mare, alimentarea procesoarelor și a circuitelor FPGA" },
      },
      {
        part: "Kemet T520 (KO-CAP)",
        kind: { en: "Polymer tantalum, SMD", ro: "Tantal cu polimer, SMD" },
        specs: { en: "Low ESR, no wear-out of liquid electrolyte, derate to about 80 % of V_R", ro: "ESR mic, fără uscarea specifică electrolitului lichid, se folosește la cel mult circa 80 % din V_R" },
        use: { en: "Compact bulk capacitance on low-voltage rails", ro: "Capacitate de rezervor de volum mic pe liniile de tensiune joasă" },
      },
    ],
    mistakes: [
      {
        wrong: { en: "Choosing by capacitance and voltage only, ignoring ripple current", ro: "Alegerea condensatorului numai după capacitate și tensiune, fără verificarea curentului de ondulație" },
        right: { en: "Above its rated ripple the can runs hot, dries out and fails in months. Check I_R against about 2 times the load current after a rectifier.", ro: "Peste curentul de ondulație nominal, condensatorul se încălzește, electrolitul se usucă și piesa se defectează în câteva luni. După un redresor, I_R se compară cu circa de 2 ori curentul de sarcină." },
      },
      {
        wrong: { en: "Mounting an 85 °C part next to a heatsink", ro: "Montarea unui condensator de 85 °C lângă un radiator" },
        right: { en: "At 75 °C an 85 °C, 1000 h part lasts only about 2000 h, under 3 months non-stop. Use a 105 °C long-life series and keep it away from heat.", ro: "La 75 °C, un condensator de 85 °C și 1000 h are o durată de viață de doar circa 2000 h, sub 3 luni de funcționare continuă. Se alege o serie de 105 °C cu durată de viață mare, amplasată departe de sursele de căldură." },
      },
      {
        wrong: { en: "Running a solid tantalum at its full voltage rating", ro: "Folosirea unui condensator cu tantal solid la întreaga tensiune nominală" },
        right: { en: "A surge can short it and set it on fire. Run a MnO2 tantalum at 50 % of V_R or less, or use a polymer part.", ro: "O supratensiune de scurtă durată îl poate străpunge, iar condensatorul intră în scurtcircuit și se poate aprinde. Condensatoarele cu tantal și MnO2 se folosesc la cel mult 50 % din V_R; altfel se aleg variante cu polimer." },
      },
      {
        wrong: { en: "Fitting it backwards, or reading the tantalum stripe like an aluminium one", ro: "Montarea cu polaritate inversă sau interpretarea benzii de pe condensatorul cu tantal ca pe cea de pe condensatorul cu aluminiu" },
        right: { en: "On aluminium cans the stripe marks minus. On tantalum chips the bar marks plus. Check the footprint silkscreen before assembly.", ro: "La condensatoarele cu aluminiu, banda marchează terminalul negativ. La condensatoarele SMD cu tantal, bara marchează terminalul pozitiv. Înainte de asamblare se verifică marcajul de polaritate din serigrafia plăcii." },
      },
    ],
    lessons: [
      { slug: "passive-components", section: "The capacitor" },
      { slug: "passive-components", section: "What is inside a capacitor" },
      { slug: "diode-rectifier", section: "The half-wave rectifier" },
      { slug: "diode-rectifier", section: "The bridge rectifier" },
      { slug: "rc-circuit", section: "Discharging and the time to a threshold" },
    ],
  },
  inductor: {
    params: [
      {
        name: { en: "Inductance", ro: "Inductanță" },
        sym: "L",
        typical: { en: "1 µH to 100 µH for switching regulators, nH for RF, mH for audio and mains filters; E6 series", ro: "1 µH până la 100 µH pentru surse în comutație, nH pentru RF, mH pentru filtre audio și de rețea; seria E6" },
        why: {
          en: "In a buck converter L sets the current ripple, ΔI = (V_in − V_out) × D / (f × L). Half the inductance gives twice the ripple.",
          ro: "Într-un convertor coborâtor, inductanța determină ondulația curentului: ΔI = (V_in − V_out) × D / (f × L). La o inductanță de două ori mai mică, ondulația se dublează.",
        },
      },
      {
        name: { en: "Inductance tolerance", ro: "Toleranța inductanței" },
        typical: { en: "±20 % power inductors, ±10 % general, ±2 % to ±5 % RF", ro: "±20 % bobine de putere, ±10 % uz general, ±2 % până la ±5 % RF" },
        why: {
          en: "A −20 % part gives 25 % more ripple and a higher peak current. Size the saturation margin with the lowest L, not the nominal one.",
          ro: "O bobină cu abaterea de −20 % produce o ondulație cu 25 % mai mare și un curent de vârf mai mare. Marja față de saturație se calculează cu inductanța minimă, nu cu cea nominală.",
        },
      },
      {
        name: { en: "Saturation current", ro: "Curent de saturație" },
        sym: "I_sat",
        typical: { en: "0.1 A to 30 A; defined as the current where L drops by 10 %, 20 % or 30 %, depending on the maker", ro: "0,1 A până la 30 A; definit drept curentul la care L scade cu 10 %, 20 % sau 30 %, după producător" },
        why: {
          en: "Above I_sat a ferrite core loses its inductance in a few hundred milliamperes and the current spikes. Keep the peak current, not the average, under I_sat with a 20 % margin.",
          ro: "Peste I_sat, o bobină cu miez de ferită își pierde inductanța pe un interval de doar câteva sute de miliamperi, iar curentul crește brusc. Curentul de vârf, nu cel mediu, trebuie să rămână sub I_sat, cu o marjă de 20 %.",
        },
      },
      {
        name: { en: "Rated current (heating)", ro: "Curent nominal (încălzire)" },
        sym: "I_rms",
        typical: { en: "The current that heats the part by 40 °C, often a bit below or above I_sat", ro: "Curentul la care bobina se încălzește cu 40 °C, adesea puțin sub sau peste I_sat" },
        why: {
          en: "I_rms is a thermal limit, I_sat a magnetic one. Both must be checked: a part can be cool and saturated, or below saturation and too hot.",
          ro: "I_rms este o limită termică, iar I_sat una magnetică. Se verifică amândouă, deoarece o bobină poate fi saturată fără să se încălzească sau poate fi sub saturație, dar prea fierbinte.",
        },
      },
      {
        name: { en: "DC resistance", ro: "Rezistența înfășurării în curent continuu" },
        sym: "DCR",
        typical: { en: "5 mΩ to 50 mΩ for 2 A to 10 A power inductors; ohms for small signal parts", ro: "5 mΩ până la 50 mΩ la bobinele de putere de 2 A până la 10 A; ohmi la bobinele de semnal mic" },
        why: {
          en: "The copper loss is I² × DCR. At 3 A, 50 mΩ burns 0.45 W and costs about 3 % of a 15 W converter. Lower DCR means a larger part.",
          ro: "Pierderile în cupru sunt I² × DCR. La 3 A, o rezistență de 50 mΩ disipă 0,45 W, adică circa 3 % din puterea unui convertor de 15 W. Un DCR mai mic se obține doar cu o bobină mai mare.",
        },
      },
      {
        name: { en: "Self-resonant frequency", ro: "Frecvența de autorezonanță" },
        sym: "SRF",
        typical: { en: "10 MHz to 100 MHz for µH power inductors, GHz for nH RF parts", ro: "10 MHz până la 100 MHz la bobinele de putere de ordinul µH, GHz la piesele RF de ordinul nH" },
        why: {
          en: "The capacitance between turns resonates with L. Above the SRF the part acts as a capacitor, so a filter inductor must have its SRF well above the noise it must block.",
          ro: "Capacitatea dintre spire formează cu inductanța un circuit rezonant. Peste frecvența de autorezonanță, bobina are un caracter capacitiv, de aceea bobina unui filtru trebuie să aibă această frecvență mult peste frecvențele zgomotului pe care trebuie să-l atenueze.",
        },
      },
      {
        name: { en: "Core material and shielding", ro: "Materialul miezului și ecranarea" },
        typical: { en: "Ferrite drum (unshielded), shielded ferrite, metal composite (molded), iron powder toroid", ro: "Tambur de ferită (neecranat), ferită ecranată, compozit metalic (turnat), toroid din pulbere de fier" },
        why: {
          en: "An unshielded drum leaks field into nearby tracks and causes EMI. Metal composite parts saturate softly and are shielded, but have higher core losses above about 1 MHz.",
          ro: "O bobină cu tambur neecranat are un câmp de dispersie care se închide prin traseele vecine și produce perturbații electromagnetice. Bobinele din compozit metalic se saturează progresiv și sunt ecranate, dar au pierderi mai mari în miez peste circa 1 MHz.",
        },
      },
    ],
    choose: [
      {
        title: { en: "Compute L from the allowed ripple", ro: "Calculul inductanței din ondulația admisă" },
        text: {
          en: "For a buck converter aim for a ripple of 20 % to 40 % of the load current: L = (V_in − V_out) × D / (f × ΔI), with D = V_out / V_in. Take the nearest standard value.",
          ro: "La un convertor coborâtor, ondulația se alege de obicei între 20 % și 40 % din curentul de sarcină: L = (V_in − V_out) × D / (f × ΔI), cu D = V_out / V_in. Se alege apoi cea mai apropiată valoare standard.",
        },
      },
      {
        title: { en: "Compute the peak current", ro: "Calculul curentului de vârf" },
        text: {
          en: "I_peak = I_load + ΔI / 2, with ΔI from the lowest L (−20 %) and the highest V_in. Add the current limit of the regulator if it can reach it at start-up or in a short.",
          ro: "I_vârf = I_sarcină + ΔI / 2, cu ΔI calculat pentru L minim (−20 %) și V_in maxim. Dacă regulatorul poate ajunge la limita sa de curent la pornire sau în scurtcircuit, se ia în calcul și această limită.",
        },
      },
      {
        title: { en: "Pick I_sat above the peak", ro: "Alegerea curentului de saturație peste curentul de vârf" },
        text: {
          en: "I_sat at least 1.2 to 1.3 times I_peak at the hottest temperature, because I_sat of ferrite falls by 10 % to 20 % when hot.",
          ro: "La temperatura maximă de lucru, I_sat trebuie să fie de cel puțin 1,2 până la 1,3 ori I_vârf, deoarece curentul de saturație al feritei scade la cald cu 10 % până la 20 %.",
        },
      },
      {
        title: { en: "Check heating and DCR", ro: "Verificarea încălzirii și a rezistenței înfășurării" },
        text: {
          en: "I_rms of the part above the RMS current in the circuit, and I² × DCR under about 1 % to 2 % of the output power.",
          ro: "Curentul I_rms al bobinei trebuie să fie mai mare decât valoarea efectivă a curentului din circuit, iar pierderile I² × DCR trebuie să rămână sub circa 1 % până la 2 % din puterea de ieșire.",
        },
      },
      {
        title: { en: "Choose a shielded part near sensitive circuits", ro: "Bobine ecranate lângă circuitele sensibile" },
        text: {
          en: "Use shielded or molded inductors on boards with ADCs, radios or audio. Unshielded drums are cheaper but radiate.",
          ro: "Pe plăcile cu ADC, circuite radio sau audio se folosesc bobine ecranate sau turnate. Bobinele cu tambur neecranat sunt mai ieftine, dar radiază câmp magnetic.",
        },
      },
      {
        title: { en: "Check the SRF for filters", ro: "Verificarea frecvenței de autorezonanță la filtre" },
        text: {
          en: "For an LC or EMI filter, the SRF should be at least 10 times the highest frequency the filter must block. For wide-band noise above 30 MHz use a ferrite bead instead.",
          ro: "La un filtru LC sau EMI, frecvența de autorezonanță trebuie să fie de cel puțin 10 ori mai mare decât cea mai înaltă frecvență pe care filtrul trebuie să o atenueze. Pentru zgomotul de bandă largă de peste 30 MHz se folosește în schimb o perlă de ferită.",
        },
      },
    ],
    example: {
      title: { en: "Inductor for a 12 V to 5 V, 2 A buck converter", ro: "Bobină pentru un convertor coborâtor de la 12 V la 5 V, 2 A" },
      given: [
        { en: "V_in = 12 V, V_out = 5 V, I_load = 2 A", ro: "V_in = 12 V, V_out = 5 V, I_sarcină = 2 A" },
        { en: "Switching frequency 500 kHz", ro: "Frecvență de comutație 500 kHz" },
        { en: "Wanted ripple about 30 % of the load: 0.6 A", ro: "Ondulație dorită circa 30 % din sarcină: 0,6 A" },
        { en: "Board next to an ADC input, ambient up to 70 °C", ro: "Bobina se află lângă o intrare ADC, temperatura ambiantă este de până la 70 °C" },
      ],
      steps: [
        { en: "D = 5 / 12 = 0.417. L = (12 − 5) × 0.417 / (500 kHz × 0.6 A) = 2.92 / 300 000 = 9.7 µH. Take 10 µH.", ro: "D = 5 / 12 = 0,417. L = (12 − 5) × 0,417 / (500 kHz × 0,6 A) = 2,92 / 300 000 = 9,7 µH. Se alege 10 µH." },
        { en: "Ripple with 10 µH: 2.92 / (500 000 × 10 µH) = 0.58 A. With −20 % tolerance, 8 µH: 0.73 A.", ro: "Ondulația cu 10 µH: 2,92 / (500 000 × 10 µH) = 0,58 A. La abaterea de −20 %, adică 8 µH, ondulația ajunge la 0,73 A." },
        { en: "Peak current in the worst case: 2 + 0.73 / 2 = 2.37 A.", ro: "Curentul de vârf în cazul cel mai defavorabil: 2 + 0,73 / 2 = 2,37 A." },
        { en: "I_sat needed: 2.37 × 1.25 = 3.0 A or more, read at the hot end of the curve.", ro: "Curentul de saturație necesar: 2,37 × 1,25 = 3,0 A sau mai mult, citit pe curba corespunzătoare temperaturii maxime." },
        { en: "RMS current: √(2² + 0.58² / 12) = 2.01 A. Pick I_rms ≥ 2.5 A so the rise stays well under 40 °C.", ro: "Curentul efectiv: √(2² + 0,58² / 12) = 2,01 A. Se alege I_rms ≥ 2,5 A, astfel încât supratemperatura să rămână mult sub 40 °C." },
        { en: "DCR budget: 1 % of 10 W is 0.1 W, so DCR ≤ 0.1 / 2.01² = 25 mΩ.", ro: "Limita pentru DCR: 1 % din 10 W înseamnă 0,1 W, deci DCR ≤ 0,1 / 2,01² = 25 mΩ." },
      ],
      result: {
        en: "A 10 µH shielded or molded power inductor with I_sat ≥ 3 A, I_rms ≥ 2.5 A and DCR ≤ 25 mΩ, from a family such as Coilcraft XAL, Würth WE-PD or Bourns SRR in a 7 mm to 12 mm size. Shielding keeps the field away from the ADC.",
        ro: "O bobină de putere de 10 µH, ecranată sau turnată, cu I_sat ≥ 3 A, I_rms ≥ 2,5 A și DCR ≤ 25 mΩ, dintr-o familie ca Coilcraft XAL, Würth WE-PD sau Bourns SRR, cu latura de 7 până la 12 mm. Datorită ecranării, câmpul magnetic nu ajunge la ADC.",
      },
    },
    parts: [
      {
        part: "Würth WE-PD",
        kind: { en: "Shielded SMD power inductor, ferrite", ro: "Bobină de putere SMD ecranată, ferită" },
        specs: { en: "About 1 µH to 1000 µH, many sizes from 4 mm to 12 mm, ±20 %", ro: "Circa 1 µH până la 1000 µH, multe dimensiuni de la 4 mm la 12 mm, ±20 %" },
        use: { en: "Buck and boost converters, LC filters", ro: "Convertoare coborâtoare și ridicătoare, filtre LC" },
      },
      {
        part: "Bourns SRR series",
        kind: { en: "Shielded SMD power inductor, ferrite drum with sleeve", ro: "Bobină de putere SMD ecranată, tambur de ferită cu manșon" },
        specs: { en: "µH to mH, sizes such as 7 × 7 mm and 12 × 12 mm, ±20 %", ro: "De la µH la mH, dimensiuni ca 7 × 7 mm și 12 × 12 mm, ±20 %" },
        use: { en: "General DC/DC converters at low cost", ro: "Convertoare c.c./c.c. de uz general, cu cost redus" },
      },
      {
        part: "Coilcraft XAL series",
        kind: { en: "Molded metal composite power inductor", ro: "Bobină de putere turnată din compozit metalic" },
        specs: { en: "Soft saturation, low DCR, shielded, high current for its size", ro: "Saturație progresivă, DCR mic, ecranată, curent mare raportat la dimensiuni" },
        use: { en: "High-current converters for processors and automotive boards", ro: "Convertoare de curent mare pentru procesoare și plăci auto" },
      },
      {
        part: "Murata BLM18 series",
        kind: { en: "SMD ferrite bead, 0603", ro: "Perlă de ferită SMD, 0603" },
        specs: { en: "Specified as impedance at 100 MHz, for example 120 Ω to 1 kΩ, resistive at high frequency", ro: "Specificată prin impedanța la 100 MHz, de exemplu 120 Ω până la 1 kΩ, rezistivă la frecvențe mari" },
        use: { en: "Filtering supply pins of ADCs, PLLs and radios", ro: "Filtrarea pinilor de alimentare ai ADC-urilor, PLL-urilor și circuitelor radio" },
      },
      {
        part: "Würth WE-CMB",
        kind: { en: "Common-mode choke, toroid or bobbin", ro: "Bobină de mod comun, pe toroid sau pe carcasă" },
        specs: { en: "mH range, two windings, rated for mains voltage", ro: "Inductanțe de ordinul mH, două înfășurări, izolație pentru tensiunea rețelei" },
        use: { en: "Mains EMI filters together with X and Y capacitors", ro: "Filtre EMI de rețea, împreună cu condensatoare X și Y" },
      },
    ],
    mistakes: [
      {
        wrong: { en: "Choosing the inductor by inductance and average current only", ro: "Alegerea bobinei numai după inductanță și curentul mediu" },
        right: { en: "The peak current saturates the core. Check I_sat against I_load + ΔI / 2 with margin, and the current limit of the regulator.", ro: "Miezul se saturează la curentul de vârf. I_sat se compară, cu marjă, cu I_sarcină + ΔI / 2 și cu limita de curent a regulatorului." },
      },
      {
        wrong: { en: "Treating I_rms and I_sat as the same thing", ro: "Confundarea curentului I_rms cu curentul de saturație I_sat" },
        right: { en: "I_rms is set by heating, I_sat by the core. Use the lower one as the real limit of the part.", ro: "I_rms este limitat de încălzire, iar I_sat de miez. Limita reală a bobinei este cea mai mică dintre cele două valori." },
      },
      {
        wrong: { en: "Placing an unshielded inductor under an ADC or a crystal", ro: "Amplasarea unei bobine neecranate sub un ADC sau un cristal" },
        right: { en: "Its stray field couples into tracks at the switching frequency. Use a shielded part and keep sensitive tracks away from the switch node.", ro: "Câmpul de dispersie al bobinei induce în trasee perturbații la frecvența de comutație. Se folosește o bobină ecranată, iar traseele sensibile se duc departe de nodul de comutație." },
      },
      {
        wrong: { en: "Switching off a coil with no path for its current", ro: "Întreruperea curentului printr-o bobină fără o cale de descărcare" },
        right: { en: "v = L × di/dt rises to hundreds of volts and kills the transistor. Add a flyback diode or let the converter's switch structure carry the current.", ro: "Tensiunea v = L × di/dt crește la sute de volți și distruge tranzistorul. Se montează o diodă de descărcare sau curentul este preluat de structura de comutație a convertorului." },
      },
    ],
    lessons: [
      { slug: "passive-components", section: "The coil" },
      { slug: "passive-components", section: "What is inside a coil" },
      { slug: "rl-circuit", section: "What a coil does" },
      { slug: "rl-circuit", section: "Energy in the magnetic field" },
      { slug: "rl-circuit", section: "Switching off and the flyback diode" },
      { slug: "ac-impedance", section: "Impedance of R, L and C" },
    ],
  },
  transformer: {
    params: [
      {
        name: { en: "Rated power", ro: "Putere nominală" },
        sym: "S",
        typical: { en: "0.35 VA to 30 VA PCB types, 10 VA to 1 kVA chassis and toroidal types", ro: "0,35 VA până la 30 VA la tipurile pentru montaj pe placă, 10 VA până la 1 kVA la tipurile de șasiu și toroidale" },
        why: {
          en: "The rating is in VA, the product of RMS voltage and RMS current. A rectifier with a capacitor draws short current peaks, so the secondary RMS current is about 1.6 to 1.8 times the DC load current.",
          ro: "Puterea aparentă se exprimă în VA și este produsul dintre valorile efective ale tensiunii și curentului. Un redresor cu condensator de filtrare absoarbe curent în impulsuri scurte, astfel că valoarea efectivă a curentului din secundar este de circa 1,6 până la 1,8 ori curentul continuu de sarcină.",
        },
      },
      {
        name: { en: "Primary voltage and frequency", ro: "Tensiunea primarului și frecvența" },
        sym: "V_pri, f",
        typical: { en: "230 V 50/60 Hz, 115 V, or dual primary 2 × 115 V; switching types 20 kHz to 500 kHz", ro: "230 V 50/60 Hz, 115 V sau primar dublu 2 × 115 V; tipurile pentru comutație 20 kHz până la 500 kHz" },
        why: {
          en: "A 50 Hz transformer on 60 Hz is fine, a 60 Hz one on 50 Hz runs hotter and can saturate. A mains transformer is useless at tens of kHz, because of its iron losses and leakage inductance, and a ferrite one at 50 Hz saturates at once.",
          ro: "Un transformator de 50 Hz funcționează fără probleme la 60 Hz, dar unul de 60 Hz se încălzește mai mult la 50 Hz și se poate satura. Un transformator de rețea nu poate lucra la zeci de kHz, din cauza pierderilor în tole și a inductanței de scăpări, iar unul cu miez de ferită se saturează imediat la 50 Hz.",
        },
      },
      {
        name: { en: "Secondary voltage at rated load", ro: "Tensiunea secundarului la sarcină nominală" },
        sym: "V_sec",
        typical: { en: "6, 9, 12, 15, 18, 24 V RMS, single or dual (2 × 12 V) windings", ro: "6, 9, 12, 15, 18, 24 V efectivi, înfășurare simplă sau dublă (2 × 12 V)" },
        why: {
          en: "The label voltage is RMS at full load. The peak after a bridge is V_sec × 1.414 − 1.4 V, so 12 V AC gives about 15.6 V DC on the capacitor.",
          ro: "Tensiunea marcată este valoarea efectivă la sarcină nominală. După o punte redresoare, tensiunea de vârf este V_sec × 1,414 − 1,4 V, deci dintr-un secundar de 12 V c.a. se obțin pe condensator circa 15,6 V c.c.",
        },
      },
      {
        name: { en: "Voltage regulation (no-load rise)", ro: "Variația tensiunii cu sarcina (creșterea la mers în gol)" },
        typical: { en: "About 25 % to 40 % for 1 VA, 10 % to 20 % for 10 VA to 30 VA, 5 % to 10 % for 100 VA and more", ro: "Circa 25 % până la 40 % la 1 VA, 10 % până la 20 % la 10 VA până la 30 VA, 5 % până la 10 % de la 100 VA în sus" },
        why: {
          en: "Small transformers have high winding resistance, so the voltage rises at light load. The capacitor and the regulator must take the no-load voltage plus 10 % high mains.",
          ro: "Transformatoarele mici au înfășurări cu rezistență mare, de aceea tensiunea secundarului crește la sarcini mici. Condensatorul și regulatorul trebuie să suporte tensiunea de mers în gol la o tensiune a rețelei cu 10 % peste cea nominală.",
        },
      },
      {
        name: { en: "Isolation test voltage", ro: "Tensiune de încercare a izolației" },
        sym: "V_iso",
        typical: { en: "4 kV AC primary to secondary for safety isolating types to EN 61558; 1.5 kV to 3 kV for SMPS parts", ro: "4 kV c.a. între primar și secundar la tipurile de separare de siguranță după EN 61558; 1,5 kV până la 3 kV la piesele pentru surse în comutație" },
        why: {
          en: "The secondary is safe to touch only if the transformer is a certified safety isolating type. Also keep 6 mm or more of creepage between primary and secondary tracks on the board.",
          ro: "Secundarul poate fi atins fără pericol numai dacă transformatorul este certificat ca transformator de separare de siguranță. În plus, pe placă se păstrează o distanță de conturnare de cel puțin 6 mm între traseele primarului și cele ale secundarului.",
        },
      },
      {
        name: { en: "Inrush current", ro: "Curent de pornire" },
        typical: { en: "EI types several times rated current; toroids 20 to 50 times, for one half-cycle", ro: "La tipurile EI, de câteva ori curentul nominal; la toroide, de 20 până la 50 de ori, timp de o semiperioadă" },
        why: {
          en: "Switched on near a zero crossing, the core saturates for the first half-cycle. A fast fuse blows, so use a slow (T) fuse or an NTC inrush limiter on large toroids.",
          ro: "La conectarea în apropierea trecerii tensiunii prin zero, miezul se saturează în prima semiperioadă. O siguranță rapidă s-ar arde, de aceea se folosește o siguranță cu caracteristică lentă (T), iar la toroidele mari un termistor NTC pentru limitarea curentului de pornire.",
        },
      },
      {
        name: { en: "Efficiency and no-load loss", ro: "Randament și pierderi în gol" },
        sym: "η",
        typical: { en: "About 60 % to 75 % at 5 VA, 85 % to 90 % at 100 VA EI, 90 % to 95 % toroidal", ro: "Circa 60 % până la 75 % la 5 VA, 85 % până la 90 % la 100 VA EI, 90 % până la 95 % toroidal" },
        why: {
          en: "The losses become heat inside the case. A 30 VA EI transformer can waste 1 W or more even with no load, which matters for standby limits.",
          ro: "Pierderile se transformă în căldură în interiorul carcasei. Un transformator EI de 30 VA poate avea pierderi de 1 W sau mai mult chiar la mers în gol, ceea ce contează la încadrarea în limitele de consum în regim de așteptare.",
        },
      },
      {
        name: { en: "Insulation class and short-circuit behaviour", ro: "Clasa de izolație și comportarea la scurtcircuit" },
        typical: { en: "Class B 130 °C, F 155 °C, H 180 °C; short-circuit proof, fail-safe or with a thermal fuse", ro: "Clasa B 130 °C, F 155 °C, H 180 °C; rezistent la scurtcircuit, sigur la defect sau cu siguranță termică" },
        why: {
          en: "The class is the highest winding temperature. Small short-circuit proof types limit the current by their own resistance. Others need a fuse on the primary or a built-in thermal fuse.",
          ro: "Clasa de izolație indică temperatura maximă admisă a înfășurării. Transformatoarele mici rezistente la scurtcircuit își limitează curentul prin rezistența proprie a înfășurărilor. Celelalte necesită o siguranță pe primar sau o siguranță termică încorporată.",
        },
      },
    ],
    choose: [
      {
        title: { en: "Work back from the regulator input", ro: "Calculul pornind de la intrarea regulatorului" },
        text: {
          en: "The lowest capacitor voltage, at −10 % mains and full load minus the ripple, must stay above V_out plus the dropout of the regulator, for example 12 V + 2.5 V for a 7812.",
          ro: "Tensiunea minimă pe condensator, la rețea −10 % și sarcină maximă, după scăderea ondulației, trebuie să rămână peste V_out plus căderea minimă de tensiune a regulatorului, de exemplu 12 V + 2,5 V pentru un 7812.",
        },
      },
      {
        title: { en: "Pick the secondary voltage", ro: "Alegerea tensiunii secundarului" },
        text: {
          en: "V_sec ≥ (V_min,cap + ripple + 1.4 V) / (1.414 × 0.9). Do not take much more, because every extra volt becomes heat in a linear regulator.",
          ro: "V_sec ≥ (V_min,cond + ondulație + 1,4 V) / (1,414 × 0,9). Tensiunea nu se alege cu mult peste această valoare, deoarece fiecare volt în plus se transformă în căldură într-un regulator liniar.",
        },
      },
      {
        title: { en: "Size the VA with the rectifier factor", ro: "Dimensionarea puterii cu factorul redresorului" },
        text: {
          en: "With a bridge and a capacitor, S ≈ V_sec × 1.8 × I_DC. Round up to the next standard rating.",
          ro: "Cu punte redresoare și condensator de filtrare, S ≈ V_sec × 1,8 × I_c.c. Rezultatul se rotunjește în sus la următoarea putere standard.",
        },
      },
      {
        title: { en: "Check the no-load voltage", ro: "Verificarea tensiunii la mers în gol" },
        text: {
          en: "Add the regulation figure from the datasheet and 10 % high mains to find the highest capacitor voltage. Pick the capacitor and regulator ratings from that.",
          ro: "Tensiunea maximă pe condensator se obține adăugând creșterea la mers în gol din foaia de catalog și creșterea de 10 % a tensiunii rețelei. După această valoare se aleg tensiunile nominale ale condensatorului și regulatorului.",
        },
      },
      {
        title: { en: "Choose isolation and protection", ro: "Alegerea izolației și a protecției" },
        text: {
          en: "Use a safety isolating transformer to EN 61558 for anything a user can touch. Fuse the primary with a T fuse of about 1.5 to 2 times the primary current.",
          ro: "Pentru orice circuit accesibil utilizatorului se folosește un transformator de separare de siguranță conform EN 61558. Primarul se protejează cu o siguranță T de circa 1,5 până la 2 ori curentul primarului.",
        },
      },
    ],
    example: {
      title: { en: "Transformer for a 12 V, 1 A linear supply with a 7812", ro: "Transformator pentru o sursă liniară de 12 V, 1 A cu 7812" },
      given: [
        { en: "Mains 230 V ±10 %, 50 Hz", ro: "Rețea 230 V ±10 %, 50 Hz" },
        { en: "Load 1 A at 12 V from a 7812, dropout 2.5 V", ro: "Sarcină 1 A la 12 V dintr-un 7812, cădere minimă 2,5 V" },
        { en: "Bridge rectifier, 4700 µF ±20 % smoothing capacitor", ro: "Punte redresoare, condensator de filtrare de 4700 µF ±20 %" },
      ],
      steps: [
        { en: "Ripple with the lowest capacitance, 3760 µF: ΔV = 1 / (2 × 50 × 0.00376) = 2.66 V.", ro: "Ondulația cu capacitatea minimă, 3760 µF: ΔV = 1 / (2 × 50 × 0,00376) = 2,66 V." },
        { en: "The valley must stay above 12 + 2.5 = 14.5 V, so the peak must be at least 14.5 + 2.66 = 17.2 V at low mains.", ro: "Valoarea minimă a tensiunii pe condensator trebuie să rămână peste 12 + 2,5 = 14,5 V, deci la rețea minimă tensiunea de vârf trebuie să fie de cel puțin 14,5 + 2,66 = 17,2 V." },
        { en: "Try 15 V: peak at full load 15 × 1.414 − 1.4 = 19.8 V, at −10 % mains 17.7 V. That is above 17.2 V, so 15 V works. 12 V would give only 13.9 V at low mains and fail.", ro: "Se încearcă un secundar de 15 V: tensiunea de vârf la sarcină nominală este 15 × 1,414 − 1,4 = 19,8 V, iar la rețea −10 %, 17,7 V. Valoarea depășește 17,2 V, deci secundarul de 15 V este potrivit. Un secundar de 12 V ar da la rețea minimă doar 13,9 V, insuficient." },
        { en: "VA: 15 V × 1.8 × 1 A = 27 VA. Take 30 VA.", ro: "Puterea: 15 V × 1,8 × 1 A = 27 VA. Se alege un transformator de 30 VA." },
        {
          en: "No-load voltage with about 15 % regulation and +10 % mains: 15 × 1.15 × 1.1 = 19 V RMS, peak 19 × 1.414 − 1.4 = 25.4 V. Use a 35 V capacitor. The 7812 accepts up to 35 V input.",
          ro: "Tensiunea la mers în gol, cu o creștere de circa 15 % și rețea +10 %: 15 × 1,15 × 1,1 = 19 V efectivi, cu valoarea de vârf 19 × 1,414 − 1,4 = 25,4 V. Se alege un condensator de 35 V. Regulatorul 7812 admite la intrare până la 35 V.",
        },
        { en: "Primary current: 30 VA / 230 V = 0.13 A at full load. A T200mA fuse rides through the inrush.", ro: "Curentul primarului: 30 VA / 230 V = 0,13 A la sarcină maximă. O siguranță T200mA suportă curentul de pornire fără să se ardă." },
      ],
      result: {
        en: "A 30 VA, 230 V to 15 V safety isolating transformer, such as a Block or Hahn PCB type or a small toroid, with a T200mA primary fuse and a 4700 µF, 35 V capacitor. The 7812 sees 15.0 V to 25.4 V.",
        ro: "Un transformator de separare de siguranță de 30 VA, de la 230 V la 15 V, de exemplu un model pentru montaj pe placă Block sau Hahn ori un toroid mic, cu o siguranță T200mA pe primar și un condensator de 4700 µF, 35 V. Tensiunea la intrarea regulatorului 7812 este cuprinsă între 15,0 V și 25,4 V.",
      },
    },
    parts: [
      {
        part: "Block VB series",
        kind: { en: "Encapsulated PCB transformer, EI core", ro: "Transformator încapsulat pentru montaj pe placă, miez EI" },
        specs: { en: "From under 1 VA to about 30 VA, safety isolating, short-circuit proof versions", ro: "De la sub 1 VA la circa 30 VA, de separare de siguranță, variante rezistente la scurtcircuit" },
        use: { en: "Small linear supplies on the board", ro: "Surse liniare mici pe placă" },
      },
      {
        part: "Hahn BV EI series",
        kind: { en: "Encapsulated PCB transformer, EI core", ro: "Transformator încapsulat pentru montaj pe placă, miez EI" },
        specs: { en: "A few VA to about 25 VA, single or dual secondary, to EN 61558", ro: "Câțiva VA până la circa 25 VA, secundar simplu sau dublu, după EN 61558" },
        use: { en: "Controllers, meters and small appliances", ro: "Controlere, aparate de măsură și aparate mici" },
      },
      {
        part: "Myrra 44 series",
        kind: { en: "Encapsulated PCB transformer", ro: "Transformator încapsulat pentru montaj pe placă" },
        specs: { en: "Low profile, a few VA, safety isolating", ro: "Înălțime redusă, câțiva VA, de separare de siguranță" },
        use: { en: "Standby and auxiliary supplies", ro: "Surse pentru regimul de așteptare și surse auxiliare" },
      },
      {
        part: "Talema 70000 series",
        kind: { en: "Toroidal mains transformer", ro: "Transformator toroidal de rețea" },
        specs: { en: "Roughly 15 VA to 500 VA, low stray field, high efficiency, large inrush", ro: "Circa 15 VA până la 500 VA, câmp de dispersie mic, randament mare, curent de pornire mare" },
        use: { en: "Audio amplifiers and lab supplies", ro: "Amplificatoare audio și surse de laborator" },
      },
      {
        part: "Würth WE-FLEX / Midcom 750 series",
        kind: { en: "Ferrite transformers for switching supplies", ro: "Transformatoare cu ferită pentru surse în comutație" },
        specs: { en: "Flyback and forward types, 100 kHz range, matched to specific controller ICs", ro: "Tipuri flyback și forward, pentru frecvențe în jur de 100 kHz, proiectate pentru anumite circuite integrate de comandă" },
        use: { en: "Isolated DC/DC and offline switching supplies", ro: "Convertoare c.c./c.c. izolate și surse în comutație de la rețea" },
      },
    ],
    mistakes: [
      {
        wrong: { en: "Sizing the VA as V_sec × I_DC", ro: "Dimensionarea puterii transformatorului ca V_sec × I_c.c." },
        right: { en: "The capacitor makes the current peaky, so the RMS current is about 1.8 times I_DC. A 12 VA transformer for a 12 V, 1 A load overheats; 12 V × 1.8 × 1 A = 21.6 VA, so use 25 VA.", ro: "Din cauza condensatorului, curentul are forma unor impulsuri, iar valoarea lui efectivă este de circa 1,8 ori I_c.c. Un transformator de 12 VA pentru o sarcină de 12 V, 1 A se supraîncălzește; cum 12 V × 1,8 × 1 A = 21,6 VA, este necesar un transformator de 25 VA." },
      },
      {
        wrong: { en: "Rating the capacitor and regulator for the full-load voltage", ro: "Alegerea condensatorului și a regulatorului după tensiunea la sarcină nominală" },
        right: { en: "With no load and high mains a small transformer gives 20 % to 30 % more. Size the parts for that.", ro: "La mers în gol și la tensiune ridicată a rețelei, un transformator mic dă o tensiune cu 20 % până la 30 % mai mare. Componentele se dimensionează pentru această tensiune." },
      },
      {
        wrong: { en: "Fusing a toroid with a fast fuse at its rated current", ro: "Protejarea unui transformator toroidal cu o siguranță rapidă dimensionată la curentul nominal" },
        right: { en: "The first half-cycle can draw 20 to 50 times the rated current. Use a T fuse and, above about 200 VA, an NTC or soft-start circuit.", ro: "În prima semiperioadă, curentul absorbit poate fi de 20 până la 50 de ori mai mare decât cel nominal. Se folosește o siguranță T, iar peste circa 200 VA, un termistor NTC sau un circuit de pornire lentă." },
      },
      {
        wrong: { en: "Assuming any transformer makes the secondary safe to touch", ro: "Presupunerea că orice transformator face secundarul sigur la atingere" },
        right: { en: "Only a safety isolating type with 4 kV isolation and enough creepage on the board is safe. Autotransformers give no isolation at all.", ro: "Este sigur doar un transformator de separare de siguranță, cu izolație de 4 kV și distanțe de conturnare suficiente pe placă. Autotransformatoarele nu asigură nicio separare galvanică." },
      },
    ],
    lessons: [
      { slug: "passive-components", section: "Transformers and fuses" },
      { slug: "passive-components", section: "What is inside a coil" },
      { slug: "diode-rectifier", section: "The half-wave rectifier" },
      { slug: "diode-rectifier", section: "The bridge rectifier" },
      { slug: "ac-impedance", section: "Describing a sine wave" },
    ],
  },
  fuse: {
    params: [
      {
        name: { en: "Rated current", ro: "Curent nominal" },
        sym: "I_N",
        typical: { en: "50 mA to 16 A for 5 × 20 mm, 1 A to 40 A for blade fuses, from the 1-1.25-1.6-2-2.5-3.15-4-5-6.3-8-10 series", ro: "50 mA până la 16 A la 5 × 20 mm, 1 A până la 40 A la siguranțele auto cu lamele, din seria 1-1,25-1,6-2-2,5-3,15-4-5-6,3-8-10" },
        why: {
          en: "A fuse is not a precise switch at I_N. An IEC 5 × 20 mm fuse carries 1.5 × I_N for an hour, and only melts quickly at several times I_N.",
          ro: "Siguranța nu întrerupe circuitul exact la I_N. O siguranță IEC de 5 × 20 mm suportă 1,5 × I_N timp de o oră, iar elementul fuzibil se topește rapid doar la un curent de câteva ori mai mare decât I_N.",
        },
      },
      {
        name: { en: "Time-current characteristic", ro: "Caracteristică timp-curent" },
        typical: { en: "FF very fast, F fast, M medium, T time-lag, TT very slow; automotive blade fuses are fast-acting but tolerate short overloads (0.15 s to 5 s at 2 × I_N)", ro: "FF foarte rapidă, F rapidă, M medie, T lentă, TT foarte lentă; siguranțele auto cu lamele sunt rapide, dar suportă suprasarcini scurte (0,15 s până la 5 s la 2 × I_N)" },
        why: {
          en: "At 10 × I_N an F fuse opens in a few milliseconds and a T fuse in tens of milliseconds. Motors, lamps, transformers and capacitor banks need T. Semiconductors and fine wires need F.",
          ro: "La 10 × I_N, o siguranță F întrerupe circuitul în câteva milisecunde, iar una T în zeci de milisecunde. Motoarele, lămpile cu incandescență, transformatoarele și bateriile de condensatoare necesită caracteristica T, iar semiconductoarele și conductoarele subțiri, caracteristica F.",
        },
      },
      {
        name: { en: "Melting integral", ro: "Integrala de topire" },
        sym: "I²t",
        typical: { en: "From under 0.1 A²s for small F fuses to tens or hundreds of A²s for T fuses of a few amperes", ro: "De la sub 0,1 A²s la siguranțele F mici până la zeci sau sute de A²s la siguranțele T de câțiva amperi" },
        why: {
          en: "It measures the energy that melts the element. A repeated start-up pulse should use at most about 20 % to 30 % of it, or the element fatigues and opens after some thousands of starts.",
          ro: "Integrala de topire este o măsură a energiei necesare topirii elementului fuzibil. Un impuls de pornire care se repetă trebuie să reprezinte cel mult circa 20 % până la 30 % din această valoare, altfel elementul fuzibil obosește și se întrerupe după câteva mii de porniri.",
        },
      },
      {
        name: { en: "Rated voltage", ro: "Tensiune nominală" },
        sym: "V_N",
        typical: { en: "250 V AC for 5 × 20 mm, 32 V DC for car blade fuses, 58 V DC for truck types", ro: "250 V c.a. la 5 × 20 mm, 32 V c.c. la siguranțele auto cu lamele, 58 V c.c. la tipurile pentru camioane" },
        why: {
          en: "The fuse must quench the arc when it opens. A DC arc does not cross zero, so a fuse rated 250 V AC may have a much lower DC rating, or none. Read the DC line.",
          ro: "La întrerupere, siguranța trebuie să stingă arcul electric. În curent continuu, curentul arcului nu trece prin zero, de aceea o siguranță de 250 V c.a. poate avea o tensiune nominală în c.c. mult mai mică sau poate să nu fie specificată deloc pentru c.c. Se verifică rândul pentru c.c. din foaia de catalog.",
        },
      },
      {
        name: { en: "Breaking capacity", ro: "Capacitate de rupere" },
        typical: { en: "Glass 5 × 20 mm: 35 A or 10 × I_N at 250 V AC; ceramic sand-filled: 1500 A; blade: about 1000 A at 32 V DC", ro: "Sticlă 5 × 20 mm: 35 A sau 10 × I_N la 250 V c.a.; ceramică cu nisip: 1500 A; cu lamele: circa 1000 A la 32 V c.c." },
        why: {
          en: "It is the largest fault current the fuse can stop safely. A short on the mains input can exceed 35 A, so a glass fuse may shatter. Use a ceramic one right at the mains inlet.",
          ro: "Capacitatea de rupere este cel mai mare curent de defect pe care siguranța îl poate întrerupe fără risc. La un scurtcircuit la intrarea de rețea, curentul poate depăși 35 A, iar o siguranță cu corp de sticlă se poate sparge. De aceea, la intrarea de rețea se montează o siguranță ceramică.",
        },
      },
      {
        name: { en: "Temperature derating", ro: "Reducerea curentului admis cu temperatura" },
        typical: { en: "About 100 % at 25 °C, roughly 85 % to 90 % at 70 °C; run at 75 % of I_N or less", ro: "Circa 100 % la 25 °C, aproximativ 85 % până la 90 % la 70 °C; încărcare de cel mult 75 % din I_N" },
        why: {
          en: "The element melts from heat, so a hot box makes it blow earlier. A 3 A load in a 70 °C enclosure needs about a 5 A fuse, not a 3.15 A one.",
          ro: "Elementul fuzibil se topește prin încălzire, așa că într-o carcasă fierbinte siguranța se arde mai devreme. O sarcină de 3 A într-o carcasă cu 70 °C necesită o siguranță de circa 5 A, nu una de 3,15 A.",
        },
      },
      {
        name: { en: "Resettable PTC: hold and trip current", ro: "PTC resetabil: curent de menținere și de declanșare" },
        sym: "I_hold, I_trip",
        typical: { en: "I_hold 0.1 A to 9 A, I_trip about 2 × I_hold, 6 V to 60 V max, trips in seconds", ro: "I_hold 0,1 A până la 9 A, I_trip circa 2 × I_hold, tensiune maximă 6 V până la 60 V, timp de declanșare de ordinul secundelor" },
        why: {
          en: "A PTC resets by itself after the fault is removed, so it suits USB ports and user-shorted outputs. It is slow, has 0.05 Ω to a few ohms in series, and its hold current falls by about 20 % to 30 % at 70 °C.",
          ro: "Un PTC își revine singur după înlăturarea defectului, de aceea este potrivit pentru porturi USB și pentru ieșiri pe care utilizatorul le poate pune în scurtcircuit. Acționează lent, introduce în serie o rezistență de 0,05 Ω până la câțiva ohmi, iar curentul lui de menținere scade cu circa 20 % până la 30 % la 70 °C.",
        },
      },
    ],
    choose: [
      {
        title: { en: "Know what you protect", ro: "Stabilirea elementului protejat" },
        text: {
          en: "A fuse protects the wiring and prevents fire, not the electronics behind it. The fuse rating must be at or below the current rating of the thinnest wire it feeds.",
          ro: "Siguranța protejează conductoarele și previne incendiile; ea nu protejează electronica din aval. Curentul nominal al siguranței trebuie să fie cel mult egal cu curentul admisibil al celui mai subțire conductor alimentat prin ea.",
        },
      },
      {
        title: { en: "Compute the minimum rating", ro: "Calculul curentului nominal minim" },
        text: {
          en: "I_N ≥ I_load / (0.75 × temperature factor). With 2 A at 60 °C and a factor of 0.9: I_N ≥ 2 / 0.675 = 2.96 A, so 3.15 A.",
          ro: "I_N ≥ I_sarcină / (0,75 × factorul de temperatură). Cu 2 A la 60 °C și un factor de 0,9: I_N ≥ 2 / 0,675 = 2,96 A, deci 3,15 A.",
        },
      },
      {
        title: { en: "Check the inrush pulse", ro: "Verificarea impulsului de pornire" },
        text: {
          en: "Estimate the start-up I²t, for example peak² × duration for a flat pulse. The fuse's melting I²t must be at least 4 to 5 times larger. If not, go to T or to the next rating.",
          ro: "Se estimează I²t al impulsului de pornire, de exemplu vârf² × durată pentru un impuls dreptunghiular. Integrala de topire a siguranței trebuie să fie de cel puțin 4 până la 5 ori mai mare. În caz contrar, se trece la caracteristica T sau la următorul curent nominal.",
        },
      },
      {
        title: { en: "Check voltage and breaking capacity", ro: "Verificarea tensiunii și a capacității de rupere" },
        text: {
          en: "The rated voltage must be above the circuit voltage, AC or DC as used. The breaking capacity must be above the prospective short-circuit current: a car battery can give 500 A to 1000 A.",
          ro: "Tensiunea nominală trebuie să fie mai mare decât tensiunea circuitului, în c.a. sau în c.c., după caz. Capacitatea de rupere trebuie să depășească curentul de scurtcircuit prezumat: un acumulator auto poate debita 500 A până la 1000 A.",
        },
      },
      {
        title: { en: "Choose the format", ro: "Alegerea formatului" },
        text: {
          en: "Mains equipment: 5 × 20 mm in a holder, ceramic at the inlet. Cars: ATO or mini blade. Board level: SMD fuse or a resettable PTC for faults a user can cause.",
          ro: "La aparatele alimentate de la rețea se folosesc siguranțe de 5 × 20 mm în suport, cu corp ceramic la intrarea de rețea. La autovehicule se folosesc siguranțe cu lamele ATO sau mini. Pe placă se montează siguranțe SMD sau, pentru defecte pe care le poate provoca utilizatorul, PTC-uri resetabile.",
        },
      },
    ],
    example: {
      title: { en: "Fuse for a 12 V, 2 A pump with motor inrush", ro: "Siguranța unei pompe de 12 V, 2 A, cu curent de pornire mare" },
      given: [
        { en: "12 V DC supply, pump runs at 2 A", ro: "Alimentare 12 V c.c., pompa consumă 2 A în funcționare" },
        { en: "Stall current at start: 10 A for about 50 ms", ro: "La pornire, cu rotorul încă blocat, curentul este de 10 A timp de circa 50 ms" },
        { en: "About 20 starts a day for 10 years: over 70 000 pulses", ro: "Circa 20 de porniri pe zi timp de 10 ani, adică peste 70 000 de impulsuri" },
        { en: "Inside a box at up to 60 °C, wired with 0.75 mm² wire", ro: "Montaj într-o carcasă cu temperatura de până la 60 °C, cu conductoare de 0,75 mm²" },
      ],
      steps: [
        { en: "Steady state: I_N ≥ 2 / (0.75 × 0.9) = 2.96 A. The next value is 3.15 A.", ro: "În regim permanent: I_N ≥ 2 / (0,75 × 0,9) = 2,96 A. Următoarea valoare standard este 3,15 A." },
        { en: "Pulse: I²t = 10² × 0.05 = 5 A²s per start.", ro: "Impulsul: I²t = 10² × 0,05 = 5 A²s la fiecare pornire." },
        {
          en: "For about 100 000 pulses the start should use at most about 22 % of the melting integral: 5 / 0.22 = 23 A²s needed.",
          ro: "Pentru circa 100 000 de impulsuri, energia unei porniri trebuie să reprezinte cel mult circa 22 % din integrala de topire, deci este necesară o integrală de topire de 5 / 0,22 = 23 A²s.",
        },
        {
          en: "In the I²t table an F 3.15 A fuse is typically well under 23 A²s, so it would age and blow. A T 3.15 A fuse is typically above it. If the table shows less, take T 4 A.",
          ro: "Conform tabelului I²t, o siguranță F de 3,15 A are de obicei mult sub 23 A²s, deci ar îmbătrâni și s-ar arde. O siguranță T de 3,15 A depășește de obicei această valoare. Dacă tabelul indică mai puțin, se alege T 4 A.",
        },
        { en: "Wire check: 0.75 mm² carries about 6 A in a bundle, above 4 A, so the wire is protected either way.", ro: "Verificarea conductorului: un conductor de 0,75 mm² montat în mănunchi admite circa 6 A, peste 4 A, deci este protejat în ambele variante." },
        { en: "Voltage: the fuse needs a DC rating of at least 12 V. A 32 V DC blade fuse or a 5 × 20 mm fuse with a DC rating fits.", ro: "Tensiunea: siguranța trebuie să aibă o tensiune nominală în c.c. de cel puțin 12 V. Este potrivită o siguranță cu lamele de 32 V c.c. sau o siguranță de 5 × 20 mm cu tensiune nominală specificată în c.c." },
      ],
      result: {
        en: "A T 3.15 A time-lag fuse, such as Littelfuse 0218 in 5 × 20 mm, after checking its I²t table, or, in a car, a 5 A blade fuse with I²t of about 26 A²s. Either one carries 2 A at 60 °C and survives the 10 A starts for years.",
        ro: "O siguranță cu caracteristică lentă T 3,15 A, de exemplu Littelfuse 0218 de 5 × 20 mm, după verificarea tabelului I²t, sau, pe un autovehicul, o siguranță cu lamele de 5 A, cu I²t de circa 26 A²s. Oricare dintre ele suportă 2 A la 60 °C și rezistă ani de zile la pornirile de 10 A.",
      },
    },
    parts: [
      {
        part: "Littelfuse 0217",
        kind: { en: "Fast-acting (F), glass, 5 × 20 mm", ro: "Caracteristică rapidă (F), corp de sticlă, 5 × 20 mm" },
        specs: { en: "Up to 15 A, 250 V AC, breaking 35 A or 10 × I_N", ro: "Până la 15 A, 250 V c.a., capacitate de rupere 35 A sau 10 × I_N" },
        use: { en: "Secondary-side and electronics protection", ro: "Protecția secundarului și a electronicii" },
      },
      {
        part: "Littelfuse 0218",
        kind: { en: "Time-lag (T), glass, 5 × 20 mm", ro: "Caracteristică lentă (T), corp de sticlă, 5 × 20 mm" },
        specs: { en: "Up to about 16 A, 250 V AC, breaking 35 A or 10 × I_N", ro: "Până la circa 16 A, 250 V c.a., capacitate de rupere 35 A sau 10 × I_N" },
        use: { en: "Transformer primaries, motors, loads with inrush", ro: "Primare de transformatoare, motoare, sarcini cu curent de pornire" },
      },
      {
        part: "Littelfuse 0215",
        kind: { en: "Time-lag (T), ceramic, sand-filled, 5 × 20 mm", ro: "Caracteristică lentă (T), corp ceramic umplut cu nisip, 5 × 20 mm" },
        specs: { en: "250 V AC, breaking 1500 A", ro: "250 V c.a., capacitate de rupere 1500 A" },
        use: { en: "Mains inlets where the fault current can be high", ro: "Intrări de rețea unde curentul de defect poate fi mare" },
      },
      {
        part: "Littelfuse ATOF / Bel ATO",
        kind: { en: "Automotive blade fuse, regular size, fast-acting", ro: "Siguranță auto cu lamele, mărime normală, rapidă" },
        specs: { en: "1 A to 40 A, 32 V DC, colour-coded by rating", ro: "1 A până la 40 A, 32 V c.c., curentul nominal este codificat prin culoare" },
        use: { en: "Car and truck wiring, fuse boxes", ro: "Instalația electrică a autoturismelor și camioanelor, cutii de siguranțe" },
      },
      {
        part: "Bourns MF-R series",
        kind: { en: "Resettable polymer PTC, radial", ro: "PTC polimeric resetabil, radial" },
        specs: { en: "I_hold about 0.1 A to 9 A, I_trip about 2 × I_hold, 30 V or 60 V max", ro: "I_hold circa 0,1 A până la 9 A, I_trip circa 2 × I_hold, maxim 30 V sau 60 V" },
        use: { en: "Outputs a user can short, low-voltage DC inputs", ro: "Ieșiri pe care utilizatorul le poate pune în scurtcircuit, intrări de c.c. de tensiune joasă" },
      },
      {
        part: "Bourns MF-MSMF series",
        kind: { en: "Resettable polymer PTC, SMD 1812 and similar", ro: "PTC polimeric resetabil, SMD 1812 și similare" },
        specs: { en: "I_hold about 0.1 A to 2.6 A, 6 V to 60 V max", ro: "I_hold circa 0,1 A până la 2,6 A, maxim 6 V până la 60 V" },
        use: { en: "USB ports and board-level supply protection", ro: "Porturi USB și protecția alimentării pe placă" },
      },
    ],
    mistakes: [
      {
        wrong: { en: "Picking a fast fuse equal to the running current of a motor or transformer", ro: "Alegerea unei siguranțe rapide cu curentul nominal egal cu curentul de funcționare al unui motor sau transformator" },
        right: { en: "The inrush blows it, or ages it until it fails months later. Use T and check the I²t of the start pulse.", ro: "Curentul de pornire o arde imediat sau o îmbătrânește, iar siguranța se întrerupe după câteva luni. Se folosește caracteristica T și se verifică I²t al impulsului de pornire." },
      },
      {
        wrong: { en: "Using a mains fuse rated 250 V AC on a 48 V DC battery", ro: "Folosirea unei siguranțe de rețea de 250 V c.a. pe o baterie de 48 V c.c." },
        right: { en: "A DC arc may not go out. Use a fuse with a DC rating above the battery voltage and a breaking capacity above the battery's short-circuit current.", ro: "În c.c., arcul electric poate să nu se stingă. Se alege o siguranță cu tensiunea nominală în c.c. mai mare decât tensiunea bateriei și cu capacitatea de rupere mai mare decât curentul de scurtcircuit al bateriei." },
      },
      {
        wrong: { en: "Placing the fuse after a branch, or in the ground wire", ro: "Montarea siguranței după o ramificație sau pe conductorul de masă" },
        right: { en: "Put it in the live or positive wire, as close to the source as possible, so a short anywhere in the wire is covered.", ro: "Siguranța se montează pe fază sau pe plus, cât mai aproape de sursă, astfel încât să întrerupă un scurtcircuit apărut în orice punct al conductorului." },
      },
      {
        wrong: { en: "Running a PTC near its hold current in a warm box", ro: "Încărcarea unui PTC aproape de curentul de menținere, într-o carcasă caldă" },
        right: { en: "At 60 °C to 70 °C its hold current drops by 20 % to 30 % and it trips at normal load. Read the derating table and pick the next size up.", ro: "La 60 °C până la 70 °C, curentul de menținere scade cu 20 % până la 30 %, iar PTC-ul declanșează la sarcina normală. Se consultă tabelul de reducere cu temperatura și se alege valoarea imediat superioară." },
      },
    ],
    lessons: [
      { slug: "passive-components", section: "Transformers and fuses" },
      { slug: "kirchhoff-laws", section: "Try it yourself" },
      { slug: "relays-motors-speakers", section: "The DC motor" },
      { slug: "circuit-playground", section: "Worked problems" },
    ],
  },
  crystal: {
    params: [
      {
        name: { en: "Nominal frequency", ro: "Frecvență nominală" },
        sym: "f_0",
        typical: { en: "32.768 kHz tuning fork; 8, 12, 16, 24, 25, 26, 40 MHz fundamental; above about 50 MHz overtone", ro: "32,768 kHz la cristalele tip diapazon; 8, 12, 16, 24, 25, 26, 40 MHz pe frecvența fundamentală; peste circa 50 MHz pe armonică (overtone)" },
        why: {
          en: "The microcontroller datasheet gives the allowed range for its oscillator, for example 4 MHz to 48 MHz. USB, Ethernet and radio chips usually demand one exact value.",
          ro: "Foaia de catalog a microcontrolerului indică domeniul de frecvență admis pentru oscilator, de exemplu 4 MHz până la 48 MHz. Circuitele USB, Ethernet și radio cer de obicei o anumită valoare exactă.",
        },
      },
      {
        name: { en: "Frequency tolerance at 25 °C", ro: "Toleranța frecvenței la 25 °C" },
        typical: { en: "±10 ppm, ±20 ppm, ±30 ppm, ±50 ppm", ro: "±10 ppm, ±20 ppm, ±30 ppm, ±50 ppm" },
        why: {
          en: "1 ppm is 86 ms per day. A ±20 ppm crystal can make a clock drift 1.7 s per day before temperature is counted. It holds only with the specified load capacitance.",
          ro: "O abatere de 1 ppm înseamnă 86 ms pe zi. Cu un cristal de ±20 ppm, un ceas poate avansa sau rămâne în urmă cu 1,7 s pe zi, fără a lua în calcul efectul temperaturii. Toleranța este garantată doar cu capacitatea de sarcină specificată.",
        },
      },
      {
        name: { en: "Frequency stability over temperature", ro: "Stabilitatea frecvenței cu temperatura" },
        typical: { en: "MHz AT-cut: ±10 ppm to ±50 ppm over −40 °C to 85 °C. 32.768 kHz: parabola −0.034 ppm/°C² around 25 °C", ro: "Cristale MHz cu tăietură AT: ±10 ppm până la ±50 ppm în domeniul −40 °C până la 85 °C. Cristale de 32,768 kHz: parabolă de −0,034 ppm/°C² cu vârful în jurul a 25 °C" },
        why: {
          en: "A watch crystal at −10 °C is 35 °C from its turnover point: 0.034 × 35² = 42 ppm slow, about 3.6 s per day. For better clocks use a TCXO or a temperature-compensated RTC.",
          ro: "La −10 °C, un cristal de ceas se află la 35 °C de punctul de întoarcere al parabolei: frecvența scade cu 0,034 × 35² = 42 ppm, adică ceasul rămâne în urmă cu circa 3,6 s pe zi. Pentru ceasuri mai precise se folosește un TCXO sau un RTC compensat termic.",
        },
      },
      {
        name: { en: "Load capacitance", ro: "Capacitate de sarcină" },
        sym: "C_L",
        typical: { en: "MHz: 8 pF to 20 pF; 32.768 kHz: 6 pF, 7 pF, 9 pF or 12.5 pF", ro: "MHz: 8 pF până la 20 pF; 32,768 kHz: 6 pF, 7 pF, 9 pF sau 12,5 pF" },
        why: {
          en: "The crystal is cut to hit f_0 with exactly this load. With a Pierce oscillator C_L = C1 × C2 / (C1 + C2) + C_stray. A wrong load pulls the frequency by several to tens of ppm.",
          ro: "Cristalul este ajustat la fabricație să oscileze exact pe f_0 cu această capacitate de sarcină. La un oscilator Pierce, C_L = C1 × C2 / (C1 + C2) + C_paraziți. O capacitate de sarcină greșită deplasează frecvența cu câteva până la zeci de ppm.",
        },
      },
      {
        name: { en: "Equivalent series resistance", ro: "Rezistență serie echivalentă" },
        sym: "ESR, R1",
        typical: { en: "MHz SMD 3.2 × 2.5 mm: 40 Ω to 80 Ω; small 2.0 × 1.6 mm: up to 150 Ω; 32.768 kHz: 35 kΩ to 90 kΩ", ro: "Cristale MHz SMD de 3,2 × 2,5 mm: 40 Ω până la 80 Ω; capsule mici de 2,0 × 1,6 mm: până la 150 Ω; 32,768 kHz: 35 kΩ până la 90 kΩ" },
        why: {
          en: "The oscillator must have a negative resistance at least 5 times the ESR to start reliably. Small packages have higher ESR, and some low-power MCU oscillators cannot start them.",
          ro: "Pentru o pornire sigură, rezistența negativă a oscilatorului trebuie să fie de cel puțin 5 ori mai mare decât ESR-ul. Cristalele în capsule mici au ESR mai mare, iar unele oscilatoare de consum redus ale microcontrolerelor nu reușesc să le pornească.",
        },
      },
      {
        name: { en: "Drive level", ro: "Nivel de excitație" },
        sym: "DL",
        typical: { en: "MHz: 10 µW to 300 µW maximum; 32.768 kHz: 0.5 µW to 1 µW maximum", ro: "MHz: maxim 10 µW până la 300 µW; 32,768 kHz: maxim 0,5 µW până la 1 µW" },
        why: {
          en: "Too much drive ages the crystal fast, shifts its frequency and can crack a tuning fork. Too little and it may not start. Some MCUs have a drive-strength setting for this.",
          ro: "Un nivel de excitație prea mare accelerează îmbătrânirea cristalului, îi deplasează frecvența și poate fisura un cristal tip diapazon. La un nivel prea mic, oscilatorul poate să nu pornească. Unele microcontrolere permit reglarea nivelului de excitație.",
        },
      },
      {
        name: { en: "Aging", ro: "Îmbătrânire" },
        typical: { en: "±1 ppm to ±5 ppm in the first year at 25 °C, less in later years", ro: "±1 ppm până la ±5 ppm în primul an la 25 °C, mai puțin în anii următori" },
        why: {
          en: "Over 10 years the total drift can reach 10 ppm or more. Add it to tolerance and temperature stability when you build the error budget.",
          ro: "În 10 ani, deriva totală poate ajunge la 10 ppm sau mai mult. În bugetul de erori, ea se adună la toleranță și la abaterea cu temperatura.",
        },
      },
      {
        name: { en: "Package", ro: "Capsulă" },
        typical: { en: "HC-49/US through-hole, HC-49/SMD, ceramic SMD 5.0 × 3.2, 3.2 × 2.5, 2.0 × 1.6 mm; 32.768 kHz in 3.2 × 1.5 mm or 2.0 × 1.2 mm", ro: "HC-49/US cu terminale, HC-49/SMD, SMD ceramic 5,0 × 3,2, 3,2 × 2,5, 2,0 × 1,6 mm; 32,768 kHz în 3,2 × 1,5 mm sau 2,0 × 1,2 mm" },
        why: {
          en: "Smaller packages cost more and have higher ESR. HC-49 is easy for hand soldering. 4-pad ceramic parts have 2 pads for the crystal and 2 that go to ground or stay unconnected.",
          ro: "Capsulele mai mici sunt mai scumpe și au ESR mai mare. Capsula HC-49 se lipește ușor manual. La capsulele ceramice cu 4 terminale, 2 terminale sunt conectate la cristal, iar celelalte 2 se leagă la masă sau rămân neconectate.",
        },
      },
    ],
    choose: [
      {
        title: { en: "Take the frequency from the chip", ro: "Alegerea frecvenței după cerințele circuitului" },
        text: {
          en: "Use a frequency that the MCU's PLL, USB, UART or radio needs. A 16 MHz or 25 MHz crystal is common because clock trees and baud rates divide well from it.",
          ro: "Frecvența se alege după cerințele PLL-ului, ale interfețelor USB și UART sau ale părții radio a microcontrolerului. Cristalele de 16 MHz și 25 MHz sunt foarte răspândite, deoarece din ele se obțin ușor, prin divizare, frecvențele de ceas interne și vitezele de transmisie seriale.",
        },
      },
      {
        title: { en: "Build the ppm budget", ro: "Bugetul de abateri în ppm" },
        text: {
          en: "Add tolerance, temperature stability and aging. UART needs about ±2 %, easy. USB full speed needs ±2500 ppm, Bluetooth about ±20 ppm to ±50 ppm, a clock that drifts 1 minute per month about ±23 ppm.",
          ro: "Se adună toleranța, abaterea cu temperatura și îmbătrânirea. UART-ul admite circa ±2 %, o cerință ușor de îndeplinit. USB full speed cere ±2500 ppm, Bluetooth circa ±20 ppm până la ±50 ppm, iar un ceas cu o abatere de 1 minut pe lună, circa ±23 ppm.",
        },
      },
      {
        title: { en: "Check ESR against the oscillator", ro: "Verificarea compatibilității ESR cu oscilatorul" },
        text: {
          en: "Read the maximum crystal ESR or the gm_crit rule in the MCU datasheet or its oscillator application note. A margin of 5 or more between oscillator gain and crystal need is the usual target.",
          ro: "ESR-ul maxim admis sau regula gm_crit se găsesc în foaia de catalog a microcontrolerului ori în nota de aplicație pentru oscilator. De obicei se urmărește ca transconductanța oscilatorului să fie de cel puțin 5 ori mai mare decât valoarea critică cerută de cristal.",
        },
      },
      {
        title: { en: "Compute the load capacitors", ro: "Calculul condensatoarelor de sarcină" },
        text: {
          en: "With equal capacitors C1 = C2 = 2 × (C_L − C_stray). Assume C_stray of 2 pF to 5 pF for pins and tracks. Use C0G parts and round to E12.",
          ro: "Cu condensatoare egale, C1 = C2 = 2 × (C_L − C_paraziți). Pentru pini și trasee se estimează o capacitate parazită de 2 până la 5 pF. Se folosesc condensatoare C0G, cu valori rotunjite la seria E12.",
        },
      },
      {
        title: { en: "Check the drive level", ro: "Verificarea nivelului de excitație" },
        text: {
          en: "For a 32.768 kHz crystal pick one whose maximum drive level is at or above what the MCU produces, often 0.5 µW to 1 µW. If in doubt, use the MCU vendor's list of tested crystals.",
          ro: "Cristalul de 32,768 kHz se alege astfel încât nivelul lui maxim de excitație să fie cel puțin egal cu cel produs de microcontroler, adesea 0,5 µW până la 1 µW. În caz de incertitudine, se alege un cristal din lista de cristale testate publicată de producătorul microcontrolerului.",
        },
      },
      {
        title: { en: "Lay it out tight", ro: "Amplasarea compactă pe placă" },
        text: {
          en: "Put the crystal and its capacitors within a few millimetres of the oscillator pins, over a solid ground, with no other signals under or between them.",
          ro: "Cristalul și condensatoarele lui se plasează la câțiva milimetri de pinii oscilatorului, deasupra unui plan de masă continuu, fără alte trasee de semnal dedesubt sau printre ele.",
        },
      },
    ],
    example: {
      title: { en: "Load capacitors for an 8 MHz crystal on a microcontroller", ro: "Condensatoare de sarcină pentru un cristal de 8 MHz la un microcontroler" },
      given: [
        { en: "Crystal: 8 MHz, ±20 ppm, C_L = 10 pF, ESR ≤ 80 Ω", ro: "Cristal: 8 MHz, ±20 ppm, C_L = 10 pF, ESR ≤ 80 Ω" },
        { en: "Stray capacitance of pins and tracks: about 3 pF", ro: "Capacitate parazită a pinilor și traseelor: circa 3 pF" },
        { en: "Application: UART and USB through the PLL", ro: "Aplicație: UART și USB prin PLL" },
      ],
      steps: [
        { en: "C1 = C2 = 2 × (10 − 3) = 14 pF.", ro: "C1 = C2 = 2 × (10 − 3) = 14 pF." },
        { en: "14 pF is not an E12 value. Take 15 pF: C_L = 15 × 15 / 30 + 3 = 7.5 + 3 = 10.5 pF.", ro: "Valoarea de 14 pF nu există în seria E12. Se alege 15 pF: C_L = 15 × 15 / 30 + 3 = 7,5 + 3 = 10,5 pF." },
        {
          en: "The error is 0.5 pF. With typical crystal pullability for this size of about 10 ppm to 20 ppm per pF near C_L, that shifts the frequency by roughly 5 ppm to 10 ppm low, inside what UART and USB need.",
          ro: "Eroarea este de 0,5 pF. Pentru cristalele de această mărime, sensibilitatea frecvenței la sarcină este de obicei de 10 până la 20 ppm pe pF în jurul valorii C_L, deci frecvența scade cu aproximativ 5 până la 10 ppm, în limitele cerute de UART și USB.",
        },
        {
          en: "With 22 pF, the value found on many old schematics: C_L = 11 + 3 = 14 pF, 4 pF too much. That pulls the crystal tens of ppm low and lowers the oscillator margin.",
          ro: "Cu 22 pF, valoarea întâlnită în multe scheme vechi, rezultă C_L = 11 + 3 = 14 pF, cu 4 pF mai mult decât trebuie. Frecvența cristalului scade cu zeci de ppm, iar marja de pornire a oscilatorului se reduce.",
        },
        {
          en: "Total budget: ±20 ppm tolerance, about ±20 ppm over temperature, ±5 ppm aging, about 10 ppm pulling: about ±55 ppm worst case. USB needs ±2500 ppm, so the margin is wide.",
          ro: "Bugetul total: ±20 ppm toleranță, circa ±20 ppm cu temperatura, ±5 ppm îmbătrânire și circa 10 ppm din cauza sarcinii, adică circa ±55 ppm în cazul cel mai defavorabil. USB cere ±2500 ppm, deci marja este foarte mare.",
        },
      ],
      result: {
        en: "Two 15 pF, 50 V, C0G capacitors in 0402 or 0603, placed next to the pins, with an 8 MHz, 10 pF crystal such as the ABRACON ABM8. Measure the frequency on a clock-output pin, not with a probe on the crystal, because the probe adds load.",
        ro: "Două condensatoare de 15 pF, 50 V, C0G, în capsulă 0402 sau 0603, plasate lângă pini, cu un cristal de 8 MHz și 10 pF, de exemplu ABRACON ABM8. Frecvența se măsoară pe un pin de ieșire a ceasului, nu cu sonda pe cristal, deoarece capacitatea sondei modifică sarcina.",
      },
    },
    parts: [
      {
        part: "ABRACON ABM8",
        kind: { en: "MHz quartz crystal, ceramic SMD 3.2 × 2.5 mm", ro: "Cristal de cuarț MHz, SMD ceramic 3,2 × 2,5 mm" },
        specs: { en: "About 8 MHz to 54 MHz, ±10 ppm to ±30 ppm, C_L from about 8 pF to 18 pF", ro: "Circa 8 MHz până la 54 MHz, ±10 ppm până la ±30 ppm, C_L de la circa 8 pF la 18 pF" },
        use: { en: "Microcontroller, USB and Ethernet clocks", ro: "Ceasuri pentru microcontrolere, USB și Ethernet" },
      },
      {
        part: "ABRACON ABLS (HC-49/US SMD)",
        kind: { en: "MHz quartz crystal, HC-49 SMD", ro: "Cristal de cuarț MHz, HC-49 SMD" },
        specs: { en: "Low ESR, larger body, easy to solder", ro: "ESR mic, corp mai mare, ușor de lipit" },
        use: { en: "Hobby and prototype boards, robust starting", ro: "Plăci de hobby și prototipuri, unde se cere o pornire sigură a oscilatorului" },
      },
      {
        part: "Epson FC-135",
        kind: { en: "32.768 kHz tuning-fork crystal, SMD 3.2 × 1.5 mm", ro: "Cristal diapazon de 32,768 kHz, SMD 3,2 × 1,5 mm" },
        specs: { en: "±20 ppm, C_L 7 pF or 12.5 pF versions, ESR up to about 70 kΩ", ro: "±20 ppm, variante cu C_L de 7 pF sau 12,5 pF, ESR până la circa 70 kΩ" },
        use: { en: "Real-time clocks and low-power timers", ro: "Ceasuri de timp real și temporizatoare de consum mic" },
      },
      {
        part: "Micro Crystal CM7V-T1A",
        kind: { en: "32.768 kHz crystal, SMD 3.2 × 1.5 mm", ro: "Cristal de 32,768 kHz, SMD 3,2 × 1,5 mm" },
        specs: { en: "Low-load options such as 7 pF and 12.5 pF, ±20 ppm", ro: "Variante cu sarcină mică, de exemplu 7 pF și 12,5 pF, ±20 ppm" },
        use: { en: "Low-power RTC on MCUs that need a small C_L", ro: "RTC de consum mic la microcontrolere care cer un C_L mic" },
      },
      {
        part: "Epson TG-5032 / SiTime SiT5356",
        kind: { en: "TCXO, temperature-compensated oscillator", ro: "TCXO, oscilator compensat termic" },
        specs: { en: "About ±0.1 ppm to ±2.5 ppm over temperature, needs a supply pin", ro: "Circa ±0,1 ppm până la ±2,5 ppm în domeniul de temperatură, necesită alimentare" },
        use: { en: "GNSS, cellular radios, precise time stamps", ro: "GNSS, radio celular, marcaje de timp precise" },
      },
      {
        part: "Murata CSTNE (CERALOCK)",
        kind: { en: "Ceramic resonator with built-in capacitors", ro: "Rezonator ceramic cu condensatoare încorporate" },
        specs: { en: "About ±0.5 %, 3 pins, no external capacitors", ro: "Circa ±0,5 %, 3 pini, fără condensatoare externe" },
        use: { en: "Cheap MCU clocks where 0.5 % is enough, such as the Arduino Uno", ro: "Semnal de tact ieftin pentru microcontrolere la care o precizie de 0,5 % este suficientă, de exemplu Arduino Uno" },
      },
    ],
    mistakes: [
      {
        wrong: { en: "Using 22 pF load capacitors on every crystal", ro: "Folosirea condensatoarelor de sarcină de 22 pF la orice cristal" },
        right: { en: "Compute them from C_L: C1 = C2 = 2 × (C_L − C_stray). A crystal for 8 pF needs about 10 pF caps, not 22 pF.", ro: "Valorile se calculează din C_L: C1 = C2 = 2 × (C_L − C_paraziți). Un cristal specificat pentru 8 pF necesită condensatoare de circa 10 pF, nu de 22 pF." },
      },
      {
        wrong: { en: "Using a 12.5 pF watch crystal on a low-power RTC made for 6 pF or 7 pF", ro: "Folosirea unui cristal de ceas de 12,5 pF la un RTC de consum redus proiectat pentru 6 pF sau 7 pF" },
        right: { en: "The weak oscillator may not start, or starts only at room temperature. Use the C_L and maximum ESR the RTC datasheet gives.", ro: "Oscilatorul, având amplificare mică, poate să nu pornească sau pornește doar la temperatura camerei. Cristalul se alege cu C_L și ESR-ul maxim indicate în foaia de catalog a RTC-ului." },
      },
      {
        wrong: { en: "Routing the crystal far from the chip, or running signals under it", ro: "Amplasarea cristalului departe de circuit sau trecerea unor trasee de semnal pe sub el" },
        right: { en: "Long tracks add stray capacitance and pick up noise, which shifts the frequency or causes missed cycles. Keep it within a few millimetres over solid ground.", ro: "Traseele lungi adaugă capacitate parazită și captează zgomot, ceea ce deplasează frecvența sau duce la pierderea unor perioade de ceas. Cristalul se plasează la câțiva milimetri de circuit, deasupra unui plan de masă continuu." },
      },
      {
        wrong: { en: "Measuring the crystal frequency with a scope probe on its pins", ro: "Măsurarea frecvenței cu sonda osciloscopului conectată pe pinii cristalului" },
        right: { en: "A 10 pF to 15 pF probe pulls the frequency or stops the oscillator. Output the clock on an MCU pin and measure there.", ro: "Capacitatea sondei, de 10 până la 15 pF, deplasează frecvența sau oprește oscilatorul. Semnalul de ceas se scoate pe un pin al microcontrolerului și se măsoară acolo." },
      },
    ],
    lessons: [
      { slug: "microcontroller-intro", section: "Power and clock" },
      { slug: "active-filters-oscillators", section: "From filter to oscillator" },
      { slug: "counters-fsm", section: "Counting with flip-flops" },
      { slug: "counters-fsm", section: "Modulo-N counters and frequency division" },
    ],
  },
};
