import { plans, type Activity, type PlanHorizon } from "@/entities/activity";
import type { Dictionary, Locale } from "@/shared/i18n";
import { Container, Icon, PageHeader } from "@/shared/ui";

function Stop({ item, lang, label }: { item: Activity; lang: Locale; label?: string }) {
  return (
    <div className="reveal group flex h-full gap-4 rounded-2xl border border-line bg-paper-2 p-5 transition-colors duration-300 hover:border-accent">
      {item.icon && (
        <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-paper text-accent transition-transform duration-300 group-hover:scale-110">
          <Icon name={item.icon} size={24} />
        </span>
      )}
      <div className="min-w-0">
        {label && <p className="font-mono text-xs tracking-widest text-accent uppercase">{label}</p>}
        <h3 className="font-semibold">{item.title[lang]}</h3>
        {item.description && <p className="mt-1 text-sm text-muted">{item.description[lang]}</p>}
      </div>
    </div>
  );
}

/** Dot on the rail; `now` pulses. */
function Pin({ now }: { now?: boolean }) {
  return (
    <span aria-hidden="true" className="absolute top-6 -left-8 flex size-4 -translate-x-1/2 items-center justify-center">
      {now && <span className="absolute inset-0 animate-ping-3 rounded-full bg-accent opacity-60" />}
      <span className={`relative size-3 rounded-full ring-4 ring-paper ${now ? "bg-accent" : "border-2 border-accent bg-paper"}`} />
    </span>
  );
}

/** Roadmap: a route drawn while scrolling, from "you are here" to a fork between two career paths. */
export function PlansPage({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.plans;
  return (
    <Container>
      <PageHeader title={dict.nav.plans} lead={t.lead} />
      <div className="relative ml-8 pb-10">
        <span aria-hidden="true" className="absolute top-6 bottom-24 -left-8 w-px bg-line" />
        <span aria-hidden="true" className="route-draw absolute top-6 bottom-24 -left-8 w-px origin-top bg-accent" />

        <p className="relative mb-6 pt-4 font-mono text-sm text-accent">
          <Pin now />
          {t.now}
        </p>

        {(Object.keys(plans) as PlanHorizon[]).map((key) => {
          const steps = plans[key].filter((p) => !p.fork);
          const fork = plans[key].filter((p) => p.fork);
          return (
            <section key={key} aria-labelledby={key} className="mb-10">
              <h2 id={key} className="mb-4 font-mono text-sm tracking-widest text-muted uppercase">
                {t.sections[key]}
              </h2>
              <ol className="space-y-4">
                {steps.map((item) => (
                  <li key={item.title.en} className="relative">
                    <Pin />
                    <Stop item={item} lang={lang} />
                  </li>
                ))}
              </ol>
              {fork.length > 0 && (
                <div className="relative mt-4">
                  <Pin />
                  {/* The route splits: a branch line feeds both cards, with "or" between them. */}
                  <span aria-hidden="true" className="absolute top-6 -left-8 hidden h-px w-8 bg-accent md:block" />
                  <ul className="relative grid gap-4 md:grid-cols-2 md:gap-12">
                    {fork.map((item, i) => (
                      <li key={item.title.en} className="relative">
                        {i > 0 && (
                          <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full border border-accent bg-paper px-3 font-mono text-xs text-accent md:top-1/2 md:-left-6 md:-translate-y-1/2">
                            {t.or}
                          </span>
                        )}
                        <Stop item={item} lang={lang} label={`${t.route} ${String.fromCharCode(65 + i)}`} />
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          );
        })}
      </div>
    </Container>
  );
}
