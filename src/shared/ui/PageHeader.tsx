export function PageHeader({ eyebrow, title, lead }: { eyebrow?: string; title: string; lead?: string }) {
  return (
    <header className="relative isolate animate-rise py-12 sm:py-16">
      {/* L2 panel + grid offset (MOTION.md "Section headers"); decorative, desktop only. */}
      <div
        aria-hidden="true"
        className="parallax-view absolute inset-y-4 right-0 -z-10 hidden w-1/3 border border-line [--parallax-shift:40px] lg:block"
      >
        <span className="bg-grid-major absolute inset-0" />
        <span className="absolute top-0 left-0 h-6 w-px bg-accent" />
        <span className="absolute top-0 left-0 h-px w-6 bg-accent" />
      </div>
      {eyebrow && <p className="mb-3 font-mono text-sm text-accent">{eyebrow}</p>}
      <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{title}</h1>
      {lead && <p className="mt-4 max-w-2xl text-lg text-pretty text-muted">{lead}</p>}
    </header>
  );
}
