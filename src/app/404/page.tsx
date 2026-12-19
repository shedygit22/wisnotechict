import Link from "next/link";
export const metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: true },
};

export default function NotFoundPage() {
  return (
    <section className="px-4 py-20">
      <div className="container mx-auto max-w-3xl text-center">
        <div className="mb-8">
          <span className="text-6xl font-bold text-[#BFFF3C]">404</span>
        </div>
        <h1 className="text-3xl font-bold text-[#FAFAFA] mb-4">
          Page Not Found
        </h1>
        <p className="text-lg text-[#D4D4D4] leading-relaxed mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="px-6 py-3 bg-[#BFFF3C] text-black rounded-md font-semibold hover:bg-[#050505] transition-colors">
            Return to Homepage
          </Link>
          <Link href="/contact" className="px-6 py-3 border border-[#2A2A2A] text-[#FAFAFA] rounded-md font-semibold hover:bg-[#111111] transition-colors">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}