import type { TypedReference } from "./references.js";

/**
 * Editorial records are created only after their matching JSON Schema has
 * accepted the serialized value. The discriminant mirrors each schema's
 * `type.const`; optional fields remain optional exactly as in the schemas.
 */
export type EditorialReferenceType =
  | "Place"
  | "Activity"
  | "VisitGroup"
  | "Restaurant"
  | "Stay"
  | "MediaUsage"
  | "Evidence"
  | "FoodExperience";

export type EditorialReference = Omit<TypedReference, "type"> & {
  type: EditorialReferenceType;
};

export interface EditorialRecordBase {
  scope: "trip";
  id: string;
  title: string;
  summary?: string;
  media_refs?: Array<EditorialReference & { type: "MediaUsage" }>;
  evidence_refs?: Array<EditorialReference & { type: "Evidence" }>;
}

export interface AttractionEditorial extends EditorialRecordBase {
  type: "AttractionEditorial";
  subject_refs: Array<EditorialReference & { type: "Place" | "Activity" }>;
  sections?: {
    observation?: string;
    experience?: string[];
    access_and_cost?: { access?: string; notes?: string };
    opening_hours?: string;
    precautions?: string[];
    itinerary_integration?: string;
  };
  classification?: "must_see" | "recommended" | "complementary";
  typical_visit_duration?: {
    minimum: number;
    maximum: number;
    unit: "minutes" | "hours" | "days";
    scope: "on_site" | "door_to_door" | "full_experience";
  };
  best_visit_window?: string;
  best_visit_window_note?: string;
  cost_refs?: TypedReference[];
}

export interface CityEditorial extends EditorialRecordBase {
  type: "CityEditorial";
  subject_refs: Array<EditorialReference & { type: "VisitGroup" | "Place" }>;
  about: string;
  sections?: {
    cultural_identity?: string;
    heritage?: string[];
    atmosphere?: string;
    gastronomy?: string[];
    experiences?: string[];
    route_role?: string;
    profile?: string;
    arrival_and_mobility?: string;
    local_transport?: string[];
  };
}

export interface FoodEditorial extends EditorialRecordBase {
  type: "FoodEditorial";
  subject_refs: Array<EditorialReference & { type: "FoodExperience" | "Place" }>;
  sections?: { context?: string; consumption?: string; caveats?: string[] };
}

export interface LocalTransportEditorial extends EditorialRecordBase {
  type: "LocalTransportEditorial";
  subject_refs: Array<EditorialReference & { type: "VisitGroup" }>;
  options: Array<{
    id: string;
    mode: string;
    status: "preferred" | "reference" | "alternative" | "conditional" | "unconfirmed" | "not_recommended" | "not_approved";
    label: string;
    when_to_use: string;
    description: string;
    duration?: string;
    cost?: string;
    currency?: string;
    cost_scope?: string;
    comfort?: string;
    frequency?: string;
    connection_risk?: string;
    limitations: string;
    evidence_refs: Array<EditorialReference & { type: "Evidence" }>;
  }>;
  evidence_refs: Array<EditorialReference & { type: "Evidence" }>;
}

export interface RegionEditorial extends EditorialRecordBase {
  type: "RegionEditorial";
  subject_refs: Array<EditorialReference & { type: "VisitGroup" }>;
  area: string;
  profile: string;
  summary: string;
  role: "primary" | "alternative" | "conditional" | "not_recommended" | "experience";
  access: string;
  convenience: string;
  tradeoff: string;
  details?: string;
  evidence_refs: Array<EditorialReference & { type: "Evidence" }>;
}

export interface RestaurantEditorial extends EditorialRecordBase {
  type: "RestaurantEditorial";
  subject_refs: Array<EditorialReference & { type: "Restaurant" | "Place" }>;
  sections?: { context?: string; location_access?: string; suitability?: string };
  classification?: "recommended" | "alternative" | "less_suitable";
  price_refs?: TypedReference[];
}

export interface StayEditorial extends EditorialRecordBase {
  type: "StayEditorial";
  subject_refs: Array<EditorialReference & { type: "Stay" | "Place" }>;
  sections?: {
    profile?: string;
    location_and_surroundings?: string;
    rooms_and_services?: string[];
    advantages?: string[];
    limitations?: string[];
    suitability?: string;
    conditions?: string;
    price_and_conditions?: string;
    area_label?: string;
  };
  classification?: "recommended" | "alternative" | "less_suitable" | "reference" | "excluded";
}

export interface NarrativeBlock {
  scope: "trip";
  id: string;
  type: "NarrativeBlock";
  kind: "culture" | "etiquette" | "safety";
  title: string;
  summary?: string;
  guidance: string[];
  safety_level?: "warning" | "critical";
  sources: Array<{ label: string; url: string }>;
  verification_date: string;
  source_status: "current" | "needs_reconfirmation" | "expired" | "superseded" | "unavailable";
  reconfirmation: string;
}

export type EditorialRecord =
  | AttractionEditorial
  | CityEditorial
  | FoodEditorial
  | LocalTransportEditorial
  | RegionEditorial
  | RestaurantEditorial
  | StayEditorial
  | NarrativeBlock;

export const editorialRecordTypes = [
  "AttractionEditorial",
  "CityEditorial",
  "FoodEditorial",
  "LocalTransportEditorial",
  "RegionEditorial",
  "RestaurantEditorial",
  "StayEditorial",
  "NarrativeBlock",
] as const satisfies readonly EditorialRecord["type"][];

export function isEditorialRecordType(value: string): value is EditorialRecord["type"] {
  return (editorialRecordTypes as readonly string[]).includes(value);
}
