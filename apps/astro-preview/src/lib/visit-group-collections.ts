import type { PublicationVisitGroup } from "../../../../packages/domain/src/publication-composition.js";

export interface VisitGroupCollections {
  bases: PublicationVisitGroup[];
  itineraryCircuits: PublicationVisitGroup[];
  dayTrips: PublicationVisitGroup[];
  transitConnections: PublicationVisitGroup[];
}

/**
 * Classifies published VisitGroups without changing their Publication Document
 * order or conflating the semantic roles of bases, circuits and day trips.
 */
export function composeVisitGroupCollections(
  visitGroups: readonly PublicationVisitGroup[],
): VisitGroupCollections {
  return {
    bases: visitGroups.filter((group) => group.groupType === "base"),
    itineraryCircuits: visitGroups.filter((group) => group.groupType === "itinerary_circuit"),
    dayTrips: visitGroups.filter((group) => group.groupType === "day_trip"),
    transitConnections: visitGroups.filter((group) => group.groupType === "transit_connection"),
  };
}
