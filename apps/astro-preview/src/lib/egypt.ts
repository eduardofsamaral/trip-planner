import { loadTripPreview } from "./trip-preview-loader.js";

/** Loads Egypt from its explicit aggregate inventory and validated Publication Plan. */
export function loadEgyptPreview() {
  return loadTripPreview({
    tripName: "Egypt",
    tripId: "egypt-2027",
    dataDirectory: "data/trips/egito",
    editorialDirectory: "editorial/trips/egypt-2027",
    aggregateFiles: [
      "trip.yaml",
      "itinerary.yaml",
      "experiences.yaml",
      "transport.yaml",
      "transport-options.yaml",
      "stays-and-food.yaml",
      "regions.yaml",
      "local-transport.yaml",
      "budget.yaml",
      "preparation.yaml",
      "evidence.yaml",
      "decisions.yaml",
      "seasonality.yaml",
      "media.yaml",
    ],
  });
}
