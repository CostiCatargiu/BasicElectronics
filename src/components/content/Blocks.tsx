import type { ReactNode } from "react";

const styles = {
  info: { icon: "ℹ️", box: "border-sky-400/40 bg-sky-400/10", title: "text-sky-300" },
  tip: { icon: "💡", box: "border-emerald-400/40 bg-emerald-400/10", title: "text-emerald-300" },
  warning: { icon: "⚠️", box: "border-amber-400/40 bg-amber-400/10", title: "text-amber-300" },
  math: { icon: "∑", box: "border-violet-400/40 bg-violet-400/10", title: "text-violet-300" },
  exercise: { icon: "✏️", box: "border-pink-400/40 bg-pink-400/10", title: "text-pink-300" },
} as const;

export function Callout({
  type = "info",
  title,
  wide,
  children,
}: {
  type?: keyof typeof styles;
  title?: string;
  /** Full width instead of the width of the text. */
  wide?: boolean;
  children: ReactNode;
}) {
  const s = styles[type];
  // Info, tip and warning boxes are short notes in the flow of the text (styled compact in globals.css).
  const aside = !wide && (type === "info" || type === "tip" || type === "warning");
  return (
    <div
      data-aside={aside ? "" : undefined}
      data-wide={wide ? "" : undefined}
      className={`my-4 rounded-xl border px-4 py-3 ${s.box} [&>*:first-child]:mt-0 [&>*:last-child]:mb-0`}
    >
      {title && (
        <p className={`!mt-0 !mb-2 flex items-center gap-2 font-semibold ${s.title}`}>
          <span aria-hidden>{s.icon}</span>
          {title}
        </p>
      )}
      {children}
    </div>
  );
}

/** An image or animated GIF with a caption. Put files in /public/images and use src="/images/name.gif". */
export function Figure({
  src,
  alt,
  caption,
  width,
}: {
  src: string;
  alt?: string;
  caption?: ReactNode;
  width?: number | string;
}) {
  return (
    <figure data-wide className="not-prose my-8 text-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt ?? (typeof caption === "string" ? caption : "")}
        style={{ width: width ?? "100%" }}
        className="mx-auto max-w-full rounded-xl border border-border bg-soft"
        loading="lazy"
      />
      {caption && <figcaption className="mt-2 text-sm text-foreground/60">{caption}</figcaption>}
    </figure>
  );
}

export function YouTube({ id, title, start }: { id: string; title?: string; start?: number }) {
  return (
    <div data-wide className="not-prose my-8 aspect-video overflow-hidden rounded-xl border border-border">
      <iframe
        className="h-full w-full"
        src={`https://www.youtube-nocookie.com/embed/${id}${start ? `?start=${start}` : ""}`}
        title={title ?? "YouTube video"}
        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}
