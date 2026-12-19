import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Enroll in a Course",
  description:
    "Enroll at Wisnotech Academy: choose your course, delivery format and schedule, review fees and submit your details to start training in Uromi, online or hybrid.",
  path: "/enroll",
});

export default function EnrollLayout({ children }: { children: React.ReactNode }) {
  return children;
}