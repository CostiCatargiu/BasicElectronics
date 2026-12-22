import type { L10n } from "@/i18n/config";

/** What a lesson adds to the course besides its two .mdx files: shown on the course page and the lesson header. */
export type LessonExtra = {
  summary: L10n;
  minutes: number;
  level: "beginner" | "intermediate";
  emoji: string;
  /** Three learning objectives ("In this lesson you will"). */
  objectives: L10n[];
  /** New glossary words this lesson introduces; an id that already exists in glossary.ts is ignored. */
  glossary: { id: string; term: L10n; definition: L10n }[];
};
