import type { ExampleInfoSet } from "./types";

const info: ExampleInfoSet = {
  lamp: {
    en: {
      what: "The simplest complete circuit: a battery, a switch and a bulb in one loop. A torch or a room light works the same way.",
      how: [
        "V1 pushes charges out of its + terminal (the top) and takes them back at its − terminal (the bottom).",
        "Current path: from the + terminal of V1, along the top rail, through S1, down through X1, along the bottom rail, back to the − terminal of V1.",
        "X1 has 72 Ω and V1 has 0.5 Ω inside, so I = 6 V / 72.5 Ω ≈ 83 mA and the bulb takes about 0.49 W, its full rating.",
        "Click S1 to open it. The loop is broken, the current drops to 0 everywhere and X1 goes dark.",
      ],
      parts: [
        { name: "V1", role: "6 V battery, the energy source. Its 0.5 Ω internal resistance takes about 0.04 V, so X1 gets about 5.96 V." },
        { name: "S1", role: "Switch, closed at the start. Closed it is a wire; open it is a gap that stops the current in the whole loop." },
        { name: "X1", role: "6 V, 0.5 W bulb (72 Ω). It turns the electrical energy into light and heat; it lights fully at about 83 mA." },
      ],
      try: [
        "Watch the yellow dots: they leave V1 at the top and come back at the bottom, at the same rate everywhere in the loop.",
        "CH1 (yellow) shows the voltage across X1, about 6 V; CH2 (cyan) its current, about 83 mA.",
        "Click S1 to open it: both traces fall to 0 and the dots stop.",
        "Change V1 to 3 V: the current halves to about 41 mA and X1 takes a quarter of the power, so it glows dimly.",
      ],
      key: "I = V / R = 6 V / 72 Ω ≈ 83 mA, P = V·I ≈ 0.5 W",
    },
    ro: {
      what: "Cel mai simplu circuit complet: o baterie, un întrerupător și un bec într-o singură buclă. O lanternă sau lumina din cameră funcționează la fel.",
      how: [
        "V1 împinge sarcinile afară prin borna + (sus) și le primește înapoi prin borna − (jos).",
        "Drumul curentului: de la borna + a lui V1, pe șina de sus, prin S1, în jos prin X1, pe șina de jos, înapoi la borna − a lui V1.",
        "X1 are 72 Ω, iar V1 are 0,5 Ω în interior, deci I = 6 V / 72,5 Ω ≈ 83 mA, iar becul consumă circa 0,49 W, adică puterea lui nominală.",
        "Apasă pe S1 ca să-l deschizi. Bucla se întrerupe, curentul scade la 0 peste tot și X1 se stinge.",
      ],
      parts: [
        { name: "V1", role: "Baterie de 6 V, sursa de energie. Rezistența ei internă de 0,5 Ω ia circa 0,04 V, deci pe X1 ajung circa 5,96 V." },
        { name: "S1", role: "Întrerupător, închis la început. Închis este un fir; deschis este o întrerupere care oprește curentul în toată bucla." },
        { name: "X1", role: "Bec de 6 V, 0,5 W (72 Ω). Transformă energia electrică în lumină și căldură; luminează complet la circa 83 mA." },
      ],
      try: [
        "Urmărește punctele galbene: pleacă din V1 pe sus și se întorc pe jos, cu același debit în toată bucla.",
        "CH1 (galben) arată tensiunea pe X1, circa 6 V; CH2 (cyan) curentul prin el, circa 83 mA.",
        "Apasă pe S1 ca să-l deschizi: ambele curbe coboară la 0 și punctele se opresc.",
        "Pune V1 la 3 V: curentul scade la jumătate, circa 41 mA, iar X1 primește un sfert din putere, deci luminează slab.",
      ],
      key: "I = V / R = 6 V / 72 Ω ≈ 83 mA, P = V·I ≈ 0,5 W",
    },
  },

  button: {
    en: {
      what: "A push button turns an LED on only while it is held down, like a doorbell or the backlight button of a remote.",
      how: [
        "At the start S1 is open, so no current flows and D1 is dark.",
        "Hold the mouse button down on S1. It closes and the loop is complete.",
        "Current path: from the + terminal of V1, along the top rail, through S1, through R1, down through D1 from anode to cathode, back along the bottom rail to the − terminal.",
        "D1 takes about 2.0 V, R1 takes the other 7.0 V, so I = 7.0 V / 470 Ω ≈ 15 mA.",
        "Release the mouse button: S1 opens again and D1 goes dark.",
      ],
      parts: [
        { name: "V1", role: "9 V battery that supplies the circuit." },
        { name: "S1", role: "Push button. It is closed only while you hold the mouse button on it; then it lets the current through." },
        { name: "R1", role: "470 Ω resistor. It takes the extra 7 V and limits the LED current to about 15 mA." },
        { name: "D1", role: "Yellow LED, about 2.0 V when lit. It conducts only from anode (top) to cathode (bottom) and glows at about 15 mA." },
      ],
      try: [
        "Hold S1 and watch CH1 (yellow, voltage of D1) jump to about 2 V and CH2 (cyan, its current) to about 15 mA.",
        "Turn on the Currents view while you hold S1: the arrows show the same 15 mA in every part of the loop.",
        "Change R1 to 1 kΩ: the current falls to about 7 mA and D1 glows less.",
      ],
      key: "I = (9 V − 2.0 V) / 470 Ω ≈ 15 mA",
    },
    ro: {
      what: "Un buton aprinde un LED doar cât timp este ținut apăsat, ca la o sonerie sau la butonul de iluminare al unei telecomenzi.",
      how: [
        "La început S1 este deschis, deci nu trece curent și D1 este stins.",
        "Ține apăsat butonul mouse-ului pe S1. Acesta se închide și bucla este completă.",
        "Drumul curentului: de la borna + a lui V1, pe șina de sus, prin S1, prin R1, în jos prin D1 de la anod la catod, pe șina de jos, înapoi la borna −.",
        "Pe D1 cad circa 2,0 V, pe R1 restul de 7,0 V, deci I = 7,0 V / 470 Ω ≈ 15 mA.",
        "Eliberează butonul mouse-ului: S1 se deschide din nou și D1 se stinge.",
      ],
      parts: [
        { name: "V1", role: "Baterie de 9 V care alimentează circuitul." },
        { name: "S1", role: "Buton. Este închis doar cât ții apăsat mouse-ul pe el; atunci lasă curentul să treacă." },
        { name: "R1", role: "Rezistor de 470 Ω. Preia cei 7 V în plus și limitează curentul prin LED la circa 15 mA." },
        { name: "D1", role: "LED galben, circa 2,0 V când luminează. Conduce doar de la anod (sus) la catod (jos) și luminează la circa 15 mA." },
      ],
      try: [
        "Ține apăsat S1 și urmărește CH1 (galben, tensiunea pe D1) cum sare la circa 2 V și CH2 (cyan, curentul) la circa 15 mA.",
        "Pornește vederea Curenți cât ții S1 apăsat: săgețile arată același curent de 15 mA în fiecare piesă din buclă.",
        "Pune R1 la 1 kΩ: curentul scade la circa 7 mA și D1 luminează mai slab.",
      ],
      key: "I = (9 V − 2,0 V) / 470 Ω ≈ 15 mA",
    },
  },

  ohm: {
    en: {
      what: "A battery, an ammeter and one resistor show Ohm's law: the current equals the voltage divided by the resistance. Every circuit calculation starts from this.",
      how: [
        "V1 puts about 9 V across R1.",
        "Current path: from the + terminal of V1, along the top rail, through A1, down through R1, along the bottom rail, back to the − terminal of V1.",
        "R1 sets the current: I = 9 V / 450 Ω = 20 mA. A1 is in the same loop, so it reads these 20 mA.",
        "R1 turns 9 V × 20 mA ≈ 0.18 W into heat.",
      ],
      parts: [
        { name: "V1", role: "9 V battery; the voltage in Ohm's law." },
        { name: "A1", role: "Ammeter in series with R1. It has almost no resistance (0.01 Ω), so it measures the loop current, 20 mA, without changing it." },
        { name: "R1", role: "450 Ω resistor; the R in Ohm's law. It alone sets the current to 20 mA and heats up by about 0.18 W." },
      ],
      try: [
        "Read A1 on the board: 20 mA. CH1 (yellow) shows the voltage across R1, about 9 V; CH2 (cyan) its current.",
        "Change R1 to 900 Ω: the current halves to 10 mA. Doubling R halves I.",
        "Change V1 to 18 V with R1 at 450 Ω: the current doubles to 40 mA, and R1 takes 0.72 W, more than a 0.25 W resistor can take.",
      ],
      key: "I = V / R = 9 V / 450 Ω = 20 mA",
    },
    ro: {
      what: "O baterie, un ampermetru și un singur rezistor arată legea lui Ohm: curentul este tensiunea împărțită la rezistență. Orice calcul de circuit pornește de aici.",
      how: [
        "V1 aplică circa 9 V pe R1.",
        "Drumul curentului: de la borna + a lui V1, pe șina de sus, prin A1, în jos prin R1, pe șina de jos, înapoi la borna − a lui V1.",
        "R1 stabilește curentul: I = 9 V / 450 Ω = 20 mA. A1 este în aceeași buclă, deci arată acești 20 mA.",
        "R1 transformă 9 V × 20 mA ≈ 0,18 W în căldură.",
      ],
      parts: [
        { name: "V1", role: "Baterie de 9 V; tensiunea din legea lui Ohm." },
        { name: "A1", role: "Ampermetru în serie cu R1. Are rezistență aproape zero (0,01 Ω), deci măsoară curentul din buclă, 20 mA, fără să-l schimbe." },
        { name: "R1", role: "Rezistor de 450 Ω; R din legea lui Ohm. Singur stabilește curentul la 20 mA și se încălzește cu circa 0,18 W." },
      ],
      try: [
        "Citește A1 pe placă: 20 mA. CH1 (galben) arată tensiunea pe R1, circa 9 V; CH2 (cyan) curentul prin el.",
        "Pune R1 la 900 Ω: curentul scade la jumătate, 10 mA. Dacă R se dublează, I se înjumătățește.",
        "Pune V1 la 18 V cu R1 la 450 Ω: curentul se dublează la 40 mA, iar R1 disipă 0,72 W, mai mult decât suportă un rezistor de 0,25 W.",
      ],
      key: "I = V / R = 9 V / 450 Ω = 20 mA",
    },
  },

  led: {
    en: {
      what: "An LED with a series resistor on a 9 V battery. Every indicator light on a device is wired this way.",
      how: [
        "A red LED needs only about 1.8 V; above that its current rises very fast, so it needs something to limit it.",
        "R1 takes the rest of the voltage: 9 V − 1.8 V ≈ 7.2 V.",
        "That sets the current: I = 7.2 V / 470 Ω ≈ 15 mA, a safe value for the LED.",
        "Current path: from the + terminal of V1, along the top rail, through R1, down through D1 from anode to cathode, along the bottom rail, back to the − terminal.",
      ],
      parts: [
        { name: "V1", role: "9 V battery, much more than the LED needs." },
        { name: "R1", role: "470 Ω current-limiting resistor. It drops about 7.2 V and keeps the LED current at about 15 mA." },
        { name: "D1", role: "Red LED, about 1.8 V when lit. It conducts from anode (top) to cathode (bottom) and burns out above 40 mA." },
      ],
      try: [
        "CH1 (yellow) shows the voltage across D1, about 1.8 V; CH2 (cyan) its current, about 15 mA.",
        "Change R1 to 100 Ω: the current goes above 40 mA and D1 burns out. Set R1 back to 470 Ω and press Restart.",
        "Click R1 and look at its voltage, about 7.2 V: the resistor takes most of the battery voltage.",
      ],
      key: "R = (V − V_LED) / I = (9 V − 1.8 V) / 15 mA ≈ 470 Ω",
    },
    ro: {
      what: "Un LED cu un rezistor în serie, alimentat de o baterie de 9 V. Orice indicator luminos de pe un aparat este legat așa.",
      how: [
        "Un LED roșu are nevoie doar de circa 1,8 V; peste această valoare curentul lui crește foarte repede, deci trebuie limitat.",
        "R1 preia restul tensiunii: 9 V − 1,8 V ≈ 7,2 V.",
        "Asta stabilește curentul: I = 7,2 V / 470 Ω ≈ 15 mA, o valoare sigură pentru LED.",
        "Drumul curentului: de la borna + a lui V1, pe șina de sus, prin R1, în jos prin D1 de la anod la catod, pe șina de jos, înapoi la borna −.",
      ],
      parts: [
        { name: "V1", role: "Baterie de 9 V, mult peste cât îi trebuie LED-ului." },
        { name: "R1", role: "Rezistor de limitare de 470 Ω. Preia circa 7,2 V și ține curentul prin LED la circa 15 mA." },
        { name: "D1", role: "LED roșu, circa 1,8 V când luminează. Conduce de la anod (sus) la catod (jos) și se arde peste 40 mA." },
      ],
      try: [
        "CH1 (galben) arată tensiunea pe D1, circa 1,8 V; CH2 (cyan) curentul prin el, circa 15 mA.",
        "Pune R1 la 100 Ω: curentul trece de 40 mA și D1 se arde. Readu R1 la 470 Ω și apasă Repornește.",
        "Apasă pe R1 și citește tensiunea pe el, circa 7,2 V: rezistorul preia cea mai mare parte din tensiunea bateriei.",
      ],
      key: "R = (V − V_LED) / I = (9 V − 1,8 V) / 15 mA ≈ 470 Ω",
    },
  },

  "led-colors": {
    en: {
      what: "Four LEDs of different colours, each with its own 330 Ω resistor, in parallel on one battery. It shows that the colour sets the LED voltage, as in RGB lights and status panels.",
      how: [
        "Each branch, a resistor and an LED, gets the full 9 V of V1 on its own.",
        "Current path, for each branch: from the + terminal of V1, along the top rail, down through the resistor and the LED, along the bottom rail, back to the − terminal.",
        "The colour sets the LED voltage: about 1.8 V red, 2.0 V yellow, 2.1 V green, 2.9 V blue.",
        "A higher LED voltage leaves less for the resistor, so the blue branch carries the least: about 18 mA against 22 mA for red.",
        "V1 supplies the sum of the four branch currents, about 82 mA.",
      ],
      parts: [
        { name: "V1", role: "9 V battery feeding all four branches; it supplies about 82 mA in total." },
        { name: "R1", role: "330 Ω, limits the red LED current to about 22 mA." },
        { name: "D1", role: "Red LED, about 1.8 V, the lowest voltage of the four." },
        { name: "R2", role: "330 Ω, limits the yellow LED current to about 21 mA." },
        { name: "D2", role: "Yellow LED, about 2.0 V." },
        { name: "R3", role: "330 Ω, limits the green LED current to about 21 mA." },
        { name: "D3", role: "Green LED, about 2.1 V." },
        { name: "R4", role: "330 Ω, limits the blue LED current to about 18 mA." },
        { name: "D4", role: "Blue LED, about 2.9 V, the highest voltage, so its branch carries the least current." },
      ],
      try: [
        "CH1 (yellow) shows the voltage across D4, about 2.9 V. Click D1: CH1 drops to about 1.8 V.",
        "Turn on the Currents view: the current splits at the top rail into four branches and joins again at the bottom rail.",
        "Change R4 to 100 Ω: about 60 mA would flow and D4 burns out, while the other three stay lit.",
      ],
      key: "I = (9 V − V_LED) / 330 Ω: red ≈ 22 mA, blue ≈ 18 mA",
    },
    ro: {
      what: "Patru LED-uri de culori diferite, fiecare cu rezistorul lui de 330 Ω, în paralel pe aceeași baterie. Arată că culoarea stabilește tensiunea LED-ului, ca la lămpile RGB și la panourile de semnalizare.",
      how: [
        "Fiecare ramură, un rezistor și un LED, primește singură toți cei 9 V ai lui V1.",
        "Drumul curentului, pentru fiecare ramură: de la borna + a lui V1, pe șina de sus, în jos prin rezistor și LED, pe șina de jos, înapoi la borna −.",
        "Culoarea stabilește tensiunea LED-ului: circa 1,8 V roșu, 2,0 V galben, 2,1 V verde, 2,9 V albastru.",
        "O tensiune mai mare pe LED lasă mai puțin rezistorului, deci ramura albastră are cel mai mic curent: circa 18 mA, față de 22 mA la roșu.",
        "V1 dă suma celor patru curenți, circa 82 mA.",
      ],
      parts: [
        { name: "V1", role: "Baterie de 9 V care alimentează toate cele patru ramuri; dă în total circa 82 mA." },
        { name: "R1", role: "330 Ω, limitează curentul LED-ului roșu la circa 22 mA." },
        { name: "D1", role: "LED roșu, circa 1,8 V, cea mai mică tensiune dintre cele patru." },
        { name: "R2", role: "330 Ω, limitează curentul LED-ului galben la circa 21 mA." },
        { name: "D2", role: "LED galben, circa 2,0 V." },
        { name: "R3", role: "330 Ω, limitează curentul LED-ului verde la circa 21 mA." },
        { name: "D3", role: "LED verde, circa 2,1 V." },
        { name: "R4", role: "330 Ω, limitează curentul LED-ului albastru la circa 18 mA." },
        { name: "D4", role: "LED albastru, circa 2,9 V, cea mai mare tensiune, deci ramura lui are cel mai mic curent." },
      ],
      try: [
        "CH1 (galben) arată tensiunea pe D4, circa 2,9 V. Apasă pe D1: CH1 coboară la circa 1,8 V.",
        "Pornește vederea Curenți: curentul se împarte pe șina de sus în patru ramuri și se reunește pe șina de jos.",
        "Pune R4 la 100 Ω: ar trece circa 60 mA și D4 se arde, iar celelalte trei rămân aprinse.",
      ],
      key: "I = (9 V − V_LED) / 330 Ω: roșu ≈ 22 mA, albastru ≈ 18 mA",
    },
  },

  "series-parallel": {
    en: {
      what: "Two bulbs in series next to one bulb in parallel, on the same 6 V battery. It shows why house lights are wired in parallel and not in series.",
      how: [
        "X3 is alone across the battery. It gets the full 6 V and glows at full brightness.",
        "X1 and X2 share one branch, so each gets only half: about 3 V.",
        "Current path, left branch: from the + terminal of V1, along the top rail, down through X1, then X2, along the bottom rail, back to the − terminal.",
        "Right branch: from the top rail down through X3 to the bottom rail. V1 supplies the sum of both branches, about 124 mA.",
        "With half the voltage and half the current, X1 and X2 each take a quarter of the power, about 0.12 W, so they glow dimly.",
      ],
      parts: [
        { name: "V1", role: "6 V battery feeding both branches; it supplies about 124 mA." },
        { name: "X1", role: "Bulb in series with X2. It gets about 3 V and 41 mA, so it glows dimly." },
        { name: "X2", role: "Bulb in series with X1. It carries the same 41 mA as X1 and also gets about 3 V." },
        { name: "X3", role: "Bulb alone in its branch. It gets about 6 V and 82 mA and glows fully." },
      ],
      try: [
        "CH1 (yellow) shows the voltage across X1, about 3 V; click X3 to see about 6 V.",
        "Turn on the Currents view: the left branch carries 41 mA, the right branch 82 mA.",
        "Use the Erase tool on X2: the left branch breaks and X1 goes dark, but X3 stays lit. That is why homes use parallel wiring.",
      ],
      key: "Series: 2 × 72 Ω = 144 Ω → 41 mA. Parallel branch: 72 Ω → 83 mA.",
    },
    ro: {
      what: "Două becuri în serie lângă un bec în paralel, pe aceeași baterie de 6 V. Arată de ce becurile dintr-o casă se leagă în paralel, nu în serie.",
      how: [
        "X3 este singur pe baterie. Primește toți cei 6 V și luminează complet.",
        "X1 și X2 împart aceeași ramură, deci fiecare primește doar jumătate: circa 3 V.",
        "Drumul curentului, ramura stângă: de la borna + a lui V1, pe șina de sus, în jos prin X1, apoi prin X2, pe șina de jos, înapoi la borna −.",
        "Ramura dreaptă: de pe șina de sus în jos prin X3 până la șina de jos. V1 dă suma celor două ramuri, circa 124 mA.",
        "Cu jumătate din tensiune și jumătate din curent, X1 și X2 primesc fiecare un sfert din putere, circa 0,12 W, deci luminează slab.",
      ],
      parts: [
        { name: "V1", role: "Baterie de 6 V care alimentează ambele ramuri; dă circa 124 mA." },
        { name: "X1", role: "Bec în serie cu X2. Primește circa 3 V și 41 mA, deci luminează slab." },
        { name: "X2", role: "Bec în serie cu X1. Este parcurs de același curent de 41 mA și primește tot circa 3 V." },
        { name: "X3", role: "Bec singur pe ramura lui. Primește circa 6 V și 82 mA și luminează complet." },
      ],
      try: [
        "CH1 (galben) arată tensiunea pe X1, circa 3 V; apasă pe X3 ca să vezi circa 6 V.",
        "Pornește vederea Curenți: ramura stângă are 41 mA, cea dreaptă 82 mA.",
        "Șterge X2 cu unealta de ștergere: ramura stângă se întrerupe și X1 se stinge, dar X3 rămâne aprins. De aceea casele sunt cablate în paralel.",
      ],
      key: "Serie: 2 × 72 Ω = 144 Ω → 41 mA. Ramura paralelă: 72 Ω → 83 mA.",
    },
  },

  "series-resistors": {
    en: {
      what: "Three resistors in series on a 12 V battery. The same current flows through all of them and the voltage splits in proportion to their resistance, as in a string of decorative lights.",
      how: [
        "In series the resistances add: 1 kΩ + 2 kΩ + 3 kΩ = 6 kΩ.",
        "The current is I = 12 V / 6 kΩ = 2 mA, the same in every resistor.",
        "Current path: from the + terminal of V1, along the top rail, through R1, then R2, down through R3, along the bottom rail, back to the − terminal.",
        "Each resistor takes V = I·R: 2 V on R1, 4 V on R2, 6 V on R3. Together they add up to 12 V.",
      ],
      parts: [
        { name: "V1", role: "12 V battery; its voltage is shared by the three resistors." },
        { name: "R1", role: "1 kΩ, the smallest resistor, so it takes the smallest share: 2 V." },
        { name: "R2", role: "2 kΩ, takes 4 V, twice the voltage of R1 at the same 2 mA." },
        { name: "R3", role: "3 kΩ, takes 6 V, half the battery voltage." },
      ],
      try: [
        "CH1 (yellow) shows the voltage across R2, 4 V; CH2 (cyan) its current, 2 mA. Click R1 and R3 to compare.",
        "Turn on the Nodes view: the node voltages step down from 12 V through 10 V and 6 V to 0 V.",
        "Change R3 to 9 kΩ: the total becomes 12 kΩ, the current 1 mA, and R3 takes 9 V.",
      ],
      key: "R = R1 + R2 + R3 = 6 kΩ, I = 12 V / 6 kΩ = 2 mA",
    },
    ro: {
      what: "Trei rezistoare în serie pe o baterie de 12 V. Prin toate trece același curent, iar tensiunea se împarte proporțional cu rezistența lor, ca la o instalație de beculețe decorative.",
      how: [
        "În serie rezistențele se adună: 1 kΩ + 2 kΩ + 3 kΩ = 6 kΩ.",
        "Curentul este I = 12 V / 6 kΩ = 2 mA, același în fiecare rezistor.",
        "Drumul curentului: de la borna + a lui V1, pe șina de sus, prin R1, apoi prin R2, în jos prin R3, pe șina de jos, înapoi la borna −.",
        "Fiecare rezistor preia V = I·R: 2 V pe R1, 4 V pe R2, 6 V pe R3. Împreună dau 12 V.",
      ],
      parts: [
        { name: "V1", role: "Baterie de 12 V; tensiunea ei se împarte între cele trei rezistoare." },
        { name: "R1", role: "1 kΩ, cel mai mic rezistor, deci preia cea mai mică parte: 2 V." },
        { name: "R2", role: "2 kΩ, preia 4 V, dublul tensiunii de pe R1 la același curent de 2 mA." },
        { name: "R3", role: "3 kΩ, preia 6 V, jumătate din tensiunea bateriei." },
      ],
      try: [
        "CH1 (galben) arată tensiunea pe R2, 4 V; CH2 (cyan) curentul prin el, 2 mA. Apasă pe R1 și R3 ca să compari.",
        "Pornește vederea Noduri: tensiunile nodurilor coboară în trepte de la 12 V, prin 10 V și 6 V, până la 0 V.",
        "Pune R3 la 9 kΩ: totalul devine 12 kΩ, curentul 1 mA, iar R3 preia 9 V.",
      ],
      key: "R = R1 + R2 + R3 = 6 kΩ, I = 12 V / 6 kΩ = 2 mA",
    },
  },

  divider: {
    en: {
      what: "A voltage divider: two resistors in series give a smaller, fixed fraction of the battery voltage at their middle point. Sensors, volume knobs and microcontroller inputs use it.",
      how: [
        "R1 and R2 in series make 3 kΩ, so the current is 12 V / 3 kΩ = 4 mA.",
        "Current path: from the + terminal of V1, along the top rail, through A1, down through R1, then R2, along the bottom rail, back to the − terminal.",
        "R1 takes 4 mA × 1 kΩ = 4 V and R2 takes 4 mA × 2 kΩ = 8 V.",
        "The output is the middle point between R1 and R2: 12 V × 2 kΩ / 3 kΩ = 8 V. VM1 measures it.",
      ],
      parts: [
        { name: "V1", role: "12 V battery, the input voltage of the divider." },
        { name: "A1", role: "Ammeter in series; it reads the divider current, 4 mA." },
        { name: "R1", role: "1 kΩ, the top resistor. It takes 4 V, a third of the input." },
        { name: "R2", role: "2 kΩ, the bottom resistor. The output voltage, 8 V, is the voltage across it." },
        { name: "VM1", role: "Voltmeter across R2. Its 10 MΩ draws almost no current, so it reads the output, 8 V, without changing it." },
      ],
      try: [
        "Read A1 (4 mA) and VM1 (8 V) on the board. CH1 (yellow) shows the same 8 V across R2.",
        "Change R2 to 1 kΩ: the two resistors are equal and VM1 reads half the input, 6 V.",
        "Change both resistors to 10 times their value (10 kΩ and 20 kΩ): VM1 still reads 8 V, but A1 drops to 0.4 mA. Only the ratio sets the output.",
      ],
      key: "V_out = V_in · R2 / (R1 + R2) = 12 V × 2/3 = 8 V",
    },
    ro: {
      what: "Un divizor de tensiune: două rezistoare în serie dau în punctul lor de mijloc o fracțiune mai mică și fixă din tensiunea bateriei. Îl folosesc senzorii, potențiometrele de volum și intrările de microcontroler.",
      how: [
        "R1 și R2 în serie fac 3 kΩ, deci curentul este 12 V / 3 kΩ = 4 mA.",
        "Drumul curentului: de la borna + a lui V1, pe șina de sus, prin A1, în jos prin R1, apoi prin R2, pe șina de jos, înapoi la borna −.",
        "R1 preia 4 mA × 1 kΩ = 4 V, iar R2 preia 4 mA × 2 kΩ = 8 V.",
        "Ieșirea este punctul de mijloc dintre R1 și R2: 12 V × 2 kΩ / 3 kΩ = 8 V. VM1 o măsoară.",
      ],
      parts: [
        { name: "V1", role: "Baterie de 12 V, tensiunea de intrare a divizorului." },
        { name: "A1", role: "Ampermetru în serie; arată curentul prin divizor, 4 mA." },
        { name: "R1", role: "1 kΩ, rezistorul de sus. Preia 4 V, o treime din intrare." },
        { name: "R2", role: "2 kΩ, rezistorul de jos. Tensiunea de ieșire, 8 V, este tensiunea pe el." },
        { name: "VM1", role: "Voltmetru pe R2. Cu 10 MΩ nu ia aproape deloc curent, deci arată ieșirea, 8 V, fără s-o schimbe." },
      ],
      try: [
        "Citește A1 (4 mA) și VM1 (8 V) pe placă. CH1 (galben) arată aceiași 8 V pe R2.",
        "Pune R2 la 1 kΩ: rezistoarele sunt egale și VM1 arată jumătate din intrare, 6 V.",
        "Înmulțește ambele rezistoare cu 10 (10 kΩ și 20 kΩ): VM1 arată tot 8 V, dar A1 scade la 0,4 mA. Doar raportul stabilește ieșirea.",
      ],
      key: "V_ieș = V_in · R2 / (R1 + R2) = 12 V × 2/3 = 8 V",
    },
  },

  "parallel-resistors": {
    en: {
      what: "Three resistors in parallel, each with its own ammeter, plus one ammeter for the total. All the sockets of a power strip share the supply like this.",
      how: [
        "Each resistor is connected straight between the top and bottom rails, so each gets the full 9 V.",
        "Each branch current follows Ohm's law: 9 V / 1 kΩ = 9 mA, 9 V / 2.2 kΩ ≈ 4.1 mA, 9 V / 4.7 kΩ ≈ 1.9 mA.",
        "Current path: from the + terminal of V1 through A1 to the top rail. There it splits into three branches (A2 and R1, A3 and R2, A4 and R3), which join on the bottom rail and return to the − terminal.",
        "A1 reads the sum, 15 mA, so the three resistors act like one of 9 V / 15 mA = 600 Ω.",
      ],
      parts: [
        { name: "V1", role: "9 V battery; every branch gets its full voltage." },
        { name: "A1", role: "Ammeter before the split; it reads the total current, about 15 mA." },
        { name: "A2", role: "Ammeter of the R1 branch; it reads 9 mA." },
        { name: "R1", role: "1 kΩ, the smallest resistance, so it takes the largest current, 9 mA." },
        { name: "A3", role: "Ammeter of the R2 branch; it reads about 4.1 mA." },
        { name: "R2", role: "2.2 kΩ; it takes about 4.1 mA." },
        { name: "A4", role: "Ammeter of the R3 branch; it reads about 1.9 mA." },
        { name: "R3", role: "4.7 kΩ, the largest resistance, so it takes the least current, about 1.9 mA." },
      ],
      try: [
        "Add the readings of A2, A3 and A4: 9 + 4.1 + 1.9 = 15 mA, exactly what A1 shows.",
        "Turn on the Currents view: the arrows get thinner where the current splits and thicker where it joins.",
        "Use the Erase tool on R3: A1 drops to about 13.1 mA, and A2 and A3 do not change.",
      ],
      key: "1/R = 1/1 kΩ + 1/2.2 kΩ + 1/4.7 kΩ → R ≈ 600 Ω, I = 15 mA",
    },
    ro: {
      what: "Trei rezistoare în paralel, fiecare cu ampermetrul lui, plus un ampermetru pentru total. Toate prizele unui prelungitor împart alimentarea în acest fel.",
      how: [
        "Fiecare rezistor este legat direct între șina de sus și cea de jos, deci fiecare primește toți cei 9 V.",
        "Curentul fiecărei ramuri urmează legea lui Ohm: 9 V / 1 kΩ = 9 mA, 9 V / 2,2 kΩ ≈ 4,1 mA, 9 V / 4,7 kΩ ≈ 1,9 mA.",
        "Drumul curentului: de la borna + a lui V1 prin A1 până la șina de sus. Acolo se împarte în trei ramuri (A2 și R1, A3 și R2, A4 și R3), care se reunesc pe șina de jos și revin la borna −.",
        "A1 arată suma, 15 mA, deci cele trei rezistoare se comportă ca unul singur de 9 V / 15 mA = 600 Ω.",
      ],
      parts: [
        { name: "V1", role: "Baterie de 9 V; fiecare ramură primește toată tensiunea ei." },
        { name: "A1", role: "Ampermetru înainte de ramificare; arată curentul total, circa 15 mA." },
        { name: "A2", role: "Ampermetrul ramurii lui R1; arată 9 mA." },
        { name: "R1", role: "1 kΩ, cea mai mică rezistență, deci ia cel mai mare curent, 9 mA." },
        { name: "A3", role: "Ampermetrul ramurii lui R2; arată circa 4,1 mA." },
        { name: "R2", role: "2,2 kΩ; ia circa 4,1 mA." },
        { name: "A4", role: "Ampermetrul ramurii lui R3; arată circa 1,9 mA." },
        { name: "R3", role: "4,7 kΩ, cea mai mare rezistență, deci ia cel mai mic curent, circa 1,9 mA." },
      ],
      try: [
        "Adună citirile lui A2, A3 și A4: 9 + 4,1 + 1,9 = 15 mA, exact cât arată A1.",
        "Pornește vederea Curenți: săgețile se subțiază unde curentul se împarte și se îngroașă unde se reunește.",
        "Șterge R3 cu unealta de ștergere: A1 scade la circa 13,1 mA, iar A2 și A3 nu se schimbă.",
      ],
      key: "1/R = 1/1 kΩ + 1/2,2 kΩ + 1/4,7 kΩ → R ≈ 600 Ω, I = 15 mA",
    },
  },

  fuse: {
    en: {
      what: "A fuse protects a lamp circuit against a short circuit. Cars and household appliances have fuses for the same reason: they cut the current before the wires overheat.",
      how: [
        "Normal work, current path: from the + terminal of V1, along the top rail, through S1 and F1, down through X1, along the bottom rail, back to the − terminal.",
        "X1 takes about 124 mA, a quarter of the 0.5 A rating of F1, so the fuse stays whole.",
        "Click S2 to close it. It connects the top of X1 straight to the bottom rail: a short circuit around the lamp.",
        "Only the 0.5 Ω inside V1, the fuse, the switches and the wires, about 0.8 Ω in total, limit the current now, so it jumps to about 11 A. That is far above 0.5 A, so F1 blows.",
        "With F1 open the whole loop is broken: X1 stays dark and no current flows, even through the short.",
      ],
      parts: [
        { name: "V1", role: "9 V battery. Its 0.5 Ω internal resistance is the largest part of what limits the short-circuit current." },
        { name: "S1", role: "Main switch, closed at the start; it turns the whole circuit on or off." },
        { name: "F1", role: "0.5 A fuse, in series with everything. It is almost a wire (0.05 Ω) until the current passes 0.5 A; then it blows." },
        { name: "X1", role: "The load, a 72 Ω bulb. On 9 V it takes about 124 mA and glows brighter than its 6 V rating." },
        { name: "S2", role: "Open switch that makes the fault. Closed, it shorts X1 and lets the current rise to about 11 A." },
      ],
      try: [
        "CH2 (cyan) shows the current of F1, about 124 mA. Close S2 and watch it jump, then drop to 0 when F1 blows.",
        "Open S2 again, then press Restart to fit a new fuse: X1 lights up again.",
        "Change F1 to 0.1 A: the normal 124 mA is already too much and F1 blows without any short. A fuse must be rated above the normal current.",
      ],
      key: "Short circuit: I ≈ 9 V / 0.8 Ω ≈ 11 A, far above the 0.5 A rating of F1",
    },
    ro: {
      what: "O siguranță fuzibilă protejează un circuit cu bec împotriva scurtcircuitului. Mașinile și aparatele casnice au siguranțe din același motiv: taie curentul înainte să se supraîncălzească firele.",
      how: [
        "Funcționare normală, drumul curentului: de la borna + a lui V1, pe șina de sus, prin S1 și F1, în jos prin X1, pe șina de jos, înapoi la borna −.",
        "X1 ia circa 124 mA, un sfert din valoarea nominală de 0,5 A a lui F1, deci siguranța rămâne întreagă.",
        "Apasă pe S2 ca să-l închizi. Leagă partea de sus a lui X1 direct de șina de jos: un scurtcircuit pe lângă bec.",
        "Acum curentul este limitat doar de cei 0,5 Ω din V1, de siguranță, de întrerupătoare și de fire, în total circa 0,8 Ω, deci sare la circa 11 A. E mult peste 0,5 A, așa că F1 se arde.",
        "Cu F1 întreruptă, toată bucla este deschisă: X1 rămâne stins și nu mai trece curent, nici prin scurtcircuit.",
      ],
      parts: [
        { name: "V1", role: "Baterie de 9 V. Rezistența ei internă de 0,5 Ω este cea mai mare parte din ce limitează curentul de scurtcircuit." },
        { name: "S1", role: "Întrerupătorul principal, închis la început; pornește sau oprește tot circuitul." },
        { name: "F1", role: "Siguranță de 0,5 A, în serie cu tot. Este aproape un fir (0,05 Ω) până când curentul depășește 0,5 A; atunci se arde." },
        { name: "X1", role: "Sarcina, un bec de 72 Ω. La 9 V ia circa 124 mA și luminează mai puternic decât la tensiunea lui nominală de 6 V." },
        { name: "S2", role: "Întrerupător deschis care produce defectul. Închis, scurtcircuitează X1 și lasă curentul să urce la circa 11 A." },
      ],
      try: [
        "CH2 (cyan) arată curentul prin F1, circa 124 mA. Închide S2 și urmărește cum sare, apoi coboară la 0 când F1 se arde.",
        "Deschide din nou S2, apoi apasă Repornește ca să pui o siguranță nouă: X1 se aprinde din nou.",
        "Pune F1 la 0,1 A: cei 124 mA normali sunt deja prea mult și F1 se arde fără scurtcircuit. Siguranța trebuie aleasă peste curentul normal.",
      ],
      key: "Scurtcircuit: I ≈ 9 V / 0,8 Ω ≈ 11 A, mult peste cei 0,5 A ai lui F1",
    },
  },

  rc: {
    en: {
      what: "A capacitor charging through a resistor. The same RC circuit sets delays and timing in electronics, for example the delay before a light turns off.",
      how: [
        "At the start S1 is open and C1 is empty (0 V). Click S1 to close it.",
        "Current path: from the + terminal of V1, along the top rail, through S1 and R1, into the top plate of C1. The same current leaves the bottom plate and returns to the − terminal.",
        "At first C1 is empty, so R1 gets all 9 V and the current is 9 V / 1 kΩ = 9 mA.",
        "As C1 charges its voltage rises, R1 gets less, and the current falls. After τ = 1 s C1 has 63 % (5.7 V).",
        "After about 5τ = 5 s C1 is almost full (99 %, 8.9 V) and the current is almost 0. Opening S1 then leaves C1 charged.",
      ],
      parts: [
        { name: "V1", role: "9 V battery; C1 charges toward this voltage." },
        { name: "S1", role: "Switch, open at the start. Closing it starts the charge." },
        { name: "R1", role: "1 kΩ resistor. It limits the charging current to 9 mA at first and, with C1, sets the time constant τ = 1 s." },
        { name: "C1", role: "1000 µF capacitor. It stores charge; its voltage rises from 0 to 9 V along a curve that flattens out." },
      ],
      try: [
        "Close S1 and watch CH1 (yellow, voltage of C1) rise as a curve to 9 V, while CH2 (cyan, current) falls from 9 mA to 0.",
        "The screen shows 5 s, which is 5τ. Check that CH1 passes about 5.7 V after 1 s.",
        "Change R1 to 2 kΩ, press Restart and close S1: τ doubles to 2 s and the charge takes twice as long.",
      ],
      key: "τ = R·C = 1 kΩ × 1000 µF = 1 s",
    },
    ro: {
      what: "Un condensator care se încarcă printr-un rezistor. Același circuit RC stabilește întârzieri și temporizări în electronică, de exemplu întârzierea până se stinge o lumină.",
      how: [
        "La început S1 este deschis și C1 este gol (0 V). Apasă pe S1 ca să-l închizi.",
        "Drumul curentului: de la borna + a lui V1, pe șina de sus, prin S1 și R1, în armătura de sus a lui C1. Același curent iese din armătura de jos și revine la borna −.",
        "La început C1 este gol, deci R1 primește toți cei 9 V și curentul este 9 V / 1 kΩ = 9 mA.",
        "Pe măsură ce C1 se încarcă, tensiunea lui crește, pe R1 rămâne mai puțin și curentul scade. După τ = 1 s, C1 are 63 % (5,7 V).",
        "După circa 5τ = 5 s, C1 este aproape plin (99 %, 8,9 V) și curentul este aproape 0. Dacă deschizi apoi S1, C1 rămâne încărcat.",
      ],
      parts: [
        { name: "V1", role: "Baterie de 9 V; C1 se încarcă spre această tensiune." },
        { name: "S1", role: "Întrerupător, deschis la început. Închiderea lui pornește încărcarea." },
        { name: "R1", role: "Rezistor de 1 kΩ. Limitează curentul de încărcare la 9 mA la început și, împreună cu C1, dă constanta de timp τ = 1 s." },
        { name: "C1", role: "Condensator de 1000 µF. Înmagazinează sarcină; tensiunea lui crește de la 0 la 9 V pe o curbă care se aplatizează." },
      ],
      try: [
        "Închide S1 și urmărește CH1 (galben, tensiunea pe C1) cum urcă în curbă spre 9 V, în timp ce CH2 (cyan, curentul) scade de la 9 mA la 0.",
        "Ecranul arată 5 s, adică 5τ. Verifică faptul că CH1 trece de circa 5,7 V după 1 s.",
        "Pune R1 la 2 kΩ, apasă Repornește și închide S1: τ se dublează la 2 s, iar încărcarea durează de două ori mai mult.",
      ],
      key: "τ = R·C = 1 kΩ × 1000 µF = 1 s",
    },
  },

  "rc-discharge": {
    en: {
      what: "A capacitor is charged from a battery, then disconnected and emptied through an LED. The LED flashes and fades, like the light that stays on briefly after a device is unplugged.",
      how: [
        "S1 is closed at the start, so C1 charges through R1 toward 9 V. Wait about 5 s (5τ, τ = 1 kΩ × 1000 µF).",
        "Click S1 to open it: the battery is cut off and C1 keeps its 9 V.",
        "Click S2 to close it. Current path: from the top plate of C1, through S2, R2, and D1 from anode to cathode, to the bottom rail, back to the bottom plate of C1.",
        "D1 starts at about 30 mA and fades over about half a second as C1 empties.",
        "D1 stops conducting below about 1.5 V, so C1 keeps that small rest.",
      ],
      parts: [
        { name: "V1", role: "9 V battery; it charges C1 while S1 is closed." },
        { name: "S1", role: "Charge switch, closed at the start. Opening it disconnects the battery so only C1 feeds D1." },
        { name: "R1", role: "1 kΩ charging resistor. With C1 it sets the charging time constant, 1 s." },
        { name: "C1", role: "1000 µF capacitor. It stores the energy that later lights D1 for a moment." },
        { name: "S2", role: "Discharge switch, open at the start. Closing it connects R2 and D1 across C1." },
        { name: "R2", role: "220 Ω. It limits the first discharge current to about 30 mA, below the 40 mA that would burn D1." },
        { name: "D1", role: "Red LED, about 1.8 V. It shows the discharge current: bright at first, then fading out." },
      ],
      try: [
        "CH1 (yellow) shows the voltage of C1 and CH2 (cyan) its current: positive while charging, negative while discharging.",
        "Close S2 while S1 is still closed: D1 stays on at about 6 mA, fed by the battery through R1 and R2, and C1 settles at about 3.1 V.",
        "Change R2 to 100 Ω and repeat the discharge: the first current goes above 40 mA and D1 burns out. Press Restart to repair it.",
      ],
      key: "Discharge: τ ≈ 220 Ω × 1000 µF = 0.22 s; first current ≈ (9 V − 1.8 V) / 220 Ω ≈ 33 mA",
    },
    ro: {
      what: "Un condensator se încarcă de la o baterie, apoi este deconectat și golit printr-un LED. LED-ul se aprinde și se stinge treptat, ca lumina care mai rămâne o clipă după ce scoți un aparat din priză.",
      how: [
        "S1 este închis la început, deci C1 se încarcă prin R1 spre 9 V. Așteaptă circa 5 s (5τ, τ = 1 kΩ × 1000 µF).",
        "Apasă pe S1 ca să-l deschizi: bateria este deconectată, iar C1 își păstrează cei 9 V.",
        "Apasă pe S2 ca să-l închizi. Drumul curentului: din armătura de sus a lui C1, prin S2, R2 și D1 de la anod la catod, pe șina de jos, înapoi la armătura de jos a lui C1.",
        "D1 pornește cu circa 30 mA și se stinge treptat în circa o jumătate de secundă, pe măsură ce C1 se golește.",
        "D1 nu mai conduce sub circa 1,5 V, deci în C1 rămâne acest mic rest.",
      ],
      parts: [
        { name: "V1", role: "Baterie de 9 V; încarcă C1 cât timp S1 este închis." },
        { name: "S1", role: "Întrerupătorul de încărcare, închis la început. Deschis, deconectează bateria, ca D1 să fie alimentat doar de C1." },
        { name: "R1", role: "Rezistor de încărcare de 1 kΩ. Împreună cu C1 dă constanta de timp a încărcării, 1 s." },
        { name: "C1", role: "Condensator de 1000 µF. Înmagazinează energia care aprinde apoi D1 pentru scurt timp." },
        { name: "S2", role: "Întrerupătorul de descărcare, deschis la început. Închis, leagă R2 și D1 pe C1." },
        { name: "R2", role: "220 Ω. Limitează primul curent de descărcare la circa 30 mA, sub cei 40 mA care ar arde D1." },
        { name: "D1", role: "LED roșu, circa 1,8 V. Arată curentul de descărcare: puternic la început, apoi tot mai slab." },
      ],
      try: [
        "CH1 (galben) arată tensiunea pe C1, iar CH2 (cyan) curentul prin el: pozitiv la încărcare, negativ la descărcare.",
        "Închide S2 cât S1 este încă închis: D1 rămâne aprins la circa 6 mA, alimentat de baterie prin R1 și R2, iar C1 se oprește la circa 3,1 V.",
        "Pune R2 la 100 Ω și repetă descărcarea: primul curent trece de 40 mA și D1 se arde. Apasă Repornește ca să-l repari.",
      ],
      key: "Descărcare: τ ≈ 220 Ω × 1000 µF = 0,22 s; primul curent ≈ (9 V − 1,8 V) / 220 Ω ≈ 33 mA",
    },
  },

  rl: {
    en: {
      what: "A coil in series with a bulb, with a diode across the coil. The coil slows down every change of current; relays and motors need the same protective diode.",
      how: [
        "Click S1 to close it. Current path: from the + terminal of V1, along the top rail, through S1 and X1, down through L1, along the bottom rail, back to the − terminal.",
        "L1 opposes the change: at first it takes almost all 6 V and the current starts from 0. X1 brightens slowly.",
        "The current grows with τ = L/R = 10 H / 72.5 Ω ≈ 0.14 s and reaches about 83 mA after about 0.7 s. The board runs at 0.1 speed, so this takes about 7 s.",
        "Click S1 to open it. X1 goes dark at once, but L1 keeps its current flowing: down through L1, along the bottom rail, up through D1, back to the top of L1.",
        "D1 holds the coil voltage at about −0.7 V, so the current falls to 0 in about 1.2 s.",
      ],
      parts: [
        { name: "V1", role: "6 V battery." },
        { name: "S1", role: "Switch, open at the start. Closing it starts the current; opening it shows what the coil does when the current is cut." },
        { name: "X1", role: "72 Ω bulb. It limits the final current to about 83 mA and shows how slowly the current grows." },
        { name: "L1", role: "10 H coil. It stores energy in its magnetic field and resists every change of current, so the current changes slowly." },
        { name: "D1", role: "Freewheeling diode, anode at the bottom rail, cathode at the top of L1. Off while S1 is closed; after S1 opens it carries the coil current." },
      ],
      try: [
        "Close S1: CH1 (yellow, voltage of L1) jumps to about 6 V and falls to 0, while CH2 (cyan, current of L1) rises to about 83 mA.",
        "Open S1: CH2 falls in an almost straight line and CH1 shows about −0.7 V, the voltage of D1.",
        "Use the Erase tool on D1, then close and open S1: the coil voltage jumps to hundreds of volts. That is the spike the diode prevents.",
        "Change L1 to 1 H: τ becomes about 0.014 s and X1 lights up almost at once.",
      ],
      key: "τ = L / R = 10 H / 72.5 Ω ≈ 0.14 s",
    },
    ro: {
      what: "O bobină în serie cu un bec, cu o diodă montată pe bobină. Bobina încetinește orice schimbare a curentului; releele și motoarele au nevoie de aceeași diodă de protecție.",
      how: [
        "Apasă pe S1 ca să-l închizi. Drumul curentului: de la borna + a lui V1, pe șina de sus, prin S1 și X1, în jos prin L1, pe șina de jos, înapoi la borna −.",
        "L1 se opune schimbării: la început preia aproape toți cei 6 V, iar curentul pornește de la 0. X1 se aprinde încet.",
        "Curentul crește cu τ = L/R = 10 H / 72,5 Ω ≈ 0,14 s și ajunge la circa 83 mA după circa 0,7 s. Placa rulează la viteza 0,1, deci durează circa 7 s.",
        "Apasă pe S1 ca să-l deschizi. X1 se stinge imediat, dar L1 menține curentul: în jos prin L1, pe șina de jos, în sus prin D1, înapoi în partea de sus a lui L1.",
        "D1 ține tensiunea pe bobină la circa −0,7 V, deci curentul scade la 0 în circa 1,2 s.",
      ],
      parts: [
        { name: "V1", role: "Baterie de 6 V." },
        { name: "S1", role: "Întrerupător, deschis la început. Închis, pornește curentul; deschis, arată ce face bobina când curentul este tăiat." },
        { name: "X1", role: "Bec de 72 Ω. Limitează curentul final la circa 83 mA și arată cât de încet crește curentul." },
        { name: "L1", role: "Bobină de 10 H. Înmagazinează energie în câmpul magnetic și se opune oricărei schimbări a curentului, deci curentul variază încet." },
        { name: "D1", role: "Diodă de descărcare, anodul la șina de jos, catodul sus la L1. Blocată cât S1 este închis; după deschiderea lui S1 preia curentul bobinei." },
      ],
      try: [
        "Închide S1: CH1 (galben, tensiunea pe L1) sare la circa 6 V și coboară la 0, iar CH2 (cyan, curentul prin L1) urcă la circa 83 mA.",
        "Deschide S1: CH2 coboară aproape în linie dreaptă, iar CH1 arată circa −0,7 V, tensiunea pe D1.",
        "Șterge D1 cu unealta de ștergere, apoi închide și deschide S1: tensiunea pe bobină sare la sute de volți. Acesta este vârful pe care îl oprește dioda.",
        "Pune L1 la 1 H: τ devine circa 0,014 s și X1 se aprinde aproape imediat.",
      ],
      key: "τ = L / R = 10 H / 72,5 Ω ≈ 0,14 s",
    },
  },
};

export default info;
