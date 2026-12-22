import type { ExampleId } from "../examples";

/** What a student reads about a workshop example. Plain text: no Markdown, no LaTeX; use Unicode (Ω, µ, τ, ≈, ², √). */
export type ExampleInfo = {
  /** One or two sentences: what the circuit is and what it is for. */
  what: string;
  /** How it works, in order, 3 to 6 short steps; one of them follows the path of the current. */
  how: string[];
  /** The role of every part, by its name on the board (V1, R1, C1, D1, Q1, X1, S1, A1, VM1, ...). */
  parts: { name: string; role: string }[];
  /** What to look at on the board and on the oscilloscope, and what to change: 2 to 4 short items. */
  try: string[];
  /** Optional: the one formula or number that sums the circuit up, as plain text. */
  key?: string;
};

export type ExampleInfoSet = Partial<Record<ExampleId, { en: ExampleInfo; ro: ExampleInfo }>>;
