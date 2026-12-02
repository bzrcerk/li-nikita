import { Timeline, experience } from "@/entities/experience";
import type { Dictionary, Locale } from "@/shared/i18n";
import { Container, PageHeader, Section, type IconName } from "@/shared/ui";
import { ExperienceChart } from "./ExperienceChart";
import { HftAreas } from "./HftAreas";
import { TeachingResults } from "./TeachingResults";

const areaIcons = { backend: "server", mobile: "smartphone", frontend: "monitor", cicd: "workflow" } as const satisfies Record<
  keyof Dictionary["experience"]["areas"],
  IconName
>;

export function ExperiencePage({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.experience;
  const areas = (Object.keys(areaIcons) as (keyof typeof areaIcons)[]).map((key) => ({
    key,
    icon: areaIcons[key],
    title: dict.home.now.areas[key],
    text: t.areas[key],
  }));

  return (
    <Container>
      <PageHeader title={dict.nav.experience} lead={t.lead} />
      <ExperienceChart items={experience} lang={lang} label={t.chartLabel} />
      <Section id="timeline" title={t.timelineTitle}>
        <Timeline
          items={experience}
          lang={lang}
          presentLabel={t.present}
          extra={(item) => item.id === "hft" && <HftAreas areas={areas} label={dict.home.now.areasLabel} />}
        />
      </Section>
      <Section id="teaching" title={t.teaching.title}>
        <TeachingResults t={t.teaching} />
      </Section>
    </Container>
  );
}
