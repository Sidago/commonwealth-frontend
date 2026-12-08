import type { Artist, Artwork } from "@/types";
import {
  strapiGet,
  mapMedia,
  mediaUrl,
  S5Media,
  mapSeo,
  S5Seo,
} from "./client";
import { mapArtwork, S5Artwork } from "./artworks";

// ── Raw Strapi 5 shapes ───────────────────────────────────────────────────────

interface S5Artist {
  id: number;
  documentId?: string;
  name: string;
  slug?: string;
  portrait?: S5Media | null;
  bio?: string;
  movement?: string;
  nationality?: string;
  exhibitions?: { year: string; location: string; title: string }[];
  museumReps?: { city: string; country: string; museum: string }[];
  artworks?: S5Artwork[];
  seo?: S5Seo | null;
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
  };
  if (includeArtworks && item.artworks) {
    artist.artworks = item.artworks.map((a) =>
      mapArtwork({
        ...a,
        artist: {
          id: item.id,
          documentId: item.documentId,
          name: item.name,
          slug: item.slug,
        },
      }),
    ) as Artwork[];
  }
  return artist;
}

// ── API ───────────────────────────────────────────────────────────────────────

const LIST_POPULATE =
  "?populate[portrait][fields][0]=url&populate[portrait][fields][1]=alternativeText" +
  "&fields[0]=name&fields[1]=slug&fields[2]=movement&fields[3]=nationality" +
  "&sort=name:asc&pagination[pageSize]=100";

const DETAIL_POPULATE =
  "?populate[portrait][fields][0]=url" +
  "&populate[portrait][fields][1]=alternativeText" +
  "&populate[portrait][fields][2]=width" +
  "&populate[portrait][fields][3]=height";

const ARTIST_ARTWORKS_POPULATE =
  "?populate[images][fields][0]=url&populate[images][fields][1]=alternativeText" +
  "&fields[0]=title&fields[1]=slug&fields[2]=collectionStatus&fields[3]=year" +
  "&fields[4]=medium&fields[5]=type&fields[6]=placementOrg";

export async function getArtists(): Promise<Artist[]> {
  try {
    const data = await strapiGet<S5Artist[]>("artists" + LIST_POPULATE);

    if (data?.length) {
      const artistMap = data.map((a) => mapArtist(a));
      // console.log("Fetched artists from Strapi:", artistMap);
      return artistMap;
    }
  } catch {
    // fall through to mock
  }
  const { mockArtists } = await import("./mockData");
  return mockArtists;
}

export async function getArtist(slug: string): Promise<Artist | null> {
  try {
    const [artistData, artworkData] = await Promise.all([
      strapiGet<S5Artist[]>(
        "artists" +
          DETAIL_POPULATE +
          `&filters[slug][$eq]=${encodeURIComponent(slug)}`,
      ),
      strapiGet<S5Artwork[]>(
        "artworks" +
          ARTIST_ARTWORKS_POPULATE +
          `&filters[artist][slug][$eq]=${encodeURIComponent(slug)}` +
          "&pagination[pageSize]=100",
      ),
    ]);
    if (!artistData?.[0]) throw new Error("not found");
    const artist = mapArtist(artistData[0]);
    artist.artworks = (artworkData ?? []).map((a) =>
      mapArtwork({
        ...a,
        artist: {
          id: artistData[0].id,
          documentId: artistData[0].documentId,
          name: artistData[0].name,
          slug: artistData[0].slug,
        },
      }),
    ) as Artwork[];
    return artist;
  } catch {
    // fall through to mock
  }
  const { mockArtists, mockArtworks } = await import("./mockData");
  const artist = mockArtists.find((a) => a.slug === slug);
  if (!artist) return null;
  return {
    ...artist,
    artworks: mockArtworks.filter((w) => w.artist.id === artist.id),
  };
}
