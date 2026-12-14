import { Panel, PanelHeader, PageHeading, Badge } from "@/components/portal/ui";
import { IconCalendar } from "@/components/portal/icons";
import { TIMETABLE, DAYS, PORTAL } from "@/lib/portal-data";

// Small clock icon not in the shared set; render inline.
function ClockIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export default function TimetablePage() {
  const byDay = (day: string) => TIMETABLE.filter((t) => t.day === day);

  return (
    <div>
      <PageHeading
        eyebrow="Academic"
        title="Timetable"
        description={`Your weekly class schedule for the ${PORTAL.session} ${PORTAL.currentSemester} semester.`}
        actions={<Badge tone="navy"><IconCalendar className="h-3.5 w-3.5" /> Week View</Badge>}
      />

      <Panel className="mb-6">
        <div className="flex flex-col gap-3 border-b border-[#EEF2F8] px-5 py-4 md:flex-row md:items-center md:justify-between md:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#161616] text-[#BFFF3C]">
              <IconCalendar className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-[#FAFAFA]">Regular Class Schedule</p>
              <p className="text-xs text-[#94A3B8]">{TIMETABLE.length} sessions this week</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 text-xs text-[#A3A3A3]">
            <span className="rounded-lg border border-[#2A2A2A] px-3 py-1.5">Lecture</span>
            <span className="rounded-lg border border-[#2A2A2A] px-3 py-1.5">Laboratory</span>
            <span className="rounded-lg border border-[#2A2A2A] px-3 py-1.5">Project</span>
          </div>
        </div>

        <div className="grid gap-px bg-[#EEF2F8] md:grid-cols-2 lg:grid-cols-5">
          {DAYS.map((day) => (
            <div key={day} className="bg-[#111111]">
              <div className="border-b border-[#EEF2F8] px-4 py-3">
                <p className="font-display text-sm font-bold text-[#FAFAFA]">{day}</p>
                <p className="text-[0.68rem] text-[#94A3B8]">
                  {byDay(day).length} {byDay(day).length === 1 ? "class" : "classes"}
                </p>
              </div>
              <div className="space-y-2 p-3">
                {byDay(day).length === 0 && (
                  <p className="rounded-lg bg-[#111111] px-3 py-4 text-center text-xs text-[#94A3B8]">
                    No classes
                  </p>
                )}
                {byDay(day).map((t, i) => {
                  const isLab = t.course.includes("Lab");
                  const isProject = t.course.includes("Project");
                  const accent = isLab ? "#BFFF3C" : isProject ? "#0F766E" : "#BFFF3C";
                  return (
                    <div
                      key={i}
                      className="rounded-lg border border-[#2A2A2A] bg-[#141414] p-3 transition-colors hover:border-[#BFFF3C]/30"
                      style={{ borderLeft: `3px solid ${accent}` }}
                    >
                      <div className="flex items-center gap-1.5 text-xs font-bold text-[#FAFAFA]">
                        <ClockIcon className="h-3.5 w-3.5 text-[#94A3B8]" />
                        {t.start} – {t.end}
                      </div>
                      <p className="mt-1 text-sm font-semibold leading-snug text-[#FAFAFA]">{t.course}</p>
                      <p className="mt-1 inline-flex items-center gap-1 text-xs text-[#A3A3A3]">
                        <span className="rounded bg-[#161616] px-1.5 py-0.5 font-medium text-[#BFFF3C]">{t.venue}</span>
                        {isLab && <Badge tone="gold">Lab</Badge>}
                        {isProject && <Badge tone="green">Project</Badge>}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </Panel>

      <Panel>
        <PanelHeader title="Full Schedule List" description="All sessions in chronological order" />
        <ul className="divide-y divide-[#EEF2F8]">
          {TIMETABLE.map((t, i) => (
            <li key={i} className="flex flex-col gap-1 px-5 py-3.5 transition-colors hover:bg-[#111111] sm:flex-row sm:items-center sm:gap-4 md:px-6">
              <div className="flex w-40 shrink-0 items-center gap-2 text-xs font-semibold text-[#A3A3A3]">
                <span className="rounded-md bg-[#161616] px-2 py-0.5 text-[#BFFF3C]">{t.day}</span>
                {t.start} – {t.end}
              </div>
              <p className="flex-1 text-sm font-medium text-[#FAFAFA]">{t.course}</p>
              <span className="w-fit rounded-md border border-[#2A2A2A] px-2 py-0.5 text-xs text-[#A3A3A3]">{t.venue}</span>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}