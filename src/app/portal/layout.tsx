import type { Metadata } from "next";
import { AuthProvider } from "@/components/portal/auth-provider";

export const metadata: Metadata = {
  title: {
    default: "Student Registration Portal | University of Lagos",
    template: "%s | UNILAG Portal",
  },
  description:
    "Official student registration portal for the University of Lagos, Akoka. Apply, register courses, pay fees and view results.",
  robots: { index: false, follow: false },
};

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <div id="main-content" className="min-h-screen bg-[#F4F7FB]">
        {children}
      </div>
    </AuthProvider>
  );
}