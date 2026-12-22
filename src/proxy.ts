import { NextResponse, type NextRequest } from "next/server";
import { LANG_COOKIE, locales, pickLocale } from "@/i18n/config";

// Every page lives under /en or /ro. A path without a language gets the visitor's language first:
// the language they chose with the switcher, otherwise the one their browser asks for.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) return;
  const lang = pickLocale(request.cookies.get(LANG_COOKIE)?.value, request.headers.get("accept-language"));
  request.nextUrl.pathname = `/${lang}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Not the API, Next.js internals, or files with an extension (favicon, images in /public).
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
