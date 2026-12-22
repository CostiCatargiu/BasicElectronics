import type { Metadata } from "next";
import { Dashboard } from "./Dashboard";
import { hasLocale } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/server";
import { getLessons } from "@/content/lessons";

export async function generateMetadata({ params }: PageProps<"/[lang]/teacher">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return { title: (await getDictionary(lang)).instructorDashboard };
}

export default async function TeacherPage() {
  const locale = await getLocale();
  return (
    <div className="mx-auto max-w-7xl px-5 py-12">
      <Dashboard lessons={getLessons(locale)} />
    </div>
  );
}
