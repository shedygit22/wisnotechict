import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { ChromeGate } from "@/components/layout/chrome-gate";
import { BRAND, CONTACT_INFO, SITE_URL } from "@/types";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

const SITE_DESCRIPTION =
  "Digital skills and AI training, plus websites, apps, software and business automation. Based in Uromi, Edo State, Nigeria, serving clients across Nigeria and remotely worldwide.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Wisnotech | Digital Skills Training & Technology Solutions",
    template: "%s | Wisnotech",
  },
  description: SITE_DESCRIPTION,
  applicationName: BRAND.name,
  openGraph: {
    title: `${BRAND.name} — ${BRAND.tagline}`,
    description: SITE_DESCRIPTION,
    siteName: BRAND.name,
    locale: "en_NG",
    type: "website",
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
    title: `${BRAND.name} — ${BRAND.tagline}`,
    description: SITE_DESCRIPTION,
  },
  verification: {
    google: "googlec54dac0562a8c846.html",
  },
};

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Wisnotech",
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/images/brand-logo.png`,
      email: CONTACT_INFO.email,
      telephone: CONTACT_INFO.internationalPhone.replace(/\s/g, ""),
      address: {
        "@type": "PostalAddress",
        addressLocality: "Uromi",
        addressRegion: "Edo State",
        addressCountry: "NG",
      },
      areaServed: ["Nigeria", "Worldwide"],
      knowsAbout: [
        "Digital skills training",
        "Artificial intelligence training",
        "Web design and development",
        "Mobile app development",
        "Custom software development",
        "Business process automation",
        "AI solutions for business",
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#localbusiness`,
      name: "Wisnotech",
      description:
        "Technology company, digital solutions provider and training academy based in Uromi, Edo State, Nigeria.",
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/images/brand-logo.png`,
      logo: `${SITE_URL}/images/brand-logo.png`,
      email: CONTACT_INFO.email,
      telephone: CONTACT_INFO.internationalPhone.replace(/\s/g, ""),
      address: {
        "@type": "PostalAddress",
        addressLocality: "Uromi",
        addressRegion: "Edo State",
        addressCountry: "NG",
      },
      areaServed: ["Nigeria", "Worldwide"],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "00:00",
          closes: "23:59",
        },
      ],
      parentOrganization: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Wisnotech",
      description: SITE_DESCRIPTION,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-NG",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${manrope.variable} font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
        <link rel="icon" href="/favicon.svg" sizes="any" />
        <link rel="apple-touch-icon" href="/favicon.svg" />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <ChromeGate>{children}</ChromeGate>
      </body>
    </html>
  );
}
