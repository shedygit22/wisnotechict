import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Refund and Cancellation Policy",
  description: "Refund and cancellation terms for Wisnotech Academy courses and Wisnotech digital projects.",
  path: "/refund-policy",
});

export default function RefundPolicyPage() {
  return (
    <section className="px-4 py-16">
      <div className="container mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold text-[#FAFAFA] mb-8">
          Refund and Cancellation Policy
        </h1>
        <div className="prose-lg text-[#D4D4D4] leading-relaxed space-y-6">
          <p>
            Wisnotech's refund and cancellation policy applies to training
            enrollments and service engagements. Please read this policy
            carefully before submitting your enrollment or engaging our
            services.
          </p>

          <h2 className="text-xl font-bold text-[#FAFAFA] mt-8 mb-4">1. Enrollment Applications</h2>
          <p>
            Submission of an enrollment form is an application, not proof of
            payment or guaranteed admission. No payment is required at the time
            of submission.
          </p>

          <h2 className="text-xl font-bold text-[#FAFAFA] mt-8 mb-4">2. Fee Confirmation</h2>
          <p>
            Before any payment is requested, our team will confirm your
            training format, schedule, and fee. You will have an opportunity to
            review and confirm the fee before payment.
          </p>

          <h2 className="text-xl font-bold text-[#FAFAFA] mt-8 mb-4">3. Cancellations</h2>
          <p>
            You may cancel your enrollment before payment by contacting us.
            After payment, refunds are considered on a case-by-case basis.
            Please contact us at wisnotech@gmail.com to request a
            cancellation or refund.
          </p>

          <h2 className="text-xl font-bold text-[#FAFAFA] mt-8 mb-4">4. Bespoke Projects</h2>
          <p>
            For custom software and service projects, payment terms and
            cancellation terms are set out in the project proposal and
            agreement. Deposits may be non-refundable once work has begun.
          </p>

          <h2 className="text-xl font-bold text-[#FAFAFA] mt-8 mb-4">5. Course Changes</h2>
          <p>
            Wisnotech reserves the right to reschedule or modify course
            delivery. If a course is cancelled by Wisnotech, you will be
            offered an alternative date or a refund of amounts paid.
          </p>

          <h2 className="text-xl font-bold text-[#FAFAFA] mt-8 mb-4">6. Contact Us</h2>
          <p>
            Email: <a href="https://mail.google.com/mail/?view=cm&fs=1&to=wisnotech%40gmail.com">wisnotech@gmail.com</a><br />
            Phone: 09153541297<br />
            WhatsApp: +2349153541297<br />
            Location: Uromi, Edo State, Nigeria
          </p>

          <p className="mt-8 text-xs text-[#A3A3A3]">
            <strong>Note:</strong> This policy requires confirmation by
            Wisnotech or qualified legal counsel.
          </p>
        </div>
      </div>
    </section>
  );
}