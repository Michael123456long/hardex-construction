import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://hardex-construction-kmiv.vercel.app",
      lastModified: "2026-12-03",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}