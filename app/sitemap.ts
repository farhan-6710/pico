import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

const PATHS = ["", "/editor", "/help"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
