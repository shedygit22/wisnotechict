"use client";

import * as React from "react";
import { useAuth } from "@/components/portal/auth-provider";
import { Panel, PanelHeader, PageHeading, Badge, StatCard } from "@/components/portal/ui";
import { IconChart, IconDownload, IconCheck, IconSparkle } from "@/components/portal/icons";
import { RESULTS, GRADE_LEGEND, PORTAL, type SemesterResult } from "@/lib/portal-data";

const gradeTone = (grade: string) =>
  grade === "A" ? "green" : grade === "B" ? "blue" : grade === "C" ? "gold" : grade === "F" ? "red" : "slate";

export default function ResultsPage() {
  const { student } = useAuth();
  const [selectedId, setSelectedId] = React.useState(RESULTS[0].id);

  if (!student) return null;

  const current: SemesterResult = RESULTS.find((r) => r.id === selectedId) ?? RESULTS[0];
  const totalUnits = current.rows.reduce((s, r) => s + r.units, 0);
  const totalPoints = current.rows.reduce((s, r) => s + r.points * r.units, 0);
  const passed = current.rows.filter((r) => r.grade !== "F").length;

  return (
    <div>
      <PageHeading
        eyebrow="Academic"
        title="My Results"
        description="View your semester results, grade points and cumulative GPA."
        actions={
          <button className="inline-flex items-center gap-2 rounded-xl border border-[#2A2A2A] px-4 py-2.5 text-sm font-semibold text-[#FAFAFA] transition-colors hover:bg-[#111111]">
            <IconDownload className="h-4 w-4" /> Download Transcript
          </button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Cumulative CGPA" value={student.cgpa.toFixed(2)} hint="out of 5.00" icon={<IconChart className="h-4 w-4" />} tone="gold" />
        <StatCard label="This Semester GPA" value={current.gpa.toFixed(2)} hint={`${current.semester} · ${current.level} Level`} icon={<IconCheck className="h-4 w-4" />} tone="green" />
        <StatCard label="Courses Passed" value={`${passed}/${current.rows.length}`} hint="this semester" icon={<IconCheck className="h-4 w-4" />} />
        <StatCard label="Total Units" value={totalUnits} hint="this semester" icon={<IconSparkle className="h-4 w-4" />} />
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {RESULTS.map((r) => (
          <button
            key={r.id}
            onClick={() => setSelectedId(r.id)}
            className={`rounded-xl border px-4 py-2 text-sm font-semibold transition-all ${
              selectedId === r.id
                ? "border-[#BFFF3C] bg-[#BFFF3C] text-black"
                : "border-[#2A2A2A] bg-[#111111] text-[#A3A3A3] hover:border-[#BFFF3C]/30"
            }`}
          >
            {r.level} Level · {r.semester} Sem ({r.session})
          </button>
        ))}
      </div>

      <Panel className="mt-4">
        <PanelHeader
          title={`${current.level} Level — ${current.semester} Semester`}
          description={`${current.session} session · ${current.rows.length} courses`}
          action={<Badge tone="gold">GPA {current.gpa.toFixed(2)}</Badge>}
        />
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#EEF2F8] text-left text-[0.68rem] font-bold uppercase tracking-[0.12em] text-[#94A3B8]">
                <th className="px-5 py-3 md:px-6">Course</th>
                <th className="px-5 py-3 text-center">Units</th>
                <th className="px-5 py-3 text-center">Score</th>
                <th className="px-5 py-3 text-center">Grade</th>
                <th className="px-5 py-3 text-center">Points</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF2F8]">
              {current.rows.map((row) => (
                <tr key={row.code} className="transition-colors hover:bg-[#111111]">
                  <td className="px-5 py-3.5 md:px-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-[#161616] px-2 py-0.5 font-mono text-xs font-bold text-[#BFFF3C]">
                        {row.code}
                      </span>
                      <span className="font-medium text-[#FAFAFA]">{row.title}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-center text-[#A3A3A3]">{row.units}</td>
                  <td className="px-5 py-3.5 text-center font-semibold text-[#FAFAFA]">{row.score}</td>
                  <td className="px-5 py-3.5 text-center">
                    <Badge tone={gradeTone(row.grade)}>{row.grade}</Badge>
                  </td>
                  <td className="px-5 py-3.5 text-center font-semibold text-[#FAFAFA]">{row.points}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-[#2A2A2A] bg-[#111111]">
                <td className="px-5 py-3.5 font-bold text-[#FAFAFA] md:px-6">Total / GPA</td>
                <td className="px-5 py-3.5 text-center font-bold text-[#FAFAFA]">{totalUnits}</td>
                <td className="px-5 py-3.5" />
                <td className="px-5 py-3.5" />
                <td className="px-5 py-3.5 text-center font-display text-base font-extrabold text-[#BFFF3C]">
                  {totalPoints} pts
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </Panel>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <Panel>
          <PanelHeader title="Grading Scale" description="How scores translate to grades and points" />
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#EEF2F8] text-left text-[0.68rem] font-bold uppercase tracking-[0.12em] text-[#94A3B8]">
                  <th className="px-5 py-3 md:px-6">Grade</th>
                  <th className="px-5 py-3">Score Range</th>
                  <th className="px-5 py-3">Meaning</th>
                  <th className="px-5 py-3 text-right md:px-6">Points</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF2F8]">
                {GRADE_LEGEND.map((g) => (
                  <tr key={g.grade}>
                    <td className="px-5 py-3 md:px-6">
                      <Badge tone={gradeTone(g.grade)}>{g.grade}</Badge>
                    </td>
                    <td className="px-5 py-3 text-[#A3A3A3]">{g.range}</td>
                    <td className="px-5 py-3 text-[#A3A3A3]">{g.meaning}</td>
                    <td className="px-5 py-3 text-right font-semibold text-[#FAFAFA] md:px-6">{g.points}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>

        <Panel className="bg-[linear-gradient(160deg,#111111,#F1F5FA)] p-6">
          <div className="flex items-center gap-2 text-[#BFFF3C]">
            <IconChart className="h-4 w-4" />
            <p className="text-xs font-bold uppercase tracking-wide">Academic Standing</p>
          </div>
          <p className="mt-3 font-display text-3xl font-extrabold text-[#FAFAFA]">
            {student.cgpa >= 4.5 ? "First Class" : student.cgpa >= 3.5 ? "Second Class Upper" : student.cgpa >= 2.5 ? "Second Class Lower" : "Good Standing"}
          </p>
          <p className="mt-1 text-sm text-[#A3A3A3]">
            Your cumulative GPA of {student.cgpa.toFixed(2)} places you in good academic standing.
          </p>
          <div className="mt-4 space-y-2 text-xs text-[#A3A3A3]">
            <p className="flex items-center gap-2">
              <IconCheck className="h-4 w-4 text-emerald-600" /> No outstanding carries
            </p>
            <p className="flex items-center gap-2">
              <IconCheck className="h-4 w-4 text-emerald-600" /> Eligible for {PORTAL.session} {PORTAL.currentSemester} semester
            </p>
          </div>
        </Panel>
      </div>
    </div>
  );
}