import { getLessons } from "@/content/lessons";

export async function GET() {
  return Response.json({ lessons: getLessons("en") });
}
