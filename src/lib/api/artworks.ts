import type { Artwork, Artist } from '@/types'
import { strapiGet, mapMedia, mediaUrl, S5Media, S5Seo, mapSeo } from './client'

// ── Raw Strapi 5 shapes ───────────────────────────────────────────────────────

interface S5ArtistRef {
  id: number
  documentId?: string
  name: string
  slug?: string
}

export interface S5Artwork {
  id: number
  documentId?: string
  title: string
  slug: string
  artist?: S5ArtistRef | null
  medium?: string
  type?: string
  year?: number
  size?: string
  framedSize?: string
  rarity?: string
  condition?: string
  signature?: boolean
  series?: string
  collectionStatus: 'available' | 'donated' | 'sold'
  placementOrg?: string
  provenance?: string
  description?: string
  images?: S5Media[]
  seo?: S5Seo | null
}

// ── Mapper ────────────────────────────────────────────────────────────────────

export function mapArtwork(item: S5Artwork): Artwork {
  const firstImage = item.images?.[0]
  return {
    id: String(item.id),
    documentId: item.documentId,
    slug: item.slug,
    title: item.title,
    artist: item.artist
      ? { id: String(item.artist.id), name: item.artist.name, slug: item.artist.slug }
      : { id: '0', name: 'Unknown' },
    medium: item.medium ?? '',
    type: item.type ?? '',
    year: item.year,
    size: item.size,
    framedSize: item.framedSize,
    rarity: item.rarity,
    condition: item.condition,
    signature: item.signature,
    series: item.series,
    collectionStatus: item.collectionStatus ?? 'available',
    placementOrg: item.placementOrg,
    provenance: item.provenance,
    description: item.description,
    imageUrl: firstImage
      ? mediaUrl(firstImage.url)
      : `https://picsum.photos/seed/art${String(item.id).padStart(3, '0')}/400/533`,
    images: item.images?.map((m) => mapMedia(m)!).filter(Boolean),
    seo: mapSeo(item.seo),
  }
}

// ── Shared populate query ─────────────────────────────────────────────────────

const ARTWORK_POPULATE =
  '?populate[images][fields][0]=url&populate[images][fields][1]=alternativeText' +
  '&populate[images][fields][2]=width&populate[images][fields][3]=height' +
  '&populate[artist][fields][0]=name&populate[artist][fields][1]=slug' +
  '&populate[seo][populate]=metaImage'

// ── API ───────────────────────────────────────────────────────────────────────

export async function getArtworks(): Promise<Artwork[]> {
  try {
    const data = await strapiGet<S5Artwork[]>(
      'artworks' + ARTWORK_POPULATE + '&pagination[pageSize]=100&sort=title:asc',
    )
    if (!data?.length) {
      const { mockArtworks } = await import('./mockData')
      return mockArtworks
    }
    return data.map(mapArtwork)
  } catch {
    const { mockArtworks } = await import('./mockData')
    return mockArtworks
  }
}

export async function getDonatedArtworks(): Promise<Artwork[]> {
  try {
    const data = await strapiGet<S5Artwork[]>(
      'artworks' +
        '?populate[images][fields][0]=url&populate[images][fields][1]=alternativeText' +
        '&populate[artist][fields][0]=name' +
        '&filters[collectionStatus][$eq]=donated' +
        '&pagination[pageSize]=50' +
        '&sort=title:asc',
    )
    if (!data?.length) {
      const { mockArtworks } = await import('./mockData')
      return mockArtworks.filter((a) => a.collectionStatus === 'donated')
    }
    return data.map(mapArtwork)
  } catch {
    const { mockArtworks } = await import('./mockData')
    return mockArtworks.filter((a) => a.collectionStatus === 'donated')
  }
}

export async function getArtwork(slug: string): Promise<Artwork | null> {
  try {
    const data = await strapiGet<S5Artwork[]>(
      'artworks' + ARTWORK_POPULATE + `&filters[slug][$eq]=${encodeURIComponent(slug)}`,
    )
    if (data?.[0]) return mapArtwork(data[0])
  } catch {
    // fall through to mock
  }
  const { mockArtworks } = await import('./mockData')
  return mockArtworks.find((a) => a.slug === slug) ?? null
}

export function deriveFilterOptions(artworks: Artwork[]): {
  mediums: string[]
  types: string[]
  artists: Artist[]
} {
  const mediums = [...new Set(artworks.map((a) => a.medium).filter(Boolean))]
  const types = [...new Set(artworks.map((a) => a.type).filter(Boolean))]
  const seen = new Map<string, Artist>()
  for (const a of artworks) {
    if (a.artist && !seen.has(a.artist.id)) {
      seen.set(a.artist.id, a.artist)
    }
  }
  return { mediums, types, artists: [...seen.values()] }
}
