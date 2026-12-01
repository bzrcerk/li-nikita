export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-full border border-line bg-paper-2 px-3 py-0.5 font-mono text-xs text-ink">
      {children}
    </span>
  );
}
