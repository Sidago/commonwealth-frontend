'use client'

import Link from 'next/link'
import Image from 'next/image'
import type { Artist } from '@/types'

interface Props {
  artists: Artist[]
}

export default function ArtistsClient({ artists }: Props) {
  return (
    <main className="max-w-[1300px] mx-auto px-6 md:px-20 py-12 pb-28">

      {/* ── Header ── */}
      <header className="mb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.32em] text-black/70 mb-5">
              The Permanent Collection
            </p>
            <h1 className="font-black leading-[0.92] text-black text-[3.2rem] md:text-[5.5rem] tracking-[0.08em] uppercase">
              Artists in the Collection
            </h1>
          </div>
          <p className="text-[16px] leading-[1.75] text-black/80 max-w-sm border-l-2 border-black pl-6 pb-1">
            A curated archive of the creative visionaries whose work forms the Eagle Commonwealth collection.
          </p>
        </div>
      </header>

      {/* ── Artist grid ── */}
      {artists.length === 0 ? (
        <p className="text-black/60 text-sm">No artists found.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {artists.map((artist) => (
            <ArtistCard key={artist.id} artist={artist} />
          ))}
        </div>
      )}
    </main>
  )
}

// ── Artist card ───────────────────────────────────────────────────────────────

function ArtistCard({ artist }: { artist: Artist }) {
  const href = artist.slug ? `/artists/${artist.slug}` : '#'
  const image = artist.portrait?.url
    ? { url: artist.portrait.url, alt: artist.portrait.alternativeText ?? artist.name }
    : artist.heroArtwork?.imageUrl
      ? { url: artist.heroArtwork.imageUrl, alt: artist.heroArtwork.alt || artist.name }
      : null
  const worksCount = artist.artworkCount ?? 0

  return (
    <Link href={href} className="group flex flex-col gap-4">
      {/* Image with white mat */}
      <div
        className="bg-white border-2 border-black p-3 overflow-hidden"
        style={{ boxShadow: '4px 6px 0 0 rgba(0,0,0,0.12)' }}
      >
        <div className="relative aspect-3/4 overflow-hidden bg-black/5">
          {image ? (
            <Image
              fill
              src={image.url}
              alt={image.alt}
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 20vw"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-[2.5rem] font-black text-black/10 tracking-tight">
                {artist.name.split(' ').map((w) => w[0]).join('')}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Meta */}
      <div>
        <h2 className="text-[15px] font-black uppercase tracking-[0.08em] text-black leading-snug group-hover:underline underline-offset-2">
          {artist.name}
        </h2>
        <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-black/60">
          {[artist.nationality, artist.birthYear].filter(Boolean).join(' · ')}
        </p>
        <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-black/60">
          {worksCount} {worksCount === 1 ? 'work' : 'works'}
        </p>
      </div>
    </Link>
  )
}
