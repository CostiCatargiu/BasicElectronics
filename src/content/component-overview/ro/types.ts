/**
 * The Romanian text of a component overview, written in Romanian, not translated word for word. It has the same
 * shape as the English text in ../types.ts: the same number of paragraphs, kinds, uses, properties and points,
 * in the same order, so the page can pair them. A Romanian sheet replaces every `ro` field of its component.
 */
export type OverviewRo = {
  definition: string;
  how: string[];
  types: { name: string; text: string }[];
  uses: { title: string; text: string; example?: string }[];
  properties: { title: string; text: string }[];
  watch: string[];
};
