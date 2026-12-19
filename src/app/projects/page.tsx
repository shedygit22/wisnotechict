import Link from "next/link";
import Card from "@/components/ui/card";
import Button from "@/components/ui/button";
import { PageHero } from "@/components/layout/page-hero";
import { AiAssistantDemo } from "@/components/projects/ai-assistant-demo";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Projects & Demonstrations",
  description:
    "Demonstration projects by Wisnotech: school management systems, business websites, e-commerce platforms and AI assistants. Each project is clearly labeled as a demonstration.",
  path: "/projects",
});

const PROJECTS = [
  {
    title: "School Management System",
    category: "Education Technology",
    description:
      "A demonstration of a student information system with admission portal, attendance tracking, and administrative dashboard for schools.",
    type: "Demonstration Project",
    image: "/images/projects/school-management.jpg",
    imageAlt: "School management system dashboard demonstration",
  },
  {
    title: "Business Website",
    category: "Web Development",
    description:
      "A responsive business website built for a professional services organization, with service pages, contact forms, and mobile-friendly design.",
    type: "Demonstration Project",
    image: "/images/projects/business-website.jpg",
    imageAlt: "Business website design demonstration",
  },
  {
    title: "E-commerce Platform",
    category: "E-commerce",
    description:
      "An online store platform with product catalog, shopping cart, checkout, and order management for a retail business.",
    type: "Demonstration Project",
    image: "/images/projects/ecommerce-platform.jpg",
    imageAlt: "E-commerce platform demonstration",
  },
  {
    title: "AI Assistant",
    category: "AI Solutions",
    description:
      "A knowledge-base chatbot demonstration for customer service, trained on sample business documentation.",
    type: "Demonstration Project",
    image: "/images/courses/ai-content-creation.svg",
    imageAlt: "AI assistant chat demonstration",
  },
];

export default function ProjectsPage() {
  return (
    <div className="relative overflow-hidden">
      <PageHero
        eyebrow="Selected work"
        title={
          <>
            Demonstrations built with{" "}
            <span className="text-gradient-gold">purpose.</span>
          </>
        }
        description="We publish only verified project demonstrations. Each project is clearly labeled and represents a demonstration, not client work."
        primaryAction={{ href: "/contact", label: "Discuss a Project" }}
        secondaryAction={{ href: "/solutions", label: "Explore Solutions" }}
        stats={[
          { value: `${PROJECTS.length}`, label: "Demonstrations" },
          { value: "4", label: "Categories" },
          { value: "100%", label: "Clearly labeled" },
        ]}
      />

      {/* AI Assistant live voice demonstration */}
      <div className="container pt-12 md:pt-16">
        <AiAssistantDemo />
      </div>

      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid gap-6 md:grid-cols-2">
            {PROJECTS.map((project, idx) => (
              <Card
                key={project.title}
                hoverable
                className="group flex h-full flex-col p-4"
                data-reveal
                style={{ transitionDelay: `${(idx % 2) * 80}ms` }}
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-[#2A2A2A] bg-[#111111]">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className={`h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105 ${project.image.endsWith(".svg") ? "brightness-[0.82] contrast-[1.06] saturate-[0.92]" : ""}`}
                    loading="lazy"
                    width={600}
                    height={350}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_62%,rgba(5,5,5,0.45)_100%)]" />
                  <span className="absolute left-3 top-3 rounded-full bg-[#050505]/85 px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.12em] text-white backdrop-blur">
                    {project.type}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-2 pt-5">
                  <p className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-[#8FE000]">
                    {project.category}
                  </p>
                  <h2 className="mt-2 text-xl font-bold text-[#FAFAFA]">
                    {project.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#A3A3A3]">
                    {project.description}
                  </p>
                  <Link
                    href="/contact"
                    className="mt-5 inline-flex items-center gap-1 border-t border-[#2A2A2A] pt-4 text-xs font-semibold text-[#BFFF3C] transition-colors group-hover:text-[#8FE000]"
                  >
                    Discuss a similar project
                    <svg className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                    </svg>
                  </Link>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-[#BFFF3C]/25 bg-[#BFFF3C]/10 px-6 py-5 text-center" data-reveal>
            <p className="text-sm leading-relaxed text-[#7A5A22]">
              No verified client case studies are currently published. The work
              above is demonstration-only. Contact us to discuss your project.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-[#2A2A2A] bg-[#0A0A0A] py-16 md:py-20">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center" data-reveal>
            <p className="eyebrow justify-center">Your project next</p>
            <h2 className="mt-4">Bring us the problem. We will shape the solution.</h2>
            <p className="mt-3 leading-relaxed text-[#A3A3A3]">
              Share your goals and requirements. We will respond with a clear
              scope, timeline, and quotation.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link href="/contact">
                <Button variant="accent" size="lg">Start a Conversation</Button>
              </Link>
              <Link href="/solutions">
                <Button variant="outline" size="lg">Explore Solutions</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
