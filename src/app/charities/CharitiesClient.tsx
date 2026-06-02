"use client";

import { useState } from "react";
import Image from "next/image";
import type { CharityPlacement } from "@/types";

interface Props {
  placements: CharityPlacement[];
}

// ── Institution types ─────────────────────────────────────────────────────────

const INSTITUTION_TYPES = [
  { label: "Educational Institutions", icon: IconSchool },
  { label: "Regional Hospitals", icon: IconHospital },
  { label: "Civic Centers", icon: IconCivic },
  { label: "Public Libraries", icon: IconLibrary },
  { label: "Community Parks", icon: IconPark },
  { label: "Senior Care Facilities", icon: IconElderly },
];

// ── Separator ─────────────────────────────────────────────────────────────────

function Separator({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center ${className}`}>
      <div className="w-8 h-[2px] bg-black" />
      <div className="flex-1 h-px bg-black/12 ml-3" />
    </div>
  );
}

// ── Section label ─────────────────────────────────────────────────────────────

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[9px] font-black uppercase tracking-[0.32em] text-black/60 mb-5">
      {children}
    </p>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

export default function CharitiesClient({ placements }: Props) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <main className="max-w-[1300px] mx-auto px-6 md:px-20 py-12 pb-28 overflow-x-hidden">
      {/* ── Hero: Our Commitment ── */}
      <section className="mb-20">
        <p className="text-[10px] font-black uppercase tracking-[0.32em] text-black/70 mb-5">
          Eagle Commonwealth
        </p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-10 mb-12">
          <h1
            className="font-black leading-[0.9] text-black tracking-[0.04em] uppercase mb-10"
            style={{ fontSize: "clamp(3rem, 7vw, 7rem)" }}>
            <span className="block">Our</span>
            <span className="block">Commitment</span>
          </h1>
          <p className="text-[15px] md:text-[16px] leading-[1.75] text-black/80 border-t-2 pt-5 md:border-t-0 md:pt-0 md:border-l-2 md:pl-6 border-black pb-1">
            Art belongs to the public domain. The Eagle Commonwealth is
            dedicated to disseminating cultural heritage beyond the walls of our
            primary institution. Through our charitable placements programme, we
            systematically allocate select works from our deep archive to civic,
            educational, and medical institutions across the nation.
          </p>
        </div>
        <Separator />
      </section>

      {/* ── Who We Work With ── */}
      <section className="mb-20">
        <SectionLabel>Who We Work With</SectionLabel>
        <div className="flex flex-wrap gap-3">
          {INSTITUTION_TYPES.map(({ label, icon: Icon }) => (
            <div
              key={label}
              className="flex items-center gap-2.5 px-5 py-3 border-2 border-black text-[10px] font-black uppercase tracking-[0.2em]">
              <Icon />
              {label}
            </div>
          ))}
        </div>
      </section>

      <Separator className="mb-12" />

      {/* ── Current Placements ── */}
      <section className="mb-20">
        <div className="flex items-baseline justify-between gap-4 mb-10">
          <h2 className="text-[1.6rem] md:text-[2.2rem] font-black uppercase tracking-[0.04em] text-black leading-none">
            Current Placements
          </h2>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-black/55 shrink-0">
            {placements.length} {placements.length === 1 ? "Work" : "Works"}
          </p>
        </div>

        {placements.length === 0 ? (
          <p className="text-black/60 text-sm">No placements found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {placements.map((p) => (
              <PlacementCard key={p.id} placement={p} />
            ))}
          </div>
        )}
      </section>

      <Separator className="mb-20" />

      {/* ── Apply CTA ── */}
      <section className="mb-10">
        <div
          className="bg-black px-10 md:px-20 py-16 md:py-24 flex flex-col items-center text-center border-2 border-black"
          style={{ boxShadow: "8px 8px 0 0 rgba(0,0,0,0.4)" }}>
          <p className="text-[9px] font-black uppercase tracking-[0.32em] text-[#FFD200]/60 mb-5">
            Custodianship Programme
          </p>
          <h2 className="text-[2rem] md:text-[3rem] font-black uppercase tracking-[0.04em] text-[#FFD200] leading-none mb-6 max-w-2xl">
            Apply for a Donation
          </h2>
          <p className="text-[15px] leading-[1.75] text-[#FFD200]/75 mb-10 max-w-xl">
            Is your institution interested in becoming a custodian of cultural
            heritage? We are currently accepting applications for the upcoming
            exhibition year.
          </p>
          <button
            onClick={() => setModalOpen(true)}
            className="px-10 py-4 bg-[#FFD200] text-black text-[10px] font-black uppercase tracking-[0.22em] border-2 border-[#FFD200] hover:bg-black hover:text-[#FFD200] transition-colors"
            style={{ boxShadow: "4px 4px 0 0 rgba(255,210,0,0.6)" }}>
            Submit Application
          </button>
        </div>
      </section>

      {/* ── Application modal ── */}
      {modalOpen && <ApplicationModal onClose={() => setModalOpen(false)} />}
    </main>
  );
}

// ── Placement card ────────────────────────────────────────────────────────────

function PlacementCard({ placement }: { placement: CharityPlacement }) {
  const formattedDate = placement.placementDate
    ? new Date(placement.placementDate).getFullYear()
    : null;

  return (
    <div
      className="flex flex-col border-2 border-black bg-white hover:-translate-y-1 transition-transform duration-300"
      style={{ boxShadow: "6px 6px 0 0 rgba(0,0,0,0.35)" }}>
      {/* Image */}
      <div className="relative aspect-3/4 border-b-2 border-black overflow-hidden bg-black/5">
        {placement.artwork?.imageUrl ? (
          <Image
            fill
            src={placement.artwork.imageUrl}
            alt={placement.artwork.title}
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-black/20">
              No Image
            </span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-6 flex flex-col flex-1">
        {placement.artwork?.artistName && (
          <p className="text-[9px] font-black uppercase tracking-[0.22em] text-black/50 mb-1">
            {placement.artwork.collectionLabel ?? placement.artwork.artistName}
          </p>
        )}
        <h3 className="text-[16px] font-bold leading-snug text-black mb-4">
          {placement.artwork?.title ?? "Untitled Work"}
        </h3>
        {placement.story && (
          <p className="text-[12px] leading-[1.7] text-black/60 mb-5 line-clamp-3">
            {placement.story}
          </p>
        )}
        <div className="border-t border-black/15 pt-4 mt-auto">
          <p className="text-[9px] font-black uppercase tracking-[0.18em] text-black/50">
            Placed At
          </p>
          <p className="text-[13px] font-bold text-black mt-1">
            {placement.organizationName}
            {formattedDate && (
              <span className="text-black/40 font-semibold ml-2">
                · {formattedDate}
              </span>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}

// ── Application modal ─────────────────────────────────────────────────────────

function ApplicationModal({ onClose }: { onClose: () => void }) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setSubmitted(true);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}>
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div
        className="relative w-full max-w-lg max-h-[90dvh] flex flex-col bg-[#FFD200] border-2 border-black mx-4 md:mx-0 overflow-hidden"
        style={{ boxShadow: "8px 8px 0 0 rgba(0,0,0,0.45)" }}>
        {/* Header */}
        <div className="flex items-center justify-between px-7 py-5 border-b-2 border-black shrink-0">
          <div>
            <p className="text-[8px] font-black uppercase tracking-[0.3em] text-black/50 mb-1">
              Custodianship Programme
            </p>
            <h3 className="text-[1.1rem] font-black uppercase tracking-[0.06em]">
              Donation Application
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="hover:opacity-60 transition-opacity shrink-0">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto flex-1 modal-scroll">
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-16 px-7 text-center">
              <div className="w-14 h-14 bg-black flex items-center justify-center mb-6">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FFD200"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h4 className="text-[1.2rem] font-black uppercase tracking-[0.06em] mb-3">
                Application Received
              </h4>
              <p className="text-[13px] leading-[1.7] text-black/65 max-w-xs">
                Thank you for your interest. A member of our team will be in
                touch within 10 working days to discuss the next steps.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-7 flex flex-col gap-5">
              <FormField
                label="Institution Name"
                name="institution"
                type="text"
                required
                placeholder="e.g. City Public Library"
              />
              <FormField
                label="Contact Name"
                name="contact"
                type="text"
                required
                placeholder="Full name"
              />
              <FormField
                label="Email Address"
                name="email"
                type="email"
                required
                placeholder="your@institution.org"
              />
              <FormField
                label="Institution Type"
                name="type"
                type="text"
                placeholder="Hospital, Library, University…"
              />
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-black uppercase tracking-[0.24em] text-black/60">
                  Tell us about your institution
                </label>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Describe your institution, its public reach, and why you believe an artwork donation would benefit your community."
                  className="bg-transparent border-b border-black/30 text-[13px] text-black placeholder-black/35 focus:outline-none focus:border-black py-2 resize-none transition-colors"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="mt-2 w-full py-4 bg-black text-[#FFD200] text-[10px] font-black uppercase tracking-[0.22em] hover:bg-black/80 transition-colors disabled:opacity-50">
                {loading ? "Submitting…" : "Submit Application"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

function FormField({
  label,
  name,
  type,
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[9px] font-black uppercase tracking-[0.24em] text-black/60">
        {label}
      </label>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="bg-transparent border-b border-black/30 text-[13px] text-black placeholder-black/35 focus:outline-none focus:border-black py-2 transition-colors"
      />
    </div>
  );
}

// ── Icons ─────────────────────────────────────────────────────────────────────

function IconSchool() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  );
}

function IconHospital() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <path d="M12 7v6m-3-3h6" />
    </svg>
  );
}

function IconCivic() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round">
      <path d="M3 22h18M6 18V9m12 9V9M3 9l9-7 9 7" />
    </svg>
  );
}

function IconLibrary() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  );
}

function IconPark() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round">
      <path d="M17 14c1.7-1 3-3.3 3-5a3 3 0 0 0-3-3 3 3 0 0 0-3 3c0 1.7 1.3 4 3 5zM7 14c1.7-1 3-3.3 3-5a3 3 0 0 0-3-3 3 3 0 0 0-3 3c0 1.7 1.3 4 3 5zm5 8V10" />
    </svg>
  );
}

function IconElderly() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round">
      <circle cx="12" cy="5" r="2" />
      <path d="M12 7v5l-3 3m3-3 3 3M9 17v4m6-4v4" />
    </svg>
  );
}
