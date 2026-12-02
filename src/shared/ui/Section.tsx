export function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="border-t border-line py-10">
      <h2 id={id} className="mb-6 font-mono text-sm tracking-widest text-muted uppercase">
        {title}
      </h2>
      {children}
    </section>
  );
}
