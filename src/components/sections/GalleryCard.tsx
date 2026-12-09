import Image from 'next/image'
import { Artwork } from '@/types'

const statusConfig = {
  available: { label: 'Available · Private Collection', color: '#C9A55A' },
  'private-collection': { label: 'Available · Private Collection', color: '#C9A55A' },
  donated: { label: 'Donated', color: '#4B9B78' },
  sold: { label: 'Sold', color: '#5C5855' },
}

interface Props {
  artwork: Artwork
  onFilterByArtist: (artist: string) => void
  onFilterByMedium: (medium: string) => void
  onFilterByType: (type: string) => void
}

export default function GalleryCard({
  artwork,
  onFilterByArtist,
  onFilterByMedium,
  onFilterByType,
}: Props) {
  const status = statusConfig[artwork.collectionStatus]

  return (
    <article className="group flex-none w-[260px] bg-[#111111] border border-[#252525] cursor-pointer transition-all duration-300 hover:border-[#C9A55A]/40">
      <div className="relative aspect-3/4 overflow-hidden">
        <Image
          fill
          src={artwork.imageUrl}
          alt={artwork.title}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 260px"
          loading="lazy"
        />
      </div>

      <div className="p-4 space-y-3">
        <div className="flex items-center gap-1.5">
          <span
            className="inline-block w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: status.color }}
          />
          <span
            className="text-[10px] tracking-[0.15em] uppercase"
            style={{ color: status.color }}
          >
            {status.label}
          </span>
        </div>

        <div>
          <h3 className="text-sm font-medium text-[#EDE8E0] leading-snug">
            {artwork.title}
          </h3>
          {artwork.year && (
            <span className="text-xs text-[#6A6560]">, {artwork.year}</span>
          )}
        </div>

        <button
          onClick={() => onFilterByArtist(artwork.artist.name)}
          className="block text-[10px] tracking-[0.18em] uppercase text-[#6A6560] hover:text-[#C9A55A] transition-colors text-left"
        >
          {artwork.artist.name}
        </button>

        <div className="flex flex-wrap gap-1.5 pt-1">
          <button
            onClick={() => onFilterByMedium(artwork.medium)}
            className="text-[9px] tracking-[0.12em] uppercase border border-[#252525] px-2 py-0.5 text-[#6A6560] hover:border-[#C9A55A]/50 hover:text-[#C9A55A] transition-colors"
          >
            {artwork.medium}
          </button>
          <button
            onClick={() => onFilterByType(artwork.type)}
            className="text-[9px] tracking-[0.12em] uppercase border border-[#252525] px-2 py-0.5 text-[#6A6560] hover:border-[#C9A55A]/50 hover:text-[#C9A55A] transition-colors"
          >
            {artwork.type}
          </button>
        </div>
      </div>
    </article>
  )
}
