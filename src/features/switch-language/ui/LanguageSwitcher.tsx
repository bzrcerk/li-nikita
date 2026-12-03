"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, localeNames, localeShort, type Locale } from "@/shared/i18n";
import { LANG_STORAGE_KEY } from "../config";

/** Swaps the first path segment so the visitor stays on the same page. */
export function LanguageSwitcher({ current, label }: { current: Locale; label: string }) {
  const rest = (usePathname() ?? "/").split("/").slice(2).join("/");

  return (
    <nav aria-label={label}>
      <ul className="flex font-mono text-xs sm:gap-1">
        {locales.map((locale) => (
          <li key={locale}>
            <Link
              href={`/${locale}/${rest}`}
              hrefLang={locale}
              lang={locale}
              aria-current={locale === current ? "true" : undefined}
              onClick={() => {
                try {
                  localStorage.setItem(LANG_STORAGE_KEY, locale);
                } catch {}
              }}
              className="block px-1.5 py-1.5 text-muted hover:text-ink aria-[current]:font-bold aria-[current]:text-accent"
            >
              {/* Visible short name stays in the accessible name (WCAG 2.5.3 Label in Name). */}
              {localeShort[locale]}
              <span className="sr-only"> {localeNames[locale]}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
