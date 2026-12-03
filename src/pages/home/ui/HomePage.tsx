import Link from "next/link";
import { studyYears, totalSemesters, university } from "@/entities/education";
import { projects } from "@/entities/project";
import { progress } from "@/entities/subject";
import { skills } from "@/shared/config";
import { pagePath, type Dictionary, type Locale } from "@/shared/i18n";
import { Container, Icon, Section, type IconName } from "@/shared/ui";
import { HomeHero } from "./HomeHero";
import { MotionPause } from "./MotionPause";

const half = Math.ceil(skills.length / 2);
const skillRows = [skills.slice(0, half), skills.slice(half)];

const workAreas = [
  ["backend", "server"],
  ["mobile", "smartphone"],
  ["frontend", "monitor"],
  ["cicd", "workflow"],
] as const satisfies readonly (readonly [keyof Dictionary["home"]["now"]["areas"], IconName])[];

// Middle of the current semester on the start→end line.
const studyDone = ((progress.current - 0.5) / totalSemesters) * 100;

function NowCard({ icon, title, subtitle, children }: { icon: IconName; title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <div className="reveal rounded-2xl border border-line p-6">
      <div className="flex items-center gap-4">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-paper-2 text-accent">
          <Icon name={icon} size={24} />
        </span>
        <div>
          <p className="text-lg leading-snug font-semibold">{title}</p>
          {subtitle && <p className="mt-0.5 text-sm text-muted">{subtitle}</p>}
        </div>
      </div>
      {children}
    </div>
  );
}

const sections = ["education", "experience", "projects", "beyond", "plans", "contact"] as const;

export function HomePage({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const now = dict.home.now;
  const overview = dict.education.overview;
  const tiles: { href: string; icon: IconName; value?: number; label: string; accent?: boolean }[] = [
    { href: pagePath(lang, "education"), icon: "credits", value: progress.ects, label: overview.ects },
    { href: pagePath(lang, "education"), icon: "courses", value: progress.courses, label: overview.courses },
    { href: pagePath(lang, "projects"), icon: "projects", value: projects.length, label: dict.nav.projects },
    { href: pagePath(lang, "education/map"), icon: "graph", label: dict.map.title, accent: true },
  ];

  return (
    <>
      <HomeHero lang={lang} dict={dict} />
      <Container>

        <Section id="now" title={dict.home.nowTitle}>
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="space-y-4">
              {/* Study: blueprint dimension line start → end, one tick per semester, dot on the current one. */}
              <NowCard icon="study" title={now.study} subtitle={university.program[lang]}>
                <div className="mt-5 flex items-center gap-3 font-mono text-xs text-muted">
                  <span>{studyYears.start}</span>
                  <span aria-hidden="true" className="relative flex h-3 flex-1 items-center">
                    <span className="absolute inset-x-0 h-px bg-line" />
                    <span className="absolute left-0 h-px bg-accent" style={{ width: `${studyDone}%` }} />
                    {Array.from({ length: totalSemesters + 1 }, (_, i) => (
                      <span
                        key={i}
                        className="absolute h-2 w-px -translate-x-1/2 bg-line"
                        style={{ left: `${(i / totalSemesters) * 100}%` }}
                      />
                    ))}
                    <span className="absolute size-2.5 -translate-x-1/2 rounded-full bg-accent ring-4 ring-paper" style={{ left: `${studyDone}%` }}>
                      <span className="absolute inset-0 animate-ping-3 rounded-full bg-accent opacity-60" />
                    </span>
                  </span>
                  <span>{studyYears.end}</span>
                </div>
              </NowCard>

              {/* HFT work drawn as a CI pipeline: a pulse runs along the rail and lights each stage in turn (delay = 0.85s × index, synced with the 3.2s pulse). */}
              <NowCard icon="work" title={now.work}>
                <div className="relative mt-6 select-none">
                  {/* Decorative rail; kept outside <ol>, which may only contain <li>. */}
                  <span aria-hidden="true" className="absolute top-5 right-[12.5%] left-[12.5%] h-px overflow-hidden bg-line">
                    <span className="absolute inset-y-0 left-0 w-1/4 animate-pipeline bg-linear-to-r from-transparent via-accent to-transparent" />
                  </span>
                  <ol aria-label={now.areasLabel} className="relative grid grid-cols-4 gap-2">
                    {workAreas.map(([key, icon], i) => (
                      <li key={key} className="flex flex-col items-center gap-2 text-center">
                        <span className="relative grid size-10 place-items-center rounded-full border border-line bg-paper-2 text-accent">
                          <span
                            aria-hidden="true"
                            className="absolute -inset-px animate-stage rounded-full border border-accent opacity-0"
                            style={{ animationDelay: `${i * 0.85}s` }}
                          />
                          <Icon name={icon} />
                        </span>
                        <span className="text-xs leading-tight sm:text-sm">{now.areas[key]}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </NowCard>
            </div>

            {/* Stat tiles; the last one is the call to action for the prerequisite map. */}
            <ul className="grid grid-cols-2 gap-4 select-none md:grid-cols-4 lg:grid-cols-2 lg:grid-rows-2">
              {tiles.map(({ href, icon, value, label, accent }) => (
                <li key={label} className="reveal">
                  <Link
                    href={href}
                    className={`group flex h-full min-h-36 flex-col justify-between gap-4 rounded-2xl border p-5 transition-colors ${
                      accent ? "border-cta bg-cta text-cta-ink" : "border-line bg-paper-2 hover:border-accent"
                    }`}
                  >
                    <span className="flex items-start justify-between">
                      <span
                        className={`grid size-10 place-items-center rounded-xl ${
                          accent ? "bg-cta-ink/10" : "border border-line bg-paper text-accent"
                        }`}
                      >
                        <Icon name={icon} />
                      </span>
                      <Icon
                        name="arrowRight"
                        className={`transition-transform group-hover:translate-x-1 ${accent ? "" : "text-muted group-hover:text-accent"}`}
                      />
                    </span>
                    <span>
                      {value !== undefined && <span className="block font-mono text-4xl font-semibold">{value}</span>}
                      <span className={`mt-1 block text-sm leading-snug ${accent ? "font-semibold" : "text-muted"}`}>{label}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <Section id="sections" title={dict.home.sectionsTitle}>
          <ul className="grid gap-4 sm:grid-cols-2">
            {sections.map((key, i) => (
              <li key={key} className="reveal">
                {/* Blueprint card: corner brackets close in and the arrow slides on hover/focus. */}
                <Link
                  href={pagePath(lang, key)}
                  className="group relative flex h-full items-start gap-5 select-none overflow-hidden rounded-lg border border-line p-5 transition-colors before:absolute before:top-2 before:left-2 before:size-3 before:border-t before:border-l before:border-accent before:opacity-0 before:transition-all after:absolute after:right-2 after:bottom-2 after:size-3 after:border-r after:border-b after:border-accent after:opacity-0 after:transition-all hover:border-accent/60 hover:bg-paper-2 hover:before:top-1 hover:before:left-1 hover:before:opacity-100 hover:after:right-1 hover:after:bottom-1 hover:after:opacity-100 focus-visible:before:opacity-100 focus-visible:after:opacity-100"
                >
                  <span aria-hidden="true" className="font-mono text-sm text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1">
                    <span className="font-semibold">{dict.nav[key]}</span>
                    <span className="mt-1 block text-sm text-muted">{dict.home.sections[key]}</span>
                  </span>
                  <Icon
                    name="arrowRight"
                    className="mt-0.5 shrink-0 -translate-x-2 text-accent opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="skills" title={dict.home.skillsTitle}>
          {/* Two marquee rows in opposite directions; each list is rendered twice for a seamless loop, the copy is hidden from AT.
              Hover or the pause button stops the rows; under reduced motion the copy is hidden and the list wraps statically. */}
          <MotionPause label={dict.home.pauseMotion}>
            <div className="space-y-3">
              {skillRows.map((row, r) => (
                <div
                  key={r}
                  className="group/row flex overflow-hidden select-none mask-x-from-85% mask-x-to-100% motion-reduce:mask-none"
                >
                  {[false, true].map((copy) => (
                    <ul
                      key={String(copy)}
                      aria-hidden={copy || undefined}
                      className={`flex shrink-0 animate-marquee gap-3 py-2 pr-3 group-hover/row:[animation-play-state:paused] group-data-paused/marquee:[animation-play-state:paused] motion-reduce:shrink motion-reduce:flex-wrap ${
                        r % 2 ? "[animation-direction:reverse] [animation-duration:38s]" : ""
                      } ${copy ? "motion-reduce:hidden" : ""}`}
                    >
                      {row.map(({ name, icon }) => (
                        <li key={name}>
                          <span className="group flex items-center gap-2 rounded-full border border-line bg-paper-2 py-2 pr-4 pl-2 shadow-[0_6px_16px_-10px] shadow-ink/40 transition-all hover:-translate-y-1 hover:border-accent hover:shadow-accent/60">
                            <span className="grid size-7 place-items-center rounded-full bg-paper text-muted transition-colors group-hover:text-accent">
                              <Icon name={icon} size={16} />
                            </span>
                            <span className="font-mono text-sm whitespace-nowrap">{name}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  ))}
                </div>
              ))}
            </div>
          </MotionPause>
        </Section>
      </Container>
    </>
  );
}
