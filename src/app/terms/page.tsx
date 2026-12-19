import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms and Conditions",
  description: "The terms that apply when you use the Wisnotech website or enroll in a Wisnotech Academy course.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <section className="px-4 py-16">
      <div className="container mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold text-[#FAFAFA] mb-8">
          Terms and Conditions
        </h1>
        <div className="prose-lg text-[#D4D4D4] leading-relaxed space-y-6">
          <p>
            Welcome to Wisnotech. These terms and conditions govern your use of
            our website and services. By accessing or using our website, you
            agree to these terms.
          </p>

          <h2 className="text-xl font-bold text-[#FAFAFA] mt-8 mb-4">1. Services</h2>
          <p>
            Wisnotech provides digital skills training through Wisnotech
            Academy, custom technology solutions through Wisnotech Digital
            Solutions, and AI implementation services through Wisnotech AI &
            Innovation.
          </p>

          <h2 className="text-xl font-bold text-[#FAFAFA] mt-8 mb-4">2. Enrollment</h2>
          <p>
            Submission of an enrollment form is an application, not proof of
            payment or guaranteed admission. Fees and schedules are confirmed
            by our team before any payment is requested.
          </p>

          <h2 className="text-xl font-bold text-[#FAFAFA] mt-8 mb-4">3. Pricing</h2>
          <p>
            Course fees are displayed on our website. Bespoke software and
            service projects are quoted after assessment; we do not publish
            fixed prices for custom projects. All prices are in Nigerian Naira
            (₦) unless otherwise stated.
          </p>

          <h2 className="text-xl font-bold text-[#FAFAFA] mt-8 mb-4">4. No Guarantees</h2>
          <p>
            Wisnotech does not promise employment, guaranteed income, guaranteed
            clients, or guaranteed business success. Our training focuses on
            practical learning, guided projects, and portfolio development.
          </p>

          <h2 className="text-xl font-bold text-[#FAFAFA] mt-8 mb-4">5. Conduct</h2>
          <p>
            You agree to use our website and services lawfully and not to
            interfere with the operation of our systems.
          </p>

          <h2 className="text-xl font-bold text-[#FAFAFA] mt-8 mb-4">6. Limitation of Liability</h2>
          <p>
            Wisnotech is not liable for indirect, incidental, or consequential
            damages arising from your use of our website or services.
          </p>

          <h2 className="text-xl font-bold text-[#FAFAFA] mt-8 mb-4">7. Governing Law</h2>
          <p>
            These terms are governed by the laws of the Federal Republic of
            Nigeria.
          </p>

          <h2 className="text-xl font-bold text-[#FAFAFA] mt-8 mb-4">8. Contact Us</h2>
          <p>
            Email: <a href="https://mail.google.com/mail/?view=cm&fs=1&to=wisnotech%40gmail.com">wisnotech@gmail.com</a><br />
            Phone: 09153541297<br />
            WhatsApp: +2349153541297<br />
            Location: Uromi, Edo State, Nigeria
          </p>

          <p className="mt-8 text-xs text-[#A3A3A3]">
            <strong>Note:</strong> Some terms require confirmation by Wisnotech
            or qualified legal counsel.
          </p>
        </div>
      </div>
    </section>
  );
}