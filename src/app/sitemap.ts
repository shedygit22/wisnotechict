import type { MetadataRoute } from "next";
import { getAvailableCourses } from "@/lib/courses";
import { SITE_URL } from "@/types";

export async function generateSitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_URL.replace(/\/$/, "");

  // Public, canonical, indexable pages only.
  // Excluded on purpose: /portal/*, /admin, /thank-you, /404.
  const staticRoutes = [
    "",
    "/about",
    "/academy",
    "/courses",
    "/solutions",
    "/solutions/school-management-system",
    "/solutions/custom-software-development",
    "/solutions/web-development",
    "/solutions/mobile-app-development",
    "/solutions/business-automation",
    "/solutions/ai-solutions",
    "/solutions/media-and-publishing",
    "/ai-innovation",
    "/corporate-training",
    "/projects",
    "/insights",
    "/contact",
    "/enroll",
    "/privacy-policy",
    "/terms",
    "/refund-policy",
  ].map((route) => ({
    url: route === "" ? baseUrl : `${baseUrl}${route}`,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const courseRoutes = getAvailableCourses().map((course) => ({
    url: `${baseUrl}/courses/${course.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const insightRoutes = [
    "digital-skills-for-nigerian-youth",
    "ai-for-small-business",
    "school-management-systems-nigeria",
  ].map((slug) => ({
    url: `${baseUrl}/insights/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...courseRoutes, ...insightRoutes];
}

export default generateSitemap;
