"use client";

import { useSyncExternalStore } from "react";

/**
 * The place a reader left to look something up: a lesson section, or a card of the formula sheet.
 * Kept for this tab (sessionStorage), so the workshop, the formula sheet and the other reference pages
 * can offer the way back, and the "Course" link can lead back to the same spot.
 */
export type Trail = {
  kind: "lesson" | "formula";
  /** Path of the page, without hash: /ro/lessons/rc-circuit */
  path: string;
  /** Id of the element the reader was at, and how far below its top they had scrolled (px). */
  anchor?: string;
  offset: number;
  /** Lesson or formula title, the lesson number, and the section the reader was in. */
  title: string;
  n?: number;
  sub?: string;
};

const KEY = "elc-trail";
const RESTORE = "elc-trail-restore";
const EVENT = "elc-trail";

function read(key: string): Trail | null {
  try {
    const raw = sessionStorage.getItem(key);
    return raw ? (JSON.parse(raw) as Trail) : null;
  } catch {
    return null;
  }
}

function write(key: string, value: Trail | null) {
  try {
    if (value) sessionStorage.setItem(key, JSON.stringify(value));
    else sessionStorage.removeItem(key);
  } catch {
    // storage disabled: the way back is simply not offered
  }
  if (key === KEY) {
    cached = undefined;
    window.dispatchEvent(new Event(EVENT));
  }
}

export const setTrail = (t: Trail | null) => write(KEY, t);
export const getTrail = () => read(KEY);
/** Asks the page at trail.path to scroll back to the reader's spot when it opens. */
export const setRestore = (t: Trail) => write(RESTORE, t);
export const takeRestore = () => {
  const t = read(RESTORE);
  if (t) write(RESTORE, null);
  return t;
};

export const trailHref = (t: Trail) => (t.anchor ? `${t.path}#${t.anchor}` : t.path);

// useSyncExternalStore needs the same object between changes, so the parsed value is kept until the next event.
let cached: Trail | null | undefined;
const subscribe = (cb: () => void) => {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
};
const snapshot = () => {
  if (cached === undefined) cached = read(KEY);
  return cached;
};

/** The current trail, or null. Always null on the server and during hydration. */
export function useTrail() {
  return useSyncExternalStore(subscribe, snapshot, () => null);
}

/** The absolute top of an element in the page, in px. */
export const pageTop = (el: Element) => el.getBoundingClientRect().top + window.scrollY;
