import { channels } from "@/entities/contact";
import { spokenLanguages } from "@/entities/education";
import { contacts } from "@/shared/config";
import type { Dictionary, Locale } from "@/shared/i18n";
import { Container, Icon, PageHeader, Section } from "@/shared/ui";
import { CopyEmail } from "./CopyEmail";
import { LocalTime } from "./LocalTime";

export function ContactPage({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.contact;
  const stamp = [
    { label: t.stamp.location, value: t.stamp.locationValue },
    { label: t.stamp.time, value: <LocalTime /> },
    { label: t.stamp.languages, value: spokenLanguages.map((l) => l.name[lang]).join(" · ") },
  ];
  return (
    <Container>
      <PageHeader title={dict.nav.contact} lead={t.lead} />

      {/* Email as the drawing itself, the facts as its title block in the corner. */}
      <div className="relative isolate mb-12 grid overflow-hidden rounded-2xl border border-line bg-paper-2 lg:grid-cols-[1fr_20rem]">
        <span aria-hidden="true" className="bg-grid-fine absolute inset-0 -z-10" />
        <div className="flex flex-col gap-6 p-6 sm:p-10">
          <p className="font-mono text-sm text-accent">{t.emailLabel}</p>
          <a
            href={`mailto:${contacts.email}`}
            className="w-fit text-3xl font-semibold tracking-tight break-all decoration-accent decoration-2 underline-offset-8 hover:underline sm:text-5xl"
          >
            {contacts.email}
          </a>
          <div className="flex flex-wrap gap-3">
            <a
              href={`mailto:${contacts.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-cta px-5 py-2.5 text-sm font-medium text-cta-ink transition-opacity hover:opacity-90"
            >
              <Icon name="mail" size={16} />
              {t.compose}
            </a>
            <CopyEmail email={contacts.email} copy={t.copy} copied={t.copied} />
          </div>
        </div>
        <dl
          aria-label={t.stamp.title}
          className="divide-y divide-line border-t border-line bg-paper font-mono text-sm lg:border-t-0 lg:border-l"
        >
          {stamp.map((row) => (
            <div key={row.label} className="grid gap-1 px-6 py-4">
              <dt className="text-xs tracking-widest text-muted uppercase">{row.label}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <Section id="channels" title={t.channelsTitle}>
        <ul className="grid gap-4 sm:grid-cols-3">
          {channels.map((c, i) => {
            return (
              <li key={c.name}>
                <a
                  href={c.href}
                  {...(c.external && { target: "_blank", rel: "noopener noreferrer" })}
                  className="reveal group relative isolate flex h-full min-h-48 flex-col justify-between gap-8 overflow-hidden rounded-2xl border border-line bg-paper-2 p-6 transition-colors duration-300 hover:border-accent"
                >
                  <span
                    aria-hidden="true"
                    className="bg-grid-fine absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  {/* Blueprint corner ticks spread out on hover. */}
                  <span aria-hidden="true" className="absolute top-3 left-3 size-4 border-t border-l border-accent transition-transform duration-300 group-hover:-translate-1" />
                  <span aria-hidden="true" className="absolute right-3 bottom-3 size-4 border-r border-b border-accent transition-transform duration-300 group-hover:translate-1" />
                  <span className="flex items-start justify-between">
                    <span className="grid size-14 place-items-center rounded-2xl border border-line bg-paper text-accent transition-transform duration-300 group-hover:-rotate-6">
                      <Icon name={c.icon} size={24} />
                    </span>
                    <span aria-hidden="true" className="font-mono text-xs text-muted">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </span>
                  <span>
                    <span className="block text-xl font-semibold">{c.name}</span>
                    <span className="mt-1 flex items-center gap-2 font-mono text-sm break-all text-muted group-hover:text-accent">
                      {c.value}
                      <Icon name={c.external ? "arrowUpRight" : "arrowRight"} size={16} className="shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                    {c.external && <span className="sr-only"> ({dict.a11y.newTab})</span>}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section id="privacy" title={t.privacyTitle}>
        <ol className="grid max-w-3xl gap-3">
          {t.privacy.map((line, i) => (
            <li key={line} className="flex gap-4">
              <span aria-hidden="true" className="font-mono text-sm text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              {line}
            </li>
          ))}
        </ol>
      </Section>
    </Container>
  );
}
