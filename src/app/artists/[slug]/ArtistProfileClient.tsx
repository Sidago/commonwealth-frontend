'use client'

import Link from 'next/link'
import Image from 'next/image'
import type { Artist, Artwork } from '@/types'
import { artworkAlt, join } from '@/lib/seo'

interface Props {
  artist: Artist
}

// ── Status badge config ───────────────────────────────────────────────────────

const STATUS_CONFIG = {
  available: { label: 'Private Collection', bg: '#111111', fg: '#FFFFFF' },
  'private-collection': { label: 'Private Collection', bg: '#111111', fg: '#FFFFFF' },
  donated: { label: 'Donated', bg: '#0f3320', fg: '#7ED8A8' },
  sold: { label: 'Sold', bg: '#2a2826', fg: '#AAAAAA' },
} as const

const looksLikeHtml = (s: string) => /<[a-z][\s\S]*>/i.test(s)

const yearNumber = (y?: string) => {
  const n = parseInt(y ?? '', 10)
  return Number.isFinite(n) ? n : 0
}

// ── Separator ─────────────────────────────────────────────────────────────────

function Separator({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center ${className}`}>
      <div className="w-8 h-[2px] bg-black" />
      <div className="flex-1 h-px bg-black/12 ml-3" />
    </div>
  )
}

// ── Section heading (an H2 on every section label) ────────────────────────────

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-[9px] font-black uppercase tracking-[0.32em] text-black/60 mb-5">
      {children}
    </h2>
  )
}

// ── Main component ────────────────────────────────────────────────────────────

export default function ArtistProfileClient({ artist }: Props) {
  const works = artist.artworks ?? []
  const workCount = artist.artworkCount ?? works.length

  // Portrait first. Otherwise the hero artwork. Otherwise no figure at all.
  const portrait = artist.portrait?.url ? artist.portrait : null
  const hero = !portrait ? artist.heroArtwork ?? null : null

  // Header metadata line.
  const headerMeta = join(
    [artist.movement, artist.nationality, artist.birthYear, artist.basedIn],
    ' · ',
  )

  // Exhibitions: verified selected list (newest first), else the legacy list.
  const selected = [...(artist.selectedExhibitions ?? [])].sort(
    (a, b) => yearNumber(b.year) - yearNumber(a.year),
  )
  const legacyExhibitions = artist.selectedExhibitions?.length
    ? []
    : (artist.exhibitions ?? []).map((e) => ({
        title: e.title,
        venue: e.location,
        year: e.year,
        type: undefined as 'Solo' | 'Group' | undefined,
        city: undefined as string | undefined,
      }))
  const exhibitionRows = selected.length ? selected : legacyExhibitions

  // Museum holdings: verified collections plus the legacy representation list.
  const museumRows = [
    ...(artist.museumCollections ?? []).map((m) => ({ institution: m.institution, city: m.city })),
    ...(artist.museumReps ?? []).map((r) => ({ institution: r.museum, city: r.city })),
  ]

  const publications = artist.publications ?? []
  const links = artist.externalLinks ?? []

  // At a glance.
  const born = join([artist.birthYear, artist.birthPlace], ', ')
  const firstEducation = artist.education?.[0]?.institution
  const collectionNames = (artist.museumCollections ?? []).map((m) => m.institution)
  const collectionsLine =
    collectionNames.length > 0
      ? `${collectionNames.slice(0, 3).join(' · ')}${collectionNames.length > 3 ? ' and more' : ''}`
      : ''
  const representedBy = (artist.representation ?? []).map((r) => r.gallery).join(', ')
  const glanceRows = [
    born && { label: 'Born', value: born },
    artist.basedIn && { label: 'Based in', value: artist.basedIn },
    firstEducation && { label: 'Education', value: firstEducation },
    collectionsLine && { label: 'Collections', value: collectionsLine },
    representedBy && { label: 'Represented by', value: representedBy },
  ].filter(Boolean) as { label: string; value: string }[]

  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Artists', href: '/artists' },
    { label: artist.name },
  ]

  return (
    <main className="max-w-[1300px] mx-auto px-6 md:px-20 py-12 pb-28">

      {/* 1. Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-10">
        <ol className="flex flex-wrap items-center gap-2 text-[10px] font-black uppercase tracking-[0.22em] text-black/70">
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

      <Separator className="mb-12" />

      {/* 2 + 3. Header and portrait / hero */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 mb-16">
        <div className="md:col-span-7 flex flex-col gap-8 border-t-2 border-black pt-6">
          <div>
            {headerMeta && (
              <p className="text-[9px] font-black uppercase tracking-[0.28em] text-black/55 mb-4">
                {headerMeta}
              </p>
            )}
            <h1
              aria-label={artist.name}
              className="font-black leading-[0.92] text-black text-[3.2rem] md:text-[5rem] tracking-[-0.01em] uppercase"
            >
              {artist.name}
            </h1>
          </div>

          {/* 4. Short bio (lead) */}
          {artist.shortBio && (
            <p className="text-[20px] md:text-[22px] leading-snug font-medium text-black/85 max-w-xl">
              {artist.shortBio}
            </p>
          )}
        </div>

        <div className="md:col-span-5 border-t-2 border-black pt-6">
          {portrait && (
            <figure className="bg-white border-2 border-black p-4 w-full max-w-sm m-0" style={{ boxShadow: '6px 8px 0 0 rgba(0,0,0,0.12)' }}>
              <Image
                src={portrait.url}
                alt={portrait.alternativeText ?? artist.name}
                width={portrait.width ?? 400}
                height={portrait.height ?? 500}
                sizes="(max-width: 768px) 100vw, 384px"
                className="w-full h-auto grayscale contrast-110"
                priority
              />
              <figcaption className="mt-3 text-center text-[9px] uppercase tracking-[0.14em] text-black/50 font-semibold" style={{ fontFamily: 'serif' }}>
                {artist.name}
              </figcaption>
            </figure>
          )}
          {hero && (
            <figure className="bg-white border-2 border-black p-4 w-full max-w-sm m-0" style={{ boxShadow: '6px 8px 0 0 rgba(0,0,0,0.12)' }}>
              <div className="relative aspect-4/5 overflow-hidden bg-black/5">
                <Image
                  src={hero.imageUrl}
                  alt={hero.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 384px"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 text-center text-[9px] uppercase tracking-[0.14em] text-black/60 font-semibold" style={{ fontFamily: 'serif' }}>
                <Link href={`/artwork/${hero.slug}`} className="underline underline-offset-2 hover:text-black">
                  {join([hero.title, hero.year], ', ')}
                </Link>
              </figcaption>
            </figure>
          )}
        </div>
      </section>

      {/* 5. At a glance */}
      {glanceRows.length > 0 && (
        <aside aria-label="At a glance" className="mb-20 border-t border-black/15 pt-8">
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-x-8 gap-y-6">
            {glanceRows.map((row) => (
              <div key={row.label}>
                <dt className="text-[8.5px] font-black uppercase tracking-[0.28em] text-black/50 mb-1.5">
                  {row.label}
                </dt>
                <dd className="text-[15px] font-bold text-black leading-snug">{row.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      )}

      {/* 6. Works in the collection (placed high, before the long biography) */}
      {works.length > 0 && (
        <section className="mb-20">
          <Separator className="mb-12" />
          <div className="flex items-baseline justify-between gap-4 mb-8">
            <h2 className="text-[1.6rem] md:text-[2.2rem] font-black uppercase tracking-[0.04em] text-black leading-none">
              Works by {artist.name} in the Eagle Commonwealth Collection
            </h2>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-black/55 shrink-0">
              {workCount} {workCount === 1 ? 'Work' : 'Works'}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {works.map((work) => (
              <WorkCard key={work.id} work={work} />
            ))}
          </div>
        </section>
      )}

      {/* 7. Biography */}
      {artist.bio && (
        <section className="mb-20 max-w-3xl">
          <Separator className="mb-12" />
          <h2 className="text-[1.6rem] md:text-[2.2rem] font-black uppercase tracking-[0.04em] text-black leading-none mb-8">
            {artist.name} Biography
          </h2>
          {looksLikeHtml(artist.bio) ? (
            // Richtext from the CMS, already sanitized on the server. H3 subheadings allowed.
            <div className="article-prose" dangerouslySetInnerHTML={{ __html: artist.bio }} />
          ) : (
            <div className="flex flex-col gap-5">
              {artist.bio.split('\n\n').map((para, i) => (
                <p key={i} className="text-[15px] leading-[1.8] text-black/85">
                  {para}
                </p>
              ))}
            </div>
          )}
        </section>
      )}

      {/* 8. Museum collections */}
      {museumRows.length > 0 && (
        <section className="mb-16">
          <SectionLabel>Museum Collections</SectionLabel>
          <ul className="border-b border-black/15 list-none p-0 m-0">
            {museumRows.map((row, i) => (
              <li key={`${i}-${row.institution}`} className="py-4 border-t border-black/15">
                <p className="text-[16px] font-bold leading-snug text-black">{row.institution}</p>
                {row.city && (
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-black/55 mt-1">{row.city}</p>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 9. Selected exhibitions */}
      {exhibitionRows.length > 0 && (
        <section className="mb-16">
          <SectionLabel>Selected Exhibitions</SectionLabel>
          <ul className="border-b border-black/15 list-none p-0 m-0">
            {exhibitionRows.map((ex, i) => (
              <li key={`${i}-${ex.title}`} className="py-5 border-t border-black/15">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-black/55 mb-1">
                  {join([ex.year, ex.type, ex.venue, ex.city], ' · ')}
                </p>
                <p className="text-[16px] font-bold leading-snug text-black">{ex.title}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 10. Publications */}
      {publications.length > 0 && (
        <section className="mb-16">
          <SectionLabel>Publications</SectionLabel>
          <ul className="border-b border-black/15 list-none p-0 m-0">
            {publications.map((p, i) => (
              <li key={`${i}-${p.title}`} className="py-5 border-t border-black/15">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-black/55 mb-1">
                  {join([p.type, p.year, p.publisher], ' · ')}
                </p>
                <p className="text-[16px] font-bold leading-snug text-black">{p.title}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 11. Links */}
      {links.length > 0 && (
        <section className="mb-16">
          <SectionLabel>Links</SectionLabel>
          <ul className="flex flex-col gap-3 list-none p-0 m-0">
            {links.map((l, i) => (
              <li key={`${i}-${l.url}`}>
                <a
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[15px] font-bold underline underline-offset-4 hover:opacity-70"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 12. Request CTA */}
      <section className="mt-16 bg-black text-[#FFD200] p-8 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <p className="text-2xl md:text-3xl font-black leading-tight">
          Have walls that need art?
        </p>
        <Link
          href="/charities"
          className="py-4 px-6 bg-[#FFD200] text-black text-[10px] font-black uppercase tracking-[0.18em] hover:opacity-80 transition-opacity text-center"
        >
          Request a Donation
        </Link>
      </section>

      <Separator className="mt-20" />
    </main>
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
            alt={artworkAlt(work, work.images?.[0])}
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            loading="lazy"
          />
        </div>
      </div>

      {/* Info */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-[15px] font-bold text-black leading-snug group-hover:underline underline-offset-2">
            {work.title}
          </h3>
          <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-black/60">
            {join([work.medium, work.year], ' · ')}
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
