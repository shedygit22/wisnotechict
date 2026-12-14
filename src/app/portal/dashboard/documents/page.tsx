import { Panel, PanelHeader, PageHeading, Badge } from "@/components/portal/ui";
import { IconFile, IconDownload, IconShield, IconSparkle } from "@/components/portal/icons";
import { DOCUMENTS, formatDate } from "@/lib/portal-data";

const categoryTone = (category: string) =>
  category === "Admission" ? "navy" : category === "Academic" ? "blue" : "gold";

export default function DocumentsPage() {
  return (
    <div>
      <PageHeading
        eyebrow="My Account"
        title="Documents"
        description="Download your admission letter, student ID, receipts and result slips from the portal."
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        {[
          { title: "Admission Letter", icon: IconFile, hint: "Admission" },
          { title: "Student ID Card", icon: IconShield, hint: "Identity" },
          { title: "Fee Receipt", icon: IconSparkle, hint: "Finance" },
        ].map(({ title, icon: Icon, hint }) => (
          <a
            key={title}
            href="#"
            className="group flex items-center gap-4 rounded-2xl border border-[#E3E8EF] bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#102A56]/30 hover:shadow-soft"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F4F7FB] text-[#102A56] transition-colors group-hover:bg-[#102A56] group-hover:text-[#E3C88A]">
              <Icon className="h-5 w-5" />
            </span>
            <div className="flex-1">
              <p className="text-sm font-semibold text-[#0A1930]">{title}</p>
              <p className="text-xs text-[#94A3B8]">{hint}</p>
            </div>
            <IconDownload className="h-4 w-4 text-[#94A3B8] transition-colors group-hover:text-[#102A56]" />
          </a>
        ))}
      </div>

      <Panel>
        <PanelHeader
          title="All Documents"
          description="Securely stored documents linked to your student record"
          action={<Badge tone="slate">{DOCUMENTS.length} files</Badge>}
        />
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#EEF2F8] text-left text-[0.68rem] font-bold uppercase tracking-[0.12em] text-[#94A3B8]">
                <th className="px-5 py-3 md:px-6">Document</th>
                <th className="px-5 py-3">Category</th>
                <th className="px-5 py-3">Type</th>
                <th className="px-5 py-3">Size</th>
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3 text-right md:px-6">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF2F8]">
              {DOCUMENTS.map((doc) => (
                <tr key={doc.id} className="transition-colors hover:bg-[#F9FBFE]">
                  <td className="px-5 py-3.5 md:px-6">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F4F7FB] text-[#102A56]">
                        <IconFile className="h-4 w-4" />
                      </span>
                      <span className="font-medium text-[#0A1930]">{doc.title}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <Badge tone={categoryTone(doc.category)}>{doc.category}</Badge>
                  </td>
                  <td className="px-5 py-3.5 text-[#64748B]">{doc.type}</td>
                  <td className="px-5 py-3.5 text-[#64748B]">{doc.size}</td>
                  <td className="px-5 py-3.5 text-[#64748B]">{formatDate(doc.date)}</td>
                  <td className="px-5 py-3.5 text-right md:px-6">
                    <a
                      href="#"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#E3E8EF] px-3 py-1.5 text-xs font-semibold text-[#0A1930] transition-colors hover:border-[#102A56]/30 hover:bg-[#F5F7FA]"
                    >
                      <IconDownload className="h-3.5 w-3.5" /> Download
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <p className="mt-4 text-center text-xs text-[#94A3B8]">
        Documents are for demonstration purposes only. Contact ICT support for official copies.
      </p>
    </div>
  );
}