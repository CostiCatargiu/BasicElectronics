import type { LessonExtra } from "./types";

const extra: LessonExtra = {
  summary: {
    en: "Chains of flip-flops count and divide frequencies. The lesson covers ripple and synchronous counters, modulo-N counters and finite state machines of the Moore and Mealy kind, with a traffic light in Python.",
    ro: "Lanțurile de bistabile numără și divid frecvențe. Lecția prezintă numărătoare asincrone și sincrone, numărătoare modulo N și automate cu stări finite de tip Moore și Mealy, cu un semafor în Python.",
  },
  minutes: 45,
  level: "intermediate",
  emoji: "🚦",
  objectives: [
    {
      en: "Compare ripple and synchronous counters and explain the wrong values a ripple counter shows while it settles",
      ro: "Compari numărătoarele asincrone cu cele sincrone și explici valorile greșite pe care le arată un numărător asincron până se stabilizează",
    },
    {
      en: "Size a modulo-N counter, compute the frequency it divides a clock down to, and set a microcontroller timer for a given tick",
      ro: "Dimensionezi un numărător modulo N, calculezi frecvența la care divide un ceas și configurezi un temporizator de microcontroler pentru un tact dat",
    },
    {
      en: "Design a finite state machine from a state table, tell Moore from Mealy outputs, and run it in Python",
      ro: "Proiectezi un automat cu stări finite pornind de la tabelul de stări, deosebești ieșirile Moore de cele Mealy și îl rulezi în Python",
    },
  ],
  glossary: [
    {
      id: "ripple-counter",
      term: { en: "Ripple counter", ro: "Numărător asincron" },
      definition: {
        en: "A counter in which each flip-flop is clocked by the output of the one before. Simple, but the stages switch one after another, so the count passes through wrong values.",
        ro: "Numărător în care fiecare bistabil primește ceasul de la ieșirea celui dinainte. Este simplu, dar etajele comută unul după altul, deci numărul trece prin valori greșite.",
      },
    },
    {
      id: "synchronous-counter",
      term: { en: "Synchronous counter", ro: "Numărător sincron" },
      definition: {
        en: "A counter in which all flip-flops share one clock and logic decides which bits toggle, so all bits change at the same edge.",
        ro: "Numărător în care toate bistabilele au același ceas, iar o logică decide ce biți comută, deci toți biții se schimbă pe același front.",
      },
    },
    {
      id: "modulo-n-counter",
      term: { en: "Modulo-N counter", ro: "Numărător modulo N" },
      definition: {
        en: "A counter that goes from 0 to N - 1 and then back to 0. It needs the smallest number of flip-flops n with 2 to the power n at least N, and divides the clock frequency by N.",
        ro: "Numărător care merge de la 0 la N - 1 și apoi revine la 0. Are nevoie de cel mai mic număr de bistabile n pentru care 2 la puterea n este cel puțin N și divide frecvența ceasului cu N.",
      },
    },
    {
      id: "finite-state-machine",
      term: { en: "Finite state machine (FSM)", ro: "Automat cu stări finite" },
      definition: {
        en: "A sequential circuit with a fixed set of states stored in flip-flops, logic that computes the next state from the state and the inputs, and logic for the outputs.",
        ro: "Circuit secvențial cu un set fix de stări păstrate în bistabile, o logică ce calculează starea următoare din stare și intrări și o logică pentru ieșiri.",
      },
    },
    {
      id: "moore-machine",
      term: { en: "Moore machine", ro: "Automat Moore" },
      definition: {
        en: "A state machine whose outputs depend only on the present state, so they change only at clock edges.",
        ro: "Automat ale cărui ieșiri depind doar de starea actuală, deci se schimbă doar pe fronturi de ceas.",
      },
    },
    {
      id: "mealy-machine",
      term: { en: "Mealy machine", ro: "Automat Mealy" },
      definition: {
        en: "A state machine whose outputs depend on the present state and on the inputs. It usually needs fewer states than a Moore machine and reacts one clock earlier.",
        ro: "Automat ale cărui ieșiri depind de starea actuală și de intrări. De obicei are nevoie de mai puține stări decât un automat Moore și reacționează cu un tact mai devreme.",
      },
    },
    {
      id: "state-diagram",
      term: { en: "State diagram", ro: "Diagramă de stări" },
      definition: {
        en: "A drawing of a state machine: each state is a circle, and each arrow is a transition labelled with the input that causes it.",
        ro: "Desenul unui automat: fiecare stare este un cerc, iar fiecare săgeată este o tranziție etichetată cu intrarea care o produce.",
      },
    },
  ],
};

export default extra;
