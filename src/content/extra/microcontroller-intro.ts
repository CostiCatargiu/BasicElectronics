import type { LessonExtra } from "./types";

const extra: LessonExtra = {
  summary: {
    en: "A microcontroller is a whole small computer on one chip: CPU, Flash, SRAM, clock and peripherals. The lesson opens an ATmega328P, follows one instruction from Flash to a lit LED, compares the main families and boards, and estimates battery life with sleep modes.",
    ro: "Un microcontroler este un calculator mic întreg pe un singur cip: CPU, Flash, SRAM, ceas și periferice. Lecția deschide un ATmega328P, urmărește o instrucțiune din Flash până la un LED aprins, compară familiile și plăcile principale și estimează durata bateriei cu modurile de somn.",
  },
  minutes: 45,
  level: "beginner",
  emoji: "🧠",
  objectives: [
    {
      en: "Name the blocks inside a microcontroller and explain how the CPU fetches, decodes and executes an instruction from Flash",
      ro: "Numești blocurile din interiorul unui microcontroler și explici cum extrage, decodifică și execută CPU o instrucțiune din Flash",
    },
    {
      en: "Compare a microcontroller with a microprocessor and a single-board computer, and choose a chip or board for a task by pins, memory, speed, power and price",
      ro: "Compari un microcontroler cu un microprocesor și cu un calculator pe o singură placă și alegi un cip sau o placă pentru o sarcină după pini, memorie, viteză, consum și preț",
    },
    {
      en: "Follow a program from source code to a running chip, and set, clear or toggle one pin through its port register with a bit mask",
      ro: "Urmărești un program de la codul sursă până la cipul care rulează și setezi, ștergi sau inversezi un pin prin registrul portului cu o mască de biți",
    },
    {
      en: "Check a design against the supply and pin current limits, and estimate battery life from the active current, the sleep current and the duty cycle",
      ro: "Verifici un montaj față de limitele de alimentare și de curent pe pin și estimezi durata bateriei din curentul activ, curentul de somn și factorul de umplere",
    },
  ],
  glossary: [
    {
      id: "microcontroller",
      term: { en: "Microcontroller (MCU)", ro: "Microcontroler (MCU)" },
      definition: {
        en: "A whole small computer on one chip: a CPU core, Flash for the program, SRAM for data, a clock, input and output pins and peripherals such as timers and an ADC. It runs one program that controls a device.",
        ro: "Un calculator mic întreg pe un singur cip: un nucleu CPU, Flash pentru program, SRAM pentru date, un ceas, pini de intrare și ieșire și periferice ca timere și un ADC. Rulează un singur program care comandă un aparat.",
      },
    },
    {
      id: "flash-memory",
      term: { en: "Flash memory", ro: "Memorie Flash" },
      definition: {
        en: "Non-volatile memory that keeps its contents without power. In a microcontroller it holds the program; it is erased and written in blocks and lasts about 10 000 write cycles.",
        ro: "Memorie nevolatilă care își păstrează conținutul fără alimentare. Într-un microcontroler ține programul; se șterge și se scrie pe blocuri și rezistă la circa 10 000 de cicluri de scriere.",
      },
    },
    {
      id: "sram",
      term: { en: "SRAM", ro: "SRAM" },
      definition: {
        en: "Static RAM: fast memory built from flip-flops that holds the variables and the stack while the program runs. It loses its contents when the power goes off.",
        ro: "Memorie RAM statică: memorie rapidă făcută din bistabile, care ține variabilele și stiva cât timp rulează programul. Își pierde conținutul când dispare alimentarea.",
      },
    },
    {
      id: "eeprom",
      term: { en: "EEPROM", ro: "EEPROM" },
      definition: {
        en: "Electrically erasable memory that keeps its contents without power and can be rewritten one byte at a time, about 100 000 times per cell. It stores settings and calibration values.",
        ro: "Memorie ștearsă electric, care își păstrează conținutul fără alimentare și poate fi rescrisă octet cu octet, de circa 100 000 de ori pe celulă. Păstrează setări și valori de calibrare.",
      },
    },
    {
      id: "program-counter",
      term: { en: "Program counter (PC)", ro: "Numărător de program (PC)" },
      definition: {
        en: "The CPU register that holds the address of the next instruction in program memory. It moves on to the next instruction after each one, and jumps, calls and interrupts load it with a new address.",
        ro: "Registrul CPU care ține adresa instrucțiunii următoare din memoria de program. După fiecare instrucțiune trece la cea următoare, iar salturile, apelurile și întreruperile îl încarcă cu o adresă nouă.",
      },
    },
    {
      id: "fetch-decode-execute",
      term: { en: "Fetch-decode-execute cycle", ro: "Ciclul extragere, decodificare, execuție" },
      definition: {
        en: "The loop every CPU repeats: read the instruction the program counter points to, work out what it asks for, and carry it out with the ALU, the registers and the bus.",
        ro: "Bucla pe care o repetă orice CPU: citește instrucțiunea spre care arată numărătorul de program, află ce cere și o îndeplinește cu ALU, registrele și magistrala.",
      },
    },
    {
      id: "bootloader",
      term: { en: "Bootloader", ro: "Bootloader (program de încărcare)" },
      definition: {
        en: "A small program kept in a protected part of the Flash that runs after reset and can receive a new program over USB or a serial port and write it to Flash, with no external programmer.",
        ro: "Un program mic, păstrat într-o zonă protejată din Flash, care rulează după reset și poate primi un program nou prin USB sau printr-un port serial și îl scrie în Flash, fără programator extern.",
      },
    },
    {
      id: "watchdog-timer",
      term: { en: "Watchdog timer", ro: "Temporizator watchdog" },
      definition: {
        en: "A timer with its own oscillator that resets the microcontroller if the program does not clear it in time, for example within 2 s. A program that hangs then starts again from reset.",
        ro: "Un timer cu oscilator propriu care resetează microcontrolerul dacă programul nu îl resetează la timp, de exemplu în 2 s. Un program blocat pornește astfel din nou de la reset.",
      },
    },
  ],
};

export default extra;
