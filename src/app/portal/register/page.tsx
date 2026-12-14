"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/portal/auth-provider";
import { PortalBrand } from "@/components/portal/brand";
import { Panel } from "@/components/portal/ui";
import {
  IconCheck,
  IconArrowRight,
  IconChevronDown,
  IconUpload,
  IconShield,
  IconInfo,
  IconSparkle,
  IconUser,
  IconBook,
  IconFile,
} from "@/components/portal/icons";
import { FACULTIES, PORTAL } from "@/lib/portal-data";

const STEPS = ["Personal", "Academic", "Documents", "Review"] as const;

const NATIONALITIES = [
  "Nigerian",
  "Ghanaian",
  "Beninese",
  "Cameroonian",
  "Togolese",
  "Other",
];

interface FormState {
  firstName: string;
  lastName: string;
  middleName: string;
  gender: string;
  dateOfBirth: string;
  nationality: string;
  stateOfOrigin: string;
  email: string;
  phone: string;
  utmeNumber: string;
  utmeScore: string;
  firstChoice: string;
  secondChoice: string;
  mode: string;
  faculty: string;
  department: string;
  address: string;
  lga: string;
  photoName: string;
  nextOfKinName: string;
  nextOfKinPhone: string;
  nextOfKinRelation: string;
}

const INITIAL: FormState = {
  firstName: "",
  lastName: "",
  middleName: "",
  gender: "",
  dateOfBirth: "",
  nationality: "Nigerian",
  stateOfOrigin: "",
  email: "",
  phone: "",
  utmeNumber: "",
  utmeScore: "",
  firstChoice: "",
  secondChoice: "",
  mode: "Full-Time",
  faculty: "",
  department: "",
  address: "",
  lga: "",
  photoName: "",
  nextOfKinName: "",
  nextOfKinPhone: "",
  nextOfKinRelation: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RegisterPage() {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const [step, setStep] = React.useState(0);
  const [form, setForm] = React.useState<FormState>(INITIAL);
  const [errors, setErrors] = React.useState<Partial<Record<keyof FormState | "declaration", string>>>({});
  const [declared, setDeclared] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);
  const [appNumber] = React.useState(
    () => `UG/2025/${Math.floor(1000000 + Math.random() * 8999999)}`,
  );

  React.useEffect(() => {
    if (isAuthenticated) router.replace("/portal/dashboard");
  }, [isAuthenticated, router]);

  const set = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const departments = FACULTIES.find((f) => f.faculty === form.faculty)?.departments ?? [];

  const validate = (index: number) => {
    const e: typeof errors = {};
    if (index === 0) {
      if (!form.firstName.trim()) e.firstName = "First name is required.";
      if (!form.lastName.trim()) e.lastName = "Last name is required.";
      if (!form.gender) e.gender = "Select a gender.";
      if (!form.dateOfBirth) e.dateOfBirth = "Date of birth is required.";
      if (!EMAIL_RE.test(form.email)) e.email = "Enter a valid email address.";
      if (!/^(\+?\d[\d\s-]{7,})$/.test(form.phone)) e.phone = "Enter a valid phone number.";
    }
    if (index === 1) {
      if (!form.utmeNumber.trim()) e.utmeNumber = "UTME registration number is required.";
      if (!form.utmeScore.trim() || Number(form.utmeScore) < 0 || Number(form.utmeScore) > 400)
        e.utmeScore = "Enter a score between 0 and 400.";
      if (!form.firstChoice) e.firstChoice = "Select a first choice programme.";
      if (!form.faculty) e.faculty = "Select a faculty.";
      if (!form.department) e.department = "Select a department.";
    }
    if (index === 2) {
      if (!form.address.trim()) e.address = "Residential address is required.";
      if (!form.nextOfKinName.trim()) e.nextOfKinName = "Next of kin name is required.";
      if (!form.nextOfKinPhone.trim()) e.nextOfKinPhone = "Next of kin phone is required.";
      if (!form.nextOfKinRelation) e.nextOfKinRelation = "Select a relationship.";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (validate(step)) setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  const back = () => setStep((s) => Math.max(s - 1, 0));

  const submit = () => {
    if (!declared) {
      setErrors({ declaration: "You must accept the declaration to submit." });
      return;
    }
    setSubmitted(true);
  };

  const err = (key: keyof FormState) =>
    errors[key] ? (
      <p className="mt-1 text-xs font-medium text-red-600">{errors[key]}</p>
    ) : null;

  if (submitted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#161616] px-4 py-12">
        <Panel className="w-full max-w-lg p-8 text-center">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <IconCheck className="h-8 w-8" />
          </span>
          <h1 className="mt-5 font-display text-2xl font-bold text-[#FAFAFA]">
            Application Submitted
          </h1>
          <p className="mt-2 text-sm text-[#A3A3A3]">
            Your application has been received. Keep your application number safe — you will need
            it to check your admission status.
          </p>
          <div className="mt-5 rounded-xl bg-[#161616] p-4">
            <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-[#94A3B8]">
              Application Number
            </p>
            <p className="mt-1 font-mono text-xl font-bold text-[#BFFF3C]">{appNumber}</p>
          </div>
          <div className="mt-6 space-y-3">
            <Link
              href="/portal/login"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[linear-gradient(135deg,#D4FF4D,#A8E81A)] px-5 py-3 text-sm font-semibold text-black transition-transform hover:-translate-y-0.5"
            >
              Continue to Sign In <IconArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/portal"
              className="inline-flex w-full items-center justify-center rounded-xl border border-[#2A2A2A] px-5 py-3 text-sm font-semibold text-[#FAFAFA] transition-colors hover:bg-[#111111]"
            >
              Back to Portal Home
            </Link>
          </div>
          <p className="mt-5 text-xs text-[#94A3B8]">
            You can now sign in with your matric number and password.
          </p>
        </Panel>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#161616]">
      <header className="border-b border-[#2A2A2A]/80 bg-[#0B0B0B]/85 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-4">
          <PortalBrand compact />
          <Link
            href="/portal/login"
            className="text-sm font-semibold text-[#BFFF3C] hover:text-[#8FE000]"
          >
            Already registered? Sign in
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-4 py-8 md:py-12">
        <div className="mb-6">
          <p className="text-[0.66rem] font-bold uppercase tracking-[0.18em] text-[#8FE000]">
            {PORTAL.session} Admissions
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold text-[#FAFAFA] md:text-3xl">
            New Applicant Registration
          </h1>
          <p className="mt-1.5 text-sm text-[#A3A3A3]">
            Complete the steps below to apply for admission into the University of Lagos.
          </p>
        </div>

        {/* Stepper */}
        <ol className="mb-6 flex items-center">
          {STEPS.map((label, i) => {
            const done = i < step;
            const active = i === step;
            return (
              <li key={label} className="flex flex-1 items-center">
                <div className="flex items-center gap-2">
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                      done
                        ? "bg-[#BFFF3C] text-[#FAFAFA]"
                        : active
                          ? "bg-[#BFFF3C] text-black"
                          : "bg-[#111111] text-[#94A3B8] border border-[#2A2A2A]"
                    }`}
                  >
                    {done ? <IconCheck className="h-4 w-4" /> : i + 1}
                  </span>
                  <span
                    className={`hidden text-xs font-semibold sm:block ${
                      active ? "text-[#FAFAFA]" : "text-[#94A3B8]"
                    }`}
                  >
                    {label}
                  </span>
                </div>
                {i < STEPS.length - 1 && (
                  <span className={`mx-2 h-px flex-1 ${done ? "bg-[#BFFF3C]" : "bg-[#2A2A2A]"}`} />
                )}
              </li>
            );
          })}
        </ol>

        <Panel className="p-6 md:p-8">
          {/* Step 1: Personal */}
          {step === 0 && (
            <div>
              <StepHeader icon={<IconUser className="h-5 w-5" />} title="Personal Information" desc="Tell us about yourself." />
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <Field label="First Name" required error={errors.firstName}>
                  <input className="input" value={form.firstName} onChange={(e) => set("firstName", e.target.value)} placeholder="e.g. Adaeze" />
                </Field>
                <Field label="Last Name" required error={errors.lastName}>
                  <input className="input" value={form.lastName} onChange={(e) => set("lastName", e.target.value)} placeholder="e.g. Okonkwo" />
                </Field>
                <Field label="Middle Name">
                  <input className="input" value={form.middleName} onChange={(e) => set("middleName", e.target.value)} placeholder="Optional" />
                </Field>
                <Field label="Gender" required error={errors.gender}>
                  <select className="select" value={form.gender} onChange={(e) => set("gender", e.target.value)}>
                    <option value="">Select gender</option>
                    <option>Male</option>
                    <option>Female</option>
                  </select>
                </Field>
                <Field label="Date of Birth" required error={errors.dateOfBirth}>
                  <input type="date" className="input" value={form.dateOfBirth} onChange={(e) => set("dateOfBirth", e.target.value)} />
                </Field>
                <Field label="Nationality" required>
                  <select className="select" value={form.nationality} onChange={(e) => set("nationality", e.target.value)}>
                    {NATIONALITIES.map((n) => (
                      <option key={n}>{n}</option>
                    ))}
                  </select>
                </Field>
                <Field label="State of Origin" error={errors.stateOfOrigin}>
                  <input className="input" value={form.stateOfOrigin} onChange={(e) => set("stateOfOrigin", e.target.value)} placeholder="e.g. Anambra" />
                </Field>
                <Field label="Phone Number" required error={errors.phone}>
                  <input className="input" value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="+234 803 000 0000" />
                </Field>
                <Field label="Email Address" required error={errors.email} className="sm:col-span-2">
                  <input type="email" className="input" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="you@example.com" />
                </Field>
              </div>
            </div>
          )}

          {/* Step 2: Academic */}
          {step === 1 && (
            <div>
              <StepHeader icon={<IconBook className="h-5 w-5" />} title="Academic Details" desc="Provide your UTME details and programme choices." />
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <Field label="UTME / JAMB Registration Number" required error={errors.utmeNumber}>
                  <input className="input" value={form.utmeNumber} onChange={(e) => set("utmeNumber", e.target.value)} placeholder="e.g. 12345678AB" />
                </Field>
                <Field label="UTME Score" required error={errors.utmeScore}>
                  <input type="number" className="input" value={form.utmeScore} onChange={(e) => set("utmeScore", e.target.value)} placeholder="e.g. 287" min={0} max={400} />
                </Field>
                <Field label="First Choice Programme" required error={errors.firstChoice}>
                  <select className="select" value={form.firstChoice} onChange={(e) => set("firstChoice", e.target.value)}>
                    <option value="">Select programme</option>
                    {FACULTIES.flatMap((f) => f.departments).map((d) => (
                      <option key={d}>{d}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Mode of Study" required>
                  <select className="select" value={form.mode} onChange={(e) => set("mode", e.target.value)}>
                    <option>Full-Time</option>
                    <option>Part-Time</option>
                    <option>Sandwich</option>
                  </select>
                </Field>
                <Field label="Faculty" required error={errors.faculty}>
                  <div className="relative">
                    <select
                      className="select appearance-none pr-10"
                      value={form.faculty}
                      onChange={(e) => {
                        set("faculty", e.target.value);
                        set("department", "");
                      }}
                    >
                      <option value="">Select faculty</option>
                      {FACULTIES.map((f) => (
                        <option key={f.faculty}>{f.faculty}</option>
                      ))}
                    </select>
                    <IconChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
                  </div>
                </Field>
                <Field label="Department" required error={errors.department}>
                  <div className="relative">
                    <select
                      className="select appearance-none pr-10"
                      value={form.department}
                      onChange={(e) => set("department", e.target.value)}
                      disabled={!form.faculty}
                    >
                      <option value="">Select department</option>
                      {departments.map((d) => (
                        <option key={d}>{d}</option>
                      ))}
                    </select>
                    <IconChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
                  </div>
                </Field>
              </div>
              <p className="mt-4 flex items-start gap-2 rounded-lg bg-[#161616] px-3.5 py-2.5 text-xs text-[#A3A3A3]">
                <IconInfo className="mt-0.5 h-4 w-4 shrink-0 text-[#BFFF3C]" />
                Your department must belong to the faculty you select.
              </p>
            </div>
          )}

          {/* Step 3: Documents */}
          {step === 2 && (
            <div>
              <StepHeader icon={<IconFile className="h-5 w-5" />} title="Contact & Documents" desc="Residential details and supporting documents." />
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <Field label="Residential Address" required error={errors.address} className="sm:col-span-2">
                  <input className="input" value={form.address} onChange={(e) => set("address", e.target.value)} placeholder="House number, street, city" />
                </Field>
                <Field label="Local Government Area (LGA)">
                  <input className="input" value={form.lga} onChange={(e) => set("lga", e.target.value)} placeholder="e.g. Surulere" />
                </Field>
                <Field label="Passport Photograph">
                  <label className="flex cursor-pointer items-center gap-3 rounded-md border border-dashed border-[#CBD5E1] px-4 py-3 text-sm text-[#A3A3A3] transition-colors hover:border-[#BFFF3C] hover:bg-[#111111]">
                    <IconUpload className="h-4 w-4 text-[#BFFF3C]" />
                    <span className="truncate">{form.photoName || "Click to upload a recent passport"}</span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg"
                      className="hidden"
                      onChange={(e) => set("photoName", e.target.files?.[0]?.name ?? "")}
                    />
                  </label>
                </Field>
              </div>

              <div className="mt-6 border-t border-[#EEF2F8] pt-5">
                <p className="mb-3 text-sm font-bold text-[#FAFAFA]">Next of Kin</p>
                <div className="grid gap-4 sm:grid-cols-3">
                  <Field label="Full Name" required error={errors.nextOfKinName}>
                    <input className="input" value={form.nextOfKinName} onChange={(e) => set("nextOfKinName", e.target.value)} placeholder="e.g. Emeka Okonkwo" />
                  </Field>
                  <Field label="Relationship" required error={errors.nextOfKinRelation}>
                    <select className="select" value={form.nextOfKinRelation} onChange={(e) => set("nextOfKinRelation", e.target.value)}>
                      <option value="">Select</option>
                      <option>Father</option>
                      <option>Mother</option>
                      <option>Guardian</option>
                      <option>Sibling</option>
                      <option>Spouse</option>
                    </select>
                  </Field>
                  <Field label="Phone Number" required error={errors.nextOfKinPhone}>
                    <input className="input" value={form.nextOfKinPhone} onChange={(e) => set("nextOfKinPhone", e.target.value)} placeholder="+234 805 000 0000" />
                  </Field>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Review */}
          {step === 3 && (
            <div>
              <StepHeader icon={<IconShield className="h-5 w-5" />} title="Review & Submit" desc="Confirm your details before submitting." />
              <div className="mt-5 space-y-4">
                <ReviewSection title="Personal" onEdit={() => setStep(0)}>
                  <ReviewRow label="Name" value={`${form.firstName} ${form.middleName} ${form.lastName}`.trim()} />
                  <ReviewRow label="Gender" value={form.gender} />
                  <ReviewRow label="Date of Birth" value={form.dateOfBirth} />
                  <ReviewRow label="Email" value={form.email} />
                  <ReviewRow label="Phone" value={form.phone} />
                </ReviewSection>
                <ReviewSection title="Academic" onEdit={() => setStep(1)}>
                  <ReviewRow label="UTME Number" value={form.utmeNumber} />
                  <ReviewRow label="UTME Score" value={form.utmeScore} />
                  <ReviewRow label="Programme" value={form.firstChoice} />
                  <ReviewRow label="Faculty" value={form.faculty} />
                  <ReviewRow label="Department" value={form.department} />
                  <ReviewRow label="Mode" value={form.mode} />
                </ReviewSection>
                <ReviewSection title="Contact & Next of Kin" onEdit={() => setStep(2)}>
                  <ReviewRow label="Address" value={form.address} />
                  <ReviewRow label="Passport" value={form.photoName || "Not uploaded"} />
                  <ReviewRow label="Next of Kin" value={`${form.nextOfKinName} (${form.nextOfKinRelation})`} />
                  <ReviewRow label="Kin Phone" value={form.nextOfKinPhone} />
                </ReviewSection>

                <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#2A2A2A] bg-[#111111] px-4 py-3">
                  <input
                    type="checkbox"
                    checked={declared}
                    onChange={(e) => {
                      setDeclared(e.target.checked);
                      setErrors((prev) => ({ ...prev, declaration: undefined }));
                    }}
                    className="mt-0.5 h-4 w-4 accent-[#BFFF3C]"
                  />
                  <span className="text-xs leading-relaxed text-[#A3A3A3]">
                    I declare that the information provided is true and complete. I understand that
                    giving false information may lead to the cancellation of my application.
                  </span>
                </label>
                {errors.declaration && (
                  <p className="text-xs font-medium text-red-600">{errors.declaration}</p>
                )}
              </div>
            </div>
          )}

          {/* Footer nav */}
          <div className="mt-8 flex items-center justify-between border-t border-[#EEF2F8] pt-5">
            <button
              type="button"
              onClick={back}
              disabled={step === 0}
              className="rounded-xl border border-[#2A2A2A] px-5 py-2.5 text-sm font-semibold text-[#FAFAFA] transition-colors hover:bg-[#111111] disabled:opacity-40"
            >
              Back
            </button>

            {step < STEPS.length - 1 ? (
              <button
                type="button"
                onClick={next}
                className="inline-flex items-center gap-2 rounded-xl bg-[linear-gradient(135deg,#D4FF4D,#A8E81A)] px-6 py-2.5 text-sm font-semibold text-black transition-transform hover:-translate-y-0.5"
              >
                Continue <IconArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={submit}
                className="inline-flex items-center gap-2 rounded-xl bg-[linear-gradient(135deg,#BFFF3C,#BFFF3C)] px-6 py-2.5 text-sm font-bold text-black transition-transform hover:-translate-y-0.5"
              >
                <IconCheck className="h-4 w-4" /> Submit Application
              </button>
            )}
          </div>
        </Panel>

        <p className="mt-5 flex items-center justify-center gap-1.5 text-center text-xs text-[#94A3B8]">
          <IconSparkle className="h-3.5 w-3.5 text-[#BFFF3C]" />
          Your information is transmitted securely over an encrypted connection.
        </p>
      </div>
    </div>
  );
}

function StepHeader({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#BFFF3C] text-[#BFFF3C]">{icon}</span>
      <div>
        <h2 className="font-display text-lg font-bold text-[#FAFAFA]">{title}</h2>
        <p className="text-xs text-[#A3A3A3]">{desc}</p>
      </div>
    </div>
  );
}

function Field({
  label,
  required,
  error,
  children,
  className = "",
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <span className="mb-1.5 block text-sm font-semibold text-[#FAFAFA]">
        {label}
        {required && <span className="ml-0.5 text-red-500">*</span>}
      </span>
      {children}
      {error && <p className="mt-1 text-xs font-medium text-red-600">{error}</p>}
    </div>
  );
}

function ReviewSection({
  title,
  onEdit,
  children,
}: {
  title: string;
  onEdit: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-[#2A2A2A] p-4">
      <div className="mb-2 flex items-center justify-between">
        <p className="text-sm font-bold text-[#FAFAFA]">{title}</p>
        <button type="button" onClick={onEdit} className="text-xs font-semibold text-[#BFFF3C] hover:text-[#8FE000]">
          Edit
        </button>
      </div>
      <dl className="grid gap-x-4 gap-y-1 sm:grid-cols-2">{children}</dl>
    </div>
  );
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-2 py-0.5 text-xs">
      <dt className="shrink-0 text-[#94A3B8]">{label}:</dt>
      <dd className="font-medium text-[#FAFAFA]">{value || "—"}</dd>
    </div>
  );
}