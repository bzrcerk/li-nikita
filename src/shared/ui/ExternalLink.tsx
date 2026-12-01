/** Opens in a new tab; `newTabLabel` is the localized screen-reader hint. */
export function ExternalLink({
  href,
  newTabLabel,
  className = "",
  children,
}: {
  href: string;
  newTabLabel: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span aria-hidden="true"> ↗</span>
      <span className="sr-only"> ({newTabLabel})</span>
    </a>
  );
}
