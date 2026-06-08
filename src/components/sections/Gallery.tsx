'use client'

import { useState, useMemo } from 'react'
import { Artwork, Artist, FilterState } from '@/types'
import GalleryCard from './GalleryCard'

interface Props {
  artworks: Artwork[]
  mediums: string[]
  types: string[]
  artists: Artist[]
}

const emptyFilters: FilterState = {
  medium: '',
  type: '',
  artist: '',
  collectionStatus: '',
  search: '',
}

export default function Gallery({ artworks, mediums, types, artists }: Props) {
  const [filters, setFilters] = useState<FilterState>(emptyFilters)

  const filtered = useMemo(() => {
    return artworks.filter(a => {
      if (filters.medium && a.medium !== filters.medium) return false
      if (filters.type && a.type !== filters.type) return false
      if (filters.artist && a.artist.name !== filters.artist) return false
      if (filters.collectionStatus && a.collectionStatus !== filters.collectionStatus) return false
      if (filters.search) {
        const q = filters.search.toLowerCase()
        return (
          a.title.toLowerCase().includes(q) ||
          a.artist.name.toLowerCase().includes(q) ||
          a.medium.toLowerCase().includes(q) ||
          a.type.toLowerCase().includes(q)
        )
      }
      return true
    })
  }, [artworks, filters])

  const hasActiveFilters = Object.values(filters).some(v => v !== '')

  const setFilter = (key: keyof FilterState, value: string) =>
    setFilters(f => ({ ...f, [key]: value }))

  return (
    <div className="flex flex-col flex-1">
      {/* Filter bar */}
      <div className="sticky top-16 z-40 border-b border-[#252525] bg-[#0A0A0A]/95 backdrop-blur-sm">
        <div className="flex flex-col gap-3 px-8 py-4 md:flex-row md:items-center md:gap-4">
          {/* Search */}
          <div className="relative flex-1 max-w-xs">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#6A6560]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search title, artist, medium…"
              value={filters.search}
              onChange={e => setFilter('search', e.target.value)}
              className="w-full bg-[#111111] border border-[#252525] text-[#EDE8E0] placeholder-[#6A6560] text-xs tracking-wide pl-9 pr-3 py-2 focus:outline-none focus:border-[#C9A55A]/60 transition-colors"
            />
          </div>

          {/* Dropdowns */}
          <div className="flex flex-wrap gap-2">
            <FilterSelect
              label="Medium"
              value={filters.medium}
              options={mediums}
              onChange={v => setFilter('medium', v)}
            />
            <FilterSelect
              label="Type"
              value={filters.type}
              options={types}
              onChange={v => setFilter('type', v)}
            />
            <FilterSelect
              label="Artist"
              value={filters.artist}
              options={artists.map(a => a.name)}
              onChange={v => setFilter('artist', v)}
            />
            <FilterSelect
              label="Status"
              value={filters.collectionStatus}
              options={['available', 'donated', 'sold']}
              displayMap={{ available: 'Available', donated: 'Donated', sold: 'Sold' }}
              onChange={v => setFilter('collectionStatus', v)}
            />

            {hasActiveFilters && (
              <button
                onClick={() => setFilters(emptyFilters)}
                className="text-[10px] tracking-[0.15em] uppercase text-[#C9A55A] border border-[#C9A55A]/30 px-3 py-2 hover:bg-[#C9A55A]/10 transition-colors"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Gallery header */}
      <div className="flex items-baseline justify-between px-8 pt-8 pb-4">
        <h2 className="text-[10px] tracking-[0.3em] uppercase text-[#6A6560]">
          The Collection
        </h2>
        <span className="text-[10px] tracking-[0.15em] uppercase text-[#6A6560]">
          {filtered.length} {filtered.length === 1 ? 'Work' : 'Works'}
        </span>
      </div>

      {/* Gallery scroll — desktop horizontal, mobile grid */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center flex-1 py-24 text-center">
          <p className="text-[#6A6560] text-sm tracking-wider">No works match your selection.</p>
          <button
            onClick={() => setFilters(emptyFilters)}
            className="mt-4 text-[10px] tracking-[0.2em] uppercase text-[#C9A55A] hover:underline"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <>
          {/* Desktop: horizontal scroll */}
          <div className="hidden md:block overflow-x-auto hide-scrollbar pb-12 px-8">
            <div className="flex gap-5">
              {filtered.map(artwork => (
                <GalleryCard
                  key={artwork.id}
                  artwork={artwork}
                  onFilterByArtist={v => setFilter('artist', v)}
                  onFilterByMedium={v => setFilter('medium', v)}
                  onFilterByType={v => setFilter('type', v)}
                />
              ))}
              {/* End spacer */}
              <div className="flex-none w-4" aria-hidden="true" />
            </div>
          </div>

          {/* Mobile: vertical grid */}
          <div className="md:hidden grid grid-cols-2 gap-4 px-4 pb-12">
            {filtered.map(artwork => (
              <GalleryCard
                key={artwork.id}
                artwork={artwork}
                onFilterByArtist={v => setFilter('artist', v)}
                onFilterByMedium={v => setFilter('medium', v)}
                onFilterByType={v => setFilter('type', v)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

interface FilterSelectProps {
  label: string
  value: string
  options: string[]
  displayMap?: Record<string, string>
  onChange: (value: string) => void
}

function FilterSelect({ label, value, options, displayMap, onChange }: FilterSelectProps) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className="appearance-none bg-[#111111] border border-[#252525] text-[10px] tracking-[0.15em] uppercase text-[#6A6560] pl-3 pr-7 py-2 cursor-pointer hover:border-[#C9A55A]/40 focus:outline-none focus:border-[#C9A55A]/60 transition-colors"
        style={{ color: value ? '#EDE8E0' : undefined }}
      >
        <option value="">All {label}s</option>
        {options.map(opt => (
          <option key={opt} value={opt}>
            {displayMap ? displayMap[opt] ?? opt : opt}
          </option>
        ))}
      </select>
      <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[#6A6560] pointer-events-none text-[10px]">
        ▾
      </span>
    </div>
  )
}
