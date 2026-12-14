import type { Metadata } from "next";
import LoginScreen from "@/components/portal/login-screen";

export const metadata: Metadata = {
  title: "Sign In",
};

export default function PortalLoginPage() {
  return <LoginScreen />;
}