import { getLessons, getModules } from "@/content/lessons";
import { courseOutline } from "@/lib/lessonOutline";
import { getLocale } from "@/i18n/server";
import { CourseNav } from "./CourseNav";

/** Module, lesson and section outline for the left side of a lesson page and the mobile menu. */
export async function CourseSidebar({ current }: { current?: string }) {
  const locale = await getLocale();
  return <CourseNav key={current ?? ""} modules={getModules(locale)} lessons={getLessons(locale)} outline={courseOutline(locale)} current={current} />;
}
