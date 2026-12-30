import { loadTripPreview } from "./trip-preview-loader.js";

/** Loads Morocco from its explicit aggregate inventory and validated Publication Plan. */
export function loadMoroccoPreview() {
  return loadTripPreview({
    tripName: "Morocco",
    tripId: "morocco-2027",
    dataDirectory: "data/trips/marrocos",
    editorialDirectory: "editorial/trips/morocco-2027",
    aggregateFiles: [
      "trip.yaml",
      "itinerary.yaml",
      "experiences.yaml",
      "transport.yaml",
      "stays-and-food.yaml",
      "budget.yaml",
      "preparation.yaml",
      "evidence.yaml",
      "decisions.yaml",
      "media.yaml",
    ],
  });
}
