import type { Metadata } from "next";
import "@/app/styles/globals.css";
import { themeScript } from "@/features/toggle-theme";
import { NotFoundPage } from "@/pages/not-found";

export const metadata: Metadata = { title: "404 · Nikita Li", robots: { index: false } };

export default function GlobalNotFound() {
  return (
    // suppressHydrationWarning: themeScript adds the "dark" class before React hydrates.
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-paper text-ink antialiased">
        <NotFoundPage />
      </body>
    </html>
  );
}
