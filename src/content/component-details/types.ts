import type { L10n } from "@/i18n/config";

/**
 * The engineering side of a component card: what the datasheet says, how to pick a real part, a worked
 * selection with numbers, common part numbers, mistakes, and where the course teaches it.
 *
 * Plain text only: no Markdown, no LaTeX. Use Unicode (Ω, µ, °C, ≤, ≥, ≈, ×, ², √). Romanian uses a decimal
 * comma ("0,25 W"), English a decimal point. No em dashes.
 */
export type ParamRow = {
  /** The parameter as the datasheet names it: "Power rating" / "Putere nominală". */
  name: L10n;
  /** Its symbol on the datasheet, if it has one: "P", "V_RRM", "R_DS(on)". Plain text, underscores allowed. */
  sym?: string;
  /** Typical values, with numbers, max about 20 words. */
  typical: L10n;
  /** Why it matters when you choose, with a number or a consequence, one or two sentences. */
  why: L10n;
};

export type SelectionStep = {
  /** Short imperative title: "Compute the worst-case power". */
  title: L10n;
  /** One to three sentences, with the rule and a number. */
  text: L10n;
};

export type DesignExample = {
  title: L10n;
  /** The requirements, one fact per item. */
  given: L10n[];
  /** The reasoning, one step per item, with the numbers worked out. */
  steps: L10n[];
  /** The part that was chosen and why, one or two sentences. */
  result: L10n;
};

export type RealPart = {
  /** Part number or family as it is ordered: "1N4007", "BC547B", "Vishay CRCW0805". */
  part: string;
  /** Technology or kind: "Metal film, axial" / "Peliculă metalică, axial". */
  kind: L10n;
  /** The few numbers that set it apart. */
  specs: L10n;
  /** What it is a good choice for. */
  use: L10n;
};

export type Mistake = { wrong: L10n; right: L10n };

/** A place in a lesson: the slug and the exact English heading (## or ###) of the section. */
export type LessonRef = { slug: string; section: string };

export type ComponentDetail = {
  params: ParamRow[];
  choose: SelectionStep[];
  example: DesignExample;
  parts: RealPart[];
  mistakes: Mistake[];
  lessons: LessonRef[];
};
