'use client'

import { useState, useEffect, useActionState } from 'react'
import Link from 'next/link'
import type { Artwork } from '@/types'
import {
  submitAcquireInquiry,
  submitNonprofitInquiry,
  type InquiryResult,
} from '@/app/actions/inquiries'

// ── Helpers ───────────────────────────────────────────────────────────────────

function capitalize(s: string) {
  return s.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}

const STATUS_CONFIG = {
  available: { label: 'Private Collection', bg: '#111111', fg: '#FFFFFF' },
  donated: { label: 'Donated', bg: '#0f3320', fg: '#7ED8A8' },
  sold: { label: 'Sold', bg: '#2a2826', fg: '#AAAAAA' },
} as const

// ── Main component ────────────────────────────────────────────────────────────

interface Props {
  artwork: Artwork
}

export default function ArtworkDetailClient({ artwork }: Props) {
  const [activeModal, setActiveModal] = useModalState()

  const badge = STATUS_CONFIG[artwork.status]
  const badgeLabel =
    artwork.status === 'donated' && artwork.placementOrg
      ? `Donated — ${artwork.placementOrg}`
      : badge.label

  return (
    <>
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-8 pb-20">
          {/* Breadcrumb */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-black/50 hover:text-black transition-colors mb-10"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m19 12H5" />
              <path d="m12 5-7 7 7 7" />
            </svg>
            Collection
          </Link>

          {/* Two-column layout */}
          <div className="grid grid-cols-1 lg:grid-cols-[55%_1fr] gap-10 lg:gap-16 items-start">
            {/* ── Artwork image ── */}
            <div
              className="overflow-hidden"
              style={{
                border: '8px solid #1a1714',
                boxShadow:
                  '0 0 0 1px #C9A55A, inset 0 0 0 1px rgba(201,165,90,0.25), 12px 16px 48px rgba(0,0,0,0.22)',
              }}
            >
              <div className="aspect-[4/5]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={artwork.imageUrl}
                  alt={artwork.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* ── Info panel ── */}
            <div className="flex flex-col gap-7 lg:pt-2">
              {/* Status badge */}
              <div>
                <span
                  className="inline-block px-4 py-2 text-[10px] font-black uppercase tracking-[0.22em]"
                  style={{ backgroundColor: badge.bg, color: badge.fg }}
                >
                  {badgeLabel}
                </span>
              </div>

              {/* Title + artist */}
              <div>
                <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-black leading-[1.05] text-black">
                  {artwork.title}
                </h1>
                <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.24em] text-black/45">
                  {artwork.artist.name}
                </p>
              </div>

              {/* Tags: medium, type, year */}
              {(artwork.medium || artwork.type || artwork.year) && (
                <div className="flex flex-wrap gap-2">
                  {artwork.medium && (
                    <Link
                      href={`/?medium=${encodeURIComponent(artwork.medium)}`}
                      className="px-3 py-1.5 text-[9px] font-black uppercase tracking-[0.14em] border-2 border-black text-black hover:bg-black hover:text-[#FFD200] transition-colors"
                    >
                      {artwork.medium}
                    </Link>
                  )}
                  {artwork.type && (
                    <Link
                      href={`/?type=${encodeURIComponent(artwork.type)}`}
                      className="px-3 py-1.5 text-[9px] font-black uppercase tracking-[0.14em] border-2 border-black text-black hover:bg-black hover:text-[#FFD200] transition-colors"
                    >
                      {artwork.type}
                    </Link>
                  )}
                  {artwork.year && (
                    <span className="px-3 py-1.5 text-[9px] font-black uppercase tracking-[0.14em] border-2 border-black/25 text-black/50">
                      {artwork.year}
                    </span>
                  )}
                </div>
              )}

              {/* Divider */}
              <div className="border-t-2 border-black/20" />

              {/* Details grid */}
              <div className="grid grid-cols-2 gap-x-10 gap-y-6">
                {artwork.size && (
                  <Detail label="Size" value={artwork.size} />
                )}
                {artwork.framedSize && (
                  <Detail label="Framed Size" value={artwork.framedSize} />
                )}
                {artwork.rarity && (
                  <Detail label="Rarity" value={capitalize(artwork.rarity)} />
                )}
                {artwork.condition && (
                  <Detail label="Condition" value={capitalize(artwork.condition)} />
                )}
                {artwork.signature !== undefined && (
                  <Detail
                    label="Signature"
                    value={artwork.signature ? 'Signed' : 'Unsigned'}
                  />
                )}
                {artwork.series && (
                  <Detail label="Series" value={artwork.series} />
                )}
              </div>

              {/* CTA buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={() => setActiveModal('acquire')}
                  className="flex-1 py-4 px-6 bg-black text-[#FFD200] text-[11px] font-black uppercase tracking-[0.14em] hover:bg-black/80 transition-colors"
                >
                  Acquire This Piece
                </button>
                <button
                  onClick={() => setActiveModal('nonprofit')}
                  className="flex-1 py-4 px-6 border-2 border-black text-black text-[11px] font-black uppercase tracking-[0.14em] hover:bg-black hover:text-[#FFD200] transition-colors"
                >
                  Request For Your Nonprofit
                </button>
              </div>
            </div>
          </div>

          {/* Provenance */}
          {artwork.provenance && (
            <section className="mt-16 max-w-3xl">
              <SectionHeading>Provenance</SectionHeading>
              <p className="mt-4 text-black/75 leading-relaxed text-[15px] whitespace-pre-line">
                {artwork.provenance}
              </p>
            </section>
          )}

          {/* Description */}
          {artwork.description && (
            <section className="mt-12 max-w-3xl">
              <SectionHeading>About This Piece</SectionHeading>
              <div className="mt-4 text-black/75 leading-relaxed text-[15px] whitespace-pre-line">
                {artwork.description}
              </div>
            </section>
          )}
        </div>
      </main>

      {/* ── Modals ── */}
      {activeModal === 'acquire' && (
        <AcquireModal
          artworkTitle={artwork.title}
          artworkId={artwork.documentId ?? artwork.id}
          onClose={() => setActiveModal(null)}
        />
      )}
      {activeModal === 'nonprofit' && (
        <NonprofitModal
          artworkTitle={artwork.title}
          artworkId={artwork.documentId ?? artwork.id}
          onClose={() => setActiveModal(null)}
        />
      )}
    </>
  )
}

// ── Sub-components ────────────────────────────────────────────────────────────

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[9px] font-black uppercase tracking-[0.22em] text-black/40 mb-1">
        {label}
      </p>
      <p className="text-[15px] font-bold text-black">{value}</p>
    </div>
  )
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-[9px] font-black uppercase tracking-[0.22em] text-black/40">
      {children}
    </h2>
  )
}

// ── Modal plumbing ────────────────────────────────────────────────────────────

function useModalState() {
  const [active, setActive] = useState<'acquire' | 'nonprofit' | null>(null)

  useEffect(() => {
    if (active) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [active])

  return [active, setActive] as const
}

interface ModalShellProps {
  title: string
  onClose: () => void
  children: React.ReactNode
}

function ModalShell({ title, onClose, children }: ModalShellProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
      style={{ backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#111111] text-white">
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-white/10">
          <h2 className="text-[11px] font-black uppercase tracking-[0.2em] text-white/60">
            {title}
          </h2>
          <button
            onClick={onClose}
            aria-label="Close"
            className="text-white/40 hover:text-white transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18" /><path d="m6 6 12 12" />
            </svg>
          </button>
        </div>
        <div className="px-8 py-8">{children}</div>
      </div>
    </div>
  )
}

// ── Field helpers ─────────────────────────────────────────────────────────────

function Field({
  label,
  name,
  type = 'text',
  required,
  placeholder,
  textarea,
}: {
  label: string
  name: string
  type?: string
  required?: boolean
  placeholder?: string
  textarea?: boolean
}) {
  const base =
    'w-full bg-transparent border-b border-white/20 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#FFD200] transition-colors resize-none'

  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[9px] font-black uppercase tracking-[0.2em] text-white/40">
        {label}
        {required && <span className="text-[#FFD200] ml-1">*</span>}
      </label>
      {textarea ? (
        <textarea
          name={name}
          required={required}
          placeholder={placeholder}
          rows={3}
          className={base}
        />
      ) : (
        <input
          name={name}
          type={type}
          required={required}
          placeholder={placeholder}
          className={base}
        />
      )}
    </div>
  )
}

function ArtworkPrePopField({ value }: { value: string }) {
  return (
    <div className="mb-6 px-4 py-3 bg-white/5 border border-white/10">
      <p className="text-[9px] font-black uppercase tracking-[0.2em] text-white/40 mb-1">
        Artwork
      </p>
      <p className="text-sm font-bold text-[#FFD200]">{value}</p>
    </div>
  )
}

function SubmitButton({ pending }: { pending: boolean }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full mt-6 py-4 bg-[#FFD200] text-black text-[11px] font-black uppercase tracking-[0.18em] hover:bg-[#f0c600] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {pending ? 'Sending…' : 'Submit Inquiry'}
    </button>
  )
}

// ── Acquire modal ─────────────────────────────────────────────────────────────

function AcquireModal({
  artworkTitle,
  artworkId,
  onClose,
}: {
  artworkTitle: string
  artworkId: string
  onClose: () => void
}) {
  const [state, formAction, pending] = useActionState<InquiryResult | null, FormData>(
    submitAcquireInquiry,
    null,
  )

  return (
    <ModalShell title="Acquire This Piece" onClose={onClose}>
      {state?.success ? (
        <SuccessMessage onClose={onClose} />
      ) : (
        <form action={formAction} className="flex flex-col gap-5">
          <input type="hidden" name="artworkId" value={artworkId} />
          <ArtworkPrePopField value={artworkTitle} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Field label="Full Name" name="fullName" required placeholder="Your full name" />
            <Field label="Email" name="email" type="email" required placeholder="you@example.com" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Field label="Phone (optional)" name="phone" type="tel" placeholder="+1 555 000 0000" />
            <Field label="Organization or Individual" name="organizationOrIndividual" placeholder="e.g. Private Collector" />
          </div>
          <Field label="Message / Offer" name="message" textarea placeholder="Tell us about your interest in this piece…" />
          <Field label="How did you hear about us?" name="howDidYouHear" placeholder="e.g. Instagram, referral, press" />
          {state?.error && (
            <p className="text-sm text-red-400">{state.error}</p>
          )}
          <SubmitButton pending={pending} />
        </form>
      )}
    </ModalShell>
  )
}

// ── Nonprofit modal ───────────────────────────────────────────────────────────

function NonprofitModal({
  artworkTitle,
  artworkId,
  onClose,
}: {
  artworkTitle: string
  artworkId: string
  onClose: () => void
}) {
  const [state, formAction, pending] = useActionState<InquiryResult | null, FormData>(
    submitNonprofitInquiry,
    null,
  )

  return (
    <ModalShell title="Request For Your Nonprofit" onClose={onClose}>
      {state?.success ? (
        <SuccessMessage onClose={onClose} />
      ) : (
        <form action={formAction} className="flex flex-col gap-5">
          <input type="hidden" name="artworkId" value={artworkId} />
          <ArtworkPrePopField value={artworkTitle} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Field label="Organization Name" name="organizationName" required placeholder="Your nonprofit's name" />
            <Field label="Contact Name" name="contactName" required placeholder="Your full name" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Field label="Email" name="email" type="email" required placeholder="you@org.org" />
            <Field label="Phone" name="phone" type="tel" placeholder="+1 555 000 0000" />
          </div>
          <Field label="Nonprofit Status / EIN" name="nonprofitStatusEin" placeholder="501(c)(3) · EIN 00-0000000" />
          <Field
            label="Describe the space where this artwork would be displayed"
            name="spaceDescription"
            textarea
            placeholder="Waiting room, gallery wall, common area…"
          />
          <Field
            label="Mission of your organization"
            name="organizationMission"
            textarea
            placeholder="Tell us what your organization does and who it serves…"
          />
          <Field
            label="Why this piece?"
            name="whyThisPiece"
            textarea
            placeholder="Why does this work resonate with your mission?"
          />
          <Field
            label="Additional message"
            name="message"
            textarea
            placeholder="Anything else you'd like us to know…"
          />
          {state?.error && (
            <p className="text-sm text-red-400">{state.error}</p>
          )}
          <SubmitButton pending={pending} />
        </form>
      )}
    </ModalShell>
  )
}

// ── Success state ─────────────────────────────────────────────────────────────

function SuccessMessage({ onClose }: { onClose: () => void }) {
  return (
    <div className="flex flex-col items-center gap-6 py-8 text-center">
      <div className="w-14 h-14 rounded-full bg-[#FFD200] flex items-center justify-center">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </div>
      <div>
        <h3 className="text-xl font-black text-white mb-2">Inquiry received</h3>
        <p className="text-sm text-white/60 max-w-sm">
          Thank you — we&apos;ll be in touch shortly.
        </p>
      </div>
      <button
        onClick={onClose}
        className="px-8 py-3 border border-white/20 text-[11px] font-black uppercase tracking-[0.18em] text-white hover:border-[#FFD200] hover:text-[#FFD200] transition-colors"
      >
        Close
      </button>
    </div>
  )
}
