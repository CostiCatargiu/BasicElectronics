"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useI18n, useText } from "@/i18n/client";
import { photos, type Photo } from "@/content/photos";
import { Modal, ModalClose } from "@/components/ui/Modal";

const TXT = {
  en: {
    stripTitle: "What it looks like in real life",
    all: "All",
    groups: { passive: "Passive", semiconductors: "Semiconductors", ics: "Integrated circuits", electromechanical: "Electromechanical", sensors: "Sensors", boards: "Boards", tools: "Instruments" },
    credit: "Photo",
    source: "Wikimedia Commons",
    close: "Close",
    prev: "Previous photo",
    next: "Next photo",
    inLessons: "In the lessons:",
    count: (n: number) => `${n} photos`,
    open: "Click to enlarge",
  },
  ro: {
    stripTitle: "Cum arată în realitate",
    all: "Toate",
    groups: { passive: "Pasive", semiconductors: "Semiconductoare", ics: "Circuite integrate", electromechanical: "Electromecanice", sensors: "Senzori", boards: "Plăci de dezvoltare", tools: "Aparate de măsură" },
    credit: "Fotografie",
    source: "Wikimedia Commons",
    close: "Închide",
    prev: "Fotografia anterioară",
    next: "Fotografia următoare",
    inLessons: "În lecții:",
    count: (n: number) => `${n} fotografii`,
    open: "Clic pentru mărire",
  },
};

type Lang = "en" | "ro";

/** A large view of one photo, with its caption and credit; arrows move through the list. */
function Lightbox({ list, index, onClose, onMove, lessonTitles }: { list: Photo[]; index: number; onClose: () => void; onMove: (i: number) => void; lessonTitles?: Record<string, string> }) {
  const x = useText(TXT);
  const { locale } = useI18n();
  const lang: Lang = locale === "ro" ? "ro" : "en";
  const p = list[index];
  if (!p) return null;
  const nav = "grid h-10 w-10 place-items-center rounded-full bg-black/50 text-xl text-white hover:bg-black/70";
  return (
    <Modal
      open
      onOpenChange={(o) => !o && onClose()}
      title={p.title[lang]}
      showTitle={false}
      overlayClassName="bg-black/80 backdrop-blur-sm"
      className="top-1/2 left-1/2 max-h-[calc(100vh-2rem)] w-[calc(100%-2rem)] max-w-5xl -translate-x-1/2 -translate-y-1/2"
    >
      <div
        className="relative flex max-h-[calc(100vh-2rem)] w-full flex-col overflow-hidden rounded-xl border border-border bg-panel"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") onMove((index + 1) % list.length);
          if (e.key === "ArrowLeft") onMove((index - 1 + list.length) % list.length);
        }}
      >
        <div className="relative grid min-h-0 flex-1 place-items-center bg-[#0b0f1a]">
          <Image src={p.file} alt={p.title[lang]} width={p.width} height={p.height} className="max-h-[70vh] w-auto object-contain" sizes="(max-width: 1024px) 100vw, 1000px" />
          {list.length > 1 && (
            <>
              <button type="button" className={`${nav} absolute top-1/2 left-2 -translate-y-1/2`} onClick={() => onMove((index - 1 + list.length) % list.length)} aria-label={x.prev}>
                ‹
              </button>
              <button type="button" className={`${nav} absolute top-1/2 right-2 -translate-y-1/2`} onClick={() => onMove((index + 1) % list.length)} aria-label={x.next}>
                ›
              </button>
            </>
          )}
          <ModalClose className="absolute top-2 right-2 rounded-lg bg-black/60 px-2.5 py-1 text-sm text-white hover:bg-black/80">✕ {x.close}</ModalClose>
        </div>
        <div className="space-y-1 p-3 text-sm">
          <p className="font-semibold">{p.title[lang]}</p>
          <p className="text-foreground/75">{p.caption[lang]}</p>
          {lessonTitles && p.lessons.some((l) => lessonTitles[l]) && (
            <p className="flex flex-wrap gap-x-2 gap-y-1 text-xs">
              <span className="text-foreground/50">{x.inLessons}</span>
              {p.lessons
                .filter((l) => lessonTitles[l])
                .map((l) => (
                  <Link key={l} href={`/${lang}/lessons/${l}`} className="text-accent-2 hover:underline">
                    {lessonTitles[l]}
                  </Link>
                ))}
            </p>
          )}
          <p className="text-[11px] text-foreground/50">
            {x.credit}: {p.author} · {p.license} ·{" "}
            <a href={p.source} target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">
              {x.source}
            </a>
          </p>
        </div>
      </div>
    </Modal>
  );
}

/** A photo card: the picture, its title and a short credit. */
function Thumb({ p, lang, onOpen, compact = false }: { p: Photo; lang: Lang; onOpen: () => void; compact?: boolean }) {
  const x = useText(TXT);
  return (
    <button type="button" onClick={onOpen} title={x.open} className="group flex flex-col overflow-hidden rounded-lg border border-border bg-panel/70 text-left transition hover:border-accent/60">
      <span className={`relative block w-full overflow-hidden bg-[#0b0f1a] ${compact ? "h-24" : "aspect-[4/3]"}`}>
        <Image src={p.file} alt={p.title[lang]} fill sizes={compact ? "200px" : "(max-width: 768px) 50vw, 300px"} className="object-cover transition duration-300 group-hover:scale-105" />
      </span>
      <span className={`block ${compact ? "px-2 py-1 text-[11px]" : "px-2.5 py-1.5 text-[13px]"} leading-tight font-medium`}>{p.title[lang]}</span>
      {!compact && <span className="mx-2.5 mb-2 line-clamp-2 text-[11.5px] leading-snug text-foreground/60">{p.caption[lang]}</span>}
    </button>
  );
}

/** The gallery of real photos, by group; a click opens the large view with the credit. */
export function PhotoGallery({ lessonTitles }: { lessonTitles?: Record<string, string> }) {
  const x = useText(TXT);
  const { locale } = useI18n();
  const lang: Lang = locale === "ro" ? "ro" : "en";
  const [group, setGroup] = useState<Photo["group"] | "all">("all");
  const [open, setOpen] = useState<number | null>(null);
  const list = useMemo(() => (group === "all" ? photos : photos.filter((p) => p.group === group)), [group]);
  const groups = (Object.keys(x.groups) as Photo["group"][]).filter((g) => photos.some((p) => p.group === g));
  if (!photos.length) return null;
  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-1.5 text-sm">
        {(["all", ...groups] as const).map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => setGroup(g)}
            aria-pressed={group === g}
            className={`rounded-full border px-3 py-1 ${group === g ? "border-accent bg-accent text-white" : "border-border bg-panel/70 hover:border-accent/50"}`}
          >
            {g === "all" ? x.all : x.groups[g]}
          </button>
        ))}
        <span className="ml-auto text-xs text-foreground/50">{x.count(list.length)}</span>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {list.map((p, i) => (
          <Thumb key={p.id} p={p} lang={lang} onOpen={() => setOpen(i)} />
        ))}
      </div>
      {open !== null && <Lightbox list={list} index={open} onClose={() => setOpen(null)} onMove={setOpen} lessonTitles={lessonTitles} />}
    </div>
  );
}

/**
 * The real photos of one component card: the first one large, the others as small thumbnails.
 * A click opens the large view with the caption and the credit. Unknown ids are skipped.
 */
export function CardPhotos({ ids, className = "" }: { ids: string[]; className?: string }) {
  const x = useText(TXT);
  const { locale } = useI18n();
  const lang: Lang = locale === "ro" ? "ro" : "en";
  const [open, setOpen] = useState<number | null>(null);
  const list = useMemo(() => ids.map((id) => photos.find((p) => p.id === id)).filter((p): p is Photo => !!p), [ids]);
  if (!list.length) return null;
  const [first, ...rest] = list;
  return (
    <div className={`flex items-stretch gap-1.5 ${className}`}>
      <button type="button" onClick={() => setOpen(0)} title={`${first.title[lang]} · ${x.open}`} className="group relative h-28 w-40 shrink-0 overflow-hidden rounded-xl border border-border bg-[#0b0f1a] hover:border-accent/60">
        <Image src={first.file} alt={first.title[lang]} fill sizes="160px" className="object-cover transition duration-300 group-hover:scale-105" />
        <span className="absolute right-1 bottom-1 rounded bg-black/60 px-1 text-[10px] text-white">📷</span>
      </button>
      {rest.length > 0 && (
        <div className="grid grid-rows-2 gap-1.5">
          {rest.slice(0, 4).map((p, i) => (
            <button key={p.id} type="button" onClick={() => setOpen(i + 1)} title={`${p.title[lang]} · ${x.open}`} className="group relative h-[3.375rem] w-[3.375rem] overflow-hidden rounded-lg border border-border bg-[#0b0f1a] hover:border-accent/60">
              <Image src={p.file} alt={p.title[lang]} fill sizes="54px" className="object-cover transition duration-300 group-hover:scale-110" />
            </button>
          ))}
        </div>
      )}
      {open !== null && <Lightbox list={list} index={open} onClose={() => setOpen(null)} onMove={setOpen} />}
    </div>
  );
}

/**
 * In a lesson: a strip of real photos of the parts the lesson teaches.
 * <Photos lesson="passive-components" /> (every photo tagged with that lesson) or <Photos ids={["led-5mm", "bc547"]} />.
 */
export function Photos({ lesson, ids, title }: { lesson?: string; ids?: string[]; title?: string }) {
  const x = useText(TXT);
  const { locale } = useI18n();
  const lang: Lang = locale === "ro" ? "ro" : "en";
  const [open, setOpen] = useState<number | null>(null);
  const list = useMemo(() => (ids ? ids.map((id) => photos.find((p) => p.id === id)).filter((p): p is Photo => !!p) : photos.filter((p) => lesson && p.lessons.includes(lesson))), [ids, lesson]);
  if (!list.length) return null;
  return (
    <figure data-wide className="not-prose my-4 rounded-xl border border-border bg-panel/50 p-2.5">
      <figcaption className="mb-2 flex items-center gap-2 px-0.5 text-[11px] font-semibold tracking-wider text-accent-2 uppercase">
        <span aria-hidden>📷</span> {title ?? x.stripTitle}
        <Link href={`/${lang}/components#photos`} className="ml-auto font-normal tracking-normal text-foreground/50 normal-case hover:text-accent-2">
          {x.count(photos.length)} →
        </Link>
      </figcaption>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6 xl:grid-cols-8">
        {list.map((p, i) => (
          <Thumb key={p.id} p={p} lang={lang} onOpen={() => setOpen(i)} compact />
        ))}
      </div>
      {open !== null && <Lightbox list={list} index={open} onClose={() => setOpen(null)} onMove={setOpen} />}
    </figure>
  );
}
