import { ContactPage } from "@/pages/contact";
import { getDictionary, pageMetadata, toLocale } from "@/shared/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">) {
  return pageMetadata(toLocale((await params).lang), "contact");
}

export default async function Page({ params }: PageProps<"/[lang]/contact">) {
  const lang = toLocale((await params).lang);
  return <ContactPage lang={lang} dict={getDictionary(lang)} />;
}
