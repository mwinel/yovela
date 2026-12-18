import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://yovela.ac.ug";

  return [
    { url: baseUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/about-us`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/learning`, changeFrequency: "monthly", priority: 0.8 },
    {
      url: `${baseUrl}/school-life`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    { url: `${baseUrl}/admissions`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/frequently-asked-questions`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/contact-us`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/news`, changeFrequency: "weekly", priority: 0.6 },
    {
      url: `${baseUrl}/statement-of-faith`,
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];
}
