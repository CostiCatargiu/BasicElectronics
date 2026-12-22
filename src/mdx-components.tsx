import type { MDXComponents } from "mdx/types";
import { Callout, Figure, YouTube } from "@/components/content/Blocks";
import { Quiz } from "@/components/content/Quiz";
import { Tex } from "@/components/content/Tex";
import { Term } from "@/components/content/Term";
import { Step, Steps } from "@/components/content/Steps";
import { Card, Cards, Column, Columns, KeyIdeas } from "@/components/content/Layout";
import { UseCase, UseCases } from "@/components/content/UseCases";
import { Analogy, Compare, InShort } from "@/components/content/Explain";
import { Milestone, Timeline } from "@/components/content/Timeline";
import { Photos } from "@/components/content/Photos";
import { Answer, Formula, LessonMap, Mistake, Mistakes, Problem, Stage } from "@/components/content/Teach";
import * as Diagrams from "@/components/diagrams";
import { CodeCell } from "@/components/python/CodeCell";
import { Exercise, Hint, Solution, Starter, Tests } from "@/components/exercises/Exercise";
import { OhmCircuitLab } from "@/components/demos/OhmCircuitLab";
import { GeneratorLab } from "@/components/demos/GeneratorLab";
import { SeriesParallelLab } from "@/components/demos/SeriesParallelLab";
import { RcChargeLab } from "@/components/demos/RcChargeLab";
import { PnJunctionLab } from "@/components/demos/PnJunctionLab";
import { RectifierLab } from "@/components/demos/RectifierLab";
import { ComponentExplorer } from "@/components/demos/ComponentExplorer";
// In lessons, a workshop example is a card that links to the workshop page (the workshop itself is only there).
import { WorkshopLink } from "@/components/demos/WorkshopLink";
import { McuPinLab } from "@/components/demos/McuPinLab";
import { ResistorColorLab } from "@/components/demos/ResistorColorLab";
import { ResistorReadings } from "@/components/demos/ResistorReadings";
import { TheveninLab } from "@/components/demos/TheveninLab";
import { PhasorLab } from "@/components/demos/PhasorLab";
import { SensorLab } from "@/components/demos/SensorLab";
import { ZenerRegulatorLab } from "@/components/demos/ZenerRegulatorLab";
import { MosfetCurveLab } from "@/components/demos/MosfetCurveLab";
import { OpAmpLab } from "@/components/demos/OpAmpLab";
import { BodePlotLab } from "@/components/demos/BodePlotLab";
import { LogicGateLab } from "@/components/demos/LogicGateLab";
import { FlipFlopLab } from "@/components/demos/FlipFlopLab";
import { ConvolutionLab } from "@/components/demos/ConvolutionLab";
import { FourierLab } from "@/components/demos/FourierLab";
import { SamplingLab } from "@/components/demos/SamplingLab";
import { ModulationLab } from "@/components/demos/ModulationLab";
import { ConstellationLab } from "@/components/demos/ConstellationLab";

// Every component listed here can be used in any lesson .mdx file without importing it.
const components = {
  Callout,
  Figure,
  YouTube,
  Quiz,
  Tex,
  Term,
  Steps,
  Step,
  Cards,
  Card,
  Columns,
  Column,
  KeyIdeas,
  UseCases,
  UseCase,
  Analogy,
  Compare,
  InShort,
  Timeline,
  Milestone,
  Photos,
  LessonMap,
  Stage,
  Formula,
  Problem,
  Answer,
  Mistakes,
  Mistake,
  ...Diagrams,
  CodeCell,
  Exercise,
  Starter,
  Tests,
  Hint,
  Solution,
  OhmCircuitLab,
  GeneratorLab,
  SeriesParallelLab,
  RcChargeLab,
  PnJunctionLab,
  RectifierLab,
  ComponentExplorer,
  CircuitPlayground: WorkshopLink,
  WorkshopLink,
  McuPinLab,
  ResistorColorLab,
  ResistorReadings,
  TheveninLab,
  PhasorLab,
  SensorLab,
  ZenerRegulatorLab,
  MosfetCurveLab,
  OpAmpLab,
  BodePlotLab,
  LogicGateLab,
  FlipFlopLab,
  ConvolutionLab,
  FourierLab,
  SamplingLab,
  ModulationLab,
  ConstellationLab,
  a: ({ href = "", ...props }) =>
    href.startsWith("http") ? <a href={href} target="_blank" rel="noopener noreferrer" {...props} /> : <a href={href} {...props} />,
} satisfies MDXComponents;

export function useMDXComponents(): MDXComponents {
  return components;
}
