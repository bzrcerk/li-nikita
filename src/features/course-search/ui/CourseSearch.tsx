import { useId, useMemo, useState } from "react";
import { Icon } from "@/shared/ui";
import { normalize } from "../lib/normalize";
import { fill } from "@/shared/lib";

export type CourseOption = { id: string; code: string | null; name: string; hint: string };

const MAX_SUGGESTIONS = 8;

/** ARIA 1.2 combobox: type, pick with arrows + Enter or a click; Escape closes, then clears. */
export function CourseSearch({
  options,
  query,
  onQueryChange,
  onSelect,
  labels,
}: {
  options: CourseOption[];
  query: string;
  onQueryChange: (query: string) => void;
  onSelect: (id: string) => void;
  labels: { label: string; placeholder: string; noMatch: string };
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  const term = normalize(query);
  const matches = useMemo(
    () => (term ? options.filter((o) => normalize(`${o.code ?? ""} ${o.name}`).includes(term)).slice(0, MAX_SUGGESTIONS) : []),
    [options, term],
  );
  const expanded = open && matches.length > 0;
  const activeIndex = Math.min(active, matches.length - 1);

  function choose(option: CourseOption) {
    onQueryChange(option.name);
    onSelect(option.id);
    setOpen(false);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!matches.length) return;
      setOpen(true);
      const step = e.key === "ArrowDown" ? 1 : -1;
      setActive((activeIndex + step + matches.length) % matches.length);
    } else if (e.key === "Enter") {
      const option = matches[activeIndex];
      if (expanded && option) {
        e.preventDefault();
        choose(option);
      }
    } else if (e.key === "Escape") {
      if (expanded) {
        e.stopPropagation();
        setOpen(false);
      } else if (query) {
        e.stopPropagation();
        onQueryChange("");
      }
    }
  }

  return (
    <div className="relative w-full sm:max-w-xs">
      <label htmlFor={`${id}-input`} className="sr-only">
        {labels.label}
      </label>
      <Icon name="search" size={16} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted" />
      <input
        id={`${id}-input`}
        type="text"
        enterKeyHint="search"
        role="combobox"
        autoComplete="off"
        spellCheck={false}
        aria-expanded={expanded}
        aria-controls={`${id}-list`}
        aria-autocomplete="list"
        aria-activedescendant={expanded ? `${id}-option-${activeIndex}` : undefined}
        aria-describedby={`${id}-status`}
        placeholder={labels.placeholder}
        value={query}
        onChange={(e) => {
          onQueryChange(e.target.value);
          setActive(0);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={onKeyDown}
        className="h-10 w-full rounded-full border border-line bg-paper-2 pr-4 pl-9 text-sm text-ink placeholder:text-muted focus-visible:border-accent"
      />
      <ul
        id={`${id}-list`}
        role="listbox"
        aria-label={labels.label}
        hidden={!expanded}
        className="absolute inset-x-0 top-full z-30 mt-1 max-h-80 overflow-y-auto rounded-2xl border border-line bg-paper-2 p-1 shadow-lg"
      >
        {matches.map((option, i) => (
          <li
            key={option.id}
            id={`${id}-option-${i}`}
            role="option"
            aria-selected={i === activeIndex}
            // mousedown, not click: fires before the input's blur closes the list.
            onMouseDown={(e) => {
              e.preventDefault();
              choose(option);
            }}
            onMouseMove={() => setActive(i)}
            className="flex cursor-pointer items-baseline justify-between gap-3 rounded-xl px-3 py-2 text-sm aria-selected:bg-paper"
          >
            <span className="text-ink">{option.name}</span>
            <span className="shrink-0 font-mono text-xs text-muted">{option.hint}</span>
          </li>
        ))}
      </ul>
      <p id={`${id}-status`} aria-live="polite" className="absolute top-full left-3 mt-1 text-sm text-muted">
        {term && matches.length === 0 ? fill(labels.noMatch, { q: query.trim() }) : ""}
      </p>
    </div>
  );
}
