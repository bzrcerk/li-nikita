import { EducationPage } from "@/pages/education";
import { getDictionary, pageMetadata, toLocale } from "@/shared/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/education">) {
  return pageMetadata(toLocale((await params).lang), "education");
}

export default async function Page({ params }: PageProps<"/[lang]/education">) {
  const lang = toLocale((await params).lang);
  return <EducationPage lang={lang} dict={getDictionary(lang)} />;
}
