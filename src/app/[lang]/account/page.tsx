import type { Metadata } from "next";
import { AccountView } from "./AccountView";
import { hasLocale } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/server";
import { getLessons, getModules } from "@/content/lessons";

export async function generateMetadata({ params }: PageProps<"/[lang]/account">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return { title: (await getDictionary(lang)).myProgress };
}

export default async function AccountPage() {
  const locale = await getLocale();
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
      <AccountView lessons={getLessons(locale)} modules={getModules(locale)} />
    </div>
  );
}
