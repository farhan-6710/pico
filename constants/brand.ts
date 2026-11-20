import brandManifest from "@/brandManifest.json";

// Single source of truth for brand copy: brandManifest.json
export const brand = brandManifest;

// "Create Beautiful App" (lead) + "Icons with Ease" (accent), used by the hero heading.
export const taglineLead = brand.tagline
  .slice(0, brand.tagline.length - brand.taglineAccent.length)
  .trim();
