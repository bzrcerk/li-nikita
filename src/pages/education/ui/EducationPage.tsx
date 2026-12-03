import Link from "next/link";
import { highSchool, spokenLanguages, totalSemesters, university } from "@/entities/education";
import { progress, SemesterList, semesters } from "@/entities/subject";
import { pagePath, type Dictionary, type Locale } from "@/shared/i18n";
import { Container, Icon, PageHeader, Section } from "@/shared/ui";
import { PrerequisiteMap } from "@/widgets/prerequisite-map";
import { mapLabels } from "../lib/mapLabels";
import { fill } from "@/shared/lib";

const sectionTitle = "mb-6 font-mono text-sm tracking-widest text-muted uppercase";
const card = "rounded-2xl border border-line bg-paper-2 p-6";

export function EducationPage({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.education;
  const facts = [
    [t.labels.degree, university.degree[lang]],
    [t.labels.program, university.program[lang]],
    [t.labels.years, university.years[lang]],
  ];

  const { current } = progress;
  const stats = [
    [t.overview.ects, progress.ects],
    [t.overview.courses, progress.courses],
  ] as const;

  const jumpLinks = [
    ["university", t.universityTitle],
    ["languages", t.languagesTitle],
    ["prerequisite-map", dict.map.title],
    ["subjects", t.subjectsTitle],
  ];

  return (
    <Container>
      <PageHeader title={dict.nav.education} lead={t.lead} />

      <nav aria-label={t.onThisPage} className="-mt-4 mb-10">
        <ul className="flex flex-wrap gap-2">
          {jumpLinks.map(([id, label]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="inline-block rounded-full border border-line px-3 py-1 text-sm text-muted hover:border-accent hover:text-ink"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section aria-labelledby="progress" className="border-t border-line py-10">
        <h2 id="progress" className={sectionTitle}>
          {t.overview.title}
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-[2fr_1fr_1fr]">
          <div className={`${card} col-span-2 sm:col-span-1`}>
            <p className="text-2xl font-semibold">
              {fill(t.overview.current, { n: current, total: totalSemesters })}
            </p>
            {/* Decorative: the sentence above carries the same information. */}
            <div aria-hidden="true" className="mt-4 flex gap-1.5">
              {Array.from({ length: totalSemesters }, (_, i) => (
                <span
                  key={i}
                  className={`h-2 flex-1 rounded-full ${
                    i + 1 < current ? "bg-ink" : i + 1 === current ? "bg-accent" : "border border-line"
                  }`}
                />
              ))}
            </div>
          </div>
          {stats.map(([label, value]) => (
            <div key={label} className={card}>
              <p className="font-mono text-3xl font-semibold">{value}</p>
              <p className="mt-1 text-sm text-muted">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="grid gap-x-6 border-t border-line py-10 lg:grid-cols-[2fr_1fr]">
        <section aria-labelledby="university" className="flex flex-col">
          <h2 id="university" className={sectionTitle}>
            {t.universityTitle}
          </h2>
          <div className={`${card} flex-1`}>
            <p className="text-xl font-semibold text-balance">{university.name[lang]}</p>
            <dl className="mt-4 divide-y divide-line border-t border-line">
              {facts.map(([label, value]) => (
                <div key={label} className="grid gap-1 py-3 sm:grid-cols-[9rem_1fr]">
                  <dt className="text-sm text-muted">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section aria-labelledby="high-school" className="mt-10 flex flex-col lg:mt-0">
          <h2 id="high-school" className={sectionTitle}>
            {t.highSchoolTitle}
          </h2>
          <div className={`${card} flex-1`}>
            <p className="text-xl font-semibold">{highSchool.name[lang]}</p>
            <p className="mt-4 border-t border-line pt-3 text-sm text-muted">{t.activities}</p>
            <ul className="mt-2 space-y-1">
              {highSchool.activities.map((a) => (
                <li key={a.en} className="flex gap-2">
                  <span aria-hidden="true" className="text-accent">
                    —
                  </span>
                  {a[lang]}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      <Section id="languages" title={t.languagesTitle}>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {spokenLanguages.map(({ name, level, scale }) => (
            <li key={name.en} className={card}>
              <p className="font-medium">{name[lang]}</p>
              <p className="font-mono text-sm text-muted">{level[lang]}</p>
              {/* A1…C2 as six segments; the level text above is the accessible value. */}
              <div aria-hidden="true" className="mt-3 flex gap-1">
                {Array.from({ length: 6 }, (_, i) => (
                  <span key={i} className={`h-1.5 flex-1 rounded-full ${i < scale ? "bg-accent" : "bg-line"}`} />
                ))}
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="prerequisite-map" title={dict.map.title}>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <p className="max-w-2xl text-muted">{dict.map.lead}</p>
          <Link
            href={pagePath(lang, "education/map")}
            className="inline-flex items-center gap-2 text-sm font-medium underline-offset-4 hover:underline"
          >
            <Icon name="maximize" size={16} />
            {dict.map.openFull}
          </Link>
        </div>
        <PrerequisiteMap lang={lang} labels={mapLabels(dict)} />
      </Section>

      <Section id="subjects" title={t.subjectsTitle}>
        <p className="mb-6 text-sm text-muted">{t.subjectsNote}</p>
        <SemesterList
          semesters={semesters}
          lang={lang}
          labels={{ semester: t.semester, courses: t.courses, status: t.status }}
        />
      </Section>
    </Container>
  );
}
