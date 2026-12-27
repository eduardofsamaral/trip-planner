import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { parse, stringify } from "yaml";

const root = process.cwd();
const trips = [
  { folder: "egito", id: "egypt-2027" },
  { folder: "marrocos", id: "morocco-2027" },
];
const sharedRoot = join(root, "data/shared");
const editorialRoot = join(root, "editorial/trips");

function readYaml(path) {
  return parse(readFileSync(path, "utf8"), { uniqueKeys: true, prettyErrors: true });
}
function write(path, content) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content, "utf8");
}
function stable(value) {
  if (Array.isArray(value)) return value.map(stable);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.keys(value).sort().map((key) => [key, stable(value[key])]));
  }
  return value;
}
function mergeValue(left, right, path) {
  if (JSON.stringify(stable(left)) === JSON.stringify(stable(right))) return left;
  if (left && right && typeof left === "object" && typeof right === "object" &&
      !Array.isArray(left) && !Array.isArray(right)) {
    const merged = { ...left };
    for (const [key, value] of Object.entries(right)) {
      merged[key] = key in merged ? mergeValue(merged[key], value, path + "." + key) : value;
    }
    return merged;
  }
  throw new Error("Conflito de dados ao consolidar " + path + ": " +
    JSON.stringify(left) + " != " + JSON.stringify(right));
}
function mergeRecords(records, label) {
  const byKey = new Map();
  for (const record of records) {
    if (!record || typeof record.id !== "string" || typeof record.type !== "string") {
      throw new Error(label + " contém registro sem id/type.");
    }
    const key = record.type + ":" + record.id;
    byKey.set(key, byKey.has(key) ? mergeValue(byKey.get(key), record, key) : record);
  }
  return [...byKey.values()];
}
function envelope(records, tripId) {
  return {
    schema_version: "0.1.0",
    ...(tripId ? { trip_id: tripId } : {}),
    records: records.sort((a, b) => (a.type + ":" + a.id).localeCompare(b.type + ":" + b.id)),
  };
}
function yaml(value) {
  return stringify(value, { lineWidth: 0, defaultStringType: "PLAIN" });
}
function collectRefs(value, output = []) {
  if (Array.isArray(value)) {
    for (const item of value) collectRefs(item, output);
  } else if (value && typeof value === "object") {
    if ((value.scope === "shared" || value.scope === "trip") &&
        typeof value.type === "string" && typeof value.id === "string") output.push(value);
    for (const [key, child] of Object.entries(value)) {
      if (!["scope", "type", "id"].includes(key)) collectRefs(child, output);
    }
  }
  return output;
}
function placeForEditorial(record, index) {
  const direct = (record.subject_refs ?? []).find((ref) => ref.type === "Place");
  if (direct) return direct.id;
  const refs = collectRefs(record);
  for (const ref of refs) {
    if (ref.type === "Place") return ref.id;
    const target = index.get(ref.type + ":" + ref.id);
    if (!target) continue;
    const nested = collectRefs(target);
    const place = nested.find((item) => item.type === "Place");
    if (place) return place.id;
  }
  return undefined;
}
function slug(id) {
  return id.replace(/[^a-zA-Z0-9._-]+/g, "-").replace(/^-+|-+$/g, "");
}
function renderEditorialBody(placeName, records) {
  const lines = ["# " + placeName, ""];
  for (const record of records) {
    lines.push("## " + (record.title ?? record.id), "");
    if (record.about) lines.push(String(record.about), "");
    else if (record.summary) lines.push(String(record.summary), "");
    const sections = record.sections;
    if (sections && typeof sections === "object") {
      for (const [key, value] of Object.entries(sections)) {
        const heading = key.replaceAll("_", " ").replace(/\b\w/g, (c) => c.toUpperCase());
        lines.push("### " + heading, "");
        if (Array.isArray(value)) lines.push(...value.map((item) => "- " + String(item)), "");
        else if (value !== undefined && value !== null) lines.push(String(value), "");
      }
    }
  }
  return lines.join("\n").trimEnd() + "\n";
}

const editorialTypes = new Set([
  "CityEditorial", "AttractionEditorial", "FoodEditorial",
  "RestaurantEditorial", "StayEditorial",
]);
const fileByType = {
  VisitGroup: "trip.yaml",
  RouteStage: "trip.yaml",
  DayPlan: "trip.yaml",
  Place: "trip.yaml",
  Activity: "itinerary.yaml",
  Excursion: "itinerary.yaml",
  FoodExperience: "experiences.yaml",
  TransportLeg: "transport.yaml",
  TransitConnection: "transport.yaml",
  Stay: "stays-and-food.yaml",
  Restaurant: "stays-and-food.yaml",
  BudgetItem: "budget.yaml",
  EmergencyContact: "preparation.yaml",
  TravelDocument: "preparation.yaml",
  PreparationItem: "preparation.yaml",
  Evidence: "evidence.yaml",
  Decision: "decisions.yaml",
  MediaAsset: "media.yaml",
  MediaUsage: "media.yaml",
};
const outputFiles = [
  "trip.yaml", "itinerary.yaml", "experiences.yaml", "transport.yaml",
  "stays-and-food.yaml", "budget.yaml", "preparation.yaml",
  "evidence.yaml", "decisions.yaml", "media.yaml",
];

const migrationAlreadyComplete = trips.every((trip) => {
  const tripDir = join(root, "data/trips", trip.folder);
  if (!outputFiles.every((name) => existsSync(join(tripDir, name)))) return false;
  if (["domain.yaml", "editorial.yaml", "shared.yaml", "shared-editorial.yaml"].some((name) => existsSync(join(tripDir, name)))) return false;
  const tripEnvelope = readYaml(join(tripDir, "trip.yaml"));
  return Array.isArray(tripEnvelope.records) &&
    tripEnvelope.records.every((record) => fileByType[record.type] === "trip.yaml");
});
if (migrationAlreadyComplete) {
  for (const trip of trips) {
    const tripDir = join(root, "data/trips", trip.folder);
    for (const legacy of ["domain.yaml", "editorial.yaml", "shared.yaml", "shared-editorial.yaml"]) {
      const path = join(tripDir, legacy);
      if (existsSync(path)) rmSync(path);
    }
  }
  console.log("Estrutura por responsabilidade já gerada; agregados legados removidos.");
  process.exit(0);
}

const sharedRecords = [];
for (const trip of trips) {
  const tripDir = join(root, "data/trips", trip.folder);
  const sharedNames = trip.folder === "egito"
    ? ["shared.yaml", "shared-editorial.yaml"]
    : ["shared.yaml"];
  for (const name of sharedNames) {
    const source = readYaml(join(tripDir, name));
    sharedRecords.push(...(source.records ?? []));
  }
}
const mergedShared = mergeRecords(sharedRecords, "Catálogos compartilhados");
const nonPlaceShared = mergedShared.filter((record) => record.type !== "Place");
const countries = mergedShared.filter((record) => record.type === "Place" && record.place_type === "country");
const places = mergedShared.filter((record) => record.type === "Place" && record.place_type !== "country");
if (mergedShared.some((record) => record.type !== "Place" && record.type !== "Experience")) {
  throw new Error("Tipo compartilhado não mapeado para o catálogo global.");
}
write(join(sharedRoot, "countries.yaml"), yaml(envelope(countries)));
write(join(sharedRoot, "places.yaml"), yaml(envelope(places)));
write(join(sharedRoot, "experiences.yaml"), yaml(envelope(nonPlaceShared)));

for (const trip of trips) {
  const tripDir = join(root, "data/trips", trip.folder);
  const sourceRecords = [];
  for (const name of ["trip.yaml", "domain.yaml", "editorial.yaml"]) {
    const source = readYaml(join(tripDir, name));
    if (source.trip_id !== trip.id) throw new Error(name + " tem trip_id inesperado em " + trip.folder);
    sourceRecords.push(...(source.records ?? []));
  }
  const merged = mergeRecords(sourceRecords, "Dados de " + trip.id);
  const editorial = merged.filter((record) => editorialTypes.has(record.type));
  const domain = merged.filter((record) => !editorialTypes.has(record.type));
  const buckets = Object.fromEntries(outputFiles.map((name) => [name, []]));
  for (const record of domain) {
    const target = fileByType[record.type];
    if (!target) throw new Error("Tipo sem arquivo de destino: " + record.type + " (" + record.id + ")");
    buckets[target].push(record);
  }
  for (const name of outputFiles) {
    write(join(tripDir, name), yaml(envelope(buckets[name], trip.id)));
  }

  const index = new Map();
  for (const record of [...mergedShared, ...domain]) index.set(record.type + ":" + record.id, record);
  const byDestination = new Map();
  const unassigned = [];
  for (const record of editorial) {
    const placeId = placeForEditorial(record, index);
    if (!placeId) {
      unassigned.push(record);
      continue;
    }
    const list = byDestination.get(placeId) ?? [];
    list.push(record);
    byDestination.set(placeId, list);
  }

  const editorialDir = join(editorialRoot, trip.id);
  rmSync(editorialDir, { recursive: true, force: true });
  const manifest = readYaml(join(tripDir, "manifest.yaml"));
  const overviewFrontmatter = yaml({
    schema_version: "0.1.0",
    trip_id: trip.id,
    title: manifest.title,
    records: unassigned,
  }).trimEnd();
  write(join(editorialDir, "overview.md"),
    "---\n" + overviewFrontmatter + "\n---\n\n# " + manifest.title + "\n\n" +
    "Visão geral editorial da viagem. As fichas vinculadas a destinos estão organizadas em destinos/.\n");
  const emptyEditorialFrontmatter = yaml({ schema_version: "0.1.0", trip_id: trip.id, records: [] }).trimEnd();
  write(join(editorialDir, "transport.md"),
    "---\n" + emptyEditorialFrontmatter + "\n---\n\n# Transporte\n\nOs registros estruturados de deslocamento estão em data/trips/" + trip.folder + "/transport.yaml e as etapas de rota em trip.yaml.\n");
  write(join(editorialDir, "preparation.md"),
    "---\n" + emptyEditorialFrontmatter + "\n---\n\n# Preparação\n\nDocumentos, contatos e requisitos estruturados estão em data/trips/" + trip.folder + "/preparation.yaml.\n");
  for (const [placeId, records] of byDestination) {
    const place = index.get("Place:" + placeId);
    const name = place?.name ?? placeId;
    const frontmatter = yaml({
      schema_version: "0.1.0",
      trip_id: trip.id,
      destination_ref: { scope: "shared", type: "Place", id: placeId },
      records,
    }).trimEnd();
    write(join(editorialDir, "destinations", slug(placeId) + ".md"),
      "---\n" + frontmatter + "\n---\n\n" + renderEditorialBody(name, records));
  }
  if (unassigned.length) {
    console.log(trip.id + ": " + unassigned.length + " registros editoriais sem destino foram preservados em overview.md.");
  }
  console.log(trip.id + ": " + domain.length + " registros de domínio, " + editorial.length +
    " fichas editoriais, " + outputFiles.length + " arquivos YAML.");
}
for (const trip of trips) {
  const tripDir = join(root, "data/trips", trip.folder);
  for (const legacy of ["domain.yaml", "editorial.yaml", "shared.yaml", "shared-editorial.yaml"]) {
    const path = join(tripDir, legacy);
    if (existsSync(path)) rmSync(path);
  }
}
console.log("Catálogos globais: " + countries.length + " países, " + places.length +
  " lugares e " + nonPlaceShared.length + " experiências compartilhadas.");
