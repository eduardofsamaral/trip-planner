import type { AttractionEditorial } from "../../../../packages/domain/src/editorial-records.js";

export interface ExcursionPlaceCard {
  id: string;
  name: string;
  attractions: readonly AttractionEditorial[];
}

export interface ExcursionCardItem {
  id: string;
  title: string;
  origin: string;
  originId: string;
  destinations: readonly ExcursionPlaceCard[];
  durationLabel?: string;
  transportLabel?: string;
  summary?: string;
  statusState?: "primary" | "optional" | "suggestion";
}
