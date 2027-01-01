export type ReferenceScope = "shared" | "trip";

export const domainRecordTypes = [
  "Activity",
  "AttractionEditorial",
  "BudgetItem",
  "CityEditorial",
  "DayPlan",
  "Decision",
  "EmergencyContact",
  "Evidence",
  "Excursion",
  "FoodExperience",
  "FoodEditorial",
  "LocalTransportEditorial",
  "MediaAsset",
  "MediaUsage",
  "NarrativeBlock",
  "Place",
  "RegionEditorial",
  "Restaurant",
  "RestaurantEditorial",
  "RouteStage",
  "SeasonalComparison",
  "Stay",
  "StayEditorial",
  "TransitConnection",
  "TransportLeg",
  "TransportOptionGroup",
  "TripBudgetSummary",
  "VisaRequirement",
  "VisitGroup",
] as const;

export type DomainRecordType = (typeof domainRecordTypes)[number];

export interface TypedReference {
  scope: ReferenceScope;
  type: DomainRecordType;
  id: string;
}

export interface IndexedRecord {
  scope: ReferenceScope;
  type: string;
  id: string;
}

export interface ReferenceIssue {
  code: "missing-reference" | "ambiguous-reference" | "type-mismatch";
  reference: TypedReference;
  message: string;
}

export function validateReferences(
  references: readonly TypedReference[],
  records: readonly IndexedRecord[],
): ReferenceIssue[] {
  const issues: ReferenceIssue[] = [];

  for (const reference of references) {
    const matches = records.filter(
      (record) => record.scope === reference.scope && record.id === reference.id,
    );

    if (matches.length === 0) {
      issues.push({ code: "missing-reference", reference, message: `No record found for ${reference.scope}:${reference.id}` });
      continue;
    }
    if (matches.length > 1) {
      issues.push({ code: "ambiguous-reference", reference, message: `More than one record found for ${reference.scope}:${reference.id}` });
      continue;
    }
    if (matches[0].type !== reference.type) {
      issues.push({ code: "type-mismatch", reference, message: `Expected ${reference.type}, found ${matches[0].type}` });
    }
  }
  return issues;
}
