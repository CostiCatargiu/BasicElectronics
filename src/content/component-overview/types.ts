import type { L10n } from "@/i18n/config";

/**
 * The "Overview" tab of a component card: a real definition, how it works, its kinds, where it is used and why,
 * the properties that are not obvious, and what to look at when choosing it.
 *
 * Plain text only: no Markdown, no LaTeX. Use Unicode (Ω, µ, °C, ≤, ≥, ≈, ×, ², √, ±). An underscore marks a
 * subscript: "V_F", "R_DS(on)". No em dashes.
 *
 * The files next to this one hold the English text and leave every `ro` field empty (""). The Romanian text is
 * written in Romanian in ./ro, one sheet per component with the same shape, and fills the `ro` fields at build time.
 */
export type ComponentOverview = {
  /** Two or three sentences: what the part is, what it sets in a circuit, and what makes it different from the others. */
  definition: L10n;
  /** Two or three paragraphs of three to five sentences: the physics and the behaviour in a circuit, with numbers. */
  how: L10n[];
  /** Three to six kinds of the part, each with what sets it apart and where it fits. */
  types: { name: L10n; text: L10n }[];
  /** Five to eight uses. The text says what the part does there and why; the example gives real numbers. */
  uses: { title: L10n; text: L10n; example?: L10n }[];
  /** Four to six properties a beginner does not expect, each with a number or a consequence. */
  properties: { title: L10n; text: L10n }[];
  /** Four to six short points: what to look at when choosing it. */
  watch: L10n[];
};
