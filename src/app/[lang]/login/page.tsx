import type { Metadata } from "next";
import { LoginForm } from "./LoginForm";
import { hasLocale } from "@/i18n/config";
import { getDictionary, getT } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[lang]/login">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return { title: (await getDictionary(lang)).signIn };
}

export default async function LoginPage() {
  const { t } = await getT();
  return (
    <div className="mx-auto grid max-w-5xl items-center gap-10 px-5 py-16 md:grid-cols-2">
      <div className="hidden md:block">
        <h1 className="text-4xl font-bold tracking-tight">
          {t("loginA")} <span className="gradient-text">{t("loginB")}</span>.
        </h1>
        <ul className="mt-6 space-y-3 text-foreground/75">
          <li>✓ {t("login1")}</li>
          <li>✓ {t("login2")}</li>
          <li>✓ {t("login3")}</li>
        </ul>
        <p className="mt-6 text-sm text-foreground/50">{t("loginNote")}</p>
      </div>
      <LoginForm />
    </div>
  );
}
