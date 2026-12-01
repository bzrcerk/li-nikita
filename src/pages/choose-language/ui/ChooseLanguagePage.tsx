import { LocaleRedirect } from "@/features/switch-language";
import { locales, localeNames, getDictionary } from "@/shared/i18n";

/** `/`: redirects by JS; the links are the no-JS fallback (FR-10). */
export function ChooseLanguagePage() {
  return (
    <main id="main" className="grid min-h-dvh place-items-center p-6">
      <LocaleRedirect />
      <div className="text-center">
        <h1 className="text-3xl font-semibold">{getDictionary("en").meta.siteName}</h1>
        <ul className="mt-8 flex flex-col gap-3 sm:flex-row">
          {locales.map((locale) => (
            <li key={locale}>
              <a
                href={`/${locale}/`}
                hrefLang={locale}
                lang={locale}
                className="block rounded-lg border border-line px-6 py-3 hover:border-accent"
              >
                {localeNames[locale]}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
