"use client";

import * as React from "react";
import { useAuth } from "@/components/portal/auth-provider";
import { Panel, PanelHeader, PageHeading, Badge } from "@/components/portal/ui";
import { IconUpload, IconShield, IconCheck, IconMail, IconPhone } from "@/components/portal/icons";
import { FACULTIES, PORTAL } from "@/lib/portal-data";

export default function ProfilePage() {
  const { student, updateStudent } = useAuth();
  const [saved, setSaved] = React.useState(false);

  if (!student) return null;

  const departments = FACULTIES.find((f) => f.faculty === student.faculty)?.departments ?? [];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    updateStudent({
      firstName: String(form.get("firstName") || student.firstName),
      lastName: String(form.get("lastName") || student.lastName),
      middleName: String(form.get("middleName") || ""),
      phone: String(form.get("phone") || ""),
      email: String(form.get("email") || ""),
      address: String(form.get("address") || ""),
      stateOfOrigin: String(form.get("stateOfOrigin") || ""),
      nationality: String(form.get("nationality") || ""),
      nextOfKinName: String(form.get("nextOfKinName") || ""),
      nextOfKinPhone: String(form.get("nextOfKinPhone") || ""),
      nextOfKinRelation: String(form.get("nextOfKinRelation") || ""),
    });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  };

  const initials = `${student.firstName.charAt(0)}${student.lastName.charAt(0)}`.toUpperCase();

  return (
    <div>
      <PageHeading
        eyebrow="My Account"
        title="My Profile"
        description="Review and update your personal and contact details. Changes apply to your student record immediately in this demo."
      />

      <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <Panel>
            <PanelHeader title="Personal Information" description="Basic details as held by the university" />
            <div className="grid gap-4 p-5 md:grid-cols-2 md:p-6">
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-[#FAFAFA]">First Name</span>
                <input name="firstName" defaultValue={student.firstName} className="input" required />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-[#FAFAFA]">Last Name</span>
                <input name="lastName" defaultValue={student.lastName} className="input" required />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-[#FAFAFA]">Middle Name</span>
                <input name="middleName" defaultValue={student.middleName} className="input" />
              </label>
              <div>
                <span className="mb-1.5 block text-sm font-semibold text-[#FAFAFA]">Matriculation Number</span>
                <div className="input flex items-center justify-between bg-[#111111] text-[#A3A3A3]">
                  <span className="font-mono">{student.matricNumber}</span>
                  <Badge tone="navy">Verified</Badge>
                </div>
              </div>
              <div>
                <span className="mb-1.5 block text-sm font-semibold text-[#FAFAFA]">Gender</span>
                <div className="input flex items-center bg-[#111111] text-[#A3A3A3]">{student.gender}</div>
              </div>
              <div>
                <span className="mb-1.5 block text-sm font-semibold text-[#FAFAFA]">Date of Birth</span>
                <div className="input flex items-center bg-[#111111] text-[#A3A3A3]">
                  {new Date(student.dateOfBirth).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  })}
                </div>
              </div>
            </div>
          </Panel>

          <Panel>
            <PanelHeader title="Contact Details" description="How the university can reach you" />
            <div className="grid gap-4 p-5 md:grid-cols-2 md:p-6">
              <label className="block md:col-span-2">
                <span className="mb-1.5 block text-sm font-semibold text-[#FAFAFA]">Email Address</span>
                <div className="relative">
                  <IconMail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
                  <input
                    name="email"
                    type="email"
                    defaultValue={student.email}
                    className="input pl-10"
                  />
                </div>
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-[#FAFAFA]">Phone Number</span>
                <div className="relative">
                  <IconPhone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
                  <input name="phone" defaultValue={student.phone} className="input pl-10" />
                </div>
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-[#FAFAFA]">Nationality</span>
                <input name="nationality" defaultValue={student.nationality} className="input" />
              </label>
              <label className="block md:col-span-2">
                <span className="mb-1.5 block text-sm font-semibold text-[#FAFAFA]">Residential Address</span>
                <input name="address" defaultValue={student.address} className="input" />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-[#FAFAFA]">State of Origin</span>
                <input name="stateOfOrigin" defaultValue={student.stateOfOrigin} className="input" />
              </label>
            </div>
          </Panel>

          <Panel>
            <PanelHeader title="Next of Kin" description="Emergency contact person" />
            <div className="grid gap-4 p-5 md:grid-cols-3 md:p-6">
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-[#FAFAFA]">Full Name</span>
                <input name="nextOfKinName" defaultValue={student.nextOfKinName} className="input" />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-[#FAFAFA]">Relationship</span>
                <input name="nextOfKinRelation" defaultValue={student.nextOfKinRelation} className="input" />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-[#FAFAFA]">Phone Number</span>
                <input name="nextOfKinPhone" defaultValue={student.nextOfKinPhone} className="input" />
              </label>
            </div>
          </Panel>

          <div className="flex items-center gap-3">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[linear-gradient(135deg,#D4FF4D,#A8E81A)] px-6 py-3 text-sm font-semibold text-black transition-transform hover:-translate-y-0.5"
            >
              {saved ? (
                <>
                  <IconCheck className="h-4 w-4" /> Changes Saved
                </>
              ) : (
                "Save Changes"
              )}
            </button>
            <p className="text-xs text-[#94A3B8]">Last synced with student record just now</p>
          </div>
        </div>

        {/* Aside */}
        <div className="space-y-6">
          <Panel className="p-6 text-center">
            <div className="relative mx-auto mb-4 w-fit">
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[linear-gradient(135deg,#171717,#050505)] font-display text-3xl font-extrabold text-[#BFFF3C]">
                {initials}
              </div>
              <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#BFFF3C] text-white">
                <IconCheck className="h-3.5 w-3.5" />
              </span>
            </div>
            <p className="font-display text-lg font-bold text-[#FAFAFA]">
              {student.firstName} {student.lastName}
            </p>
            <p className="text-sm text-[#A3A3A3]">{student.programme}</p>
            <p className="mt-1 font-mono text-xs text-[#94A3B8]">{student.matricNumber}</p>
            <button
              type="button"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#2A2A2A] px-4 py-2.5 text-sm font-semibold text-[#FAFAFA] transition-colors hover:bg-[#111111]"
            >
              <IconUpload className="h-4 w-4" /> Update photo
            </button>
          </Panel>

          <Panel>
            <PanelHeader title="Academic Details" />
            <dl className="space-y-3 p-5 text-sm">
              {[
                ["Faculty", student.faculty],
                ["Department", student.department],
                ["Programme", student.programme],
                ["Level", `${student.level} Level`],
                ["Mode", student.mode],
                ["Session", PORTAL.session],
                ["Semester", PORTAL.currentSemester],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-3">
                  <dt className="text-[#94A3B8]">{k}</dt>
                  <dd className="text-right font-medium text-[#FAFAFA]">{v}</dd>
                </div>
              ))}
            </dl>
          </Panel>

          <Panel className="bg-[linear-gradient(160deg,#111111,#F1F5FA)] p-5">
            <div className="flex items-center gap-2 text-[#BFFF3C]">
              <IconShield className="h-4 w-4" />
              <p className="text-xs font-bold uppercase tracking-wide">Record Verified</p>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#A3A3A3]">
              Your student record has been verified against the university database. Contact the ICT
              helpdesk if any detail needs correction.
            </p>
          </Panel>
        </div>
      </form>
    </div>
  );
}