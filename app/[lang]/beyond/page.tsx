import { BeyondPage } from "@/pages/beyond";
import { getDictionary, pageMetadata, toLocale } from "@/shared/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/beyond">) {
  return pageMetadata(toLocale((await params).lang), "beyond");
}

export default async function Page({ params }: PageProps<"/[lang]/beyond">) {
  const lang = toLocale((await params).lang);
  return <BeyondPage lang={lang} dict={getDictionary(lang)} />;
}
