import type { CharityPlacement } from '@/types'
import { strapiGet, mapMedia, mediaUrl, S5Media } from './client'

// ── Raw Strapi 5 shape ────────────────────────────────────────────────────────

interface S5ArtworkRef {
  id: number
  title: string
  images?: S5Media[]
  artist?: { name?: string } | null
}

interface S5CharityPlacement {
  id: number
  documentId?: string
  organizationName: string
  artwork?: S5ArtworkRef | null
  story?: string
  photo?: S5Media | null
  placementDate?: string
}

// ── API ───────────────────────────────────────────────────────────────────────

export async function getCharityPlacements(): Promise<CharityPlacement[]> {
  try {
    const data = await strapiGet<S5CharityPlacement[]>(
      'charity-placements' +
      '?populate[artwork][fields][0]=title&populate[artwork][fields][1]=slug' +
      '&populate[artwork][populate][images][fields][0]=url' +
      '&populate[artwork][populate][artist][fields][0]=name' +
      '&populate[photo][fields][0]=url&populate[photo][fields][1]=alternativeText' +
      '&pagination[pageSize]=50',
    )
    if (!data?.length) {
      const { mockCharityPlacements } = await import('./mockData')
      return mockCharityPlacements
    }
    return data.map(item => ({
      id: String(item.id),
      documentId: item.documentId,
      organizationName: item.organizationName,
      artwork: item.artwork
        ? {
            id: String(item.artwork.id),
            title: item.artwork.title,
            imageUrl: item.artwork.images?.[0]
              ? mediaUrl(item.artwork.images[0].url)
              : `https://picsum.photos/seed/art${String(item.artwork.id).padStart(3, '0')}/400/533`,
            artistName: item.artwork.artist?.name ?? undefined,
          }
        : null,
      story: item.story,
      photo: mapMedia(item.photo),
      placementDate: item.placementDate,
    }))
  } catch {
    const { mockCharityPlacements } = await import('./mockData')
    return mockCharityPlacements
  }
}
