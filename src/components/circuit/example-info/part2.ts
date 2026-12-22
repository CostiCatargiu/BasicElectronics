import type { ExampleInfoSet } from "./types";

const info: ExampleInfoSet = {
  "ac-resistor": {
    en: {
      what: "An AC source drives a single 1 kΩ resistor. It is the simplest AC circuit, like a heater or a filament lamp on the mains, where voltage and current rise and fall together.",
      how: [
        "V1 gives a sine voltage of 10 V peak at 2 Hz. It swings from +10 V to −10 V and back twice per second.",
        "Positive half: the current leaves the + terminal of V1 (top), runs along the top wire, down through R1 and along the bottom wire back to the − terminal.",
        "Negative half: V1 reverses its polarity, so the current runs the same loop the other way, up through R1.",
        "Ohm's law holds at every instant: i = v / R. The peak current is 10 V / 1 kΩ = 10 mA.",
        "Voltage and current pass through zero and reach their peaks at the same moments. They are in phase.",
      ],
      parts: [
        { name: "V1", role: "AC source, 10 V peak, 2 Hz: drives the circuit. Its polarity reverses every 0.25 s." },
        { name: "R1", role: "1 kΩ resistor: the load. Its current follows its voltage, 10 mA at the 10 V peak." },
      ],
      try: [
        "Watch the yellow dots: they flow one way, slow down, stop and flow back every half period.",
        "On the oscilloscope, CH1 (yellow) is the voltage of R1 and CH2 (cyan) its current. Both cross zero together.",
        "Set R1 to 500 Ω: the current peak doubles to 20 mA, the voltage peak stays 10 V.",
        "Set V1 to 5 Hz: the waves get closer together but stay in phase, because a resistor does not depend on frequency.",
      ],
      key: "i = v / R: 10 V / 1 kΩ = 10 mA peak, in phase with the voltage",
    },
    ro: {
      what: "O sursă de curent alternativ alimentează un singur rezistor de 1 kΩ. Este cel mai simplu circuit de c.a., ca un radiator sau un bec cu filament la rețea, unde tensiunea și curentul cresc și scad împreună.",
      how: [
        "V1 dă o tensiune sinusoidală de 10 V amplitudine, la 2 Hz. Trece de la +10 V la −10 V și înapoi de două ori pe secundă.",
        "Semialternanța pozitivă: curentul iese din borna + a lui V1 (sus), merge pe firul de sus, coboară prin R1 și revine pe firul de jos la borna −.",
        "Semialternanța negativă: V1 își inversează polaritatea, deci curentul parcurge aceeași buclă în sens invers, urcând prin R1.",
        "Legea lui Ohm este valabilă în fiecare clipă: i = v / R. Curentul maxim este 10 V / 1 kΩ = 10 mA.",
        "Tensiunea și curentul trec prin zero și ating maximul în aceleași momente. Sunt în fază.",
      ],
      parts: [
        { name: "V1", role: "Sursă de c.a., 10 V amplitudine, 2 Hz: alimentează circuitul. Polaritatea se inversează la fiecare 0,25 s." },
        { name: "R1", role: "Rezistor de 1 kΩ: sarcina. Curentul prin el urmează tensiunea, 10 mA la vârful de 10 V." },
      ],
      try: [
        "Urmărește punctele galbene: curg într-un sens, încetinesc, se opresc și curg înapoi la fiecare jumătate de perioadă.",
        "Pe osciloscop, CH1 (galben) este tensiunea pe R1, iar CH2 (cyan) curentul prin el. Ambele trec prin zero în același moment.",
        "Pune R1 la 500 Ω: vârful curentului se dublează la 20 mA, vârful tensiunii rămâne 10 V.",
        "Pune V1 la 5 Hz: undele se apropie, dar rămân în fază, pentru că rezistorul nu depinde de frecvență.",
      ],
      key: "i = v / R: 10 V / 1 kΩ = 10 mA vârf, în fază cu tensiunea",
    },
  },

  lowpass: {
    en: {
      what: "An RC low-pass filter: R1 in series, C1 to ground, output across C1. It lets slow signals through and weakens fast ones, as in audio tone controls or sensor noise filters.",
      how: [
        "V1 gives 5 V peak at 2 Hz. The current leaves its + terminal, flows through R1 into C1 and back along the bottom wire to the − terminal. In the negative half it reverses.",
        "C1 needs time to charge through R1: τ = R·C = 1 kΩ × 220 µF = 0.22 s.",
        "One period at 2 Hz lasts 0.5 s, only about 2 τ, so C1 never has time to follow the source fully.",
        "The output on C1 reaches only about 1.7 V peak instead of 5 V, and it lags the source by about 70°, which is 0.1 s.",
        "The cut-off frequency is fc = 1 / (2π·R·C) ≈ 0.72 Hz. Well below it the output equals the input; above it the output keeps falling.",
      ],
      parts: [
        { name: "V1", role: "AC source, 5 V peak, 2 Hz: the input signal of the filter." },
        { name: "R1", role: "1 kΩ: slows down the charging of C1. Together with C1 it sets the cut-off at 0.72 Hz." },
        { name: "C1", role: "220 µF: the output. It charges and discharges with the source, but later and with a smaller swing, about 1.7 V peak." },
        { name: "VM1", role: "Voltmeter across C1: reads the output at each instant, between about −1.7 V and +1.7 V. At 10 MΩ it draws almost no current." },
      ],
      try: [
        "CH1 (yellow) shows the voltage of C1 and CH2 (cyan) its current. The current peaks a quarter period before the voltage.",
        "Set V1 to 0.2 Hz: C1 follows the source almost fully, about 4.8 V peak.",
        "Set V1 to 10 Hz: the output falls to about 0.36 V. The filter blocks the fast signal.",
        "Set C1 to 47 µF: fc rises to 3.4 Hz and the output at 2 Hz grows to about 4.3 V.",
      ],
      key: "fc = 1 / (2π × 1 kΩ × 220 µF) ≈ 0.72 Hz",
    },
    ro: {
      what: "Un filtru RC trece-jos: R1 în serie, C1 la masă, ieșirea pe C1. Lasă să treacă semnalele lente și le atenuează pe cele rapide, ca în reglajele de ton audio sau la filtrarea zgomotului de la senzori.",
      how: [
        "V1 dă 5 V amplitudine la 2 Hz. Curentul iese din borna +, trece prin R1 în C1 și revine pe firul de jos la borna −. În semialternanța negativă își schimbă sensul.",
        "C1 are nevoie de timp ca să se încarce prin R1: τ = R·C = 1 kΩ × 220 µF = 0,22 s.",
        "O perioadă la 2 Hz durează 0,5 s, doar aproximativ 2 τ, așa că C1 nu apucă să urmărească sursa complet.",
        "Ieșirea pe C1 ajunge doar la aproximativ 1,7 V amplitudine în loc de 5 V și rămâne în urma sursei cu circa 70°, adică 0,1 s.",
        "Frecvența de tăiere este fc = 1 / (2π·R·C) ≈ 0,72 Hz. Mult sub ea ieșirea egalează intrarea; peste ea ieșirea scade tot mai mult.",
      ],
      parts: [
        { name: "V1", role: "Sursă de c.a., 5 V amplitudine, 2 Hz: semnalul de intrare al filtrului." },
        { name: "R1", role: "1 kΩ: încetinește încărcarea lui C1. Împreună cu C1 fixează frecvența de tăiere la 0,72 Hz." },
        { name: "C1", role: "220 µF: ieșirea. Se încarcă și se descarcă odată cu sursa, dar mai târziu și cu amplitudine mai mică, circa 1,7 V." },
        { name: "VM1", role: "Voltmetru pe C1: arată ieșirea în fiecare clipă, între circa −1,7 V și +1,7 V. Cu 10 MΩ nu absoarbe aproape deloc curent." },
      ],
      try: [
        "CH1 (galben) arată tensiunea pe C1, iar CH2 (cyan) curentul prin el. Curentul atinge maximul cu un sfert de perioadă înaintea tensiunii.",
        "Pune V1 la 0,2 Hz: C1 urmărește sursa aproape complet, circa 4,8 V amplitudine.",
        "Pune V1 la 10 Hz: ieșirea scade la circa 0,36 V. Filtrul blochează semnalul rapid.",
        "Pune C1 la 47 µF: fc crește la 3,4 Hz, iar ieșirea la 2 Hz crește la circa 4,3 V.",
      ],
      key: "fc = 1 / (2π × 1 kΩ × 220 µF) ≈ 0,72 Hz",
    },
  },

  highpass: {
    en: {
      what: "An RC high-pass filter: C1 in series, R1 to ground, output across R1. It blocks slow changes and passes fast ones, like the coupling capacitors between the stages of an audio amplifier.",
      how: [
        "V1 gives 5 V peak at 2 Hz. The current leaves its + terminal, flows through C1, down through R1 and back to the − terminal. In the negative half it reverses.",
        "No charge crosses C1. The current is C1 charging and discharging, so it flows only while the source voltage changes.",
        "The output is the voltage on R1, v = R1·i. It is large when the source changes fast and small when it changes slowly.",
        "fc = 1 / (2π·R·C) ≈ 3.4 Hz. At 2 Hz, below fc, the output is about 2.5 V peak, half the input, and it leads the input by about 59°.",
      ],
      parts: [
        { name: "V1", role: "AC source, 5 V peak, 2 Hz: the input signal." },
        { name: "C1", role: "47 µF in series: blocks a steady (DC) voltage and passes changes. With R1 it sets the cut-off at 3.4 Hz." },
        { name: "R1", role: "1 kΩ to ground: the output. Its voltage is the current of C1 times 1 kΩ, about 2.5 V peak." },
      ],
      try: [
        "Compare CH1 (yellow, the source) with CH2 (cyan, R1): the output is smaller and reaches its peak earlier.",
        "Set V1 to 20 Hz: the output grows to about 4.9 V, almost the full input.",
        "Set V1 to 0.5 Hz: the output drops to about 0.7 V. Very slow signals are blocked.",
      ],
      key: "fc = 1 / (2π × 1 kΩ × 47 µF) ≈ 3.4 Hz",
    },
    ro: {
      what: "Un filtru RC trece-sus: C1 în serie, R1 la masă, ieșirea pe R1. Blochează variațiile lente și le lasă pe cele rapide, ca condensatoarele de cuplaj dintre etajele unui amplificator audio.",
      how: [
        "V1 dă 5 V amplitudine la 2 Hz. Curentul iese din borna +, trece prin C1, coboară prin R1 și revine la borna −. În semialternanța negativă își schimbă sensul.",
        "Nicio sarcină nu trece prin C1. Curentul înseamnă încărcarea și descărcarea lui C1, deci circulă doar cât timp tensiunea sursei variază.",
        "Ieșirea este tensiunea pe R1, v = R1·i. Este mare când sursa variază repede și mică când variază încet.",
        "fc = 1 / (2π·R·C) ≈ 3,4 Hz. La 2 Hz, sub fc, ieșirea are circa 2,5 V amplitudine, jumătate din intrare, și este înaintea intrării cu circa 59°.",
      ],
      parts: [
        { name: "V1", role: "Sursă de c.a., 5 V amplitudine, 2 Hz: semnalul de intrare." },
        { name: "C1", role: "47 µF în serie: blochează tensiunea continuă și lasă variațiile să treacă. Cu R1 fixează frecvența de tăiere la 3,4 Hz." },
        { name: "R1", role: "1 kΩ la masă: ieșirea. Tensiunea pe el este curentul lui C1 înmulțit cu 1 kΩ, circa 2,5 V amplitudine." },
      ],
      try: [
        "Compară CH1 (galben, sursa) cu CH2 (cyan, R1): ieșirea este mai mică și își atinge maximul mai devreme.",
        "Pune V1 la 20 Hz: ieșirea crește la circa 4,9 V, aproape toată intrarea.",
        "Pune V1 la 0,5 Hz: ieșirea scade la circa 0,7 V. Semnalele foarte lente sunt blocate.",
      ],
      key: "fc = 1 / (2π × 1 kΩ × 47 µF) ≈ 3,4 Hz",
    },
  },

  "two-stage-rc": {
    en: {
      what: "Two RC low-pass filters in a row: R1 with C1, then R2 with C2. Each stage weakens fast signals further, as in the filter in front of an analog-to-digital converter.",
      how: [
        "V1 gives 5 V peak at 3 Hz. The current leaves its + terminal through R1. Part of it charges C1, the rest flows through R2 into C2. Both return along the bottom wire to the − terminal.",
        "One stage alone has fc = 1 / (2π × 1 kΩ × 47 µF) ≈ 3.4 Hz, close to the 3 Hz signal.",
        "C1 reaches about 2.5 V peak and lags the source by about 44°.",
        "The second stage filters the voltage of C1 again. C2 reaches about 1.9 V peak and lags the source by about 85°, almost a quarter period.",
        "The second stage also draws current from C1, so the result is weaker than two separate filters would give.",
      ],
      parts: [
        { name: "V1", role: "AC source, 5 V peak, 3 Hz: the input signal." },
        { name: "R1", role: "1 kΩ: the resistor of the first stage; it feeds C1 and, through R2, also C2." },
        { name: "C1", role: "47 µF: output of the first stage, about 2.5 V peak, and input of the second stage." },
        { name: "R2", role: "1 kΩ: the resistor of the second stage; it carries current from C1 to C2." },
        { name: "C2", role: "47 µF: the final output, about 1.9 V peak, lagging the source by about 85°." },
      ],
      try: [
        "CH1 (yellow) is the source, CH2 (cyan) C1, CH3 (magenta) C2. Each curve is smaller and later than the one before.",
        "Set V1 to 10 Hz: C1 falls to about 1.3 V and C2 to about 0.4 V. Two stages cut fast signals much harder than one.",
        "Set V1 to 0.5 Hz: C1 and C2 both reach about 4.7 V and the three curves almost overlap.",
      ],
      key: "Each stage: fc = 1 / (2π × 1 kΩ × 47 µF) ≈ 3.4 Hz; at 3 Hz the output is 1.9 V of 5 V",
    },
    ro: {
      what: "Două filtre RC trece-jos înseriate: R1 cu C1, apoi R2 cu C2. Fiecare etaj atenuează și mai mult semnalele rapide, ca filtrul pus înaintea unui convertor analog-numeric.",
      how: [
        "V1 dă 5 V amplitudine la 3 Hz. Curentul iese din borna + prin R1. O parte încarcă C1, restul trece prin R2 în C2. Ambii curenți revin pe firul de jos la borna −.",
        "Un singur etaj are fc = 1 / (2π × 1 kΩ × 47 µF) ≈ 3,4 Hz, aproape de semnalul de 3 Hz.",
        "C1 ajunge la circa 2,5 V amplitudine și rămâne în urma sursei cu circa 44°.",
        "Al doilea etaj filtrează din nou tensiunea de pe C1. C2 ajunge la circa 1,9 V și rămâne în urmă cu circa 85°, aproape un sfert de perioadă.",
        "Al doilea etaj consumă și el curent din C1, deci rezultatul este mai slab decât la două filtre separate.",
      ],
      parts: [
        { name: "V1", role: "Sursă de c.a., 5 V amplitudine, 3 Hz: semnalul de intrare." },
        { name: "R1", role: "1 kΩ: rezistorul primului etaj; alimentează C1 și, prin R2, și pe C2." },
        { name: "C1", role: "47 µF: ieșirea primului etaj, circa 2,5 V amplitudine, și intrarea celui de-al doilea." },
        { name: "R2", role: "1 kΩ: rezistorul celui de-al doilea etaj; duce curentul de la C1 la C2." },
        { name: "C2", role: "47 µF: ieșirea finală, circa 1,9 V amplitudine, în urma sursei cu circa 85°." },
      ],
      try: [
        "CH1 (galben) este sursa, CH2 (cyan) C1, CH3 (magenta) C2. Fiecare curbă este mai mică și mai întârziată decât cea dinainte.",
        "Pune V1 la 10 Hz: C1 scade la circa 1,3 V, iar C2 la circa 0,4 V. Două etaje taie semnalele rapide mult mai puternic decât unul.",
        "Pune V1 la 0,5 Hz: C1 și C2 ajung amândouă la circa 4,7 V, iar cele trei curbe aproape se suprapun.",
      ],
      key: "Fiecare etaj: fc = 1 / (2π × 1 kΩ × 47 µF) ≈ 3,4 Hz; la 3 Hz ieșirea are 1,9 V din 5 V",
    },
  },

  "square-rc": {
    en: {
      what: "A square wave charges and discharges a capacitor through a resistor. This is how an RC network delays or rounds the edges of a digital signal, for example on a microcontroller pin.",
      how: [
        "V1 is a square wave of 2 Hz: +5 V for 0.25 s, then −5 V for 0.25 s.",
        "When V1 jumps to +5 V, current leaves its + terminal, flows through R1, charges C1 and returns to the − terminal. It starts at about 9 mA and then decays.",
        "C1 rises along an exponential curve with τ = R·C = 0.1 s. After 0.25 s, which is 2.5 τ, it reaches about +4.2 V.",
        "When V1 jumps to −5 V, the current reverses. C1 discharges and charges the other way, down to about −4.2 V.",
        "The current flows only while C1 is changing: it jumps at each edge and dies out.",
      ],
      parts: [
        { name: "V1", role: "Square-wave source, 5 V peak, 2 Hz: switches between +5 V and −5 V every 0.25 s." },
        { name: "R1", role: "1 kΩ: limits the current at each edge to about 9 mA and sets τ together with C1." },
        { name: "C1", role: "100 µF: charges and discharges through R1. Its voltage follows the square wave with rounded edges, between about −4.2 V and +4.2 V." },
      ],
      try: [
        "CH1 (yellow) is the source, CH2 (cyan) the voltage of C1, CH3 (magenta) the current of R1. The current spikes at each edge, then decays.",
        "Set C1 to 22 µF: τ becomes 22 ms and C1 follows the square wave almost exactly.",
        "Set C1 to 470 µF: τ = 0.47 s and C1 only makes a small triangle of about ±1.3 V.",
      ],
      key: "τ = R·C = 1 kΩ × 100 µF = 0.1 s; half a period is 2.5 τ",
    },
    ro: {
      what: "O undă dreptunghiulară încarcă și descarcă un condensator printr-un rezistor. Așa întârzie sau rotunjește o rețea RC fronturile unui semnal digital, de exemplu pe pinul unui microcontroler.",
      how: [
        "V1 este o undă dreptunghiulară de 2 Hz: +5 V timp de 0,25 s, apoi −5 V timp de 0,25 s.",
        "Când V1 sare la +5 V, curentul iese din borna +, trece prin R1, încarcă C1 și revine la borna −. Pornește de la circa 9 mA și apoi scade.",
        "C1 crește după o curbă exponențială cu τ = R·C = 0,1 s. După 0,25 s, adică 2,5 τ, ajunge la circa +4,2 V.",
        "Când V1 sare la −5 V, curentul își schimbă sensul. C1 se descarcă și se încarcă invers, până la circa −4,2 V.",
        "Curentul circulă doar cât timp tensiunea pe C1 se schimbă: sare la fiecare front și apoi se stinge.",
      ],
      parts: [
        { name: "V1", role: "Sursă de undă dreptunghiulară, 5 V amplitudine, 2 Hz: comută între +5 V și −5 V la fiecare 0,25 s." },
        { name: "R1", role: "1 kΩ: limitează curentul la fiecare front la circa 9 mA și fixează τ împreună cu C1." },
        { name: "C1", role: "100 µF: se încarcă și se descarcă prin R1. Tensiunea lui urmează unda dreptunghiulară cu fronturi rotunjite, între circa −4,2 V și +4,2 V." },
      ],
      try: [
        "CH1 (galben) este sursa, CH2 (cyan) tensiunea pe C1, CH3 (magenta) curentul prin R1. Curentul face un vârf la fiecare front, apoi scade.",
        "Pune C1 la 22 µF: τ devine 22 ms și C1 urmărește unda dreptunghiulară aproape exact.",
        "Pune C1 la 470 µF: τ = 0,47 s și C1 face doar un mic triunghi de circa ±1,3 V.",
      ],
      key: "τ = R·C = 1 kΩ × 100 µF = 0,1 s; o jumătate de perioadă înseamnă 2,5 τ",
    },
  },

  "rlc-series": {
    en: {
      what: "A series RLC circuit driven at its resonant frequency. Radio tuners use resonance to pick one station; here the coil and capacitor voltages rise far above the source voltage.",
      how: [
        "V1 gives 2 V peak at 16 Hz. The current leaves its + terminal, flows through R1, L1 and C1, and returns along the bottom wire to the − terminal. It reverses every half period.",
        "L1 opposes fast changes of current, C1 opposes slow ones. At f0 = 1 / (2π√(L·C)) ≈ 15.9 Hz their effects cancel.",
        "At resonance only R1 should limit the current: 2 V / 20 Ω = 100 mA peak. The simulation adds a little damping of its own, so it shows about 70 mA peak, and R1 about 1.4 V.",
        "L1 and C1 each reach about 7 V peak, 3.5 times the source. Their voltages are opposite at every instant, so together they almost cancel.",
        "When the example starts, the swing builds up over a few tenths of a second while energy moves back and forth between L1 and C1.",
      ],
      parts: [
        { name: "V1", role: "AC source, 2 V peak, 16 Hz: drives the circuit very close to its resonant frequency." },
        { name: "R1", role: "20 Ω: the main brake on the current. Its voltage, about 1.4 V, shows the current. A smaller R1 gives a higher resonance peak." },
        { name: "L1", role: "1 H coil: at 16 Hz its reactance is about 100 Ω. Its voltage leads the current by 90° and reaches about 7 V." },
        { name: "C1", role: "100 µF: at 16 Hz its reactance is also about 100 Ω. Its voltage lags the current by 90° and reaches about 7 V." },
      ],
      try: [
        "CH1 (yellow) source, CH2 (cyan) R1, CH3 (magenta) L1, CH4 (blue) C1. L1 and C1 are mirror images and both are larger than the source.",
        "R1 is almost in phase with the source: at resonance the whole circuit behaves like a resistor.",
        "Set V1 to 8 Hz: away from resonance the current drops to about 13 mA and L1 falls to about 0.7 V.",
        "Set R1 to 100 Ω: the current falls to about 18 mA and L1 and C1 drop to about 1.8 V each.",
      ],
      key: "f0 = 1 / (2π√(1 H × 100 µF)) ≈ 15.9 Hz",
    },
    ro: {
      what: "Un circuit RLC serie alimentat la frecvența lui de rezonanță. Receptoarele radio folosesc rezonanța ca să aleagă un post; aici tensiunile pe bobină și pe condensator cresc mult peste tensiunea sursei.",
      how: [
        "V1 dă 2 V amplitudine la 16 Hz. Curentul iese din borna +, trece prin R1, L1 și C1 și revine pe firul de jos la borna −. Își schimbă sensul la fiecare jumătate de perioadă.",
        "L1 se opune variațiilor rapide ale curentului, C1 celor lente. La f0 = 1 / (2π√(L·C)) ≈ 15,9 Hz efectele lor se anulează.",
        "La rezonanță curentul ar trebui limitat doar de R1: 2 V / 20 Ω = 100 mA amplitudine. Simularea adaugă și ea puțină amortizare, așa că arată circa 70 mA amplitudine, iar pe R1 circa 1,4 V.",
        "L1 și C1 ajung fiecare la circa 7 V, de 3,5 ori tensiunea sursei. Tensiunile lor sunt opuse în fiecare clipă, așa că împreună aproape se anulează.",
        "La pornire, amplitudinea crește timp de câteva zecimi de secundă, în timp ce energia trece de la L1 la C1 și înapoi.",
      ],
      parts: [
        { name: "V1", role: "Sursă de c.a., 2 V amplitudine, 16 Hz: alimentează circuitul foarte aproape de frecvența de rezonanță." },
        { name: "R1", role: "20 Ω: principala frână pentru curent. Tensiunea pe el, circa 1,4 V, arată curentul. Un R1 mai mic dă o rezonanță mai ascuțită." },
        { name: "L1", role: "Bobină de 1 H: la 16 Hz are reactanța de circa 100 Ω. Tensiunea ei este înaintea curentului cu 90° și ajunge la circa 7 V." },
        { name: "C1", role: "100 µF: la 16 Hz are și el reactanța de circa 100 Ω. Tensiunea lui rămâne în urma curentului cu 90° și ajunge la circa 7 V." },
      ],
      try: [
        "CH1 (galben) sursa, CH2 (cyan) R1, CH3 (magenta) L1, CH4 (albastru) C1. L1 și C1 sunt în oglindă și amândouă depășesc sursa.",
        "R1 este aproape în fază cu sursa: la rezonanță tot circuitul se comportă ca un rezistor.",
        "Pune V1 la 8 Hz: departe de rezonanță curentul scade la circa 13 mA, iar L1 la circa 0,7 V.",
        "Pune R1 la 100 Ω: curentul scade la circa 18 mA, iar L1 și C1 scad la circa 1,8 V fiecare.",
      ],
      key: "f0 = 1 / (2π√(1 H × 100 µF)) ≈ 15,9 Hz",
    },
  },

  "half-wave": {
    en: {
      what: "A half-wave rectifier: one diode lets current through in one direction only. It is the simplest way to turn AC into pulsing DC, as in very cheap chargers.",
      how: [
        "V1 gives 10 V peak at 1 Hz: positive for 0.5 s, negative for 0.5 s.",
        "Positive half: current leaves the + terminal, passes D1 from anode to cathode, goes down through lamp X1 and back to the − terminal. X1 lights.",
        "D1 takes about 0.75 V, so X1 gets about 9.2 V at the peak and 127 mA flows.",
        "Negative half: V1 tries to push current the other way. D1 blocks it, X1 stays dark and D1 holds the whole 10 V.",
        "X1 gets current in one direction only, in pulses: once per second it lights for half a second.",
      ],
      parts: [
        { name: "V1", role: "AC source, 10 V peak, 1 Hz: the alternating input." },
        { name: "D1", role: "Diode, anode on the V1 side: conducts in the positive half with about 0.75 V drop, blocks in the negative half." },
        { name: "X1", role: "Lamp (72 Ω): the load. It gets current pulses of up to 127 mA and lights only during the positive halves." },
      ],
      try: [
        "Watch the yellow dots: they move during one half period and stand still during the other.",
        "CH1 (yellow) is the voltage of X1 and CH2 (cyan) its current: half-sine bumps with flat gaps at zero. Neither goes negative.",
        "Click D1 to see its voltage: about +0.75 V while it conducts, down to −10 V while it blocks.",
        "Set V1 to 5 Hz: the lamp flashes 5 times per second, still only on the positive halves.",
      ],
      key: "X1 peak ≈ 10 V − 0.75 V ≈ 9.2 V; zero during the negative half",
    },
    ro: {
      what: "Un redresor monoalternanță: o diodă lasă curentul să treacă într-un singur sens. Este cea mai simplă cale de a transforma c.a. în curent continuu pulsatoriu, ca în încărcătoarele foarte ieftine.",
      how: [
        "V1 dă 10 V amplitudine la 1 Hz: pozitivă 0,5 s, negativă 0,5 s.",
        "Semialternanța pozitivă: curentul iese din borna +, trece prin D1 de la anod la catod, coboară prin becul X1 și revine la borna −. X1 se aprinde.",
        "Pe D1 cad circa 0,75 V, deci X1 primește circa 9,2 V la vârf, iar curentul este de 127 mA.",
        "Semialternanța negativă: V1 încearcă să împingă curentul invers. D1 îl blochează, X1 rămâne stins și pe D1 cad toți cei 10 V.",
        "X1 primește curent într-un singur sens, în impulsuri: o dată pe secundă se aprinde pentru jumătate de secundă.",
      ],
      parts: [
        { name: "V1", role: "Sursă de c.a., 10 V amplitudine, 1 Hz: intrarea alternativă." },
        { name: "D1", role: "Diodă, cu anodul spre V1: conduce în semialternanța pozitivă cu o cădere de circa 0,75 V și blochează în cea negativă." },
        { name: "X1", role: "Bec (72 Ω): sarcina. Primește impulsuri de curent de până la 127 mA și luminează doar în semialternanțele pozitive." },
      ],
      try: [
        "Urmărește punctele galbene: se mișcă într-o jumătate de perioadă și stau pe loc în cealaltă.",
        "CH1 (galben) este tensiunea pe X1, iar CH2 (cyan) curentul prin el: cocoașe de semisinusoidă cu pauze la zero. Niciuna nu devine negativă.",
        "Dă clic pe D1 ca să vezi tensiunea pe ea: circa +0,75 V cât conduce, până la −10 V cât blochează.",
        "Pune V1 la 5 Hz: becul clipește de 5 ori pe secundă, tot doar în semialternanțele pozitive.",
      ],
      key: "Vârful pe X1 ≈ 10 V − 0,75 V ≈ 9,2 V; zero în semialternanța negativă",
    },
  },

  "half-wave-filter": {
    en: {
      what: "A half-wave rectifier with a smoothing capacitor. It turns AC into an almost steady DC voltage, as in the power supply of a small device.",
      how: [
        "V1 gives 12 V peak at 2 Hz. Near each positive peak, current leaves the + terminal, passes D1, charges C1 and feeds R1, then returns to the − terminal.",
        "C1 charges to about 11.3 V, the source peak minus the diode drop.",
        "When V1 falls below the voltage of C1, D1 blocks. C1 alone feeds R1 with about 5 mA and slowly discharges.",
        "In one period (0.5 s) C1 loses about 1 V, so the output stays between about 10.3 V and 11.3 V. This dip is the ripple.",
        "D1 conducts only for a short time near each peak, so it carries short pulses of about 100 mA to refill C1.",
      ],
      parts: [
        { name: "V1", role: "AC source, 12 V peak, 2 Hz: the input, like the transformer of a power supply." },
        { name: "D1", role: "Diode: lets current flow only towards C1 and R1, and stops C1 from discharging back into V1." },
        { name: "C1", role: "2.2 mF (2200 µF): the reservoir. It holds the peak voltage between pulses and keeps the ripple near 1 V." },
        { name: "R1", role: "2.2 kΩ: the load, the device being supplied. It draws about 5 mA at 11 V." },
      ],
      try: [
        "CH1 (yellow) is the source, CH2 (cyan) the output on R1, CH3 (magenta) the current of D1: narrow pulses near the peaks only.",
        "In the first period C1 starts empty, so D1 carries one large pulse of about 0.3 A.",
        "Set R1 to 470 Ω: the load current rises to about 20 mA and the output dips to about 7.5 V between peaks.",
        "Set C1 to 220 µF: the output falls to about 4.9 V between peaks. A bigger capacitor smooths better.",
      ],
      key: "Ripple ≈ I / (f·C) = 5 mA / (2 Hz × 2.2 mF) ≈ 1.1 V",
    },
    ro: {
      what: "Un redresor monoalternanță cu condensator de filtrare. Transformă c.a. într-o tensiune continuă aproape constantă, ca în sursa de alimentare a unui aparat mic.",
      how: [
        "V1 dă 12 V amplitudine la 2 Hz. Lângă fiecare vârf pozitiv, curentul iese din borna +, trece prin D1, încarcă C1 și alimentează R1, apoi revine la borna −.",
        "C1 se încarcă la circa 11,3 V, vârful sursei minus căderea pe diodă.",
        "Când V1 scade sub tensiunea lui C1, D1 blochează. C1 alimentează singur R1 cu circa 5 mA și se descarcă încet.",
        "Într-o perioadă (0,5 s) C1 pierde circa 1 V, deci ieșirea rămâne între circa 10,3 V și 11,3 V. Această variație se numește ondulație.",
        "D1 conduce doar puțin timp lângă fiecare vârf, deci duce impulsuri scurte de circa 100 mA ca să reîncarce C1.",
      ],
      parts: [
        { name: "V1", role: "Sursă de c.a., 12 V amplitudine, 2 Hz: intrarea, ca transformatorul unei surse de alimentare." },
        { name: "D1", role: "Diodă: lasă curentul să meargă doar spre C1 și R1 și împiedică descărcarea lui C1 înapoi în V1." },
        { name: "C1", role: "2,2 mF (2200 µF): rezervorul. Păstrează tensiunea de vârf între impulsuri și ține ondulația în jur de 1 V." },
        { name: "R1", role: "2,2 kΩ: sarcina, adică aparatul alimentat. Consumă circa 5 mA la 11 V." },
      ],
      try: [
        "CH1 (galben) este sursa, CH2 (cyan) ieșirea pe R1, CH3 (magenta) curentul prin D1: impulsuri înguste, doar lângă vârfuri.",
        "În prima perioadă C1 pornește descărcat, așa că D1 duce un impuls mare, de circa 0,3 A.",
        "Pune R1 la 470 Ω: curentul de sarcină crește la circa 20 mA, iar ieșirea coboară la circa 7,5 V între vârfuri.",
        "Pune C1 la 220 µF: ieșirea coboară la circa 4,9 V între vârfuri. Un condensator mai mare filtrează mai bine.",
      ],
      key: "Ondulație ≈ I / (f·C) = 5 mA / (2 Hz × 2,2 mF) ≈ 1,1 V",
    },
  },

  bridge: {
    en: {
      what: "A bridge rectifier: four diodes make both halves of the AC wave push current the same way through the load. Almost every mains power supply and phone charger has one.",
      how: [
        "V1 gives 12 V peak at 2 Hz. Its + terminal (top) connects between D1 and D2, its − terminal between D3 and D4.",
        "Positive half: current leaves the + terminal, goes up through D1 to the top rail, down through R1 and C1, along the bottom rail, up through D4 into the − terminal.",
        "Negative half: the − terminal is now the higher one. Current leaves it, goes up through D3 to the top rail, down through R1, along the bottom rail and through D2 into the + terminal.",
        "In both halves the current flows down through R1, so R1 gets two pulses per period. Two diodes conduct each time, so the output peak is about 12 − 2 × 0.7 ≈ 10.6 V.",
        "C1 feeds R1 between pulses: the output stays between about 8.7 V and 10.6 V, with 4 refills per second.",
      ],
      parts: [
        { name: "V1", role: "AC source, 12 V peak, 2 Hz, + terminal at the top: the input, like a transformer winding." },
        { name: "D1", role: "Diode from V1 + up to the top rail: carries the current to the load in the positive half." },
        { name: "D2", role: "Diode from the bottom rail to V1 +: brings the current back to the source in the negative half." },
        { name: "D3", role: "Diode from V1 − up to the top rail: carries the current to the load in the negative half." },
        { name: "D4", role: "Diode from the bottom rail to V1 −: brings the current back to the source in the positive half." },
        { name: "C1", role: "1 mF (1000 µF): smooths the output. It feeds R1 between pulses and keeps the ripple near 2 V." },
        { name: "R1", role: "1 kΩ: the load. Its current always flows the same way, between about 8.7 and 10.6 mA." },
      ],
      try: [
        "Open the Currents view: D1 and D4 carry current in one half, D3 and D2 in the other, and R1 always in the same direction.",
        "CH1 (yellow) is the voltage of R1 and CH2 (cyan) its current: always positive, with a small dip twice per period.",
        "Set C1 to 100 µF: the output dips to about 3 V between peaks, so the ripple grows to about 7.5 V.",
      ],
      key: "Output peak ≈ 12 V − 2 × 0.7 V ≈ 10.6 V; two pulses per period",
    },
    ro: {
      what: "Un redresor în punte: patru diode fac ca ambele semialternanțe să împingă curentul în același sens prin sarcină. Aproape orice sursă de rețea sau încărcător de telefon are una.",
      how: [
        "V1 dă 12 V amplitudine la 2 Hz. Borna + (sus) este legată între D1 și D2, borna − între D3 și D4.",
        "Semialternanța pozitivă: curentul iese din borna +, urcă prin D1 pe linia de sus, coboară prin R1 și C1, merge pe linia de jos și urcă prin D4 în borna −.",
        "Semialternanța negativă: acum borna − este cea cu potențial mai mare. Curentul iese din ea, urcă prin D3 pe linia de sus, coboară prin R1, merge pe linia de jos și intră prin D2 în borna +.",
        "În ambele semialternanțe curentul coboară prin R1, deci R1 primește două impulsuri pe perioadă. Conduc câte două diode, deci vârful ieșirii este circa 12 − 2 × 0,7 ≈ 10,6 V.",
        "Între impulsuri C1 alimentează R1: ieșirea rămâne între circa 8,7 V și 10,6 V, cu 4 reîncărcări pe secundă.",
      ],
      parts: [
        { name: "V1", role: "Sursă de c.a., 12 V amplitudine, 2 Hz, cu borna + sus: intrarea, ca o înfășurare de transformator." },
        { name: "D1", role: "Diodă de la borna + a lui V1 la linia de sus: duce curentul spre sarcină în semialternanța pozitivă." },
        { name: "D2", role: "Diodă de la linia de jos la borna + a lui V1: întoarce curentul la sursă în semialternanța negativă." },
        { name: "D3", role: "Diodă de la borna − a lui V1 la linia de sus: duce curentul spre sarcină în semialternanța negativă." },
        { name: "D4", role: "Diodă de la linia de jos la borna − a lui V1: întoarce curentul la sursă în semialternanța pozitivă." },
        { name: "C1", role: "1 mF (1000 µF): netezește ieșirea. Alimentează R1 între impulsuri și ține ondulația în jur de 2 V." },
        { name: "R1", role: "1 kΩ: sarcina. Curentul prin el are mereu același sens, între circa 8,7 și 10,6 mA." },
      ],
      try: [
        "Deschide vederea Curenți: D1 și D4 conduc într-o semialternanță, D3 și D2 în cealaltă, iar prin R1 curentul are mereu același sens.",
        "CH1 (galben) este tensiunea pe R1, iar CH2 (cyan) curentul prin el: mereu pozitive, cu o mică scădere de două ori pe perioadă.",
        "Pune C1 la 100 µF: ieșirea coboară la circa 3 V între vârfuri, deci ondulația crește la circa 7,5 V.",
      ],
      key: "Vârful ieșirii ≈ 12 V − 2 × 0,7 V ≈ 10,6 V; două impulsuri pe perioadă",
    },
  },

  clipper: {
    en: {
      what: "A diode clipper, or limiter: two opposite diodes keep the output between about −0.7 V and +0.7 V. Such circuits protect the inputs of amplifiers and microcontrollers from too high a voltage.",
      how: [
        "V1 gives 5 V peak at 2 Hz. The current leaves its + terminal, flows through R1 to the output node, and returns to the − terminal through D1 or D2.",
        "While the output stays between −0.7 V and +0.7 V, both diodes block and the output follows the source.",
        "Positive half: above about 0.7 V, D1 conducts from top to bottom and holds the output near +0.7 V.",
        "Negative half: below about −0.7 V, D2 conducts from bottom to top and holds the output near −0.7 V.",
        "R1 takes the rest of the voltage, up to 5 − 0.7 ≈ 4.3 V, so the current is at most about 4.3 mA.",
      ],
      parts: [
        { name: "V1", role: "AC source, 5 V peak, 2 Hz: the signal that is too large for the input." },
        { name: "R1", role: "1 kΩ: limits the diode current to about 4.3 mA and takes the part of the voltage the output cannot." },
        { name: "D1", role: "Diode, anode at the output: conducts in the positive half and clips the output at about +0.7 V." },
        { name: "D2", role: "Diode, cathode at the output: conducts in the negative half and clips the output at about −0.7 V." },
      ],
      try: [
        "CH1 (yellow) is the source and CH2 (cyan) the voltage of D1, which is the output: a sine with flat tops at about ±0.68 V.",
        "Open the Currents view: D1 and D2 take turns, each one conducts in one half.",
        "Set V1 to 0.5 V: neither diode conducts and the output equals the input.",
        "Set R1 to 100 Ω: the diode current rises to about 43 mA and the clipping level rises only to about 0.74 V.",
      ],
      key: "Output limited to about ±0.7 V; I max ≈ (5 V − 0.7 V) / 1 kΩ ≈ 4.3 mA",
    },
    ro: {
      what: "Un limitator cu diode: două diode montate invers una față de alta țin ieșirea între circa −0,7 V și +0,7 V. Astfel de circuite protejează intrările amplificatoarelor și microcontrolerelor de tensiuni prea mari.",
      how: [
        "V1 dă 5 V amplitudine la 2 Hz. Curentul iese din borna +, trece prin R1 spre nodul de ieșire și revine la borna − prin D1 sau D2.",
        "Cât timp ieșirea rămâne între −0,7 V și +0,7 V, ambele diode blochează și ieșirea urmărește sursa.",
        "Semialternanța pozitivă: peste circa 0,7 V, D1 conduce de sus în jos și ține ieșirea la circa +0,7 V.",
        "Semialternanța negativă: sub circa −0,7 V, D2 conduce de jos în sus și ține ieșirea la circa −0,7 V.",
        "Restul tensiunii cade pe R1, până la 5 − 0,7 ≈ 4,3 V, deci curentul este de cel mult circa 4,3 mA.",
      ],
      parts: [
        { name: "V1", role: "Sursă de c.a., 5 V amplitudine, 2 Hz: semnalul prea mare pentru intrare." },
        { name: "R1", role: "1 kΩ: limitează curentul prin diode la circa 4,3 mA și preia partea de tensiune pe care ieșirea nu o poate avea." },
        { name: "D1", role: "Diodă cu anodul la ieșire: conduce în semialternanța pozitivă și limitează ieșirea la circa +0,7 V." },
        { name: "D2", role: "Diodă cu catodul la ieșire: conduce în semialternanța negativă și limitează ieșirea la circa −0,7 V." },
      ],
      try: [
        "CH1 (galben) este sursa, iar CH2 (cyan) tensiunea pe D1, adică ieșirea: o sinusoidă cu vârfurile tăiate la circa ±0,68 V.",
        "Deschide vederea Curenți: D1 și D2 conduc pe rând, fiecare într-o semialternanță.",
        "Pune V1 la 0,5 V: nicio diodă nu conduce, iar ieșirea este egală cu intrarea.",
        "Pune R1 la 100 Ω: curentul prin diode crește la circa 43 mA, iar nivelul de limitare crește doar până la circa 0,74 V.",
      ],
      key: "Ieșire limitată la circa ±0,7 V; I max ≈ (5 V − 0,7 V) / 1 kΩ ≈ 4,3 mA",
    },
  },

  clamper: {
    en: {
      what: "A diode clamper: a capacitor and a diode shift the whole AC wave up, so it hardly goes below 0 V. Clampers restore the DC level of video signals and are the first half of a voltage doubler.",
      how: [
        "V1 gives 5 V peak at 2 Hz. C1 is in series with the output, and D1 points from ground up to the output node.",
        "First negative half: the output tries to fall below −0.7 V, so D1 conducts. Current leaves the − terminal of V1, now the higher one, goes up through D1 and C1 into the + terminal.",
        "This charges C1 to about 4.3 V, with its output side positive.",
        "From then on C1 acts like a 4.3 V battery in series with V1. The output is the source plus about 4.3 V: from about −0.7 V to about +9.1 V. The top is a little below 9.3 V because R1 discharges C1 between top-ups.",
        "R1 slowly discharges C1 (τ = 4.7 s), so D1 tops it up with a short pulse near each negative peak.",
      ],
      parts: [
        { name: "V1", role: "AC source, 5 V peak, 2 Hz: the input signal, centred on 0 V." },
        { name: "C1", role: "470 µF in series: holds about 4.3 V and adds it to the input. The signal passes through it to the output." },
        { name: "D1", role: "Diode, anode at ground: conducts only when the output tries to fall below about −0.7 V, and charges C1." },
        { name: "R1", role: "10 kΩ: the load; the output is across it. It slowly discharges C1, by about 0.45 V per period." },
      ],
      try: [
        "CH1 (yellow) is the source and CH2 (cyan) the output on R1: the same shape, shifted up by about 4.3 V.",
        "The first period is different: C1 starts empty, and the output only reaches about 4.9 V until C1 has charged.",
        "Set R1 to 1 kΩ: C1 discharges faster (τ = 0.47 s) and the output top drops to about 7.5 V.",
      ],
      key: "v_out ≈ v_in + (5 V − 0.7 V): from about −0.7 V to +9.1 V",
    },
    ro: {
      what: "Un circuit de deplasare a nivelului (clamper): un condensator și o diodă ridică toată unda alternativă, astfel încât aproape nu mai coboară sub 0 V. Se folosește la refacerea nivelului continuu al semnalelor video și este prima jumătate a unui dublor de tensiune.",
      how: [
        "V1 dă 5 V amplitudine la 2 Hz. C1 este în serie cu ieșirea, iar D1 este orientată de la masă în sus, spre nodul de ieșire.",
        "Prima semialternanță negativă: ieșirea încearcă să coboare sub −0,7 V, deci D1 conduce. Curentul iese din borna − a lui V1, acum cea cu potențial mai mare, urcă prin D1 și C1 și intră în borna +.",
        "Astfel C1 se încarcă la circa 4,3 V, cu armătura dinspre ieșire pozitivă.",
        "De acum C1 se comportă ca o baterie de 4,3 V în serie cu V1. Ieșirea este sursa plus circa 4,3 V: de la circa −0,7 V la circa +9,1 V. Vârful este puțin sub 9,3 V, pentru că R1 descarcă C1 între reîncărcări.",
        "R1 descarcă încet C1 (τ = 4,7 s), așa că D1 îl reîncarcă printr-un impuls scurt lângă fiecare vârf negativ.",
      ],
      parts: [
        { name: "V1", role: "Sursă de c.a., 5 V amplitudine, 2 Hz: semnalul de intrare, centrat pe 0 V." },
        { name: "C1", role: "470 µF în serie: păstrează circa 4,3 V și îi adaugă la intrare. Semnalul trece prin el spre ieșire." },
        { name: "D1", role: "Diodă cu anodul la masă: conduce doar când ieșirea încearcă să coboare sub circa −0,7 V și încarcă C1." },
        { name: "R1", role: "10 kΩ: sarcina; ieșirea este tensiunea pe el. Descarcă încet C1, cu circa 0,45 V pe perioadă." },
      ],
      try: [
        "CH1 (galben) este sursa, iar CH2 (cyan) ieșirea pe R1: aceeași formă, ridicată cu circa 4,3 V.",
        "Prima perioadă este diferită: C1 pornește descărcat, iar ieșirea ajunge doar la circa 4,9 V până se încarcă C1.",
        "Pune R1 la 1 kΩ: C1 se descarcă mai repede (τ = 0,47 s), iar vârful ieșirii scade la circa 7,5 V.",
      ],
      key: "v_ieșire ≈ v_intrare + (5 V − 0,7 V): de la circa −0,7 V la +9,1 V",
    },
  },

  doubler: {
    en: {
      what: "A voltage doubler (Greinacher): two diodes and two capacitors make a DC voltage of almost twice the AC peak. Bug zappers and air ionizers use such circuits, often with many stages (a Cockcroft-Walton multiplier), to get a high voltage without a big transformer.",
      how: [
        "V1 gives 5 V peak at 2 Hz. C1 and D1 form a clamper: in each negative half, current leaves the − terminal, goes up through D1 and C1 into the + terminal and charges C1 to about 4.3 V.",
        "The middle node, where C1, D1 and D2 meet, then swings from about −0.7 V to about +8.5 V: the source plus the voltage of C1.",
        "Positive half: current leaves the + terminal, passes C1 and D2 into C2 and R1, and returns along the bottom wire to the − terminal. C2 charges towards the peak of the middle node.",
        "Between peaks D2 blocks, so C2 cannot discharge backwards. It feeds R1 alone with about 0.75 mA.",
        "C2 builds up step by step over about 4 s (8 periods) and settles between about 7.2 V and 7.9 V.",
      ],
      parts: [
        { name: "V1", role: "AC source, 5 V peak, 2 Hz: the input." },
        { name: "C1", role: "470 µF in series: charged to about 4.3 V by D1, it lifts the source voltage before D2." },
        { name: "D1", role: "Diode, anode at ground: charges C1 in the negative half and keeps the middle node above about −0.7 V." },
        { name: "D2", role: "Diode from the middle node to the output: lets charge into C2 only near the positive peaks and stops it from flowing back." },
        { name: "C2", role: "470 µF: the output reservoir. It holds about 7.2 to 7.9 V, almost twice the source peak." },
        { name: "R1", role: "10 kΩ: the load. It draws about 0.75 mA and causes a ripple of about 0.7 V." },
      ],
      try: [
        "CH3 (magenta) shows C2 rising one step per period until it levels off near 7.5 V.",
        "CH2 (cyan) is the voltage of D1 from anode to cathode, so it shows the middle node upside down: between +0.7 V and about −8.5 V.",
        "Set R1 to 100 kΩ: the load is lighter and the output reaches about 8.6 V with almost no ripple.",
      ],
      key: "V_out ≈ 2 × 5 V − 2 × 0.7 V = 8.6 V without load; about 7.5 V with R1 = 10 kΩ",
    },
    ro: {
      what: "Un dublor de tensiune (Greinacher): două diode și două condensatoare dau o tensiune continuă de aproape două ori vârful tensiunii alternative. Aparatele anti-insecte și ionizatoarele de aer folosesc astfel de circuite, adesea cu multe etaje (multiplicator Cockcroft-Walton), ca să obțină tensiune mare fără un transformator mare.",
      how: [
        "V1 dă 5 V amplitudine la 2 Hz. C1 și D1 formează un clamper: în fiecare semialternanță negativă curentul iese din borna −, urcă prin D1 și C1 în borna + și încarcă C1 la circa 4,3 V.",
        "Nodul din mijloc, unde se întâlnesc C1, D1 și D2, oscilează apoi între circa −0,7 V și +8,5 V: sursa plus tensiunea de pe C1.",
        "Semialternanța pozitivă: curentul iese din borna +, trece prin C1 și D2 în C2 și R1 și revine pe firul de jos la borna −. C2 se încarcă spre vârful nodului din mijloc.",
        "Între vârfuri D2 blochează, deci C2 nu se poate descărca înapoi. El alimentează singur R1 cu circa 0,75 mA.",
        "C2 crește în trepte timp de circa 4 s (8 perioade) și se stabilizează între circa 7,2 V și 7,9 V.",
      ],
      parts: [
        { name: "V1", role: "Sursă de c.a., 5 V amplitudine, 2 Hz: intrarea." },
        { name: "C1", role: "470 µF în serie: încărcat de D1 la circa 4,3 V, ridică tensiunea sursei înainte de D2." },
        { name: "D1", role: "Diodă cu anodul la masă: încarcă C1 în semialternanța negativă și ține nodul din mijloc peste circa −0,7 V." },
        { name: "D2", role: "Diodă de la nodul din mijloc la ieșire: lasă sarcina să intre în C2 doar lângă vârfurile pozitive și o împiedică să se întoarcă." },
        { name: "C2", role: "470 µF: rezervorul de ieșire. Păstrează circa 7,2 până la 7,9 V, aproape dublul vârfului sursei." },
        { name: "R1", role: "10 kΩ: sarcina. Consumă circa 0,75 mA și produce o ondulație de circa 0,7 V." },
      ],
      try: [
        "CH3 (magenta) arată cum C2 crește cu câte o treaptă pe perioadă, până se stabilizează în jur de 7,5 V.",
        "CH2 (cyan) este tensiunea pe D1 de la anod la catod, deci arată nodul din mijloc întors: între +0,7 V și circa −8,5 V.",
        "Pune R1 la 100 kΩ: sarcina este mai mică, iar ieșirea ajunge la circa 8,6 V, aproape fără ondulație.",
      ],
      key: "V_ieșire ≈ 2 × 5 V − 2 × 0,7 V = 8,6 V fără sarcină; circa 7,5 V cu R1 = 10 kΩ",
    },
  },
};

export default info;
