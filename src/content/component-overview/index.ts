import type { ComponentOverview } from "./types";
import type { OverviewRo } from "./ro/types";
import { passiveOverview } from "./passive";
import { passive2Overview } from "./passive2";
import { diodeOverview } from "./diodes";
import { transistorOverview } from "./transistors";
import { sourceSensorOverview } from "./sources-sensors";
import { electromechanicalOverview } from "./electromechanical";
import { passiveRo } from "./ro/passive";
import { passive2Ro } from "./ro/passive2";
import { diodesRo } from "./ro/diodes";
import { transistorsRo } from "./ro/transistors";
import { sourcesSensorsRo } from "./ro/sources-sensors";
import { electromechanicalRo } from "./ro/electromechanical";

export type { ComponentOverview } from "./types";

const english: Record<string, ComponentOverview> = {
  ...passiveOverview,
  ...passive2Overview,
  ...diodeOverview,
  ...transistorOverview,
  ...sourceSensorOverview,
  ...electromechanicalOverview,
};

/** The Romanian sheets, written in Romanian. They replace the `ro` fields of the English files. */
const romanian: Record<string, OverviewRo> = {
  ...passiveRo,
  ...passive2Ro,
  ...diodesRo,
  ...transistorsRo,
  ...sourcesSensorsRo,
  ...electromechanicalRo,
};

/**
 * Puts the Romanian sheet into the `ro` fields; the English files keep `ro: ""`. Every component needs a Romanian
 * sheet of the same shape, with an example wherever the English one has one, or the build stops.
 */
function withRomanian(id: string, o: ComponentOverview, r: OverviewRo | undefined): ComponentOverview {
  if (!r) throw new Error(`component-overview/ro: "${id}" has no Romanian sheet.`);
  const same = (what: string, a: unknown[], b: unknown[]) => {
    if (a.length !== b.length) throw new Error(`component-overview/ro: "${id}" has ${b.length} ${what}, the English sheet has ${a.length}.`);
  };
  same("paragraphs in how", o.how, r.how);
  same("kinds", o.types, r.types);
  same("uses", o.uses, r.uses);
  same("properties", o.properties, r.properties);
  same("points in watch", o.watch, r.watch);
  o.uses.forEach((u, i) => {
    if (!!u.example !== !!r.uses[i].example) throw new Error(`component-overview/ro: "${id}", use ${i + 1}: the example must exist in both languages or in neither.`);
  });
  return {
    definition: { ...o.definition, ro: r.definition },
    how: o.how.map((p, i) => ({ ...p, ro: r.how[i] })),
    types: o.types.map((x, i) => ({ name: { ...x.name, ro: r.types[i].name }, text: { ...x.text, ro: r.types[i].text } })),
    uses: o.uses.map((u, i) => ({
      title: { ...u.title, ro: r.uses[i].title },
      text: { ...u.text, ro: r.uses[i].text },
      example: u.example ? { ...u.example, ro: r.uses[i].example! } : undefined,
    })),
    properties: o.properties.map((p, i) => ({ title: { ...p.title, ro: r.properties[i].title }, text: { ...p.text, ro: r.properties[i].text } })),
    watch: o.watch.map((w, i) => ({ ...w, ro: r.watch[i] })),
  };
}

/** The overview tab of each component card, by card id (components.ts). */
export const componentOverviews: Record<string, ComponentOverview> = Object.fromEntries(
  Object.entries(english).map(([id, o]) => [id, withRomanian(id, o, romanian[id])]),
);
