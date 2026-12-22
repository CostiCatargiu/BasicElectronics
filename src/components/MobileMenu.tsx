"use client";

import { useState, type ReactNode } from "react";
import { useI18n } from "@/i18n/client";
import { Modal, ModalClose } from "./ui/Modal";

/** Hamburger button for small screens that opens a drawer with the navigation and course outline. */
export function MobileMenu({ children }: { children: ReactNode }) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="grid h-8 w-8 place-items-center rounded-lg text-foreground/70 hover:bg-soft-strong lg:hidden"
        aria-label={t("openMenu")}
        aria-expanded={open}
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
      {/* The dialog lives in <body>: the header's backdrop-blur would otherwise clip a fixed overlay to the header. */}
      <Modal
        open={open}
        onOpenChange={setOpen}
        title={t("menu")}
        showTitle={false}
        overlayClassName="bg-black/50 backdrop-blur-sm lg:hidden"
        className="pop-in inset-y-0 left-0 w-[min(20rem,85vw)] overflow-y-auto border-r border-border bg-panel p-4 lg:hidden"
      >
        <div
          onClick={(e) => {
            // Close after following a link, stay open for other clicks inside the drawer.
            if ((e.target as HTMLElement).closest("a")) setOpen(false);
          }}
        >
          <div className="mb-4 flex items-center justify-between">
            <span className="font-semibold">{t("menu")}</span>
            <ModalClose className="rounded-md px-2 text-xl text-foreground/60 hover:bg-soft-strong" aria-label={t("closeMenu")}>
              ×
            </ModalClose>
          </div>
          {children}
        </div>
      </Modal>
    </>
  );
}
