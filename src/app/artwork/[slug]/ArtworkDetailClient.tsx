'use client'

import { useState, useEffect, useActionState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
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

// ── Separator ─────────────────────────────────────────────────────────────────

function Separator({ className = '' }: { className?: string }) {
  return (
    <div className={`relative flex items-center ${className}`}>
      <div className="w-8 h-[2px] bg-black" />
      <div className="flex-1 h-px bg-black/12 ml-3" />
    </div>
  )
}

// ── Section heading ───────────────────────────────────────────────────────────

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4 mb-6">
      <h2 className="text-[9px] font-black uppercase tracking-[0.34em] text-black/70 shrink-0">
        {children}
      </h2>
      <div className="flex-1 h-px bg-black/12" />
    </div>
  )
}

// ── Detail cell ───────────────────────────────────────────────────────────────

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-l-2 border-black/10 pl-3">
      <p className="text-[8.5px] font-black uppercase tracking-[0.26em] text-black/60 mb-1.5">
        {label}
      </p>
      <p className="text-[14px] font-semibold text-black leading-snug">{value}</p>
    </div>
  )
}

// ── Main component ────────────────────────────────────────────────────────────

interface Props {
  artwork: Artwork
}

export default function ArtworkDetailClient({ artwork }: Props) {
  const [activeModal, setActiveModal] = useModalState()

  const badge = STATUS_CONFIG[artwork.collectionStatus]
  const badgeLabel =
    artwork.collectionStatus === 'donated' && artwork.placementOrg
      ? `Donated — ${artwork.placementOrg}`
      : badge.label

  return (
    <>
      <main className="flex-1">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20 py-8 pb-24">

          {/* Breadcrumb */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.22em] text-black/70 hover:text-black transition-colors mb-10"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="m19 12H5" /><path d="m12 5-7 7 7 7" />
            </svg>
            Collection
          </Link>

          {/* ── Top separator ── */}
          <Separator className="mb-12" />

          {/* ── Two-column layout ── */}
          <div className="grid grid-cols-1 lg:grid-cols-[52%_1fr] gap-12 lg:gap-20 items-start">

            {/* ── Museum frame ── */}
            <div>
              {/* Outer gold accent line + dark frame + cream mat */}
              <div
                style={{
                  boxShadow:
                    '0 0 0 1px rgba(180,140,60,0.45), 0 0 0 13px #1c1208, 0 0 0 14px rgba(180,140,60,0.3), 20px 28px 80px rgba(0,0,0,0.28)',
                  border: '13px solid #1c1208',
                }}
              >
                {/* Cream mat */}
                <div
                  style={{
                    backgroundColor: '#F5F0E6',
                    padding: '18px 18px 28px',
                    borderTop: '1px solid rgba(180,140,60,0.2)',
                    borderLeft: '1px solid rgba(180,140,60,0.2)',
                    borderRight: '1px solid rgba(40,25,5,0.4)',
                    borderBottom: '1px solid rgba(40,25,5,0.4)',
                  }}
                >
                  <Image
                    src={artwork.imageUrl}
                    alt={artwork.title}
                    width={800}
                    height={1000}
                    sizes="(max-width: 1024px) 100vw, 52vw"
                    className="w-full h-auto block"
                    style={{ boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.06)' }}
                  />
                  {/* Mat caption */}
                  <div className="mt-5 text-center">
                    <p
                      style={{
                        fontFamily: 'serif',
                        fontSize: '9px',
                        letterSpacing: '0.14em',
                        color: 'rgba(0,0,0,0.58)',
                        textTransform: 'uppercase',
                      }}
                    >
                      {artwork.title}
                      {artwork.artist?.name ? ` · ${artwork.artist.name}` : ''}
                      {artwork.year ? ` · ${artwork.year}` : ''}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* ── Info panel ── */}
            <div className="flex flex-col gap-8 lg:pt-1">

              {/* Status badge */}
              <div>
                <span
                  className="inline-block px-4 py-2 text-[9px] font-black uppercase tracking-[0.26em]"
                  style={{ backgroundColor: badge.bg, color: badge.fg }}
                >
                  {badgeLabel}
                </span>
              </div>

              {/* Title + artist */}
              <div>
                <h1 className="text-4xl md:text-5xl lg:text-[3.2rem] font-black leading-[1.04] text-black">
                  {artwork.title}
                </h1>
                {artwork.artist.slug ? (
                  <Link
                    href={`/artists/${artwork.artist.slug}`}
                    className="mt-3 inline-block text-[10px] font-bold uppercase tracking-[0.28em] text-black/70 hover:text-black transition-colors"
                  >
                    {artwork.artist.name}
                  </Link>
                ) : (
                  <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.28em] text-black/70">
                    {artwork.artist.name}
                  </p>
                )}
              </div>

              {/* Tags: medium, type, year */}
              {(artwork.medium || artwork.type || artwork.year) && (
                <div className="flex flex-wrap gap-2">
                  {artwork.medium && (
                    <Link
                      href={`/?medium=${encodeURIComponent(artwork.medium)}`}
                      className="px-3 py-1.5 text-[8.5px] font-black uppercase tracking-[0.16em] border border-black text-black hover:bg-black hover:text-[#FFD200] transition-colors"
                    >
                      {artwork.medium}
                    </Link>
                  )}
                  {artwork.type && (
                    <Link
                      href={`/?type=${encodeURIComponent(artwork.type)}`}
                      className="px-3 py-1.5 text-[8.5px] font-black uppercase tracking-[0.16em] border border-black text-black hover:bg-black hover:text-[#FFD200] transition-colors"
                    >
                      {artwork.type}
                    </Link>
                  )}
                  {artwork.year && (
                    <span className="px-3 py-1.5 text-[8.5px] font-black uppercase tracking-[0.16em] border border-black/20 text-black/85">
                      {artwork.year}
                    </span>
                  )}
                </div>
              )}

              {/* ── Separator ── */}
              <Separator />

              {/* Details grid */}
              <div className="grid grid-cols-2 gap-x-8 gap-y-5">
                {artwork.size && <Detail label="Size" value={artwork.size} />}
                {artwork.framedSize && <Detail label="Framed Size" value={artwork.framedSize} />}
                {artwork.rarity && <Detail label="Rarity" value={capitalize(artwork.rarity)} />}
                {artwork.condition && <Detail label="Condition" value={capitalize(artwork.condition)} />}
                {artwork.signature !== undefined && (
                  <Detail label="Signature" value={artwork.signature ? 'Signed' : 'Unsigned'} />
                )}
                {artwork.series && <Detail label="Series" value={artwork.series} />}
              </div>

              {/* ── Separator ── */}
              <Separator />

              {/* CTA buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => setActiveModal('acquire')}
                  className="flex-1 py-4 px-6 bg-black text-[#FFD200] text-[10px] font-black uppercase tracking-[0.18em] hover:bg-black/80 transition-colors"
                >
                  Acquire This Piece
                </button>
                <button
                  onClick={() => setActiveModal('nonprofit')}
                  className="flex-1 py-4 px-6 border border-black text-black text-[10px] font-black uppercase tracking-[0.18em] hover:bg-black hover:text-[#FFD200] transition-colors"
                >
                  Request For Your Nonprofit
                </button>
              </div>
            </div>
          </div>

          {/* ── Provenance section ── */}
          {artwork.provenance && (
            <section className="mt-20">
              <Separator className="mb-10" />
              <div className="max-w-2xl">
                <SectionHeading>Provenance</SectionHeading>
                <p className="text-black/85 leading-[1.8] text-[15px] whitespace-pre-line">
                  {artwork.provenance}
                </p>
              </div>
            </section>
          )}

          {/* ── About section ── */}
          {artwork.description && (
            <section className="mt-16">
              <Separator className="mb-10" />
              <div className="max-w-2xl">
                <SectionHeading>About This Piece</SectionHeading>
                <p className="text-black/85 leading-[1.8] text-[15px] whitespace-pre-line">
                  {artwork.description}
                </p>
              </div>
            </section>
          )}

          {/* Bottom rule */}
          <Separator className="mt-20" />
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

// ── Modal plumbing ────────────────────────────────────────────────────────────

function useModalState() {
  const [active, setActive] = useState<'acquire' | 'nonprofit' | null>(null)

  useEffect(() => {
    document.body.style.overflow = active ? 'hidden' : ''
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
      style={{ backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(6px)' }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="modal-scroll w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#FFD200]"
        style={{ boxShadow: '0 0 0 1px rgba(0,0,0,0.08), 24px 32px 80px rgba(0,0,0,0.35)' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-black/12 sticky top-0 bg-[#FFD200] z-10">
          <h2 className="text-[9px] font-black uppercase tracking-[0.28em] text-black/72">
            {title}
          </h2>
          <button
            onClick={onClose}
            aria-label="Close"
            className="text-black/60 hover:text-black transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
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
    'w-full bg-transparent border-b border-black/25 py-2.5 text-sm text-black placeholder-black/35 focus:outline-none focus:border-black transition-colors resize-none'

  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[8.5px] font-black uppercase tracking-[0.24em] text-black/72">
        {label}
        {required && <span className="text-red-700 ml-1">*</span>}
      </label>
      {textarea ? (
        <textarea name={name} required={required} placeholder={placeholder} rows={3} className={base} />
      ) : (
        <input name={name} type={type} required={required} placeholder={placeholder} className={base} />
      )}
    </div>
  )
}

function ArtworkPrePopField({ value }: { value: string }) {
  return (
    <div className="mb-6 px-4 py-3 bg-black">
      <p className="text-[8.5px] font-black uppercase tracking-[0.24em] text-white/70 mb-1.5">
        Artwork
      </p>
      <p className="text-sm font-bold text-[#FFD200] leading-snug">{value}</p>
    </div>
  )
}

function SubmitButton({ pending }: { pending: boolean }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full mt-4 py-4 bg-black text-[#FFD200] text-[10px] font-black uppercase tracking-[0.22em] hover:bg-black/80 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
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
            <p className="text-xs font-semibold text-red-700">{state.error}</p>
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
          <Field label="Describe the space where this artwork would be displayed" name="spaceDescription" textarea placeholder="Waiting room, gallery wall, common area…" />
          <Field label="Mission of your organization" name="organizationMission" textarea placeholder="Tell us what your organization does and who it serves…" />
          <Field label="Why this piece?" name="whyThisPiece" textarea placeholder="Why does this work resonate with your mission?" />
          <Field label="Additional message" name="message" textarea placeholder="Anything else you'd like us to know…" />
          {state?.error && (
            <p className="text-xs font-semibold text-red-700">{state.error}</p>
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
    <div className="flex flex-col items-center gap-6 py-10 text-center">
      <div className="w-14 h-14 bg-black flex items-center justify-center">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFD200" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </div>
      <div>
        <h3 className="text-lg font-black text-black mb-2 tracking-tight">Inquiry received</h3>
        <p className="text-sm text-black/75 max-w-sm leading-relaxed">
          Thank you — we&apos;ll be in touch shortly.
        </p>
      </div>
      <button
        onClick={onClose}
        className="px-8 py-3 border border-black/20 text-[10px] font-black uppercase tracking-[0.22em] text-black hover:bg-black hover:text-[#FFD200] transition-colors"
      >
        Close
      </button>
    </div>
  )
}
