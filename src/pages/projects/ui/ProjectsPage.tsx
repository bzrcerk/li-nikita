import { ProjectSheet, projects } from "@/entities/project";
import type { Dictionary, Locale } from "@/shared/i18n";
import { Container, PageHeader } from "@/shared/ui";

export function ProjectsPage({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const { lead, ...labels } = dict.projects;
  return (
    <Container>
      <PageHeader title={dict.nav.projects} lead={lead} />
      <nav aria-label={labels.register} className="mb-10 font-mono text-sm">
        <p className="mb-3 text-xs text-muted uppercase">{labels.register}</p>
        <ol className="flex flex-wrap gap-x-6 gap-y-2">
          {projects.map((project, i) => (
            <li key={project.name}>
              <a href={`#p-0${i + 1}`} className="group flex gap-2 hover:text-accent">
                <span className="text-accent">P-{String(i + 1).padStart(2, "0")}</span>
                <span className="underline-offset-4 group-hover:underline">{project.name}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <ul className="flex flex-col gap-10">
        {projects.map((project, i) => (
          <li key={project.name} className="reveal">
            <ProjectSheet
              project={project}
              lang={lang}
              labels={{ ...labels, newTab: dict.a11y.newTab }}
              no={i + 1}
              total={projects.length}
            />
          </li>
        ))}
      </ul>
    </Container>
  );
}
