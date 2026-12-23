import type { ComponentDetail } from "./types";

export const electromechanicalDetails: Record<string, ComponentDetail> = {
  switch: {
    params: [
      {
        name: { en: "Contact configuration", ro: "Configurația contactelor" },
        typical: { en: "SPST, SPDT, DPDT; positions ON-OFF, ON-ON, ON-OFF-ON, (ON) momentary", ro: "SPST, SPDT, DPDT; poziții ON-OFF, ON-ON, ON-OFF-ON, (ON) cu revenire" },
        why: {
          en: "Poles are separate circuits, throws are the positions each pole connects to. A DPDT can cut both mains wires at once, or reverse a DC motor with 2 poles.",
          ro: "Polii sunt circuite independente, iar căile sunt contactele la care poate fi conectat fiecare pol. Un comutator DPDT poate întrerupe simultan ambele conductoare ale rețelei sau poate inversa sensul de rotație al unui motor de curent continuu cu ajutorul celor 2 poli.",
        },
      },
      {
        name: { en: "Contact rating", ro: "Valorile nominale ale contactelor" },
        typical: { en: "5 A at 120 V AC or 28 V DC (toggle); 10 A to 16 A at 250 V AC (rocker)", ro: "5 A la 120 V c.a. sau 28 V c.c. (cu manetă); 10 A până la 16 A la 250 V c.a. (basculant)" },
        why: {
          en: "AC passes through zero 100 times a second at 50 Hz, so the arc dies by itself. DC has no zero, so the arc lasts longer and burns the contacts. The DC rating is often 3 to 10 times lower, or missing.",
          ro: "La 50 Hz, curentul alternativ trece prin zero de 100 de ori pe secundă, deci arcul se stinge de la sine în cel mult 10 ms. Curentul continuu nu trece prin zero, astfel că arcul se menține mai mult timp și erodează contactele. Din acest motiv, valoarea nominală în curent continuu este adesea de 3 până la 10 ori mai mică sau nici nu este specificată.",
        },
      },
      {
        name: { en: "Minimum switching load and contact material", ro: "Curentul minim de comutare și materialul contactelor" },
        typical: { en: "Silver: from about 10 mA at 5 V. Gold: dry circuit, below 0.4 VA at 20 V", ro: "Argint: de la circa 10 mA la 5 V. Aur: circuite de semnal fără arc (dry circuit), sub 0,4 VA la 20 V" },
        why: {
          en: "Silver grows a tarnish (sulfide) film that only a real current breaks. On a 0.1 mA logic input a silver switch can read open after months. Use gold contacts for signals.",
          ro: "Pe argint se formează o peliculă de sulfură de argint, care este străpunsă numai de un curent suficient de mare, numit curent de umezire. Pe o intrare logică parcursă de 0,1 mA, un întrerupător cu contacte de argint poate părea deschis după câteva luni. Pentru semnale se folosesc contacte aurite.",
        },
      },
      {
        name: { en: "Contact resistance", ro: "Rezistența de contact" },
        sym: "R_c",
        typical: { en: "10 mΩ to 50 mΩ new, up to about 100 mΩ at end of life", ro: "10 mΩ până la 50 mΩ la piesa nouă, până la circa 100 mΩ la sfârșitul duratei de viață" },
        why: {
          en: "At 10 A, 20 mΩ dissipates 2 W in a tiny contact. That heat softens the plastic and raises the resistance further.",
          ro: "La 10 A, o rezistență de contact de 20 mΩ disipă 2 W într-un contact de dimensiuni foarte mici. Căldura înmoaie plasticul, iar rezistența de contact crește și mai mult.",
        },
      },
      {
        name: { en: "Mechanical and electrical life", ro: "Durata de viață mecanică și electrică" },
        typical: { en: "Electrical 10 000 to 50 000 cycles at full load; mechanical 50 000 to 1 000 000", ro: "Electrică: 10 000 până la 50 000 de cicluri la sarcina nominală; mecanică: 50 000 până la 1 000 000" },
        why: {
          en: "The electrical life counts switching at the rated load, which wears the contacts. A switch used 20 times a day at full load and 10 000 cycles lasts under 2 years.",
          ro: "Durata de viață electrică se referă la comutările sub sarcina nominală, care uzează contactele. Un întrerupător cu durata electrică de 10 000 de cicluri, acționat de 20 de ori pe zi la sarcina nominală, rezistă mai puțin de 2 ani.",
        },
      },
      {
        name: { en: "Dielectric strength and insulation resistance", ro: "Rigiditatea dielectrică și rezistența de izolație" },
        typical: { en: "1 000 V to 2 000 V rms for 1 min; insulation above 1 000 MΩ", ro: "1 000 V până la 2 000 V ef. timp de 1 min; rezistența de izolație peste 1 000 MΩ" },
        why: {
          en: "On 230 V mains the switch must withstand at least 1 500 V between poles and to the metal bushing. A low-voltage slide switch is not built for that.",
          ro: "La rețeaua de 230 V, întrerupătorul trebuie să reziste la cel puțin 1 500 V între poli, precum și între poli și bucșa metalică. Un comutator glisant pentru joasă tensiune nu este construit pentru asemenea solicitări.",
        },
      },
      {
        name: { en: "Mounting and actuator", ro: "Montajul și elementul de acționare" },
        typical: { en: "Panel toggle and rocker, PCB slide, DIP for settings, snap-in rocker for 20 mm × 13 mm cutouts", ro: "Cu manetă și basculante pentru panou, glisante pentru PCB, DIP pentru configurări, basculante cu fixare prin clips în decupaje de 20 mm × 13 mm" },
        why: {
          en: "A panel switch takes the force of the hand on its nut, not on the PCB pads. A PCB slide switch pushed many times from the front can tear its pads off.",
          ro: "La un întrerupător de panou, forța degetului este preluată de piulița de fixare, nu de pad-urile de lipire de pe placă. Un comutator glisant montat pe PCB și acționat frecvent din față își poate smulge pad-urile.",
        },
      },
      {
        name: { en: "Ingress protection", ro: "Gradul de protecție" },
        sym: "IP",
        typical: { en: "IP40 open types, IP65 to IP67 sealed or with a rubber boot", ro: "IP40 la variantele deschise, IP65 până la IP67 la cele etanșe sau prevăzute cu capișon de cauciuc" },
        why: {
          en: "Outdoors or in a car, water and dust raise the contact resistance in a few months. Pick IP65 or better, or add a boot.",
          ro: "În exterior sau la bordul unui autovehicul, apa și praful măresc rezistența de contact în câteva luni. Se alege un grad de protecție IP65 sau mai bun ori se montează un capișon.",
        },
      },
    ],
    choose: [
      {
        title: { en: "Count poles and positions", ro: "Stabilirea numărului de poli și de poziții" },
        text: {
          en: "Write down how many separate circuits change and how many states you need. Mains equipment often switches both wires: DPST. A centre-off motor reverser needs DPDT ON-OFF-ON.",
          ro: "Se stabilește câte circuite independente trebuie comutate și câte stări sunt necesare. La aparatele alimentate de la rețea se întrerup adesea ambele conductoare, deci se folosește DPST. Un inversor de sens pentru motor, cu poziție de oprire la mijloc, necesită DPDT ON-OFF-ON.",
        },
      },
      {
        title: { en: "Read the rating for your kind of current", ro: "Verificarea valorii nominale pentru tipul de curent" },
        text: {
          en: "For DC, use the DC figure, not the large AC one on the body. Keep at least 1.5 times the load current, and 3 times for motors and lamps because of the inrush.",
          ro: "În curent continuu se ia în calcul valoarea nominală în c.c., nu valoarea mai mare de c.a. marcată pe carcasă. Se păstrează o rezervă de cel puțin 1,5 ori curentul sarcinii și de 3 ori la motoare și becuri, din cauza curentului de pornire.",
        },
      },
      {
        title: { en: "Match the contact to the signal", ro: "Alegerea contactelor după tipul semnalului" },
        text: {
          en: "Below about 10 mA, such as a microcontroller input, choose gold contacts. Above about 100 mA, choose silver, because gold wears off under arcs.",
          ro: "Sub circa 10 mA, de exemplu pe intrarea unui microcontroler, se aleg contacte aurite. Peste circa 100 mA se aleg contacte de argint, deoarece stratul de aur este erodat de arc.",
        },
      },
      {
        title: { en: "Check life against use", ro: "Verificarea duratei de viață față de utilizare" },
        text: {
          en: "Multiply cycles per day by the years of use. 10 times a day for 10 years is 36 500 cycles, already above many 10 000-cycle switches.",
          ro: "Numărul de cicluri pe zi se înmulțește cu numărul de zile de utilizare. 10 acționări pe zi timp de 10 ani înseamnă 36 500 de cicluri, de peste trei ori mai mult decât durata de viață a multor întrerupătoare de 10 000 de cicluri.",
        },
      },
      {
        title: { en: "Check insulation and approvals for mains", ro: "Verificarea izolației și a omologărilor pentru rețea" },
        text: {
          en: "On 230 V use a switch marked for 250 V AC, with a dielectric test of at least 1 500 V and a safety mark such as ENEC or UL.",
          ro: "La 230 V se folosește un întrerupător marcat 250 V c.a., încercat dielectric la cel puțin 1 500 V și cu o marcă de siguranță, de exemplu ENEC sau UL.",
        },
      },
      {
        title: { en: "Pick the mounting and the sealing", ro: "Alegerea montajului și a etanșării" },
        text: {
          en: "Front panel and frequent use: panel toggle or rocker. Set once: DIP or slide on the PCB. Outdoors or in a car: IP65 or better.",
          ro: "Pentru panoul frontal și acționări frecvente: întrerupător cu manetă sau basculant, montat pe panou. Pentru configurări făcute o singură dată: DIP sau glisant pe PCB. În exterior sau pe autovehicule: IP65 sau mai bun.",
        },
      },
    ],
    example: {
      title: { en: "Rocker switch for a 12 V, 8 A car accessory", ro: "Întrerupător basculant pentru un accesoriu auto de 12 V, 8 A" },
      given: [
        { en: "Supply 12 V nominal, up to 14.4 V with the engine running", ro: "Tensiune de alimentare nominală 12 V, până la 14,4 V cu motorul în funcțiune" },
        { en: "Load: a 12 V air compressor, 8 A running", ro: "Sarcină: un compresor de aer de 12 V, cu 8 A în funcționare" },
        { en: "A rocker switch in the parts box marked 16 A 250 V AC, no DC rating", ro: "Întrerupător basculant disponibil, marcat 16 A 250 V c.a., fără valoare nominală în c.c." },
        { en: "Mounted in the dashboard, about 20 switchings a day", ro: "Montat în bord, circa 20 de comutări pe zi" },
      ],
      steps: [
        {
          en: "The 16 A figure is for AC, where the arc dies at each zero crossing. At 14.4 V DC the arc is not forced out, so the 16 A says nothing about this job.",
          ro: "Valoarea de 16 A este dată pentru curent alternativ, la care arcul se stinge la fiecare trecere prin zero. La 14,4 V c.c. nimic nu forțează stingerea arcului, deci cei 16 A nu spun nimic despre această aplicație.",
        },
        {
          en: "The compressor is a motor. At start it draws its stall current, about 3 to 5 times the running current: 24 A to 40 A for a fraction of a second.",
          ro: "Compresorul este acționat de un motor. La pornire, acesta consumă curentul de blocare, de circa 3 până la 5 ori curentul de funcționare, adică 24 A până la 40 A timp de o fracțiune de secundă.",
        },
        {
          en: "Rule for a motor load: DC rating at least 2 times the running current, so 16 A DC or more, from a switch made for vehicles.",
          ro: "Regula pentru sarcini de tip motor: valoarea nominală în c.c. trebuie să fie de cel puțin 2 ori curentul de funcționare, deci 16 A c.c. sau mai mult, la un întrerupător destinat autovehiculelor.",
        },
        {
          en: "Heat in the contact: at 10 mΩ the switch dissipates 8² × 0.010 = 0.64 W. At 50 mΩ, after wear, it is 3.2 W, enough to deform the housing.",
          ro: "Căldura degajată în contact: la 10 mΩ, întrerupătorul disipă 8² × 0,010 = 0,64 W. La 50 mΩ, după uzură, puterea ajunge la 3,2 W, suficient pentru a deforma carcasa.",
        },
        {
          en: "Life: 20 times a day for 5 years is 36 500 cycles. Check that the rated electrical life at the DC load covers that.",
          ro: "Durata de viață: 20 de acționări pe zi timp de 5 ani înseamnă 36 500 de cicluri. Trebuie verificat ca durata de viață electrică la sarcina de c.c. să acopere acest număr.",
        },
        {
          en: "Alternative: let a small switch drive the 150 mA coil of an automotive relay rated 30 A or 40 A. The switch then carries almost nothing.",
          ro: "Variantă: un întrerupător mic comandă bobina de 150 mA a unui releu auto de 30 A sau 40 A. În acest caz, prin întrerupător trece un curent neglijabil.",
        },
      ],
      result: {
        en: "A vehicle rocker with a printed DC rating of 20 A at 12 V DC, mounted in the panel cutout, with a 15 A fuse in the supply wire. The 16 A AC switch from the box is not used.",
        ro: "Un întrerupător basculant pentru autovehicule, cu valoarea nominală de 20 A la 12 V c.c. marcată pe carcasă, montat în decupajul din panou, cu o siguranță de 15 A pe conductorul de alimentare. Întrerupătorul de 16 A c.a. disponibil nu se folosește.",
      },
    },
    parts: [
      {
        part: "C&K 7101",
        kind: { en: "Miniature toggle, SPDT ON-ON, panel", ro: "Întrerupător miniatural cu manetă, SPDT ON-ON, pentru panou" },
        specs: { en: "5 A at 120 V AC or 28 V DC with silver contacts; gold version for logic levels", ro: "5 A la 120 V c.a. sau 28 V c.c. cu contacte de argint; variantă cu contacte aurite pentru niveluri logice" },
        use: { en: "Front panels of instruments and kits", ro: "Panourile frontale ale aparatelor și kiturilor" },
      },
      {
        part: "KCD1 rocker (generic)",
        kind: { en: "Snap-in rocker, SPST, 21 mm × 15 mm", ro: "Întrerupător basculant cu fixare prin clips, SPST, 21 mm × 15 mm" },
        specs: { en: "6 A at 250 V AC or 10 A at 125 V AC; DC rating usually not given", ro: "6 A la 250 V c.a. sau 10 A la 125 V c.a.; valoarea nominală în c.c. de obicei nu este specificată" },
        use: { en: "Power switch of small mains appliances", ro: "Întrerupător de alimentare la aparatele mici alimentate de la rețea" },
      },
      {
        part: "Arcolectric C1350 series",
        kind: { en: "Snap-in rocker, single or double pole, often illuminated", ro: "Întrerupător basculant cu fixare prin clips, monopolar sau bipolar, adesea iluminat" },
        specs: { en: "Mains rated, 250 V AC, approved versions for appliances", ro: "Pentru rețea, 250 V c.a., variante omologate pentru aparate electrocasnice" },
        use: { en: "Mains on/off with a neon or LED indicator", ro: "Pornirea și oprirea alimentării de la rețea, cu indicator cu neon sau LED" },
      },
      {
        part: "C&K OS102011MA1QN1",
        kind: { en: "Slide switch, SPDT, through-hole PCB", ro: "Comutator glisant, SPDT, pentru montaj prin găuri pe PCB" },
        specs: { en: "100 mA at 12 V DC, about 10 000 cycles", ro: "100 mA la 12 V c.c., circa 10 000 de cicluri" },
        use: { en: "Power or mode selection on low-voltage boards", ro: "Alimentare sau selecția regimului de lucru pe plăci de joasă tensiune" },
      },
      {
        part: "CTS 206 series",
        kind: { en: "DIP switch, 1 to 12 positions, 2.54 mm pitch", ro: "Comutator DIP, 1 până la 12 poziții, pas 2,54 mm" },
        specs: { en: "Tens of mA at 24 V DC, gold contacts, about 1 000 to 2 000 cycles", ro: "Zeci de mA la 24 V c.c., contacte aurite, circa 1 000 până la 2 000 de cicluri" },
        use: { en: "Addresses and settings read once at power-up", ro: "Adrese și configurări citite o singură dată, la pornire" },
      },
    ],
    mistakes: [
      {
        wrong: { en: "Using the AC rating printed on the body for a DC load", ro: "Folosirea valorii de c.a. marcate pe carcasă pentru o sarcină de c.c." },
        right: { en: "The DC rating is often 3 to 10 times lower. If the datasheet gives no DC figure, do not use the switch above a few amperes DC.", ro: "Valoarea nominală în c.c. este adesea de 3 până la 10 ori mai mică. Dacă foaia de catalog nu specifică o valoare pentru c.c., întrerupătorul nu se folosește peste câțiva amperi în c.c." },
      },
      {
        wrong: { en: "A silver-contact power switch on a microcontroller input", ro: "Un întrerupător de putere cu contacte de argint pe intrarea unui microcontroler" },
        right: { en: "A 0.3 mA pull-up current cannot break the oxide film. Use a gold-contact switch, or let the switch carry at least 10 mA.", ro: "Curentul de 0,3 mA dat de rezistența de pull-up nu poate străpunge pelicula de sulfură. Se folosește un întrerupător cu contacte aurite sau se asigură prin contacte un curent de cel puțin 10 mA." },
      },
      {
        wrong: { en: "Leaving the input floating when the switch is open", ro: "Intrarea lăsată în gol când întrerupătorul este deschis" },
        right: { en: "Add a 10 kΩ pull-up or pull-down, or enable the internal one, so the open switch gives a defined level.", ro: "Se adaugă o rezistență de pull-up sau pull-down de 10 kΩ ori se activează cea internă, astfel încât, cu întrerupătorul deschis, intrarea să aibă un nivel logic definit." },
      },
      {
        wrong: { en: "Switching only the neutral on a mains appliance", ro: "Întreruperea doar a nulului la un aparat alimentat de la rețea" },
        right: { en: "With the neutral open, the inside stays at 230 V. Switch the live wire, or both wires with a double-pole switch.", ro: "Cu nulul întrerupt, circuitele din interior rămân la potențialul de 230 V. Se întrerupe faza sau ambele conductoare, cu un întrerupător bipolar." },
      },
    ],
    lessons: [
      { slug: "circuit-playground", section: "A lamp and a switch" },
      { slug: "what-is-electricity", section: "The electrons are slow, yet the lamp lights at once" },
      { slug: "mcu-peripherals", section: "GPIO input" },
      { slug: "rl-circuit", section: "Switching off and the flyback diode" },
      { slug: "flip-flops", section: "Worked problems" },
    ],
  },
  button: {
    params: [
      {
        name: { en: "Operating force", ro: "Forța de acționare" },
        sym: "OF",
        typical: { en: "0.98 N (100 gf), 1.57 N (160 gf), 2.55 N (260 gf) on 6 × 6 mm tactile switches", ro: "0,98 N (100 gf), 1,57 N (160 gf), 2,55 N (260 gf) la butoanele tactile de 6 × 6 mm" },
        why: {
          en: "Below about 1 N a button can be pressed by accident, for example in a pocket. Above about 3 N a keypad tires the finger.",
          ro: "Sub circa 1 N, butonul poate fi apăsat accidental, de exemplu în buzunar. Peste circa 3 N, o tastatură devine obositoare la utilizare.",
        },
      },
      {
        name: { en: "Travel", ro: "Cursa" },
        typical: { en: "0.25 mm on tactile switches, 1 mm to 4 mm on panel push buttons", ro: "0,25 mm la butoanele tactile, 1 mm până la 4 mm la butoanele de panou" },
        why: {
          en: "A short travel gives a clear click but little feel for a held key. The cap or the front panel must leave room for the full travel, or the button never closes.",
          ro: "O cursă scurtă dă un clic clar, dar o senzație slabă atunci când tasta este ținută apăsată. Capacul sau panoul frontal trebuie să permită parcurgerea întregii curse, altfel contactul nu se închide niciodată.",
        },
      },
      {
        name: { en: "Rating", ro: "Valori nominale" },
        typical: { en: "Tactile: 50 mA at 12 V DC or 24 V DC. Panel buttons: 1 A to 10 A", ro: "Butoane tactile: 50 mA la 12 V c.c. sau 24 V c.c. Butoane de panou: 1 A până la 10 A" },
        why: {
          en: "A tactile switch is made for logic signals. Put a 500 mA LED strip or a motor on it and the thin contacts weld or burn in a few hundred presses.",
          ro: "Butonul tactil este destinat semnalelor logice. Dacă prin el se comută o bandă LED de 500 mA sau un motor, contactele subțiri se sudează sau se ard după câteva sute de apăsări.",
        },
      },
      {
        name: { en: "Bounce time", ro: "Durata vibrației contactelor" },
        typical: { en: "1 ms to 5 ms new, up to 10 ms or more on worn or cheap parts", ro: "1 ms până la 5 ms la piesele noi, până la 10 ms sau mai mult la piesele uzate sau de calitate slabă" },
        why: {
          en: "A microcontroller samples the pin in microseconds, so one press can count as 5 to 10. The debounce time must be longer than the worst bounce, typically 10 ms to 20 ms.",
          ro: "Microcontrolerul citește starea pinului la intervale de microsecunde, așa că o singură apăsare poate fi numărată de 5 până la 10 ori. Timpul de filtrare trebuie să fie mai lung decât vibrația în cazul cel mai defavorabil, de obicei 10 ms până la 20 ms.",
        },
      },
      {
        name: { en: "Durability", ro: "Durabilitatea" },
        typical: { en: "100 000 to 1 000 000 operations for tactile switches, more for keyboard switches", ro: "100 000 până la 1 000 000 de acționări la butoanele tactile, mai mult la comutatoarele de tastatură" },
        why: {
          en: "A button pressed 200 times a day reaches 100 000 presses in under 2 years. Main controls need the higher figure.",
          ro: "Un buton apăsat de 200 de ori pe zi ajunge la 100 000 de acționări în mai puțin de 2 ani. Pentru comenzile principale este necesară valoarea mai mare.",
        },
      },
      {
        name: { en: "Contact resistance", ro: "Rezistența de contact" },
        sym: "R_c",
        typical: { en: "100 mΩ max new, often a few ohms at end of life", ro: "maximum 100 mΩ la piesa nouă, adesea câțiva ohmi la sfârșitul duratei de viață" },
        why: {
          en: "Into a 10 kΩ pull-up, even 100 Ω is harmless. In a resistor ladder that reads several buttons on one ADC pin, a few ohms shift the readings.",
          ro: "În serie cu o rezistență de pull-up de 10 kΩ, chiar și 100 Ω sunt neglijabili. Într-o rețea de rezistoare care permite citirea mai multor butoane pe un singur pin al convertorului analog-numeric, câțiva ohmi deplasează valorile citite.",
        },
      },
      {
        name: { en: "Size, contact form and sealing", ro: "Dimensiunile, forma contactelor și etanșarea" },
        typical: { en: "6 × 6 mm and 12 × 12 mm tactile, NO; panel 12 mm to 22 mm, NO or NC, IP40 to IP67", ro: "Butoane tactile de 6 × 6 mm și 12 × 12 mm, ND; butoane de panou de 12 mm până la 22 mm, ND sau NÎ, IP40 până la IP67" },
        why: {
          en: "Tactile switches are almost all normally open. A stop button must be NC, so a broken wire stops the machine. Sealed IP67 parts also survive flux during washing.",
          ro: "Aproape toate butoanele tactile sunt normal deschise. Butonul de oprire trebuie să fie normal închis, astfel încât un conductor rupt să oprească mașina. Variantele etanșe IP67 rezistă și la spălarea fluxului după lipire.",
        },
      },
      {
        name: { en: "Illumination", ro: "Iluminarea" },
        typical: { en: "Built-in LED on separate pins, 2 V to 3.3 V forward voltage, 5 mA to 20 mA", ro: "LED încorporat, cu pini separați, tensiune directă 2 V până la 3,3 V, 5 mA până la 20 mA" },
        why: {
          en: "The LED usually has no resistor inside. Wired straight to 12 V it dies at once, so give it its own series resistor.",
          ro: "De obicei, LED-ul nu are rezistor încorporat. Conectat direct la 12 V, se distruge imediat, de aceea i se montează un rezistor serie propriu.",
        },
      },
    ],
    choose: [
      {
        title: { en: "Decide signal or power", ro: "Stabilirea rolului: semnal sau putere" },
        text: {
          en: "If the button only feeds a logic input, a 50 mA tactile switch is enough. If it must carry more than 50 mA, pick a panel button rated for the load, or let the button drive a transistor or relay.",
          ro: "Dacă butonul comandă doar o intrare logică, este suficient un buton tactil de 50 mA. Dacă prin el trebuie să treacă mai mult de 50 mA, se alege un buton de panou dimensionat pentru sarcină sau butonul comandă un tranzistor ori un releu.",
        },
      },
      {
        title: { en: "Pick the force and travel", ro: "Alegerea forței de acționare și a cursei" },
        text: {
          en: "1 N to 1.6 N suits keypads. 2.5 N or more suits buttons that must not be pressed by accident, such as reset.",
          ro: "Pentru tastaturi sunt potrivite forțe de 1 N până la 1,6 N. Pentru butoanele care nu trebuie apăsate accidental, cum este cel de reset, se aleg 2,5 N sau mai mult.",
        },
      },
      {
        title: { en: "Give the input a defined level", ro: "Asigurarea unui nivel logic definit la intrare" },
        text: {
          en: "Use a 10 kΩ pull-up or the internal 20 kΩ to 50 kΩ one, with the button to ground. On long wires, use 4.7 kΩ or less against noise.",
          ro: "Se folosește o rezistență de pull-up de 10 kΩ sau cea internă, de 20 kΩ până la 50 kΩ, iar butonul se conectează la masă. Pe conductoare lungi se folosesc 4,7 kΩ sau mai puțin, pentru imunitate la perturbații.",
        },
      },
      {
        title: { en: "Plan the debounce", ro: "Filtrarea vibrațiilor contactelor" },
        text: {
          en: "In software, accept a new state only after 10 ms to 20 ms of stable level. In hardware, use an RC with τ of 5 ms to 10 ms into a Schmitt trigger input.",
          ro: "În program, o stare nouă se acceptă numai după ce nivelul a rămas stabil 10 ms până la 20 ms. În hardware se folosește un circuit RC cu τ de 5 ms până la 10 ms, urmat de o intrare cu trigger Schmitt.",
        },
      },
      {
        title: { en: "Check the life", ro: "Verificarea duratei de viață" },
        text: {
          en: "Estimate presses per day times days of use. A 100 000-press part is fine for a setup button, not for the main key of a device used 500 times a day.",
          ro: "Se estimează numărul de apăsări pe zi înmulțit cu numărul de zile de utilizare. Un buton de 100 000 de acționări este potrivit pentru configurare, dar nu și pentru tasta principală a unui aparat folosit de 500 de ori pe zi.",
        },
      },
      {
        title: { en: "Pick size, mounting and sealing", ro: "Alegerea dimensiunilor, a montajului și a etanșării" },
        text: {
          en: "Through-hole 6 × 6 mm for breadboards and hand soldering, SMD for production. Choose IP67 if the board is washed or used outdoors.",
          ro: "Pentru breadboard și lipire manuală se folosesc butoane de 6 × 6 mm cu montaj prin găuri, iar în producție variante SMD. Dacă placa se spală sau funcționează în exterior, se alege IP67.",
        },
      },
    ],
    example: {
      title: { en: "Hardware debounce of a button on an Arduino Uno input", ro: "Filtrarea hardware a vibrațiilor unui buton pe o intrare a plăcii Arduino Uno" },
      given: [
        { en: "ATmega328P at 5 V: reads 0 below 1.5 V and 1 above 3 V, the input has a Schmitt trigger", ro: "ATmega328P la 5 V: citește 0 sub 1,5 V și 1 peste 3 V; intrarea are trigger Schmitt" },
        { en: "Tactile button to ground, bounce up to 5 ms", ro: "Buton tactil conectat la masă, cu vibrații de până la 5 ms" },
        { en: "Wanted: one clean edge per press, reaction under 2 ms on press", ro: "Se cere: un singur front curat la fiecare apăsare și un timp de reacție la apăsare sub 2 ms" },
        { en: "Circuit: 10 kΩ pull-up R1 to 5 V, capacitor C from the pin to ground, button to ground through R2 = 1 kΩ", ro: "Circuit: rezistență de pull-up R1 = 10 kΩ la 5 V, condensator C între pin și masă, buton conectat la masă prin R2 = 1 kΩ" },
      ],
      steps: [
        {
          en: "Pressed, the pin settles at 5 × 1 / (10 + 1) = 0.45 V, well under the 1.5 V threshold. The button carries 5 V / 11 kΩ = 0.45 mA.",
          ro: "Cu butonul apăsat, tensiunea pe pin se stabilizează la 5 × 1 / (10 + 1) = 0,45 V, mult sub pragul de 1,5 V. Prin buton trece un curent de 5 V / 11 kΩ = 0,45 mA.",
        },
        {
          en: "Take C = 1 µF. Release charges C through R1: τ = 10 kΩ × 1 µF = 10 ms.",
          ro: "Se alege C = 1 µF. La eliberarea butonului, C se încarcă prin R1: τ = 10 kΩ × 1 µF = 10 ms.",
        },
        {
          en: "Time from 0.45 V up to 3 V: t = 10 ms × ln((5 − 0.45) / (5 − 3)) = 10 ms × ln 2.275 = 8.2 ms. That is longer than the 5 ms bounce.",
          ro: "Timpul de creștere de la 0,45 V la 3 V este t = 10 ms × ln((5 − 0,45) / (5 − 3)) = 10 ms × ln 2,275 = 8,2 ms, mai mare decât durata vibrațiilor, de 5 ms.",
        },
        {
          en: "Press discharges C through R2 in parallel with R1: τ = 0.91 kΩ × 1 µF = 0.91 ms. From 5 V down to 1.5 V: t = 0.91 ms × ln(4.55 / 1.05) = 1.3 ms, under the 2 ms limit.",
          ro: "La apăsare, C se descarcă prin R2 în paralel cu R1: τ = 0,91 kΩ × 1 µF = 0,91 ms. Scăderea de la 5 V la 1,5 V durează t = 0,91 ms × ln(4,55 / 1,05) = 1,3 ms, sub limita de 2 ms.",
        },
        {
          en: "A bounce that opens the contact for 0.1 ms recharges C by only about 1 %, because τ is 10 ms. The pin does not cross the threshold.",
          ro: "O vibrație care deschide contactul timp de 0,1 ms reîncarcă C doar cu circa 1 %, deoarece τ este de 10 ms. Tensiunea pe pin nu trece de prag.",
        },
        {
          en: "R2 also limits the peak current when the full capacitor is shorted: 5 V / 1 kΩ = 5 mA, inside the 50 mA rating. Without R2 the current spike pits the contacts.",
          ro: "R2 limitează și curentul de vârf atunci când condensatorul încărcat este scurtcircuitat de buton: 5 V / 1 kΩ = 5 mA, în limita celor 50 mA admiși. Fără R2, vârful de curent erodează contactele.",
        },
      ],
      result: {
        en: "10 kΩ pull-up, 1 kΩ in series with the button, 1 µF X7R ceramic from pin to ground. The Schmitt input gives one edge 1.3 ms after the press and 8.2 ms after the release.",
        ro: "Rezistență de pull-up de 10 kΩ, rezistor de 1 kΩ în serie cu butonul și condensator ceramic X7R de 1 µF între pin și masă. Intrarea cu trigger Schmitt dă un singur front, la 1,3 ms după apăsare și la 8,2 ms după eliberare.",
      },
    },
    parts: [
      {
        part: "Omron B3F-1000",
        kind: { en: "Tactile switch, 6 × 6 mm, through-hole, NO", ro: "Buton tactil, 6 × 6 mm, montaj prin găuri, ND" },
        specs: { en: "0.98 N, 0.25 mm travel, 50 mA at 24 V DC", ro: "0,98 N, cursă de 0,25 mm, 50 mA la 24 V c.c." },
        use: { en: "Breadboards, kits, reset and user buttons", ro: "Breadboard, kituri, butoane de reset și de comandă" },
      },
      {
        part: "C&K PTS645",
        kind: { en: "Tactile switch, 6 × 6 mm, through-hole or SMD", ro: "Buton tactil, 6 × 6 mm, montaj prin găuri sau SMD" },
        specs: { en: "50 mA at 12 V DC, several heights and forces", ro: "50 mA la 12 V c.c., mai multe înălțimi și forțe de acționare" },
        use: { en: "General user input on PCBs", ro: "Comenzi de uz general pe plăci" },
      },
      {
        part: "E-Switch TL1105",
        kind: { en: "Tactile switch, through-hole, with cap options", ro: "Buton tactil, montaj prin găuri, cu mai multe variante de capace" },
        specs: { en: "50 mA at 12 V DC, square or round caps", ro: "50 mA la 12 V c.c., capace pătrate sau rotunde" },
        use: { en: "Front panels where the cap shows through", ro: "Panouri frontale prin care iese capacul butonului" },
      },
      {
        part: "Omron B3FS",
        kind: { en: "Tactile switch, 6 × 6 mm, SMD", ro: "Buton tactil, 6 × 6 mm, SMD" },
        specs: { en: "Surface-mount version of the B3F, 50 mA at 24 V DC", ro: "Varianta SMD a seriei B3F, 50 mA la 24 V c.c." },
        use: { en: "Reflow-soldered boards in production", ro: "Plăci lipite prin retopire (reflow), în producție" },
      },
    ],
    mistakes: [
      {
        wrong: { en: "Counting presses with no debounce", ro: "Numărarea apăsărilor fără filtrarea vibrațiilor" },
        right: { en: "One press bounces into 5 to 10 edges. Wait 10 ms to 20 ms of stable level, or use an RC into a Schmitt trigger.", ro: "Din cauza vibrațiilor, o singură apăsare produce 5 până la 10 fronturi. Se așteaptă ca nivelul să rămână stabil 10 ms până la 20 ms sau se folosește un circuit RC urmat de un trigger Schmitt." },
      },
      {
        wrong: { en: "An RC debounce into an input without hysteresis", ro: "Filtru RC conectat la o intrare fără histerezis" },
        right: { en: "The slow edge sits near the threshold and the input toggles several times. Use a Schmitt input or a 74HC14 after the RC.", ro: "Tensiunea variază lent și rămâne mult timp în apropierea pragului, iar intrarea comută de mai multe ori. După circuitul RC se folosește o intrare cu trigger Schmitt sau un 74HC14." },
      },
      {
        wrong: { en: "Switching a load directly through a tactile button", ro: "Comutarea unei sarcini direct prin butonul tactil" },
        right: { en: "Tactile parts are rated about 50 mA. For more, let the button drive a MOSFET or a relay.", ro: "Butoanele tactile au un curent nominal de circa 50 mA. Pentru curenți mai mari, butonul comandă un MOSFET sau un releu." },
      },
      {
        wrong: { en: "Mixing up the four pins of a 6 × 6 mm tactile switch", ro: "Confundarea celor patru pini ai unui buton tactil de 6 × 6 mm" },
        right: { en: "The pins come in pairs that are always joined. Measure with an ohmmeter, or use the two diagonal pins, which are always on opposite sides of the contact.", ro: "Pinii sunt grupați în perechi conectate permanent între ele. Perechile se identifică cu ohmmetrul sau se folosesc doi pini aflați pe diagonală, care sunt întotdeauna de o parte și de alta a contactului." },
      },
    ],
    lessons: [
      { slug: "mcu-peripherals", section: "GPIO input" },
      { slug: "rc-circuit", section: "Discharging and the time to a threshold" },
      { slug: "rc-circuit", section: "Try it yourself" },
      { slug: "flip-flops", section: "Worked problems" },
      { slug: "counters-fsm", section: "Worked problems" },
    ],
  },
  relay: {
    params: [
      {
        name: { en: "Nominal coil voltage and coil resistance", ro: "Tensiunea nominală și rezistența bobinei" },
        sym: "U_N, R_coil",
        typical: { en: "5 V: about 70 Ω, 71 mA. 12 V: about 400 Ω, 30 mA. Coil power 0.2 W to 0.5 W", ro: "5 V: circa 70 Ω, 71 mA. 12 V: circa 400 Ω, 30 mA. Puterea bobinei: 0,2 W până la 0,5 W" },
        why: {
          en: "The coil current sets the driver. 71 mA is too much for a 20 mA microcontroller pin, so the coil needs a transistor.",
          ro: "Curentul bobinei determină alegerea etajului de comandă. 71 mA depășesc cu mult cei 20 mA pe care îi poate furniza un pin de microcontroler, de aceea bobina se comandă printr-un tranzistor.",
        },
      },
      {
        name: { en: "Must operate and must release voltage", ro: "Tensiunea de acționare și tensiunea de revenire" },
        typical: { en: "Operate at 75 % of U_N or less, release at 5 % to 10 % of U_N or more", ro: "Acționare garantată la cel mult 75 % din U_N; revenire garantată când tensiunea scade sub 5 până la 10 % din U_N" },
        why: {
          en: "A 5 V relay is only sure to close above 3.75 V. A 3.3 V supply is below that, so the 5 V relay may never pull in.",
          ro: "Un releu de 5 V acționează sigur numai peste 3,75 V. O alimentare de 3,3 V se află sub acest prag, deci releul de 5 V poate să nu acționeze deloc.",
        },
      },
      {
        name: { en: "Contact form", ro: "Forma contactelor" },
        typical: { en: "1A (SPST-NO), 1B (SPST-NC), 1C (SPDT changeover), 2C (DPDT)", ro: "1A (SPST, ND), 1B (SPST, NÎ), 1C (SPDT, contact comutator), 2C (DPDT)" },
        why: {
          en: "Form C gives NO and NC from one common. Two poles, 2C, can cut both the live and the neutral of a mains load.",
          ro: "Forma C are un contact normal deschis și unul normal închis, cu o bornă comună. Cu doi poli, în forma 2C, se pot întrerupe atât faza, cât și nulul unei sarcini alimentate de la rețea.",
        },
      },
      {
        name: { en: "Contact rating", ro: "Valorile nominale ale contactelor" },
        typical: { en: "10 A at 250 V AC resistive; 10 A at 30 V DC; motor and lamp loads rated lower", ro: "10 A la 250 V c.a., sarcină rezistivă; 10 A la 30 V c.c.; valori mai mici pentru motoare și becuri" },
        why: {
          en: "The headline figure is for a resistive load. A motor draws 5 to 8 times its running current at start, and a lamp about 10 times. Look for the inductive or UL horsepower rating.",
          ro: "Valoarea scrisă cu litere mari în foaia de catalog și pe carcasă este pentru sarcină rezistivă. La pornire, un motor consumă de 5 până la 8 ori curentul de funcționare, iar un bec cu incandescență de circa 10 ori. Pentru astfel de sarcini se caută valoarea nominală pentru sarcină inductivă sau puterea în CP conform UL.",
        },
      },
      {
        name: { en: "Maximum switching voltage, DC", ro: "Tensiunea maximă de comutare în curent continuu" },
        typical: { en: "Often 30 V DC at full current; at 110 V DC only about 0.3 A to 0.5 A", ro: "Adesea 30 V c.c. la curentul nominal; la 110 V c.c. doar circa 0,3 A până la 0,5 A" },
        why: {
          en: "A DC arc does not die by itself. Above about 30 V DC the arc between a 10 A relay's contacts can last and destroy it. Read the DC breaking capacity curve.",
          ro: "În curent continuu, arcul nu se stinge de la sine. Peste circa 30 V c.c., arcul dintre contactele unui releu de 10 A se poate menține și poate distruge releul. Trebuie consultată curba capacității de rupere în c.c.",
        },
      },
      {
        name: { en: "Operate and release time", ro: "Timpul de acționare și timpul de revenire" },
        typical: { en: "Operate 5 ms to 10 ms, release 2 ms to 5 ms, longer with a flyback diode", ro: "Acționare în 5 ms până la 10 ms, revenire în 2 ms până la 5 ms, mai lentă cu diodă de descărcare" },
        why: {
          en: "A plain diode can double the release time. If the relay must open fast, add a Zener in series with the diode.",
          ro: "O diodă de descărcare simplă poate dubla timpul de revenire. Dacă releul trebuie să deschidă rapid, în serie cu dioda se montează o diodă Zener.",
        },
      },
      {
        name: { en: "Contact material and minimum load", ro: "Materialul contactelor și sarcina minimă" },
        typical: { en: "AgSnO2 or AgNi for power, about 100 mA at 5 V minimum; gold-plated for signals down to 10 µA", ro: "AgSnO2 sau AgNi pentru putere, minimum circa 100 mA la 5 V; contacte aurite pentru semnale, până la 10 µA" },
        why: {
          en: "A 10 A power relay used to switch a 1 mA sensor signal becomes unreliable once the silver oxidises. Use a signal relay with gold contacts.",
          ro: "Un releu de putere de 10 A care comută semnalul de 1 mA al unui senzor devine nesigur după oxidarea argintului. În astfel de cazuri se folosește un releu de semnal cu contacte aurite.",
        },
      },
      {
        name: { en: "Dielectric strength coil to contacts and life", ro: "Rigiditatea dielectrică între bobină și contacte și durata de viață" },
        typical: { en: "1.5 kV to 5 kV rms; creepage up to 8 mm for reinforced insulation; mechanical 10 million, electrical about 100 000 operations", ro: "1,5 kV până la 5 kV ef.; distanță de conturnare de până la 8 mm pentru izolație întărită; durata mecanică 10 milioane, durata electrică circa 100 000 de acționări" },
        why: {
          en: "Touchable low-voltage circuits next to 230 V need reinforced insulation, typically 4 kV and 8 mm. A cheap 1.5 kV relay is not enough. The electrical life counts only operations at full load.",
          ro: "Circuitele de joasă tensiune accesibile la atingere și aflate lângă circuite de 230 V necesită izolație întărită, de obicei 4 kV și 8 mm. Un releu ieftin, cu 1,5 kV, nu este suficient. Durata de viață electrică se referă numai la acționările sub sarcina nominală.",
        },
      },
    ],
    choose: [
      {
        title: { en: "Characterise the load", ro: "Caracterizarea sarcinii" },
        text: {
          en: "Write down voltage, AC or DC, running current and inrush. A resistive heater has no inrush. A motor or a power supply with a large input capacitor can draw 5 to 30 times its running current.",
          ro: "Se notează tensiunea, felul curentului (alternativ sau continuu), curentul de funcționare și curentul de pornire. O rezistență de încălzire nu are curent de pornire. Un motor sau o sursă de alimentare cu un condensator mare la intrare poate consuma de 5 până la 30 de ori curentul de funcționare.",
        },
      },
      {
        title: { en: "Pick the contact rating with margin", ro: "Alegerea valorilor nominale ale contactelor, cu rezervă" },
        text: {
          en: "Resistive AC: rated current at least 1.25 times the load. Motor or lamp: use the inductive or motor rating, or 2 to 3 times the running current. DC above 30 V: read the breaking capacity curve.",
          ro: "Pentru sarcină rezistivă în c.a., curentul nominal trebuie să fie de cel puțin 1,25 ori curentul sarcinii. Pentru motoare sau becuri se folosește valoarea nominală pentru sarcină inductivă sau pentru motor ori se ia de 2 până la 3 ori curentul de funcționare. În c.c., peste 30 V, se consultă curba capacității de rupere.",
        },
      },
      {
        title: { en: "Choose the coil voltage from the supply you have", ro: "Alegerea tensiunii bobinei în funcție de sursa disponibilă" },
        text: {
          en: "The supply must be above the must-operate voltage in the worst case, and below about 110 % to 130 % of U_N. Power the coil from 5 V or 12 V, not from the 3.3 V logic rail.",
          ro: "În cazul cel mai defavorabil, tensiunea de alimentare trebuie să rămână peste tensiunea de acționare și sub circa 110 % până la 130 % din U_N. Bobina se alimentează de la 5 V sau 12 V, nu de la tensiunea logică de 3,3 V.",
        },
      },
      {
        title: { en: "Design the driver", ro: "Proiectarea etajului de comandă" },
        text: {
          en: "Coil current I = U_N / R_coil. Use an NPN or N-MOSFET rated for at least 2 times that current, and a 1N4148 or 1N4007 across the coil, cathode to plus.",
          ro: "Curentul bobinei este I = U_N / R_coil. Se folosește un tranzistor NPN sau un MOSFET cu canal N dimensionat pentru cel puțin dublul acestui curent, iar în paralel cu bobina se montează o diodă 1N4148 sau 1N4007, cu catodul spre plus.",
        },
      },
      {
        title: { en: "Check isolation for mains", ro: "Verificarea izolației față de rețea" },
        text: {
          en: "For 230 V with touchable low-voltage parts, pick a relay with 4 kV coil to contacts and 8 mm creepage. Keep the same 8 mm gap on the PCB, with a slot if needed.",
          ro: "La 230 V, când există părți de joasă tensiune accesibile la atingere, se alege un releu cu 4 kV între bobină și contacte și cu 8 mm distanță de conturnare. Aceeași distanță de 8 mm se păstrează și pe PCB, cu o fantă frezată dacă este necesar.",
        },
      },
      {
        title: { en: "Consider a solid-state relay", ro: "Evaluarea unui releu static" },
        text: {
          en: "For many switchings, silence or fast PWM of heaters, an SSR has no wear. It drops about 1 V to 1.6 V, so at 10 A it makes 10 W to 16 W of heat and needs a heatsink. It also leaks a few mA when off.",
          ro: "Când sunt necesare multe comutări, funcționare silențioasă sau comanda PWM rapidă a unor rezistențe de încălzire, releul static are avantajul că nu se uzează. Căderea de tensiune pe el este de circa 1 V până la 1,6 V, deci la 10 A disipă 10 W până la 16 W și necesită radiator. În plus, în starea blocată are un curent de scurgere de câțiva mA.",
        },
      },
    ],
    example: {
      title: { en: "Switching a 230 V, 1 kW heater from an Arduino", ro: "Comanda unei rezistențe de încălzire de 230 V, 1 kW, de la un Arduino" },
      given: [
        { en: "Load: 1 kW resistive heater on 230 V AC", ro: "Sarcină: rezistență de încălzire de 1 kW, pur rezistivă, la 230 V c.a." },
        { en: "Arduino Uno pin, 5 V, at most 20 mA wanted", ro: "Pin al plăcii Arduino Uno, 5 V, încărcat cu cel mult 20 mA" },
        { en: "5 V supply available for the coil", ro: "Sursă de 5 V disponibilă pentru bobină" },
        { en: "Thermostat switching about 20 times an hour", ro: "Termostat care comută de circa 20 de ori pe oră" },
      ],
      steps: [
        {
          en: "Load current: I = 1000 W / 230 V = 4.35 A. A resistive load has no inrush worth counting.",
          ro: "Curentul prin sarcină: I = 1000 W / 230 V = 4,35 A. O sarcină rezistivă nu are un curent de pornire semnificativ.",
        },
        {
          en: "A 10 A at 250 V AC relay gives a margin of 2.3. Contacts last longer at a fraction of their rating.",
          ro: "Un releu de 10 A la 250 V c.a. asigură o rezervă de 2,3 ori. Contactele care lucrează la o fracțiune din curentul nominal au o durată de viață mai mare.",
        },
        {
          en: "Life: 20 per hour for 8 hours a day is 160 a day, about 58 000 a year. A relay rated 100 000 electrical operations lasts under 2 years at full load, but much longer at 4.35 A of 10 A. Check the life curve.",
          ro: "Durata de viață: 20 de comutări pe oră, timp de 8 ore pe zi, înseamnă 160 pe zi, adică circa 58 000 pe an. Un releu cu durata electrică de 100 000 de acționări ar rezista sub 2 ani la sarcina nominală, dar mult mai mult la 4,35 A din 10 A. Se verifică pe curba duratei de viață.",
        },
        {
          en: "Coil: the SRD-05VDC-SL-C has about 70 Ω, so I = 5 / 70 = 71 mA and P = 0.36 W. Too much for the pin, so use a BC337 transistor.",
          ro: "Bobina releului SRD-05VDC-SL-C are circa 70 Ω, deci I = 5 / 70 = 71 mA și P = 0,36 W. Curentul este prea mare pentru pin, de aceea bobina se comandă printr-un tranzistor BC337.",
        },
        {
          en: "Base current with β_min = 100 and overdrive 4: I_B = 4 × 71 / 100 = 2.8 mA. R_B = (5 − 0.7) / 2.8 mA = 1.5 kΩ, an E12 value. The pin gives 2.9 mA.",
          ro: "Curentul de bază, cu β_min = 100 și un curent de bază de 4 ori mai mare decât cel necesar, pentru saturație sigură: I_B = 4 × 71 / 100 = 2,8 mA. R_B = (5 − 0,7) / 2,8 mA = 1,5 kΩ, valoare din seria E12. Pinul furnizează 2,9 mA.",
        },
        {
          en: "A 1N4148 across the coil, cathode to 5 V. The collector peaks at 5.7 V at switch-off, far below the 45 V rating of the BC337.",
          ro: "În paralel cu bobina se montează o diodă 1N4148, cu catodul la 5 V. La blocare, tensiunea pe colector atinge cel mult 5,7 V, mult sub tensiunea maximă de 45 V a tranzistorului BC337.",
        },
        {
          en: "Isolation: the Arduino can be touched, so keep at least 8 mm on the PCB between the 230 V tracks and anything on the coil side, and fuse the live wire at 6.3 A or 10 A.",
          ro: "Izolația: placa Arduino este accesibilă la atingere, așa că pe PCB se păstrează cel puțin 8 mm între traseele de 230 V și orice element din partea bobinei, iar faza se protejează cu o siguranță de 6,3 A sau 10 A.",
        },
      ],
      result: {
        en: "Songle SRD-05VDC-SL-C, 10 A at 250 V AC, driven by a BC337 with a 1.5 kΩ base resistor and a 1N4148 flyback diode. The pin supplies 2.9 mA and the contacts run at 44 % of their rating. For a product, an approved part such as the Omron G5LE does the same job.",
        ro: "Releu Songle SRD-05VDC-SL-C, 10 A la 250 V c.a., comandat de un BC337 cu rezistor de bază de 1,5 kΩ și cu diodă de descărcare 1N4148. Pinul furnizează 2,9 mA, iar contactele lucrează la 44 % din curentul nominal. Într-un produs de serie, aceeași funcție o îndeplinește o piesă omologată, de exemplu Omron G5LE.",
      },
    },
    parts: [
      {
        part: "Songle SRD-05VDC-SL-C",
        kind: { en: "PCB power relay, 1C, the blue cube of hobby boards", ro: "Releu de putere pentru PCB, 1C, cubul albastru de pe modulele pentru amatori" },
        specs: { en: "5 V coil, about 70 Ω and 71 mA; 10 A at 250 V AC, 10 A at 30 V DC", ro: "Bobină de 5 V, circa 70 Ω și 71 mA; 10 A la 250 V c.a., 10 A la 30 V c.c." },
        use: { en: "Prototypes and relay modules for Arduino", ro: "Prototipuri și module cu releu pentru Arduino" },
      },
      {
        part: "Omron G5LE",
        kind: { en: "PCB power relay, 1A or 1C, cube", ro: "Releu de putere pentru PCB, 1A sau 1C, format cub" },
        specs: {
          en: "5 V to 48 V coils, about 0.4 W; contacts about 10 A for AC mains loads, less in DC; the rating depends on the version and the approval (UL, VDE)",
          ro: "Bobine de 5 V până la 48 V, circa 0,4 W; contacte de circa 10 A pentru sarcini alimentate de la rețea, mai puțin în c.c.; valoarea depinde de variantă și de omologare (UL, VDE)",
        },
        use: { en: "Appliance and thermostat loads", ro: "Sarcinile aparatelor electrocasnice și ale termostatelor" },
      },
      {
        part: "Finder 40.52",
        kind: { en: "PCB relay, 2C (DPDT), reinforced insulation", ro: "Releu pentru PCB, 2C (DPDT), izolație întărită" },
        specs: { en: "8 A at 250 V AC per pole, 6 kV impulse coil to contacts", ro: "8 A la 250 V c.a. pe pol, 6 kV tensiune de impuls între bobină și contacte" },
        use: { en: "Mains equipment that needs two poles and safety approvals", ro: "Echipamente alimentate de la rețea care necesită doi poli și omologări de siguranță" },
      },
      {
        part: "Omron G6K",
        kind: { en: "Signal relay, 2C, SMD, 10 mm × 6.5 mm", ro: "Releu de semnal, 2C, SMD, 10 mm × 6,5 mm" },
        specs: { en: "1 A at 30 V DC, gold-clad contacts, about 0.1 W coil", ro: "1 A la 30 V c.c., contacte placate cu aur, bobină de circa 0,1 W" },
        use: { en: "Switching audio, measurement and logic signals", ro: "Comutarea semnalelor audio, de măsurare și logice" },
      },
      {
        part: "Crydom D2425",
        kind: { en: "Solid-state relay, panel mount, SCR output, zero-cross", ro: "Releu static pentru montaj pe panou, ieșire cu tiristoare, cu comutare la trecerea prin zero" },
        specs: { en: "25 A at 24 V to 280 V AC, input 3 V to 32 V DC, about 1.6 V drop", ro: "25 A la 24 V până la 280 V c.a., intrare 3 V până la 32 V c.c., cădere de tensiune de circa 1,6 V" },
        use: { en: "Heaters with frequent switching, on a heatsink", ro: "Rezistențe de încălzire comutate frecvent, cu releul montat pe radiator" },
      },
      {
        part: "Panasonic AQY21x (PhotoMOS)",
        kind: { en: "MOSFET-output solid-state relay, DIP-4 or SOP", ro: "Releu static cu ieșire pe MOSFET, capsulă DIP-4 sau SOP" },
        specs: { en: "60 V types around 0.5 A to 1 A, AC or DC, LED input of a few mA, no moving parts", ro: "Variantele de 60 V suportă circa 0,5 A până la 1 A, în c.a. sau c.c.; intrare pe LED cu câțiva mA; fără piese în mișcare" },
        use: { en: "Isolated switching of small DC or AC signals", ro: "Comutarea cu izolare galvanică a semnalelor mici de c.c. sau c.a." },
      },
    ],
    mistakes: [
      {
        wrong: { en: "Driving the coil straight from a microcontroller pin", ro: "Comanda bobinei direct de pe pinul microcontrolerului" },
        right: { en: "A 5 V coil takes 40 mA to 72 mA. Use a transistor and a flyback diode across the coil.", ro: "O bobină de 5 V consumă 40 mA până la 72 mA. Bobina se comandă printr-un tranzistor, cu o diodă de descărcare montată în paralel cu ea." },
      },
      {
        wrong: { en: "Trusting the 10 A AC rating for a 48 V DC battery load", ro: "Aplicarea valorii nominale de 10 A c.a. la o sarcină de 48 V c.c. alimentată de la acumulator" },
        right: { en: "Above about 30 V DC the arc does not stop. Read the DC breaking curve or use a DC contactor or a MOSFET.", ro: "Peste circa 30 V c.c., arcul nu se mai stinge. Se consultă curba capacității de rupere în c.c. sau se folosește un contactor de c.c. ori un MOSFET." },
      },
      {
        wrong: { en: "Leaving a lamp or a small load on an SSR and expecting it to be fully off", ro: "Presupunerea că o lampă sau o sarcină mică comandată de un releu static este complet oprită" },
        right: { en: "A triac SSR leaks a few mA through its snubber. An LED lamp can glow. Add a bleeder resistor across the load or use an electromechanical relay.", ro: "Prin circuitul snubber al unui releu static cu triac trece un curent de câțiva mA chiar și în starea blocată. O lampă cu LED poate rămâne slab aprinsă. Se montează un rezistor de descărcare în paralel cu sarcina sau se folosește un releu electromecanic." },
      },
      {
        wrong: { en: "Running 230 V tracks 2 mm from the coil side on a relay board", ro: "Trasee de 230 V la 2 mm de partea bobinei, pe o placă cu releu" },
        right: { en: "Keep 8 mm creepage between mains and touchable low voltage, with a routed slot under the relay if needed.", ro: "Între circuitele de rețea și cele de joasă tensiune accesibile la atingere se păstrează o distanță de conturnare de 8 mm, cu o fantă frezată sub releu dacă este necesar." },
      },
    ],
    lessons: [
      { slug: "relays-motors-speakers", section: "The relay" },
      { slug: "relays-motors-speakers", section: "Inside the relay" },
      { slug: "rl-circuit", section: "Switching off and the flyback diode" },
      { slug: "circuit-playground", section: "The coil and the flyback diode" },
      { slug: "bjt-transistor", section: "The transistor as a switch" },
      { slug: "mcu-peripherals", section: "GPIO output" },
    ],
  },
  speaker: {
    params: [
      {
        name: { en: "Nominal impedance", ro: "Impedanța nominală" },
        sym: "Z",
        typical: { en: "4 Ω, 8 Ω, 16 Ω; DC resistance R_e about 6.5 Ω on an 8 Ω speaker", ro: "4 Ω, 8 Ω, 16 Ω; rezistența în c.c. R_e este de circa 6,5 Ω la un difuzor de 8 Ω" },
        why: {
          en: "The impedance rises several times at resonance and again at high frequency, and dips to about 80 % of nominal above resonance. The amplifier must be rated for that minimum.",
          ro: "Impedanța crește de câteva ori la frecvența de rezonanță și din nou la frecvențe înalte, iar deasupra rezonanței coboară la circa 80 % din valoarea nominală. Amplificatorul trebuie să suporte această valoare minimă.",
        },
      },
      {
        name: { en: "Rated power", ro: "Puterea nominală" },
        sym: "P",
        typical: { en: "0.25 W to 3 W for small speakers; peak or music power often 1.5 to 2 times higher", ro: "0,25 W până la 3 W la difuzoarele mici; puterea de vârf sau puterea muzicală este adesea de 1,5 până la 2 ori mai mare" },
        why: {
          en: "The rated figure is the long-term thermal limit of the voice coil. A clipped square wave carries up to 2 times the power of a sine of the same peak and can burn the coil.",
          ro: "Puterea nominală este limita termică a bobinei mobile la funcționare de durată. Un semnal limitat până la forma dreptunghiulară transportă de până la 2 ori puterea unei sinusoide cu aceeași amplitudine și poate arde bobina.",
        },
      },
      {
        name: { en: "Sensitivity", ro: "Sensibilitatea" },
        sym: "SPL",
        typical: { en: "75 dB to 88 dB at 1 W, 1 m for small speakers; 90 dB and more for large ones", ro: "75 dB până la 88 dB la 1 W și 1 m la difuzoarele mici; 90 dB și peste la cele mari" },
        why: {
          en: "Each 3 dB more sensitivity is worth twice the amplifier power. A speaker of 88 dB on 0.5 W is as loud as one of 85 dB on 1 W.",
          ro: "Fiecare 3 dB în plus la sensibilitate echivalează cu dublarea puterii amplificatorului. Un difuzor de 88 dB alimentat cu 0,5 W produce același nivel sonor ca unul de 85 dB alimentat cu 1 W.",
        },
      },
      {
        name: { en: "Resonance frequency", ro: "Frecvența de rezonanță" },
        sym: "f_s",
        typical: { en: "300 Hz to 700 Hz for 30 mm to 50 mm speakers; 40 Hz to 100 Hz for woofers", ro: "300 Hz până la 700 Hz la difuzoarele de 30 mm până la 50 mm; 40 Hz până la 100 Hz la difuzoarele de joase (woofere)" },
        why: {
          en: "Below f_s the output falls about 12 dB per octave. A 40 mm speaker cannot give real bass, whatever the amplifier.",
          ro: "Sub f_s, nivelul sonor scade cu circa 12 dB pe octavă. Un difuzor de 40 mm nu poate reda frecvențe joase reale, indiferent de amplificator.",
        },
      },
      {
        name: { en: "Frequency response", ro: "Răspunsul în frecvență" },
        typical: { en: "f_s up to 10 kHz to 20 kHz for small full-range units", ro: "De la f_s până la 10 kHz sau 20 kHz la difuzoarele mici de bandă largă" },
        why: {
          en: "Speech needs about 300 Hz to 3.4 kHz, which almost any speaker covers. Music needs a larger speaker or a woofer and a tweeter.",
          ro: "Pentru vorbire este necesară banda de circa 300 Hz până la 3,4 kHz, acoperită de aproape orice difuzor. Pentru muzică este nevoie de un difuzor mai mare sau de un difuzor de joase împreună cu unul de înalte.",
        },
      },
      {
        name: { en: "Size and enclosure", ro: "Dimensiunile și incinta acustică" },
        typical: { en: "Round 20 mm to 100 mm, or rectangular micro speakers; sealed back volume of a few cm³", ro: "Rotunde, de 20 mm până la 100 mm, sau microdifuzoare dreptunghiulare; volum închis în spate de câțiva cm³" },
        why: {
          en: "Without an enclosure the front and back waves cancel at low frequencies, and the bass drops by 10 dB or more. Even a small closed box behind the cone helps.",
          ro: "Fără incintă, undele radiate de fața și de spatele membranei se anulează la frecvențe joase, iar nivelul acestora scade cu 10 dB sau mai mult. Chiar și o cutie mică, închisă, în spatele membranei aduce o îmbunătățire.",
        },
      },
      {
        name: { en: "Buzzer types", ro: "Tipuri de buzzere" },
        typical: { en: "Magnetic: 2 kHz to 2.7 kHz, 3 V to 12 V, 20 mA to 80 mA. Piezo: 2 kHz to 4 kHz, under 5 mA", ro: "Magnetice: 2 kHz până la 2,7 kHz, 3 V până la 12 V, 20 mA până la 80 mA. Piezoelectrice: 2 kHz până la 4 kHz, sub 5 mA" },
        why: {
          en: "An active buzzer has its own oscillator and beeps on DC. A passive buzzer or a piezo needs a square wave at its resonance. A magnetic buzzer is a coil and needs a flyback diode.",
          ro: "Buzzerul activ are oscilator propriu și emite sunet la aplicarea unei tensiuni continue. Buzzerul pasiv sau cel piezoelectric trebuie comandat cu o undă dreptunghiulară la frecvența lui de rezonanță. Buzzerul magnetic conține o bobină, deci necesită o diodă de descărcare.",
        },
      },
    ],
    choose: [
      {
        title: { en: "Decide speaker or buzzer", ro: "Alegerea între difuzor și buzzer" },
        text: {
          en: "One fixed beep: an active buzzer from one pin and a transistor. Tones and melodies: a passive buzzer or a piezo. Speech and music: a speaker and an amplifier.",
          ro: "Pentru un semnal sonor de frecvență fixă este suficient un buzzer activ, comandat de pe un pin printr-un tranzistor. Pentru tonuri și melodii se folosește un buzzer pasiv sau unul piezoelectric. Pentru vorbire și muzică sunt necesare un difuzor și un amplificator.",
        },
      },
      {
        title: { en: "Compute the level you need", ro: "Calculul nivelului sonor necesar" },
        text: {
          en: "SPL = sensitivity + 10 log P − 20 log d, with P in watts and d in metres. Each doubling of distance loses 6 dB. A quiet room is about 40 dB, normal speech about 60 dB at 1 m.",
          ro: "SPL = sensibilitate + 10 log P − 20 log d, cu P în wați și d în metri. La fiecare dublare a distanței nivelul scade cu 6 dB. Într-o cameră liniștită nivelul este de circa 40 dB, iar vorbirea normală are circa 60 dB la 1 m.",
        },
      },
      {
        title: { en: "Match the impedance to the amplifier", ro: "Adaptarea impedanței la amplificator" },
        text: {
          en: "Use the impedance the amplifier datasheet gives its power for. A 4 Ω speaker on an amplifier rated for 8 Ω minimum draws twice the current and can trip its protection.",
          ro: "Se folosește impedanța pentru care foaia de catalog a amplificatorului specifică puterea de ieșire. Un difuzor de 4 Ω conectat la un amplificator prevăzut pentru minimum 8 Ω cere un curent dublu și poate declanșa protecția acestuia.",
        },
      },
      {
        title: { en: "Give the power rating a margin", ro: "Alegerea puterii nominale cu rezervă" },
        text: {
          en: "Pick a speaker rated at least the amplifier's maximum power into that load, or 1.5 times it if the volume can be turned up to clipping.",
          ro: "Se alege un difuzor cu puterea nominală cel puțin egală cu puterea maximă pe care amplificatorul o dă pe sarcina respectivă sau de 1,5 ori mai mare, dacă volumul poate fi crescut până la limitare.",
        },
      },
      {
        title: { en: "Check the low-frequency limit", ro: "Verificarea limitei inferioare de frecvență" },
        text: {
          en: "Little useful output exists below f_s. For speech 400 Hz is fine. For music below 150 Hz you need a speaker of 80 mm or more and an enclosure.",
          ro: "Sub f_s, difuzorul redă foarte puțin semnal util. Pentru vorbire, o limită de 400 Hz este suficientă. Pentru muzică cu frecvențe sub 150 Hz sunt necesare un difuzor de cel puțin 80 mm și o incintă.",
        },
      },
      {
        title: { en: "Plan the mounting", ro: "Montajul difuzorului" },
        text: {
          en: "Seal the speaker rim to the case, with holes in front covering about 20 % to 30 % of the cone area, and close the back. A loose speaker in a box rattles and loses bass.",
          ro: "Marginea difuzorului se etanșează pe carcasă, în fața lui se practică găuri care însumează circa 20 % până la 30 % din aria membranei, iar spatele se închide. Un difuzor fixat necorespunzător în cutie zornăie și pierde frecvențele joase.",
        },
      },
    ],
    example: {
      title: { en: "An 8 Ω speaker on a PAM8403 amplifier at 5 V", ro: "Difuzor de 8 Ω comandat de un amplificator PAM8403 la 5 V" },
      given: [
        { en: "PAM8403 class-D, bridged output, 5 V supply", ro: "PAM8403, clasă D, ieșire în punte, alimentare la 5 V" },
        { en: "Datasheet: about 3 W into 4 Ω and about 1.5 W into 8 Ω at 10 % THD", ro: "Conform foii de catalog: circa 3 W pe 4 Ω și circa 1,5 W pe 8 Ω, la 10 % THD" },
        { en: "Speaker: 8 Ω, 40 mm, rated 1 W, sensitivity 85 dB at 1 W, 1 m", ro: "Difuzor: 8 Ω, 40 mm, putere nominală 1 W, sensibilitate 85 dB la 1 W și 1 m" },
        { en: "Listener at 2 m, wanted level 70 dB for voice prompts", ro: "Ascultătorul se află la 2 m; nivelul dorit pentru mesajele vocale este de 70 dB" },
      ],
      steps: [
        {
          en: "Level at 2 m with 1 W: 85 − 20 log 2 = 85 − 6 = 79 dB. That is 9 dB above the 70 dB target.",
          ro: "Nivelul la 2 m, cu 1 W, este 85 − 20 log 2 = 85 − 6 = 79 dB, adică cu 9 dB peste nivelul dorit de 70 dB.",
        },
        {
          en: "Power for 70 dB: 9 dB less is 10^(−0.9) = 0.13 W. Speech peaks are about 10 dB above average, so peaks reach 1.3 W.",
          ro: "Puterea necesară pentru 70 dB: o scădere de 9 dB înseamnă 10^(−0,9) = 0,13 W. Vârfurile vorbirii depășesc media cu circa 10 dB, deci în vârfuri puterea ajunge la 1,3 W.",
        },
        {
          en: "Into 8 Ω the PAM8403 gives about 1.5 W at clipping, so it can deliver the 1.3 W peaks.",
          ro: "Pe 8 Ω, PAM8403 furnizează circa 1,5 W la pragul de limitare, deci poate reda vârfurile de 1,3 W.",
        },
        {
          en: "The speaker is rated 1 W, but the average is 0.13 W. Rated power is a thermal limit, so short 1.3 W peaks are safe. Continuous clipped music at 1.5 W would not be.",
          ro: "Puterea nominală a difuzorului este de 1 W, iar puterea medie este de 0,13 W. Puterea nominală este o limită termică, așa că vârfurile scurte de 1,3 W nu îl pun în pericol. Muzica redată continuu cu limitare, la 1,5 W, l-ar putea însă distruge.",
        },
        {
          en: "Voltage at 0.13 W: V = √(0.13 × 8) = 1.0 V rms. Current at the 1.3 W peaks: I = √(1.3 / 8) = 0.40 A rms. The 5 V supply must give about 0.5 A per channel.",
          ro: "Tensiunea la 0,13 W: V = √(0,13 × 8) = 1,0 V ef. Curentul la vârfurile de 1,3 W: I = √(1,3 / 8) = 0,40 A ef. Sursa de 5 V trebuie să poată furniza circa 0,5 A pe canal.",
        },
        {
          en: "Do not connect either speaker wire to ground: both PAM8403 outputs carry 2.5 V DC and switch. Limit the volume in software to keep peaks under 1.5 W.",
          ro: "Niciunul dintre conductoarele difuzorului nu se conectează la masă, deoarece ambele ieșiri ale PAM8403 au o componentă continuă de 2,5 V și comută. Volumul se limitează din program, astfel încât vârfurile să rămână sub 1,5 W.",
        },
      ],
      result: {
        en: "A 40 mm, 8 Ω, 1 W speaker of 85 dB on one PAM8403 channel, in a small closed box. It gives 70 dB at 2 m with an average of 0.13 W and peaks of 1.3 W.",
        ro: "Un difuzor de 40 mm, 8 Ω, 1 W și 85 dB, conectat la un canal al PAM8403 și montat într-o cutie mică închisă. La 2 m, acesta produce 70 dB cu o putere medie de 0,13 W și vârfuri de 1,3 W.",
      },
    },
    parts: [
      {
        part: "Visaton K 50",
        kind: { en: "Small full-range speaker, 50 mm, 8 Ω or 50 Ω versions", ro: "Difuzor mic de bandă largă, 50 mm, în variante de 8 Ω sau 50 Ω" },
        specs: { en: "About 2 W rated, resonance a few hundred Hz", ro: "Putere nominală de circa 2 W, frecvența de rezonanță de câteva sute de Hz" },
        use: { en: "Intercoms, voice output, small instruments", ro: "Interfoane, mesaje vocale, aparate mici" },
      },
      {
        part: "40 mm mini speaker, 8 Ω 0.5 W (generic)",
        kind: { en: "Mylar-cone mini speaker, 40 mm", ro: "Minidifuzor cu membrană de mylar, 40 mm" },
        specs: { en: "8 Ω, 0.5 W, useful from about 500 Hz", ro: "8 Ω, 0,5 W, utilizabil de la circa 500 Hz în sus" },
        use: { en: "Arduino projects, MP3 modules, toys", ro: "Proiecte cu Arduino, module MP3, jucării" },
      },
      {
        part: "CUI CMT series",
        kind: { en: "Magnetic transducer or buzzer, passive or with built-in driver", ro: "Traductor magnetic sau buzzer, pasiv ori cu circuit de comandă integrat" },
        specs: { en: "Around 2.4 kHz to 4 kHz, 3 V to 12 V, tens of mA", ro: "În jur de 2,4 kHz până la 4 kHz, 3 V până la 12 V, zeci de mA" },
        use: { en: "Beeps on appliances and control panels", ro: "Semnale sonore la aparate electrocasnice și panouri de comandă" },
      },
      {
        part: "Murata PKM series",
        kind: { en: "Piezo sounder, passive", ro: "Traductor sonor piezoelectric, pasiv" },
        specs: { en: "Resonance about 2 kHz to 4 kHz, current well under 1 mA", ro: "Frecvența de rezonanță de circa 2 kHz până la 4 kHz, curent mult sub 1 mA" },
        use: { en: "Battery devices driven straight from a pin with a square wave", ro: "Aparate alimentate de la baterii, cu traductorul comandat direct de pe un pin cu o undă dreptunghiulară" },
      },
      {
        part: "TDK PS1240",
        kind: { en: "Piezo buzzer, 12 mm, passive, through-hole", ro: "Buzzer piezoelectric, 12 mm, pasiv, montaj prin găuri" },
        specs: { en: "Loudest near 4 kHz, driven by 3 V to 5 V square wave", ro: "Nivel sonor maxim în jurul a 4 kHz, comandat cu o undă dreptunghiulară de 3 V până la 5 V" },
        use: { en: "Key clicks and alarms on microcontroller boards", ro: "Semnalizarea apăsării tastelor și alarme pe plăcile cu microcontroler" },
      },
    ],
    mistakes: [
      {
        wrong: { en: "Connecting an 8 Ω speaker straight to a microcontroller pin", ro: "Conectarea unui difuzor de 8 Ω direct la pinul unui microcontroler" },
        right: { en: "5 V on 8 Ω asks for 625 mA, 15 times the pin limit. Use a transistor with a series resistor, or an amplifier.", ro: "La 5 V pe 8 Ω ar fi necesari 625 mA, de 15 ori mai mult decât poate furniza pinul. Se folosește un tranzistor cu un rezistor în serie sau un amplificator." },
      },
      {
        wrong: { en: "Grounding one speaker wire on a bridged amplifier", ro: "Conectarea la masă a unui conductor al difuzorului la un amplificator în punte" },
        right: { en: "PAM8403, LM4871 and phone amplifiers have both outputs driven. Grounding one shorts an output. Wire the speaker only between the two outputs.", ro: "La PAM8403, LM4871 și la amplificatoarele din telefoane, ambele ieșiri sunt active. Legarea uneia dintre ele la masă o scurtcircuitează. Difuzorul se conectează numai între cele două ieșiri." },
      },
      {
        wrong: { en: "Giving DC to a passive buzzer and expecting a beep", ro: "Alimentarea în curent continuu a unui buzzer pasiv, în așteptarea unui semnal sonor" },
        right: { en: "A passive buzzer only clicks once on DC. Drive it with a square wave near its resonance, for example tone() at 2.7 kHz, or buy an active one.", ro: "În curent continuu, un buzzer pasiv produce doar un clic. El se comandă cu o undă dreptunghiulară de frecvență apropiată de rezonanță, de exemplu cu tone() la 2,7 kHz, sau se înlocuiește cu un buzzer activ." },
      },
      {
        wrong: { en: "Measuring 6.5 Ω with an ohmmeter and calling it a 6 Ω speaker", ro: "Considerarea unui difuzor drept „de 6 Ω” pentru că ohmmetrul indică 6,5 Ω" },
        right: { en: "The ohmmeter reads the DC resistance R_e, about 80 % of the nominal impedance. 6.5 Ω means an 8 Ω speaker, 3.2 Ω a 4 Ω one.", ro: "Ohmmetrul măsoară rezistența în c.c. R_e, care reprezintă circa 80 % din impedanța nominală. O valoare de 6,5 Ω corespunde unui difuzor de 8 Ω, iar una de 3,2 Ω unui difuzor de 4 Ω." },
      },
    ],
    lessons: [
      { slug: "relays-motors-speakers", section: "The loudspeaker" },
      { slug: "relays-motors-speakers", section: "Inside the loudspeaker" },
      { slug: "mos-transistor", section: "Worked problems" },
      { slug: "active-filters-oscillators", section: "Try it yourself" },
      { slug: "thevenin-norton", section: "Maximum power transfer" },
    ],
  },
  motor: {
    params: [
      {
        name: { en: "Rated voltage", ro: "Tensiunea nominală" },
        sym: "U_N",
        typical: { en: "1.5 V to 3 V toy motors, 6 V and 12 V gearmotors, 24 V industrial", ro: "1,5 V până la 3 V la motoarele pentru jucării, 6 V și 12 V la motoreductoare, 24 V la cele industriale" },
        why: {
          en: "Speed is about proportional to voltage. Running a 6 V motor on 12 V doubles the speed and the stall current and quadruples the power at stall, and the brushes and bearings wear fast.",
          ro: "Turația este aproximativ proporțională cu tensiunea. Un motor de 6 V alimentat la 12 V își dublează turația și curentul de blocare (U / R), iar puterea disipată la blocare crește de 4 ori. Periile și lagărele se uzează rapid.",
        },
      },
      {
        name: { en: "No-load speed and no-load current", ro: "Turația și curentul la mers în gol" },
        sym: "n_0, I_0",
        typical: { en: "5 000 rpm to 15 000 rpm before the gearbox; 50 mA to 300 mA for small motors", ro: "5 000 rot/min până la 15 000 rot/min înainte de reductor; 50 mA până la 300 mA la motoarele mici" },
        why: {
          en: "The no-load speed is the top of the speed-torque line. Under load the speed falls, so the useful speed is often 70 % to 80 % of n_0.",
          ro: "Turația la mers în gol este punctul de pornire al caracteristicii turație-cuplu. Sub sarcină turația scade, astfel că turația utilă este adesea 70 % până la 80 % din n_0.",
        },
      },
      {
        name: { en: "Stall current and stall torque", ro: "Curentul și cuplul de blocare" },
        sym: "I_S, M_H",
        typical: { en: "5 to 10 times the rated current; for example 1.6 A and 0.2 N·m on a 6 V micro gearmotor", ro: "De 5 până la 10 ori curentul nominal; de exemplu 1,6 A și 0,2 N·m la un micromotoreductor de 6 V" },
        why: {
          en: "The motor draws the stall current at every start and when blocked. The driver, the supply and the fuse must handle it, or limit it.",
          ro: "Motorul consumă curentul de blocare la fiecare pornire și ori de câte ori este blocat. Driverul, sursa de alimentare și siguranța trebuie fie să suporte acest curent, fie să îl limiteze.",
        },
      },
      {
        name: { en: "Rated point (maximum efficiency)", ro: "Punctul de funcționare nominal (randament maxim)" },
        typical: { en: "About 10 % to 25 % of stall torque, efficiency 50 % to 70 % for small brushed motors", ro: "Circa 10 % până la 25 % din cuplul de blocare, cu randament de 50 % până la 70 % la motoarele mici cu perii" },
        why: {
          en: "Above about a third of stall torque the motor heats fast, because the copper loss grows with I². Choose a motor so the normal load sits near this point.",
          ro: "Peste circa o treime din cuplul de blocare, motorul se încălzește repede, deoarece pierderile în cupru cresc proporțional cu I². Motorul se alege astfel încât sarcina obișnuită să fie apropiată de acest punct.",
        },
      },
      {
        name: { en: "Terminal resistance and motor constants", ro: "Rezistența la borne și constantele motorului" },
        sym: "R, k_t, k_v",
        typical: { en: "R from 0.5 Ω to 20 Ω; k_t in mN·m/A, k_v in rpm/V, with k_t × k_v ≈ 9549 in these units", ro: "R între 0,5 Ω și 20 Ω; constanta de cuplu k_t în mN·m/A, constanta de turație k_v în rot/min/V, cu k_t × k_v ≈ 9549 în aceste unități" },
        why: {
          en: "Stall current is U / R. k_t gives the current for a torque: at 10 mN·m/A, 50 mN·m needs 5 A. A motor with a higher k_t gives the same torque with less current but runs slower.",
          ro: "Curentul de blocare este U / R. Constanta k_t leagă cuplul de curent: la 10 mN·m/A, un cuplu de 50 mN·m necesită 5 A. Un motor cu k_t mai mare dă același cuplu cu un curent mai mic, dar are turația mai mică.",
        },
      },
      {
        name: { en: "Gear ratio and gearbox efficiency", ro: "Raportul de reducere și randamentul reductorului" },
        sym: "i, η",
        typical: { en: "10:1 to 1000:1; spur gearbox 60 % to 90 %, worm gearbox 30 % to 60 %", ro: "10:1 până la 1000:1; reductor cu roți dințate cilindrice 60 % până la 90 %, reductor melcat 30 % până la 60 %" },
        why: {
          en: "Speed divides by i and torque multiplies by i × η. Many small gearboxes allow less than the stall torque at the output, so read the gearbox torque limit too.",
          ro: "Turația se împarte la i, iar cuplul se înmulțește cu i × η. Multe reductoare mici admit la ieșire un cuplu mai mic decât cuplul de blocare, de aceea trebuie verificată și limita de cuplu a reductorului.",
        },
      },
      {
        name: { en: "Motor type", ro: "Tipul motorului" },
        typical: { en: "Brushed DC, brushless DC (BLDC), stepper (1.8° per step), RC servo (pulse 1 ms to 2 ms)", ro: "De c.c. cu perii, de c.c. fără perii (BLDC), pas cu pas (1,8° pe pas), servomotor RC (impulsuri de 1 ms până la 2 ms)" },
        why: {
          en: "Brushed runs from one transistor. BLDC lasts 10 times longer but needs a 3-phase driver. A stepper holds position without a sensor but draws current even when still.",
          ro: "Motorul cu perii poate fi comandat cu un singur tranzistor. Motorul BLDC are o durată de viață de 10 ori mai mare, dar necesită un driver trifazat. Motorul pas cu pas își menține poziția fără senzor, dar consumă curent și în repaus.",
        },
      },
      {
        name: { en: "Electrical noise and duty", ro: "Perturbațiile electrice și regimul de funcționare" },
        typical: { en: "Brush sparks up to hundreds of MHz; 100 nF ceramic across the terminals; S1 continuous or S2 short-time duty", ro: "Scânteile de la perii produc perturbații până la sute de MHz; condensator ceramic de 100 nF între borne; regim S1 (continuu) sau S2 (de scurtă durată)" },
        why: {
          en: "Brush noise resets microcontrollers and disturbs radios. Short-time motors, such as car window motors, overheat if run continuously.",
          ro: "Perturbațiile produse de perii pot reseta microcontrolerele și pot afecta recepția radio. Motoarele pentru regim de scurtă durată, cum sunt cele de la geamurile electrice auto, se supraîncălzesc dacă funcționează continuu.",
        },
      },
    ],
    choose: [
      {
        title: { en: "Compute the load torque and speed", ro: "Calculul cuplului și al turației sarcinii" },
        text: {
          en: "Torque = force × radius. Speed in rpm = v / (2π r) × 60. Add 30 % to 50 % to the torque for friction and acceleration.",
          ro: "Cuplul = forța × raza. Turația în rot/min = v / (2π r) × 60. Cuplului calculat i se adaugă 30 % până la 50 % pentru frecări și accelerare.",
        },
      },
      {
        title: { en: "Pick the motor type", ro: "Alegerea tipului de motor" },
        text: {
          en: "Simple speed: brushed DC. Position without sensors: stepper. An angle of 0° to 180°: RC servo. Long life or high speed: BLDC.",
          ro: "Pentru simpla reglare a turației se folosește un motor de c.c. cu perii. Pentru poziționare fără senzori, un motor pas cu pas. Pentru un unghi între 0° și 180°, un servomotor RC. Pentru durată de viață mare sau turații ridicate, un motor BLDC.",
        },
      },
      {
        title: { en: "Place the load at a third of stall torque or less", ro: "Încadrarea sarcinii sub o treime din cuplul de blocare" },
        text: {
          en: "Choose stall torque at least 3 times the load torque. The speed at that point is about two thirds of no-load speed, so no-load speed must be at least 1.5 times the speed you need.",
          ro: "Se alege un motor cu cuplul de blocare de cel puțin 3 ori mai mare decât cuplul sarcinii. În acest punct, turația este de circa două treimi din turația la mers în gol, deci turația la mers în gol trebuie să fie de cel puțin 1,5 ori turația necesară.",
        },
      },
      {
        title: { en: "Size the driver for the stall current", ro: "Dimensionarea driverului pentru curentul de blocare" },
        text: {
          en: "The driver peak rating must exceed the stall current, or the driver must limit the current. Its continuous rating must exceed the running current by 2 times.",
          ro: "Curentul de vârf admis de driver trebuie să depășească curentul de blocare, altfel driverul trebuie să limiteze curentul. Curentul continuu admis trebuie să fie de cel puțin 2 ori curentul de funcționare.",
        },
      },
      {
        title: { en: "Prefer MOSFET drivers at low voltage", ro: "Drivere cu MOSFET la tensiuni mici" },
        text: {
          en: "A bipolar L298N drops about 2 V to 4 V at 1 A, a large share of a 6 V supply. A MOSFET driver such as the TB6612FNG drops about 0.5 V at 1 A.",
          ro: "Driverul bipolar L298N are o cădere de tensiune de circa 2 V până la 4 V la 1 A, o parte importantă dintr-o alimentare de 6 V. Un driver cu MOSFET, de exemplu TB6612FNG, are la 1 A o cădere de numai circa 0,5 V.",
        },
      },
      {
        title: { en: "Suppress the noise and decouple the supply", ro: "Antiparazitarea motorului și decuplarea alimentării" },
        text: {
          en: "Solder a 100 nF ceramic capacitor across the brush terminals, and put 100 µF or more next to the driver. Run the motor wires as a twisted pair.",
          ro: "Un condensator ceramic de 100 nF se lipește direct pe bornele motorului, iar lângă driver se montează un condensator de 100 µF sau mai mare. Conductoarele motorului se răsucesc între ele.",
        },
      },
    ],
    example: {
      title: { en: "Motor and driver for a small two-wheel robot", ro: "Motorul și driverul pentru un robot mic cu două roți" },
      given: [
        { en: "Robot mass 1 kg, two driven wheels of 30 mm radius", ro: "Masa robotului: 1 kg; două roți motoare cu raza de 30 mm" },
        { en: "Climb a 10° slope at 0.3 m/s, accelerate at 0.5 m/s²", ro: "Urcă o pantă de 10° cu 0,3 m/s și accelerează cu 0,5 m/s²" },
        { en: "Supply 6 V from four AA cells", ro: "Alimentare la 6 V din patru elemente AA" },
        { en: "Rolling resistance about 0.2 N", ro: "Rezistența la rulare: circa 0,2 N" },
      ],
      steps: [
        {
          en: "Force: slope 1 × 9.81 × sin 10° = 1.70 N, plus rolling 0.2 N, plus acceleration 1 × 0.5 = 0.5 N. Total 2.4 N, so 1.2 N per wheel.",
          ro: "Forța necesară: pe pantă 1 × 9,81 × sin 10° = 1,70 N, la care se adaugă 0,2 N pentru rulare și 1 × 0,5 = 0,5 N pentru accelerare. În total 2,4 N, adică 1,2 N pe roată.",
        },
        {
          en: "Torque per wheel: 1.2 N × 0.03 m = 0.036 N·m. Speed: 0.3 / (2π × 0.03) × 60 = 95 rpm.",
          ro: "Cuplul pe roată: 1,2 N × 0,03 m = 0,036 N·m. Turația: 0,3 / (2π × 0,03) × 60 = 95 rot/min.",
        },
        {
          en: "With the load at a third of stall: stall torque at least 0.11 N·m and no-load speed at least 1.5 × 95 = 143 rpm.",
          ro: "Pentru ca sarcina să fie la o treime din cuplul de blocare, motorul trebuie să aibă un cuplu de blocare de cel puțin 0,11 N·m și o turație la mers în gol de cel puțin 1,5 × 95 = 143 rot/min.",
        },
        {
          en: "A 6 V micro metal gearmotor 100:1, high-power version: about 320 rpm and 0.22 N·m stall, about 1.6 A stall. The load is 0.036 / 0.22 = 16 % of stall: it runs cool.",
          ro: "Se alege un micromotoreductor metalic de 6 V, 100:1, în varianta de putere mare: circa 320 rot/min, cuplu de blocare de 0,22 N·m și curent de blocare de circa 1,6 A. Sarcina reprezintă 0,036 / 0,22 = 16 % din cuplul de blocare, deci motorul se încălzește puțin.",
        },
        {
          en: "Running current about 0.16 × 1.6 = 0.26 A plus the no-load current, about 0.35 A. At full voltage the speed is about 320 × 0.84 = 270 rpm. The load always costs about 50 rpm, so PWM at about 45 % gives 320 × 0.45 − 50 ≈ 95 rpm.",
          ro: "Curentul de funcționare este de circa 0,16 × 1,6 = 0,26 A, plus curentul la mers în gol, în total circa 0,35 A. La tensiunea maximă, turația este de circa 320 × 0,84 = 270 rot/min. Sarcina reduce turația cu aproximativ 50 rot/min indiferent de tensiune, deci un factor de umplere PWM de circa 45 % dă 320 × 0,45 − 50 ≈ 95 rot/min.",
        },
        {
          en: "Driver: two motors, 1.6 A stall each. TB6612FNG gives 1.2 A continuous and 3.2 A peak per channel, so starts are fine. A stall longer than a second must be stopped in software.",
          ro: "Driverul: două motoare, fiecare cu 1,6 A la blocare. TB6612FNG furnizează pe fiecare canal 1,2 A în regim continuu și 3,2 A de vârf, deci pornirile nu pun probleme. O blocare care durează mai mult de o secundă trebuie întreruptă din program.",
        },
        {
          en: "Compare: an L298N would drop about 2 V at this current, leaving 4 V for the motors and losing a third of the speed and the stall torque.",
          ro: "Pentru comparație, un L298N ar avea la acest curent o cădere de circa 2 V, iar motoarelor le-ar rămâne doar 4 V; s-ar pierde astfel o treime din turație și din cuplul de blocare.",
        },
      ],
      result: {
        en: "Two 6 V, 100:1 high-power micro metal gearmotors with 100 nF across each, driven by one TB6612FNG with PWM at 20 kHz. Each wheel runs at 16 % of stall torque and takes about 0.35 A.",
        ro: "Două micromotoreductoare metalice de 6 V, 100:1, de putere mare, fiecare cu un condensator de 100 nF între borne, comandate de un singur TB6612FNG cu PWM la 20 kHz. Fiecare roată lucrează la 16 % din cuplul de blocare și consumă circa 0,35 A.",
      },
    },
    parts: [
      {
        part: "Mabuchi FA-130",
        kind: { en: "Small brushed DC motor, 130 size", ro: "Motor mic de c.c. cu perii, mărimea 130" },
        specs: { en: "1.5 V to 3 V, several thousand rpm, stall current around 2 A", ro: "1,5 V până la 3 V, câteva mii de rot/min, curent de blocare în jur de 2 A" },
        use: { en: "Toys, kits, small fans", ro: "Jucării, kituri, ventilatoare mici" },
      },
      {
        part: "Pololu micro metal gearmotor (N20 size)",
        kind: { en: "Brushed motor with spur gearbox, 12 mm × 10 mm", ro: "Motor cu perii și reductor cu roți dințate cilindrice, 12 mm × 10 mm" },
        specs: { en: "6 V or 12 V, ratios 5:1 to 1000:1, stall up to about 1.6 A on high-power 6 V versions", ro: "6 V sau 12 V, rapoarte de reducere de la 5:1 la 1000:1, curent de blocare de până la circa 1,6 A la variantele de 6 V de putere mare" },
        use: { en: "Small robots, line followers, locks", ro: "Roboți mici, roboți care urmăresc o linie, încuietori" },
      },
      {
        part: "TT gear motor",
        kind: { en: "Yellow plastic gearmotor, 1:48", ro: "Motoreductor galben din plastic, 1:48" },
        specs: { en: "3 V to 6 V, about 200 rpm at 6 V, plastic gears", ro: "3 V până la 6 V, circa 200 rot/min la 6 V, roți dințate din plastic" },
        use: { en: "Hobby robot chassis kits", ro: "Kituri de șasiu pentru roboți de amator" },
      },
      {
        part: "17HS4401 (NEMA 17)",
        kind: { en: "Bipolar stepper, 42 mm, 200 steps per turn", ro: "Motor pas cu pas bipolar, 42 mm, 200 de pași pe rotație" },
        specs: { en: "1.7 A per phase, about 1.5 Ω, about 0.4 N·m holding torque", ro: "1,7 A pe fază, circa 1,5 Ω, cuplu de menținere de circa 0,4 N·m" },
        use: { en: "3D printers and CNC axes, with an A4988 or TMC2209 driver", ro: "Axele imprimantelor 3D și ale mașinilor CNC, cu driver A4988 sau TMC2209" },
      },
      {
        part: "TowerPro SG90",
        kind: { en: "Micro RC servo, 9 g, plastic gears", ro: "Microservomotor RC, 9 g, roți dințate din plastic" },
        specs: { en: "4.8 V to 6 V, about 0.18 N·m (1.8 kg·cm), about 180° travel, peaks of several hundred mA", ro: "4,8 V până la 6 V, circa 0,18 N·m (1,8 kg·cm), cursă unghiulară de circa 180°, vârfuri de curent de câteva sute de mA" },
        use: { en: "Light arms, pointers, flaps", ro: "Brațe ușoare, indicatoare, clapete" },
      },
      {
        part: "TB6612FNG, DRV8833",
        kind: { en: "Dual H-bridge MOSFET drivers", ro: "Drivere cu două punți H cu MOSFET" },
        specs: { en: "TB6612FNG: up to 13.5 V, 1.2 A continuous, 3.2 A peak. DRV8833: 2.7 V to 10.8 V, 1.5 A rms, 2 A peak", ro: "TB6612FNG: până la 13,5 V, 1,2 A continuu, 3,2 A de vârf. DRV8833: 2,7 V până la 10,8 V, 1,5 A ef., 2 A de vârf" },
        use: { en: "Two small brushed motors or one bipolar stepper from 3.3 V or 5 V logic", ro: "Comanda a două motoare mici cu perii sau a unui motor pas cu pas bipolar, de la niveluri logice de 3,3 V sau 5 V" },
      },
    ],
    mistakes: [
      {
        wrong: { en: "Sizing the driver for the running current", ro: "Dimensionarea driverului după curentul de funcționare" },
        right: { en: "At every start the motor draws its stall current, 5 to 10 times more. Size the driver peak rating, the supply and the fuse for it.", ro: "La fiecare pornire, motorul consumă curentul de blocare, de 5 până la 10 ori mai mare. Curentul de vârf al driverului, sursa de alimentare și siguranța se dimensionează pentru acest curent." },
      },
      {
        wrong: { en: "Powering the motor from the Arduino 5 V pin", ro: "Alimentarea motorului de la pinul de 5 V al plăcii Arduino" },
        right: { en: "The start current pulls the 5 V rail down and resets the board. Give the motor its own supply and join only the grounds.", ro: "Curentul de pornire coboară tensiunea de 5 V și resetează placa. Motorul se alimentează de la o sursă separată, iar cele două circuite au în comun numai masa." },
      },
      {
        wrong: { en: "Leaving out the 100 nF capacitor and the flyback path", ro: "Omiterea condensatorului de 100 nF și a căii de descărcare a curentului prin bobinaj" },
        right: { en: "Brush sparks and switch-off spikes reset chips and kill transistors. Put 100 nF across the brushes and use a driver with diodes or a flyback diode.", ro: "Scânteile de la perii și supratensiunile de la deconectare resetează circuitele integrate și distrug tranzistoarele. Între bornele motorului se montează 100 nF și se folosește un driver cu diode de protecție sau o diodă de descărcare." },
      },
      {
        wrong: { en: "Running a stepper driver without setting its current limit", ro: "Folosirea unui driver de motor pas cu pas fără reglarea limitei de curent" },
        right: { en: "A 1.5 Ω stepper on 12 V would take 8 A. Set the driver to the rated 1.7 A or a little less, with its potentiometer or register.", ro: "Un motor pas cu pas de 1,5 Ω alimentat la 12 V ar consuma 8 A. Driverul se reglează, din potențiometru sau din registru, la curentul nominal de 1,7 A sau puțin sub această valoare." },
      },
    ],
    lessons: [
      { slug: "relays-motors-speakers", section: "The DC motor" },
      { slug: "relays-motors-speakers", section: "Inside the DC motor" },
      { slug: "relays-motors-speakers", section: "Speed control with PWM" },
      { slug: "mcu-peripherals", section: "PWM" },
      { slug: "mos-transistor", section: "The MOSFET as a switch" },
      { slug: "rl-circuit", section: "Switching off and the flyback diode" },
    ],
  },
};
