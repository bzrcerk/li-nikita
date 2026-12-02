/** Stand-in until the real file from docs/design/IMAGES.md arrives; same box size, so nothing shifts on swap. */
export function ImagePlaceholder({
  id,
  ratio,
  alt,
  className = "",
}: {
  id: string;
  ratio?: string;
  /** Omit for decorative images. */
  alt?: string;
  className?: string;
}) {
  return (
    <div
      role={alt ? "img" : undefined}
      aria-label={alt}
      aria-hidden={alt ? undefined : true}
      style={ratio ? { aspectRatio: ratio } : undefined}
      className={`grid place-items-center rounded-xl border border-dashed border-line bg-paper-2 font-mono text-xs text-muted ${className}`}
    >
      {id}
    </div>
  );
}
