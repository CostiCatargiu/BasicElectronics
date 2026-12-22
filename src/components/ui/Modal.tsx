"use client";

import * as Dialog from "@radix-ui/react-dialog";
import * as Alert from "@radix-ui/react-alert-dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { createContext, useCallback, useContext, useLayoutEffect, useRef, useState, type ReactNode } from "react";

// Dialogs on Radix: focus stays inside while open and returns to the button that opened it, Esc and a
// click outside close it, the page behind stops scrolling, and screen readers announce the title.

/**
 * A modal dialog. `title` is read by screen readers; pass `showTitle={false}` when the dialog draws
 * its own heading. `overlayClassName` and `className` style the dimmed backdrop and the panel.
 */
export function Modal({
  open,
  onOpenChange,
  title,
  description,
  showTitle = true,
  className = "",
  overlayClassName = "bg-black/60 backdrop-blur-sm",
  initialFocus,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  showTitle?: boolean;
  className?: string;
  overlayClassName?: string;
  /** The element to focus when the dialog opens (Radix focuses the first focusable one otherwise). */
  initialFocus?: React.RefObject<HTMLElement | null>;
  children: ReactNode;
}) {
  const heading = <Dialog.Title className="font-semibold">{title}</Dialog.Title>;
  // The element that had the focus when the dialog opened. Radix gives the focus back only to a
  // Dialog.Trigger; these dialogs open from code (Ctrl+K, a thumbnail), so the focus is returned by hand.
  const opener = useRef<HTMLElement | null>(null);
  useLayoutEffect(() => {
    if (open) opener.current = document.activeElement as HTMLElement | null;
  }, [open]);
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal container={fullscreenContainer()}>
        <Dialog.Overlay className={`fixed inset-0 z-[70] ${overlayClassName}`} />
        <Dialog.Content
          className={`fixed z-[71] outline-none ${className}`}
          onOpenAutoFocus={(e) => {
            if (initialFocus?.current) {
              e.preventDefault();
              initialFocus.current.focus();
            }
          }}
          onCloseAutoFocus={(e) => {
            const el = opener.current;
            if (el && el.isConnected && el !== document.body) {
              e.preventDefault();
              el.focus({ preventScroll: true });
            }
          }}
        >
          {showTitle ? heading : <VisuallyHidden>{heading}</VisuallyHidden>}
          <Dialog.Description className="sr-only">{description ?? title}</Dialog.Description>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export const ModalClose = Dialog.Close;

/**
 * Where a dialog is drawn. In full-screen mode (the workshop's "Full screen") only the full-screen element
 * is visible, so a dialog in <body> would stay hidden behind it: it opens inside that element instead.
 */
function fullscreenContainer() {
  if (typeof document === "undefined") return undefined;
  return (document.fullscreenElement as HTMLElement | null) ?? undefined;
}

type ConfirmOptions = { title: string; body?: string; confirm: string; cancel: string; danger?: boolean };
type AlertOptions = { title: string; body?: string; ok: string };

const Ctx = createContext<{ confirm: (o: ConfirmOptions) => Promise<boolean>; alert: (o: AlertOptions) => Promise<void> } | null>(null);

/**
 * In-page replacements for window.confirm and window.alert: styled like the site, translated, and
 * accessible. Wrap a part of the page in <ConfirmProvider> and call `const { confirm } = useConfirm()`.
 */
export function ConfirmProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<(ConfirmOptions & { kind: "confirm" }) | (AlertOptions & { kind: "alert" }) | null>(null);
  const resolver = useRef<((v: boolean) => void) | null>(null);

  const ask = useCallback(<T extends ConfirmOptions | AlertOptions>(o: T, kind: "confirm" | "alert") => {
    return new Promise<boolean>((resolve) => {
      resolver.current = resolve;
      setState({ ...o, kind } as never);
    });
  }, []);
  const finish = (v: boolean) => {
    resolver.current?.(v);
    resolver.current = null;
    setState(null);
  };
  const value = {
    confirm: (o: ConfirmOptions) => ask(o, "confirm"),
    alert: async (o: AlertOptions) => {
      await ask(o, "alert");
    },
  };

  const btn = "rounded-lg px-3 py-1.5 text-sm font-semibold transition";
  return (
    <Ctx.Provider value={value}>
      {children}
      <Alert.Root open={!!state} onOpenChange={(o) => !o && finish(false)}>
        <Alert.Portal container={fullscreenContainer()}>
          <Alert.Overlay className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm" />
          <Alert.Content className="pop-in fixed top-1/2 left-1/2 z-[81] w-[min(26rem,92vw)] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-border bg-panel p-5 text-foreground shadow-2xl outline-none">
            <Alert.Title className="text-base font-semibold">{state?.title}</Alert.Title>
            <Alert.Description className={`mt-1.5 text-sm text-foreground/70 ${state?.body ? "" : "sr-only"}`}>{state?.body ?? state?.title}</Alert.Description>
            <div className="mt-5 flex justify-end gap-2">
              {state?.kind === "confirm" && (
                <Alert.Cancel className={`${btn} border border-border hover:bg-soft-strong`}>{state.cancel}</Alert.Cancel>
              )}
              <Alert.Action
                onClick={() => finish(true)}
                className={`${btn} ${state?.kind === "confirm" && state.danger ? "bg-red-500 text-white hover:bg-red-600" : "bg-accent text-white hover:brightness-110"}`}
              >
                {state?.kind === "confirm" ? state.confirm : state?.ok}
              </Alert.Action>
            </div>
          </Alert.Content>
        </Alert.Portal>
      </Alert.Root>
    </Ctx.Provider>
  );
}

export function useConfirm() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useConfirm needs a ConfirmProvider");
  return v;
}
