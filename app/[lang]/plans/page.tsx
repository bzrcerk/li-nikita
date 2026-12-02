import { PlansPage } from "@/pages/plans";
import { getDictionary, pageMetadata, toLocale } from "@/shared/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/plans">) {
  return pageMetadata(toLocale((await params).lang), "plans");
}

export default async function Page({ params }: PageProps<"/[lang]/plans">) {
  const lang = toLocale((await params).lang);
  return <PlansPage lang={lang} dict={getDictionary(lang)} />;
}
