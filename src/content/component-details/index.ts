import type { ComponentDetail } from "./types";
import { passiveDetails } from "./passive";
import { passive2Details } from "./passive2";
import { diodeDetails } from "./diodes";
import { transistorDetails } from "./transistors";
import { sourceSensorDetails } from "./sources-sensors";
import { electromechanicalDetails } from "./electromechanical";

export type { ComponentDetail, ParamRow, SelectionStep, DesignExample, RealPart, Mistake, LessonRef } from "./types";
export { selectionGuide } from "./guide";

/** The engineering detail of each component card, by card id (components.ts). */
export const componentDetails: Record<string, ComponentDetail> = {
  ...passiveDetails,
  ...passive2Details,
  ...diodeDetails,
  ...transistorDetails,
  ...sourceSensorDetails,
  ...electromechanicalDetails,
};
