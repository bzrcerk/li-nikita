import { EducationMapPage } from "@/pages/education";
import { getDictionary, pageMetadata, toLocale } from "@/shared/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/education/map">) {
  return pageMetadata(toLocale((await params).lang), "education/map");
}

export default async function Page({ params }: PageProps<"/[lang]/education/map">) {
  const lang = toLocale((await params).lang);
  return <EducationMapPage lang={lang} dict={getDictionary(lang)} />;
}
