import { HomePage } from "@/pages/home";
import { getDictionary, pageMetadata, toLocale } from "@/shared/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  return pageMetadata(toLocale((await params).lang), "home");
}

export default async function Page({ params }: PageProps<"/[lang]">) {
  const lang = toLocale((await params).lang);
  return <HomePage lang={lang} dict={getDictionary(lang)} />;
}
