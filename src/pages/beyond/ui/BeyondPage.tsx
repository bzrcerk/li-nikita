import { ActivityList, activities, offers, type ActivityKind } from "@/entities/activity";
import type { Dictionary, Locale } from "@/shared/i18n";
import { Container, PageHeader, Section } from "@/shared/ui";
import { HobbyTiles } from "./HobbyTiles";
import { OfferTickets } from "./OfferTickets";

export function BeyondPage({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.beyond;
  const keys = Object.keys(activities) as ActivityKind[];
  return (
    <Container>
      <PageHeader title={dict.nav.beyond} lead={t.lead} />
      <nav aria-label={t.jump} className="mb-8 flex flex-wrap gap-2 select-none">
        {keys.map((key) => (
          <a
            key={key}
            href={`#${key}`}
            className="group flex items-center gap-2 rounded-full border border-line bg-paper-2 px-4 py-1.5 text-sm transition-colors hover:border-accent hover:text-accent"
          >
            {t.sections[key]}
            <span className="font-mono text-xs text-muted group-hover:text-accent">
              {activities[key].length + (key === "achievements" ? offers.length : 0)}
            </span>
          </a>
        ))}
      </nav>
      <Section id="hobbies" title={t.sections.hobbies}>
        <HobbyTiles items={activities.hobbies} lang={lang} />
      </Section>
      <Section id="achievements" title={t.sections.achievements}>
        <ActivityList items={activities.achievements} lang={lang} />
        <h3 className="mt-8 mb-4 font-semibold">{t.offersTitle}</h3>
        <OfferTickets items={offers} lang={lang} t={t} />
      </Section>
      <Section id="extracurricular" title={t.sections.extracurricular}>
        <ActivityList items={activities.extracurricular} lang={lang} />
      </Section>
    </Container>
  );
}
