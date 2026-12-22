import type { ExampleInfoSet } from "./types";

// Solved problems: the statement, the worked solution in order, and what to check on the board. The numbers are the board's.

const info: ExampleInfoSet = {
  "loaded-divider": {
    en: {
      what: "A voltage divider with a load that can be switched in. It shows why a divider is a poor power supply: the load takes current and pulls the output down.",
      how: [
        "Unloaded (S1 open): the same current flows through R1 and R2, I = 12 V / (10 kΩ + 10 kΩ) = 0.6 mA, so Vout = R2 · I = 6 V. VM1 shows 6 V.",
        "Close S1: R3 is now in parallel with R2, R2 ∥ R3 = 10 kΩ · 10 kΩ / 20 kΩ = 5 kΩ.",
        "The divider is now 10 kΩ over 5 kΩ: Vout = 12 V × 5 / (10 + 5) = 4 V. The load took 2 V away.",
        "The current from V1 rises to 12 V / 15 kΩ = 0.8 mA; 0.4 mA goes through R2 and 0.4 mA through R3.",
        "Thévenin view: the divider is a 6 V source behind R1 ∥ R2 = 5 kΩ. A 10 kΩ load gets 6 V × 10 / (5 + 10) = 4 V, the same answer.",
      ],
      parts: [
        { name: "V1", role: "12 V battery." },
        { name: "R1", role: "10 kΩ: the upper resistor of the divider." },
        { name: "R2", role: "10 kΩ: the lower resistor; the output is across it." },
        { name: "VM1", role: "Voltmeter on the output." },
        { name: "S1", role: "Switch that connects the load." },
        { name: "R3", role: "10 kΩ load." },
      ],
      try: [
        "Close S1 and watch VM1 fall from 6 V to 4 V.",
        "Select R2, open Solve and choose Thévenin: Vth = 6 V and Rth = 5 kΩ. Every load follows from these two numbers.",
        "Set R3 to 100 kΩ: the output only falls to about 5.7 V. A divider works well when the load is at least 10 times R1 ∥ R2.",
      ],
      key: "Vout = Vth · RL / (Rth + RL) = 6 V × 10 kΩ / 15 kΩ = 4 V",
    },
    ro: {
      what: "Un divizor de tensiune la care se poate conecta o sarcină. Arată de ce un divizor este o sursă slabă: sarcina ia curent și trage ieșirea în jos.",
      how: [
        "Fără sarcină (S1 deschis): prin R1 și R2 trece același curent, I = 12 V / (10 kΩ + 10 kΩ) = 0,6 mA, deci Uieș = R2 · I = 6 V. VM1 arată 6 V.",
        "Închide S1: R3 ajunge în paralel cu R2, R2 ∥ R3 = 10 kΩ · 10 kΩ / 20 kΩ = 5 kΩ.",
        "Divizorul devine 10 kΩ peste 5 kΩ: Uieș = 12 V × 5 / (10 + 5) = 4 V. Sarcina a luat 2 V.",
        "Curentul din V1 crește la 12 V / 15 kΩ = 0,8 mA; 0,4 mA trec prin R2 și 0,4 mA prin R3.",
        "Văzut ca generator Thévenin, divizorul este o sursă de 6 V în serie cu R1 ∥ R2 = 5 kΩ. O sarcină de 10 kΩ primește 6 V × 10 / (5 + 10) = 4 V, același rezultat.",
      ],
      parts: [
        { name: "V1", role: "Baterie de 12 V." },
        { name: "R1", role: "10 kΩ: rezistorul de sus al divizorului." },
        { name: "R2", role: "10 kΩ: rezistorul de jos; ieșirea este la bornele lui." },
        { name: "VM1", role: "Voltmetru pe ieșire." },
        { name: "S1", role: "Întrerupătorul care conectează sarcina." },
        { name: "R3", role: "Sarcina de 10 kΩ." },
      ],
      try: [
        "Închide S1 și urmărește cum VM1 scade de la 6 V la 4 V.",
        "Selectează R2, deschide Rezolvă și alege Thévenin: Uth = 6 V și Rth = 5 kΩ. Orice sarcină rezultă din aceste două numere.",
        "Pune R3 la 100 kΩ: ieșirea scade doar la circa 5,7 V. Un divizor merge bine când sarcina este de cel puțin 10 ori R1 ∥ R2.",
      ],
      key: "Uieș = Uth · RS / (Rth + RS) = 6 V × 10 kΩ / 15 kΩ = 4 V",
    },
  },

  "current-divider": {
    en: {
      what: "A resistor in series with two resistors in parallel. The problem: find the total current and how it splits between the two branches.",
      how: [
        "The parallel pair: R2 ∥ R3 = 2.2 kΩ · 4.7 kΩ / 6.9 kΩ ≈ 1.50 kΩ.",
        "The whole circuit: Rtotal = R1 + R2 ∥ R3 = 1 kΩ + 1.50 kΩ = 2.50 kΩ, so I = 12 V / 2.50 kΩ ≈ 4.8 mA. A1 reads it.",
        "The voltage on the parallel pair: U = I · (R2 ∥ R3) ≈ 4.8 mA × 1.50 kΩ ≈ 7.2 V; R1 takes the other 4.8 V.",
        "Current divider: the smaller resistor takes the larger current. I2 = I · R3 / (R2 + R3) = 4.8 mA × 4.7 / 6.9 ≈ 3.27 mA (A2) and I3 = I · R2 / (R2 + R3) ≈ 1.53 mA (A3).",
        "Check with KCL at the top node: 3.27 mA + 1.53 mA = 4.8 mA.",
      ],
      parts: [
        { name: "V1", role: "12 V battery." },
        { name: "R1", role: "1 kΩ in series: all the current passes through it." },
        { name: "A1", role: "Ammeter for the total current, about 4.8 mA." },
        { name: "A2", role: "Ammeter in the R2 branch, about 3.27 mA." },
        { name: "R2", role: "2.2 kΩ: the smaller branch resistor, so the larger current." },
        { name: "A3", role: "Ammeter in the R3 branch, about 1.53 mA." },
        { name: "R3", role: "4.7 kΩ: the larger branch resistor, so the smaller current." },
      ],
      try: [
        "Add A2 and A3: their sum equals A1 (Kirchhoff's current law).",
        "Set R3 to 2.2 kΩ: the two branches become equal and each takes half of the total.",
        "Select R2, open Solve and compare Node potentials with Mesh currents: both give I2 ≈ 3.27 mA.",
      ],
      key: "I2 = I · R3 / (R2 + R3) ≈ 4.8 mA × 4.7 / 6.9 ≈ 3.27 mA",
    },
    ro: {
      what: "Un rezistor în serie cu două rezistoare în paralel. Problema: află curentul total și cum se împarte între cele două ramuri.",
      how: [
        "Perechea în paralel: R2 ∥ R3 = 2,2 kΩ · 4,7 kΩ / 6,9 kΩ ≈ 1,50 kΩ.",
        "Tot circuitul: Rtotal = R1 + R2 ∥ R3 = 1 kΩ + 1,50 kΩ = 2,50 kΩ, deci I = 12 V / 2,50 kΩ ≈ 4,8 mA. A1 îl arată.",
        "Tensiunea pe perechea în paralel: U = I · (R2 ∥ R3) ≈ 4,8 mA × 1,50 kΩ ≈ 7,2 V; pe R1 cad ceilalți 4,8 V.",
        "Divizorul de curent: rezistorul mai mic ia curentul mai mare. I2 = I · R3 / (R2 + R3) = 4,8 mA × 4,7 / 6,9 ≈ 3,27 mA (A2) și I3 = I · R2 / (R2 + R3) ≈ 1,53 mA (A3).",
        "Verificare cu teorema I a lui Kirchhoff în nodul de sus: 3,27 mA + 1,53 mA = 4,8 mA.",
      ],
      parts: [
        { name: "V1", role: "Baterie de 12 V." },
        { name: "R1", role: "1 kΩ în serie: tot curentul trece prin el." },
        { name: "A1", role: "Ampermetru pentru curentul total, circa 4,8 mA." },
        { name: "A2", role: "Ampermetru în ramura lui R2, circa 3,27 mA." },
        { name: "R2", role: "2,2 kΩ: rezistorul mai mic din ramuri, deci curentul mai mare." },
        { name: "A3", role: "Ampermetru în ramura lui R3, circa 1,53 mA." },
        { name: "R3", role: "4,7 kΩ: rezistorul mai mare din ramuri, deci curentul mai mic." },
      ],
      try: [
        "Adună A2 și A3: suma este egală cu A1 (teorema I a lui Kirchhoff).",
        "Pune R3 la 2,2 kΩ: cele două ramuri devin egale și fiecare ia jumătate din total.",
        "Selectează R2, deschide Rezolvă și compară Potențiale la noduri cu Curenți de ochiuri: ambele dau I2 ≈ 3,27 mA.",
      ],
      key: "I2 = I · R3 / (R2 + R3) ≈ 4,8 mA × 4,7 / 6,9 ≈ 3,27 mA",
    },
  },

  "balanced-bridge": {
    en: {
      what: "A Wheatstone bridge in balance: the ratios of the two sides are equal, so the voltmeter in the middle reads 0 V. This is how an unknown resistance is measured.",
      how: [
        "Left side: R1 and R2 divide 12 V. The middle point sits at VA = 12 V × R2 / (R1 + R2) = 12 × 2.2 / 3.2 = 8.25 V.",
        "Right side: R3 and R4 divide the same 12 V. VB = 12 V × R4 / (R3 + R4) = 12 × 3.3 / 4.8 = 8.25 V.",
        "VA = VB, so VM1 reads 0 V and no current would flow in a wire between A and B.",
        "The condition: R1 / R2 = R3 / R4, here 1 / 2.2 = 1.5 / 3.3 = 0.4545.",
        "If R4 is unknown and R1, R2, R3 are known, adjust until VM1 reads 0: then R4 = R3 · R2 / R1.",
      ],
      parts: [
        { name: "V1", role: "12 V battery that feeds both sides." },
        { name: "R1", role: "1 kΩ: upper left." },
        { name: "R2", role: "2.2 kΩ: lower left." },
        { name: "R3", role: "1.5 kΩ: upper right." },
        { name: "R4", role: "3.3 kΩ: lower right, the resistance being measured." },
        { name: "VM1", role: "Voltmeter between the two middle points: 0 V in balance." },
      ],
      try: [
        "Set R4 to 3.6 kΩ: VM1 moves to about 0.22 V. A small change gives a clear reading near balance.",
        "Set R4 back to 3.3 kΩ and change V1 to 6 V: VM1 stays at 0. The balance does not depend on the supply.",
        "Open the Wheatstone bridge example from the same list: it is out of balance and VM1 reads a voltage.",
      ],
      key: "Balance: R1 / R2 = R3 / R4, so R4 = R3 · R2 / R1 = 1.5 kΩ × 2.2 = 3.3 kΩ",
    },
    ro: {
      what: "O punte Wheatstone echilibrată: rapoartele celor două laturi sunt egale, deci voltmetrul din mijloc arată 0 V. Așa se măsoară o rezistență necunoscută.",
      how: [
        "Latura din stânga: R1 și R2 împart 12 V. Punctul din mijloc este la VA = 12 V × R2 / (R1 + R2) = 12 × 2,2 / 3,2 = 8,25 V.",
        "Latura din dreapta: R3 și R4 împart aceiași 12 V. VB = 12 V × R4 / (R3 + R4) = 12 × 3,3 / 4,8 = 8,25 V.",
        "VA = VB, deci VM1 arată 0 V și printr-un fir pus între A și B nu ar trece curent.",
        "Condiția: R1 / R2 = R3 / R4, aici 1 / 2,2 = 1,5 / 3,3 = 0,4545.",
        "Dacă R4 este necunoscut, iar R1, R2 și R3 sunt cunoscute, reglezi până când VM1 arată 0: atunci R4 = R3 · R2 / R1.",
      ],
      parts: [
        { name: "V1", role: "Baterie de 12 V care alimentează ambele laturi." },
        { name: "R1", role: "1 kΩ: sus în stânga." },
        { name: "R2", role: "2,2 kΩ: jos în stânga." },
        { name: "R3", role: "1,5 kΩ: sus în dreapta." },
        { name: "R4", role: "3,3 kΩ: jos în dreapta, rezistența măsurată." },
        { name: "VM1", role: "Voltmetru între cele două puncte din mijloc: 0 V la echilibru." },
      ],
      try: [
        "Pune R4 la 3,6 kΩ: VM1 ajunge la circa 0,22 V. Lângă echilibru o mică schimbare se vede clar.",
        "Readu R4 la 3,3 kΩ și schimbă V1 la 6 V: VM1 rămâne la 0. Echilibrul nu depinde de alimentare.",
        "Deschide din aceeași listă exemplul cu puntea Wheatstone: acolo puntea nu este echilibrată și VM1 arată o tensiune.",
      ],
      key: "Echilibru: R1 / R2 = R3 / R4, deci R4 = R3 · R2 / R1 = 1,5 kΩ × 2,2 = 3,3 kΩ",
    },
  },

  "mesh-3": {
    en: {
      what: "Three meshes side by side, with a battery at each end. The problem: find every branch current with the mesh-current method, three equations in three unknowns.",
      how: [
        "Give each mesh a clockwise current: I1 (left, through V1, R1, R2), I2 (middle, through R2, R3, R4) and I3 (right, through R4, R5, V2).",
        "KVL in mesh 1: 12 = (R1 + R2)·I1 − R2·I2, that is 12 = 3.2k·I1 − 2.2k·I2.",
        "KVL in mesh 2: 0 = −R2·I1 + (R2 + R3 + R4)·I2 − R4·I3, that is 0 = −2.2k·I1 + 6.5k·I2 − 3.3k·I3.",
        "KVL in mesh 3: −5 = −R4·I2 + (R4 + R5)·I3, that is −5 = −3.3k·I2 + 3.77k·I3 (V2 opposes I3).",
        "The solution: I1 ≈ 5.02 mA, I2 ≈ 1.84 mA, I3 ≈ 0.29 mA. The shared branches carry the differences: R2 gets I1 − I2 ≈ 3.17 mA and R4 gets I2 − I3 ≈ 1.56 mA.",
        "I3 is positive, so the current enters V2 at its + terminal: V1 is charging V2 with about 0.29 mA.",
      ],
      parts: [
        { name: "V1", role: "12 V battery in mesh 1." },
        { name: "R1", role: "1 kΩ, only in mesh 1: carries I1 ≈ 5.02 mA." },
        { name: "R2", role: "2.2 kΩ, shared by meshes 1 and 2: carries I1 − I2 ≈ 3.17 mA." },
        { name: "R3", role: "1 kΩ, only in mesh 2: carries I2 ≈ 1.84 mA." },
        { name: "R4", role: "3.3 kΩ, shared by meshes 2 and 3: carries I2 − I3 ≈ 1.56 mA." },
        { name: "R5", role: "470 Ω, only in mesh 3: carries I3 ≈ 0.29 mA." },
        { name: "V2", role: "5 V battery in mesh 3, being charged." },
      ],
      try: [
        "Open Solve and choose Mesh currents: the steps write the same three equations and show the loops on the circuit.",
        "Choose Node potentials: two unknown nodes instead of three meshes give the same currents. Fewer unknowns, less work.",
        "Set V2 to 9 V: I3 changes sign and V2 now delivers power to the circuit.",
      ],
      key: "I1 ≈ 5.02 mA, I2 ≈ 1.84 mA, I3 ≈ 0.29 mA; IR2 = I1 − I2, IR4 = I2 − I3",
    },
    ro: {
      what: "Trei ochiuri unul lângă altul, cu câte o baterie la fiecare capăt. Problema: află toți curenții din laturi cu metoda curenților de ochiuri, trei ecuații cu trei necunoscute.",
      how: [
        "Fiecare ochi primește un curent în sens orar: I1 (stânga, prin V1, R1, R2), I2 (mijloc, prin R2, R3, R4) și I3 (dreapta, prin R4, R5, V2).",
        "Teorema a II-a a lui Kirchhoff pe ochiul 1: 12 = (R1 + R2)·I1 − R2·I2, adică 12 = 3,2k·I1 − 2,2k·I2.",
        "Pe ochiul 2: 0 = −R2·I1 + (R2 + R3 + R4)·I2 − R4·I3, adică 0 = −2,2k·I1 + 6,5k·I2 − 3,3k·I3.",
        "Pe ochiul 3: −5 = −R4·I2 + (R4 + R5)·I3, adică −5 = −3,3k·I2 + 3,77k·I3 (V2 se opune lui I3).",
        "Soluția: I1 ≈ 5,02 mA, I2 ≈ 1,84 mA, I3 ≈ 0,29 mA. Laturile comune au diferențele: prin R2 trec I1 − I2 ≈ 3,17 mA, iar prin R4 trec I2 − I3 ≈ 1,56 mA.",
        "I3 este pozitiv, deci curentul intră în V2 pe la borna +: V1 încarcă V2 cu circa 0,29 mA.",
      ],
      parts: [
        { name: "V1", role: "Baterie de 12 V în ochiul 1." },
        { name: "R1", role: "1 kΩ, doar în ochiul 1: prin el trece I1 ≈ 5,02 mA." },
        { name: "R2", role: "2,2 kΩ, comun ochiurilor 1 și 2: prin el trece I1 − I2 ≈ 3,17 mA." },
        { name: "R3", role: "1 kΩ, doar în ochiul 2: prin el trece I2 ≈ 1,84 mA." },
        { name: "R4", role: "3,3 kΩ, comun ochiurilor 2 și 3: prin el trece I2 − I3 ≈ 1,56 mA." },
        { name: "R5", role: "470 Ω, doar în ochiul 3: prin el trece I3 ≈ 0,29 mA." },
        { name: "V2", role: "Baterie de 5 V în ochiul 3, care se încarcă." },
      ],
      try: [
        "Deschide Rezolvă și alege Curenți de ochiuri: pașii scriu aceleași trei ecuații și desenează ochiurile pe circuit.",
        "Alege Potențiale la noduri: două noduri necunoscute în loc de trei ochiuri dau aceiași curenți. Mai puține necunoscute, mai puțin calcul.",
        "Pune V2 la 9 V: I3 își schimbă semnul și V2 dă acum putere circuitului.",
      ],
      key: "I1 ≈ 5,02 mA, I2 ≈ 1,84 mA, I3 ≈ 0,29 mA; IR2 = I1 − I2, IR4 = I2 − I3",
    },
  },

  "diode-bias": {
    en: {
      what: "A silicon diode in forward bias with a series resistor. The problem: find the current and the voltage on the diode, first with the 0.7 V model, then compared with the board.",
      how: [
        "D1 is turned so its anode faces the + terminal of V1: it is forward biased and conducts.",
        "The 0.7 V model: the diode is a fixed drop of about 0.7 V. KVL on the loop gives 5 V = R1 · I + 0.7 V.",
        "So I = (5 − 0.7) V / 1 kΩ = 4.3 mA. A1 reads about 4.30 mA.",
        "The voltage on R1 is 4.3 V and VM1 reads the diode, about 0.70 V.",
        "The real diode follows an exponential law: 1N4148 drops 0.72 V at 10 mA, and a little less at 4.3 mA. The model error is under 1 %.",
      ],
      parts: [
        { name: "V1", role: "5 V battery." },
        { name: "A1", role: "Ammeter: the loop current, about 4.3 mA." },
        { name: "R1", role: "1 kΩ: limits the current; most of the 5 V drops on it." },
        { name: "D1", role: "1N4148 silicon diode in forward bias." },
        { name: "VM1", role: "Voltmeter on the diode, about 0.70 V." },
      ],
      try: [
        "Flip D1 (select it and press F): it is now reverse biased, A1 reads almost 0 and VM1 reads the full 5 V.",
        "Set V1 to 10 V: the current more than doubles to about 9.3 mA, but the diode voltage rises only by about 20 mV.",
        "Select D1 and open Solve: the steps use the diode's operating point found by the simulation.",
      ],
      key: "I = (V1 − VD) / R1 = (5 − 0.7) V / 1 kΩ = 4.3 mA",
    },
    ro: {
      what: "O diodă de siliciu polarizată direct, cu un rezistor în serie. Problema: află curentul și tensiunea pe diodă, întâi cu modelul de 0,7 V, apoi compară cu placa.",
      how: [
        "D1 are anodul spre borna + a lui V1: este polarizată direct și conduce.",
        "Modelul de 0,7 V: dioda este o cădere fixă de circa 0,7 V. Teorema a II-a a lui Kirchhoff pe ochi dă 5 V = R1 · I + 0,7 V.",
        "Deci I = (5 − 0,7) V / 1 kΩ = 4,3 mA. A1 arată circa 4,30 mA.",
        "Pe R1 cad 4,3 V, iar VM1 arată tensiunea pe diodă, circa 0,70 V.",
        "Dioda reală urmează o lege exponențială: 1N4148 are 0,72 V la 10 mA și puțin mai puțin la 4,3 mA. Eroarea modelului este sub 1 %.",
      ],
      parts: [
        { name: "V1", role: "Baterie de 5 V." },
        { name: "A1", role: "Ampermetru: curentul din ochi, circa 4,3 mA." },
        { name: "R1", role: "1 kΩ: limitează curentul; pe el cade cea mai mare parte din 5 V." },
        { name: "D1", role: "Diodă de siliciu 1N4148, polarizată direct." },
        { name: "VM1", role: "Voltmetru pe diodă, circa 0,70 V." },
      ],
      try: [
        "Întoarce D1 (selectează-o și apasă F): acum este polarizată invers, A1 arată aproape 0, iar VM1 arată toți cei 5 V.",
        "Pune V1 la 10 V: curentul crește la mai mult decât dublu, circa 9,3 mA, dar tensiunea pe diodă crește doar cu circa 20 mV.",
        "Selectează D1 și deschide Rezolvă: pașii folosesc punctul de funcționare al diodei găsit de simulare.",
      ],
      key: "I = (V1 − UD) / R1 = (5 − 0,7) V / 1 kΩ = 4,3 mA",
    },
  },

  "rc-differentiator": {
    en: {
      what: "A capacitor in series and the output across the resistor: an RC differentiator. Fed with a square wave, it lets only the edges through, as sharp spikes.",
      how: [
        "V1 is a 2 Hz square wave: ±5 V, each half lasts 250 ms. The time constant is τ = R1 · C1 = 1 kΩ × 47 µF = 47 ms.",
        "At each edge the source jumps by 10 V. A capacitor cannot change its voltage at once, so the whole jump appears on R1: a spike of almost ±10 V.",
        "The current then charges C1 and decays as e^(−t/τ): after one τ (47 ms) the output is down to 37 %, after 5 τ (235 ms) to under 1 %.",
        "A half period lasts 5.3 τ, so C1 is almost fully charged (about ±4.95 V) before the next edge.",
        "The output is roughly τ times the slope of the input: large at the edges, zero on the flat parts. That is why the circuit is called a differentiator.",
      ],
      parts: [
        { name: "V1", role: "Square-wave source, 5 V peak, 2 Hz." },
        { name: "C1", role: "47 µF in series: lets changes through and blocks the steady level." },
        { name: "R1", role: "1 kΩ: the output is across it. It sets τ together with C1." },
      ],
      try: [
        "CH1 (yellow) is the input, CH2 (cyan) the output on R1. Use marker A on the top of a spike and the cursor where it has fallen to 37 % of it, about 3.6 V: Δt ≈ 47 ms = τ.",
        "Set C1 to 470 µF: τ = 0.47 s is now longer than a half period, and the output looks almost like the input. The circuit has become a coupling network.",
        "Change the waveform of V1 to a triangle: the output becomes a square wave, the derivative of a ramp is constant.",
      ],
      key: "τ = R·C = 47 ms ≪ T/2 = 250 ms: uout ≈ τ · duin/dt",
    },
    ro: {
      what: "Un condensator în serie și ieșirea pe rezistor: un circuit RC derivator. Alimentat cu o undă dreptunghiulară, lasă să treacă doar fronturile, ca niște vârfuri ascuțite.",
      how: [
        "V1 este o undă dreptunghiulară de 2 Hz: ±5 V, fiecare jumătate durează 250 ms. Constanta de timp este τ = R1 · C1 = 1 kΩ × 47 µF = 47 ms.",
        "La fiecare front sursa sare cu 10 V. Un condensator nu își poate schimba tensiunea instantaneu, deci tot saltul apare pe R1: un vârf de aproape ±10 V.",
        "Apoi curentul încarcă C1 și scade după e^(−t/τ): după un τ (47 ms) ieșirea mai are 37 %, după 5 τ (235 ms) sub 1 %.",
        "O jumătate de perioadă durează 5,3 τ, deci C1 este aproape complet încărcat (circa ±4,95 V) înainte de frontul următor.",
        "Ieșirea este aproximativ τ înmulțit cu panta intrării: mare la fronturi, zero pe palierele orizontale. De aceea circuitul se numește derivator.",
      ],
      parts: [
        { name: "V1", role: "Sursă de undă dreptunghiulară, 5 V amplitudine, 2 Hz." },
        { name: "C1", role: "47 µF în serie: lasă să treacă variațiile și blochează nivelul constant." },
        { name: "R1", role: "1 kΩ: ieșirea este la bornele lui. Fixează τ împreună cu C1." },
      ],
      try: [
        "CH1 (galben) este intrarea, CH2 (cyan) ieșirea pe R1. Pune marcajul A în vârful unui impuls și cursorul unde a scăzut la 37 % din el, circa 3,6 V: Δt ≈ 47 ms = τ.",
        "Pune C1 la 470 µF: τ = 0,47 s este acum mai lung decât o jumătate de perioadă, iar ieșirea seamănă aproape cu intrarea. Circuitul a devenit o rețea de cuplaj.",
        "Schimbă forma de undă a lui V1 în triunghi: ieșirea devine dreptunghiulară, pentru că derivata unei rampe este constantă.",
      ],
      key: "τ = R·C = 47 ms ≪ T/2 = 250 ms: uieș ≈ τ · duin/dt",
    },
  },

  "rc-integrator": {
    en: {
      what: "A resistor in series and the output across the capacitor, with a time constant much longer than the period: an RC integrator. A square wave at the input becomes a small triangle at the output.",
      how: [
        "V1 is a 10 Hz square wave: ±5 V, each half lasts 50 ms. τ = R1 · C1 = 10 kΩ × 47 µF = 0.47 s, almost 10 times the half period.",
        "C1 hardly moves, so almost the whole 5 V is on R1 and the current is nearly constant: I ≈ 5 V / 10 kΩ = 0.5 mA. CH3 shows a square current.",
        "A constant current charges a capacitor in a straight line: ΔU = I · Δt / C = 0.5 mA × 50 ms / 47 µF ≈ 0.53 V in each half period.",
        "So C1 makes a triangle of about 0.53 V peak to peak, between −0.27 V and +0.27 V: the integral of the square wave.",
        "The output is 1/τ times the integral of the input: small, but with the shape of the integral. Integrators like this one turn PWM into a steady voltage.",
      ],
      parts: [
        { name: "V1", role: "Square-wave source, 5 V peak, 10 Hz." },
        { name: "R1", role: "10 kΩ in series: turns the input voltage into an almost constant current." },
        { name: "C1", role: "47 µF: the output. It adds up the current over time." },
      ],
      try: [
        "CH2 (cyan) is a triangle. Its fixed scale is small: use AC coupling on CH2 or click Autoset to see it well.",
        "Set C1 to 4.7 µF: τ = 47 ms is now as long as a half period, and the triangle becomes curved charge-and-discharge arcs.",
        "Set V1 to 20 Hz: the triangle halves to about 0.27 V peak to peak. The integrator is a low-pass filter.",
      ],
      key: "τ = R·C = 0.47 s ≫ T/2: ΔU = I · Δt / C ≈ 0.5 mA × 50 ms / 47 µF ≈ 0.53 V",
    },
    ro: {
      what: "Un rezistor în serie și ieșirea pe condensator, cu o constantă de timp mult mai mare decât perioada: un circuit RC integrator. O undă dreptunghiulară la intrare devine un mic triunghi la ieșire.",
      how: [
        "V1 este o undă dreptunghiulară de 10 Hz: ±5 V, fiecare jumătate durează 50 ms. τ = R1 · C1 = 10 kΩ × 47 µF = 0,47 s, aproape de 10 ori jumătatea de perioadă.",
        "C1 aproape nu se mișcă, deci aproape toți cei 5 V sunt pe R1, iar curentul este aproape constant: I ≈ 5 V / 10 kΩ = 0,5 mA. CH3 arată un curent dreptunghiular.",
        "Un curent constant încarcă un condensator liniar: ΔU = I · Δt / C = 0,5 mA × 50 ms / 47 µF ≈ 0,53 V în fiecare jumătate de perioadă.",
        "Deci C1 face un triunghi de circa 0,53 V vârf la vârf, între −0,27 V și +0,27 V: integrala undei dreptunghiulare.",
        "Ieșirea este integrala intrării înmulțită cu 1/τ: mică, dar cu forma integralei. Astfel de integratoare transformă PWM într-o tensiune continuă.",
      ],
      parts: [
        { name: "V1", role: "Sursă de undă dreptunghiulară, 5 V amplitudine, 10 Hz." },
        { name: "R1", role: "10 kΩ în serie: transformă tensiunea de intrare într-un curent aproape constant." },
        { name: "C1", role: "47 µF: ieșirea. Adună curentul în timp." },
      ],
      try: [
        "CH2 (cyan) este un triunghi. Scara lui este mică: pune cuplajul AC pe CH2 sau apasă Autoset ca să-l vezi bine.",
        "Pune C1 la 4,7 µF: τ = 47 ms este acum cât o jumătate de perioadă, iar triunghiul devine arce curbe de încărcare și descărcare.",
        "Pune V1 la 20 Hz: triunghiul scade la jumătate, circa 0,27 V vârf la vârf. Integratorul este un filtru trece-jos.",
      ],
      key: "τ = R·C = 0,47 s ≫ T/2: ΔU = I · Δt / C ≈ 0,5 mA × 50 ms / 47 µF ≈ 0,53 V",
    },
  },

  "rc-impedance": {
    en: {
      what: "A resistor and a capacitor in series on a sine source. The problem: find the impedance, the current, the voltage on each part and the phase shift.",
      how: [
        "The reactance of C1 at 10 Hz: XC = 1 / (2π f C) = 1 / (2π × 10 Hz × 22 µF) ≈ 723 Ω.",
        "The impedance: |Z| = √(R² + XC²) = √(1000² + 723²) ≈ 1234 Ω. It is not 1000 + 723: the two voltages are 90° apart.",
        "The peak current: I = U / |Z| = 5 V / 1234 Ω ≈ 4.05 mA (2.86 mA RMS).",
        "The peak voltages: UR = R · I ≈ 4.05 V and UC = XC · I ≈ 2.93 V. Their sum is 6.98 V, more than the 5 V of the source, because they peak at different moments: √(4.05² + 2.93²) = 5 V.",
        "The phase: φ = arctan(XC / R) = arctan(0.723) ≈ 36°. The current leads the source voltage by 36°, and the capacitor voltage lags the current by 90°.",
      ],
      parts: [
        { name: "V1", role: "Sine source, 5 V peak, 10 Hz." },
        { name: "R1", role: "1 kΩ: its voltage is in phase with the current." },
        { name: "C1", role: "22 µF: XC ≈ 723 Ω at 10 Hz; its voltage lags the current by 90°." },
      ],
      try: [
        "CH1 (yellow) is the source, CH2 (cyan) the current, CH3 (magenta) the voltage on C1. The current peaks before the source: about 10 ms earlier, 36° of 360°.",
        "Switch the oscilloscope to X–Y with CH1 on X and CH2 on Y: the ellipse shows the phase shift.",
        "Set V1 to 100 Hz: XC falls to 72 Ω, the current rises to about 5 mA and the phase shrinks to about 4°. The circuit now behaves almost like the resistor alone.",
      ],
      key: "|Z| = √(R² + XC²) ≈ 1234 Ω, I = 5 V / 1234 Ω ≈ 4.05 mA, φ = arctan(XC/R) ≈ 36°",
    },
    ro: {
      what: "Un rezistor și un condensator în serie pe o sursă sinusoidală. Problema: află impedanța, curentul, tensiunea pe fiecare componentă și defazajul.",
      how: [
        "Reactanța lui C1 la 10 Hz: XC = 1 / (2π f C) = 1 / (2π × 10 Hz × 22 µF) ≈ 723 Ω.",
        "Impedanța: |Z| = √(R² + XC²) = √(1000² + 723²) ≈ 1234 Ω. Nu este 1000 + 723: cele două tensiuni sunt defazate cu 90°.",
        "Curentul de vârf: I = U / |Z| = 5 V / 1234 Ω ≈ 4,05 mA (2,86 mA efectiv).",
        "Tensiunile de vârf: UR = R · I ≈ 4,05 V și UC = XC · I ≈ 2,93 V. Suma lor este 6,98 V, mai mult decât cei 5 V ai sursei, pentru că ating vârful în momente diferite: √(4,05² + 2,93²) = 5 V.",
        "Defazajul: φ = arctg(XC / R) = arctg(0,723) ≈ 36°. Curentul este defazat înaintea tensiunii sursei cu 36°, iar tensiunea pe condensator rămâne în urma curentului cu 90°.",
      ],
      parts: [
        { name: "V1", role: "Sursă sinusoidală, 5 V amplitudine, 10 Hz." },
        { name: "R1", role: "1 kΩ: tensiunea pe el este în fază cu curentul." },
        { name: "C1", role: "22 µF: XC ≈ 723 Ω la 10 Hz; tensiunea pe el rămâne în urma curentului cu 90°." },
      ],
      try: [
        "CH1 (galben) este sursa, CH2 (cyan) curentul, CH3 (magenta) tensiunea pe C1. Curentul atinge vârful înaintea sursei: cu circa 10 ms, adică 36° din 360°.",
        "Trece osciloscopul pe X–Y cu CH1 pe X și CH2 pe Y: elipsa arată defazajul.",
        "Pune V1 la 100 Hz: XC scade la 72 Ω, curentul crește la circa 5 mA, iar defazajul scade la circa 4°. Circuitul se comportă acum aproape ca rezistorul singur.",
      ],
      key: "|Z| = √(R² + XC²) ≈ 1234 Ω, I = 5 V / 1234 Ω ≈ 4,05 mA, φ = arctg(XC/R) ≈ 36°",
    },
  },

  "rc-phase": {
    en: {
      what: "An RC low-pass filter driven exactly at its cut-off frequency. The problem: show that there the output is 0.707 of the input (−3 dB) and lags it by 45°.",
      how: [
        "The cut-off frequency: fc = 1 / (2π R C) = 1 / (2π × 1 kΩ × 100 µF) ≈ 1.59 Hz. V1 runs at exactly this frequency.",
        "At fc the reactance equals the resistance: XC = 1 / (2π × 1.59 Hz × 100 µF) ≈ 1000 Ω = R.",
        "The output on C1: Uout / Uin = XC / √(R² + XC²) = 1 / √2 ≈ 0.707. With 5 V peak in, C1 has about 3.54 V peak.",
        "In decibels: 20 · log10(0.707) ≈ −3 dB. That is why fc is also called the −3 dB frequency.",
        "The phase: φ = −arctan(R / XC) = −arctan(1) = −45°. The output peaks 1/8 of a period after the input, about 79 ms.",
      ],
      parts: [
        { name: "V1", role: "Sine source, 5 V peak, 1.59 Hz: the cut-off frequency." },
        { name: "R1", role: "1 kΩ: equal to XC at this frequency." },
        { name: "C1", role: "100 µF: the output of the low-pass filter." },
      ],
      try: [
        "Read Gain and Phase in the oscilloscope measurements (CH2 against CH1): about 0.707 (−3 dB) and −45°.",
        "Set V1 to 15.9 Hz, ten times fc: the output falls to about 0.1 (−20 dB) and lags by almost 90°.",
        "Set V1 to 0.159 Hz, a tenth of fc: the output is almost equal to the input and the phase is only about −6°.",
      ],
      key: "At fc = 1 / (2πRC) ≈ 1.59 Hz: Uout / Uin = 1/√2 ≈ 0.707 (−3 dB), φ = −45°",
    },
    ro: {
      what: "Un filtru RC trece-jos alimentat exact la frecvența lui de tăiere. Problema: arată că acolo ieșirea este 0,707 din intrare (−3 dB) și rămâne în urmă cu 45°.",
      how: [
        "Frecvența de tăiere: fc = 1 / (2π R C) = 1 / (2π × 1 kΩ × 100 µF) ≈ 1,59 Hz. V1 lucrează exact la această frecvență.",
        "La fc reactanța este egală cu rezistența: XC = 1 / (2π × 1,59 Hz × 100 µF) ≈ 1000 Ω = R.",
        "Ieșirea pe C1: Uieș / Uin = XC / √(R² + XC²) = 1 / √2 ≈ 0,707. Cu 5 V amplitudine la intrare, C1 are circa 3,54 V amplitudine.",
        "În decibeli: 20 · log10(0,707) ≈ −3 dB. De aceea fc se mai numește frecvența de −3 dB.",
        "Defazajul: φ = −arctg(R / XC) = −arctg(1) = −45°. Ieșirea atinge vârful cu 1/8 de perioadă după intrare, circa 79 ms.",
      ],
      parts: [
        { name: "V1", role: "Sursă sinusoidală, 5 V amplitudine, 1,59 Hz: frecvența de tăiere." },
        { name: "R1", role: "1 kΩ: egal cu XC la această frecvență." },
        { name: "C1", role: "100 µF: ieșirea filtrului trece-jos." },
      ],
      try: [
        "Citește Amplificare și Defazaj în măsurătorile osciloscopului (CH2 față de CH1): circa 0,707 (−3 dB) și −45°.",
        "Pune V1 la 15,9 Hz, de zece ori fc: ieșirea scade la circa 0,1 (−20 dB) și rămâne în urmă cu aproape 90°.",
        "Pune V1 la 0,159 Hz, o zecime din fc: ieșirea este aproape egală cu intrarea, iar defazajul este doar de circa −6°.",
      ],
      key: "La fc = 1 / (2πRC) ≈ 1,59 Hz: Uieș / Uin = 1/√2 ≈ 0,707 (−3 dB), φ = −45°",
    },
  },

  "rl-filter": {
    en: {
      what: "A coil in series and the output across the resistor: an RL low-pass filter, driven at its cut-off frequency. It works like the RC filter, with the coil in place of the capacitor.",
      how: [
        "The cut-off frequency: fc = R / (2π L) = 100 Ω / (2π × 1 H) ≈ 15.9 Hz. V1 runs at exactly this frequency.",
        "There the reactance of the coil equals the resistance: XL = 2π f L = 2π × 15.9 Hz × 1 H ≈ 100 Ω = R.",
        "The impedance: |Z| = √(R² + XL²) ≈ 141 Ω, so the peak current is I = 5 V / 141 Ω ≈ 35 mA.",
        "The output on R1: UR = R · I ≈ 3.5 V, which is 0.707 of the input (−3 dB). The coil has the same 3.5 V.",
        "The current, and so the output, lags the source by φ = arctan(XL / R) = 45°. The coil voltage leads the current by 90°.",
      ],
      parts: [
        { name: "V1", role: "Sine source, 5 V peak, 15.9 Hz: the cut-off frequency." },
        { name: "L1", role: "1 H coil in series: XL ≈ 100 Ω at this frequency. It passes low frequencies and blocks high ones." },
        { name: "R1", role: "100 Ω: the output of the filter." },
      ],
      try: [
        "CH1 (yellow) is the input, CH2 (cyan) the output on R1, CH3 (magenta) the coil. CH2 and CH3 have the same amplitude at fc and are 90° apart.",
        "Set V1 to 159 Hz: XL ≈ 1 kΩ, the output falls to about 0.1 of the input. The coil blocks high frequencies.",
        "Compare with the RC filter at its cut-off frequency in the same group: the same 0.707 and the same 45°.",
      ],
      key: "fc = R / (2πL) ≈ 15.9 Hz: XL = R = 100 Ω, Uout / Uin = 0.707, φ = −45°",
    },
    ro: {
      what: "O bobină în serie și ieșirea pe rezistor: un filtru RL trece-jos, alimentat la frecvența lui de tăiere. Funcționează ca filtrul RC, cu bobina în locul condensatorului.",
      how: [
        "Frecvența de tăiere: fc = R / (2π L) = 100 Ω / (2π × 1 H) ≈ 15,9 Hz. V1 lucrează exact la această frecvență.",
        "Acolo reactanța bobinei este egală cu rezistența: XL = 2π f L = 2π × 15,9 Hz × 1 H ≈ 100 Ω = R.",
        "Impedanța: |Z| = √(R² + XL²) ≈ 141 Ω, deci curentul de vârf este I = 5 V / 141 Ω ≈ 35 mA.",
        "Ieșirea pe R1: UR = R · I ≈ 3,5 V, adică 0,707 din intrare (−3 dB). Pe bobină sunt tot 3,5 V.",
        "Curentul, deci și ieșirea, rămâne în urma sursei cu φ = arctg(XL / R) = 45°. Tensiunea pe bobină este defazată înaintea curentului cu 90°.",
      ],
      parts: [
        { name: "V1", role: "Sursă sinusoidală, 5 V amplitudine, 15,9 Hz: frecvența de tăiere." },
        { name: "L1", role: "Bobină de 1 H în serie: XL ≈ 100 Ω la această frecvență. Lasă să treacă frecvențele joase și le blochează pe cele înalte." },
        { name: "R1", role: "100 Ω: ieșirea filtrului." },
      ],
      try: [
        "CH1 (galben) este intrarea, CH2 (cyan) ieșirea pe R1, CH3 (magenta) bobina. La fc, CH2 și CH3 au aceeași amplitudine și sunt defazate cu 90°.",
        "Pune V1 la 159 Hz: XL ≈ 1 kΩ, iar ieșirea scade la circa 0,1 din intrare. Bobina blochează frecvențele înalte.",
        "Compară cu filtrul RC la frecvența de tăiere din același grup: același 0,707 și același 45°.",
      ],
      key: "fc = R / (2πL) ≈ 15,9 Hz: XL = R = 100 Ω, Uieș / Uin = 0,707, φ = −45°",
    },
  },
};

export default info;
