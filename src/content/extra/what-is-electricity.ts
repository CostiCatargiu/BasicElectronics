import type { LessonExtra } from "./types";

const extra: LessonExtra = {
  summary: {
    en: "Before any formula: what really moves in a wire, what pushes it, where that push comes from (a battery, a generator, a solar cell), how people found out over 2 600 years, and how to picture what you cannot see.",
    ro: "Înainte de orice formulă: ce se mișcă de fapt într-un fir, ce îl împinge, de unde vine împingerea (o baterie, un generator, o celulă solară), cum au aflat oamenii asta în 2 600 de ani și cum îți imaginezi ce nu poți vedea.",
  },
  minutes: 40,
  level: "beginner",
  emoji: "🔌",
  objectives: [
    {
      en: "Describe current as moving charge and voltage as the energy each charge gets, with an everyday picture for each",
      ro: "Descrii curentul ca sarcină în mișcare și tensiunea ca energia primită de fiecare sarcină, cu câte o imagine din viața de zi cu zi",
    },
    {
      en: "Use I = Q/t, V = W/Q and P = V · I to work out charge, energy, power and battery life for real devices",
      ro: "Folosești I = Q/t, V = W/Q și P = V · I ca să calculezi sarcina, energia, puterea și autonomia unor aparate reale",
    },
    {
      en: "Explain how a battery, a generator and a solar cell produce a voltage",
      ro: "Explici cum produc o tensiune o baterie, un generator și o celulă solară",
    },
    {
      en: "Describe the main discoveries, from amber to the power station, and what each one added",
      ro: "Povestești descoperirile principale, de la chihlimbar la centrala electrică, și ce a adus fiecare",
    },
  ],
  glossary: [
    {
      id: "electron",
      term: { en: "Electron", ro: "Electron" },
      definition: {
        en: "A tiny particle with a negative charge, found in every atom. In a metal some electrons are free to move: they carry the current.",
        ro: "O particulă foarte mică, cu sarcină negativă, prezentă în orice atom. Într-un metal unii electroni se pot mișca liber: ei duc curentul.",
      },
    },
    {
      id: "conductor",
      term: { en: "Conductor", ro: "Conductor" },
      definition: {
        en: "A material with many free charges, so current passes easily: copper, aluminium, silver, salt water.",
        ro: "Un material cu multe sarcini libere, prin care curentul trece ușor: cupru, aluminiu, argint, apă sărată.",
      },
    },
    {
      id: "insulator",
      term: { en: "Insulator", ro: "Izolator" },
      definition: {
        en: "A material whose electrons are held tightly by their atoms, so almost no current passes: plastic, glass, rubber, dry air.",
        ro: "Un material ai cărui electroni sunt ținuți strâns de atomi, deci aproape niciun curent nu trece: plastic, sticlă, cauciuc, aer uscat.",
      },
    },
    {
      id: "drift-velocity",
      term: { en: "Drift velocity", ro: "Viteza de drift" },
      definition: {
        en: "The slow average speed at which electrons move along a wire carrying a current: fractions of a millimetre per second. The signal itself travels almost at the speed of light.",
        ro: "Viteza medie, mică, cu care înaintează electronii de-a lungul unui fir prin care trece curent: fracțiuni de milimetru pe secundă. Semnalul se transmite însă aproape cu viteza luminii.",
      },
    },
    {
      id: "electromagnetic-induction",
      term: { en: "Electromagnetic induction", ro: "Inducție electromagnetică" },
      definition: {
        en: "A changing magnetic field through a coil makes a voltage across it. Discovered by Faraday in 1831; every generator and transformer works this way.",
        ro: "Un câmp magnetic care se schimbă printr-o bobină produce o tensiune la bornele ei. Descoperită de Faraday în 1831; orice generator și orice transformator funcționează așa.",
      },
    },
    {
      id: "direct-current",
      term: { en: "Direct current (DC)", ro: "Curent continuu (c.c.)" },
      definition: {
        en: "A current that always flows in the same direction, as from a battery or a phone charger.",
        ro: "Un curent care circulă mereu în același sens, ca cel dat de o baterie sau de un încărcător de telefon.",
      },
    },
    {
      id: "alternating-current",
      term: { en: "Alternating current (AC)", ro: "Curent alternativ (c.a.)" },
      definition: {
        en: "A current that changes direction many times a second. The mains in Europe changes 100 times a second: a frequency of 50 Hz.",
        ro: "Un curent care își schimbă sensul de multe ori pe secundă. Rețeaua din Europa își schimbă sensul de 100 de ori pe secundă: frecvența de 50 Hz.",
      },
    },
    {
      id: "electric-field",
      term: { en: "Electric field", ro: "Câmp electric" },
      definition: {
        en: "The region around a charge where other charges feel a force. A battery sets up a field along the wire, and that field pushes the free electrons.",
        ro: "Regiunea din jurul unei sarcini în care alte sarcini simt o forță. O baterie creează un câmp de-a lungul firului, iar acest câmp împinge electronii liberi.",
      },
    },
  ],
};

export default extra;
