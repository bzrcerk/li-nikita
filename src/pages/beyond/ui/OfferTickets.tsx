import type { Offer } from "@/entities/activity";
import type { Dictionary, Locale } from "@/shared/i18n";

/** Offers as admission tickets: stub with the university, perforation, and a stamp that presses on hover. */
export function OfferTickets({ items, lang, t }: { items: Offer[]; lang: Locale; t: Dictionary["beyond"] }) {
  return (
    <ul className="grid gap-4 select-none sm:grid-cols-2">
      {items.map((offer) => (
        <li
          key={offer.short.en}
          className="reveal group relative flex overflow-hidden rounded-2xl border border-line bg-paper-2 transition-[border-color,transform] duration-300 hover:-rotate-1 hover:border-accent"
        >
          <div className="min-w-0 flex-1 p-5">
            <p className="font-mono text-xs tracking-widest text-muted uppercase">{offer.city[lang]}</p>
            <h4 className="mt-1 font-mono text-3xl font-semibold">{offer.short[lang]}</h4>
            <p className="mt-1 text-sm text-pretty text-muted">{offer.name[lang]}</p>
          </div>
          {/* Perforation with punched notches (paper-coloured circles over the border). */}
          <div aria-hidden="true" className="relative w-px border-l border-dashed border-line">
            <span className="absolute -top-3 -left-3 size-6 rounded-full border border-line bg-paper" />
            <span className="absolute -bottom-3 -left-3 size-6 rounded-full border border-line bg-paper" />
          </div>
          <div className="grid w-32 shrink-0 place-items-center p-4">
            <p className="-rotate-12 rounded-lg border-2 border-accent px-2 py-1 text-center font-mono text-accent uppercase transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
              {offer.percent === 100 ? (
                <span className="block text-sm leading-tight font-semibold">{t.fullyFunded}</span>
              ) : (
                <>
                  <span className="block text-2xl font-semibold">−{offer.percent}%</span>
                  <span className="block text-[10px] leading-tight">{t.discount}</span>
                </>
              )}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
