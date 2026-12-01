import { ProjectsPage } from "@/pages/projects";
import { getDictionary, pageMetadata, toLocale } from "@/shared/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/projects">) {
  return pageMetadata(toLocale((await params).lang), "projects");
}

export default async function Page({ params }: PageProps<"/[lang]/projects">) {
  const lang = toLocale((await params).lang);
  return <ProjectsPage lang={lang} dict={getDictionary(lang)} />;
}
