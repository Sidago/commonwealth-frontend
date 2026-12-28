'use client'

import { useState, useEffect, useActionState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import type { Artist, Artwork, GalleryItem } from '@/types'
import { artworkAlt, join, trimDescription } from '@/lib/seo'
import { plainText } from '@/lib/article'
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
  'private-collection': { label: 'Private Collection', bg: '#111111', fg: '#FFFFFF' },
  donated: { label: 'Donated', bg: '#0f3320', fg: '#7ED8A8' },
  sold: { label: 'Sold', bg: '#2a2826', fg: '#AAAAAA' },
} as const

const FRACTIONS = ['', '¼', '½', '¾']

/** Centimetres to inches, rounded to the nearest 1/4 inch, e.g. 66.4 cm → "26¼". */
function inchesQuarter(cm: number): string {
  const quarters = Math.round((cm / 2.54) * 4)
  const whole = Math.floor(quarters / 4)
  const frac = quarters % 4
  if (whole === 0 && frac === 0) return '0'
  return `${whole || ''}${FRACTIONS[frac]}`
}

function fmtCm(n: number): string {
  return String(Math.round(n * 10) / 10)
}

/** Width × height (× depth) in cm and inches, e.g. "51.1 × 66.4 cm (20 × 26¼ in.)". */
function dimensions(w?: number, h?: number, d?: number): string | null {
  if (!w || !h) return null
  const values = d ? [w, h, d] : [w, h]
  return `${values.map(fmtCm).join(' × ')} cm (${values.map(inchesQuarter).join(' × ')} in.)`
}

/** Heuristic: stored rich text is HTML when it contains a tag. */
const looksLikeHtml = (s: string) => /<[a-z][\s\S]*>/i.test(s)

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
      <dt className="text-[8.5px] font-black uppercase tracking-[0.26em] text-black/60 mb-1.5">
        {label}
      </dt>
      <dd className="text-[14px] font-semibold text-black leading-snug">{value}</dd>
    </div>
  )
}

// ── Main component ────────────────────────────────────────────────────────────

interface Props {
  artwork: Artwork
  /** The artist entry, used for "About the Artist" and "More by". */
  artist?: Artist | null
}

export default function ArtworkDetailClient({ artwork, artist }: Props) {
  const [activeModal, setActiveModal] = useModalState()
  const [imageIndex, setImageIndex] = useState(0)

  // Gallery: structured gallery (primary + additional views) when available,
  // otherwise the legacy image list with Front/Reverse labels.
  const legacy = (artwork.images ?? []).filter((m) => !!m.url)
  const gallery: GalleryItem[] =
    artwork.gallery ??
    legacy.map((media, i) => ({
      media,
      label: legacy.length === 2 ? (i === 0 ? 'Front' : 'Reverse') : `View ${i + 1}`,
    }))
  const active = gallery[imageIndex]
  const activeUrl = active?.media.url ?? artwork.imageUrl
  const viewLabel = active?.label ?? `View ${imageIndex + 1}`

  // "Unframed" → bare image, no black frame. isFramed (Strapi) wins when set.
  const isFramed = artwork.isFramed ?? !/unframed/i.test(artwork.framedSize ?? '')
  const isDonated = artwork.collectionStatus === 'donated'
  const isSold = artwork.collectionStatus === 'sold'
  const isAvailable = artwork.collectionStatus === 'available'
  const isPrivate = artwork.collectionStatus === 'private-collection'

  const badge = STATUS_CONFIG[artwork.collectionStatus]
  const badgeLabel =
    isDonated && artwork.placementOrg ? `Donated — ${artwork.placementOrg}` : badge.label

  // Prefer the catalogued size text (height × width order per the ticket); fall back to computing it.
  const sizeText = artwork.size || dimensions(artwork.widthCm, artwork.heightCm, artwork.depthCm)
  const framedSizeText = isFramed
    ? dimensions(artwork.framedWidthCm, artwork.framedHeightCm) ?? artwork.framedSize
    : 'Unframed'

  const caption = join(
    [`${artwork.title}${artwork.year ? `, ${artwork.year}` : ''}`, artwork.artist.name, artwork.medium],
    ' — ',
  )

  const picture = (
    <Image
      src={activeUrl}
      alt={artworkAlt(artwork, active?.media ?? artwork.images?.[0])}
      width={800}
      height={1000}
      priority
      sizes="(max-width: 1024px) 100vw, 52vw"
      className="w-full h-auto block"
      style={{ boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.06)' }}
    />
  )

  const captionStyle = {
    fontFamily: 'serif',
    fontSize: '9px',
    letterSpacing: '0.14em',
    color: 'rgba(0,0,0,0.58)',
    textTransform: 'uppercase' as const,
  }

  // Other works by the same artist, excluding this one, max 6.
  const moreWorks = (artist?.artworks ?? [])
    .filter((w) => w.slug && w.slug !== artwork.slug)
    .slice(0, 6)

  // Provenance block shows when there is anything to say about it.
  const showProvenance =
    !!(artwork.provenanceSummary || artwork.provenance || artwork.provenanceEntries?.length || isDonated)
  const donationLine = isDonated
    ? artwork.donationRecipient
      ? `Donated by Eagle Commonwealth to ${artwork.donationRecipient}${artwork.donationYear ? `, ${artwork.donationYear}` : ''}.`
      : 'Donated by Eagle Commonwealth.'
    : null

  const crumbs: { label: string; href?: string }[] = [
    { label: 'Home', href: '/' },
    { label: 'Artwork', href: '/' },
    ...(artwork.artist.slug
      ? [{ label: artwork.artist.name, href: `/artists/${artwork.artist.slug}` }]
      : []),
    { label: artwork.title },
  ]

  const viewAvailableLink = (
    <Link
      href="/"
      className="inline-block w-full sm:w-auto py-4 px-6 border border-black text-black text-center text-[10px] font-black uppercase tracking-[0.18em] hover:bg-black hover:text-[#FFD200] transition-colors"
    >
      View Available Works
    </Link>
  )

  const requestButton = (
    <button
      onClick={() => setActiveModal('nonprofit')}
      className="flex-1 py-4 px-6 border border-black text-black text-[10px] font-black uppercase tracking-[0.18em] hover:bg-black hover:text-[#FFD200] transition-colors"
    >
      Request For Your Nonprofit
    </button>
  )

  return (
    <>
      <main className="flex-1">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20 py-8 pb-24">

          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-10">
            <ol className="flex flex-wrap items-center gap-2 text-[11px] font-black uppercase tracking-[0.22em] text-black/70">
              {crumbs.map((c, i) => (
                <li key={`${c.label}-${i}`} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden="true">›</span>}
                  {c.href ? (
                    <Link href={c.href} className="hover:text-black transition-colors">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-black">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          {/* ── Top separator ── */}
          <Separator className="mb-12" />

          {/* ── Two-column layout ── */}
          <div className="grid grid-cols-1 lg:grid-cols-[52%_1fr] gap-12 lg:gap-20 items-start">

            {/* ── Image gallery ── */}
            <div>
              {isFramed ? (
                // Outer gold accent line + dark frame + cream mat
                <figure
                  className="m-0"
                  style={{
                    boxShadow:
                      '0 0 0 1px rgba(180,140,60,0.45), 0 0 0 13px #1c1208, 0 0 0 14px rgba(180,140,60,0.3), 20px 28px 80px rgba(0,0,0,0.28)',
                    border: '13px solid #1c1208',
                  }}
                >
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
                    {picture}
                    <figcaption className="mt-5 text-center" style={captionStyle}>
                      {caption}
                    </figcaption>
                  </div>
                </figure>
              ) : (
                // Unframed: bare image with a soft shadow
                <figure className="m-0">
                  <div style={{ boxShadow: '0 18px 40px rgba(0,0,0,0.18)' }}>{picture}</div>
                  <figcaption className="mt-5 text-center" style={captionStyle}>
                    {caption}
                  </figcaption>
                </figure>
              )}

              {/* Image switcher: front / reverse / further views */}
              {gallery.length > 1 && (
                <div className="mt-6">
                  <div className="flex flex-wrap gap-3" role="group" aria-label="Artwork views">
                    {gallery.map((g, i) => (
                      <button
                        key={g.media.url}
                        type="button"
                        onClick={() => setImageIndex(i)}
                        aria-pressed={i === imageIndex}
                        aria-label={`Show ${(g.label ?? `view ${i + 1}`).toLowerCase()} of ${artwork.title}`}
                        className={`w-20 h-20 overflow-hidden border-2 bg-white transition-colors ${
                          i === imageIndex ? 'border-black' : 'border-black/25 hover:border-black'
                        }`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={g.media.url} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                  <p
                    className="mt-3 text-[10px] font-black uppercase tracking-[0.2em] text-black/60"
                    style={{ fontFamily: 'var(--font-jetbrains)' }}
                  >
                    {viewLabel}
                  </p>
                </div>
              )}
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

              {/* Title + artist (both inside the H1) */}
              <h1 className="text-4xl md:text-5xl lg:text-[3.2rem] font-black leading-[1.04] text-black">
                <span className="block">{artwork.title}</span>
                <span className="mt-3 block text-[10px] font-bold uppercase tracking-[0.28em] text-black/70">
                  {artwork.artist.slug ? (
                    <Link
                      href={`/artists/${artwork.artist.slug}`}
                      className="hover:text-black transition-colors"
                    >
                      {artwork.artist.name}
                    </Link>
                  ) : (
                    artwork.artist.name
                  )}
                  {artwork.year ? `, ${artwork.year}` : ''}
                </span>
              </h1>

              {/* Tags: medium (free text) and year */}
              {(artwork.medium || artwork.year) && (
                <div className="flex flex-wrap gap-2">
                  {artwork.medium && (
                    <Link
                      href={`/?medium=${encodeURIComponent(artwork.medium)}`}
                      className="px-3 py-1.5 text-[8.5px] font-black uppercase tracking-[0.16em] border border-black text-black hover:bg-black hover:text-[#FFD200] transition-colors"
                    >
                      {artwork.medium}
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
              <dl className="grid grid-cols-2 gap-x-8 gap-y-5">
                <Detail label="Artist" value={artwork.artist.name} />
                <Detail label="Title" value={artwork.title} />
                {artwork.year && <Detail label="Date" value={String(artwork.year)} />}
                {artwork.medium && <Detail label="Medium" value={artwork.medium} />}
                {sizeText && <Detail label="Size" value={sizeText} />}
                {framedSizeText && <Detail label="Framed Size" value={framedSizeText} />}
                {artwork.rarity && <Detail label="Rarity" value={capitalize(artwork.rarity)} />}
                {artwork.rarity === 'limited-edition' && artwork.editionInfo && (
                  <Detail label="Edition" value={artwork.editionInfo} />
                )}
                {artwork.condition && <Detail label="Condition" value={capitalize(artwork.condition)} />}
                {artwork.signatureInscription ? (
                  <Detail label="Signature" value={artwork.signatureInscription} />
                ) : (
                  artwork.signature !== undefined && (
                    <Detail label="Signature" value={artwork.signature ? 'Signed' : 'Unsigned'} />
                  )
                )}
                {artwork.series && <Detail label="Series" value={artwork.series} />}
              </dl>

              {/* ── Separator ── */}
              <Separator />

              {/* CTA buttons depend on status */}
              {isAvailable && (
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => setActiveModal('acquire')}
                    className="flex-1 py-4 px-6 bg-black text-[#FFD200] text-[10px] font-black uppercase tracking-[0.18em] hover:bg-black/80 transition-colors"
                  >
                    Acquire This Piece
                  </button>
                  {requestButton}
                </div>
              )}
              {isPrivate && (
                <div className="flex flex-col sm:flex-row gap-3">
                  {requestButton}
                  {viewAvailableLink}
                </div>
              )}
              {(isDonated || isSold) && <div>{viewAvailableLink}</div>}
            </div>
          </div>

          {/* ── Two columns on desktop: text left, exhibitions and literature right ── */}
          <div className="mt-20 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] gap-x-16 items-start">
          <div className="min-w-0">
          {/* ── About this piece (section 8) ── */}
          <section className="mt-16 first:mt-0">
            <Separator className="mb-10" />
            <div className="max-w-2xl">
              <SectionHeading>
                About {artwork.title} by {artwork.artist.name}
              </SectionHeading>
              {!artwork.description ? (
                <p className="text-black/60 leading-[1.8] text-[15px]">No description has been added yet.</p>
              ) : looksLikeHtml(artwork.description) ? (
                // Richtext from the CMS, already sanitized on the server.
                <div className="article-prose text-justify text-black/85 text-[15px]" dangerouslySetInnerHTML={{ __html: artwork.description }} />
              ) : (
                <p className="text-justify text-black/85 leading-[1.8] text-[15px] whitespace-pre-line">
                  {artwork.description}
                </p>
              )}
            </div>
          </section>

          {/* ── Provenance (section 9) ── */}
          <section className="mt-16 first:mt-0">
            <Separator className="mb-10" />
            <div className="max-w-2xl">
              <SectionHeading>Provenance of {artwork.title}</SectionHeading>
              {!showProvenance ? (
                <p className="text-black/60 leading-[1.8] text-[15px]">No provenance has been recorded yet.</p>
              ) : (
                <>
                  {artwork.provenanceSummary && (
                    looksLikeHtml(artwork.provenanceSummary) ? (
                      <div className="article-prose text-justify text-black/85 text-[15px]" dangerouslySetInnerHTML={{ __html: artwork.provenanceSummary }} />
                    ) : (
                      <p className="text-justify text-black/85 leading-[1.8] text-[15px]">{artwork.provenanceSummary}</p>
                    )
                  )}
                  {!artwork.provenanceSummary && artwork.provenance && (
                    <p className="text-justify text-black/85 leading-[1.8] text-[15px] whitespace-pre-line">
                      {artwork.provenance}
                    </p>
                  )}
                  {artwork.provenanceEntries && artwork.provenanceEntries.length > 0 && (
                    <ol className="mt-5 list-decimal pl-5 flex flex-col gap-2 text-black/85 text-[15px] leading-[1.6]">
                      {artwork.provenanceEntries.map((line, i) => (
                        <li key={`${i}-${line}`}>{line}</li>
                      ))}
                    </ol>
                  )}
                  {donationLine && (
                    <p className="mt-5 text-justify text-black/85 leading-[1.8] text-[15px]">{donationLine}</p>
                  )}
                </>
              )}
            </div>
          </section>


          </div>

          <aside className="min-w-0 lg:sticky lg:top-28">
          {/* ── Exhibitions (section 10) ── */}
          <section className="mt-16 first:mt-0">
            <Separator className="mb-10" />
            <div className="max-w-2xl">
              <SectionHeading>Exhibitions</SectionHeading>
              {artwork.exhibitions && artwork.exhibitions.length > 0 ? (
                <ul className="flex flex-col gap-3 list-none p-0 m-0 text-[15px] text-black/85">
                  {artwork.exhibitions.map((e, i) => (
                    <li key={`${i}-${e.title}`}>
                      {join([e.year, e.title, e.location], ', ')}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-black/60 leading-[1.8] text-[15px]">No exhibitions have been recorded yet.</p>
              )}
            </div>
          </section>

          {/* ── Literature (section 10) ── */}
          <section className="mt-16 first:mt-0">
            <Separator className="mb-10" />
            <div className="max-w-2xl">
              <SectionHeading>Literature</SectionHeading>
              {artwork.literature && artwork.literature.length > 0 ? (
                <ul className="flex flex-col gap-3 list-none p-0 m-0 text-[15px] text-black/85">
                  {artwork.literature.map((c, i) => (
                    <li key={`${i}-${c.slice(0, 20)}`}>{c}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-black/60 leading-[1.8] text-[15px]">No literature has been recorded yet.</p>
              )}
            </div>
          </section>

          </aside>
          </div>

          {/* ── About the artist (section 11) ── */}
          {artist && (
            <section className="mt-16">
              <Separator className="mb-10" />
              <div
                className={`max-w-5xl grid grid-cols-1 gap-8 items-start ${
                  artist.portrait?.url ? "md:grid-cols-[160px_1fr]" : ""
                }`}
              >
                {artist.portrait?.url && (
                  <Image
                    src={artist.portrait.url}
                    alt={artist.portrait.alternativeText ?? artist.name}
                    width={artist.portrait.width ?? 320}
                    height={artist.portrait.height ?? 400}
                    sizes="160px"
                    className="w-40 h-auto grayscale contrast-110 border border-black"
                  />
                )}
                <div>
                  <SectionHeading>About {artwork.artist.name}</SectionHeading>
                  {artist.nationality && (
                    <p className="mb-3 text-[10px] font-black uppercase tracking-[0.24em] text-black/60">
                      {artist.nationality}
                    </p>
                  )}
                  {artist.bio && (
                    <p className="text-justify text-black/85 leading-[1.8] text-[15px]">
                      {trimDescription(plainText(artist.bio), 320)}
                    </p>
                  )}
                  {artist.slug && (
                    <Link
                      href={`/artists/${artist.slug}`}
                      className="mt-5 inline-block text-[10px] font-black uppercase tracking-[0.2em] underline underline-offset-4 hover:opacity-70"
                    >
                      Read {artwork.artist.name} biography
                    </Link>
                  )}
                </div>
              </div>
            </section>
          )}

          {/* ── More by this artist (section 12) ── */}
          {moreWorks.length > 0 && (
            <section className="mt-16">
              <Separator className="mb-10" />
              <SectionHeading>More by {artwork.artist.name}</SectionHeading>
              <ul className="grid grid-cols-2 md:grid-cols-3 gap-6 list-none p-0 m-0">
                {moreWorks.map((w) => (
                  <li key={w.id}>
                    <Link href={`/artwork/${w.slug}`} className="group block">
                      <div className="relative aspect-4/5 overflow-hidden bg-black/5 border border-black">
                        <Image
                          fill
                          src={w.imageUrl}
                          alt={artworkAlt(w, w.images?.[0])}
                          sizes="(max-width: 768px) 50vw, 33vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <p className="mt-3 text-[9px] font-black uppercase tracking-[0.2em] text-black/60">
                        {STATUS_CONFIG[w.collectionStatus]?.label}
                      </p>
                      <p className="mt-1 text-[15px] font-bold leading-tight">{w.title}</p>
                      <p className="mt-1 text-[11px] text-black/70">
                        {join([w.medium, w.year], ', ')}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* ── Request CTA (section 13) ── */}
          <section className="mt-16 bg-black text-[#FFD200] p-8 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <p className="text-2xl md:text-3xl font-black leading-tight">
              Have walls that need art?
            </p>
            <button
              onClick={() => setActiveModal('nonprofit')}
              className="py-4 px-6 bg-[#FFD200] text-black text-[10px] font-black uppercase tracking-[0.18em] hover:opacity-80 transition-opacity"
            >
              Request a Donation
            </button>
          </section>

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
