"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { Chatbot } from "@/components/chatbot/Chatbot";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

/**
 * The marketing site wraps every page with a header, footer and chatbot.
 * The University of Lagos registration portal has its own chrome, so we
 * suppress the marketing shell on any `/portal/*` route.
 */
export function ChromeGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isPortal = pathname?.startsWith("/portal");

  if (isPortal) {
    return <>{children}</>;
  }

  return (
    <>
      <Header />
      <main id="main-content">{children}</main>
      <Footer />
      <Chatbot />
      <ScrollReveal />
    </>
  );
}

export default ChromeGate;