import type { MetadataRoute } from "next";
import { SITE_URL } from "@/types";

export async function robots(): Promise<MetadataRoute.Robots> {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Portal and admin are private application areas, not public content.
      disallow: ["/portal/", "/admin"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}

export default robots;
