import type { Artwork, Artist } from '@/types'
import { strapiGet, mapMedia, mediaUrl, S5Media, S5Seo, mapSeo } from './client'
import { richField } from '@/lib/article'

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
  collectionStatus: 'available' | 'donated' | 'sold' | 'private-collection'
  placementOrg?: string
  provenance?: string
  description?: string
  images?: S5Media[]
  seo?: S5Seo | null

  // Ticket 2 fields (only returned when the Strapi schema has them).
  mediumCategory?: string
  paint?: string
  support?: string
  heightCm?: number | string | null
  widthCm?: number | string | null
  depthCm?: number | string | null
  framedHeightCm?: number | string | null
  framedWidthCm?: number | string | null
  isFramed?: boolean
  editionInfo?: string
  signatureInscription?: string
  donationRecipient?: string
  donationYear?: string
  provenanceSummary?: string | null
  provenanceEntries?: { line: string }[] | null
  primaryImage?: S5Media | null
  additionalImages?: { image?: S5Media | null; viewLabel?: string; caption?: string }[] | null
  exhibitions?: { year: string; title: string; location?: string }[] | null
  literature?: { citation: string }[] | null
  featured?: boolean
}

function toNum(v: unknown): number | undefined {
  const n = typeof v === 'string' ? parseFloat(v) : typeof v === 'number' ? v : NaN
  return Number.isFinite(n) ? n : undefined
}

// ── Mapper ────────────────────────────────────────────────────────────────────

export function mapArtwork(item: S5Artwork): Artwork {
  const firstImage = item.images?.[0]

  // Gallery: primary (front) image first, then the additional views.
  const primary = mapMedia(item.primaryImage)
  const extras = (item.additionalImages ?? []).flatMap((e) => {
    const media = mapMedia(e.image)
    return media ? [{ media, label: e.viewLabel, caption: e.caption || undefined }] : []
  })
  const gallery =
    primary || extras.length
      ? [...(primary ? [{ media: primary, label: 'Front' }] : []), ...extras]
      : undefined
  const legacyImages = item.images?.map((m) => mapMedia(m)!).filter(Boolean)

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
    description: richField(item.description),
    imageUrl: primary?.url
      ? primary.url
      : firstImage
        ? mediaUrl(firstImage.url)
        : `https://picsum.photos/seed/art${String(item.id).padStart(3, '0')}/400/533`,
    images: gallery ? gallery.map((g) => g.media) : legacyImages,
    seo: mapSeo(item.seo),

    mediumCategory: item.mediumCategory,
    paint: item.paint,
    support: item.support,
    widthCm: toNum(item.widthCm),
    heightCm: toNum(item.heightCm),
    depthCm: toNum(item.depthCm),
    framedWidthCm: toNum(item.framedWidthCm),
    framedHeightCm: toNum(item.framedHeightCm),
    isFramed: item.isFramed,
    editionInfo: item.editionInfo,
    signatureInscription: item.signatureInscription,
    donationRecipient: item.donationRecipient,
    donationYear: item.donationYear,
    provenanceSummary: item.provenanceSummary ? richField(item.provenanceSummary) : undefined,
    provenanceEntries: item.provenanceEntries?.map((p) => p.line).filter(Boolean),
    gallery,
    exhibitions: item.exhibitions?.filter((e) => e.title),
    literature: item.literature?.map((l) => l.citation).filter(Boolean),
    featured: item.featured,
  }
}

// ── Shared populate query ─────────────────────────────────────────────────────

const ARTWORK_POPULATE =
  '?populate[images][fields][0]=url&populate[images][fields][1]=alternativeText' +
  '&populate[images][fields][2]=width&populate[images][fields][3]=height' +
  '&populate[artist][fields][0]=name&populate[artist][fields][1]=slug' +
  '&populate[seo][populate]=metaImage' +
  '&populate[primaryImage]=true' +
  '&populate[additionalImages][populate][image]=true' +
  '&populate[provenanceEntries]=true' +
  '&populate[exhibitions]=true' +
  '&populate[literature]=true'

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
