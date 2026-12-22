"use client";

import * as Tabs from "@radix-ui/react-tabs";
import type { ReactNode } from "react";

/**
 * A row of tabs that switches what is shown below it (the content stays with the caller). Radix gives it
 * the keyboard of a real tab list: arrow keys move between tabs, Home and End jump to the ends, and only
 * the active tab is in the Tab order.
 */
export function TabBar<T extends string>({
  value,
  onChange,
  items,
  label,
  className = "flex flex-wrap gap-1",
  tabClassName,
}: {
  value: T;
  onChange: (v: T) => void;
  items: { value: T; label: ReactNode; title?: string }[];
  label: string;
  className?: string;
  /** Classes of each tab; style the active one with `data-[state=active]:`. */
  tabClassName: string;
}) {
  return (
    <Tabs.Root value={value} onValueChange={(v) => onChange(v as T)} activationMode="automatic">
      <Tabs.List aria-label={label} className={className}>
        {items.map((it) => (
          <Tabs.Trigger
            key={it.value}
            value={it.value}
            title={it.title}
            className={`focus-visible:ring-2 focus-visible:ring-accent-2 focus-visible:outline-none ${tabClassName}`}
          >
            {it.label}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
    </Tabs.Root>
  );
}
