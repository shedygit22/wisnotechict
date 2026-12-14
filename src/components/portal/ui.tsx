import * as React from "react";

export function Panel({
  className = "",
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`rounded-2xl border border-[#2A2A2A] bg-[#111111] shadow-[0_1px_2px_rgba(10,25,48,0.04)] ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function PanelHeader({
  title,
  description,
  action,
  className = "",
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex items-start justify-between gap-4 border-b border-[#2A2A2A] px-5 py-4 md:px-6 ${className}`}>
      <div>
        <h2 className="font-display text-base font-bold text-[#FAFAFA]">{title}</h2>
        {description && <p className="mt-0.5 text-sm text-[#A3A3A3]">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export type BadgeTone = "navy" | "gold" | "green" | "red" | "slate" | "blue";

const BADGE_TONES: Record<BadgeTone, string> = {
  navy: "bg-[#BFFF3C]/10 text-[#BFFF3C] border-[#BFFF3C]/15",
  gold: "bg-[#BFFF3C]/15 text-[#8A6A22] border-[#BFFF3C]/25",
  green: "bg-emerald-50 text-emerald-700 border-emerald-200",
  red: "bg-red-50 text-red-700 border-red-200",
  slate: "bg-slate-100 text-slate-600 border-slate-200",
  blue: "bg-sky-50 text-sky-700 border-sky-200",
};

export function Badge({
  tone = "slate",
  children,
  className = "",
}: {
  tone?: BadgeTone;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[0.7rem] font-bold ${BADGE_TONES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export function PageHeading({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        {eyebrow && (
          <p className="text-[0.66rem] font-bold uppercase tracking-[0.18em] text-[#8FE000]">
            {eyebrow}
          </p>
        )}
        <h2 className="mt-1 font-display text-2xl font-bold text-[#FAFAFA]">{title}</h2>
        {description && <p className="mt-1.5 max-w-2xl text-sm text-[#A3A3A3]">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function StatCard({
  label,
  value,
  hint,
  icon,
  tone = "navy",
}: {
  label: string;
  value: React.ReactNode;
  hint?: string;
  icon?: React.ReactNode;
  tone?: "navy" | "gold" | "green" | "red";
}) {
  const toneMap = {
    navy: "bg-[#BFFF3C]/10 text-[#BFFF3C]",
    gold: "bg-[#BFFF3C]/15 text-[#8FE000]",
    green: "bg-emerald-50 text-emerald-600",
    red: "bg-red-50 text-red-600",
  } as const;
  return (
    <Panel className="p-5">
      <div className="flex items-start justify-between">
        <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-[#94A3B8]">{label}</p>
        {icon && (
          <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${toneMap[tone]}`}>
            {icon}
          </span>
        )}
      </div>
      <p className="mt-3 font-display text-2xl font-extrabold text-[#FAFAFA]">{value}</p>
      {hint && <p className="mt-1 text-xs text-[#94A3B8]">{hint}</p>}
    </Panel>
  );
}

export function Progress({ value, className = "" }: { value: number; className?: string }) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className={`h-2 w-full overflow-hidden rounded-full bg-[#EEF2F8] ${className}`}>
      <div
        className="h-full rounded-full bg-[linear-gradient(90deg,#BFFF3C,#BFFF3C)] transition-all duration-500"
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}