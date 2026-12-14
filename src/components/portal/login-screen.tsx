"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/portal/auth-provider";
import { PortalBrand } from "@/components/portal/brand";
import { IconLock, IconMail, IconEye, IconUser, IconArrowRight, IconShield, IconBook, IconWallet, IconFile, IconSparkle } from "@/components/portal/icons";
import { PORTAL } from "@/lib/portal-data";

export function LoginScreen() {
  const router = useRouter();
  const { login, isAuthenticated } = useAuth();
  const [matric, setMatric] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [remember, setRemember] = React.useState(true);
  const [error, setError] = React.useState("");
  const [showReset, setShowReset] = React.useState(false);
  const [resetEmail, setResetEmail] = React.useState("");
  const [resetSent, setResetSent] = React.useState(false);

  React.useEffect(() => {
    if (isAuthenticated) router.replace("/portal/dashboard");
  }, [isAuthenticated, router]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    const result = login(matric, password);
    if (!result.ok) {
      setError(result.error ?? "Unable to sign in.");
      return;
    }
    router.push("/portal/dashboard");
  };

  const quickLinks = [
    { icon: IconBook, label: "New Applicant", hint: "Create an account", href: "/portal/register" },
    { icon: IconShield, label: "Check Admission", hint: "Verify your status", href: "/portal/login" },
    { icon: IconWallet, label: "Pay Fees", hint: "Settle outstanding", href: "/portal/login" },
    { icon: IconFile, label: "View Results", hint: "Access your transcript", href: "/portal/login" },
  ];

  return (
    <div className="min-h-screen bg-[#161616]">
      <header className="border-b border-[#2A2A2A]/80 bg-[#111111]/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <PortalBrand />
          <Link
            href="/contact"
            className="hidden items-center gap-2 rounded-lg border border-[#2A2A2A] px-4 py-2 text-sm font-semibold text-[#FAFAFA] transition-colors hover:border-[#BFFF3C]/40 hover:bg-[#111111] sm:inline-flex"
          >
            <IconMail className="h-4 w-4" />
            Need help?
          </Link>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 md:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:py-16">
        {/* Brand / welcome panel */}
        <section className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(150deg,#171717_0%,#0D0D0D_45%,#050505_100%)] p-8 text-white shadow-lift md:p-12">
          <div className="pointer-events-none absolute inset-0 bg-grid-light opacity-60" aria-hidden="true" />
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(201,162,91,0.35),transparent_65%)] blur-2xl" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(201,162,91,0.18),transparent_70%)] blur-2xl" aria-hidden="true" />

          <div className="relative">
            <PortalBrand inverted />
            <div className="mt-10 max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#111111]/10 px-4 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-[#BFFF3C]">
                <span className="eyebrow-dot" />
                {PORTAL.session} Academic Session
              </span>
              <h1 className="mt-5 text-[2.2rem] font-bold leading-[1.08] md:text-[3rem]">
                Welcome back, <span className="text-gradient-gold">Student.</span>
              </h1>
              <p className="mt-4 max-w-lg text-[1.02rem] leading-relaxed text-[#C3D0E2]">
                Access your UNILAG student portal to register courses, pay school fees, check
                results and manage your academic record — all in one place.
              </p>
            </div>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                { icon: IconBook, text: "Register your courses online" },
                { icon: IconWallet, text: "Pay fees securely via card or transfer" },
                { icon: IconFile, text: "View and download your results" },
                { icon: IconShield, text: "Manage your student profile" },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#111111]/[0.06] px-4 py-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[linear-gradient(135deg,#BFFF3C,#BFFF3C)] text-[#FAFAFA]">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <span className="text-sm font-medium text-[#E6ECF5]">{text}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
              {[
                { value: "40k+", label: "Students" },
                { value: "14", label: "Faculties" },
                { value: "200+", label: "Programmes" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-2xl font-extrabold text-white">{stat.value}</p>
                  <p className="mt-0.5 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[#9DB0C8]">{stat.label}</p>
                </div>
              ))}
            </div>

            <p className="mt-8 text-xs leading-relaxed text-[#8CA0BA]">
              {PORTAL.address} · {PORTAL.phone}
            </p>
          </div>
        </section>

        {/* Login card */}
        <section className="rounded-[2rem] border border-[#2A2A2A] bg-[#111111] p-7 shadow-soft md:p-9">
          <div className="mb-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#161616] px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-[#BFFF3C]">
              <IconSparkle className="h-3.5 w-3.5" />
              Student Sign In
            </span>
            <h2 className="mt-3 text-2xl font-bold text-[#FAFAFA]">Sign in to your portal</h2>
            <p className="mt-1.5 text-sm text-[#A3A3A3]">
              Enter your matriculation number and portal password to continue.
            </p>
          </div>

          {showReset ? (
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                setResetSent(true);
              }}
            >
              <div>
                <label htmlFor="reset-email" className="mb-1.5 block text-sm font-semibold text-[#FAFAFA]">
                  Registered email address
                </label>
                <input
                  id="reset-email"
                  type="email"
                  required
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-md border border-[#2A2A2A] px-4 py-3 text-base text-[#D4D4D4] transition-all focus:border-[#BFFF3C] focus:outline-none focus:ring-1 focus:ring-[#BFFF3C]/20"
                />
              </div>
              {resetSent ? (
                <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                  <IconShield className="mt-0.5 h-[18px] w-[18px] shrink-0" />
                  <p>
                    If an account exists for <strong>{resetEmail}</strong>, a password reset link has been sent. Check your inbox.
                  </p>
                </div>
              ) : (
                <p className="text-xs text-[#A3A3A3]">
                  We&apos;ll email you a link to reset your password.
                </p>
              )}
              <div className="flex gap-3 pt-1">
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-[linear-gradient(135deg,#BFFF3C_0%,#050505_100%)] px-5 py-3 text-sm font-semibold text-black transition-transform hover:-translate-y-0.5"
                >
                  Send reset link
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowReset(false);
                    setResetSent(false);
                  }}
                  className="rounded-xl border border-[#2A2A2A] px-5 py-3 text-sm font-semibold text-[#FAFAFA] transition-colors hover:bg-[#111111]"
                >
                  Back
                </button>
              </div>
            </form>
          ) : (
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="matric" className="mb-1.5 block text-sm font-semibold text-[#FAFAFA]">
                  Matriculation Number
                </label>
                <div className="relative">
                  <IconUser className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#94A3B8]" />
                  <input
                    id="matric"
                    inputMode="numeric"
                    autoComplete="username"
                    value={matric}
                    onChange={(e) => setMatric(e.target.value)}
                    placeholder="e.g. 180405012"
                    className="w-full rounded-md border border-[#2A2A2A] py-3 pl-11 pr-4 text-base text-[#D4D4D4] transition-all focus:border-[#BFFF3C] focus:outline-none focus:ring-1 focus:ring-[#BFFF3C]/20"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="mb-1.5 block text-sm font-semibold text-[#FAFAFA]">
                  Password
                </label>
                <div className="relative">
                  <IconLock className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#94A3B8]" />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full rounded-md border border-[#2A2A2A] py-3 pl-11 pr-12 text-base text-[#D4D4D4] transition-all focus:border-[#BFFF3C] focus:outline-none focus:ring-1 focus:ring-[#BFFF3C]/20"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-[#94A3B8] transition-colors hover:text-[#FAFAFA]"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    <IconEye className="h-[18px] w-[18px]" />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex cursor-pointer items-center gap-2 text-sm text-[#A3A3A3]">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="h-4 w-4 rounded border-[#2A2A2A] accent-[#BFFF3C]"
                  />
                  Remember me
                </label>
                <button
                  type="button"
                  onClick={() => setShowReset(true)}
                  className="text-sm font-semibold text-[#BFFF3C] hover:text-[#8FE000]"
                >
                  Forgot password?
                </button>
              </div>

              {error && (
                <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[linear-gradient(135deg,#BFFF3C_0%,#050505_100%)] px-5 py-3.5 text-[0.95rem] font-semibold text-white shadow-[0_14px_30px_-18px_rgba(10,25,48,0.9)] transition-all hover:-translate-y-0.5"
              >
                Sign in
                <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>

              <p className="rounded-lg bg-[#161616] px-3.5 py-2.5 text-center text-xs text-[#A3A3A3]">
                <strong className="text-[#FAFAFA]">Demo access:</strong> matric{" "}
                <code className="font-mono text-[#BFFF3C]">180405012</code> · password{" "}
                <code className="font-mono text-[#BFFF3C]">unilag2026</code>
              </p>

              <p className="pt-1 text-center text-sm text-[#A3A3A3]">
                New applicant?{" "}
                <Link href="/portal/register" className="font-semibold text-[#BFFF3C] hover:text-[#8FE000]">
                  Create an account
                </Link>
              </p>
            </form>
          )}

          <div className="mt-8 grid grid-cols-2 gap-3 border-t border-[#2A2A2A] pt-6">
            {quickLinks.map(({ icon: Icon, label, hint, href }) => (
              <Link
                key={label}
                href={href}
                className="group flex items-center gap-3 rounded-xl border border-[#2A2A2A] px-3.5 py-3 transition-all hover:-translate-y-0.5 hover:border-[#BFFF3C]/30 hover:bg-[#111111]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#161616] text-[#BFFF3C] transition-colors group-hover:bg-[#BFFF3C] group-hover:text-white">
                  <Icon className="h-[18px] w-[18px]" />
                </span>
                <span className="leading-tight">
                  <span className="block text-sm font-semibold text-[#FAFAFA]">{label}</span>
                  <span className="block text-xs text-[#94A3B8]">{hint}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>

      <footer className="border-t border-[#2A2A2A]/80 bg-[#111111]/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-[#A3A3A3] md:flex-row md:px-8">
          <p>&copy; {new Date().getFullYear()} University of Lagos. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <span>{PORTAL.address}</span>
            <span className="hidden h-1 w-1 rounded-full bg-[#CBD5E1] sm:block" />
            <a href={`mailto:${PORTAL.email}`} className="transition-colors hover:text-[#BFFF3C]">{PORTAL.email}</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LoginScreen;