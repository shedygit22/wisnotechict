import type { Metadata } from "next";

interface PageSeo {
  /** Page title without the brand; the root template appends "| Wisnotech". */
  title: string;
  description: string;
  /** Canonical path, e.g. "/about". */
  path: string;
  /** Full title override (no brand template appended). */
  absoluteTitle?: string;
  type?: "website" | "article";
}

/**
 * Consistent per-page metadata: unique title, description and a
 * self-referencing canonical URL (resolved against metadataBase).
 */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle,
  type = "website",
}: PageSeo): Metadata {
  const fullTitle = absoluteTitle ?? `${title} | Wisnotech`;
  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      type,
      siteName: "Wisnotech",
      locale: "en_NG",
      images: [
        {
          url: "/images/brand-logo.png",
          width: 444,
          height: 293,
          alt: "Wisnotech",
        },
      ],
    },
    twitter: {
      card: "summary",
      title: fullTitle,
      description,
    },
  };
}
