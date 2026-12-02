import Link from "next/link";
import { pagePath, type Dictionary, type Locale } from "@/shared/i18n";
import { Icon } from "@/shared/ui";
import { PrerequisiteMap } from "@/widgets/prerequisite-map";
import { mapLabels } from "../lib/mapLabels";

/** Full-width version of the map from the Education page. */
export function EducationMapPage({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <div className="mx-auto w-full max-w-[110rem] px-4 pb-16 sm:px-6">
      {/* Compact header instead of PageHeader, so the graph starts above the fold. */}
      <header className="animate-rise py-6">
        <Link
          href={pagePath(lang, "education")}
          className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink"
        >
          <Icon name="arrowLeft" size={16} />
          {dict.map.back}
        </Link>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{dict.map.title}</h1>
        <p className="mt-2 max-w-3xl text-pretty text-muted">{dict.map.lead}</p>
      </header>
      <PrerequisiteMap lang={lang} labels={mapLabels(dict)} headingLevel={2} fullHeight />
    </div>
  );
}
