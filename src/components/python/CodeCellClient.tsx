"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { isLoading, openLoaderDetails, preloadPython, restartPython, runPython, useLoader } from "@/lib/python";
import { useI18n } from "@/i18n/client";

const Editor = dynamic(() => import("./CodeEditor"), {
  ssr: false,
  loading: () => <div className="h-24 animate-pulse bg-[#282c34]" />,
});

type Chunk = { kind: "out" | "err"; text: string };

export function makeNotebook(code: string, title?: string) {
  const cells = [];
  if (title) cells.push({ cell_type: "markdown", metadata: {}, source: [`## ${title}`] });
  cells.push({
    cell_type: "code",
    execution_count: null,
    metadata: {},
    outputs: [],
    source: code.split("\n").map((l, i, a) => (i < a.length - 1 ? l + "\n" : l)),
  });
  return JSON.stringify(
    {
      nbformat: 4,
      nbformat_minor: 5,
      metadata: { kernelspec: { name: "python3", display_name: "Python 3" }, language_info: { name: "python" } },
      cells,
    },
    null,
    1,
  );
}

export default function CodeCellClient({
  code,
  title,
  autoRun = false,
}: {
  code: string;
  title?: string;
  autoRun?: boolean;
}) {
  const { t } = useI18n();
  const [value, setValue] = useState(code);
  const [running, setRunning] = useState(false);
  const [status, setStatus] = useState<string>("");
  const [chunks, setChunks] = useState<Chunk[]>([]);
  const [images, setImages] = useState<string[]>([]);
  const [result, setResult] = useState<string | undefined>();
  const [error, setError] = useState<string | undefined>();
  const [copied, setCopied] = useState(false);
  // The code is folded away until the reader opens it; Run works either way and shows the output.
  const [open, setOpen] = useState(false);
  const [runs, setRuns] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const autoRan = useRef(false);
  const loader = useLoader();

  // Start downloading Python and this cell's libraries when the cell comes near the screen,
  // so the first Run is fast.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          preloadPython(code);
          io.disconnect();
        }
      },
      { rootMargin: "400px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [code]);

  async function run() {
    if (running) return;
    setRunning(true);
    setChunks([]);
    setImages([]);
    setResult(undefined);
    setError(undefined);
    setStatus(t("running"));
    const res = await runPython(value, {
      onStdout: (t) => setChunks((c) => [...c, { kind: "out", text: t }]),
      onStderr: (t) => setChunks((c) => [...c, { kind: "err", text: t }]),
      onStatus: setStatus,
    });
    setRunning(false);
    setRuns((n) => n + 1);
    setStatus("");
    if (res.ok) {
      setImages(res.images);
      setResult(res.result);
    } else {
      setError(res.error);
    }
  }

  useEffect(() => {
    if (autoRun && !autoRan.current) {
      autoRan.current = true;
      void run();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoRun]);

  function download() {
    const blob = new Blob([makeNotebook(value, title)], { type: "application/x-ipynb+json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = (title ?? "exercise").toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".ipynb";
    a.click();
    URL.revokeObjectURL(a.href);
  }

  async function copy() {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  const hasOutput = chunks.length > 0 || images.length > 0 || result !== undefined || error;
  const btn =
    "rounded-md px-2.5 py-1 text-xs font-medium text-[#c8cde0] hover:bg-white/10 hover:text-white transition";

  return (
    <div ref={rootRef} data-codecell data-wide data-runs={runs} className="not-prose my-4 overflow-hidden rounded-xl border border-border bg-[#282c34] shadow-lg shadow-black/30">
      <div className="flex items-center gap-1 border-b border-white/10 bg-black/20 px-3 py-1.5">
        <span className="mr-2 flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </span>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="flex min-w-0 items-center gap-1.5 rounded-md px-1 py-0.5 font-mono text-xs text-[#c8cde0] hover:bg-white/10"
          title={open ? t("hideCode") : t("showCode")}
        >
          <span className={`text-[#22d3ee] transition ${open ? "rotate-90" : ""}`}>›</span>
          <span className="truncate">{title ?? "python"}</span>
          <span className="shrink-0 font-sans text-[11px] text-[#8b93ad]">· {open ? t("hideCode") : t("showCode")}</span>
        </button>
        <div className="ml-auto flex items-center gap-0.5">
          <button className={btn} onClick={copy} title={t("copyTitle")}>
            {copied ? t("copied") : t("copy")}
          </button>
          <button className={btn} onClick={() => setValue(code)} title={t("resetTitle")}>
            {t("reset")}
          </button>
          <button
            className={btn}
            onClick={() => {
              download();
              window.open("https://colab.research.google.com/", "_blank", "noopener");
            }}
            title="Google Colab"
          >
            Colab
          </button>
          {running ? (
            <button
              className="ml-1 rounded-md bg-red-500/90 px-3 py-1 text-xs font-semibold text-white hover:bg-red-500"
              onClick={restartPython}
            >
              {t("stop")}
            </button>
          ) : (
            <button
              className="ml-1 rounded-md bg-accent px-3 py-1 text-xs font-semibold text-white hover:brightness-110"
              onClick={run}
              title={t("runTitle")}
            >
              {t("run")}
            </button>
          )}
        </div>
      </div>
      {open && <Editor value={value} onChange={setValue} onRun={run} />}
      {(running || hasOutput) && (
        <div className="max-h-[32rem] overflow-auto border-t border-white/10 bg-[#1e2127] px-4 py-3 font-mono text-[13px] leading-relaxed">
          {running && (
            <div className="mb-1 flex items-center gap-2 text-[#22d3ee]">
              <span className="h-3 w-3 shrink-0 animate-spin rounded-full border-2 border-[#22d3ee] border-t-transparent" />
              {isLoading(loader.phase) ? (
                <>
                  <span className="truncate">
                    {loader.phase === "runtime" ? t("pythonFirstRun") : `${loader.text}…`}
                  </span>
                  <button
                    onClick={openLoaderDetails}
                    className="ml-auto shrink-0 rounded-md border border-[#22d3ee]/40 px-2 py-0.5 font-sans text-xs hover:bg-[#22d3ee]/10"
                  >
                    {t("details")}
                  </button>
                </>
              ) : (
                status
              )}
            </div>
          )}
          {chunks.map((c, i) => (
            <span key={i} className={`whitespace-pre-wrap ${c.kind === "err" ? "text-[#fcd34d]" : "text-[#e6e9f2]"}`}>
              {c.text}
            </span>
          ))}
          {result !== undefined && <div className="whitespace-pre-wrap text-[#6ee7b7]">{result}</div>}
          {images.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={i} src={`data:image/png;base64,${src}`} alt={`Plot ${i + 1}`} className="my-2 max-w-full rounded-lg bg-white" />
          ))}
          {error && <pre data-error className="whitespace-pre-wrap text-[#f87171]">{error}</pre>}
        </div>
      )}
    </div>
  );
}
