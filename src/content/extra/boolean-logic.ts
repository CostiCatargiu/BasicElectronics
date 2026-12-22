import type { LessonExtra } from "./types";

const extra: LessonExtra = {
  summary: {
    en: "Bits and logic levels, the gates NOT, AND, OR, NAND, NOR and XOR, the rules of Boolean algebra, and Karnaugh maps that turn a truth table into the smallest circuit.",
    ro: "Biți și niveluri logice, porțile NU, ȘI, SAU, ȘI-NU, SAU-NU și XOR, regulile algebrei booleene și diagramele Karnaugh, care transformă un tabel de adevăr în cel mai mic circuit.",
  },
  minutes: 45,
  level: "beginner",
  emoji: "🔣",
  objectives: [
    {
      en: "Read and write the truth table of NOT, AND, OR, NAND, NOR and XOR gates",
      ro: "Citești și scrii tabelul de adevăr al porților NU, ȘI, SAU, ȘI-NU, SAU-NU și XOR",
    },
    {
      en: "Simplify a Boolean expression with the algebra rules and De Morgan's laws",
      ro: "Simplifici o expresie booleană cu regulile algebrei și legile lui De Morgan",
    },
    {
      en: "Turn a truth table into a minimal circuit with a sum of products and a Karnaugh map",
      ro: "Transformi un tabel de adevăr într-un circuit minim cu o sumă de produse și o diagramă Karnaugh",
    },
    {
      en: "Check that two logic chips work together from the guaranteed datasheet levels, and build a simple gate from a transistor or from NANDs",
      ro: "Verifici din nivelurile garantate în foaia de catalog că două circuite logice lucrează împreună și construiești o poartă simplă dintr-un tranzistor sau din NAND-uri",
    },
  ],
  glossary: [
    {
      id: "bit",
      term: { en: "Bit", ro: "Bit" },
      definition: {
        en: "The smallest unit of digital information: a value that is either 0 or 1.",
        ro: "Cea mai mică unitate de informație digitală: o valoare care este fie 0, fie 1.",
      },
    },
    {
      id: "logic-level",
      term: { en: "Logic level", ro: "Nivel logic" },
      definition: {
        en: "The voltage range a digital circuit reads as 0 or as 1. For 5 V TTL inputs, below 0.8 V is 0 and above 2.0 V is 1.",
        ro: "Domeniul de tensiune pe care un circuit digital îl citește drept 0 sau 1. La intrările TTL de 5 V, sub 0,8 V este 0, iar peste 2,0 V este 1.",
      },
    },
    {
      id: "logic-gate",
      term: { en: "Logic gate", ro: "Poartă logică" },
      definition: {
        en: "A circuit that computes one output bit from one or more input bits, such as AND, OR or NOT.",
        ro: "Un circuit care calculează un bit de ieșire din unul sau mai mulți biți de intrare, de exemplu ȘI, SAU sau NU.",
      },
    },
    {
      id: "truth-table",
      term: { en: "Truth table", ro: "Tabel de adevăr" },
      definition: {
        en: "A table with the output of a logic function for every combination of its inputs: 2^n rows for n inputs.",
        ro: "Un tabel cu ieșirea unei funcții logice pentru fiecare combinație de intrări: 2^n rânduri pentru n intrări.",
      },
    },
    {
      id: "de-morgan",
      term: { en: "De Morgan's laws", ro: "Legile lui De Morgan" },
      definition: {
        en: "NOT(A AND B) = (NOT A) OR (NOT B), and NOT(A OR B) = (NOT A) AND (NOT B).",
        ro: "NU(A ȘI B) = (NU A) SAU (NU B), iar NU(A SAU B) = (NU A) ȘI (NU B).",
      },
    },
    {
      id: "universal-gate",
      term: { en: "Universal gate", ro: "Poartă universală" },
      definition: {
        en: "A gate from which every other logic function can be built. NAND and NOR are universal.",
        ro: "O poartă din care se poate construi orice altă funcție logică. NAND și NOR sunt universale.",
      },
    },
    {
      id: "sum-of-products",
      term: { en: "Sum of products", ro: "Sumă de produse" },
      definition: {
        en: "A Boolean expression written as an OR of AND terms, for example AB + AC + BC.",
        ro: "O expresie booleană scrisă ca SAU între termeni ȘI, de exemplu AB + AC + BC.",
      },
    },
    {
      id: "karnaugh-map",
      term: { en: "Karnaugh map", ro: "Diagramă Karnaugh" },
      definition: {
        en: "A grid form of a truth table in Gray code order, where neighbouring 1s are grouped to find the simplest expression.",
        ro: "O formă de grilă a tabelului de adevăr, în ordinea codului Gray, în care celulele vecine cu 1 se grupează ca să găsești expresia cea mai simplă.",
      },
    },
  ],
};

export default extra;
