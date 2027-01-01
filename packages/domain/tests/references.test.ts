import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { domainRecordTypes, validateReferences } from "../src/references.js";

describe("validateReferences", () => {
  const records = [
    { scope: "shared" as const, type: "Place", id: "place:city:cairo" },
    { scope: "trip" as const, type: "VisitGroup", id: "egypt:visit-group:cairo-base" },
  ];

  it("accepts a unique reference with matching scope and type", () => {
    expect(
      validateReferences(
        [{ scope: "shared", type: "Place", id: "place:city:cairo" }],
        records,
      ),
    ).toEqual([]);
  });

  it("reports a missing reference", () => {
    expect(
      validateReferences(
        [{ scope: "shared", type: "Place", id: "place:city:aswan" }],
        records,
      )[0]?.code,
    ).toBe("missing-reference");
  });

  it("reports a type mismatch", () => {
    expect(
      validateReferences(
        [{ scope: "shared", type: "Activity", id: "place:city:cairo" }],
        records,
      )[0]?.code,
    ).toBe("type-mismatch");
  });

  it("reports ambiguous identifiers in the same scope", () => {
    expect(
      validateReferences(
        [{ scope: "trip", type: "VisitGroup", id: "egypt:visit-group:cairo-base" }],
        [...records, records[1]],
      )[0]?.code,
    ).toBe("ambiguous-reference");
  });
});


describe("domain reference type contract", () => {
  it("keeps the TypeScript vocabulary identical to the shared JSON Schema enum", () => {
    const schema = JSON.parse(readFileSync(new URL("../schemas/common/reference.schema.json", import.meta.url), "utf8")) as {
      properties: { type: { enum: string[] } };
    };
    expect([...schema.properties.type.enum].sort()).toEqual([...domainRecordTypes].sort());
  });
});
