import { describe, expect, it } from "vitest";
import { createDomainSchemaValidators, schemaDirectoryPath } from "../src/schema-validation.js";

const validators = createDomainSchemaValidators();
const schema = (name: string) => validators.get("https://trip-planner.local/schemas/" + name + ".schema.json");

describe("JSON Schema validation with Ajv 2020-12", () => {
  it("loads and compiles every modular schema from the default and an explicit root", () => {
    expect(validators.size).toBeGreaterThanOrEqual(22);
    expect(createDomainSchemaValidators(schemaDirectoryPath()).size).toBe(validators.size);
  });

  it("validates a two-period SeasonalComparison with evidence-backed criteria", () => {
    const validate = schema("domain/seasonal-comparison");
    const evidence = [{ scope: "trip", type: "Evidence", id: "egypt-2027:evidence:climate-normals-1981-2010" }];
    const criterion = { id: "climate", title: "Conforto térmico", icon: "sunrise.svg", summary: "Normais históricas por cidade.", basis: "WMO/EMA 1981–2010", status: "neutral", evidence_refs: evidence };
    const base = { id: "egypt-2027:seasonal-comparison:main", type: "SeasonalComparison", title: "Comparativo sazonal", comparison_scope: { party_size: 2, duration_days: 16, duration_nights: 13, currency: "BRL", origin: "Recife (REC)" }, periods: [{ id: "primary", role: "primary", label: "Fevereiro–março/2027", window: "23 fev.–10 mar. 2027", start_date: "2027-02-23", end_date: "2027-03-10", criteria: [criterion] }, { id: "alternative", role: "alternative", label: "Novembro/2027", window: "01–16 nov. 2027", start_date: "2027-11-01", end_date: "2027-11-16", criteria: [criterion] }], decision: "Manter a janela principal já aprovada.", limitations: ["Não há orçamento alternativo comparável."], reconfirmation: "Reconfirmar antes da viagem." };
    expect(validate?.(base)).toBe(true);
    expect(validate?.({ ...base, periods: [base.periods[0]] })).toBe(false);
    expect(validate?.({ ...base, unexpected: true })).toBe(false);
    expect(validate?.({ ...base, periods: base.periods.map((period, index) => index ? period : { ...period, criteria: [{ ...criterion, status: "positive" }] }) })).toBe(false);
  });

  it("validates namespaced IDs and typed references", () => {
    expect(schema("common/id")?.("place:city:cairo")).toBe(true);
    expect(schema("common/id")?.("Cairo")).toBe(false);
    expect(schema("common/reference")?.({ scope: "shared", type: "Place", id: "place:city:cairo" })).toBe(true);
    expect(schema("common/reference")?.({ scope: "shared", id: "place:city:cairo" })).toBe(false);
  });

  it("validates optional intercity transport facts with explicit duration scopes and evidence", () => {
    const base = {
      id: "egypt:transport-leg:route",
      type: "TransportLeg",
      mode: "flight",
      from: { scope: "shared", type: "Place", id: "place:city:cairo" },
      to: { scope: "shared", type: "Place", id: "place:city:aswan" }
    };
    const validate = schema("domain/transport-leg");
    expect(validate?.(base)).toBe(true); // Existing records remain valid.
    expect(validate?.({ ...base, duration_minutes: 85 })).toBe(true); // Legacy duration remains readable but its scope is unknown.
    expect(validate?.({
      ...base,
      duration_minutes: 85,
      duration_scope: "segment",
      certainty: "estimate",
      evidence_refs: [{ scope: "trip", type: "Evidence", id: "egypt:evidence:transport" }]
    })).toBe(true);
    expect(validate?.({
      ...base,
      duration_minutes: 85,
      duration_scope: "door_to_door",
      certainty: "estimate",
      evidence_refs: [{ scope: "trip", type: "Evidence", id: "egypt:evidence:transport" }]
    })).toBe(true);
    expect(validate?.({ ...base, duration_minutes: 85, duration_scope: "segment" })).toBe(false);
    const evidenced = {
      ...base,
      operator: "Operadora ilustrativa",
      segment_duration_minutes: 85,
      door_to_door_duration_minutes: 190,
      distance_km: 680,
      distance_basis: "air",
      operational_alert: "Confirmar antecedência de check-in.",
      certainty: "estimate",
      evidence_refs: [{ scope: "trip", type: "Evidence", id: "egypt:evidence:transport" }]
    };
    expect(validate?.(evidenced)).toBe(true);
    expect(validate?.({ ...evidenced, evidence_refs: undefined })).toBe(false);
    expect(validate?.({ ...evidenced, certainty: undefined })).toBe(false);
    expect(validate?.({ ...evidenced, distance_km: 0 })).toBe(false);
    expect(validate?.({ ...evidenced, distance_basis: undefined })).toBe(false);
    expect(validate?.({ ...evidenced, distance_basis: "air", distance_km: undefined })).toBe(false);
    expect(validate?.({ ...evidenced, duration_scope: "segment", duration_minutes: undefined })).toBe(false);
    expect(validate?.({ ...evidenced, operational_alert: "x".repeat(181) })).toBe(false);
    expect(validate?.({ ...evidenced, duration_scope: "unknown" })).toBe(false);
    const transferWithStops = {
      ...base,
      mode: "transfer",
      certainty: "suggestion",
      intermediate_stops: [
        { name: "Kom Ombo", purpose: "Visita ao templo." },
        { name: "Edfu", purpose: "Visita ao Templo de Hórus." }
      ],
      duration_with_stops_min_minutes: 420,
      duration_with_stops_max_minutes: 540,
      evidence_refs: [{ scope: "trip", type: "Evidence", id: "egypt:evidence:transfer" }]
    };
    expect(validate?.(transferWithStops)).toBe(true);
    expect(validate?.({ ...transferWithStops, evidence_refs: undefined })).toBe(false);
    expect(validate?.({ ...transferWithStops, duration_with_stops_max_minutes: undefined })).toBe(false);
    expect(validate?.({ ...transferWithStops, intermediate_stops: [{ name: "Edfu" }] })).toBe(false);
    const plannedCircuitTransfer = {
      ...transferWithStops,
      booking_status: "not_booked",
      pickup: "Retirada na hospedagem em Aswan.",
      dropoff: "Desembarque na hospedagem em Luxor.",
      luggage_policy: "A bagagem acompanha os viajantes durante as visitas.",
      confirmation_checklist: ["Confirmar motorista e veículo."],
      intermediate_stops: [
        {
          name: "Kom Ombo",
          sequence: 1,
          visit_group_ref: { scope: "trip", type: "VisitGroup", id: "egypt:visit-group:kom-ombo" },
          purpose: "Visita ao templo duplo.",
        },
        {
          name: "Edfu",
          sequence: 2,
          visit_group_ref: { scope: "trip", type: "VisitGroup", id: "egypt:visit-group:edfu" },
          purpose: "Visita ao Templo de Hórus.",
        },
      ],
    };
    expect(validate?.(plannedCircuitTransfer)).toBe(true);
    expect(validate?.({ ...plannedCircuitTransfer, booking_status: "reserved" })).toBe(false);
    expect(validate?.({ ...plannedCircuitTransfer, confirmation_checklist: [] })).toBe(false);
  });

  it("validates distinct global shared and trip-scoped envelopes", () => {
    const sharedEnvelope = { schema_version: "0.1.0", records: [{ id: "place:city:cairo", type: "Place" }] };
    const tripEnvelope = { schema_version: "0.1.0", trip_id: "egypt", records: [{ id: "egypt:visit-group:cairo-base", type: "VisitGroup" }] };
    expect(schema("common/shared-aggregate-envelope")?.(sharedEnvelope)).toBe(true);
    expect(schema("common/shared-aggregate-envelope")?.({ ...sharedEnvelope, trip_id: "egypt" })).toBe(false);
    expect(schema("common/trip-aggregate-envelope")?.(tripEnvelope)).toBe(true);
    expect(schema("common/trip-aggregate-envelope")?.({ ...tripEnvelope, trip_id: undefined })).toBe(false);
    expect(schema("common/trip-aggregate-envelope")?.({ ...tripEnvelope, records: [{ id: "bad" }] })).toBe(false);
  });

  it("retains validation coverage for the legacy envelope schema during transition", () => {
    expect(schema("common/aggregate-envelope")?.({
      schema_version: "0.1.0", trip_id: "egypt",
      records: [{ id: "egypt:visit-group:cairo-base", type: "VisitGroup" }]
    })).toBe(true);
  });

  it("requires explicit origin, destination and return references in the trip manifest", () => {
    const valid = {
      schema_version: "0.1.0", trip_id: "egypt", title: "Egito",
      planning_status: "research", site_visibility: "public",
      origin: { scope: "shared", type: "Place", id: "place:airport:rec" },
      destination: { scope: "shared", type: "Place", id: "place:country:egypt" },
      return: { scope: "shared", type: "Place", id: "place:airport:rec" },
      travel_window: { start: "2027-10-01", end: "2027-10-16", flexible: false },
      media_refs: [{ scope: "trip", type: "MediaUsage", id: "egypt:media-usage:hero" }]
    };
    expect(schema("trip-manifest")?.(valid)).toBe(true);
    expect(schema("trip-manifest")?.({ ...valid, return: undefined })).toBe(false);
    expect(schema("trip-manifest")?.({ ...valid, media_refs: [{ scope: "shared", type: "Place", id: "place:city:cairo" }] })).toBe(false);
    expect(schema("trip-manifest")?.({ ...valid, travel_window: { start: "01-10-2027" } })).toBe(false);
  });

  it("requires CityEditorial.about while keeping optional detail sections independent", () => {
    const city = {
      id: "egypt:editorial:cairo", type: "CityEditorial", title: "Cairo",
      subject_refs: [{ scope: "shared", type: "Place", id: "place:city:cairo" }],
      about: "Cairo é a capital do Egito."
    };
    const validate = schema("domain/editorial-city");
    expect(validate?.(city)).toBe(true);
    expect(validate?.({ ...city, about: undefined })).toBe(false);
    expect(validate?.({ ...city, sections: { context: "Texto antigo" }, about: undefined })).toBe(false);
    expect(validate?.({ ...city, sections: { heritage: ["Patrimônio histórico"] } })).toBe(true);
  });

  it("validates each existing domain entity schema against its current contract", () => {
    const examples: Record<string, object> = {
      "domain/place": { id: "place:city:cairo", type: "Place", name: "Cairo", place_type: "city" },
      "domain/editorial-city": { id: "egypt:editorial:cairo", type: "CityEditorial", title: "Cairo", subject_refs: [{ scope: "shared", type: "Place", id: "place:city:cairo" }], about: "Cairo é a capital do Egito." },
      "domain/narrative-block": { id: "egypt:narrative-block:culture", type: "NarrativeBlock", kind: "culture", title: "Cultura", summary: "Contexto cultural.", guidance: ["Respeitar costumes locais."], sources: [{ label: "Fonte oficial", url: "https://example.org" }], verification_date: "2026-12-28", source_status: "current", reconfirmation: "Reconfirmar antes da visita." },
      "domain/visit-group": { id: "egypt:visit-group:circuit", type: "VisitGroup", group_type: "itinerary_circuit", title: "Cairo–Aswan", description: "Travessia pelo vale do Nilo.", route_label: "Cairo → Aswan", duration_label: "4 dias · 3 noites", places: [{ scope: "shared", type: "Place", id: "place:city:cairo" }, { scope: "shared", type: "Place", id: "place:city:aswan" }] },
      "domain/route-stage": { id: "egypt:route-stage:one", type: "RouteStage", sequence: 1, from: { scope: "shared", type: "Place", id: "place:city:cairo" }, to: { scope: "shared", type: "Place", id: "place:city:aswan" } },
      "domain/day-plan": { id: "egypt:day:one", type: "DayPlan", day_number: 1, entries: [] },
      "domain/activity": { id: "egypt:activity:free", type: "Activity", title: "Tempo livre", activity_type: "free_time" },
      "domain/transport-leg": { id: "egypt:transport-leg:one", type: "TransportLeg", mode: "train", from: { scope: "shared", type: "Place", id: "place:city:cairo" }, to: { scope: "shared", type: "Place", id: "place:city:aswan" }, operator: "Operador de teste", duration_minutes: 240, duration_scope: "segment", distance_km: 850, distance_basis: "rail", certainty: "estimate", evidence_refs: [{ scope: "trip", type: "Evidence", id: "egypt:evidence:one" }], cost: { amount: 120, currency: "EGP", scope: "per_person" } },
      "domain/transport-option-group": { id: "egypt:transport-option-group:cairo-aswan", type: "TransportOptionGroup", kind: "intercity", route_stage_ref: { scope: "trip", type: "RouteStage", id: "egypt:route-stage:one" }, origin: { label: "Cairo", code: "CAI" }, destination: { label: "Aswan", code: "ASW" }, comparison_date: "2026-12-29", evidence_refs: [{ scope: "trip", type: "Evidence", id: "egypt:evidence:one" }], options: [{ id: "flight", mode: "flight", status: "preferred", label: "Referência", certainty: "estimate", booking_status: "not_booked", segment_duration: { min_minutes: 80, max_minutes: 90 }, evidence_refs: [{ scope: "trip", type: "Evidence", id: "egypt:evidence:one" }] }, { id: "train", mode: "train", status: "alternative", label: "Alternativa", certainty: "estimate", booking_status: "not_booked", evidence_refs: [{ scope: "trip", type: "Evidence", id: "egypt:evidence:one" }] }] },
      "domain/evidence": { id: "egypt:evidence:one", type: "Evidence", claim: "Informação de teste", status: "current", sources: ["https://example.org"] },
      "domain/decision": { id: "egypt:decision:one", type: "Decision", subject: { scope: "trip", type: "VisitGroup", id: "egypt:visit-group:cairo" }, decision: "Base definida", decided_at: "2026-12-26T12:00:00Z" },
      "domain/budget-item": { id: "egypt:budget-item:one", type: "BudgetItem", label: "Ingresso", amount_min: 20, amount_max: 20, currency: "EGP", cost_scope: "per_person", certainty: "estimate" },
      "domain/media-asset": { id: "egypt:media-asset:one", type: "MediaAsset", uri: "images/cairo.jpg", media_type: "image" },
      "domain/media-usage": { id: "egypt:media-usage:one", type: "MediaUsage", asset: { scope: "trip", type: "MediaAsset", id: "egypt:media-asset:one" }, role: "gallery" },
      "domain/excursion": { id: "egypt:excursion:abu-simbel", type: "Excursion", title: "Abu Simbel", departure_base: { scope: "shared", type: "Place", id: "place:city:aswan" }, destinations: [{ scope: "shared", type: "Place", id: "place:site:abu-simbel" }], transport_mode: "bus" },
      "domain/stay": { id: "egypt:stay:cairo", type: "Stay", name: "Hotel", place: { scope: "shared", type: "Place", id: "place:city:cairo" }, stay_type: "hotel" },
      "domain/restaurant": { id: "egypt:restaurant:cairo", type: "Restaurant", name: "Restaurant", place: { scope: "shared", type: "Place", id: "place:city:cairo" } },
      "domain/food-experience": { id: "egypt:food:koshari", type: "FoodExperience", name: "Koshari", category: "dish", ingredients: ["arroz", "lentilha"] },
      "domain/transit-connection": { id: "egypt:transit:one", type: "TransitConnection", place: { scope: "shared", type: "Place", id: "place:airport:rec" }, arrival_leg: { scope: "trip", type: "TransportLeg", id: "egypt:transport-leg:in" }, departure_leg: { scope: "trip", type: "TransportLeg", id: "egypt:transport-leg:out" } }
    };
    for (const [name, example] of Object.entries(examples)) expect(schema(name)?.(example), name).toBe(true);
  });

  it("validates optional TransportLeg duration scopes without rejecting legacy durations", () => {
    const validate = schema("domain/transport-leg");
    const base = {
      id: "egypt:transport-leg:duration",
      type: "TransportLeg",
      mode: "train",
      from: { scope: "shared", type: "Place", id: "place:city:cairo" },
      to: { scope: "shared", type: "Place", id: "place:city:aswan" },
    };
    const evidence = {
      certainty: "estimate",
      evidence_refs: [{ scope: "trip", type: "Evidence", id: "egypt:evidence:one" }],
    };
    expect(validate?.({ ...base, duration_minutes: 240 })).toBe(true); // Legacy duration without a declared scope remains valid.
    expect(validate?.({ ...base, ...evidence, duration_scope: "segment" })).toBe(false); // A scope without its duration is incomplete.
    expect(validate?.({ ...base, ...evidence, duration_minutes: 240, duration_scope: "segment" })).toBe(true);
    expect(validate?.({ ...base, ...evidence, duration_minutes: 240, duration_scope: "door_to_door" })).toBe(true);
    expect(validate?.({ ...base, ...evidence, duration_minutes: 240, duration_scope: "unknown" })).toBe(false);
  });

  it("validates optional airport and logistics sections for international transport groups", () => {
    const validate = schema("domain/transport-option-group");
    const evidence = [{ scope: "trip", type: "Evidence", id: "egypt:evidence:transport" }];
    const base = {
      id: "egypt:transport-option-group:flight",
      type: "TransportOptionGroup",
      kind: "international_flight",
      direction: "outbound",
      origin: { label: "Recife", code: "REC" },
      destination: { label: "Cairo", code: "CAI" },
      comparison_date: "2026-12-29",
      evidence_refs: evidence,
      options: [
        { id: "via-madrid", mode: "flight", status: "preferred", label: "Preferência", certainty: "estimate", booking_status: "not_booked", evidence_refs: evidence },
        { id: "via-lisbon", mode: "flight", status: "alternative", label: "Alternativa", certainty: "estimate", booking_status: "not_booked", evidence_refs: evidence }
      ],
      supporting_sections: [
        { id: "arrival-airports", title: "Aeroportos", presentation: "cards", items: [{ id: "cai", title: "Cairo International", code: "CAI", description: "Aeroporto de referência.", badge: "Principal" }] },
        { id: "arrival-logistics", title: "Logística de chegada", presentation: "bullets", items: [{ id: "transfer", description: "Confirmar transfer." }] }
      ]
    };
    expect(validate?.(base)).toBe(true);
    expect(validate?.({ ...base, supporting_sections: [{ ...base.supporting_sections[0], presentation: "table" }] })).toBe(false);
    expect(validate?.({ ...base, supporting_sections: [{ ...base.supporting_sections[0], items: [{ id: "cai", title: "Cairo" }] }] })).toBe(false);
    expect(validate?.({ ...base, supporting_sections: [{ ...base.supporting_sections[0], unexpected: true }] })).toBe(false);
  });

  it("requires typed context, explicit booking state and evidence for transport comparisons", () => {
    const validate = schema("domain/transport-option-group");
    const evidence = [{ scope: "trip", type: "Evidence", id: "egypt:evidence:transport" }];
    const base = {
      id: "egypt:transport-option-group:cairo-aswan",
      type: "TransportOptionGroup",
      kind: "intercity",
      route_stage_ref: { scope: "trip", type: "RouteStage", id: "egypt:route-stage:one" },
      origin: { label: "Cairo", code: "CAI" },
      destination: { label: "Aswan", code: "ASW" },
      comparison_date: "2026-12-29",
      evidence_refs: evidence,
      options: [
        { id: "flight", mode: "flight", status: "preferred", label: "Referência", certainty: "estimate", booking_status: "not_booked", evidence_refs: evidence },
        { id: "train", mode: "train", status: "alternative", label: "Alternativa", certainty: "estimate", booking_status: "not_booked", evidence_refs: evidence }
      ]
    };
    expect(validate?.(base)).toBe(true);
    expect(validate?.({ ...base, options: base.options.map((option, index) => index ? option : { ...option, booking_status: undefined }) })).toBe(false);
    expect(validate?.({ ...base, options: base.options.map((option, index) => index ? option : { ...option, evidence_refs: [] }) })).toBe(false);
    expect(validate?.({ ...base, route_stage_ref: undefined })).toBe(false);
    expect(validate?.({ ...base, kind: "international_flight", route_stage_ref: undefined })).toBe(false);
    expect(validate?.({ ...base, direction: "outbound" })).toBe(false);
  });

  it("requires a safety level only for safety NarrativeBlocks", () => {
    const validate = schema("domain/narrative-block");
    const base = {
      id: "egypt:narrative-block:conditional",
      type: "NarrativeBlock",
      kind: "culture",
      title: "Cultura",
      summary: "Contexto cultural.",
      guidance: ["Respeitar costumes locais."],
      sources: [{ label: "Fonte oficial", url: "https://example.org" }],
      verification_date: "2026-12-28",
      source_status: "current",
      reconfirmation: "Reconfirmar antes da visita.",
    };
    expect(validate?.(base)).toBe(true);
    expect(validate?.({ ...base, kind: "safety" })).toBe(false);
    expect(validate?.({ ...base, kind: "safety", safety_level: "warning" })).toBe(true);
  });

});
