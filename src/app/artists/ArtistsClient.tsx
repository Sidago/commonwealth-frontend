'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import type { Artist } from '@/types'

interface Props {
  artists: Artist[]
}

export default function ArtistsClient({ artists }: Props) {
  const [activeFilter, setActiveFilter] = useState('all')

  const movements = useMemo(() => {
    const seen = new Set<string>()
    artists.forEach((a) => { if (a.movement) seen.add(a.movement) })
    return [...seen].sort()
  }, [artists])

  const grouped = useMemo(() => {
    const filtered =
      activeFilter === 'all' ? artists : artists.filter((a) => a.movement === activeFilter)
    const map = new Map<string, Artist[]>()
    filtered.forEach((a) => {
      const key = a.movement ?? 'Other'
      if (!map.has(key)) map.set(key, [])
      map.get(key)!.push(a)
    })
    return [...map.entries()].sort(([a], [b]) => a.localeCompare(b))
  }, [artists, activeFilter])

  return (
    <main className="max-w-[1300px] mx-auto px-6 md:px-20 py-12 pb-28">

      {/* ── Header ── */}
      <header className="mb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.32em] text-black/70 mb-5">
              The Permanent Collection
            </p>
            <h1 className="font-black leading-[0.92] text-black">
              <span className="block text-[4.5rem] md:text-[7rem] tracking-[0.12em] uppercase">
                Artists
              </span>
              <span className="block text-[2.8rem] md:text-[4.5rem] tracking-[0.4em] uppercase font-light text-black/50">
                Index
              </span>
            </h1>
          </div>
          <p className="text-[16px] leading-[1.75] text-black/80 max-w-sm border-l-2 border-black pl-6 pb-1">
            A curated archive of the creative visionaries whose work forms the Eagle Commonwealth collection.
          </p>
        </div>

        {/* Filter bar */}
        <div className="border-y-2 border-black py-5 flex flex-wrap gap-3 items-center overflow-x-auto">
          <span className="text-[9px] font-black uppercase tracking-[0.28em] text-black/60 mr-3 shrink-0">
            Filter by
          </span>
          <FilterBtn active={activeFilter === 'all'} onClick={() => setActiveFilter('all')}>
            All Artists
          </FilterBtn>
          {movements.map((m) => (
            <FilterBtn key={m} active={activeFilter === m} onClick={() => setActiveFilter(m)}>
              {m}
            </FilterBtn>
          ))}
        </div>
      </header>

      {/* ── Artist grid ── */}
      {grouped.length === 0 ? (
        <p className="text-black/60 text-sm">No artists found.</p>
      ) : activeFilter === 'all' ? (
        <div className="flex flex-col gap-16">
          {grouped.map(([movement, list]) => (
            <section key={movement}>
              <div className="flex items-center gap-5 mb-8">
                <h2 className="text-[9px] font-black uppercase tracking-[0.34em] text-black/55 shrink-0">
                  {movement}
                </h2>
                <div className="flex-1 h-px bg-black/15" />
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
                {list.map((artist) => (
                  <ArtistCard key={artist.id} artist={artist} />
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {grouped.flatMap(([, list]) => list).map((artist) => (
            <ArtistCard key={artist.id} artist={artist} />
          ))}
        </div>
      )}
    </main>
  )
}

// ── Filter button ─────────────────────────────────────────────────────────────

function FilterBtn({
  children,
  active,
  onClick,
}: {
  children: React.ReactNode
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-1.5 text-[9px] font-black uppercase tracking-[0.18em] border transition-colors ${
        active
          ? 'bg-black text-[#FFD200] border-black'
          : 'bg-transparent text-black border-black/30 hover:border-black'
      }`}
    >
      {children}
    </button>
  )
}

// ── Artist card ───────────────────────────────────────────────────────────────

function ArtistCard({ artist }: { artist: Artist }) {
  const href = artist.slug ? `/artists/${artist.slug}` : '#'

  return (
    <Link href={href} className="group flex flex-col gap-4">
      {/* Portrait with white mat */}
      <div
        className="bg-white border-2 border-black p-3 overflow-hidden"
        style={{ boxShadow: '4px 6px 0 0 rgba(0,0,0,0.12)' }}
      >
        <div className="relative aspect-3/4 overflow-hidden bg-black/5">
          {artist.portrait?.url ? (
            <Image
              fill
              src={artist.portrait.url}
              alt={artist.portrait.alternativeText ?? artist.name}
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
        <h3 className="text-[15px] font-black uppercase tracking-[0.08em] text-black leading-snug group-hover:underline underline-offset-2">
          {artist.name}
        </h3>
        {artist.nationality && (
          <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-black/60">
            {artist.nationality}
          </p>
        )}
      </div>
    </Link>
  )
}
