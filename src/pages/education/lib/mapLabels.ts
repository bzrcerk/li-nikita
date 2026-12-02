import type { Dictionary } from "@/shared/i18n";
import type { MapLabels } from "@/widgets/prerequisite-map";

export const mapLabels = (dict: Dictionary): MapLabels => ({
  ...dict.map,
  semester: dict.education.semester,
  status: dict.education.status,
});
