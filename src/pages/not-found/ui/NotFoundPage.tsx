import { locales, getDictionary } from "@/shared/i18n";

/** One static /404.html serves every locale, so the message is shown in all three (FR-12). */
export function NotFoundPage() {
  return (
    <main id="main" className="grid min-h-dvh place-items-center p-6">
      <div className="text-center">
        <h1 className="font-mono text-6xl text-accent">404</h1>
        <ul className="mt-8 flex flex-col gap-6 sm:flex-row">
          {locales.map((locale) => {
            const { title, text, home } = getDictionary(locale).notFound;
            return (
              <li key={locale} lang={locale} className="max-w-60">
                <h2 className="text-lg font-semibold">{title}</h2>
                <p className="mt-1 text-sm text-muted">{text}</p>
                <a
                  href={`/${locale}/`}
                  hrefLang={locale}
                  className="mt-4 inline-block rounded-lg border border-line px-5 py-2 hover:border-accent"
                >
                  {home}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </main>
  );
}
