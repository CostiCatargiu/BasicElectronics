import type { LessonExtra } from "./types";
import MicrocontrollerIntro from "./microcontroller-intro";
import McuPeripherals from "./mcu-peripherals";
import KirchhoffLaws from "./kirchhoff-laws";
import TheveninNorton from "./thevenin-norton";
import RlCircuit from "./rl-circuit";
import AcImpedance from "./ac-impedance";
import SensorsTransducers from "./sensors-transducers";
import RelaysMotorsSpeakers from "./relays-motors-speakers";
import ZenerLed from "./zener-led";
import BjtTransistor from "./bjt-transistor";
import MosTransistor from "./mos-transistor";
import SmallSignal from "./small-signal";
import OpAmpIdeal from "./op-amp-ideal";
import OpAmpAmplifiers from "./op-amp-amplifiers";
import RcFiltersBode from "./rc-filters-bode";
import ActiveFiltersOscillators from "./active-filters-oscillators";
import BooleanLogic from "./boolean-logic";
import CombinationalBlocks from "./combinational-blocks";
import FlipFlops from "./flip-flops";
import CountersFsm from "./counters-fsm";
import SignalsLti from "./signals-lti";
import Convolution from "./convolution";
import FourierSeries from "./fourier-series";
import SamplingAliasing from "./sampling-aliasing";
import AmFmModulation from "./am-fm-modulation";
import NoiseSnr from "./noise-snr";
import DigitalModulation from "./digital-modulation";
import LinkBudget from "./link-budget";
import WhatIsElectricity from "./what-is-electricity";

/** The lessons added after the first six, with their course and lesson-header data. */
export const lessonExtras: Record<string, LessonExtra> = {
  "microcontroller-intro": MicrocontrollerIntro,
  "mcu-peripherals": McuPeripherals,
  "kirchhoff-laws": KirchhoffLaws,
  "thevenin-norton": TheveninNorton,
  "rl-circuit": RlCircuit,
  "ac-impedance": AcImpedance,
  "sensors-transducers": SensorsTransducers,
  "relays-motors-speakers": RelaysMotorsSpeakers,
  "zener-led": ZenerLed,
  "bjt-transistor": BjtTransistor,
  "mos-transistor": MosTransistor,
  "small-signal": SmallSignal,
  "op-amp-ideal": OpAmpIdeal,
  "op-amp-amplifiers": OpAmpAmplifiers,
  "rc-filters-bode": RcFiltersBode,
  "active-filters-oscillators": ActiveFiltersOscillators,
  "boolean-logic": BooleanLogic,
  "combinational-blocks": CombinationalBlocks,
  "flip-flops": FlipFlops,
  "counters-fsm": CountersFsm,
  "signals-lti": SignalsLti,
  "convolution": Convolution,
  "fourier-series": FourierSeries,
  "sampling-aliasing": SamplingAliasing,
  "am-fm-modulation": AmFmModulation,
  "noise-snr": NoiseSnr,
  "digital-modulation": DigitalModulation,
  "link-budget": LinkBudget,
  "what-is-electricity": WhatIsElectricity,
};

/** Slug, module and title of each added lesson, in course order within its module. */
export const addedLessons: { slug: string; module: string; title: { en: string; ro: string } }[] = [
  { slug: "what-is-electricity", module: "circuits", title: { en: "Current and voltage: what they are and where they come from", ro: "Curentul și tensiunea: ce sunt și de unde vin" } },
  { slug: "microcontroller-intro", module: "mcu", title: { en: "Microcontrollers: what they are and what is inside", ro: "Microcontrolere: ce sunt și ce au în interior" } },
  { slug: "mcu-peripherals", module: "mcu", title: { en: "Microcontroller peripherals: GPIO, ADC, PWM, timers and buses", ro: "Perifericele microcontrolerului: GPIO, ADC, PWM, timere și magistrale" } },
  { slug: "kirchhoff-laws", module: "circuits", title: { en: "Kirchhoff's laws and node analysis", ro: "Legile lui Kirchhoff și analiza nodală" } },
  { slug: "thevenin-norton", module: "circuits", title: { en: "Thevenin and Norton equivalents", ro: "Echivalentele Thevenin și Norton" } },
  { slug: "rl-circuit", module: "circuits", title: { en: "The RL circuit and energy in a coil", ro: "Circuitul RL și energia unei bobine" } },
  { slug: "ac-impedance", module: "circuits", title: { en: "Sinusoidal sources and impedance", ro: "Surse sinusoidale și impedanța" } },
  { slug: "sensors-transducers", module: "components", title: { en: "Sensors and transducers", ro: "Senzori și traductoare" } },
  { slug: "relays-motors-speakers", module: "components", title: { en: "Relays, motors and loudspeakers", ro: "Relee, motoare și difuzoare" } },
  { slug: "zener-led", module: "devices", title: { en: "Zener diodes and LEDs", ro: "Diode Zener și LED-uri" } },
  { slug: "bjt-transistor", module: "devices", title: { en: "The bipolar transistor as a switch and an amplifier", ro: "Tranzistorul bipolar ca întrerupător și ca amplificator" } },
  { slug: "mos-transistor", module: "devices", title: { en: "The MOS transistor", ro: "Tranzistorul MOS" } },
  { slug: "small-signal", module: "devices", title: { en: "Biasing and the small-signal model", ro: "Polarizarea și modelul de semnal mic" } },
  { slug: "op-amp-ideal", module: "analog", title: { en: "The ideal op-amp and negative feedback", ro: "Amplificatorul operațional ideal și reacția negativă" } },
  { slug: "op-amp-amplifiers", module: "analog", title: { en: "Inverting and non-inverting amplifiers", ro: "Amplificatoare inversoare și neinversoare" } },
  { slug: "rc-filters-bode", module: "analog", title: { en: "RC filters and Bode plots", ro: "Filtre RC și diagrame Bode" } },
  { slug: "active-filters-oscillators", module: "analog", title: { en: "Active filters and oscillators", ro: "Filtre active și oscilatoare" } },
  { slug: "boolean-logic", module: "digital", title: { en: "Boolean algebra and logic gates", ro: "Algebra booleană și porți logice" } },
  { slug: "combinational-blocks", module: "digital", title: { en: "Multiplexers, decoders and adders", ro: "Multiplexoare, decodoare și sumatoare" } },
  { slug: "flip-flops", module: "digital", title: { en: "Latches and flip-flops", ro: "Latch-uri și bistabile" } },
  { slug: "counters-fsm", module: "digital", title: { en: "Counters and finite state machines", ro: "Numărătoare și automate cu stări finite" } },
  { slug: "signals-lti", module: "signals", title: { en: "Signals and linear time-invariant systems", ro: "Semnale și sisteme liniare invariante în timp" } },
  { slug: "convolution", module: "signals", title: { en: "Convolution", ro: "Convoluția" } },
  { slug: "fourier-series", module: "signals", title: { en: "The Fourier series and the spectrum", ro: "Seria Fourier și spectrul" } },
  { slug: "sampling-aliasing", module: "signals", title: { en: "Sampling and aliasing", ro: "Eșantionarea și aliasing-ul" } },
  { slug: "am-fm-modulation", module: "telecom", title: { en: "Amplitude and frequency modulation", ro: "Modulația în amplitudine și în frecvență" } },
  { slug: "noise-snr", module: "telecom", title: { en: "Noise and signal-to-noise ratio", ro: "Zgomotul și raportul semnal-zgomot" } },
  { slug: "digital-modulation", module: "telecom", title: { en: "Digital modulation: ASK, FSK and PSK", ro: "Modulații digitale: ASK, FSK și PSK" } },
  { slug: "link-budget", module: "telecom", title: { en: "Bandwidth, channel capacity and the link budget", ro: "Banda, capacitatea canalului și bilanțul legăturii" } },
];
