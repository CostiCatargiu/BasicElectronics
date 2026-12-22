import type { ExampleId } from "../examples";
import type { ExampleInfo } from "./types";
import part1 from "./part1";
import part2 from "./part2";
import part3 from "./part3";
import part4 from "./part4";
import part5 from "./part5";

export type { ExampleInfo } from "./types";

const all = { ...part1, ...part2, ...part3, ...part4, ...part5 };

/** The description of a workshop example in the given language, if it has one. */
export function exampleInfo(id: ExampleId, locale: "en" | "ro"): ExampleInfo | undefined {
  return all[id]?.[locale];
}
