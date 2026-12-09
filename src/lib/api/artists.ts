import type { Artist, Artwork, HeroArtwork } from "@/types";
import {
  strapiGet,
  mapMedia,
  mediaUrl,
  S5Media,
  mapSeo,
  S5Seo,
} from "./client";
import { mapArtwork, S5Artwork } from "./artworks";
import { richField } from "@/lib/article";

// ── Raw Strapi 5 shapes ───────────────────────────────────────────────────────

interface S5HeroArtwork {
  slug: string;
  title: string;
  year?: number;
  primaryImage?: S5Media | null;
  images?: S5Media[];
}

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

  // Ticket 3 fields (only returned when the Strapi schema has them).
  birthYear?: string;
  deathYear?: string;
  birthPlace?: string;
  basedIn?: string;
  shortBio?: string;
  heroArtwork?: S5HeroArtwork | null;
  education?: { institution: string; degree?: string; year?: string }[] | null;
  museumCollections?: { institution: string; city?: string }[] | null;
  selectedExhibitions?:
    | { title: string; venue?: string; city?: string; year: string; type?: "Solo" | "Group" }[]
    | null;
  representation?: { gallery: string; city?: string; url?: string }[] | null;
  publications?:
    | { title: string; publisher?: string; year?: string; type?: "Book" | "Essay" | "Criticism" }[]
    | null;
  externalLinks?: { label: string; url: string }[] | null;
}

// ── Mapper ────────────────────────────────────────────────────────────────────

function mapHeroArtwork(h: S5HeroArtwork | null | undefined): HeroArtwork | null {
  if (!h?.slug) return null;
  const media = h.primaryImage ?? h.images?.[0] ?? null;
  if (!media) return null;
  return {
    slug: h.slug,
    title: h.title,
    year: h.year,
    imageUrl: mediaUrl(media.url),
    alt: media.alternativeText ?? `${h.title}${h.year ? `, ${h.year}` : ""}`,
  };
}

function mapArtist(item: S5Artist, includeArtworks = false): Artist {
  const artist: Artist = {
    id: String(item.id),
    documentId: item.documentId,
    name: item.name,
    slug: item.slug,
    portrait: mapMedia(item.portrait),
    bio: richField(item.bio),
    movement: item.movement,
    nationality: item.nationality,
    exhibitions: item.exhibitions ?? [],
    museumReps: item.museumReps ?? [],
    seo: mapSeo(item.seo),

    birthYear: item.birthYear || undefined,
    deathYear: item.deathYear || undefined,
    birthPlace: item.birthPlace || undefined,
    basedIn: item.basedIn || undefined,
    shortBio: item.shortBio || undefined,
    heroArtwork: mapHeroArtwork(item.heroArtwork),
    education: item.education ?? undefined,
    museumCollections: item.museumCollections ?? undefined,
    selectedExhibitions: item.selectedExhibitions ?? undefined,
    representation: item.representation ?? undefined,
    publications: item.publications ?? undefined,
    externalLinks: item.externalLinks?.filter((l) => l.url) ?? undefined,
    artworkCount: item.artworks ? item.artworks.length : undefined,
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
  "&populate[heroArtwork][fields][0]=slug&populate[heroArtwork][fields][1]=title" +
  "&populate[heroArtwork][fields][2]=year" +
  "&populate[heroArtwork][populate][primaryImage][fields][0]=url" +
  "&populate[heroArtwork][populate][primaryImage][fields][1]=alternativeText" +
  "&populate[heroArtwork][populate][images][fields][0]=url" +
  "&populate[heroArtwork][populate][images][fields][1]=alternativeText" +
  "&populate[artworks][fields][0]=slug" +
  "&fields[0]=name&fields[1]=slug&fields[2]=movement&fields[3]=nationality" +
  "&fields[4]=birthYear&fields[5]=basedIn" +
  "&sort=name:asc&pagination[pageSize]=100";

const DETAIL_POPULATE =
  "?populate[portrait][fields][0]=url" +
  "&populate[portrait][fields][1]=alternativeText" +
  "&populate[portrait][fields][2]=width" +
  "&populate[portrait][fields][3]=height" +
  "&populate[museumReps]=true" +
  "&populate[exhibitions]=true" +
  "&populate[heroArtwork][fields][0]=slug&populate[heroArtwork][fields][1]=title" +
  "&populate[heroArtwork][fields][2]=year" +
  "&populate[heroArtwork][populate][primaryImage]=true" +
  "&populate[heroArtwork][populate][images]=true" +
  "&populate[education]=true" +
  "&populate[museumCollections]=true" +
  "&populate[selectedExhibitions]=true" +
  "&populate[representation]=true" +
  "&populate[publications]=true" +
  "&populate[externalLinks]=true";

const ARTIST_ARTWORKS_POPULATE =
  "?populate[images][fields][0]=url&populate[images][fields][1]=alternativeText" +
  "&fields[0]=title&fields[1]=slug&fields[2]=collectionStatus&fields[3]=year" +
  "&fields[4]=medium&fields[5]=type&fields[6]=placementOrg";

/** Last word of the name, for sorting "Sebastian Black" under B. */
export function lastNameKey(name: string): string {
  const parts = name.trim().split(/\s+/);
  return (parts[parts.length - 1] ?? "").toLowerCase();
}

export async function getArtists(): Promise<Artist[]> {
  try {
    const data = await strapiGet<S5Artist[]>(
      "artists" + LIST_POPULATE,
    );

    if (data?.length) {
      const artistMap = data.map((a) => mapArtist(a));
      return artistMap.sort((a, b) => {
        const byLast = lastNameKey(a.name).localeCompare(lastNameKey(b.name));
        return byLast || a.name.localeCompare(b.name);
      });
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
    artist.artworkCount = artist.artworks.length;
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
