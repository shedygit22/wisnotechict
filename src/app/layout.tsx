import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { ChromeGate } from "@/components/layout/chrome-gate";
import { BRAND } from "@/types";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

export const metadata: Metadata = {
  title: BRAND.name,
  description: BRAND.positioning,
  verification: {
    google: "googlec54dac0562a8c846.html",
  },
  openGraph: {
    title: `${BRAND.name} — ${BRAND.tagline}`,
    description: BRAND.positioning,
    siteName: BRAND.name,
    locale: "en_NG",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${manrope.variable} font-sans antialiased`}>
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
