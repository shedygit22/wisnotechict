import * as React from "react";
import Link from "next/link";

interface CrestProps {
  className?: string;
}

/**
 * University of Lagos crest — navy shield, gold ring, open book and waves.
 * Illustrative SVG mark for the registration portal (not the official logo).
 */
export function Crest({ className = "" }: CrestProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role="img"
      aria-label="University of Lagos crest"
    >
      <defs>
        <linearGradient id="crestNavy" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#173a72" />
          <stop offset="100%" stopColor="#0A1930" />
        </linearGradient>
        <linearGradient id="crestGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E3C88A" />
          <stop offset="55%" stopColor="#C9A25B" />
          <stop offset="100%" stopColor="#A87E34" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="48" fill="url(#crestNavy)" stroke="url(#crestGold)" strokeWidth="2" />
      <circle cx="50" cy="50" r="41" fill="none" stroke="#C9A25B" strokeWidth="0.8" opacity="0.55" />
      <path
        d="M50 20 74 28v18c0 15-10 24-24 30-14-6-24-15-24-30V28z"
        fill="none"
        stroke="#C9A25B"
        strokeWidth="1.6"
        opacity="0.9"
      />
      {/* open book */}
      <path d="M32 52c6-3 12-3 18 0 6-3 12-3 18 0v8c-6-3-12-3-18 0-6-3-12-3-18 0z" fill="#E7D3A4" opacity="0.95" />
      <path d="M50 52v8" stroke="#0A1930" strokeWidth="1.4" />
      {/* waves */}
      <path d="M30 66c4 0 4 3 8 3s4-3 8-3 4 3 8 3 4-3 8-3" stroke="#C9A25B" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M30 71c4 0 4 3 8 3s4-3 8-3 4 3 8 3 4-3 8-3" stroke="#C9A25B" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.75" />
      {/* sun rays */}
      <circle cx="50" cy="34" r="4" fill="#C9A25B" />
      <path d="M50 26v-3M50 45v3M42 34h-3M61 34h-3M44 28l-2-2M58 42l2 2M56 28l2-2M44 42l-2 2" stroke="#C9A25B" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

interface PortalBrandProps {
  className?: string;
  inverted?: boolean;
  compact?: boolean;
}

export function PortalBrand({ className = "", inverted = false, compact = false }: PortalBrandProps) {
  const title = inverted ? "text-white" : "text-[#0A1930]";
  const subtitle = inverted ? "text-[#B9C6DA]" : "text-[#64748B]";

  return (
    <Link href="/portal" className={`flex items-center gap-3 ${className}`}>
      <Crest className={compact ? "h-10 w-10 shrink-0" : "h-12 w-12 shrink-0"} />
      <span className="leading-tight">
        <span className={`block font-display text-[0.98rem] font-extrabold uppercase tracking-[0.08em] ${title}`}>
          University of Lagos
        </span>
        <span className={`block text-[0.66rem] font-semibold uppercase tracking-[0.2em] ${subtitle}`}>
          {compact ? "UNILAG" : "Student Registration Portal"}
        </span>
      </span>
    </Link>
  );
}

export default PortalBrand;