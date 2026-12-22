"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { register, signIn } from "@/lib/user";
import { useI18n } from "@/i18n/client";

export function LoginForm() {
  const { t, href } = useI18n();
  const router = useRouter();
  const [mode, setMode] = useState<"signin" | "register">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [classCode, setClassCode] = useState("");
  const [needsCode, setNeedsCode] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetch("/api/auth/config")
      .then((r) => r.json())
      .then((c: { classCodeRequired: boolean }) => setNeedsCode(c.classCodeRequired))
      .catch(() => {});
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const user = mode === "signin" ? await signIn(email, password) : await register({ name, email, password, classCode });
      router.push(href(user.role === "teacher" ? "/teacher" : "/lessons"));
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  }

  const input =
    "w-full rounded-lg border border-border bg-inset px-3 py-2.5 text-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20";

  return (
    <form onSubmit={submit} className="rounded-2xl border border-border bg-panel p-6 shadow-xl shadow-black/20">
      <div className="mb-6 grid grid-cols-2 rounded-lg bg-inset p-1 text-sm">
        {(["signin", "register"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => {
              setMode(m);
              setError("");
            }}
            className={`rounded-md py-2 font-medium transition ${mode === m ? "bg-panel shadow" : "text-foreground/60 hover:text-foreground"}`}
          >
            {m === "signin" ? t("tabSignIn") : t("tabRegister")}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {mode === "register" && (
          <label className="block text-sm">
            <span className="mb-1 block text-foreground/70">{t("fullName")}</span>
            <input className={input} value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" />
          </label>
        )}
        <label className="block text-sm">
          <span className="mb-1 block text-foreground/70">{t("email")}</span>
          <input className={input} type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
        </label>
        <label className="block text-sm">
          <span className="mb-1 block text-foreground/70">{t("password")} {mode === "register" && <span className="text-foreground/40">{t("passwordHint")}</span>}</span>
          <input
            className={input}
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={mode === "register" ? 8 : undefined}
            autoComplete={mode === "signin" ? "current-password" : "new-password"}
          />
        </label>
        {mode === "register" && needsCode && (
          <label className="block text-sm">
            <span className="mb-1 block text-foreground/70">{t("accessCode")} <span className="text-foreground/40">{t("accessCodeHint")}</span></span>
            <input className={input} value={classCode} onChange={(e) => setClassCode(e.target.value)} autoComplete="off" />
          </label>
        )}
      </div>

      {error && <p className="mt-4 rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-300">{error}</p>}

      <button
        type="submit"
        disabled={busy}
        className="mt-6 w-full rounded-lg bg-gradient-to-r from-accent to-accent-2 py-2.5 font-semibold text-white shadow-lg shadow-accent/25 hover:brightness-110 disabled:opacity-60"
      >
        {busy ? t("pleaseWait") : mode === "signin" ? t("tabSignIn") : t("tabRegister")}
      </button>
    </form>
  );
}
