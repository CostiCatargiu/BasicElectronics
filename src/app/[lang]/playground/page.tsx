import type { Metadata } from "next";
import Link from "next/link";
import { CircuitPlayground } from "@/components/demos/CircuitPlayground";
import { hasLocale } from "@/i18n/config";
import { getDictionary, getT } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[lang]/playground">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return { title: dict.playgroundTitle, description: dict.playgroundIntro };
}

export default async function PlaygroundPage() {
  const { t, locale } = await getT();
  return (
    <div className="mx-auto max-w-[1720px] px-4 py-10 sm:px-6">
      <p className="text-sm font-semibold tracking-wider text-accent-2 uppercase">{t("playgroundEyebrow")}</p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">{t("playgroundTitle")}</h1>
      <p className="mt-3 max-w-3xl text-lg text-foreground/70">
        {t("playgroundIntro")}{" "}
        <Link href={`/${locale}/lessons/circuit-playground`} className="text-accent-2 hover:underline">
          {t("playgroundLesson")}
        </Link>
      </p>
      <CircuitPlayground persist />
    </div>
  );
}
