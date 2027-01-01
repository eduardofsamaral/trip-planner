import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseHybridSource, type SourceNode } from "../src/hybrid-source-parser.js";
import { adaptHybridSourceToDomain, type SemanticAdapterPlan } from "../src/semantic-adapter.js";
import type { DomainRecordType } from "../src/references.js";

const source = readFileSync(new URL("../fixtures/migration/semantic-adapter-complex-synthetic.md", import.meta.url), "utf8");
const plan = JSON.parse(
  readFileSync(new URL("../fixtures/migration/semantic-adapter-complex-synthetic.json", import.meta.url), "utf8"),
) as SemanticAdapterPlan;
const origin = {
  sourceId: "fixture:semantic-adapter-complex-synthetic",
  logicalPath: "fixtures/migration/semantic-adapter-complex-synthetic.md",
};
const ref = (scope: "shared" | "trip", type: DomainRecordType, id: string) => ({ scope, type, id });
const activity = ref("trip", "Activity", "synthetic-rich:activity:sample-beta");
const excursion = ref("trip", "Excursion", "synthetic-rich:excursion:alpha-loop");
const evidence = ref("trip", "Evidence", "synthetic-rich:evidence:site-source");
const oldDecision = ref("trip", "Decision", "synthetic-rich:decision:old-base-plan");
const newDecision = ref("trip", "Decision", "synthetic-rich:decision:current-base-plan");

function flatten(nodes: SourceNode[]): SourceNode[] {
  return nodes.flatMap((node) => [node, ...flatten(node.children ?? [])]);
}

function resolvedPlan(input = source) {
  const parsed = parseHybridSource(input, origin);
  const nodes = flatten(parsed.nodes);
  const mapping = structuredClone(plan);
  const link = nodes.find((node) => node.type === "link" && node.value === "https://example.test/attraction");
  const image = nodes.find((node) => node.type === "image" && node.value === "/assets/synthetic-site.jpg");
  const oldDecision = nodes.find((node) => node.type === "paragraph" && nodeText(node) === "Decisão anterior sintética.");
  const currentDecision = nodes.find((node) => node.type === "paragraph" && nodeText(node) === "Decisão vigente sintética.");
  if (!link || !image || !oldDecision || !currentDecision) throw new Error("Complex fixture selectors did not resolve.");
  mapping.rules.find((rule) => rule.id === "evidence-link")!.selector.value = link.path;
  mapping.rules.find((rule) => rule.id === "media-image")!.selector.value = image.path;
  mapping.rules.find((rule) => rule.id === "decision-old")!.selector.value = oldDecision.path;
  mapping.rules.find((rule) => rule.id === "decision-current")!.selector.value = currentDecision.path;
  return { parsed, mapping };
}

function nodeText(node: SourceNode): string {
  if (node.type === "text" || node.type === "html-comment") return node.value ?? "";
  if (node.type === "image") return String(node.attributes?.find((item) => item.name === "alt")?.value ?? "");
  return (node.children ?? []).map(nodeText).join("");
}

function run(input = source, reviewedFrontmatterPaths: string[] = []) {
  const { parsed, mapping } = resolvedPlan(input);
  for (const [index, path] of reviewedFrontmatterPaths.entries()) {
    mapping.rules.push({
      id: "yaml-edge-review-" + index,
      version: "1.0",
      selector: { kind: "frontmatter", value: path },
      classification: "editorial-metadata",
      review_state: "preserved-editorial",
    });
  }
  return adaptHybridSourceToDomain(parsed, mapping);
}

describe("semantic adapter — complex synthetic coverage and field provenance", () => {
  it("extracts nested front matter and maps it to manifest and typed domain fields", () => {
    const result = run();
    expect(result.blocking, JSON.stringify(result.issues)).toBe(false);
    expect(result.dataset.manifest).toMatchObject({
      travel_window: { start: "2027-04-01", end: "2027-04-03" },
    });
    expect(result.dataset.records.find((item) => item.type === "BudgetItem")).toMatchObject({
      amount_min: 120, amount_max: 180, currency: "BRL",
    });
    expect(result.dataset.records.find((item) => item.type === "Excursion")?.title).toBe("Circuito sintético de Cidade Alfa");
    expect(result.dataset.records.find((item) => item.type === "DayPlan")?.title).toBe("Dia sintético de visitas");
    expect(result.coverage.provenance_percent).toBe(100);
  });

  it("preserves tables, nested lists, links, images and their original locations", () => {
    const { parsed } = resolvedPlan();
    const result = run();
    const units = result.units;
    const table = units.find((unit) => unit.source_kind === "table");
    const nestedListItem = units.find((unit) => unit.source_kind === "list-item" && unit.text === "Subitem aninhado da lista");
    const link = units.find((unit) => unit.source_kind === "link" && unit.value === "https://example.test/attraction");
    const image = units.find((unit) => unit.source_kind === "image" && unit.value === "/assets/synthetic-site.jpg");
    expect(table?.table_rows).toEqual([
      ["Campo", "Valor"],
      ["Acesso", "Entrada sintética"],
      ["Duração", "4 horas"],
    ]);
    expect(nestedListItem?.depth).toBeGreaterThan(0);
    expect(link?.location.start.line).toBeGreaterThan(0);
    expect(image?.attributes?.some((attribute) => attribute.name === "alt" && attribute.value === "Imagem sintética do sítio")).toBe(true);
    expect(parsed.sha256).toHaveLength(64);
  });

  it("records one provenance entry for every mapped field, including array items", () => {
    const result = run();
    expect(result.field_provenance).toHaveLength(result.coverage.field_mappings_total);
    expect(result.coverage.field_mappings_with_provenance).toBe(result.coverage.field_mappings_total);
    expect(result.field_provenance.some((item) => item.target.kind === "record" && item.target.path === "/sources/0")).toBe(true);
    expect(result.field_provenance.every((item) => item.source_sha256 === result.source.sha256 && item.source_location.start.line > 0)).toBe(true);
  });

  it("maps links to Evidence and image metadata to MediaAsset/MediaUsage without publishing unverified assets", () => {
    const result = run();
    expect(result.dataset.records.find((item) => item.type === "Evidence")).toMatchObject({
      claim: "Fonte oficial sintética", sources: ["https://example.test/attraction"],
    });
    expect(result.dataset.sharedRecords?.find((item) => item.type === "MediaAsset")).toMatchObject({
      uri: "/assets/synthetic-site.jpg", license: "CC0 — fixture sintética", credit: "Crédito sintético",
    });
    expect(result.dataset.records.find((item) => item.type === "MediaUsage")).toMatchObject({
      alt: "Imagem sintética do sítio", visibility: "public",
    });
  });

  it("preserves ordered excursion destinations, a single DayPlan timeline and superseded decision history", () => {
    const result = run();
    expect(result.dataset.records.find((item) => item.type === "Excursion")?.destinations).toEqual([
      { scope: "shared", type: "Place", id: "place:site:sample-beta" },
      { scope: "shared", type: "Place", id: "place:site:sample-gamma" },
    ]);
    expect(result.dataset.records.find((item) => item.type === "DayPlan")?.entries).toEqual([
      { sequence: 1, item_ref: activity },
      { sequence: 2, item_ref: excursion },
    ]);
    const decisions = result.dataset.records.filter((item) => item.type === "Decision");
    expect(decisions.find((item) => item.id === oldDecision.id)?.status).toBe("superseded");
    expect(decisions.find((item) => item.id === newDecision.id)?.supersedes_decision).toEqual(oldDecision);
  });



  it("maps hospitality, gastronomy, transport connections and official emergency contacts with field provenance", () => {
    const result = run();
    expect(result.blocking, JSON.stringify(result.issues)).toBe(false);
    const stay = result.dataset.records.find((record) => record.type === "Stay");
    const stayEditorial = result.dataset.records.find((record) => record.type === "StayEditorial");
    const restaurant = result.dataset.records.find((record) => record.type === "Restaurant");
    const restaurantEditorial = result.dataset.records.find((record) => record.type === "RestaurantEditorial");
    const food = result.dataset.records.find((record) => record.type === "FoodExperience");
    const foodEditorial = result.dataset.records.find((record) => record.type === "FoodEditorial");
    const contact = result.dataset.records.find((record) => record.type === "EmergencyContact");
    const legs = result.dataset.records.filter((record) => record.type === "TransportLeg");
    const connection = result.dataset.records.find((record) => record.type === "TransitConnection");

    expect(stay).toMatchObject({ name: "Hospedaria Sintética Alfa", stay_type: "hotel", certainty: "estimate", priority: "recommended" });
    expect(stayEditorial).toMatchObject({ title: "Hospedaria Sintética Alfa", subject_refs: [ref("trip", "Stay", "synthetic-rich:stay:inn-alpha")] });
    expect(restaurant).toMatchObject({ name: "Restaurante Sintético Beta", price_level: "moderate", payment_methods: ["cash", "card"], specialties: ["Prato Gama"] });
    expect(restaurantEditorial).toMatchObject({ title: "Restaurante Sintético Beta", sections: { context: "Experiência culinária de teste." } });
    expect(restaurantEditorial?.sections).not.toHaveProperty("specialties");
    expect(restaurant).toMatchObject({ opening_hours_note: "Todos os dias, 12h–22h (fixture)", payment_methods: ["cash", "card"] });
    expect(food).toMatchObject({ name: "Prato Sintético Gama", ingredients: ["grão sintético", "ervas"], allergens: ["gluten"], meal_period: "dinner" });
    expect(foodEditorial).toMatchObject({ title: "Prato Sintético Gama", sections: { context: "Especialidade inventada para fixture." } });
    expect(food).toMatchObject({ ingredients: ["grão sintético", "ervas"], allergens: ["gluten"], meal_period: "dinner", where_to_find: [ref("trip", "Restaurant", "synthetic-rich:restaurant:beta")] });
    expect(contact).toMatchObject({
      contact_kind: "official",
      source_refs: [ref("trip", "Evidence", "synthetic-rich:evidence:consular-contact")],
      verification_date: "2026-12-20",
      availability: { status: "requires_verification" },
      channels: [{ type: "phone", value: "+00 000 000 000", purpose: "emergência" }, { type: "email", value: "emergency@example.test" }],
    });
    expect(legs).toHaveLength(2);
    expect(legs.map((leg) => leg.mode)).toEqual(["train", "bus"]);
    expect(connection).toMatchObject({
      place: ref("shared", "Place", "place:station:sample-alpha"),
      arrival_leg: ref("trip", "TransportLeg", "synthetic-rich:transport:alpha-station"),
      departure_leg: ref("trip", "TransportLeg", "synthetic-rich:transport:station-delta"),
      connection_minutes: 90,
    });
    expect(result.field_provenance.some((item) => item.target.kind === "record" && item.target.reference.type === "EmergencyContact" && item.target.path === "/channels")).toBe(true);
    expect(result.field_provenance.some((item) => item.target.kind === "record" && item.target.reference.type === "TransportLeg" && item.target.path === "/departure_local")).toBe(true);
  });


  it("maps RouteStage and CityEditorial as the final two uncovered domain record families", () => {
    const result = run();
    expect(result.blocking, JSON.stringify(result.issues)).toBe(false);
    const stage = result.dataset.records.find((record) => record.type === "RouteStage");
    const cityEditorial = result.dataset.records.find((record) => record.type === "CityEditorial");
    expect(stage).toMatchObject({
      sequence: 1,
      from: ref("shared", "Place", "place:city:sample-alpha"),
      to: ref("shared", "Place", "place:city:sample-delta"),
      notes: "Trecho sintético contínuo entre duas cidades-base.",
    });
    expect(cityEditorial).toMatchObject({
      title: "Cidade Alfa",
      subject_refs: [ref("shared", "Place", "place:city:sample-alpha")],
      summary: "Cidade fictícia usada para validar conteúdo editorial de cidade.",
      sections: {
        cultural_identity: "Identidade cultural inteiramente sintética.",
        heritage: ["Centro histórico fictício"],
        atmosphere: "Atmosfera urbana inventada para teste.",
        gastronomy: ["Prato Sintético Gama"],
        experiences: ["Caminhada pelo centro fictício"],
        route_role: "Cidade-base inicial da rota sintética.",
      },
    });
    expect(result.field_provenance.some((item) => item.target.kind === "record" && item.target.reference.type === "RouteStage" && item.target.path === "/from")).toBe(true);
    expect(result.field_provenance.some((item) => item.target.kind === "record" && item.target.reference.type === "CityEditorial" && item.target.path === "/sections/heritage")).toBe(true);
  });

  it("blocks an official emergency contact without its evidence reference and verification date", () => {
    const { parsed, mapping } = resolvedPlan();
    const contact = mapping.trip_records.find((record) => record.type === "EmergencyContact")!;
    delete contact.source_refs;
    delete contact.verification_date;
    const result = adaptHybridSourceToDomain(parsed, mapping);
    expect(result.blocking).toBe(true);
    expect(result.envelopes).toBeUndefined();
    expect(result.issues.some((issue) => issue.severity === "blocking" && issue.path.includes(contact.id))).toBe(true);
  });

  it("blocks a transit connection whose departure leg does not start at the connection place", () => {
    const { parsed, mapping } = resolvedPlan();
    const connection = mapping.trip_records.find((record) => record.type === "TransitConnection")!;
    connection.place = ref("shared", "Place", "place:city:sample-delta");
    const result = adaptHybridSourceToDomain(parsed, mapping);
    expect(result.blocking).toBe(true);
    expect(result.issues.some((issue) => issue.code === "transit-departure-place-mismatch")).toBe(true);
    expect(result.envelopes).toBeUndefined();
  });

  it("indexes nested sequences and preserves YAML scalar types, block strings and escaped keys", () => {
    const input = source.replace(
      "publication: marked\n",
      [
        "publication: marked",
        "metadata:",
        "  key/with~chars: valor literal",
        "  enabled: true",
        "  count: 42",
        "  ratio: 3.14",
        "  absent: null",
        "  quoted_date: \"2027-04-01\"",
        "  plain_date: 2027-04-01",
        "  literal: |",
        "    primeira linha",
        "    segunda linha",
        "  folded: >",
        "    frase",
        "    contínua",
        "schedule:",
        "  - label: primeira etapa",
        "    tags: [a, b]",
        "  - label: segunda etapa",
        "",
      ].join("\n"),
    );
    const reviewedPaths = [
      "/metadata", "/metadata/key~1with~0chars", "/metadata/enabled", "/metadata/count",
      "/metadata/ratio", "/metadata/absent", "/metadata/quoted_date", "/metadata/plain_date",
      "/metadata/literal", "/metadata/folded", "/schedule", "/schedule/0",
      "/schedule/0/label", "/schedule/0/tags", "/schedule/0/tags/0", "/schedule/0/tags/1",
      "/schedule/1", "/schedule/1/label",
    ];
    const result = run(input, reviewedPaths);
    expect(result.blocking, JSON.stringify(result.issues)).toBe(false);
    const byPath = new Map(result.units.filter((unit) => unit.selector.kind === "frontmatter").map((unit) => [unit.selector.value, unit]));
    expect(byPath.get("/metadata/key~1with~0chars")?.value, JSON.stringify([...byPath.entries()].map(([key, unit]) => [key, unit.value]))).toBe("valor literal");
    expect(byPath.get("/metadata/enabled")?.value).toBe(true);
    expect(byPath.get("/metadata/count")?.value).toBe(42);
    expect(byPath.get("/metadata/ratio")?.value).toBe(3.14);
    expect(byPath.get("/metadata/absent")?.value).toBeNull();
    expect(byPath.get("/metadata/quoted_date")?.value).toBe("2027-04-01");
    expect(byPath.get("/metadata/plain_date")?.value).toBe("2027-04-01");
    expect(byPath.get("/metadata/literal")?.value).toBe("primeira linha\nsegunda linha\n");
    expect(byPath.get("/metadata/folded")?.value).toBe("frase contínua\n");
    expect(byPath.get("/schedule/0/label")?.value).toBe("primeira etapa");
    expect(byPath.get("/schedule/0/tags/1")?.value, JSON.stringify([...byPath.entries()].filter(([key]) => key.includes("schedule")).map(([key, unit]) => [key, unit.value]))).toBe("b");
    expect(byPath.get("/schedule/1/label")?.value).toBe("segunda etapa");
  });

  it("blocks YAML aliases until provenance can be traced to the anchor definition", () => {
    const input = source.replace(
      "publication: marked\n",
      "publication: marked\ndefaults: &defaults {locale: pt-BR, enabled: true}\ncopy: *defaults\n",
    );
    const result = run(input);
    expect(result.blocking, JSON.stringify({ issues: result.issues, frontmatter: result.units.filter((unit) => unit.selector.kind === "frontmatter").map((unit) => [unit.selector.value, unit.value]) })).toBe(true);
    expect(result.issues.some((issue) => issue.code === "semantic-frontmatter-alias" && issue.path === "/copy"), JSON.stringify(result.issues)).toBe(true);
    expect(result.envelopes).toBeUndefined();
  });

  it("blocks YAML merge keys instead of silently resolving inherited fields", () => {
    const input = source.replace(
      "publication: marked\n",
      "publication: marked\ndefaults: &defaults {locale: pt-BR}\nsettings:\n  <<: *defaults\n  enabled: true\n",
    );
    const result = run(input);
    expect(result.blocking, JSON.stringify({ issues: result.issues, frontmatter: result.units.filter((unit) => unit.selector.kind === "frontmatter").map((unit) => [unit.selector.value, unit.value]) })).toBe(true);
    expect(result.issues.some((issue) => issue.code === "semantic-frontmatter-merge-key" && issue.path === "/settings/<<"), JSON.stringify(result.issues)).toBe(true);
    expect(result.envelopes).toBeUndefined();
  });

  it("blocks duplicate YAML keys and retains the parser issue", () => {
    const input = source.replace(
      "publication: marked\n",
      "publication: marked\nrepeated: first\nrepeated: second\n",
    );
    const parsed = parseHybridSource(input, origin);
    const result = run(input);
    expect(parsed.issues.some((issue) => issue.code === "frontmatter-yaml-invalid" && issue.severity === "blocking"), JSON.stringify({ issues: parsed.issues, frontmatter: parsed.frontMatter })).toBe(true);
    expect(result.blocking).toBe(true);
    expect(result.envelopes).toBeUndefined();
  });

  it("rejects writes to non-existent array positions rather than silently appending", () => {
    const { parsed, mapping } = resolvedPlan();
    const rule = mapping.rules.find((item) => item.id === "evidence-link")!;
    rule.field_mappings!.push({
      target: { kind: "record", reference: evidence, path: "/sources/5" },
      extract: { kind: "text" },
    });
    const result = adaptHybridSourceToDomain(parsed, mapping);
    expect(result.blocking).toBe(true);
    expect(result.issues.some((issue) => issue.code === "mapping-field-write")).toBe(true);
    expect(result.envelopes).toBeUndefined();
  });
});
