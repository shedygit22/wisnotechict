"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/components/portal/auth-provider";
import { PortalBrand } from "@/components/portal/brand";
import {
  IconOverview,
  IconUser,
  IconBook,
  IconWallet,
  IconChart,
  IconCalendar,
  IconFile,
  IconLogout,
  IconBell,
  IconSearch,
  IconMenu,
  IconClose,
  IconChevronDown,
  IconShield,
  IconSparkle,
} from "@/components/portal/icons";

interface NavItem {
  href: string;
  label: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

const MAIN_NAV: NavItem[] = [
  { href: "/portal/dashboard", label: "Overview", icon: IconOverview },
  { href: "/portal/dashboard/profile", label: "My Profile", icon: IconUser },
  { href: "/portal/dashboard/courses", label: "Course Registration", icon: IconBook },
  { href: "/portal/dashboard/fees", label: "Fees & Payments", icon: IconWallet },
  { href: "/portal/dashboard/results", label: "My Results", icon: IconChart },
  { href: "/portal/dashboard/timetable", label: "Timetable", icon: IconCalendar },
  { href: "/portal/dashboard/documents", label: "Documents", icon: IconFile },
];

const TITLES: Record<string, string> = {
  "/portal/dashboard": "Overview",
  "/portal/dashboard/profile": "My Profile",
  "/portal/dashboard/courses": "Course Registration",
  "/portal/dashboard/fees": "Fees & Payments",
  "/portal/dashboard/results": "My Results",
  "/portal/dashboard/timetable": "Timetable",
  "/portal/dashboard/documents": "Documents",
};

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { student, isAuthenticated, isLoading, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [profileOpen, setProfileOpen] = React.useState(false);

  React.useEffect(() => {
    setMobileOpen(false);
    setProfileOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace("/portal/login");
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F4F7FB]">
        <div className="flex flex-col items-center gap-3">
          <span className="h-10 w-10 animate-spin rounded-full border-[3px] border-[#E3E8EF] border-t-[#102A56]" />
          <p className="text-sm font-medium text-[#64748B]">Loading your portal…</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  const title = TITLES[pathname] ?? "Portal";
  const initials = student
    ? `${student.firstName.charAt(0)}${student.lastName.charAt(0)}`.toUpperCase()
    : "UN";

  const handleLogout = () => {
    logout();
    router.push("/portal");
  };

  const SidebarContent = (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center justify-between border-b border-[#E3E8EF] px-5">
        <PortalBrand compact />
        <button
          onClick={() => setMobileOpen(false)}
          className="rounded-lg p-2 text-[#64748B] hover:bg-[#F5F7FA] lg:hidden"
          aria-label="Close menu"
        >
          <IconClose className="h-5 w-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-5">
        <p className="px-2 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-[#94A3B8]">
          Main Menu
        </p>
        <nav className="mt-2 space-y-1" aria-label="Dashboard">
          {MAIN_NAV.map(({ href, label, icon: Icon }) => {
            const active =
              href === "/portal/dashboard" ? pathname === href : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all ${
                  active
                    ? "bg-[#102A56] text-white shadow-[0_12px_24px_-16px_rgba(10,25,48,0.9)]"
                    : "text-[#475569] hover:bg-[#F4F7FB] hover:text-[#0A1930]"
                }`}
              >
                <Icon className={`h-[18px] w-[18px] ${active ? "text-[#E3C88A]" : "text-[#64748B] group-hover:text-[#102A56]"}`} />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-6 rounded-2xl border border-[#E3E8EF] bg-[linear-gradient(160deg,#F9FBFE,#F4F7FB)] p-4">
          <div className="flex items-center gap-2 text-[#102A56]">
            <IconShield className="h-4 w-4" />
            <p className="text-xs font-bold uppercase tracking-wide">Need assistance?</p>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#64748B]">
            Contact the ICT helpdesk for login or registration issues.
          </p>
          <a
            href="mailto:ict-support@unilag.edu.ng"
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#102A56] hover:text-[#A87E34]"
          >
            ict-support@unilag.edu.ng
          </a>
        </div>
      </div>

      <div className="border-t border-[#E3E8EF] p-4">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-[#b91c1c] transition-colors hover:bg-red-50"
        >
          <IconLogout className="h-[18px] w-[18px]" />
          Sign out
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F4F7FB]">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 border-r border-[#E3E8EF] bg-white lg:block">
        {SidebarContent}
      </aside>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden ${mobileOpen ? "" : "pointer-events-none"}`}
        aria-hidden={!mobileOpen}
      >
        <div
          onClick={() => setMobileOpen(false)}
          className={`absolute inset-0 bg-[#0A1930]/50 backdrop-blur-sm transition-opacity ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          className={`absolute inset-y-0 left-0 w-72 bg-white shadow-2xl transition-transform duration-300 ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {SidebarContent}
        </div>
      </div>

      {/* Main column */}
      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 border-b border-[#E3E8EF]/80 bg-white/85 backdrop-blur-xl">
          <div className="flex h-16 items-center justify-between gap-4 px-4 md:px-8">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileOpen(true)}
                className="rounded-lg border border-[#E3E8EF] p-2 text-[#0A1930] hover:bg-[#F5F7FA] lg:hidden"
                aria-label="Open menu"
              >
                <IconMenu className="h-5 w-5" />
              </button>
              <div className="leading-tight">
                <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-[#94A3B8]">
                  UNILAG Student Portal
                </p>
                <h1 className="font-display text-lg font-bold text-[#0A1930]">{title}</h1>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative hidden md:block">
                <IconSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
                <input
                  type="search"
                  placeholder="Search portal…"
                  aria-label="Search portal"
                  className="w-56 rounded-lg border border-[#E3E8EF] py-2 pl-10 pr-3 text-sm text-[#344054] focus:border-[#102A56] focus:outline-none focus:ring-1 focus:ring-[#102A56]/15"
                />
              </div>

              <button
                className="relative rounded-lg border border-[#E3E8EF] p-2 text-[#475569] transition-colors hover:bg-[#F5F7FA]"
                aria-label="Notifications"
              >
                <IconBell className="h-5 w-5" />
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#C9A25B] ring-2 ring-white" />
              </button>

              <div className="relative">
                <button
                  onClick={() => setProfileOpen((v) => !v)}
                  className="flex items-center gap-2.5 rounded-lg border border-[#E3E8EF] py-1.5 pl-1.5 pr-2.5 transition-colors hover:bg-[#F5F7FA]"
                  aria-haspopup="menu"
                  aria-expanded={profileOpen}
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[linear-gradient(135deg,#173A72,#0A1930)] text-xs font-bold text-[#E3C88A]">
                    {initials}
                  </span>
                  <span className="hidden text-left leading-tight sm:block">
                    <span className="block text-xs font-bold text-[#0A1930]">
                      {student?.firstName} {student?.lastName}
                    </span>
                    <span className="block text-[0.66rem] text-[#94A3B8]">
                      {student?.matricNumber}
                    </span>
                  </span>
                  <IconChevronDown className="hidden h-4 w-4 text-[#94A3B8] sm:block" />
                </button>

                {profileOpen && (
                  <div className="absolute right-0 top-full z-40 mt-2 w-52 overflow-hidden rounded-xl border border-[#E3E8EF] bg-white shadow-lift">
                    <div className="border-b border-[#E3E8EF] px-4 py-3">
                      <p className="text-sm font-semibold text-[#0A1930]">
                        {student?.firstName} {student?.lastName}
                      </p>
                      <p className="text-xs text-[#64748B]">{student?.department}</p>
                    </div>
                    <div className="p-1">
                      <Link
                        href="/portal/dashboard/profile"
                        className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-[#475569] hover:bg-[#F4F7FB]"
                      >
                        <IconUser className="h-4 w-4" /> My Profile
                      </Link>
                      <Link
                        href="/portal/dashboard/documents"
                        className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-[#475569] hover:bg-[#F4F7FB]"
                      >
                        <IconFile className="h-4 w-4" /> My Documents
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-[#b91c1c] hover:bg-red-50"
                      >
                        <IconLogout className="h-4 w-4" /> Sign out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-6xl px-4 py-6 md:px-8 md:py-8">{children}</main>

        <footer className="mx-auto max-w-6xl px-4 pb-8 md:px-8">
          <div className="flex flex-col items-center justify-between gap-2 border-t border-[#E3E8EF] pt-6 text-xs text-[#94A3B8] md:flex-row">
            <p>&copy; {new Date().getFullYear()} University of Lagos. All rights reserved.</p>
            <p className="inline-flex items-center gap-1.5">
              <IconSparkle className="h-3.5 w-3.5 text-[#C9A25B]" />
              Powered by UNILAG ICT
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default DashboardShell;