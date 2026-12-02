import { Icon, type IconName } from "@/shared/ui";
import { MAX_ZOOM, MIN_ZOOM } from "../model/usePanZoom";

const STEP = 1.25;

export function ZoomControls({
  zoom,
  onZoom,
  onReset,
  labels,
}: {
  zoom: number;
  onZoom: (factor: number) => void;
  onReset: () => void;
  labels: { zoomIn: string; zoomOut: string; reset: string };
}) {
  const buttons: { icon: IconName; label: string; onClick: () => void; disabled?: boolean }[] = [
    { icon: "zoomIn", label: labels.zoomIn, onClick: () => onZoom(STEP), disabled: zoom >= MAX_ZOOM - 0.001 },
    { icon: "zoomOut", label: labels.zoomOut, onClick: () => onZoom(1 / STEP), disabled: zoom <= MIN_ZOOM + 0.001 },
    { icon: "reset", label: labels.reset, onClick: onReset },
  ];
  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-line bg-paper-2 shadow-sm">
      {buttons.map(({ icon, label, onClick, disabled }) => (
        <button
          key={icon}
          type="button"
          aria-label={label}
          title={label}
          onClick={onClick}
          disabled={disabled}
          className="grid size-10 place-items-center text-ink not-last:border-b not-last:border-line hover:bg-paper focus-visible:-outline-offset-2 disabled:text-muted disabled:opacity-50"
        >
          <Icon name={icon} size={20} />
        </button>
      ))}
    </div>
  );
}
