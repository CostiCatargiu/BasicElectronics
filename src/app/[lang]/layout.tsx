import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ActiveNavList, NavList } from "@/components/NavLinks";
import { PythonLoaderPanel } from "@/components/python/PythonLoaderPanel";
import { SearchButton } from "@/components/SearchDialog";
import { ThemeToggle, themeScript } from "@/components/ThemeToggle";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { AccountMenu } from "@/components/AccountMenu";
import { MobileMenu } from "@/components/MobileMenu";
import { CourseSidebar } from "@/components/CourseSidebar";
import { SiteFooter } from "@/components/SiteFooter";
import { ReturnBar } from "@/components/ReturnBar";
import { I18nProvider } from "@/i18n/client";
import { ConfirmProvider } from "@/components/ui/Modal";
import { hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/server";
import { motionScript } from "@/lib/motion";
import "katex/dist/katex.min.css";
import "../globals.css";

// One file per font, not next/font/google: Google puts ă, ș and ț in a separate
// latin-ext file without the base letters, and Linux then hints them differently
// from a, s and t, so they look out of line with the rest of the text.
const geistSans = localFont({
  src: "../fonts/Geist-Variable.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const geistMono = localFont({
  src: "../fonts/GeistMono-Variable.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  adjustFontFallback: false,
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: { default: dict.siteName, template: `%s · ${dict.siteName}` },
    description: dict.siteDescription,
    alternates: { languages: { en: "/en", ro: "/ro" } },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const nav = [
    { href: `/${lang}/lessons`, label: dict.navCourse },
    { href: `/${lang}/playground`, label: dict.navPlayground },
    { href: `/${lang}/components`, label: dict.navComponents },
    { href: `/${lang}/formulas`, label: dict.navFormulas },
    { href: `/${lang}/glossary`, label: dict.navGlossary },
  ];

  return (
    <html
      lang={lang}
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <I18nProvider locale={lang} dict={dict}>
          <ConfirmProvider>
          <header className="sticky top-0 z-40 border-b border-border/60 bg-background/75 backdrop-blur">
            <nav className="mx-auto flex max-w-[1720px] items-center gap-3 px-4 py-2.5 sm:px-6">
              <MobileMenu>
                <div className="mb-6 space-y-1">
                  <Suspense fallback={<NavList items={nav} variant="menu" />}>
                    <ActiveNavList items={nav} variant="menu" />
                  </Suspense>
                </div>
                <CourseSidebar />
              </MobileMenu>
              <Link href={`/${lang}`} className="flex items-center gap-2 font-semibold tracking-tight">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-accent to-accent-2 text-base font-bold text-white">Ω</span>
                <span className="hidden sm:inline">{dict.siteName}</span>
              </Link>
              <div className="ml-4 hidden items-center gap-1 text-sm lg:flex">
                <Suspense fallback={<NavList items={nav} variant="bar" />}>
                  <ActiveNavList items={nav} variant="bar" />
                </Suspense>
              </div>
              <div className="ml-auto flex items-center gap-2">
                <SearchButton />
                <LanguageSwitcher />
                <ThemeToggle />
                <AccountMenu />
              </div>
            </nav>
          </header>
          <main className="flex-1">{children}</main>
          <ReturnBar />
          <PythonLoaderPanel />
          <SiteFooter />
          </ConfirmProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
