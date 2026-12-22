"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { setRestore, trailHref, useTrail } from "@/lib/trail";

type Item = { href: string; label: string };

const styles = {
  bar: {
    base: "relative rounded-md px-3 py-1.5 transition",
    idle: "text-foreground/75 hover:bg-soft hover:text-foreground",
    active: "bg-accent/15 font-semibold text-foreground after:absolute after:inset-x-2 after:-bottom-[11px] after:h-0.5 after:rounded-full after:bg-accent",
  },
  menu: {
    base: "block rounded-lg px-3 py-2 font-medium",
    idle: "hover:bg-soft-strong",
    active: "bg-accent/15 text-foreground ring-1 ring-accent/50",
  },
};

/** The navigation links. `active` is the link of the section on screen; the fallback passes none. */
export function NavList({ items, variant, active }: { items: Item[]; variant: "bar" | "menu"; active?: string }) {
  const s = styles[variant];
  const trail = useTrail();
  return (
    <>
      {items.map((n) => {
        // After the reader left a lesson for the workshop or a reference page, "Course" leads back to that lesson.
        const back = trail?.kind === "lesson" && n.href.endsWith("/lessons") && trail.path.startsWith(`${n.href}/`) ? trail : null;
        return (
          <Link
            key={n.href}
            href={back ? trailHref(back) : n.href}
            onClick={back ? () => setRestore(back) : undefined}
            aria-current={n.href === active ? "page" : undefined}
            className={`${s.base} ${n.href === active ? s.active : s.idle}`}
          >
            {n.label}
          </Link>
        );
      })}
    </>
  );
}

/**
 * The same links with the current section highlighted. It reads the address, so the layout wraps it in
 * <Suspense> with a plain NavList as the fallback (lesson pages have params only known at request time).
 */
export function ActiveNavList({ items, variant }: { items: Item[]; variant: "bar" | "menu" }) {
  const pathname = usePathname();
  const active = items.find((n) => pathname === n.href || pathname.startsWith(`${n.href}/`))?.href;
  return <NavList items={items} variant={variant} active={active} />;
}
