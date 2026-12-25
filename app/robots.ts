import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://aymanmohamed.dev/sitemap.xml",
    host: "https://aymanmohamed.dev",
  };
}
