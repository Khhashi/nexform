import { describe, expect, it } from "vitest";
import { isMarkerName, itemName } from "./markers";

describe("isMarkerName", () => {
  it("knows origin and geo-reference markers in any case", () => {
    expect(isMarkerName("origin")).toBe(true);
    expect(isMarkerName(" Geo-Reference ")).toBe(true);
    expect(isMarkerName("georeference")).toBe(true);
  });

  it("leaves building parts alone", () => {
    expect(isMarkerName("plumbing wall")).toBe(false);
    expect(isMarkerName(undefined)).toBe(false);
  });
});

describe("itemName", () => {
  it("reads the Name attribute", () => {
    expect(itemName({ Name: { value: "origin", type: "IFCLABEL" } })).toBe(
      "origin",
    );
    expect(itemName({})).toBeUndefined();
    expect(itemName(null)).toBeUndefined();
  });
});
