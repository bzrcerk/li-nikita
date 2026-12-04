import Image from "next/image";
import Link from "next/link";
import { projects } from "@/entities/project";
import { pagePath, type Dictionary, type Locale } from "@/shared/i18n";
import { Container, Icon } from "@/shared/ui";
import { BlueprintCursor } from "./BlueprintCursor";

const featured = projects.filter((p) => p.featured);

/** First screen: name + program, CTA, portrait (IMG-01), featured projects strip. */
export function HomeHero({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const projectsHref = pagePath(lang, "projects");

  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      {/* Decorative layers (MOTION.md), back to front: L0 fine grid, L1 major grid, L2 architectural panels. Text (L3) never moves. */}
      <div aria-hidden="true" className="bg-grid-fine parallax absolute inset-0 -z-10 [--parallax-shift:18px]" />
      <div aria-hidden="true" className="bg-grid-major parallax absolute inset-0 -z-10 [--parallax-shift:36px]" />
      <svg
        aria-hidden="true"
        viewBox="0 0 600 600"
        fill="none"
        className="parallax absolute top-16 right-[-6%] -z-10 hidden size-[36rem] text-line [--parallax-shift:84px] md:block"
      >
        <g stroke="currentColor" strokeWidth="1">
          <rect x="80" y="60" width="360" height="240" />
          <rect x="200" y="200" width="320" height="300" />
          <path d="M80 360h360M80 352v16M440 352v16" />
          <path d="M40 60v240M32 60h16M32 300h16" />
          <path d="M200 200l320 300" strokeDasharray="4 6" />
        </g>
        <g stroke="var(--accent)" strokeWidth="1.5">
          <path d="M520 160v40h-40" />
          <circle cx="200" cy="200" r="6" />
        </g>
      </svg>
      <BlueprintCursor />

      <Container className="flex min-h-[calc(100dvh-4rem)] flex-col justify-between gap-10 pt-12 pb-8 md:pt-20">
        <div className="relative grid flex-1 gap-10 md:grid-cols-[55%_1fr]">
          <div className="animate-rise">
            <p className="mb-4 font-mono text-sm text-accent">{dict.home.role}</p>
            <h1 id="hero-title" className="text-6xl leading-[0.9] font-bold tracking-tighter sm:text-7xl lg:text-9xl">
              {dict.meta.siteName}
            </h1>
            <p className="mt-6 max-w-xl text-2xl font-light text-balance sm:text-3xl">{dict.home.tagline}</p>
            <span aria-hidden="true" className="mt-8 block h-px w-20 bg-accent" />
            <p className="mt-6 max-w-lg text-pretty text-muted">{dict.home.intro}</p>
            <Link
              href={projectsHref}
              className="group mt-8 inline-flex items-center gap-3 rounded-lg bg-cta px-6 py-3 font-medium text-cta-ink"
            >
              {dict.home.cta}
              <Icon name="arrowRight" className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Portrait fills the hero height on desktop (3:4, head and shoulders); on mobile a 4:5 crop under the text. */}
          <div className="parallax [--parallax-shift:100px] md:absolute md:inset-y-0 md:right-0 md:max-w-[45%]">
            <Image
              preload
              src="/images/home/hero.webp"
              alt={dict.home.photoAlt}
              width={1085}
              height={1450}
              sizes="(min-width: 768px) 45vw, 100vw"
              className="aspect-4/5 w-full rounded-2xl border border-line object-cover object-top shadow-[0_24px_48px_-24px] shadow-ink/40 md:aspect-3/4 md:h-full md:w-auto"
            />
          </div>
        </div>

        <div className="animate-rise rounded-2xl border border-line bg-paper-2/80 p-4 backdrop-blur [animation-delay:150ms] sm:p-6">
          <h2 className="mb-4 font-mono text-xs tracking-widest text-muted uppercase">{dict.home.featuredTitle}</h2>
          <ul className="grid gap-4 sm:grid-cols-2 sm:divide-x sm:divide-line">
            {featured.map((project) => (
              <li key={project.name} className="sm:pr-4 sm:last:pr-0 sm:[&:not(:first-child)]:pl-4">
                <Link href={projectsHref} className="group flex items-center gap-4">
                  <span className="text-lg leading-snug font-semibold text-balance">{project.name}</span>
                  <Icon
                    name="arrowRight"
                    className="ml-auto shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
