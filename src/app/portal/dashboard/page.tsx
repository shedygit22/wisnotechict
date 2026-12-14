"use client";

import * as React from "react";
import Link from "next/link";
import { useAuth } from "@/components/portal/auth-provider";
import { Panel, PanelHeader, Badge, PageHeading, StatCard, Progress } from "@/components/portal/ui";
import {
  IconBook,
  IconWallet,
  IconChart,
  IconCalendar,
  IconFile,
  IconArrowRight,
  IconShield,
  IconSparkle,
  IconInfo,
} from "@/components/portal/icons";
import {
  PORTAL,
  ANNOUNCEMENTS,
  TIMETABLE,
  AVAILABLE_COURSES,
  totalFee,
  totalPaid,
  outstandingFee,
  formatNaira,
  formatDate,
} from "@/lib/portal-data";

export default function DashboardOverviewPage() {
  const { student } = useAuth();
  if (!student) return null;

  const registeredUnits = AVAILABLE_COURSES.filter((c) => c.status === "Core").reduce(
    (sum, c) => sum + c.units,
    0,
  );
  const paid = totalPaid();
  const total = totalFee();
  const outstanding = outstandingFee();
  const paidPct = total > 0 ? (paid / total) * 100 : 0;

  const quickActions = [
    { href: "/portal/dashboard/courses", label: "Register Courses", hint: "2nd Semester", icon: IconBook },
    { href: "/portal/dashboard/fees", label: "Pay Fees", hint: "Outstanding balance", icon: IconWallet },
    { href: "/portal/dashboard/results", label: "View Results", hint: "CGPA & history", icon: IconChart },
    { href: "/portal/dashboard/documents", label: "My Documents", hint: "Downloads", icon: IconFile },
  ];

  return (
    <div>
      <div className="mb-6 flex flex-col gap-3 rounded-2xl bg-[linear-gradient(120deg,#171717_0%,#0D0D0D_55%,#050505_100%)] p-6 text-white md:flex-row md:items-center md:justify-between md:p-7">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#111111]/10 px-3 py-1 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-[#BFFF3C]">
            <span className="eyebrow-dot" />
            {PORTAL.session} · {PORTAL.currentSemester} Semester
          </p>
          <h2 className="mt-3 font-display text-2xl font-bold">
            Good to see you, {student.firstName}.
          </h2>
          <p className="mt-1.5 text-sm text-[#C3D0E2]">
            {student.programme} · {student.level} Level · Matric {student.matricNumber}
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/portal/dashboard/courses"
            className="inline-flex items-center gap-2 rounded-xl bg-[linear-gradient(135deg,#BFFF3C,#BFFF3C)] px-5 py-3 text-sm font-bold text-black transition-transform hover:-translate-y-0.5"
          >
            Register Courses
            <IconArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/portal/dashboard/fees"
            className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#111111]/10"
          >
            Pay Fees
          </Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Current CGPA"
          value={student.cgpa.toFixed(2)}
          hint="out of 5.00"
          icon={<IconChart className="h-4 w-4" />}
          tone="gold"
        />
        <StatCard
          label="Registered Units"
          value={registeredUnits}
          hint="this semester"
          icon={<IconBook className="h-4 w-4" />}
        />
        <StatCard
          label="Fee Balance"
          value={formatNaira(outstanding)}
          hint={outstanding === 0 ? "Fully paid" : "payment due"}
          icon={<IconWallet className="h-4 w-4" />}
          tone={outstanding === 0 ? "green" : "red"}
        />
        <StatCard
          label="Admission Year"
          value={student.admissionYear}
          hint={student.mode}
          icon={<IconShield className="h-4 w-4" />}
        />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <Panel>
            <PanelHeader
              title="Fee Summary"
              description={`${PORTAL.session} academic session`}
              action={<Badge tone={outstanding === 0 ? "green" : "gold"}>{outstanding === 0 ? "Paid" : "Outstanding"}</Badge>}
            />
            <div className="p-5 md:p-6">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-[#94A3B8]">
                    Total Fees
                  </p>
                  <p className="mt-1 font-display text-2xl font-extrabold text-[#FAFAFA]">
                    {formatNaira(total)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-[#94A3B8]">
                    Paid
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-emerald-600">{formatNaira(paid)}</p>
                </div>
              </div>
              <Progress value={paidPct} className="mt-4" />
              <div className="mt-2 flex items-center justify-between text-xs text-[#A3A3A3]">
                <span>{paidPct.toFixed(0)}% settled</span>
                <span>{formatNaira(outstanding)} remaining</span>
              </div>
              <div className="mt-5 flex gap-3">
                <Link
                  href="/portal/dashboard/fees"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#BFFF3C] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#171717]"
                >
                  View fee details
                </Link>
                <Link
                  href="/portal/dashboard/documents"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#2A2A2A] px-4 py-2.5 text-sm font-semibold text-[#FAFAFA] transition-colors hover:bg-[#111111]"
                >
                  Download receipt
                </Link>
              </div>
            </div>
          </Panel>

          <Panel>
            <PanelHeader title="Announcements" description="Latest notices from the university" />
            <ul className="divide-y divide-[#EEF2F8]">
              {ANNOUNCEMENTS.slice(0, 3).map((a) => (
                <li key={a.id} className="flex gap-3 p-4 md:px-6">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#161616] text-[#BFFF3C]">
                    <IconInfo className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-semibold text-[#FAFAFA]">{a.title}</p>
                      <Badge tone="slate">{a.tag}</Badge>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-[#A3A3A3]">{a.body}</p>
                    <p className="mt-1.5 text-xs text-[#94A3B8]">{formatDate(a.date)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Panel>
        </div>

        <div className="space-y-6">
          <Panel>
            <PanelHeader title="Quick Actions" />
            <div className="grid grid-cols-2 gap-3 p-5">
              {quickActions.map(({ href, label, hint, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className="group rounded-xl border border-[#2A2A2A] p-4 transition-all hover:-translate-y-0.5 hover:border-[#BFFF3C]/30 hover:bg-[#111111]"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#161616] text-[#BFFF3C] transition-colors group-hover:bg-[#BFFF3C] group-hover:text-[#BFFF3C]">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <p className="mt-3 text-sm font-semibold text-[#FAFAFA]">{label}</p>
                  <p className="text-xs text-[#94A3B8]">{hint}</p>
                </Link>
              ))}
            </div>
          </Panel>

          <Panel>
            <PanelHeader
              title="Today's Classes"
              description={`${PORTAL.currentSemester} semester`}
              action={
                <Link
                  href="/portal/dashboard/timetable"
                  className="text-xs font-semibold text-[#BFFF3C] hover:text-[#8FE000]"
                >
                  Full timetable
                </Link>
              }
            />
            <ul className="divide-y divide-[#EEF2F8]">
              {TIMETABLE.slice(0, 3).map((t, i) => (
                <li key={i} className="flex items-center gap-3 px-5 py-3">
                  <div className="w-12 shrink-0 text-center">
                    <p className="font-display text-sm font-bold text-[#FAFAFA]">{t.start}</p>
                    <p className="text-[0.65rem] text-[#94A3B8]">{t.day.slice(0, 3)}</p>
                  </div>
                  <div className="h-9 w-1 rounded-full bg-[linear-gradient(180deg,#BFFF3C,#BFFF3C)]" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#FAFAFA]">{t.course}</p>
                    <p className="text-xs text-[#A3A3A3]">{t.venue}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel className="bg-[linear-gradient(160deg,#111111,#F1F5FA)] p-5">
            <div className="flex items-center gap-2 text-[#8FE000]">
              <IconSparkle className="h-4 w-4" />
              <p className="text-xs font-bold uppercase tracking-wide">Academic Snapshot</p>
            </div>
            <dl className="mt-3 space-y-2 text-sm">
              {[
                ["Faculty", student.faculty],
                ["Department", student.department],
                ["Programme", student.programme],
                ["Mode", student.mode],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4">
                  <dt className="text-[#94A3B8]">{k}</dt>
                  <dd className="text-right font-medium text-[#FAFAFA]">{v}</dd>
                </div>
              ))}
            </dl>
          </Panel>
        </div>
      </div>
    </div>
  );
}