
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://www.hardexconstruction.co.ke",
      lastModified: "2026-12-03",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
