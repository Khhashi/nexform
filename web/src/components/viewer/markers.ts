/**
 * Many IFC files place small proxy objects at the project's shared origin or
 * geo-reference point, often far from the building. They are not part of the
 * building, so fitting the camera leaves them out.
 */
const MARKER_NAMES = new Set(["origin", "geo-reference", "georeference"]);

export function isMarkerName(name: unknown): boolean {
  return (
    typeof name === "string" && MARKER_NAMES.has(name.trim().toLowerCase())
  );
}

/** The name in an item from That Open's getItemsData, if it has one. */
export function itemName(item: unknown): unknown {
  if (typeof item !== "object" || item === null) return undefined;
  const name = (item as { Name?: unknown }).Name;
  if (typeof name === "object" && name !== null && "value" in name) {
    return (name as { value: unknown }).value;
  }
  return undefined;
}
