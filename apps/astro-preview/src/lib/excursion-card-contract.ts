import type { AttractionEditorial } from "../../../../packages/domain/src/editorial-records.js";
import type { TypedReference } from "../../../../packages/domain/src/references.js";

export interface ExcursionPlaceCard {
  id: string;
  name: string;
  reference: TypedReference;
  attractions: readonly AttractionEditorial[];
}

export interface ExcursionCardItem {
  id: string;
  title: string;
  origin: string;
  originId: string;
  visitGroupReference: TypedReference;
  excursionReference: TypedReference;
  originReference: TypedReference;
  destinations: readonly ExcursionPlaceCard[];
  durationLabel?: string;
  transportLabel?: string;
  summary?: string;
  statusState?: "primary" | "optional" | "suggestion";
}
