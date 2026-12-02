import { useId } from "react";

export type GraphMode = "prerequisites" | "unlocks";
const modes: GraphMode[] = ["prerequisites", "unlocks"];

/** Segmented control on native radios: arrow keys and the radiogroup role come for free. */
export function GraphModeToggle({
  value,
  onChange,
  labels,
}: {
  value: GraphMode;
  onChange: (mode: GraphMode) => void;
  labels: { legend: string; modes: Record<GraphMode, string> };
}) {
  const name = useId();
  return (
    <fieldset className="flex shrink-0 rounded-full border border-line bg-paper-2 p-0.5">
      <legend className="sr-only">{labels.legend}</legend>
      {modes.map((mode) => (
        <label
          key={mode}
          className="cursor-pointer rounded-full px-3.5 py-1.5 text-sm font-medium text-muted transition-colors not-has-checked:hover:text-ink has-checked:bg-ink has-checked:text-paper has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent"
        >
          <input
            type="radio"
            name={name}
            value={mode}
            checked={value === mode}
            onChange={() => onChange(mode)}
            className="sr-only"
          />
          {labels.modes[mode]}
        </label>
      ))}
    </fieldset>
  );
}
