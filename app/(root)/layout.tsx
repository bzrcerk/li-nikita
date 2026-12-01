import type { Metadata } from "next";
import "@/app/styles/globals.css";
import { siteConfig } from "@/shared/config";
import { locales } from "@/shared/i18n";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: "Nikita Li",
  alternates: { languages: Object.fromEntries(locales.map((l) => [l, `/${l}/`])) },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="bg-paper text-ink antialiased">{children}</body>
    </html>
  );
}
