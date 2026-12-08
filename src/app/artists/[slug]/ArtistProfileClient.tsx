'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import type { Artist, Artwork } from '@/types'

interface Props {
  artist: Artist
}

// ── Status badge config ───────────────────────────────────────────────────────

const STATUS_CONFIG = {
  available: { label: 'Private Collection', bg: '#111111', fg: '#FFFFFF' },
  donated: { label: 'Donated', bg: '#0f3320', fg: '#7ED8A8' },
  sold: { label: 'Sold', bg: '#2a2826', fg: '#AAAAAA' },
} as const

// ── Separator ─────────────────────────────────────────────────────────────────

function Separator({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center ${className}`}>
      <div className="w-8 h-[2px] bg-black" />
      <div className="flex-1 h-px bg-black/12 ml-3" />
    </div>
  )
}

// ── Section label ─────────────────────────────────────────────────────────────

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[9px] font-black uppercase tracking-[0.32em] text-black/60 mb-5">
      {children}
    </p>
  )
}

// ── Main component ────────────────────────────────────────────────────────────

export default function ArtistProfileClient({ artist }: Props) {
  return (
    <main className="max-w-[1300px] mx-auto px-6 md:px-20 py-12 pb-28">

      {/* Breadcrumb */}
      <Link
        href="/artists"
        className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.22em] text-black/70 hover:text-black transition-colors mb-10"
      >
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="m19 12H5" /><path d="m12 5-7 7 7 7" />
        </svg>
        Artists
      </Link>

      <Separator className="mb-12" />

      {/* ── Two-column hero ── */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 mb-20">

        {/* Sidebar */}
        <aside className="md:col-span-4 flex flex-col gap-7 border-t-2 border-black pt-6">
          {artist.movement && (
            <MetaBlock label="Movement" value={artist.movement} />
          )}
          {artist.nationality && (
            <MetaBlock label="Nationality" value={artist.nationality} />
          )}
          {artist.artworks && artist.artworks.length > 0 && (
            <MetaBlock
              label="Works in Collection"
              value={String(artist.artworks.length)}
            />
          )}
          {artist.artworks && artist.artworks.length > 0 && (
            <WorksRotator works={artist.artworks} />
          )}
        </aside>

        {/* Main content */}
        <div className="md:col-span-8 flex flex-col gap-10 border-t-2 border-black pt-6">
          {/* Label + name */}
          <div>
            <p className="text-[9px] font-black uppercase tracking-[0.32em] text-black/55 mb-4">
              Artist Profile
            </p>
            <h1 className="font-black leading-[0.9] text-black">
              {artist.name.split(' ').map((word, i) => (
                <span key={i} className="block text-[3.5rem] md:text-[5rem] tracking-[-0.01em] uppercase">
                  {word}
                </span>
              ))}
            </h1>
          </div>

          {/* Portrait */}
          {artist.portrait?.url && (
            <div
              className="bg-white border-2 border-black p-4 self-start w-full max-w-sm"
              style={{ boxShadow: '6px 8px 0 0 rgba(0,0,0,0.12)' }}
            >
              <Image
                src={artist.portrait.url}
                alt={artist.portrait.alternativeText ?? artist.name}
                width={400}
                height={500}
                sizes="(max-width: 768px) 100vw, 384px"
                className="w-full h-auto grayscale contrast-110"
                priority
              />
              <p className="mt-3 text-center text-[9px] uppercase tracking-[0.14em] text-black/50 font-semibold" style={{ fontFamily: 'serif' }}>
                {artist.name}
                {artist.movement ? ` · ${artist.movement}` : ''}
              </p>
            </div>
          )}

          {/* Bio */}
          {artist.bio && (
            <div className="flex flex-col gap-5">
              <SectionLabel>Biographical Background</SectionLabel>
              {artist.bio.split('\n\n').map((para, i) => (
                <p key={i} className="text-[15px] leading-[1.8] text-black/85">
                  {para}
                </p>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Exhibitions + Museum reps ── */}
      {((artist.exhibitions?.length ?? 0) > 0 || (artist.museumReps?.length ?? 0) > 0) && (
        <>
          <Separator className="mb-12" />
          <section className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 mb-20">

            {/* Exhibitions */}
            {artist.exhibitions && artist.exhibitions.length > 0 && (
              <div>
                <SectionLabel>Notable Exhibitions</SectionLabel>
                <ul className="border-b border-black/15">
                  {artist.exhibitions.map((ex, i) => (
                    <li
                      key={i}
                      className="py-5 border-t border-black/15 flex items-start justify-between gap-4 group"
                    >
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-black/55 mb-1">
                          {ex.year} — {ex.location}
                        </p>
                        <p className="text-[16px] font-bold leading-snug text-black">{ex.title}</p>
                      </div>
                      <svg className="shrink-0 mt-1 text-black/30 group-hover:text-black transition-colors" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                      </svg>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Museum reps */}
            {artist.museumReps && artist.museumReps.length > 0 && (
              <div>
                <SectionLabel>Museum Representation</SectionLabel>
                <div className="grid grid-cols-2 gap-3">
                  {artist.museumReps.map((rep, i) => (
                    <div
                      key={i}
                      className="border border-black p-5 hover:bg-black hover:text-[#FFD200] transition-colors group"
                    >
                      <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-black/55 group-hover:text-[#FFD200]/70 mb-2 transition-colors">
                        {rep.city}, {rep.country}
                      </p>
                      <p className="text-[14px] font-bold leading-snug">{rep.museum}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        </>
      )}

      {/* ── Works in collection ── */}
      {artist.artworks && artist.artworks.length > 0 && (
        <>
          <Separator className="mb-12" />
          <section className="mb-20">
            <div className="flex items-baseline justify-between gap-4 mb-8">
              <h2 className="text-[1.6rem] md:text-[2.2rem] font-black uppercase tracking-[0.04em] text-black leading-none">
                Works in the Eagle Commonwealth
              </h2>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-black/55 shrink-0">
                {artist.artworks.length} {artist.artworks.length === 1 ? 'Work' : 'Works'}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {artist.artworks.map((work) => (
                <WorkCard key={work.id} work={work} />
              ))}
            </div>
          </section>
        </>
      )}

      <Separator />
    </main>
  )
}

// ── Works rotator (sidebar) ───────────────────────────────────────────────────
// Shows one work at a time. With more than one work it advances every 5 seconds,
// pauses while hovered or focused, and can be driven by the dots and arrows.

const ROTATE_MS = 5000

function WorksRotator({ works }: { works: Artwork[] }) {
  const count = works.length
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (count < 2 || paused) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setIndex((i) => (i + 1) % count), ROTATE_MS)
    return () => clearInterval(id)
  }, [count, paused])

  if (count === 0) return null

  const current = index % count
  const work = works[current]
  const badge = STATUS_CONFIG[work.collectionStatus]
  const badgeLabel =
    work.collectionStatus === 'donated' && work.placementOrg
      ? `Donated — ${work.placementOrg}`
      : badge.label
  const go = (step: number) => setIndex((i) => (((i + step) % count) + count) % count)

  return (
    <div
      className="flex flex-col gap-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <p className="text-[8.5px] font-black uppercase tracking-[0.28em] text-black/50">
        In the Collection
      </p>

      <Link
        href={`/artwork/${work.slug}`}
        className="group bg-white border-2 border-black p-3 flex flex-col gap-3"
        style={{ boxShadow: '4px 4px 0 0 #000' }}
      >
        <div className="relative aspect-4/5 overflow-hidden bg-black/5">
          <Image
            key={work.id}
            fill
            src={work.imageUrl}
            alt={work.title}
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h4 className="text-[15px] font-bold text-black leading-snug group-hover:underline underline-offset-2">
              {work.title}
            </h4>
            <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-black/60">
              {[work.medium, work.year].filter(Boolean).join(' · ')}
            </p>
          </div>
          <span
            className="shrink-0 mt-0.5 px-2 py-1 text-[8px] font-black uppercase tracking-[0.16em]"
            style={{ backgroundColor: badge.bg, color: badge.fg }}
          >
            {badgeLabel}
          </span>
        </div>
      </Link>

      {count > 1 && (
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {works.map((w, i) => (
              <button
                key={w.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show ${w.title}`}
                aria-current={i === current}
                className={`h-2.5 w-2.5 border border-black transition-colors ${i === current ? 'bg-black' : 'bg-white hover:bg-black/20'}`}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous work"
              className="w-8 h-8 border-2 border-black bg-white text-[12px] font-black hover:bg-[#FFD200] transition-colors"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next work"
              className="w-8 h-8 border-2 border-black bg-white text-[12px] font-black hover:bg-[#FFD200] transition-colors"
            >
              →
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

// ── Meta block ────────────────────────────────────────────────────────────────

function MetaBlock({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[8.5px] font-black uppercase tracking-[0.28em] text-black/50 mb-1.5">
        {label}
      </p>
      <p className="text-[18px] font-bold text-black leading-snug">{value}</p>
    </div>
  )
}

// ── Work card ─────────────────────────────────────────────────────────────────

function WorkCard({ work }: { work: Artwork }) {
  const badge = STATUS_CONFIG[work.collectionStatus]
  const badgeLabel =
    work.collectionStatus === 'donated' && work.placementOrg
      ? `Donated — ${work.placementOrg}`
      : badge.label

  return (
    <Link href={`/artwork/${work.slug}`} className="group flex flex-col gap-4">
      {/* Image in white mat */}
      <div className="bg-white border border-black p-3 overflow-hidden">
        <div className="relative aspect-4/5 overflow-hidden bg-black/5">
          <Image
            fill
            src={work.imageUrl}
            alt={work.title}
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            loading="lazy"
          />
        </div>
      </div>

      {/* Info */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h4 className="text-[15px] font-bold text-black leading-snug group-hover:underline underline-offset-2">
            {work.title}
          </h4>
          <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-black/60">
            {[work.medium, work.year].filter(Boolean).join(' · ')}
          </p>
        </div>
        <span
          className="shrink-0 mt-0.5 px-2 py-1 text-[8px] font-black uppercase tracking-[0.16em]"
          style={{ backgroundColor: badge.bg, color: badge.fg }}
        >
          {badgeLabel}
        </span>
      </div>
    </Link>
  )
}
