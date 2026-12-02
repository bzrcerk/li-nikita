import type { Metadata } from "next";
import "@/app/styles/globals.css";
import { themeScript } from "@/features/toggle-theme";
import { siteConfig } from "@/shared/config";
import { getDictionary, locales, toLocale } from "@/shared/i18n";
import { SiteFooter } from "@/widgets/site-footer";
import { SiteHeader } from "@/widgets/site-header";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const dict = getDictionary(toLocale((await params).lang));
  return {
    metadataBase: new URL(siteConfig.url),
    title: { template: `%s · ${dict.meta.siteName}`, default: dict.meta.siteName },
    description: dict.meta.pages.home.description,
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[lang]">) {
  const lang = toLocale((await params).lang);
  const dict = getDictionary(lang);

  return (
    // suppressHydrationWarning: themeScript adds the "dark" class before React hydrates.
    <html lang={lang} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-dvh flex-col bg-paper text-ink antialiased">
        <a
          href="#main"
          className="sr-only z-20 rounded bg-ink px-4 py-2 text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          {dict.a11y.skip}
        </a>
        <SiteHeader lang={lang} dict={dict} />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <SiteFooter dict={dict} />
      </body>
    </html>
  );
}
