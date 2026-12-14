"use client";

import * as React from "react";
import { useAuth } from "@/components/portal/auth-provider";
import { Panel, PanelHeader, PageHeading, Badge } from "@/components/portal/ui";
import { IconCheck, IconBook, IconInfo, IconSearch, IconSparkle } from "@/components/portal/icons";
import { AVAILABLE_COURSES, PORTAL } from "@/lib/portal-data";

const MIN_UNITS = 12;
const MAX_UNITS = 24;

export default function CoursesPage() {
  const { student } = useAuth();
  if (!student) return null;

  const coreCodes = AVAILABLE_COURSES.filter((c) => c.status === "Core").map((c) => c.code);
  const [selected, setSelected] = React.useState<Set<string>>(() => new Set(coreCodes));
  const [query, setQuery] = React.useState("");
  const [saved, setSaved] = React.useState(false);
  const [showError, setShowError] = React.useState(false);

  const selectedCourses = AVAILABLE_COURSES.filter((c) => selected.has(c.code));
  const totalUnits = selectedCourses.reduce((sum, c) => sum + c.units, 0);
  const withinRange = totalUnits >= MIN_UNITS && totalUnits <= MAX_UNITS;

  const toggle = (code: string) => {
    setSaved(false);
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(code)) next.delete(code);
      else next.add(code);
      return next;
    });
  };

  const filtered = AVAILABLE_COURSES.filter((c) => {
    if (!query) return true;
    const q = query.toLowerCase();
    return c.code.toLowerCase().includes(q) || c.title.toLowerCase().includes(q);
  });

  const handleSave = () => {
    if (!withinRange) {
      setShowError(true);
      return;
    }
    setShowError(false);
    setSaved(true);
  };

  return (
    <div>
      <PageHeading
        eyebrow="Academic"
        title="Course Registration"
        description={`Register your courses for the ${PORTAL.session} ${PORTAL.currentSemester} semester. Select a minimum of ${MIN_UNITS} and a maximum of ${MAX_UNITS} units.`}
        actions={
          <Badge tone="green">
            <IconCheck className="h-3.5 w-3.5" /> Registration Open
          </Badge>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          <div className="relative">
            <IconSearch className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by course code or title…"
              aria-label="Search courses"
              className="w-full rounded-xl border border-[#E3E8EF] bg-white py-3 pl-11 pr-4 text-sm text-[#344054] focus:border-[#102A56] focus:outline-none focus:ring-1 focus:ring-[#102A56]/15"
            />
          </div>

          {(["Core", "Elective"] as const).map((group) => {
            const groupCourses = filtered.filter((c) => c.status === group);
            if (groupCourses.length === 0) return null;
            return (
              <Panel key={group}>
                <PanelHeader
                  title={group === "Core" ? "Core Courses (Compulsory)" : "Elective Courses"}
                  description={
                    group === "Core"
                      ? "Required for your programme and level"
                      : "Choose electives to reach your credit load"
                  }
                  action={<Badge tone={group === "Core" ? "navy" : "gold"}>{groupCourses.length} courses</Badge>}
                />
                <ul className="divide-y divide-[#EEF2F8]">
                  {groupCourses.map((course) => {
                    const checked = selected.has(course.code);
                    return (
                      <li key={course.code}>
                        <label className="flex cursor-pointer items-center gap-4 px-5 py-3.5 transition-colors hover:bg-[#F9FBFE] md:px-6">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggle(course.code)}
                            className="h-5 w-5 shrink-0 rounded border-[#CBD5E1] accent-[#102A56]"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="rounded-md bg-[#F4F7FB] px-2 py-0.5 font-mono text-xs font-bold text-[#102A56]">
                                {course.code}
                              </span>
                              <span className="text-sm font-semibold text-[#0A1930]">{course.title}</span>
                            </div>
                            <p className="mt-0.5 text-xs text-[#94A3B8]">{course.lecturer}</p>
                          </div>
                          <span className="shrink-0 rounded-full border border-[#E3E8EF] px-2.5 py-0.5 text-xs font-bold text-[#475569]">
                            {course.units} units
                          </span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </Panel>
            );
          })}

          {filtered.length === 0 && (
            <Panel className="p-10 text-center text-sm text-[#64748B]">
              No courses match “{query}”.
            </Panel>
          )}
        </div>

        {/* Summary sidebar */}
        <div className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <Panel>
            <PanelHeader title="Registration Summary" />
            <div className="p-5">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-[#94A3B8]">
                    Selected Courses
                  </p>
                  <p className="mt-1 font-display text-3xl font-extrabold text-[#0A1930]">
                    {selectedCourses.length}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-[#94A3B8]">
                    Total Units
                  </p>
                  <p
                    className={`mt-1 font-display text-3xl font-extrabold ${
                      withinRange ? "text-[#0A1930]" : "text-red-600"
                    }`}
                  >
                    {totalUnits}
                  </p>
                </div>
              </div>

              <div className="mt-4">
                <div className="mb-1 flex justify-between text-xs text-[#64748B]">
                  <span>{MIN_UNITS} units min</span>
                  <span>{MAX_UNITS} units max</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[#EEF2F8]">
                  <div
                    className={`h-full rounded-full transition-all ${
                      withinRange ? "bg-emerald-500" : "bg-red-500"
                    }`}
                    style={{ width: `${Math.min((totalUnits / MAX_UNITS) * 100, 100)}%` }}
                  />
                </div>
              </div>

              <ul className="mt-4 max-h-64 space-y-2 overflow-y-auto pr-1">
                {selectedCourses.length === 0 && (
                  <li className="rounded-lg bg-[#F9FBFE] px-3 py-2 text-xs text-[#94A3B8]">
                    No courses selected yet.
                  </li>
                )}
                {selectedCourses.map((c) => (
                  <li key={c.code} className="flex items-center justify-between gap-2 rounded-lg bg-[#F9FBFE] px-3 py-2">
                    <span className="font-mono text-xs font-bold text-[#102A56]">{c.code}</span>
                    <span className="text-xs text-[#64748B]">{c.units}u</span>
                  </li>
                ))}
              </ul>

              {showError && !withinRange && (
                <p className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                  Select between {MIN_UNITS} and {MAX_UNITS} units before submitting.
                </p>
              )}

              {saved && withinRange && (
                <div className="mt-3 flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-xs font-medium text-emerald-800">
                  <IconCheck className="mt-0.5 h-4 w-4 shrink-0" />
                  Course registration successful. {totalUnits} units registered for {PORTAL.currentSemester} semester.
                </div>
              )}

              <button
                onClick={handleSave}
                disabled={!withinRange}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[linear-gradient(135deg,#102A56,#0A1930)] px-5 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
              >
                <IconBook className="h-4 w-4" />
                {saved ? "Registration Submitted" : "Submit Registration"}
              </button>
            </div>
          </Panel>

          <Panel className="bg-[linear-gradient(160deg,#F9FBFE,#F1F5FA)] p-5">
            <div className="flex items-center gap-2 text-[#A87E34]">
              <IconInfo className="h-4 w-4" />
              <p className="text-xs font-bold uppercase tracking-wide">Registration Rules</p>
            </div>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#64748B]">
              <li>• Register between 10th and 28th November, 2025.</li>
              <li>• Minimum {MIN_UNITS} units and maximum {MAX_UNITS} units.</li>
              <li>• Core courses are compulsory for your level.</li>
              <li>• Late registration attracts a penalty fee.</li>
            </ul>
          </Panel>

          <div className="flex items-center gap-2 rounded-xl border border-[#E3E8EF] bg-white px-4 py-3 text-xs text-[#64748B]">
            <IconSparkle className="h-4 w-4 shrink-0 text-[#C9A25B]" />
            {student.level} Level · {PORTAL.currentSemester} Semester · {PORTAL.session}
          </div>
        </div>
      </div>
    </div>
  );
}