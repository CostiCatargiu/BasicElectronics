import type { ComponentDetail } from "./types";

export const sourceSensorDetails: Record<string, ComponentDetail> = {
  battery: {
    params: [
      {
        name: { en: "Chemistry and nominal voltage", ro: "Chimia elementului și tensiunea nominală" },
        sym: "V_nom",
        typical: {
          en: "Alkaline 1.5 V, NiMH 1.2 V, Li-ion 3.6 V to 3.7 V, LiFePO4 3.2 V, Li-SOCl2 3.6 V, CR2032 3 V, lead-acid 2 V per cell",
          ro: "Alcalină 1,5 V, NiMH 1,2 V, Li-ion 3,6 V până la 3,7 V, LiFePO4 3,2 V, Li-SOCl2 3,6 V, CR2032 3 V, plumb-acid 2 V pe element",
        },
        why: {
          en: "The chemistry fixes the voltage per cell, so it sets how many cells you need. Three alkaline cells give 4.5 V new and about 2.7 V empty, while one Li-ion cell covers 4.2 V to 3.0 V.",
          ro: "Chimia elementului determină tensiunea pe element și, prin urmare, numărul de elemente necesare. Trei elemente alcaline furnizează 4,5 V când sunt noi și circa 2,7 V la final de descărcare, în timp ce un singur element Li-ion acoperă intervalul de la 4,2 V la 3,0 V.",
        },
      },
      {
        name: { en: "End-of-discharge voltage", ro: "Tensiunea de final de descărcare" },
        sym: "V_cutoff",
        typical: {
          en: "Alkaline 0.9 V, NiMH 1.0 V, Li-ion 2.5 V to 3.0 V, LiFePO4 2.5 V, lead-acid 1.75 V per cell (10.5 V for 12 V)",
          ro: "Alcalină 0,9 V, NiMH 1,0 V, Li-ion 2,5 V până la 3,0 V, LiFePO4 2,5 V, plumb-acid 1,75 V pe element (10,5 V la 12 V)",
        },
        why: {
          en: "The rated capacity counts down to this voltage. A 3.3 V regulator with 0.2 V dropout stops at 3.5 V on one Li-ion cell, and leaves 10 % to 20 % of the charge unused.",
          ro: "Capacitatea nominală este declarată până la această tensiune. Un regulator de 3,3 V cu o cădere minimă de 0,2 V încetează să regleze când elementul Li-ion ajunge la 3,5 V, astfel că 10 % până la 20 % din sarcina acumulată rămâne nefolosită.",
        },
      },
      {
        name: { en: "Nominal capacity", ro: "Capacitatea nominală" },
        sym: "C",
        typical: {
          en: "CR2032 about 225 mAh, AA alkaline about 2500 mAh at 25 mA, 18650 Li-ion 2500 mAh to 3500 mAh at 0.2C, 12 V lead-acid 7 Ah at the 20 h rate",
          ro: "CR2032: circa 225 mAh. AA alcalin: circa 2500 mAh la 25 mA. 18650 Li-ion: 2500 mAh până la 3500 mAh la 0,2C. Acumulator cu plumb de 12 V: 7 Ah la regimul de descărcare de 20 h",
        },
        why: {
          en: "The capacity is measured at a low current and at 20 °C to 25 °C. An AA alkaline cell under a 1 A load gives less than half of its rated mAh.",
          ro: "Capacitatea se măsoară la un curent mic și la 20 °C până la 25 °C. Descărcat cu 1 A, un element AA alcalin livrează mai puțin de jumătate din capacitatea nominală.",
        },
      },
      {
        name: { en: "Maximum continuous and pulse discharge current", ro: "Curent maxim de descărcare continuu și în impuls" },
        sym: "I_max",
        typical: {
          en: "CR2032: a few mA. Energy 18650: 5 A to 10 A. High-drain 18650: 15 A to 30 A. Given as a C-rate: 1C = capacity in A.",
          ro: "CR2032: câțiva mA. 18650 optimizat pentru energie: 5 A până la 10 A. 18650 optimizat pentru putere: 15 A până la 30 A. Curentul se exprimă și ca regim de descărcare C: 1C înseamnă un curent egal numeric cu capacitatea, în A.",
        },
        why: {
          en: "A Wi-Fi module pulls 300 mA peaks. A coin cell cannot give that, its voltage collapses and the chip resets.",
          ro: "Un modul Wi-Fi consumă vârfuri de 300 mA. O baterie pastilă nu poate furniza un asemenea curent: tensiunea ei scade brusc, iar circuitul se resetează.",
        },
      },
      {
        name: { en: "Internal resistance", ro: "Rezistența internă" },
        sym: "R_i",
        typical: {
          en: "18650 Li-ion 15 mΩ to 50 mΩ, AA alkaline 0.15 Ω to 0.3 Ω new, CR2032 10 Ω to 40 Ω, rising as the cell empties or gets cold",
          ro: "18650 Li-ion: 15 mΩ până la 50 mΩ. AA alcalin nou: 0,15 Ω până la 0,3 Ω. CR2032: 10 Ω până la 40 Ω. Rezistența internă crește pe măsură ce elementul se descarcă sau se răcește",
        },
        why: {
          en: "The terminal voltage drops by I × R_i. A 20 mA radio pulse on a CR2032 with 20 Ω inside loses 0.4 V.",
          ro: "Tensiunea la borne scade cu I × R_i. Un impuls de emisie radio de 20 mA, consumat dintr-un CR2032 cu rezistența internă de 20 Ω, produce o cădere de 0,4 V.",
        },
      },
      {
        name: { en: "Self-discharge", ro: "Autodescărcare" },
        typical: {
          en: "Li-SOCl2 under 1 % per year, alkaline 2 % to 3 % per year, Li-ion 2 % to 3 % per month, lead-acid 3 % per month, standard NiMH 20 % or more per month",
          ro: "Li-SOCl2: sub 1 % pe an. Alcalin: 2 % până la 3 % pe an. Li-ion: 2 % până la 3 % pe lună. Plumb-acid: 3 % pe lună. NiMH obișnuit: 20 % sau mai mult pe lună",
        },
        why: {
          en: "For a device that must run 5 years on µA, self-discharge can eat more charge than the circuit. Low self-discharge NiMH, such as Eneloop, keeps about 70 % after years on the shelf.",
          ro: "La un aparat care trebuie să funcționeze 5 ani cu un consum de ordinul µA, autodescărcarea poate pierde mai multă sarcină decât consumă circuitul. Acumulatoarele NiMH cu autodescărcare redusă, de exemplu Eneloop, își păstrează circa 70 % din sarcină după ani de depozitare.",
        },
      },
      {
        name: { en: "Operating temperature range", ro: "Domeniul de temperatură de funcționare" },
        typical: {
          en: "Li-ion: discharge −20 °C to 60 °C, charge only 0 °C to 45 °C. Li-SOCl2: −55 °C to 85 °C. Alkaline: weak below −10 °C.",
          ro: "Li-ion: descărcare între −20 °C și 60 °C, încărcare numai între 0 °C și 45 °C. Li-SOCl2: −55 °C până la 85 °C. Alcalin: performanțe slabe sub −10 °C.",
        },
        why: {
          en: "Charging Li-ion below 0 °C plates metallic lithium on the anode. The cell loses capacity for good and can short inside later.",
          ro: "La încărcarea sub 0 °C, pe anodul elementului Li-ion se depune litiu metalic. Elementul pierde definitiv o parte din capacitate și poate ajunge ulterior la un scurtcircuit intern.",
        },
      },
      {
        name: { en: "Cycle life", ro: "Numărul de cicluri" },
        typical: {
          en: "Li-ion 300 to 1000 cycles, LiFePO4 2000 or more, NiMH 500 to 2000, lead-acid 200 to 300 full cycles, all to 80 % capacity",
          ro: "Li-ion: 300 până la 1000 de cicluri. LiFePO4: 2000 sau mai multe. NiMH: 500 până la 2000. Plumb-acid: 200 până la 300 de cicluri complete. Toate valorile sunt date până la scăderea capacității la 80 %",
        },
        why: {
          en: "A battery cycled daily for 5 years needs about 1800 cycles. Shallow cycles count less: lead-acid cycled to 30 % depth gives about 4 to 5 times more cycles than at 100 %.",
          ro: "Un acumulator încărcat și descărcat zilnic timp de 5 ani trebuie să suporte circa 1800 de cicluri. Ciclurile parțiale uzează mai puțin: un acumulator cu plumb din care se consumă la fiecare ciclu 30 % din capacitate suportă de circa 4 până la 5 ori mai multe cicluri decât unul descărcat complet.",
        },
      },
    ],
    choose: [
      {
        title: { en: "Compute the average current", ro: "Calculul consumului mediu" },
        text: {
          en: "I_avg = D × I_active + (1 − D) × I_sleep, with D the fraction of time awake. 20 mA for 50 ms every minute adds only 17 µA.",
          ro: "I_avg = D × I_activ + (1 − D) × I_repaus, unde D este fracțiunea din timp în care circuitul este activ. Un consum de 20 mA timp de 50 ms în fiecare minut adaugă doar 17 µA la consumul mediu.",
        },
      },
      {
        title: { en: "Match the voltage window", ro: "Corelarea domeniului de tensiune" },
        text: {
          en: "The circuit must work from the full voltage down to the cut-off. A 3.3 V chip that accepts 1.8 V to 3.6 V runs straight from a CR2032 or a Li-SOCl2 cell, but not from a 4.2 V Li-ion cell.",
          ro: "Circuitul trebuie să funcționeze pe tot intervalul, de la tensiunea elementului încărcat până la tensiunea de final de descărcare. Un circuit de 3,3 V care acceptă 1,8 V până la 3,6 V poate fi alimentat direct dintr-un CR2032 sau dintr-un element Li-SOCl2, dar nu dintr-un element Li-ion de 4,2 V.",
        },
      },
      {
        title: { en: "Check the peak current against R_i", ro: "Verificarea vârfului de curent în raport cu R_i" },
        text: {
          en: "Voltage under load = V_open − I_peak × R_i. Keep it above the brown-out level of the chip. If it does not, add a capacitor of 100 µF or more, or pick a cell with lower R_i.",
          ro: "Tensiunea în sarcină = V_gol − I_vârf × R_i. Această tensiune trebuie să rămână peste pragul de resetare la tensiune scăzută (brown-out) al circuitului. Dacă nu rămâne, se adaugă un condensator de cel puțin 100 µF sau se alege un element cu R_i mai mică.",
        },
      },
      {
        title: { en: "Derate the capacity", ro: "Reducerea capacității de calcul" },
        text: {
          en: "Count on 70 % to 80 % of the rated mAh, to cover cold, self-discharge and the cut-off of your circuit. Cold outdoor use with alkaline cells: count on 50 % or less.",
          ro: "În calcul se ia 70 % până la 80 % din capacitatea nominală, pentru a acoperi efectul frigului, autodescărcarea și pragul de oprire al circuitului. La exterior, pe timp rece, cu elemente alcaline, se contează pe cel mult 50 %.",
        },
      },
      {
        title: { en: "Choose primary or rechargeable", ro: "Alegerea între baterie și acumulator" },
        text: {
          en: "Average current in µA and years of life: primary lithium. Hundreds of mA and daily use: Li-ion or LiFePO4 with a CC/CV charger set to 4.20 V or 3.65 V per cell.",
          ro: "Pentru un consum mediu de ordinul µA și o durată de funcționare de ani de zile se alege o baterie primară cu litiu. Pentru sute de mA și utilizare zilnică se alege un acumulator Li-ion sau LiFePO4, cu încărcător CC/CV reglat la 4,20 V, respectiv 3,65 V pe element.",
        },
      },
      {
        title: { en: "Add protection and plan the transport", ro: "Protecția elementelor și transportul" },
        text: {
          en: "A bare Li-ion cell needs a protection circuit: overcharge near 4.3 V, over-discharge near 2.5 V, overcurrent and a fuse. Lithium cells ship as dangerous goods and need UN 38.3 test reports.",
          ro: "Un element Li-ion neprotejat se folosește numai împreună cu un circuit de protecție: la supraîncărcare, în jur de 4,3 V, la descărcare excesivă, în jur de 2,5 V, la supracurent, plus o siguranță fuzibilă. Elementele cu litiu se expediază în regim de transport ca mărfuri periculoase și necesită rapoarte de încercare UN 38.3.",
        },
      },
    ],
    example: {
      title: { en: "Battery for an outdoor sensor node that must last 5 years", ro: "Bateria unui nod de senzori de exterior cu autonomie de 5 ani" },
      given: [
        { en: "Awake 50 ms every 60 s at 20 mA, including the radio", ro: "Regim activ de 50 ms la fiecare 60 s, cu un consum de 20 mA, inclusiv emisia radio" },
        { en: "Sleep current 10 µA", ro: "Consum în repaus: 10 µA" },
        { en: "Supply range of the electronics: 2.0 V to 3.6 V", ro: "Domeniul tensiunii de alimentare a circuitului: 2,0 V până la 3,6 V" },
        { en: "Outdoors in Romania: −20 °C to 40 °C, no maintenance for 5 years", ro: "Montaj exterior, în România: −20 °C până la 40 °C, fără întreținere timp de 5 ani" },
      ],
      steps: [
        {
          en: "Duty cycle: D = 0.05 / 60 = 0.00083. Active share: 20 mA × 0.00083 = 16.7 µA. Total: I_avg = 16.7 + 10 = 26.7 µA.",
          ro: "Factorul de umplere: D = 0,05 / 60 = 0,00083. Contribuția regimului activ: 20 mA × 0,00083 = 16,7 µA. Consumul mediu total: I_avg = 16,7 + 10 = 26,7 µA.",
        },
        {
          en: "Five years is 43 800 h. Charge needed: 43 800 h × 0.0267 mA = 1169 mAh.",
          ro: "Cinci ani înseamnă 43 800 h. Sarcina electrică necesară: 43 800 h × 0,0267 mA = 1169 mAh.",
        },
        {
          en: "With 80 % usable capacity the cell must be rated 1169 / 0.8 = 1460 mAh or more.",
          ro: "Dacă se poate folosi 80 % din capacitate, elementul trebuie să aibă o capacitate nominală de cel puțin 1169 / 0,8 = 1460 mAh.",
        },
        {
          en: "A CR2032 of 225 mAh lasts only 225 / 0.0267 = 8400 h, under one year. Two AA alkaline cells give 3.0 V to 2.0 V, but lose most of their capacity at −20 °C.",
          ro: "Un CR2032 de 225 mAh asigură o autonomie de doar 225 / 0,0267 = 8400 h, adică sub un an. Două elemente AA alcaline furnizează între 3,0 V și 2,0 V, dar la −20 °C își pierd cea mai mare parte din capacitate.",
        },
        {
          en: "A Li-SOCl2 AA cell gives 3.6 V, works down to −55 °C and loses under 1 % per year. 3.6 V sits at the top of the 2.0 V to 3.6 V range; a fresh cell reads about 3.67 V open circuit, still below the 3.9 V or so absolute maximum of typical chips, so no regulator is needed.",
          ro: "Un element Li-SOCl2 de mărime AA furnizează 3,6 V, funcționează până la −55 °C și are o autodescărcare sub 1 % pe an. Tensiunea de 3,6 V se află la limita superioară a domeniului de 2,0 V până la 3,6 V. Un element nou are în gol circa 3,67 V, valoare aflată încă sub tensiunea maximă absolută a circuitelor obișnuite, de circa 3,9 V, deci regulatorul nu este necesar.",
        },
        {
          en: "Its weak point is pulses: put 100 µF to 470 µF across it, so the 20 mA radio bursts come from the capacitor.",
          ro: "Punctul slab al acestei chimii îl constituie impulsurile de curent. De aceea se montează la bornele elementului un condensator de 100 µF până la 470 µF, care furnizează vârfurile de 20 mA din timpul emisiei radio.",
        },
      ],
      result: {
        en: "A Saft LS14500, 3.6 V, 2600 mAh, with a 220 µF capacitor. At 80 % usable it gives 2080 / 0.0267 = 77 900 h, about 8.9 years.",
        ro: "Se alege un element Saft LS14500 de 3,6 V și 2600 mAh, cu un condensator de 220 µF. Cu 80 % din capacitate utilizabilă, autonomia este de 2080 / 0,0267 = 77 900 h, adică circa 8,9 ani.",
      },
    },
    parts: [
      {
        part: "Energizer / Duracell AA (LR6)",
        kind: { en: "Alkaline primary cell", ro: "Element primar alcalin" },
        specs: { en: "1.5 V, about 2500 mAh at low drain, much less above 500 mA", ro: "1,5 V, circa 2500 mAh la consum mic, mult mai puțin la curenți peste 500 mA" },
        use: { en: "Remotes, clocks, toys, low-cost devices at room temperature", ro: "Telecomenzi, ceasuri, jucării și aparate ieftine folosite la temperatura camerei" },
      },
      {
        part: "Panasonic Eneloop AA (BK-3MCC)",
        kind: { en: "Low self-discharge NiMH", ro: "NiMH cu autodescărcare redusă" },
        specs: { en: "1.2 V, about 2000 mAh, about 70 % left after 10 years of storage", ro: "1,2 V, circa 2000 mAh, păstrează circa 70 % din sarcină după 10 ani de depozitare" },
        use: { en: "Drop-in rechargeable for AA devices, cameras, test gear", ro: "Înlocuitor reîncărcabil direct pentru aparatele cu elemente AA, aparate foto și aparate de măsură" },
      },
      {
        part: "Samsung INR18650-30Q",
        kind: { en: "Li-ion 18650, high drain, unprotected", ro: "Li-ion 18650 pentru curenți mari, fără circuit de protecție" },
        specs: { en: "3.6 V nominal, 4.2 V full, 2.5 V cut-off, 3000 mAh, 15 A continuous", ro: "Tensiune nominală 3,6 V, 4,2 V la încărcare completă, final de descărcare 2,5 V, 3000 mAh, 15 A în regim continuu" },
        use: { en: "Packs for tools, e-bikes, torches, with a BMS", ro: "Baterii pentru scule electrice, biciclete electrice și lanterne, cu BMS" },
      },
      {
        part: "Panasonic CR2032",
        kind: { en: "Lithium coin cell, primary", ro: "Baterie pastilă cu litiu, primară" },
        specs: { en: "3 V, about 225 mAh at light load, R_i 10 Ω to 40 Ω", ro: "3 V, circa 225 mAh la consum mic, R_i 10 Ω până la 40 Ω" },
        use: { en: "RTC backup, key fobs, BLE beacons with sparse bursts", ro: "Alimentarea de rezervă a ceasului de timp real (RTC), chei auto cu telecomandă, balize BLE cu emisii rare" },
      },
      {
        part: "Saft LS14500",
        kind: { en: "Li-SOCl2 primary, AA size", ro: "Element primar Li-SOCl2, mărime AA" },
        specs: { en: "3.6 V, 2.6 Ah, −60 °C to 85 °C, under 1 % per year self-discharge", ro: "3,6 V, 2,6 Ah, −60 °C până la 85 °C, autodescărcare sub 1 % pe an" },
        use: { en: "Meters, alarms and sensor nodes that run 5 to 10 years", ro: "Contoare, alarme și noduri de senzori cu autonomie de 5 până la 10 ani" },
      },
      {
        part: "Yuasa NP7-12",
        kind: { en: "Sealed lead-acid (VRLA, AGM), 12 V", ro: "Acumulator cu plumb etanș (VRLA, AGM), 12 V" },
        specs: { en: "12 V, 7 Ah at the 20 h rate (0.35 A), 10.5 V cut-off, about 2.6 kg", ro: "12 V, 7 Ah la regimul de descărcare de 20 h (0,35 A), final de descărcare la 10,5 V, circa 2,6 kg" },
        use: { en: "UPS, alarm panels, small solar systems", ro: "UPS, centrale de alarmă, sisteme solare mici" },
      },
    ],
    mistakes: [
      {
        wrong: { en: "Charging a Li-ion cell below 0 °C", ro: "Încărcarea unui element Li-ion sub 0 °C" },
        right: {
          en: "Put an NTC on the cell and let the charger stop below 0 °C and above 45 °C. Most charger ICs have a TS pin for it.",
          ro: "Pe element se montează un termistor NTC, iar încărcătorul întrerupe încărcarea sub 0 °C și peste 45 °C. Majoritatea circuitelor integrate de încărcare au un pin TS destinat acestui scop.",
        },
      },
      {
        wrong: { en: "Using the rated mAh for a high-current load", ro: "Calculul autonomiei cu capacitatea nominală la un consum mare" },
        right: {
          en: "The rating holds at a low current. Read the discharge curves at your current and temperature, then derate.",
          ro: "Capacitatea nominală este valabilă numai la curent mic. Se citesc curbele de descărcare pentru curentul și temperatura din aplicație, apoi se aplică o rezervă.",
        },
      },
      {
        wrong: { en: "Mixing old and new cells, or two chemistries, in one series string", ro: "Elemente vechi și noi, sau de chimii diferite, legate în aceeași serie" },
        right: {
          en: "The weakest cell empties first and is then driven in reverse by the others. It leaks or vents. Use cells of the same type, batch and charge.",
          ro: "Elementul cel mai slab se descarcă primul, după care celelalte îl polarizează invers. Ca urmare, din element se scurge electrolit sau i se deschide supapa. Se folosesc elemente de același tip, din același lot și cu același nivel de încărcare.",
        },
      },
      {
        wrong: { en: "Carrying a bare 18650 cell loose in a pocket or a box of parts", ro: "Un element 18650 neprotejat purtat liber în buzunar sau într-o cutie cu piese" },
        right: {
          en: "A key or a coin across the terminals draws tens of amperes and heats the cell until it can catch fire. Keep cells in a plastic case and use protected cells or a BMS.",
          ro: "O cheie sau o monedă care atinge ambele borne scurtcircuitează elementul cu un curent de zeci de amperi, iar elementul se încălzește până se poate aprinde. Elementele se păstrează în cutii de plastic și se folosesc elemente protejate sau un BMS.",
        },
      },
    ],
    lessons: [
      { slug: "what-is-electricity", section: "The battery: chemical energy" },
      { slug: "ohms-law", section: "Current, voltage and resistance" },
      { slug: "thevenin-norton", section: "A circuit seen from two terminals" },
      { slug: "microcontroller-intro", section: "Power and clock" },
      { slug: "microcontroller-intro", section: "Sleep modes" },
    ],
  },
  ac: {
    params: [
      {
        name: { en: "Output voltage, RMS and peak", ro: "Tensiunea de ieșire, valoare efectivă și valoare de vârf" },
        sym: "V_rms, V_pp",
        typical: {
          en: "Transformers: 6 V to 24 V RMS. Generators: 1 mVpp to 10 Vpp into 50 Ω, 2 mVpp to 20 Vpp open circuit.",
          ro: "Transformatoare: 6 V până la 24 V valoare efectivă. Generatoare: 1 mVvv până la 10 Vvv pe o sarcină de 50 Ω, 2 mVvv până la 20 Vvv în gol.",
        },
        why: {
          en: "Transformers are rated in RMS, generators usually in Vpp. 12 V RMS is 17 V peak and 34 Vpp, so the capacitor after it must stand at least 17 V.",
          ro: "La transformatoare se specifică valoarea efectivă, la generatoare de obicei valoarea vârf la vârf. O tensiune efectivă de 12 V are valoarea de vârf de 17 V și 34 Vvv, deci condensatorul de după redresor trebuie să suporte cel puțin 17 V.",
        },
      },
      {
        name: { en: "Frequency range", ro: "Domeniul de frecvență" },
        sym: "f",
        typical: {
          en: "Mains 50 Hz ±1 %. Function generators 1 µHz to 30 MHz or 60 MHz for sine, less for square and pulse.",
          ro: "Rețeaua: 50 Hz ±1 %. Generatoare de funcții: de la 1 µHz până la 30 MHz sau 60 MHz pentru semnal sinusoidal, mai puțin pentru semnal dreptunghiular și impulsuri.",
        },
        why: {
          en: "The sine limit is the headline figure. A 25 MHz generator often gives square waves only to 10 MHz or so, with rise times of several ns.",
          ro: "Frecvența din denumirea generatorului este limita pentru semnalul sinusoidal. Un generator de 25 MHz furnizează adesea semnal dreptunghiular doar până în jur de 10 MHz, cu timpi de creștere de câteva ns.",
        },
      },
      {
        name: { en: "Output impedance", ro: "Impedanța de ieșire" },
        sym: "Z_out",
        typical: {
          en: "Function generators 50 Ω. Mains transformer secondary 0.1 Ω to a few Ω. Audio outputs 1 Ω to 600 Ω.",
          ro: "Generatoare de funcții: 50 Ω. Secundarul unui transformator de rețea: 0,1 Ω până la câțiva Ω. Ieșiri audio: 1 Ω până la 600 Ω.",
        },
        why: {
          en: "The generator display assumes a 50 Ω load. Into a high-impedance load, such as a scope input or an RC filter, you get twice the set voltage.",
          ro: "Valoarea afișată de generator presupune o sarcină de 50 Ω. Pe o sarcină de impedanță mare, de exemplu intrarea unui osciloscop sau un filtru RC, tensiunea obținută este dublul celei reglate.",
        },
      },
      {
        name: { en: "Harmonic distortion", ro: "Distorsiunile armonice totale" },
        sym: "THD",
        typical: {
          en: "Bench DDS generators about 0.1 % to 0.2 % up to 100 kHz. Mains often 2 % to 5 %. Audio analysers below 0.001 %.",
          ro: "Generatoare DDS de laborator: circa 0,1 % până la 0,2 %, până la 100 kHz. Rețeaua: frecvent 2 % până la 5 %. Analizoare audio: sub 0,001 %.",
        },
        why: {
          en: "You cannot measure a filter or an amplifier cleaner than the source. To test an audio stage at 0.01 % THD you need a source at 0.001 %.",
          ro: "Distorsiunile unui filtru sau ale unui amplificator nu pot fi măsurate sub nivelul distorsiunilor sursei. Pentru a testa un etaj audio cu THD de 0,01 % este necesară o sursă cu 0,001 %.",
        },
      },
      {
        name: { en: "Frequency accuracy and stability", ro: "Precizia și stabilitatea frecvenței" },
        typical: {
          en: "Standard crystal ±1 ppm to ±20 ppm. With an OCXO or a 10 MHz reference input: 0.01 ppm and better.",
          ro: "Oscilator cu cuarț obișnuit: ±1 ppm până la ±20 ppm. Cu OCXO sau cu intrare de referință de 10 MHz: 0,01 ppm sau mai bine.",
        },
        why: {
          en: "20 ppm at 10 MHz is 200 Hz off. That matters when you tune a narrow filter or a radio receiver, not when you test an RC filter.",
          ro: "O eroare de 20 ppm la 10 MHz înseamnă o abatere de 200 Hz. Abaterea contează la acordarea unui filtru îngust sau a unui receptor radio, nu și la testarea unui filtru RC.",
        },
      },
      {
        name: { en: "Ground reference and isolation", ro: "Referința de masă și izolarea față de pământ" },
        typical: {
          en: "Bench generators and scopes: BNC shield tied to protective earth. Transformers and adapters: output isolated from mains.",
          ro: "La generatoarele și osciloscoapele de laborator, ecranul conectorului BNC este legat la conductorul de protecție. La transformatoare și adaptoare, ieșirea este izolată galvanic de rețea.",
        },
        why: {
          en: "The generator ground clip is earthed. Clip it to a node that is not at ground and you make a short through the earth wire.",
          ro: "Clema de masă a generatorului este legată la pământ. Conectată la un nod care nu se află la potențialul pământului, ea produce un scurtcircuit prin conductorul de protecție.",
        },
      },
      {
        name: { en: "Rated power and current", ro: "Puterea și curentul nominal" },
        sym: "VA, I_max",
        typical: {
          en: "Small mains transformers 1 VA to 100 VA. Generator outputs about 100 mA peak, a few hundred mW into 50 Ω.",
          ro: "Transformatoare mici de rețea: 1 VA până la 100 VA. Ieșirile generatoarelor: circa 100 mA valoare de vârf, câteva sute de mW pe 50 Ω.",
        },
        why: {
          en: "A 12 V, 10 VA transformer gives 0.83 A RMS. After a bridge and a capacitor, plan on about 0.5 A DC, because the charging pulses heat the winding.",
          ro: "Un transformator de 12 V și 10 VA furnizează 0,83 A valoare efectivă. După puntea redresoare și condensatorul de filtrare se poate conta pe circa 0,5 A în curent continuu, deoarece impulsurile de încărcare a condensatorului încălzesc suplimentar înfășurarea.",
        },
      },
      {
        name: { en: "Safety class and standards", ro: "Clasa de protecție și standardele" },
        typical: {
          en: "Class I (earthed) or class II (double insulated, square-in-square symbol). Safety transformers to EN 61558, SELV output below 50 V AC.",
          ro: "Clasa I (cu legare la pământ) sau clasa II (cu izolație dublă, simbolul pătrat în pătrat). Transformatoare de siguranță conforme cu EN 61558, cu ieșire SELV sub 50 V c.a.",
        },
        why: {
          en: "Build only from a certified safety transformer or adapter. Then the low-voltage side stays safe to touch even if a part fails.",
          ro: "Montajele se alimentează numai printr-un transformator de siguranță sau un adaptor certificat. Astfel partea de joasă tensiune poate fi atinsă fără pericol chiar dacă se defectează o componentă.",
        },
      },
    ],
    choose: [
      {
        title: { en: "Decide what the source is for", ro: "Stabilirea rolului sursei" },
        text: {
          en: "Power at 50 Hz: a transformer or an AC adapter. A test signal of any frequency: a function generator. Never use mains directly on a breadboard.",
          ro: "Pentru alimentare la 50 Hz se folosește un transformator sau un adaptor de c.a. Pentru un semnal de test de orice frecvență se folosește un generator de funcții. Tensiunea rețelei nu se aplică niciodată direct pe o placă de test fără lipire.",
        },
      },
      {
        title: { en: "Convert between RMS, peak and peak-to-peak", ro: "Conversia între valoarea efectivă, de vârf și vârf la vârf" },
        text: {
          en: "For a sine, V_p = √2 × V_rms and V_pp = 2 × V_p. Set every voltage rating from the peak, plus 10 % for mains tolerance.",
          ro: "Pentru o sinusoidă, V_v = √2 × V_ef și V_vv = 2 × V_v. Tensiunea nominală a fiecărei componente se alege după valoarea de vârf, la care se adaugă 10 % pentru toleranța rețelei.",
        },
      },
      {
        title: { en: "Size the transformer in VA", ro: "Dimensionarea transformatorului în VA" },
        text: {
          en: "With a bridge and a capacitor the RMS winding current is about 1.6 to 1.8 × I_DC. A 12 V secondary for 0.5 A DC needs 12 × 0.9 = 10.8 VA, so buy 15 VA.",
          ro: "Cu punte redresoare și condensator de filtrare, valoarea efectivă a curentului prin înfășurare este de circa 1,6 până la 1,8 × I_cc. Un secundar de 12 V care trebuie să furnizeze 0,5 A în curent continuu necesită 12 × 0,9 = 10,8 VA, deci se alege un transformator de 15 VA.",
        },
      },
      {
        title: { en: "Account for the transformer regulation", ro: "Variația tensiunii transformatorului cu sarcina" },
        text: {
          en: "Small transformers give more than the label with no load. A 1 VA to 5 VA type can be 20 % to 50 % high when unloaded.",
          ro: "În gol, transformatoarele mici furnizează o tensiune mai mare decât cea de pe etichetă. La un transformator de 1 VA până la 5 VA, tensiunea de mers în gol poate depăși valoarea nominală cu 20 % până la 50 %.",
        },
      },
      {
        title: { en: "Pick the generator bandwidth and amplitude", ro: "Alegerea benzii și a amplitudinii generatorului" },
        text: {
          en: "Take a sine limit at least 5 times your highest test frequency, so square waves still look square. Check the amplitude at high-Z, which is twice the 50 Ω figure.",
          ro: "Se alege un generator cu limita pentru semnal sinusoidal de cel puțin 5 ori mai mare decât frecvența maximă de test, pentru ca semnalul dreptunghiular să-și păstreze forma. Amplitudinea se verifică pe sarcină de impedanță mare, unde este dublul valorii specificate pe 50 Ω.",
        },
      },
      {
        title: { en: "Set the load setting to match reality", ro: "Corelarea setării de sarcină cu sarcina reală" },
        text: {
          en: "Set the output to High-Z when it drives a scope or a circuit. Set it to 50 Ω only when a 50 Ω termination is really there.",
          ro: "Ieșirea se setează pe High-Z când generatorul este conectat la un osciloscop sau la un circuit cu impedanță mare. Setarea de 50 Ω se folosește numai când există efectiv o terminație de 50 Ω.",
        },
      },
    ],
    example: {
      title: { en: "Driving an RC low-pass filter from a 50 Ω function generator", ro: "Conectarea unui filtru RC trece-jos la un generator de funcții de 50 Ω" },
      given: [
        { en: "Filter: R = 1 kΩ, C = 100 nF", ro: "Filtru: R = 1 kΩ, C = 100 nF" },
        { en: "Generator: 50 Ω output, load setting left at 50 Ω, display 2 Vpp", ro: "Generator: impedanță de ieșire 50 Ω, setarea de sarcină lăsată pe 50 Ω, valoare afișată 2 Vvv" },
        { en: "Scope probe 10 MΩ on the input and the output of the filter", ro: "Sonde de osciloscop de 10 MΩ la intrarea și la ieșirea filtrului" },
      ],
      steps: [
        {
          en: "Corner frequency: f_c = 1 / (2π × 1 kΩ × 100 nF) = 1592 Hz.",
          ro: "Frecvența de tăiere: f_c = 1 / (2π × 1 kΩ × 100 nF) = 1592 Hz.",
        },
        {
          en: "With the 50 Ω setting, the generator makes 4 Vpp inside so that a 50 Ω load would see 2 Vpp.",
          ro: "Pe setarea de 50 Ω, generatorul produce intern 4 Vvv, astfel încât pe o sarcină de 50 Ω să rămână 2 Vvv.",
        },
        {
          en: "At 100 Hz the filter input is about 16 kΩ, mostly the capacitor. The scope reads almost 4 Vpp, twice the display.",
          ro: "La 100 Hz, impedanța de intrare a filtrului este de circa 16 kΩ, dată în principal de condensator. Osciloscopul indică aproape 4 Vvv, dublul valorii afișate.",
        },
        {
          en: "The 50 Ω adds to R in series. The real corner moves to 1 / (2π × 1050 × 100 nF) = 1516 Hz, 5 % lower.",
          ro: "Impedanța de ieșire de 50 Ω se adaugă în serie cu R. Frecvența de tăiere reală scade la 1 / (2π × 1050 × 100 nF) = 1516 Hz, adică cu 5 %.",
        },
        {
          en: "Fix: set the load to High-Z, so the display shows what an open circuit gets. Measure the filter gain as V_out / V_in with both probes, not against the display.",
          ro: "Remedierea: setarea de sarcină se trece pe High-Z, iar afișajul arată atunci tensiunea în gol. Amplificarea filtrului se măsoară ca raport V_ieș / V_in, cu ambele sonde, nu față de valoarea afișată.",
        },
        {
          en: "To remove the 5 % shift, make R at least 100 times the 50 Ω, here 5 kΩ or more, and scale C down.",
          ro: "Pentru a elimina abaterea de 5 %, R se alege de cel puțin 100 de ori mai mare decât 50 Ω, aici cel puțin 5 kΩ, iar C se micșorează în aceeași proporție.",
        },
      ],
      result: {
        en: "Use R = 10 kΩ and C = 10 nF, which keeps f_c = 1592 Hz. The 50 Ω now shifts it by 0.5 %, and with High-Z the input reads the set 2 Vpp.",
        ro: "Se aleg R = 10 kΩ și C = 10 nF, care păstrează f_c = 1592 Hz. Impedanța de 50 Ω o mai deplasează doar cu 0,5 %, iar pe setarea High-Z la intrare se măsoară cei 2 Vvv reglați.",
      },
    },
    parts: [
      {
        part: "Siglent SDG1032X",
        kind: { en: "Two-channel DDS function and arbitrary generator", ro: "Generator de funcții și arbitrar DDS, două canale" },
        specs: { en: "Sine to 30 MHz, 50 Ω output, up to 20 Vpp into high-Z", ro: "Semnal sinusoidal până la 30 MHz, impedanță de ieșire 50 Ω, până la 20 Vvv pe sarcină de impedanță mare" },
        use: { en: "Filter tests, clock and PWM signals on the bench", ro: "Testarea filtrelor, generarea semnalelor de ceas și PWM în laborator" },
      },
      {
        part: "Rigol DG1022Z",
        kind: { en: "Two-channel DDS function and arbitrary generator", ro: "Generator de funcții și arbitrar DDS, două canale" },
        specs: { en: "Sine to 25 MHz, 50 Ω output, up to 20 Vpp into high-Z", ro: "Semnal sinusoidal până la 25 MHz, impedanță de ieșire 50 Ω, până la 20 Vvv pe sarcină de impedanță mare" },
        use: { en: "Student and hobby labs, audio and filter work", ro: "Laboratoare studențești și de hobby, lucrări cu circuite audio și filtre" },
      },
      {
        part: "Block VB series / Myrra 44000 series",
        kind: { en: "Encapsulated PCB mains transformer, safety type", ro: "Transformator de rețea capsulat pentru circuit imprimat, de siguranță" },
        specs: { en: "230 V primary, 6 V to 24 V secondary, 0.35 VA to 30 VA, EN 61558", ro: "Primar 230 V, secundar 6 V până la 24 V, 0,35 VA până la 30 VA, EN 61558" },
        use: { en: "Linear supplies and low-voltage AC inside a device", ro: "Surse liniare și alimentare în c.a. de joasă tensiune în interiorul aparatelor" },
      },
      {
        part: "Toroidal transformer, 230 V to 2 × 12 V",
        kind: { en: "Toroidal mains transformer", ro: "Transformator toroidal de rețea" },
        specs: { en: "15 VA to 300 VA, low stray field, high inrush current", ro: "15 VA până la 300 VA, câmp de dispersie mic, curent de pornire mare" },
        use: { en: "Audio amplifiers and lab supplies", ro: "Amplificatoare audio și surse de laborator" },
      },
      {
        part: "Mean Well GS / GST series",
        kind: { en: "Desktop or wall adapter, class II", ro: "Adaptor de masă sau de priză, clasa II" },
        specs: { en: "Output DC 5 V to 48 V, 18 W to 280 W. Choose a plain AC transformer when you need real AC.", ro: "Ieșire în c.c. de 5 V până la 48 V, 18 W până la 280 W. Când este necesară o tensiune alternativă, se alege un transformator simplu de c.a." },
        use: { en: "Safe, certified power instead of a home-built mains stage", ro: "Alimentare sigură și certificată, în locul unui etaj de rețea construit artizanal" },
      },
    ],
    mistakes: [
      {
        wrong: { en: "Trusting the generator display when the load is not 50 Ω", ro: "Încrederea în valoarea afișată de generator când sarcina nu este de 50 Ω" },
        right: {
          en: "Into high-Z the voltage is twice the display. Set the output to High-Z or measure with the scope.",
          ro: "Pe o sarcină de impedanță mare, tensiunea este dublul valorii afișate. Ieșirea se setează pe High-Z sau tensiunea se măsoară cu osciloscopul.",
        },
      },
      {
        wrong: { en: "Clipping the generator or scope ground onto a node that is not at ground", ro: "Conectarea clemei de masă a generatorului sau a osciloscopului la un nod care nu se află la potențialul pământului" },
        right: {
          en: "Both grounds are earthed. Use a differential probe, or isolate the device under test with a transformer.",
          ro: "Ambele mase sunt legate la pământ. Se folosește o sondă diferențială sau circuitul testat se izolează printr-un transformator.",
        },
      },
      {
        wrong: { en: "Rating parts from the RMS value", ro: "Dimensionarea componentelor după valoarea efectivă" },
        right: {
          en: "Parts see the peak. 24 V RMS reaches 34 V peak, and 37 V at +10 % mains. Use 50 V capacitors.",
          ro: "Componentele sunt solicitate de valoarea de vârf. O tensiune efectivă de 24 V atinge 34 V la vârf și 37 V când rețeaua este la +10 %. Se folosesc condensatoare de 50 V.",
        },
      },
      {
        wrong: { en: "Building a transformerless capacitor dropper for a first project", ro: "O alimentare fără transformator, cu condensator de balast, ca prim proiect" },
        right: {
          en: "The whole circuit then sits at mains potential. Use an isolated transformer or a certified adapter.",
          ro: "Într-o astfel de alimentare, întregul circuit se află la potențialul rețelei. Se folosește un transformator cu izolare galvanică sau un adaptor certificat.",
        },
      },
    ],
    lessons: [
      { slug: "ac-impedance", section: "Describing a sine wave" },
      { slug: "diode-rectifier", section: "The half-wave rectifier" },
      { slug: "diode-rectifier", section: "The bridge rectifier" },
      { slug: "thevenin-norton", section: "Maximum power transfer" },
      { slug: "passive-components", section: "Transformers and fuses" },
      { slug: "rc-filters-bode", section: "The low-pass filter" },
    ],
  },
  solar: {
    params: [
      {
        name: { en: "Maximum power at STC", ro: "Puterea maximă în condiții standard de test (STC)" },
        sym: "P_max",
        typical: {
          en: "1 W to 20 W for small panels, 100 W to 450 W for roof panels, at 1000 W/m², 25 °C cell, AM1.5",
          ro: "1 W până la 20 W la panourile mici și 100 W până la 450 W la panourile de acoperiș, la 1000 W/m², temperatura celulei 25 °C, AM1,5",
        },
        why: {
          en: "STC is a lab point. A real panel in sun runs at 45 °C to 60 °C and often below 1000 W/m², so plan on 70 % to 80 % of P_max at noon.",
          ro: "Condițiile standard de test sunt un punct de lucru de laborator. În soare, un panou real are 45 °C până la 60 °C și primește adesea mai puțin de 1000 W/m², astfel că la prânz se poate conta pe 70 % până la 80 % din P_max.",
        },
      },
      {
        name: { en: "Open-circuit voltage", ro: "Tensiunea de mers în gol" },
        sym: "V_oc",
        typical: {
          en: "About 0.6 V to 0.7 V per silicon cell. 36 cells: about 21 V to 22 V. 60 cells: about 37 V to 40 V.",
          ro: "Circa 0,6 V până la 0,7 V pe celulă de siliciu. 36 de celule: circa 21 V până la 22 V. 60 de celule: circa 37 V până la 40 V.",
        },
        why: {
          en: "V_oc is the highest voltage the controller ever sees, and it rises in the cold. Rate the controller input above V_oc at the lowest temperature.",
          ro: "V_oc este cea mai mare tensiune aplicată vreodată regulatorului de încărcare și crește la temperaturi scăzute. Tensiunea admisă la intrarea regulatorului trebuie să depășească V_oc la temperatura minimă.",
        },
      },
      {
        name: { en: "Voltage at maximum power", ro: "Tensiunea în punctul de putere maximă" },
        sym: "V_mp",
        typical: {
          en: "About 0.5 V per cell at 25 °C. A 36-cell panel: about 17.5 V to 18.5 V.",
          ro: "Circa 0,5 V pe celulă la 25 °C. Un panou cu 36 de celule: circa 17,5 V până la 18,5 V.",
        },
        why: {
          en: "To charge a 12 V battery to 14.4 V, V_mp must stay above about 15 V even at 60 °C. That is why 12 V panels have 36 cells, not 30.",
          ro: "Pentru încărcarea unui acumulator de 12 V până la 14,4 V, V_mp trebuie să rămână peste circa 15 V chiar și la 60 °C. Din acest motiv panourile de 12 V au 36 de celule, nu 30.",
        },
      },
      {
        name: { en: "Short-circuit current and current at maximum power", ro: "Curentul de scurtcircuit și curentul în punctul de putere maximă" },
        sym: "I_sc, I_mp",
        typical: {
          en: "I_sc is about 1.05 to 1.1 × I_mp. A 100 W, 36-cell panel: I_mp about 5.5 A, I_sc about 6 A.",
          ro: "I_sc este circa 1,05 până la 1,1 × I_mp. Un panou de 100 W cu 36 de celule: I_mp circa 5,5 A, I_sc circa 6 A.",
        },
        why: {
          en: "The current is proportional to the light: half the irradiance, half the current. A panel cannot burn itself with a short, so I_sc sets the fuse and the wire size.",
          ro: "Curentul este proporțional cu iradianța: la jumătate din iradianță, panoul furnizează jumătate din curent. Scurtcircuitul nu distruge panoul, iar I_sc este valoarea după care se aleg siguranța și secțiunea conductoarelor.",
        },
      },
      {
        name: { en: "Temperature coefficients", ro: "Coeficienții de temperatură" },
        sym: "β_Voc, γ_Pmax",
        typical: {
          en: "V_oc about −0.3 %/°C, which is about −2 mV/°C per cell. P_max about −0.35 %/°C to −0.45 %/°C.",
          ro: "V_oc circa −0,3 %/°C, adică circa −2 mV/°C pe celulă. P_max circa −0,35 %/°C până la −0,45 %/°C.",
        },
        why: {
          en: "A cell at 60 °C is 35 °C above STC. A 36-cell panel then loses 36 × 2 mV × 35 = 2.5 V and about 14 % of its power.",
          ro: "La 60 °C, celula este cu 35 °C peste temperatura din condițiile standard de test. Un panou cu 36 de celule pierde atunci 36 × 2 mV × 35 = 2,5 V și circa 14 % din putere.",
        },
      },
      {
        name: { en: "Module efficiency", ro: "Randamentul modulului" },
        sym: "η",
        typical: {
          en: "Monocrystalline 20 % to 23 %, polycrystalline 15 % to 18 %, small epoxy panels 10 % to 15 %, amorphous 6 % to 9 %",
          ro: "Siliciu monocristalin: 20 % până la 23 %. Policristalin: 15 % până la 18 %. Panouri mici încapsulate în rășină: 10 % până la 15 %. Siliciu amorf: 6 % până la 9 %",
        },
        why: {
          en: "Efficiency sets the area, not the cost per watt. At 20 %, 1 m² gives 200 W at STC. At 10 % you need twice the area.",
          ro: "Randamentul determină suprafața necesară, nu costul pe watt. La un randament de 20 %, 1 m² furnizează 200 W în condiții standard de test. La 10 % este necesară o suprafață dublă.",
        },
      },
      {
        name: { en: "Bypass diodes and shading", ro: "Diodele de ocolire și umbrirea" },
        typical: {
          en: "Usually 3 Schottky diodes per 60-cell panel, 1 or 2 on 36-cell panels, none on small 1 W panels",
          ro: "De obicei 3 diode Schottky la un panou cu 60 de celule, 1 sau 2 la cele cu 36 de celule, niciuna la panourile mici de 1 W",
        },
        why: {
          en: "Cells are in series, so one shaded cell limits the current of its whole string. The bypass diode lets the current go around that string and loses only its part of the power.",
          ro: "Celulele sunt legate în serie, așa că o singură celulă umbrită limitează curentul întregului șir. Dioda de ocolire preia curentul pe lângă șirul respectiv, iar panoul pierde doar puterea acelui șir.",
        },
      },
    ],
    choose: [
      {
        title: { en: "Compute the daily energy", ro: "Calculul energiei consumate zilnic" },
        text: {
          en: "E = average power × 24 h. A load of 50 mA at 12 V is 0.6 W, so 14.4 Wh per day.",
          ro: "E = puterea medie × 24 h. O sarcină care consumă 50 mA la 12 V are 0,6 W, deci necesită 14,4 Wh pe zi.",
        },
      },
      {
        title: { en: "Use the worst month's peak sun hours", ro: "Calculul pentru luna cea mai defavorabilă" },
        text: {
          en: "Peak sun hours are kWh/m² per day. In Romania they are about 1.5 h in December and 5 h to 6 h in July. Size for December if it must run all year.",
          ro: "Numărul de ore de soare plin este egal numeric cu energia solară primită, în kWh/m² pe zi. În România, valoarea este de circa 1,5 h în decembrie și de 5 h până la 6 h în iulie. Dacă sistemul trebuie să funcționeze tot anul, se dimensionează pentru luna decembrie.",
        },
      },
      {
        title: { en: "Size the panel with the losses", ro: "Dimensionarea panoului, inclusiv pierderile" },
        text: {
          en: "P_panel = E / (sun hours × η_system). Take η_system ≈ 0.7 with a PWM controller and ≈ 0.8 with MPPT, for heat, dirt, wiring and battery losses.",
          ro: "P_panou = E / (ore de soare × η_sistem). Pentru a acoperi pierderile cauzate de încălzire, murdărie, cabluri și acumulator, se ia η_sistem ≈ 0,7 cu regulator PWM și ≈ 0,8 cu regulator MPPT.",
        },
      },
      {
        title: { en: "Match the cell count to the battery", ro: "Corelarea numărului de celule cu acumulatorul" },
        text: {
          en: "With PWM, the panel works at battery voltage, so use 36 cells for 12 V. With MPPT the panel voltage can be higher, and a 60-cell panel at 30 V charges 12 V efficiently.",
          ro: "Cu regulator PWM, panoul lucrează la tensiunea acumulatorului, deci pentru 12 V se folosește un panou cu 36 de celule. Cu regulator MPPT, tensiunea panoului poate fi mai mare, iar un panou cu 60 de celule, la 30 V, încarcă eficient un acumulator de 12 V.",
        },
      },
      {
        title: { en: "Choose PWM or MPPT", ro: "Alegerea între PWM și MPPT" },
        text: {
          en: "PWM is cheap and fine under about 100 W. MPPT converts the extra panel voltage into current and gains 10 % to 30 %, more in cold weather.",
          ro: "Regulatorul PWM este ieftin și potrivit pentru puteri sub circa 100 W. Regulatorul MPPT transformă surplusul de tensiune al panoului în curent și obține cu 10 % până la 30 % mai multă energie, iar pe vreme rece câștigul este și mai mare.",
        },
      },
      {
        title: { en: "Check the cold V_oc and the night leakage", ro: "Verificarea V_oc la frig și a curentului invers din timpul nopții" },
        text: {
          en: "V_oc at −20 °C is about 10 % to 15 % above the label. A controller blocks reverse current at night; a bare panel needs a series Schottky diode.",
          ro: "La −20 °C, V_oc depășește cu circa 10 % până la 15 % valoarea de pe etichetă. Regulatorul de încărcare blochează noaptea curentul invers, iar un panou conectat fără regulator are nevoie de o diodă Schottky în serie.",
        },
      },
    ],
    example: {
      title: { en: "Solar supply for a 12 V sensor station that runs all winter", ro: "Alimentarea solară a unei stații de senzori de 12 V care funcționează toată iarna" },
      given: [
        { en: "Load: 50 mA average at 12 V, 24 h a day", ro: "Sarcină: consum mediu de 50 mA la 12 V, 24 h pe zi" },
        { en: "Location: Romania, December peak sun hours ≈ 1.5 h", ro: "Amplasament: România, ore de soare plin în decembrie ≈ 1,5 h" },
        { en: "3 days without sun must be covered", ro: "Autonomie cerută: 3 zile fără soare" },
        { en: "Outdoor temperature −20 °C to 40 °C", ro: "Temperatura exterioară: −20 °C până la 40 °C" },
      ],
      steps: [
        {
          en: "Daily energy: 12 V × 0.05 A × 24 h = 14.4 Wh, which is 1.2 Ah per day.",
          ro: "Energia zilnică: 12 V × 0,05 A × 24 h = 14,4 Wh, adică 1,2 Ah pe zi.",
        },
        {
          en: "Panel with a PWM controller: 14.4 / (1.5 × 0.7) = 13.7 W. Take the next common size, 20 W, 36 cells.",
          ro: "Puterea panoului, cu regulator PWM: 14,4 / (1,5 × 0,7) = 13,7 W. Se alege următoarea putere uzuală, un panou de 20 W cu 36 de celule.",
        },
        {
          en: "Storage: 3 days × 1.2 Ah = 3.6 Ah. LiFePO4 cannot be charged below 0 °C without heating, so use sealed lead-acid (AGM).",
          ro: "Capacitatea de stocare: 3 zile × 1,2 Ah = 3,6 Ah. Un acumulator LiFePO4 nu poate fi încărcat sub 0 °C fără încălzire, de aceea se folosește un acumulator cu plumb etanș (AGM).",
        },
        {
          en: "Lead-acid: use at most 50 % depth, and count on 80 % capacity in the cold. 3.6 / (0.5 × 0.8) = 9 Ah, so take a 12 Ah battery.",
          ro: "Acumulatorul cu plumb se descarcă cel mult 50 %, iar la frig se contează pe 80 % din capacitate. Rezultă 3,6 / (0,5 × 0,8) = 9 Ah, deci se alege un acumulator de 12 Ah.",
        },
        {
          en: "Cold V_oc: 21.6 V at 25 °C, plus 36 × 2 mV × 45 °C = 3.2 V, gives 24.8 V. The controller input must accept at least 25 V.",
          ro: "V_oc la frig: la 21,6 V, valoarea de la 25 °C, se adaugă 36 × 2 mV × 45 °C = 3,2 V și rezultă 24,8 V. Intrarea regulatorului trebuie să admită cel puțin 25 V.",
        },
        {
          en: "In July the same panel gives about 20 × 5.5 × 0.7 = 77 Wh per day. The controller stops the charge at 14.4 V and floats at 13.6 V, so the surplus is harmless.",
          ro: "În iulie, același panou produce circa 20 × 5,5 × 0,7 = 77 Wh pe zi. Regulatorul oprește încărcarea la 14,4 V și trece pe tensiunea de menținere de 13,6 V, deci surplusul nu afectează acumulatorul.",
        },
      ],
      result: {
        en: "A 20 W, 18 V, 36-cell panel, a 10 A PWM controller for 12 V with an input rated above 25 V, and a 12 V, 12 Ah AGM battery.",
        ro: "Se aleg un panou de 20 W și 18 V cu 36 de celule, un regulator PWM de 10 A pentru 12 V, cu tensiunea admisă la intrare peste 25 V, și un acumulator AGM de 12 V, 12 Ah.",
      },
    },
    parts: [
      {
        part: "Generic 6 V, 1 W mini panel",
        kind: { en: "Epoxy or PET laminated panel, 10 to 12 cells", ro: "Panou laminat în rășină sau PET, cu 10 până la 12 celule" },
        specs: { en: "About 6 V at 160 mA in full sun, about 7 V open circuit", ro: "Circa 6 V la 160 mA în soare plin, tensiune de mers în gol de circa 7 V" },
        use: { en: "Garden lights, charging one Li-ion cell through a charger IC", ro: "Lămpi de grădină, încărcarea unui element Li-ion printr-un circuit integrat de încărcare" },
      },
      {
        part: "Generic 18 V, 20 W panel",
        kind: { en: "Monocrystalline or polycrystalline, 36 cells, aluminium frame", ro: "Siliciu monocristalin sau policristalin, 36 de celule, ramă de aluminiu" },
        specs: { en: "V_mp about 18 V, I_mp about 1.1 A, V_oc about 22 V", ro: "V_mp circa 18 V, I_mp circa 1,1 A, V_oc circa 22 V" },
        use: { en: "12 V sensor stations, gate openers, small cameras", ro: "Stații de senzori de 12 V, automatizări pentru porți, camere de supraveghere mici" },
      },
      {
        part: "Generic 100 W, 36-cell panel",
        kind: { en: "Monocrystalline, 36 cells, 12 V class", ro: "Siliciu monocristalin, 36 de celule, pentru sisteme de 12 V" },
        specs: { en: "V_mp about 18 V, I_mp about 5.5 A, V_oc about 22 V, I_sc about 6 A", ro: "V_mp circa 18 V, I_mp circa 5,5 A, V_oc circa 22 V, I_sc circa 6 A" },
        use: { en: "Caravans, cabins, 12 V off-grid systems", ro: "Rulote, cabane, sisteme autonome de 12 V" },
      },
      {
        part: "Victron SmartSolar MPPT 75/15",
        kind: { en: "MPPT charge controller with Bluetooth", ro: "Regulator de încărcare MPPT cu Bluetooth" },
        specs: { en: "PV input up to 75 V, 15 A charge current, 12 V or 24 V battery", ro: "Tensiunea de intrare de la panouri până la 75 V, curent de încărcare 15 A, acumulator de 12 V sau 24 V" },
        use: { en: "Panels up to about 200 W on 12 V, lead-acid or lithium", ro: "Panouri de până la circa 200 W în sisteme de 12 V, cu acumulatoare cu plumb sau cu litiu" },
      },
      {
        part: "Consonance CN3791",
        kind: { en: "Single-cell Li-ion charger IC with fixed-voltage MPPT", ro: "Circuit integrat de încărcare pentru un element Li-ion, cu MPPT la tensiune fixă" },
        specs: { en: "Input 4.5 V to 28 V, switch-mode, charge current set by a sense resistor, up to about 4 A", ro: "Intrare de 4,5 V până la 28 V, funcționare în comutație, curent de încărcare stabilit printr-un rezistor de măsură, până la circa 4 A" },
        use: { en: "Solar-powered IoT nodes on one 18650 cell", ro: "Noduri IoT alimentate solar, cu un singur element 18650" },
      },
      {
        part: "Generic 10 A PWM controller, 12 V / 24 V",
        kind: { en: "PWM charge controller with load output", ro: "Regulator de încărcare PWM cu ieșire pentru sarcină" },
        specs: { en: "10 A, low-voltage disconnect of the load, reverse-current block at night", ro: "10 A, deconectarea sarcinii la tensiune scăzută a acumulatorului, blocarea curentului invers noaptea" },
        use: { en: "Small 12 V lead-acid systems with a 36-cell panel", ro: "Sisteme mici de 12 V cu acumulator cu plumb și panou cu 36 de celule" },
      },
    ],
    mistakes: [
      {
        wrong: { en: "Sizing the panel with summer sun hours", ro: "Dimensionarea panoului după orele de soare din timpul verii" },
        right: {
          en: "December gives about a quarter of July. Size for the worst month the system must work.",
          ro: "În decembrie, energia solară este de circa un sfert din cea din iulie. Panoul se dimensionează pentru luna cea mai defavorabilă din perioada în care sistemul trebuie să funcționeze.",
        },
      },
      {
        wrong: { en: "Putting a 60-cell panel on a PWM controller for a 12 V battery", ro: "Un panou cu 60 de celule conectat la un regulator PWM pentru acumulator de 12 V" },
        right: {
          en: "PWM pulls the panel down to about 13 V and wastes over half of its power. Use MPPT, or a 36-cell panel.",
          ro: "Regulatorul PWM coboară tensiunea panoului la circa 13 V, iar peste jumătate din puterea disponibilă se pierde. Se folosește un regulator MPPT sau un panou cu 36 de celule.",
        },
      },
      {
        wrong: { en: "Rating the controller input from the label V_oc", ro: "Alegerea tensiunii de intrare a regulatorului după V_oc de pe etichetă" },
        right: {
          en: "On a cold sunny morning V_oc is 10 % to 15 % higher. Check V_oc at the lowest local temperature.",
          ro: "Într-o dimineață rece și însorită, V_oc este cu 10 % până la 15 % mai mare. V_oc se verifică la temperatura minimă a locului de montaj.",
        },
      },
      {
        wrong: { en: "Mounting a panel where a pole or branch shades part of it", ro: "Montarea panoului într-un loc în care un stâlp sau o creangă îl umbrește parțial" },
        right: {
          en: "A shadow over a few cells can cut the output by a third or more. Mount it clear of shade from 10:00 to 14:00, facing south.",
          ro: "Umbrirea câtorva celule poate reduce puterea cu o treime sau mai mult. Panoul se montează orientat spre sud, într-un loc neumbrit între orele 10:00 și 14:00.",
        },
      },
    ],
    lessons: [
      { slug: "what-is-electricity", section: "Where voltage comes from" },
      { slug: "what-is-electricity", section: "Other sources of voltage" },
      { slug: "thevenin-norton", section: "Maximum power transfer" },
      { slug: "diode-rectifier", section: "Inside a diode" },
    ],
  },
  thermistor: {
    params: [
      {
        name: { en: "Rated zero-power resistance", ro: "Rezistența la 25 °C, la putere disipată nulă" },
        sym: "R25",
        typical: { en: "1 kΩ, 10 kΩ, 47 kΩ or 100 kΩ at 25 °C; 10 kΩ is the most common", ro: "1 kΩ, 10 kΩ, 47 kΩ sau 100 kΩ la 25 °C. Valoarea cea mai răspândită este 10 kΩ" },
        why: {
          en: "A 10 kΩ NTC fits a 3.3 V ADC with a 10 kΩ class series resistor. 100 kΩ draws 10 times less current, but the ADC input then needs a 100 nF capacitor to sample it.",
          ro: "Un NTC de 10 kΩ se potrivește cu un convertor analog-numeric de 3,3 V și cu un rezistor serie de ordinul a 10 kΩ. Cu un NTC de 100 kΩ, divizorul consumă un curent de 10 ori mai mic, dar intrarea convertorului are atunci nevoie de un condensator de 100 nF pentru o eșantionare corectă.",
        },
      },
      {
        name: { en: "Resistance tolerance", ro: "Toleranța rezistenței" },
        sym: "ΔR/R",
        typical: { en: "±1 %, ±2 %, ±3 %, ±5 % or ±10 % at 25 °C", ro: "±1 %, ±2 %, ±3 %, ±5 % sau ±10 % la 25 °C" },
        why: {
          en: "An NTC with B ≈ 3950 K changes about 4.4 % per °C at 25 °C. A ±5 % part can read about 1.1 °C off without calibration, a ±1 % part about 0.2 °C.",
          ro: "La 25 °C, rezistența unui NTC cu B ≈ 3950 K variază cu circa 4,4 % pe °C. Fără calibrare, un termistor cu toleranța de ±5 % poate introduce o eroare de circa 1,1 °C, iar unul de ±1 % o eroare de circa 0,2 °C.",
        },
      },
      {
        name: { en: "B constant", ro: "Constanta B" },
        sym: "B25/50, B25/85",
        typical: { en: "3380 K to 4300 K, tolerance ±0.5 % to ±3 %; the two temperatures it was measured between are in the name", ro: "3380 K până la 4300 K, cu toleranța de ±0,5 % până la ±3 %. Indicele arată cele două temperaturi între care a fost determinată constanta" },
        why: {
          en: "The B tolerance adds error away from 25 °C. ±1 % on B gives about ±0.7 °C at 85 °C. B25/50 and B25/85 of the same part differ, so use the one that matches your range.",
          ro: "Toleranța constantei B introduce o eroare suplimentară la temperaturi depărtate de 25 °C. O toleranță de ±1 % a lui B produce circa ±0,7 °C la 85 °C. Valorile B25/50 și B25/85 ale aceluiași termistor diferă, de aceea se folosește valoarea corespunzătoare domeniului de măsură.",
        },
      },
      {
        name: { en: "Operating temperature range", ro: "Domeniul de temperatură de funcționare" },
        typical: { en: "Epoxy bead and SMD −40 °C to 125 °C or 150 °C; glass-encapsulated up to 250 °C to 300 °C", ro: "Perlă în rășină epoxidică și SMD: −40 °C până la 125 °C sau 150 °C. Încapsulare în sticlă: până la 250 °C sau 300 °C" },
        why: {
          en: "An oven or a 3D printer hot end runs at 200 °C to 300 °C and needs a glass bead or a Pt100. Epoxy softens and drifts above its limit.",
          ro: "Un cuptor sau capul de extrudare al unei imprimante 3D lucrează la 200 °C până la 300 °C, deci necesită un termistor în sticlă sau un Pt100. Peste temperatura limită, rășina epoxidică se înmoaie, iar caracteristica termistorului derivă.",
        },
      },
      {
        name: { en: "Dissipation constant", ro: "Constanta de disipare" },
        sym: "δ",
        typical: { en: "About 1 mW/°C for SMD 0402 and 0603 in still air, 1.5 mW/°C to 7 mW/°C for leaded beads and discs", ro: "Circa 1 mW/°C la capsulele SMD 0402 și 0603 în aer liniștit, 1,5 mW/°C până la 7 mW/°C la perlele și discurile cu terminale" },
        why: {
          en: "Self-heating is ΔT = P / δ. 1 mW in a 1 mW/°C part makes it read 1 °C too high.",
          ro: "Autoîncălzirea este ΔT = P / δ. O putere de 1 mW disipată într-un termistor cu 1 mW/°C îl face să indice cu 1 °C mai mult.",
        },
      },
      {
        name: { en: "Thermal time constant", ro: "Constanta de timp termică" },
        sym: "τ",
        typical: { en: "Small beads 1 s to 10 s in still air, leaded discs 10 s to 30 s, probes in steel tubes 10 s to 60 s or more", ro: "Perle mici: 1 s până la 10 s în aer liniștit. Discuri cu terminale: 10 s până la 30 s. Sonde în tub de oțel: 10 s până la 60 s sau mai mult" },
        why: {
          en: "The sensor reaches 63 % of a step in τ and 99 % in 5τ. A 30 s probe needs 2.5 min to follow a step in water temperature.",
          ro: "La un salt de temperatură, senzorul atinge 63 % din variație după un timp τ și 99 % după 5τ. O sondă cu τ = 30 s are nevoie de 2,5 min pentru a urmări un salt al temperaturii apei.",
        },
      },
      {
        name: { en: "Sensor type and sensitivity", ro: "Tipul senzorului și sensibilitatea" },
        sym: "α",
        typical: { en: "NTC about −4 %/°C at 25 °C. Pt100 +0.385 Ω/°C (+0.385 %/°C). PTC switches sharply at its Curie point.", ro: "NTC circa −4 %/°C la 25 °C. Pt100 +0,385 Ω/°C (+0,385 %/°C). PTC comută brusc la punctul Curie." },
        why: {
          en: "An NTC is 10 times more sensitive than a Pt100 and needs no amplifier. A Pt100 is linear, interchangeable and works from −200 °C to 600 °C.",
          ro: "Un NTC este de 10 ori mai sensibil decât un Pt100 și nu necesită amplificator. Termorezistența Pt100 este aproape liniară, interschimbabilă și funcționează între −200 °C și 600 °C.",
        },
      },
      {
        name: { en: "Package", ro: "Capsula" },
        typical: { en: "SMD 0402 and 0603, epoxy bead with leads, glass bead, disc, screw-in or stainless probe with cable", ro: "SMD 0402 și 0603, perlă în rășină cu terminale, perlă în sticlă, disc, sondă filetată sau sondă din inox cu cablu" },
        why: {
          en: "The package sets how well the sensor touches what it measures. An SMD NTC on a board measures the board, not the air around it.",
          ro: "Capsula determină calitatea contactului termic dintre senzor și mediul măsurat. Un NTC SMD lipit pe placă măsoară temperatura plăcii, nu a aerului din jur.",
        },
      },
    ],
    choose: [
      {
        title: { en: "Pick the sensor type from range and accuracy", ro: "Alegerea tipului de senzor după domeniu și precizie" },
        text: {
          en: "−40 °C to 125 °C at ±1 °C: NTC. −200 °C to 600 °C or ±0.3 °C interchangeable: Pt100 or Pt1000. ±0.5 °C with no calibration and no math: a digital IC such as DS18B20.",
          ro: "Pentru −40 °C până la 125 °C cu ±1 °C se folosește un NTC. Pentru −200 °C până la 600 °C sau pentru ±0,3 °C cu senzori interschimbabili se folosește un Pt100 sau un Pt1000. Pentru ±0,5 °C fără calibrare și fără calcule se folosește un senzor digital integrat, de exemplu DS18B20.",
        },
      },
      {
        title: { en: "Choose R25", ro: "Alegerea lui R25" },
        text: {
          en: "Take 10 kΩ for a normal 3.3 V or 5 V ADC. Take 100 kΩ for battery devices, where 10 times less current matters.",
          ro: "Pentru un convertor analog-numeric obișnuit, de 3,3 V sau 5 V, se alege 10 kΩ. Pentru aparatele alimentate din baterii, la care un curent de 10 ori mai mic contează, se alege 100 kΩ.",
        },
      },
      {
        title: { en: "Set the series resistor at mid-range", ro: "Alegerea rezistorului serie pentru mijlocul domeniului" },
        text: {
          en: "The divider is most sensitive where R_series = R_NTC. Compute R_NTC at the middle temperature and take the nearest E24 value.",
          ro: "Divizorul are sensibilitatea maximă în punctul în care R_serie = R_NTC. Se calculează R_NTC la temperatura de la mijlocul domeniului și se alege cea mai apropiată valoare din seria E24.",
        },
      },
      {
        title: { en: "Check self-heating", ro: "Verificarea autoîncălzirii" },
        text: {
          en: "The worst power is V²/(4 × R_series). Keep P / δ under a tenth of your accuracy, or power the divider from a GPIO pin only while you read.",
          ro: "Puterea disipată în cazul cel mai defavorabil este V²/(4 × R_serie). Raportul P / δ trebuie să rămână sub o zecime din precizia cerută. Altfel, divizorul se alimentează de pe un pin GPIO numai pe durata citirii.",
        },
      },
      {
        title: { en: "Choose the tolerances or plan a calibration", ro: "Alegerea toleranțelor sau calibrarea" },
        text: {
          en: "For ±0.5 °C without calibration use R25 ±1 % and B ±1 %, with a 0.1 % series resistor. With a one-point calibration a ±5 % part can do as well near that point.",
          ro: "Pentru ±0,5 °C fără calibrare se folosește un termistor cu R25 ±1 % și B ±1 %, împreună cu un rezistor serie de 0,1 %. Cu o calibrare într-un singur punct, un termistor de ±5 % atinge aceeași precizie în jurul punctului respectiv.",
        },
      },
      {
        title: { en: "Pick the package for the thermal contact", ro: "Alegerea capsulei după contactul termic" },
        text: {
          en: "Board temperature: SMD 0603. Air: small bead on thin leads, τ of a few seconds. Liquids and pipes: sealed stainless probe with thermal paste.",
          ro: "Pentru temperatura plăcii se folosește o capsulă SMD 0603. Pentru aer, o perlă mică pe terminale subțiri, cu τ de câteva secunde. Pentru lichide și țevi, o sondă etanșă din inox, montată cu pastă termoconductoare.",
        },
      },
    ],
    example: {
      title: { en: "NTC divider for a 12-bit MCU ADC, 0 °C to 100 °C", ro: "Divizor cu NTC pentru convertorul analog-numeric de 12 biți al unui microcontroler, 0 °C până la 100 °C" },
      given: [
        { en: "NTC 10 kΩ at 25 °C, B = 3950 K, from the ADC input to ground", ro: "NTC de 10 kΩ la 25 °C, B = 3950 K, conectat între intrarea convertorului și masă" },
        { en: "ADC 12 bits, reference = supply = 3.3 V", ro: "Convertor de 12 biți, tensiunea de referință egală cu tensiunea de alimentare, 3,3 V" },
        { en: "Range 0 °C to 100 °C, wanted resolution 0.1 °C", ro: "Domeniul de măsură: 0 °C până la 100 °C, rezoluția cerută: 0,1 °C" },
        { en: "Dissipation constant of the NTC: 1 mW/°C", ro: "Constanta de disipare a NTC-ului: 1 mW/°C" },
      ],
      steps: [
        {
          en: "R_NTC = 10 kΩ × exp(B × (1/T − 1/298.15 K)). At 0 °C: 33.6 kΩ. At 50 °C: 3.59 kΩ. At 100 °C: 0.70 kΩ.",
          ro: "R_NTC = 10 kΩ × exp(B × (1/T − 1/298,15 K)). La 0 °C: 33,6 kΩ. La 50 °C: 3,59 kΩ. La 100 °C: 0,70 kΩ.",
        },
        {
          en: "The middle of the range is 50 °C, so the series resistor from 3.3 V is 3.6 kΩ, from E24.",
          ro: "Mijlocul domeniului este 50 °C, deci rezistorul serie conectat la 3,3 V se alege de 3,6 kΩ, din seria E24.",
        },
        {
          en: "Codes: 0 °C gives 4095 × 33.6 / 37.2 = 3699. 50 °C gives 2045. 100 °C gives 4095 × 0.70 / 4.30 = 665. The range uses 3034 of the 4096 codes.",
          ro: "Codurile convertorului: la 0 °C, 4095 × 33,6 / 37,2 = 3699. La 50 °C, 2045. La 100 °C, 4095 × 0,70 / 4,30 = 665. Domeniul de măsură ocupă 3034 din cele 4096 de coduri.",
        },
        {
          en: "Sensitivity at 50 °C: 3.3 × 3950 / (4 × 323.15²) = 31 mV/°C, which is 39 codes per °C. At the ends it falls to about 19 codes per °C at 0 °C and 16 codes per °C at 100 °C.",
          ro: "Sensibilitatea la 50 °C: 3,3 × 3950 / (4 × 323,15²) = 31 mV/°C, adică 39 de coduri pe °C. La capete scade la circa 19 coduri pe °C la 0 °C și 16 coduri pe °C la 100 °C.",
        },
        {
          en: "Even at 16 codes per °C one code is 0.06 °C, better than the 0.1 °C wanted.",
          ro: "Chiar și la 16 coduri pe °C, un cod corespunde la 0,06 °C, deci rezoluția este mai bună decât cei 0,1 °C ceruți.",
        },
        {
          en: "Self-heating: the worst power is 3.3² / (4 × 3600) = 0.76 mW, so 0.76 °C of error. Feed the divider from a GPIO pin for 1 ms every second: the average power falls 1000 times, to under 0.001 °C.",
          ro: "Autoîncălzirea: puterea în cazul cel mai defavorabil este 3,3² / (4 × 3600) = 0,76 mW, ceea ce înseamnă o eroare de 0,76 °C. Dacă divizorul se alimentează de pe un pin GPIO timp de 1 ms în fiecare secundă, puterea medie scade de 1000 de ori, iar eroarea ajunge sub 0,001 °C.",
        },
      ],
      result: {
        en: "A Vishay NTCLE100E3103 (10 kΩ, B25/85 3977 K) with a 3.6 kΩ, 1 % metal film resistor, powered from a GPIO pin, and 100 nF on the ADC input. Use the datasheet R-T table, not B = 3950 K, in the software.",
        ro: "Se alege un termistor Vishay NTCLE100E3103 (10 kΩ, B25/85 3977 K) cu un rezistor cu peliculă metalică de 3,6 kΩ, 1 %, divizorul fiind alimentat de pe un pin GPIO, iar la intrarea convertorului se montează 100 nF. În program se folosește tabelul R-T din foaia de catalog, nu B = 3950 K.",
      },
    },
    parts: [
      {
        part: "Murata NCP18XH103F03RB",
        kind: { en: "NTC, SMD 0603", ro: "NTC, SMD 0603" },
        specs: { en: "10 kΩ ±1 %, B25/50 3380 K ±1 %, −40 °C to 125 °C", ro: "10 kΩ ±1 %, B25/50 3380 K ±1 %, −40 °C până la 125 °C" },
        use: { en: "Board and battery-pack temperature, charger TS pins", ro: "Măsurarea temperaturii plăcii și a pachetelor de acumulatoare, conectarea la pinul TS al circuitelor de încărcare" },
      },
      {
        part: "Vishay NTCLE100E3103",
        kind: { en: "NTC, epoxy-coated leaded bead", ro: "NTC, perlă cu terminale, acoperită cu rășină epoxidică" },
        specs: { en: "10 kΩ ±2 % to ±5 % by suffix, B25/85 3977 K ±0.75 %, −40 °C to 125 °C", ro: "10 kΩ ±2 % până la ±5 %, în funcție de sufix, B25/85 3977 K ±0,75 %, −40 °C până la 125 °C" },
        use: { en: "Air and surface temperature, hobby and appliance boards", ro: "Temperatura aerului și a suprafețelor, în montaje de hobby și în electrocasnice" },
      },
      {
        part: "TDK (EPCOS) B57164K",
        kind: { en: "NTC, lacquered leaded disc", ro: "NTC, disc cu terminale, lăcuit" },
        specs: { en: "Many R25 values, ±5 % or ±10 %, about 5 mm disc", ro: "Gamă largă de valori R25, ±5 % sau ±10 %, disc cu diametrul de circa 5 mm" },
        use: { en: "Low-cost temperature compensation and monitoring", ro: "Compensarea termică și supravegherea temperaturii, la cost redus" },
      },
      {
        part: "Pt100 class B (IEC 60751)",
        kind: { en: "Platinum RTD, thin film or wire-wound", ro: "Termorezistență de platină, cu peliculă subțire sau bobinată" },
        specs: { en: "100 Ω at 0 °C, 0.385 Ω/°C, ±(0.3 + 0.005 × |t|) °C", ro: "100 Ω la 0 °C, 0,385 Ω/°C, ±(0,3 + 0,005 × |t|) °C" },
        use: { en: "Industrial process, ovens, −200 °C to 600 °C, with 3 or 4 wires", ro: "Procese industriale și cuptoare, între −200 °C și 600 °C, cu conexiune pe 3 sau 4 fire" },
      },
      {
        part: "Bourns MF-R series",
        kind: { en: "PTC resettable fuse (polymer), radial leads", ro: "Siguranță resetabilă PTC (polimer), terminale radiale" },
        specs: { en: "Hold current from 0.1 A to several A, trips at about 2 × hold, resets after cooling", ro: "Curent de menținere de la 0,1 A la câțiva A, declanșare la circa 2 × curentul de menținere, revenire automată după răcire" },
        use: { en: "Overcurrent protection of USB ports and small supplies, not for measuring", ro: "Protecția la supracurent a porturilor USB și a surselor mici. Nu se folosește pentru măsurarea temperaturii" },
      },
      {
        part: "Maxim DS18B20 (compare: TI LM35, ADI TMP36)",
        kind: { en: "Digital 1-Wire temperature sensor IC", ro: "Senzor de temperatură integrat, cu ieșire digitală 1-Wire" },
        specs: { en: "±0.5 °C from −10 °C to 85 °C, 9 to 12 bits, 750 ms at 12 bits. LM35 and TMP36: analog, 10 mV/°C.", ro: "±0,5 °C de la −10 °C la 85 °C, 9 până la 12 biți, 750 ms la 12 biți. LM35 și TMP36: analogice, 10 mV/°C." },
        use: { en: "Calibrated readings with no divider math, several sensors on one wire", ro: "Măsurări calibrate fără calculul divizorului, mai mulți senzori pe aceeași linie de date" },
      },
    ],
    mistakes: [
      {
        wrong: { en: "Using B = 3950 K from a shop listing for a part whose real B is 3380 K", ro: "Folosirea valorii B = 3950 K dintr-un anunț de vânzare pentru un termistor care are de fapt B = 3380 K" },
        right: {
          en: "At 80 °C the reading comes out about 71 °C, 9 °C low. Use the B and R-T table of the exact part number.",
          ro: "La 80 °C, temperatura calculată iese circa 71 °C, deci cu 9 °C mai mică. Se folosesc constanta B și tabelul R-T corespunzătoare codului exact al piesei.",
        },
      },
      {
        wrong: { en: "Powering the divider all the time with a small series resistor", ro: "Alimentarea permanentă a divizorului, cu un rezistor serie de valoare mică" },
        right: {
          en: "1 kΩ on 3.3 V can put 2.7 mW into the NTC, almost 3 °C of self-heating. Use a larger resistor or switch the divider on only to read.",
          ro: "Cu 1 kΩ la 3,3 V, în NTC se pot disipa 2,7 mW, ceea ce produce o autoîncălzire de aproape 3 °C. Se folosește un rezistor mai mare sau divizorul se alimentează numai pe durata citirii.",
        },
      },
      {
        wrong: { en: "Feeding the divider from a different supply than the ADC reference", ro: "Alimentarea divizorului din altă sursă decât referința convertorului" },
        right: {
          en: "Then every change of the supply looks like a change of temperature. Feed both from the same rail: the reading is then a pure ratio.",
          ro: "În acest caz, orice variație a tensiunii de alimentare apare ca o variație de temperatură. Divizorul și referința se alimentează din aceeași linie, iar rezultatul devine o măsurare ratiometrică, independentă de tensiunea de alimentare.",
        },
      },
      {
        wrong: { en: "Placing an SMD NTC next to a regulator and calling it air temperature", ro: "Un NTC SMD montat lângă un regulator și considerat senzor de temperatură a aerului" },
        right: {
          en: "It reads the copper, often 5 °C to 20 °C above the air. Put it on a cut-out tongue of board, or on a lead outside the case.",
          ro: "Termistorul măsoară temperatura cuprului, adesea cu 5 °C până la 20 °C peste cea a aerului. Se montează pe o limbă decupată din placă sau pe un cablu, în afara carcasei.",
        },
      },
    ],
    lessons: [
      { slug: "sensors-transducers", section: "The NTC thermistor" },
      { slug: "sensors-transducers", section: "From resistance to a number" },
      { slug: "sensors-transducers", section: "Sensitivity and linearisation" },
      { slug: "sensors-transducers", section: "Inside the sensors" },
      { slug: "mcu-peripherals", section: "The ADC" },
      { slug: "ohms-law", section: "The voltage divider" },
    ],
  },
  ldr: {
    params: [
      {
        name: { en: "Light resistance at 10 lux", ro: "Rezistența la 10 lucși" },
        sym: "R10",
        typical: { en: "GL5516: 5 kΩ to 10 kΩ. GL5528: 10 kΩ to 20 kΩ. Other types up to about 200 kΩ.", ro: "GL5516: 5 kΩ până la 10 kΩ. GL5528: 10 kΩ până la 20 kΩ. Alte tipuri: până la circa 200 kΩ." },
        why: {
          en: "The spread is a factor of 2 between parts of the same type. Without calibration, a 10 lux threshold can land anywhere from about 5 lux to 16 lux.",
          ro: "Între exemplare de același tip, valoarea poate varia de 2 ori. Fără calibrare, un prag calculat pentru 10 lucși poate cădea oriunde între circa 5 și 16 lucși.",
        },
      },
      {
        name: { en: "Dark resistance", ro: "Rezistența la întuneric" },
        sym: "R_dark",
        typical: { en: "Minimum 0.5 MΩ to 20 MΩ, measured 10 s after the light is turned off; GL5528 at least 1 MΩ", ro: "Valoare minimă de 0,5 MΩ până la 20 MΩ, măsurată la 10 s după stingerea luminii. GL5528: cel puțin 1 MΩ" },
        why: {
          en: "The ratio of dark to light resistance sets the swing of the divider. With 1 MΩ dark and 15 kΩ fixed, the output still moves by about 98 % of the supply.",
          ro: "Raportul dintre rezistența la întuneric și rezistența la lumină determină excursia tensiunii la ieșirea divizorului. Cu 1 MΩ la întuneric și un rezistor fix de 15 kΩ, ieșirea acoperă totuși circa 98 % din tensiunea de alimentare.",
        },
      },
      {
        name: { en: "Gamma (slope)", ro: "Gama (panta)" },
        sym: "γ",
        typical: { en: "0.5 to 0.9, given between 10 lux and 100 lux; GL5528 about 0.6", ro: "0,5 până la 0,9, determinată între 10 și 100 de lucși. GL5528: circa 0,6" },
        why: {
          en: "R = R10 × (E / 10 lux)^(−γ). With γ = 0.6, ten times more light divides the resistance by 4. Use it to place the threshold, not the tolerance band.",
          ro: "R = R10 × (E / 10 lux)^(−γ). Cu γ = 0,6, la o iluminare de zece ori mai mare rezistența scade de 4 ori. Gama se folosește pentru poziționarea pragului, nu pentru estimarea benzii de toleranță.",
        },
      },
      {
        name: { en: "Response time, rise and decay", ro: "Timpul de răspuns, la creștere și la descreștere" },
        typical: { en: "GL5528: about 20 ms rise and 30 ms decay. After long darkness, recovery can take seconds.", ro: "GL5528: circa 20 ms la creștere și 30 ms la descreștere. După o perioadă lungă de întuneric, revenirea poate dura câteva secunde." },
        why: {
          en: "An LDR is fine for daylight and lamps, but it cannot follow a 1 kHz IR remote or a 100 Hz flicker. A photodiode reacts in µs.",
          ro: "Fotorezistorul este potrivit pentru lumina zilei și pentru lămpi, dar nu poate urmări semnalul de 1 kHz al unei telecomenzi IR sau pâlpâirea de 100 Hz a unei surse de lumină. O fotodiodă răspunde în microsecunde sau mai repede.",
        },
      },
      {
        name: { en: "Peak spectral response", ro: "Maximul sensibilității spectrale" },
        sym: "λ_p",
        typical: { en: "CdS about 540 nm (green), close to the eye's 555 nm. CdSe types peak near 700 nm.", ro: "CdS: circa 540 nm (verde), aproape de maximul de 555 nm al ochiului. Tipurile cu CdSe au maximul în jur de 700 nm." },
        why: {
          en: "A CdS cell sees light much as the eye does, so it suits twilight switches. It hardly sees 940 nm infrared, unlike a silicon phototransistor.",
          ro: "Sensibilitatea spectrală a unui fotorezistor CdS este apropiată de cea a ochiului, de aceea este potrivit pentru comutatoarele crepusculare. Spre deosebire de un fototranzistor cu siliciu, este practic insensibil la infraroșul de 940 nm.",
        },
      },
      {
        name: { en: "Maximum voltage and power dissipation", ro: "Tensiunea maximă și puterea disipată maximă" },
        sym: "V_max, P_max",
        typical: { en: "GL5528: 150 V DC, 100 mW at 25 °C; larger 10 mm to 20 mm cells up to 250 V and 500 mW", ro: "GL5528: 150 V c.c., 100 mW la 25 °C. Fotorezistoarele mari, cu diametrul de 10 mm până la 20 mm: până la 250 V și 500 mW" },
        why: {
          en: "In bright light a 5 mm cell can drop to a few hundred ohms. On 12 V with no series resistor that is several hundred mW, and the cell overheats.",
          ro: "În lumină puternică, rezistența unui fotorezistor de 5 mm poate scădea la câteva sute de ohmi. Conectat la 12 V fără rezistor serie, el disipă câteva sute de mW și se supraîncălzește.",
        },
      },
      {
        name: { en: "RoHS status", ro: "Conformitatea RoHS" },
        typical: { en: "CdS and CdSe cells contain cadmium above the 0.01 % RoHS limit", ro: "Fotorezistoarele CdS și CdSe conțin cadmiu peste limita RoHS de 0,01 %" },
        why: {
          en: "You can use them for learning and repairs, but not in a new product sold in the EU. Use a phototransistor, a photodiode or an ambient light sensor IC there.",
          ro: "Fotorezistoarele pot fi folosite în scop didactic și la reparații, dar nu într-un produs nou comercializat în UE. Într-un astfel de produs se folosește un fototranzistor, o fotodiodă sau un senzor integrat de lumină ambiantă.",
        },
      },
    ],
    choose: [
      {
        title: { en: "Decide if an LDR is allowed", ro: "Verificarea restricțiilor de utilizare" },
        text: {
          en: "Hobby, teaching and repair: yes. A product for the EU market: no, because of RoHS. Then go to a phototransistor or a light sensor IC.",
          ro: "În montajele de hobby, în scop didactic și la reparații, fotorezistorul se poate folosi. Într-un produs pentru piața UE nu este permis, din cauza directivei RoHS, și se înlocuiește cu un fototranzistor sau cu un senzor de lumină integrat.",
        },
      },
      {
        title: { en: "Set the threshold light level", ro: "Stabilirea nivelului de iluminare al pragului" },
        text: {
          en: "Street-lamp switching is about 10 lux to 50 lux. A dim room is about 10 lux, an office about 500 lux, daylight 10 000 lux or more.",
          ro: "Iluminatul stradal se comută la circa 10 până la 50 de lucși. O cameră slab luminată are circa 10 lucși, un birou circa 500 de lucși, iar lumina zilei 10 000 de lucși sau mai mult.",
        },
      },
      {
        title: { en: "Pick R10 so the divider sits mid-supply at the threshold", ro: "Alegerea lui R10 pentru jumătate din tensiunea de alimentare la prag" },
        text: {
          en: "Compute R_LDR at the threshold with γ, and make the fixed resistor equal to it. A part with R10 of 10 kΩ to 20 kΩ gives fixed values of 10 kΩ to 47 kΩ, easy for an ADC.",
          ro: "Se calculează R_LDR la nivelul de prag cu ajutorul lui γ, iar rezistorul fix se alege egal cu această valoare. Un fotorezistor cu R10 de 10 kΩ până la 20 kΩ conduce la rezistoare fixe de 10 kΩ până la 47 kΩ, valori convenabile pentru intrarea unui convertor analog-numeric.",
        },
      },
      {
        title: { en: "Add hysteresis and a delay", ro: "Histerezisul și întârzierea" },
        text: {
          en: "Switch on and off at light levels about 2 times apart. Add a delay of 30 s to 2 min, so car headlights or a passing cloud do not switch the lamp.",
          ro: "Pragurile de aprindere și de stingere se aleg la niveluri de iluminare care diferă de circa 2 ori. Se adaugă o întârziere de 30 s până la 2 min, pentru ca farurile unei mașini sau un nor trecător să nu comute lampa.",
        },
      },
      {
        title: { en: "Plan a calibration or a trimmer", ro: "Calibrarea sau reglajul cu semireglabil" },
        text: {
          en: "The 2 to 1 spread of R10 moves the threshold by a factor of about 3. Use a trimmer potentiometer, or store a calibration value in the MCU.",
          ro: "Dispersia de 2 la 1 a lui R10 deplasează pragul de circa 3 ori. Se prevede un potențiometru semireglabil sau se memorează în microcontroler o valoare de calibrare.",
        },
      },
      {
        title: { en: "Shield it from the lamp it switches", ro: "Ecranarea senzorului față de lampa comandată" },
        text: {
          en: "If the lamp shines on the sensor, the circuit switches off, then on again, a few times per second. Point the sensor at the sky and away from the lamp.",
          ro: "Dacă lumina lămpii cade pe senzor, circuitul o stinge și o aprinde din nou de câteva ori pe secundă. Senzorul se orientează spre cer, departe de lampă.",
        },
      },
    ],
    example: {
      title: { en: "Twilight switch at about 10 lux on a 3.3 V MCU", ro: "Comutator crepuscular pentru circa 10 lucși, cu un microcontroler de 3,3 V" },
      given: [
        { en: "GL5528: R10 = 10 kΩ to 20 kΩ, take 15 kΩ as typical, γ = 0.6", ro: "GL5528: R10 = 10 kΩ până la 20 kΩ, cu valoarea tipică de 15 kΩ luată în calcul, γ = 0,6" },
        { en: "LDR from 3.3 V to the ADC input, fixed resistor from the input to ground", ro: "Fotorezistorul este conectat între 3,3 V și intrarea convertorului, iar rezistorul fix între intrare și masă" },
        { en: "Lamp on below 8 lux, off above 15 lux", ro: "Lampa se aprinde sub 8 lucși și se stinge peste 15 lucși" },
      ],
      steps: [
        {
          en: "At the 10 lux centre the LDR is 15 kΩ, so the fixed resistor is 15 kΩ, from E24. The input is then 1.65 V.",
          ro: "La valoarea centrală de 10 lucși, fotorezistorul are 15 kΩ, deci rezistorul fix se alege tot de 15 kΩ, din seria E24. Tensiunea la intrare este atunci de 1,65 V.",
        },
        {
          en: "At 8 lux: R = 15 kΩ × (10/8)^0.6 = 17.1 kΩ, so V = 3.3 × 15 / 32.1 = 1.54 V. The lamp switches on below 1.54 V.",
          ro: "La 8 lucși: R = 15 kΩ × (10/8)^0,6 = 17,1 kΩ, deci V = 3,3 × 15 / 32,1 = 1,54 V. Lampa se aprinde când tensiunea scade sub 1,54 V.",
        },
        {
          en: "At 15 lux: R = 15 kΩ × (10/15)^0.6 = 11.8 kΩ, so V = 3.3 × 15 / 26.8 = 1.85 V. The lamp switches off above 1.85 V.",
          ro: "La 15 lucși: R = 15 kΩ × (10/15)^0,6 = 11,8 kΩ, deci V = 3,3 × 15 / 26,8 = 1,85 V. Lampa se stinge când tensiunea depășește 1,85 V.",
        },
        {
          en: "Tolerance check: a 10 kΩ part reaches 15 kΩ at about 5 lux, a 20 kΩ part at about 16 lux. Calibrate once at dusk and store the reading.",
          ro: "Efectul toleranței: un exemplar cu R10 = 10 kΩ ajunge la 15 kΩ în jur de 5 lucși, iar unul cu 20 kΩ în jur de 16 lucși. Montajul se calibrează o singură dată, la amurg, iar valoarea citită se memorează.",
        },
        {
          en: "Power: the worst case is when R_LDR equals 15 kΩ, P = 1.65² / 15 kΩ = 0.18 mW, far below the 100 mW limit.",
          ro: "Puterea disipată: cazul cel mai defavorabil apare când R_LDR = 15 kΩ, iar P = 1,65² / 15 kΩ = 0,18 mW, mult sub limita de 100 mW.",
        },
        {
          en: "RoHS version: a TEMT6000 gives about 10 µA at 20 lux, so about 5 µA at 10 lux. Into a 100 kΩ resistor that is 0.5 V, and the thresholds scale with the light.",
          ro: "Varianta conformă RoHS: un TEMT6000 furnizează circa 10 µA la 20 de lucși, deci circa 5 µA la 10 lucși. Pe un rezistor de 100 kΩ rezultă 0,5 V, iar pragurile de tensiune variază proporțional cu iluminarea.",
        },
      ],
      result: {
        en: "For a hobby build: GL5528 with 15 kΩ to ground, on at 1.54 V, off at 1.85 V, with a 1 min delay and one calibration. For a product: TEMT6000 with 100 kΩ, or a VEML7700 that reads lux directly.",
        ro: "Pentru un montaj de hobby se folosește un GL5528 cu 15 kΩ spre masă, cu aprindere la 1,54 V, stingere la 1,85 V, o întârziere de 1 min și o calibrare. Pentru un produs se folosește un TEMT6000 cu 100 kΩ sau un VEML7700, care furnizează direct iluminarea în lucși.",
      },
    },
    parts: [
      {
        part: "GL5528",
        kind: { en: "CdS photoresistor, 5 mm", ro: "Fotorezistor CdS, 5 mm" },
        specs: { en: "10 kΩ to 20 kΩ at 10 lux, at least 1 MΩ dark, γ ≈ 0.6, 150 V, 100 mW", ro: "10 kΩ până la 20 kΩ la 10 lucși, cel puțin 1 MΩ la întuneric, γ ≈ 0,6, 150 V, 100 mW" },
        use: { en: "Learning kits, night lights, simple twilight switches", ro: "Kituri didactice, lămpi de veghe, comutatoare crepusculare simple" },
      },
      {
        part: "GL5516 / GL5537",
        kind: { en: "CdS photoresistors, same 5 mm family", ro: "Fotorezistoare CdS, aceeași familie de 5 mm" },
        specs: { en: "GL5516 about 5 kΩ to 10 kΩ at 10 lux, GL5537 about 20 kΩ to 30 kΩ", ro: "GL5516: circa 5 kΩ până la 10 kΩ la 10 lucși. GL5537: circa 20 kΩ până la 30 kΩ" },
        use: { en: "Choosing R10 to fit the divider and the light level", ro: "Permit alegerea lui R10 în funcție de divizor și de nivelul de iluminare" },
      },
      {
        part: "Vishay TEMT6000X01",
        kind: { en: "Silicon NPN phototransistor, SMD, eye-matched", ro: "Fototranzistor NPN cu siliciu, SMD, cu sensibilitate spectrală apropiată de a ochiului" },
        specs: { en: "About 10 µA at 20 lux, peak near 570 nm, µs response, RoHS", ro: "Circa 10 µA la 20 de lucși, maximul sensibilității în jur de 570 nm, timp de răspuns de ordinul µs, conform RoHS" },
        use: { en: "RoHS replacement for an LDR with an analog output", ro: "Înlocuitor conform RoHS al fotorezistorului, cu ieșire analogică" },
      },
      {
        part: "ROHM BH1750FVI",
        kind: { en: "Digital ambient light sensor, I²C", ro: "Senzor digital de lumină ambiantă, I²C" },
        specs: { en: "1 lux to 65 535 lux, 16 bits, about 120 ms per reading in high-resolution mode", ro: "1 până la 65 535 de lucși, 16 biți, circa 120 ms pentru o măsurare în modul de rezoluție mare" },
        use: { en: "Lux readings without calibration on hobby MCU boards", ro: "Măsurarea iluminării în lucși, fără calibrare, pe plăci de hobby cu microcontroler" },
      },
      {
        part: "Vishay VEML7700",
        kind: { en: "Digital ambient light sensor, I²C, 16 bits", ro: "Senzor digital de lumină ambiantă, I²C, 16 biți" },
        specs: { en: "0 lux to about 120 000 lux, resolution down to about 0.004 lux, 2.5 V to 3.6 V", ro: "0 până la circa 120 000 de lucși, rezoluție de până la circa 0,004 lucși, alimentare de 2,5 V până la 3,6 V" },
        use: { en: "Twilight switching and display dimming from very dark to full sun", ro: "Comutare crepusculară și reglarea luminozității afișajelor, de la întuneric aproape total la soare plin" },
      },
    ],
    mistakes: [
      {
        wrong: { en: "Using a fixed threshold from the typical R10 with no calibration", ro: "Un prag fix calculat din valoarea tipică a lui R10, fără calibrare" },
        right: {
          en: "Two GL5528 parts can switch at 5 lux and 16 lux. Add a trimmer or a one-time calibration.",
          ro: "Două exemplare GL5528 pot comuta unul la 5 lucși, celălalt la 16 lucși. Se prevede un potențiometru semireglabil sau o calibrare unică.",
        },
      },
      {
        wrong: { en: "Expecting an LDR to read a modulated IR signal or fast light changes", ro: "Folosirea unui fotorezistor pentru recepția unui semnal IR modulat sau a variațiilor rapide de lumină" },
        right: {
          en: "It needs tens of ms and barely sees 940 nm. Use a photodiode or an IR receiver module such as TSOP38238.",
          ro: "Fotorezistorul are un timp de răspuns de zeci de ms și este aproape insensibil la 940 nm. Se folosește o fotodiodă sau un modul receptor IR, de exemplu TSOP38238.",
        },
      },
      {
        wrong: { en: "Designing a CdS cell into a product for the EU market", ro: "Un fotorezistor CdS inclus în proiectul unui produs pentru piața UE" },
        right: {
          en: "It fails RoHS because of cadmium. Use a phototransistor, a photodiode or a light sensor IC from the start.",
          ro: "Din cauza cadmiului, produsul nu este conform RoHS. Încă de la început se prevede un fototranzistor, o fotodiodă sau un senzor de lumină integrat.",
        },
      },
      {
        wrong: { en: "Switching a lamp at one threshold with no hysteresis", ro: "Comutarea lămpii la un singur prag, fără histerezis" },
        right: {
          en: "At dusk the light crosses the threshold slowly and the lamp flickers for minutes. Use two thresholds about 2 times apart and a delay.",
          ro: "La amurg, iluminarea trece lent prin dreptul pragului, iar lampa pâlpâie minute în șir. Se folosesc două praguri care diferă de circa 2 ori și o întârziere.",
        },
      },
    ],
    lessons: [
      { slug: "sensors-transducers", section: "Light and position" },
      { slug: "sensors-transducers", section: "Inside the sensors" },
      { slug: "sensors-transducers", section: "What a sensor does" },
      { slug: "ohms-law", section: "The voltage divider" },
      { slug: "op-amp-ideal", section: "Without feedback: the comparator" },
      { slug: "mcu-peripherals", section: "The ADC" },
    ],
  },
};
