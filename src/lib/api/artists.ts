import type { Artist, Artwork } from '@/types'
import { strapiGet, mapMedia, mediaUrl, S5Media, mapSeo, S5Seo } from './client'
import { mapArtwork, S5Artwork } from './artworks'

// ── Raw Strapi 5 shapes ───────────────────────────────────────────────────────

interface S5Artist {
  id: number
  documentId?: string
  name: string
  slug?: string
  portrait?: S5Media | null
  bio?: string
  movement?: string
  nationality?: string
  exhibitions?: { year: string; location: string; title: string }[]
  museumReps?: { city: string; country: string; museum: string }[]
  artworks?: S5Artwork[]
  seo?: S5Seo | null
}

// ── Mapper ────────────────────────────────────────────────────────────────────

function mapArtist(item: S5Artist, includeArtworks = false): Artist {
  const artist: Artist = {
    id: String(item.id),
    documentId: item.documentId,
    name: item.name,
    slug: item.slug,
    portrait: mapMedia(item.portrait),
    bio: item.bio,
    movement: item.movement,
    nationality: item.nationality,
    exhibitions: item.exhibitions ?? [],
    museumReps: item.museumReps ?? [],
  }
  if (includeArtworks && item.artworks) {
    artist.artworks = item.artworks.map((a) =>
      mapArtwork({
        ...a,
        artist: { id: item.id, documentId: item.documentId, name: item.name, slug: item.slug },
      }),
    ) as Artwork[]
  }
  return artist
}

// ── API ───────────────────────────────────────────────────────────────────────

const LIST_POPULATE =
  '?populate[portrait][fields][0]=url&populate[portrait][fields][1]=alternativeText' +
  '&fields[0]=name&fields[1]=slug&fields[2]=movement&fields[3]=nationality' +
  '&sort=name:asc&pagination[pageSize]=100'

const DETAIL_POPULATE =
  '?populate[portrait]=*' +
  '&populate[artworks][populate][images][fields][0]=url' +
  '&populate[artworks][fields][0]=title&populate[artworks][fields][1]=slug' +
  '&populate[artworks][fields][2]=status&populate[artworks][fields][3]=year' +
  '&populate[artworks][fields][4]=medium&populate[artworks][fields][5]=type' +
  '&populate[artworks][fields][6]=placementOrg'

export async function getArtists(): Promise<Artist[]> {
  try {
    const data = await strapiGet<S5Artist[]>('artists' + LIST_POPULATE)
    if (data?.length) return data.map((a) => mapArtist(a))
  } catch {
    // fall through to mock
  }
  const { mockArtists } = await import('./mockData')
  return mockArtists
}

export async function getArtist(slug: string): Promise<Artist | null> {
  try {
    const data = await strapiGet<S5Artist[]>(
      'artists' + DETAIL_POPULATE + `&filters[slug][$eq]=${encodeURIComponent(slug)}`,
    )
    if (data?.[0]) return mapArtist(data[0], true)
  } catch {
    // fall through to mock
  }
  const { mockArtists, mockArtworks } = await import('./mockData')
  const artist = mockArtists.find((a) => a.slug === slug)
  if (!artist) return null
  return {
    ...artist,
    artworks: mockArtworks.filter((w) => w.artist.id === artist.id),
  }
}
