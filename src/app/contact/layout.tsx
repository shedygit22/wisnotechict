import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Us in Uromi, Edo State",
  description:
    "Contact Wisnotech in Uromi, Edo State, Nigeria by phone, WhatsApp or email for training enquiries and digital solution projects. We also work remotely with clients worldwide.",
  path: "/contact",
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}