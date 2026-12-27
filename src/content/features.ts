import schemaData from "../../data/schema.json";

type FeatureMap = Record<string, unknown>;

/**
 * Reads the optional top-level `features` block of `data/schema.json`.
 *
 * Gitara Studio hides a control when its collection id, its field name, or the
 * exact `collection.field` path is `false`. The site applies the same rule so a
 * disabled feature is hidden in both places while its JSON stays untouched.
 */
const features: FeatureMap =
  typeof schemaData === "object" &&
  schemaData !== null &&
  "features" in schemaData &&
  typeof (schemaData as { features?: unknown }).features === "object"
    ? ((schemaData as { features: FeatureMap }).features ?? {})
    : {};

function isOff(value: unknown): boolean {
  return value === false || value === "false";
}

export function collectionEnabled(collectionId: string): boolean {
  return !isOff(features[collectionId]);
}

/** True unless the collection, the field, or the `collection.field` path is off. */
export function featureEnabled(collectionId: string, fieldKey?: string): boolean {
  if (!collectionEnabled(collectionId)) return false;
  if (!fieldKey) return true;
  if (isOff(features[`${collectionId}.${fieldKey}`])) return false;
  return !isOff(features[fieldKey]);
}

export const featureMap = features;
