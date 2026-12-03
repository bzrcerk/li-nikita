import type { Metadata } from "next";
import "@/app/styles/globals.css";
import { themeScript } from "@/features/toggle-theme";
import { siteConfig } from "@/shared/config";
import { locales } from "@/shared/i18n";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: "Nikita Li",
  alternates: { languages: Object.fromEntries(locales.map((l) => [l, `/${l}/`])) },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: themeScript adds the "dark" class before React hydrates (no flash before the redirect).
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-paper text-ink antialiased">{children}</body>
    </html>
  );
}
