import type { ExampleInfoSet } from "./types";

// Transistor stages: the DC operating point, as a course computes it (IB, IC, VCE). The numbers are the board's.

const info: ExampleInfoSet = {
  "bjt-fixed-bias": {
    en: {
      what: "The simplest way to bias an NPN transistor: one resistor from the supply to the base. It is the first operating-point exercise in every course.",
      how: [
        "R1 takes the base current from V1: IB = (VCC − VBE) / RB = (12 − 0.68) V / 470 kΩ ≈ 24.1 µA.",
        "In the active region the collector current is β times larger: IC = 100 × 24.1 µA ≈ 2.41 mA.",
        "IC flows from the + terminal of V1 through R2, the collector and the emitter of Q1, back to the − terminal.",
        "R2 drops 2.2 kΩ × 2.41 mA ≈ 5.3 V, so VCE ≈ 12 − 5.3 ≈ 6.7 V: more than 0.2 V, so Q1 is in the active region.",
      ],
      parts: [
        { name: "V1", role: "12 V battery: the supply VCC." },
        { name: "R1", role: "470 kΩ base resistor RB: sets the base current." },
        { name: "A1", role: "Ammeter in the base: reads IB, about 24 µA." },
        { name: "R2", role: "2.2 kΩ collector resistor RC: turns IC into a voltage drop." },
        { name: "A2", role: "Ammeter in the collector: reads IC, about 2.4 mA." },
        { name: "Q1", role: "NPN transistor with β = 100." },
      ],
      try: [
        "Select Q1, open Solve and choose Thévenin: the steps write the base–emitter loop and give IB, IC and VCE.",
        "Set β of Q1 to 200: IC doubles to about 4.8 mA and VCE falls to about 1.4 V. This bias depends on β.",
        "Set R1 to 100 kΩ: IB × β would ask for 11 mA, more than R2 allows, so Q1 saturates (VCE ≈ 0.1 V).",
      ],
      key: "IB = (VCC − VBE) / RB ≈ 24 µA, IC = β·IB ≈ 2.4 mA, VCE = VCC − RC·IC ≈ 6.7 V",
    },
    ro: {
      what: "Cea mai simplă polarizare a unui tranzistor NPN: un singur rezistor de la alimentare la bază. Este primul exercițiu de punct static din orice curs.",
      how: [
        "R1 ia curentul de bază de la V1: IB = (VCC − VBE) / RB = (12 − 0,68) V / 470 kΩ ≈ 24,1 µA.",
        "În regim activ normal curentul de colector este de β ori mai mare: IC = 100 × 24,1 µA ≈ 2,41 mA.",
        "IC pleacă de la borna + a lui V1, trece prin R2, colectorul și emitorul lui Q1 și revine la borna −.",
        "Pe R2 cad 2,2 kΩ × 2,41 mA ≈ 5,3 V, deci VCE ≈ 12 − 5,3 ≈ 6,7 V: peste 0,2 V, deci Q1 este în RAN.",
      ],
      parts: [
        { name: "V1", role: "Baterie de 12 V: alimentarea VCC." },
        { name: "R1", role: "Rezistorul de bază RB de 470 kΩ: stabilește curentul de bază." },
        { name: "A1", role: "Ampermetru în bază: arată IB, circa 24 µA." },
        { name: "R2", role: "Rezistorul de colector RC de 2,2 kΩ: transformă IC într-o cădere de tensiune." },
        { name: "A2", role: "Ampermetru în colector: arată IC, circa 2,4 mA." },
        { name: "Q1", role: "Tranzistor NPN cu β = 100." },
      ],
      try: [
        "Selectează Q1, deschide Rezolvă și alege Thévenin: pașii scriu ochiul bază–emitor și dau IB, IC și VCE.",
        "Pune β lui Q1 la 200: IC se dublează la circa 4,8 mA, iar VCE scade la circa 1,4 V. Această polarizare depinde de β.",
        "Pune R1 la 100 kΩ: IB × β ar cere 11 mA, mai mult decât permite R2, deci Q1 se saturează (VCE ≈ 0,1 V).",
      ],
      key: "IB = (VCC − VBE) / RB ≈ 24 µA, IC = β·IB ≈ 2,4 mA, VCE = VCC − RC·IC ≈ 6,7 V",
    },
  },

  "bjt-divider-bias": {
    en: {
      what: "The bias used in most amplifier stages: a voltage divider fixes the base voltage and a resistor in the emitter fixes the current. IC hardly depends on β.",
      how: [
        "R1 and R2 divide VCC: seen from the base they are VBB = 12 V × 10/57 ≈ 2.1 V behind RB = R1 ∥ R2 ≈ 8.25 kΩ (Thévenin).",
        "The base–emitter loop: VBB = RB·IB + VBE + (β + 1)·RE·IB, so IB = (2.1 − 0.66) V / (8.25 kΩ + 101 × 1 kΩ) ≈ 13.2 µA.",
        "IC = β·IB ≈ 1.32 mA. The emitter sits at VE = RE·IE ≈ 1.33 V, about VBB − 0.7 V.",
        "R3 drops 4.7 kΩ × 1.32 mA ≈ 6.2 V, so VC ≈ 5.8 V and VCE ≈ 4.5 V: the active region.",
      ],
      parts: [
        { name: "V1", role: "12 V battery: the supply VCC." },
        { name: "R1", role: "47 kΩ: the upper resistor of the base divider." },
        { name: "R2", role: "10 kΩ: the lower resistor of the base divider." },
        { name: "R3", role: "4.7 kΩ collector resistor RC." },
        { name: "R4", role: "1 kΩ emitter resistor RE: sets the current and stabilises it." },
        { name: "Q1", role: "NPN transistor with β = 100." },
      ],
      try: [
        "Select Q1, open Solve, Thévenin: the steps find VBB and RB of the divider, then IB, IC and VCE.",
        "Set β of Q1 to 300: IC rises only from 1.32 to about 1.40 mA. Compare with the fixed-bias example, where IC grows in proportion to β until Q1 saturates.",
        "Choose Node potentials: the same IB comes from the nodal equations with the transistor model.",
      ],
      key: "IC ≈ (VBB − VBE) / RE ≈ (2.1 − 0.7) V / 1 kΩ ≈ 1.4 mA (1.32 mA with the RB·IB drop), almost independent of β",
    },
    ro: {
      what: "Polarizarea folosită în majoritatea etajelor de amplificare: un divizor fixează tensiunea bazei, iar un rezistor în emitor fixează curentul. IC aproape nu depinde de β.",
      how: [
        "R1 și R2 împart VCC: văzute din bază sunt VBB = 12 V × 10/57 ≈ 2,1 V în serie cu RB = R1 ∥ R2 ≈ 8,25 kΩ (Thévenin).",
        "Ochiul bază–emitor: VBB = RB·IB + VBE + (β + 1)·RE·IB, deci IB = (2,1 − 0,66) V / (8,25 kΩ + 101 × 1 kΩ) ≈ 13,2 µA.",
        "IC = β·IB ≈ 1,32 mA. Emitorul stă la VE = RE·IE ≈ 1,33 V, cam VBB − 0,7 V.",
        "Pe R3 cad 4,7 kΩ × 1,32 mA ≈ 6,2 V, deci VC ≈ 5,8 V și VCE ≈ 4,5 V: regim activ normal.",
      ],
      parts: [
        { name: "V1", role: "Baterie de 12 V: alimentarea VCC." },
        { name: "R1", role: "47 kΩ: rezistorul de sus al divizorului din bază." },
        { name: "R2", role: "10 kΩ: rezistorul de jos al divizorului din bază." },
        { name: "R3", role: "Rezistorul de colector RC de 4,7 kΩ." },
        { name: "R4", role: "Rezistorul de emitor RE de 1 kΩ: stabilește curentul și îl stabilizează." },
        { name: "Q1", role: "Tranzistor NPN cu β = 100." },
      ],
      try: [
        "Selectează Q1, deschide Rezolvă, Thévenin: pașii află VBB și RB ale divizorului, apoi IB, IC și VCE.",
        "Pune β lui Q1 la 300: IC crește doar de la 1,32 la circa 1,40 mA. Compară cu polarizarea fixă, unde IC crește proporțional cu β până când Q1 se saturează.",
        "Alege Potențiale la noduri: același IB rezultă din ecuațiile nodurilor cu modelul tranzistorului.",
      ],
      key: "IC ≈ (VBB − VBE) / RE ≈ (2,1 − 0,7) V / 1 kΩ ≈ 1,4 mA (1,32 mA cu căderea RB·IB), aproape independent de β",
    },
  },

  "bjt-emitter-follower": {
    en: {
      what: "A common-collector stage, the emitter follower: the emitter stays about 0.7 V below the base and can drive a much larger current than the base takes.",
      how: [
        "The collector goes straight to VCC; the output is the emitter, across R2.",
        "The base loop: VCC = RB·IB + VBE + (β + 1)·RE·IB, so IB = (12 − 0.7) V / (100 kΩ + 101 × 1 kΩ) ≈ 56 µA.",
        "The emitter current is (β + 1)·IB ≈ 5.7 mA; it flows from V1 through the collector and the emitter of Q1 and R2 back to V1.",
        "VE = RE·IE ≈ 5.7 V, which VM1 shows. VCE = 12 − 5.7 ≈ 6.3 V.",
      ],
      parts: [
        { name: "V1", role: "12 V battery: the supply VCC." },
        { name: "R1", role: "100 kΩ base resistor RB." },
        { name: "Q1", role: "NPN transistor with β = 100, collector at VCC." },
        { name: "R2", role: "1 kΩ emitter resistor RE: the load of the follower." },
        { name: "VM1", role: "Voltmeter across R2: the emitter voltage VE." },
      ],
      try: [
        "Select Q1, open Solve, Thévenin: RE appears in the base loop multiplied by β + 1 = 101.",
        "Set R2 to 2 kΩ: IB falls to about 37 µA, because the base sees RE × (β + 1) ≈ 202 kΩ. IE falls to about 3.8 mA and VE rises to about 7.6 V.",
      ],
      key: "IB = (VCC − VBE) / (RB + (β + 1)·RE) ≈ 56 µA, VE ≈ 5.7 V",
    },
    ro: {
      what: "Un etaj cu colector comun, repetorul pe emitor: emitorul rămâne cu circa 0,7 V sub bază și poate da un curent mult mai mare decât cel luat de bază.",
      how: [
        "Colectorul merge direct la VCC; ieșirea este emitorul, pe R2.",
        "Ochiul bazei: VCC = RB·IB + VBE + (β + 1)·RE·IB, deci IB = (12 − 0,7) V / (100 kΩ + 101 × 1 kΩ) ≈ 56 µA.",
        "Curentul de emitor este (β + 1)·IB ≈ 5,7 mA; pleacă de la V1, trece prin colectorul și emitorul lui Q1 și prin R2 și revine la V1.",
        "VE = RE·IE ≈ 5,7 V, cât arată VM1. VCE = 12 − 5,7 ≈ 6,3 V.",
      ],
      parts: [
        { name: "V1", role: "Baterie de 12 V: alimentarea VCC." },
        { name: "R1", role: "Rezistorul de bază RB de 100 kΩ." },
        { name: "Q1", role: "Tranzistor NPN cu β = 100, cu colectorul la VCC." },
        { name: "R2", role: "Rezistorul de emitor RE de 1 kΩ: sarcina repetorului." },
        { name: "VM1", role: "Voltmetru pe R2: tensiunea emitorului VE." },
      ],
      try: [
        "Selectează Q1, deschide Rezolvă, Thévenin: RE apare în ochiul bazei înmulțit cu β + 1 = 101.",
        "Pune R2 la 2 kΩ: IB scade la circa 37 µA, pentru că baza vede RE × (β + 1) ≈ 202 kΩ. IE scade la circa 3,8 mA, iar VE crește la circa 7,6 V.",
      ],
      key: "IB = (VCC − VBE) / (RB + (β + 1)·RE) ≈ 56 µA, VE ≈ 5,7 V",
    },
  },

  "bjt-collector-feedback": {
    en: {
      what: "Collector-feedback bias: the base resistor is fed from the collector, not from VCC. If IC grows, VC falls and pulls IB down: negative feedback that steadies the operating point.",
      how: [
        "R1 carries IC + IB = (β + 1)·IB from VCC to the collector.",
        "R2 carries IB from the collector to the base.",
        "The loop VCC → R1 → R2 → base → emitter: VCC = (β + 1)·IB·RC + IB·RB + VBE, so IB = (12 − 0.68) V / (220 kΩ + 101 × 2.2 kΩ) ≈ 25.6 µA.",
        "IC = β·IB ≈ 2.56 mA and VCE = VCC − RC·(β + 1)·IB ≈ 6.3 V: the active region.",
      ],
      parts: [
        { name: "V1", role: "12 V battery: the supply VCC." },
        { name: "R1", role: "2.2 kΩ collector resistor RC." },
        { name: "R2", role: "220 kΩ feedback resistor RB, from the collector to the base." },
        { name: "Q1", role: "NPN transistor with β = 100." },
      ],
      try: [
        "Select Q1, open Solve: Thévenin at the base does not apply here because R2 ties the base to the collector. Node potentials solves it with the transistor model.",
        "Set β of Q1 to 200: IC rises only from 2.56 to about 3.4 mA, not double.",
      ],
      key: "IB = (VCC − VBE) / (RB + (β + 1)·RC) ≈ 25.6 µA, IC ≈ 2.56 mA",
    },
    ro: {
      what: "Polarizare cu reacție din colector: rezistorul de bază ia curent din colector, nu de la VCC. Dacă IC crește, VC scade și trage IB în jos: o reacție negativă care stabilizează punctul static.",
      how: [
        "Prin R1 trece IC + IB = (β + 1)·IB, de la VCC la colector.",
        "Prin R2 trece IB, de la colector la bază.",
        "Ochiul VCC → R1 → R2 → bază → emitor: VCC = (β + 1)·IB·RC + IB·RB + VBE, deci IB = (12 − 0,68) V / (220 kΩ + 101 × 2,2 kΩ) ≈ 25,6 µA.",
        "IC = β·IB ≈ 2,56 mA și VCE = VCC − RC·(β + 1)·IB ≈ 6,3 V: regim activ normal.",
      ],
      parts: [
        { name: "V1", role: "Baterie de 12 V: alimentarea VCC." },
        { name: "R1", role: "Rezistorul de colector RC de 2,2 kΩ." },
        { name: "R2", role: "Rezistorul de reacție RB de 220 kΩ, de la colector la bază." },
        { name: "Q1", role: "Tranzistor NPN cu β = 100." },
      ],
      try: [
        "Selectează Q1, deschide Rezolvă: Thévenin în bază nu se aplică aici, pentru că R2 leagă baza de colector. Potențialele la noduri îl rezolvă cu modelul tranzistorului.",
        "Pune β lui Q1 la 200: IC crește doar de la 2,56 la circa 3,4 mA, nu se dublează.",
      ],
      key: "IB = (VCC − VBE) / (RB + (β + 1)·RC) ≈ 25,6 µA, IC ≈ 2,56 mA",
    },
  },

  "current-mirror": {
    en: {
      what: "A current mirror: Q1, connected as a diode, sets a base–emitter voltage; Q2 gets the same voltage and copies Q1's current into its own collector. Integrated circuits use it everywhere to set bias currents.",
      how: [
        "R1 sets the reference current: Iref = (VCC − VBE) / R1 = (12 − 0.66) V / 10 kΩ ≈ 1.13 mA.",
        "The collector of Q1 is joined to its base, so Q1 takes the VBE that carries Iref.",
        "Q2 has the same VBE, so it carries the same collector current. The node splits Iref into IC + 2·IB, so IC = Iref·β/(β + 2) ≈ 1.11 mA.",
        "This current flows from V1 through R2, A1, the collector and the emitter of Q2, back to V1. A1 shows it.",
      ],
      parts: [
        { name: "V1", role: "12 V battery: the supply VCC." },
        { name: "R1", role: "10 kΩ: sets the reference current Iref." },
        { name: "Q1", role: "NPN connected as a diode (collector to base): it turns Iref into VBE." },
        { name: "R2", role: "4.7 kΩ: the load that receives the copied current." },
        { name: "A1", role: "Ammeter: reads the output current, about 1.11 mA." },
        { name: "Q2", role: "NPN with the same VBE as Q1: the output of the mirror." },
      ],
      try: [
        "Select Q2, open Solve, Thévenin: the steps give Iref and then IC = Iref·β/(β + 2).",
        "Set R2 to 1 kΩ, then 8.2 kΩ: A1 stays at about 1.11 mA while VCE of Q2 changes. The load does not set the current.",
        "Set R2 to 15 kΩ: Q2 runs out of voltage (saturates) and the current falls below 1.11 mA.",
      ],
      key: "IC2 = Iref·β/(β + 2) ≈ 1.11 mA, with Iref = (VCC − VBE) / R1 ≈ 1.13 mA",
    },
    ro: {
      what: "O oglindă de curent: Q1, conectat ca diodă, stabilește o tensiune bază–emitor; Q2 primește aceeași tensiune și copiază curentul lui Q1 în colectorul său. Circuitele integrate o folosesc peste tot ca să fixeze curenții de polarizare.",
      how: [
        "R1 stabilește curentul de referință: Iref = (VCC − VBE) / R1 = (12 − 0,66) V / 10 kΩ ≈ 1,13 mA.",
        "Colectorul lui Q1 este legat la baza lui, deci Q1 ia tensiunea VBE care corespunde lui Iref.",
        "Q2 are aceeași VBE, deci are același curent de colector. Nodul împarte Iref în IC + 2·IB, deci IC = Iref·β/(β + 2) ≈ 1,11 mA.",
        "Acest curent pleacă de la V1, trece prin R2, A1, colectorul și emitorul lui Q2 și revine la V1. A1 îl arată.",
      ],
      parts: [
        { name: "V1", role: "Baterie de 12 V: alimentarea VCC." },
        { name: "R1", role: "10 kΩ: stabilește curentul de referință Iref." },
        { name: "Q1", role: "NPN conectat ca diodă (colectorul la bază): transformă Iref în VBE." },
        { name: "R2", role: "4,7 kΩ: sarcina care primește curentul copiat." },
        { name: "A1", role: "Ampermetru: arată curentul de ieșire, circa 1,11 mA." },
        { name: "Q2", role: "NPN cu aceeași VBE ca Q1: ieșirea oglinzii." },
      ],
      try: [
        "Selectează Q2, deschide Rezolvă, Thévenin: pașii dau Iref, apoi IC = Iref·β/(β + 2).",
        "Pune R2 la 1 kΩ, apoi la 8,2 kΩ: A1 rămâne la circa 1,11 mA, iar VCE a lui Q2 se schimbă. Sarcina nu stabilește curentul.",
        "Pune R2 la 15 kΩ: lui Q2 nu-i mai ajunge tensiunea (se saturează) și curentul scade sub 1,11 mA.",
      ],
      key: "IC2 = Iref·β/(β + 2) ≈ 1,11 mA, cu Iref = (VCC − VBE) / R1 ≈ 1,13 mA",
    },
  },

  "bjt-current-source": {
    en: {
      what: "A constant-current source for an LED: two diodes hold the base at about 1.3 V, so the emitter resistor sees a fixed voltage and the LED current stays the same whatever the supply.",
      how: [
        "R1 feeds D1 and D2, which hold the base at about 2 × 0.66 ≈ 1.32 V.",
        "The emitter is one VBE lower: VE ≈ 1.32 − 0.71 ≈ 0.61 V.",
        "R2 then carries IE = VE / R2 ≈ 0.61 V / 68 Ω ≈ 9 mA, and IC ≈ IE ≈ 8.9 mA.",
        "That current flows from V1 through A1, the LED D3, the collector and the emitter of Q1 and R2, back to V1.",
      ],
      parts: [
        { name: "V1", role: "12 V battery: the supply." },
        { name: "R1", role: "4.7 kΩ: feeds the two base diodes, about 2.2 mA." },
        { name: "D1", role: "Diode: with D2 it holds the base at about 1.3 V." },
        { name: "D2", role: "Diode: the second of the reference pair." },
        { name: "A1", role: "Ammeter: reads the LED current, about 8.9 mA." },
        { name: "D3", role: "Red LED: the load fed with a constant current." },
        { name: "Q1", role: "NPN transistor: holds its emitter at VB − VBE." },
        { name: "R2", role: "68 Ω emitter resistor: sets the current." },
      ],
      try: [
        "Set V1 to 9 V, then 15 V: the LED current hardly moves from about 9 mA.",
        "Set R2 to 33 Ω: the current roughly doubles, to about 18 mA. R2 is the current-setting resistor.",
        "Select Q1, open Solve, Thévenin: RB is the small dynamic resistance of the diodes, a few tens of ohms.",
      ],
      key: "I ≈ (2·VD − VBE) / R2 ≈ 0.61 V / 68 Ω ≈ 9 mA",
    },
    ro: {
      what: "O sursă de curent constant pentru un LED: două diode țin baza la circa 1,3 V, deci rezistorul din emitor vede o tensiune fixă, iar curentul prin LED rămâne același oricare ar fi alimentarea.",
      how: [
        "R1 alimentează D1 și D2, care țin baza la circa 2 × 0,66 ≈ 1,32 V.",
        "Emitorul este cu o VBE mai jos: VE ≈ 1,32 − 0,71 ≈ 0,61 V.",
        "Prin R2 trece atunci IE = VE / R2 ≈ 0,61 V / 68 Ω ≈ 9 mA, iar IC ≈ IE ≈ 8,9 mA.",
        "Acest curent pleacă de la V1, trece prin A1, LED-ul D3, colectorul și emitorul lui Q1 și prin R2 și revine la V1.",
      ],
      parts: [
        { name: "V1", role: "Baterie de 12 V: alimentarea." },
        { name: "R1", role: "4,7 kΩ: alimentează cele două diode din bază, circa 2,2 mA." },
        { name: "D1", role: "Diodă: împreună cu D2 ține baza la circa 1,3 V." },
        { name: "D2", role: "Diodă: a doua din perechea de referință." },
        { name: "A1", role: "Ampermetru: arată curentul prin LED, circa 8,9 mA." },
        { name: "D3", role: "LED roșu: sarcina alimentată cu curent constant." },
        { name: "Q1", role: "Tranzistor NPN: își ține emitorul la VB − VBE." },
        { name: "R2", role: "Rezistor de emitor de 68 Ω: stabilește curentul." },
      ],
      try: [
        "Pune V1 la 9 V, apoi la 15 V: curentul prin LED aproape nu se mișcă de la circa 9 mA.",
        "Pune R2 la 33 Ω: curentul se cam dublează, la circa 18 mA. R2 este rezistorul care fixează curentul.",
        "Selectează Q1, deschide Rezolvă, Thévenin: RB este rezistența dinamică mică a diodelor, câteva zeci de ohmi.",
      ],
      key: "I ≈ (2·VD − VBE) / R2 ≈ 0,61 V / 68 Ω ≈ 9 mA",
    },
  },

  "zener-pass-regulator": {
    en: {
      what: "A series voltage regulator: a Zener diode holds the base at 6.2 V and the transistor, as an emitter follower, gives the load that voltage minus VBE with a much larger current than the Zener could.",
      how: [
        "R1 feeds the Zener D1, which holds the base at about 6.2 V. The current through R1 is (12 − 6.2) V / 470 Ω ≈ 12.2 mA.",
        "The emitter follows the base 0.74 V lower: VOUT ≈ 6.22 − 0.74 ≈ 5.5 V, which VM1 shows.",
        "The load R2 takes 5.5 V / 220 Ω ≈ 25 mA. It flows from V1 through the collector and the emitter of Q1 and R2, back to V1.",
        "The base takes only IL / (β + 1) ≈ 0.25 mA of the 12.2 mA, so the Zener keeps about 12 mA and holds its voltage.",
      ],
      parts: [
        { name: "V1", role: "12 V battery: the unregulated input." },
        { name: "R1", role: "470 Ω: feeds the Zener and the base." },
        { name: "D1", role: "6.2 V Zener diode, cathode up: the reference voltage." },
        { name: "Q1", role: "NPN pass transistor: carries the load current." },
        { name: "R2", role: "220 Ω: the load." },
        { name: "VM1", role: "Voltmeter: the output voltage, about 5.5 V." },
      ],
      try: [
        "Set R2 to 100 Ω: the load current doubles to about 55 mA, but VM1 falls only by about 20 mV, to 5.46 V.",
        "Set V1 to 15 V: the output rises by only about 10 mV.",
        "Select Q1, open Solve, Thévenin: the base sees the Zener as VBB ≈ 6.2 V with RB of about 2 Ω.",
      ],
      key: "VOUT ≈ VZ − VBE ≈ 6.2 − 0.7 ≈ 5.5 V, IB = IL / (β + 1)",
    },
    ro: {
      what: "Un stabilizator de tensiune serie: o diodă Zener ține baza la 6,2 V, iar tranzistorul, ca repetor pe emitor, dă sarcinii această tensiune minus VBE, cu un curent mult mai mare decât ar putea da dioda Zener.",
      how: [
        "R1 alimentează dioda Zener D1, care ține baza la circa 6,2 V. Prin R1 trec (12 − 6,2) V / 470 Ω ≈ 12,2 mA.",
        "Emitorul urmărește baza cu 0,74 V mai jos: VOUT ≈ 6,22 − 0,74 ≈ 5,5 V, cât arată VM1.",
        "Sarcina R2 ia 5,5 V / 220 Ω ≈ 25 mA. Curentul pleacă de la V1, trece prin colectorul și emitorul lui Q1 și prin R2 și revine la V1.",
        "Baza ia doar IL / (β + 1) ≈ 0,25 mA din cei 12,2 mA, deci prin Zener rămân circa 12 mA și tensiunea ei se menține.",
      ],
      parts: [
        { name: "V1", role: "Baterie de 12 V: intrarea nestabilizată." },
        { name: "R1", role: "470 Ω: alimentează dioda Zener și baza." },
        { name: "D1", role: "Diodă Zener de 6,2 V, cu catodul în sus: tensiunea de referință." },
        { name: "Q1", role: "Tranzistor NPN regulator serie: duce curentul sarcinii." },
        { name: "R2", role: "220 Ω: sarcina." },
        { name: "VM1", role: "Voltmetru: tensiunea de ieșire, circa 5,5 V." },
      ],
      try: [
        "Pune R2 la 100 Ω: curentul de sarcină se dublează la circa 55 mA, dar VM1 scade doar cu circa 20 mV, la 5,46 V.",
        "Pune V1 la 15 V: ieșirea crește doar cu circa 10 mV.",
        "Selectează Q1, deschide Rezolvă, Thévenin: baza vede dioda Zener ca VBB ≈ 6,2 V cu RB de circa 2 Ω.",
      ],
      key: "VOUT ≈ VZ − VBE ≈ 6,2 − 0,7 ≈ 5,5 V, IB = IL / (β + 1)",
    },
  },

  "two-stage-ce-cc": {
    en: {
      what: "Two stages coupled directly, without a capacitor: a common-emitter stage with divider bias, followed by an emitter follower that takes its input from the first collector.",
      how: [
        "Stage 1 is the divider-bias stage: VBB ≈ 2.1 V, IC1 ≈ 1.32 mA.",
        "The collector of Q1 is the base of Q2. R3 carries IC1 + IB2 ≈ 1.34 mA, so VC1 ≈ 12 − 6.3 ≈ 5.7 V.",
        "Q2 follows 0.68 V lower: VE2 ≈ 5.0 V, so R5 carries IE2 ≈ 5.0 V / 2.2 kΩ ≈ 2.3 mA.",
        "Q2 takes only IB2 ≈ 22.5 µA from the first stage, so it hardly loads it.",
      ],
      parts: [
        { name: "V1", role: "12 V battery: the supply VCC." },
        { name: "R1", role: "47 kΩ: upper resistor of the base divider of Q1." },
        { name: "R2", role: "10 kΩ: lower resistor of the base divider of Q1." },
        { name: "R3", role: "4.7 kΩ: collector resistor of Q1 and the base feed of Q2." },
        { name: "Q1", role: "NPN, first stage (common emitter)." },
        { name: "R4", role: "1 kΩ: emitter resistor of Q1." },
        { name: "Q2", role: "NPN, second stage (emitter follower)." },
        { name: "R5", role: "2.2 kΩ: emitter resistor of Q2, the output load." },
      ],
      try: [
        "Select Q2, open Solve, Thévenin: the base of Q2 sees the first stage as VBB ≈ 5.8 V behind RB = 4.7 kΩ.",
        "Select Q1 and do the same: IB1 ≈ 13.2 µA, as in the divider-bias example.",
        "Choose Node potentials: both transistors are solved together, and the last step checks IB, IC and VCE of each.",
      ],
      key: "VE2 ≈ VC1 − VBE ≈ 5.7 − 0.7 ≈ 5.0 V, IB2 = IE2 / (β + 1) ≈ 22.5 µA",
    },
    ro: {
      what: "Două etaje cuplate direct, fără condensator: un etaj cu emitor comun polarizat cu divizor, urmat de un repetor pe emitor care își ia intrarea din primul colector.",
      how: [
        "Etajul 1 este cel cu divizor în bază: VBB ≈ 2,1 V, IC1 ≈ 1,32 mA.",
        "Colectorul lui Q1 este baza lui Q2. Prin R3 trece IC1 + IB2 ≈ 1,34 mA, deci VC1 ≈ 12 − 6,3 ≈ 5,7 V.",
        "Q2 urmărește cu 0,68 V mai jos: VE2 ≈ 5,0 V, deci prin R5 trece IE2 ≈ 5,0 V / 2,2 kΩ ≈ 2,3 mA.",
        "Q2 ia de la primul etaj doar IB2 ≈ 22,5 µA, deci aproape nu-l încarcă.",
      ],
      parts: [
        { name: "V1", role: "Baterie de 12 V: alimentarea VCC." },
        { name: "R1", role: "47 kΩ: rezistorul de sus al divizorului din baza lui Q1." },
        { name: "R2", role: "10 kΩ: rezistorul de jos al divizorului din baza lui Q1." },
        { name: "R3", role: "4,7 kΩ: rezistorul de colector al lui Q1 și alimentarea bazei lui Q2." },
        { name: "Q1", role: "NPN, primul etaj (emitor comun)." },
        { name: "R4", role: "1 kΩ: rezistorul de emitor al lui Q1." },
        { name: "Q2", role: "NPN, al doilea etaj (repetor pe emitor)." },
        { name: "R5", role: "2,2 kΩ: rezistorul de emitor al lui Q2, sarcina de ieșire." },
      ],
      try: [
        "Selectează Q2, deschide Rezolvă, Thévenin: baza lui Q2 vede primul etaj ca VBB ≈ 5,8 V în serie cu RB = 4,7 kΩ.",
        "Selectează Q1 și fă la fel: IB1 ≈ 13,2 µA, ca la exemplul cu divizor în bază.",
        "Alege Potențiale la noduri: cele două tranzistoare se rezolvă împreună, iar ultimul pas verifică IB, IC și VCE pentru fiecare.",
      ],
      key: "VE2 ≈ VC1 − VBE ≈ 5,7 − 0,7 ≈ 5,0 V, IB2 = IE2 / (β + 1) ≈ 22,5 µA",
    },
  },

  "nmos-divider-bias": {
    en: {
      what: "The MOSFET version of divider bias: no current enters the gate, so the divider alone sets VG, and the source resistor sets the drain current through a quadratic equation.",
      how: [
        "R1 and R2 divide VDD: VG = 12 V × 47/147 ≈ 3.84 V. The gate takes no current.",
        "In saturation ID = k/2·(VGS − Vth)² with VGS = VG − R4·ID. With k/2 = 0.05 A/V² and Vth = 2 V this gives ID ≈ 13.2 mA and VGS ≈ 2.51 V.",
        "ID flows from V1 through R3, the drain and the source of Q1 and R4, back to V1.",
        "VDS = 12 − 330 Ω × 13.2 mA − 100 Ω × 13.2 mA ≈ 6.3 V, above VGS − Vth ≈ 0.51 V: saturation, as assumed.",
      ],
      parts: [
        { name: "V1", role: "12 V battery: the supply VDD." },
        { name: "R1", role: "100 kΩ: upper resistor of the gate divider." },
        { name: "R2", role: "47 kΩ: lower resistor of the gate divider." },
        { name: "R3", role: "330 Ω drain resistor RD." },
        { name: "Q1", role: "n-MOSFET: Vth = 2 V, k = 0.1 A/V²." },
        { name: "R4", role: "100 Ω source resistor RS: negative feedback on ID." },
      ],
      try: [
        "Select Q1, open Solve, Thévenin: the steps solve the quadratic equation for ID and check saturation.",
        "Set R4 to 1 Ω: the square law would ask for k/2·(3.84 − 2)² ≈ 170 mA, so R3 limits the current to about 36 mA and Q1 leaves saturation (VDS ≈ 0.2 V). RS keeps the current in check.",
      ],
      key: "ID = k/2·(VG − RS·ID − Vth)² ≈ 13.2 mA, VDS ≈ 6.3 V",
    },
    ro: {
      what: "Varianta cu MOSFET a polarizării cu divizor: în grilă nu intră curent, deci doar divizorul stabilește VG, iar rezistorul din sursă fixează curentul de drenă printr-o ecuație de gradul doi.",
      how: [
        "R1 și R2 împart VDD: VG = 12 V × 47/147 ≈ 3,84 V. Grila nu ia curent.",
        "În saturație ID = k/2·(VGS − Vth)², cu VGS = VG − R4·ID. Cu k/2 = 0,05 A/V² și Vth = 2 V rezultă ID ≈ 13,2 mA și VGS ≈ 2,51 V.",
        "ID pleacă de la V1, trece prin R3, drena și sursa lui Q1 și prin R4 și revine la V1.",
        "VDS = 12 − 330 Ω × 13,2 mA − 100 Ω × 13,2 mA ≈ 6,3 V, peste VGS − Vth ≈ 0,51 V: saturație, cum am presupus.",
      ],
      parts: [
        { name: "V1", role: "Baterie de 12 V: alimentarea VDD." },
        { name: "R1", role: "100 kΩ: rezistorul de sus al divizorului din grilă." },
        { name: "R2", role: "47 kΩ: rezistorul de jos al divizorului din grilă." },
        { name: "R3", role: "Rezistorul de drenă RD de 330 Ω." },
        { name: "Q1", role: "MOSFET cu canal n: Vth = 2 V, k = 0,1 A/V²." },
        { name: "R4", role: "Rezistorul din sursă RS de 100 Ω: reacție negativă asupra lui ID." },
      ],
      try: [
        "Selectează Q1, deschide Rezolvă, Thévenin: pașii rezolvă ecuația de gradul doi pentru ID și verifică saturația.",
        "Pune R4 la 1 Ω: legea pătratică ar cere k/2·(3,84 − 2)² ≈ 170 mA, deci R3 limitează curentul la circa 36 mA, iar Q1 iese din saturație (VDS ≈ 0,2 V). RS ține curentul în frâu.",
      ],
      key: "ID = k/2·(VG − RS·ID − Vth)² ≈ 13,2 mA, VDS ≈ 6,3 V",
    },
  },
};

export default info;
