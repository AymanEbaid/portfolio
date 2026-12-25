import type { MetadataRoute } from "next";

const SITE_URL = "https://aymanmohamed.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/baccalaureate-programming`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/fullstack-mentorship`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
