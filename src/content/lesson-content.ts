import type { ComponentType } from "react";
import type { Locale } from "@/i18n/config";
import MicrocontrollerIntroEn from "./lessons/en/microcontroller-intro.mdx";
import MicrocontrollerIntroRo from "./lessons/ro/microcontroller-intro.mdx";
import McuPeripheralsEn from "./lessons/en/mcu-peripherals.mdx";
import McuPeripheralsRo from "./lessons/ro/mcu-peripherals.mdx";
import OhmsLawEn from "./lessons/en/ohms-law.mdx";
import OhmsLawRo from "./lessons/ro/ohms-law.mdx";
import RcCircuitEn from "./lessons/en/rc-circuit.mdx";
import RcCircuitRo from "./lessons/ro/rc-circuit.mdx";
import DiodeRectifierEn from "./lessons/en/diode-rectifier.mdx";
import DiodeRectifierRo from "./lessons/ro/diode-rectifier.mdx";
import PassiveComponentsEn from "./lessons/en/passive-components.mdx";
import PassiveComponentsRo from "./lessons/ro/passive-components.mdx";
import ActiveComponentsEn from "./lessons/en/active-components.mdx";
import ActiveComponentsRo from "./lessons/ro/active-components.mdx";
import CircuitPlaygroundEn from "./lessons/en/circuit-playground.mdx";
import CircuitPlaygroundRo from "./lessons/ro/circuit-playground.mdx";
import KirchhoffLawsEn from "./lessons/en/kirchhoff-laws.mdx";
import KirchhoffLawsRo from "./lessons/ro/kirchhoff-laws.mdx";
import TheveninNortonEn from "./lessons/en/thevenin-norton.mdx";
import TheveninNortonRo from "./lessons/ro/thevenin-norton.mdx";
import RlCircuitEn from "./lessons/en/rl-circuit.mdx";
import RlCircuitRo from "./lessons/ro/rl-circuit.mdx";
import AcImpedanceEn from "./lessons/en/ac-impedance.mdx";
import AcImpedanceRo from "./lessons/ro/ac-impedance.mdx";
import SensorsTransducersEn from "./lessons/en/sensors-transducers.mdx";
import SensorsTransducersRo from "./lessons/ro/sensors-transducers.mdx";
import RelaysMotorsSpeakersEn from "./lessons/en/relays-motors-speakers.mdx";
import RelaysMotorsSpeakersRo from "./lessons/ro/relays-motors-speakers.mdx";
import ZenerLedEn from "./lessons/en/zener-led.mdx";
import ZenerLedRo from "./lessons/ro/zener-led.mdx";
import BjtTransistorEn from "./lessons/en/bjt-transistor.mdx";
import BjtTransistorRo from "./lessons/ro/bjt-transistor.mdx";
import MosTransistorEn from "./lessons/en/mos-transistor.mdx";
import MosTransistorRo from "./lessons/ro/mos-transistor.mdx";
import SmallSignalEn from "./lessons/en/small-signal.mdx";
import SmallSignalRo from "./lessons/ro/small-signal.mdx";
import OpAmpIdealEn from "./lessons/en/op-amp-ideal.mdx";
import OpAmpIdealRo from "./lessons/ro/op-amp-ideal.mdx";
import OpAmpAmplifiersEn from "./lessons/en/op-amp-amplifiers.mdx";
import OpAmpAmplifiersRo from "./lessons/ro/op-amp-amplifiers.mdx";
import RcFiltersBodeEn from "./lessons/en/rc-filters-bode.mdx";
import RcFiltersBodeRo from "./lessons/ro/rc-filters-bode.mdx";
import ActiveFiltersOscillatorsEn from "./lessons/en/active-filters-oscillators.mdx";
import ActiveFiltersOscillatorsRo from "./lessons/ro/active-filters-oscillators.mdx";
import BooleanLogicEn from "./lessons/en/boolean-logic.mdx";
import BooleanLogicRo from "./lessons/ro/boolean-logic.mdx";
import CombinationalBlocksEn from "./lessons/en/combinational-blocks.mdx";
import CombinationalBlocksRo from "./lessons/ro/combinational-blocks.mdx";
import FlipFlopsEn from "./lessons/en/flip-flops.mdx";
import FlipFlopsRo from "./lessons/ro/flip-flops.mdx";
import CountersFsmEn from "./lessons/en/counters-fsm.mdx";
import CountersFsmRo from "./lessons/ro/counters-fsm.mdx";
import SignalsLtiEn from "./lessons/en/signals-lti.mdx";
import SignalsLtiRo from "./lessons/ro/signals-lti.mdx";
import ConvolutionEn from "./lessons/en/convolution.mdx";
import ConvolutionRo from "./lessons/ro/convolution.mdx";
import FourierSeriesEn from "./lessons/en/fourier-series.mdx";
import FourierSeriesRo from "./lessons/ro/fourier-series.mdx";
import SamplingAliasingEn from "./lessons/en/sampling-aliasing.mdx";
import SamplingAliasingRo from "./lessons/ro/sampling-aliasing.mdx";
import AmFmModulationEn from "./lessons/en/am-fm-modulation.mdx";
import AmFmModulationRo from "./lessons/ro/am-fm-modulation.mdx";
import NoiseSnrEn from "./lessons/en/noise-snr.mdx";
import NoiseSnrRo from "./lessons/ro/noise-snr.mdx";
import DigitalModulationEn from "./lessons/en/digital-modulation.mdx";
import DigitalModulationRo from "./lessons/ro/digital-modulation.mdx";
import LinkBudgetEn from "./lessons/en/link-budget.mdx";
import LinkBudgetRo from "./lessons/ro/link-budget.mdx";
import WhatIsElectricityEn from "./lessons/en/what-is-electricity.mdx";
import WhatIsElectricityRo from "./lessons/ro/what-is-electricity.mdx";

// Static imports keep every lesson's interactive components in the page's module graph.
// When you add a lesson, import its English and Romanian .mdx files here too.
export const lessonContent: Record<Locale, Record<string, ComponentType | undefined>> = {
  en: {
    "microcontroller-intro": MicrocontrollerIntroEn,
    "mcu-peripherals": McuPeripheralsEn,
    "ohms-law": OhmsLawEn,
    "rc-circuit": RcCircuitEn,
    "diode-rectifier": DiodeRectifierEn,
    "passive-components": PassiveComponentsEn,
    "active-components": ActiveComponentsEn,
    "circuit-playground": CircuitPlaygroundEn,
    "kirchhoff-laws": KirchhoffLawsEn,
    "thevenin-norton": TheveninNortonEn,
    "rl-circuit": RlCircuitEn,
    "ac-impedance": AcImpedanceEn,
    "sensors-transducers": SensorsTransducersEn,
    "relays-motors-speakers": RelaysMotorsSpeakersEn,
    "zener-led": ZenerLedEn,
    "bjt-transistor": BjtTransistorEn,
    "mos-transistor": MosTransistorEn,
    "small-signal": SmallSignalEn,
    "op-amp-ideal": OpAmpIdealEn,
    "op-amp-amplifiers": OpAmpAmplifiersEn,
    "rc-filters-bode": RcFiltersBodeEn,
    "active-filters-oscillators": ActiveFiltersOscillatorsEn,
    "boolean-logic": BooleanLogicEn,
    "combinational-blocks": CombinationalBlocksEn,
    "flip-flops": FlipFlopsEn,
    "counters-fsm": CountersFsmEn,
    "signals-lti": SignalsLtiEn,
    "convolution": ConvolutionEn,
    "fourier-series": FourierSeriesEn,
    "sampling-aliasing": SamplingAliasingEn,
    "am-fm-modulation": AmFmModulationEn,
    "noise-snr": NoiseSnrEn,
    "digital-modulation": DigitalModulationEn,
    "link-budget": LinkBudgetEn,
    "what-is-electricity": WhatIsElectricityEn,
  },
  ro: {
    "microcontroller-intro": MicrocontrollerIntroRo,
    "mcu-peripherals": McuPeripheralsRo,
    "ohms-law": OhmsLawRo,
    "rc-circuit": RcCircuitRo,
    "diode-rectifier": DiodeRectifierRo,
    "passive-components": PassiveComponentsRo,
    "active-components": ActiveComponentsRo,
    "circuit-playground": CircuitPlaygroundRo,
    "kirchhoff-laws": KirchhoffLawsRo,
    "thevenin-norton": TheveninNortonRo,
    "rl-circuit": RlCircuitRo,
    "ac-impedance": AcImpedanceRo,
    "sensors-transducers": SensorsTransducersRo,
    "relays-motors-speakers": RelaysMotorsSpeakersRo,
    "zener-led": ZenerLedRo,
    "bjt-transistor": BjtTransistorRo,
    "mos-transistor": MosTransistorRo,
    "small-signal": SmallSignalRo,
    "op-amp-ideal": OpAmpIdealRo,
    "op-amp-amplifiers": OpAmpAmplifiersRo,
    "rc-filters-bode": RcFiltersBodeRo,
    "active-filters-oscillators": ActiveFiltersOscillatorsRo,
    "boolean-logic": BooleanLogicRo,
    "combinational-blocks": CombinationalBlocksRo,
    "flip-flops": FlipFlopsRo,
    "counters-fsm": CountersFsmRo,
    "signals-lti": SignalsLtiRo,
    "convolution": ConvolutionRo,
    "fourier-series": FourierSeriesRo,
    "sampling-aliasing": SamplingAliasingRo,
    "am-fm-modulation": AmFmModulationRo,
    "noise-snr": NoiseSnrRo,
    "digital-modulation": DigitalModulationRo,
    "link-budget": LinkBudgetRo,
    "what-is-electricity": WhatIsElectricityRo,
  },
};
