import { BRAND } from "@/brand_manifest";

// Brand values come from brand_manifest.ts at the repo root.
export const brand = BRAND;

// "Create Beautiful App" (lead) + "Icons with Ease" (accent), used by the hero heading.
export const taglineLead = brand.tagline
  .slice(0, brand.tagline.length - brand.taglineAccent.length)
  .trim();
