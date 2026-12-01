import { ExperiencePage } from "@/pages/experience";
import { getDictionary, pageMetadata, toLocale } from "@/shared/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/experience">) {
  return pageMetadata(toLocale((await params).lang), "experience");
}

export default async function Page({ params }: PageProps<"/[lang]/experience">) {
  const lang = toLocale((await params).lang);
  return <ExperiencePage lang={lang} dict={getDictionary(lang)} />;
}
