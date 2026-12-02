import type { Dictionary } from "@/shared/i18n";

export type MapLabels = Dictionary["map"] & {
  semester: string;
  status: Dictionary["education"]["status"];
};
