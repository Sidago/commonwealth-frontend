import type { Metadata } from "next";
import type { Artist, Artwork, StrapiMedia } from "@/types";
import { plainText } from "@/lib/article";

export const SITE_NAME = "Eagle Commonwealth";
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:6200"
).replace(/\/+$/, "");

export const DEFAULT_DESCRIPTION =
  "Eagle Commonwealth is the private art collection of Danusia and Ryan Eagle, donating original fine art to schools and nonprofit organizations.";

/** Joins only the parts that have a value, so no stray separators appear. */
export function join(
  parts: (string | number | null | undefined | false)[],
  sep = " — ",
): string {
  return parts
    .filter((p): p is string | number => p !== null && p !== undefined && p !== false)
    .map((p) => String(p).trim())
    .filter(Boolean)
    .join(sep);
}

/** Trims to `max` characters at a word boundary, ending with "...". */
export function trimDescription(text: string, max = 155): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 3);
  const lastSpace = cut.lastIndexOf(" ");
  const base = lastSpace > 0 ? cut.slice(0, lastSpace) : cut;
  return `${base.replace(/[,;:\s]+$/, "")}...`;
}

/** First sentence of plain text, or "" if none. */
function firstSentence(text: string): string {
  const match = text.match(/^[^.!?]+[.!?]/);
  return match ? match[0].trim() : "";
}

export function absUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${SITE_URL}${pathOrUrl.startsWith("/") ? "" : "/"}${pathOrUrl}`;
}

/** Image alt text: the editor's alt text, else "{Title} by {Artist}, {Year}, {medium}". */
export function artworkAlt(artwork: Artwork, image?: StrapiMedia | null): string {
  if (image?.alternativeText) return image.alternativeText;
  return join(
    [`${artwork.title} by ${artwork.artist.name}`, artwork.year, artwork.medium],
    ", ",
  );
}

export function artworkTitle(artwork: Artwork): string {
  const full = join(
    [artwork.artist.name, `${artwork.title}${artwork.year ? `, ${artwork.year}` : ""}`],
    " — ",
  );
  const withMedium = join([full, artwork.medium], " — ");
  return withMedium.length <= 60 ? withMedium : full;
}

export function artworkDescription(artwork: Artwork): string {
  if (artwork.seo?.metaDescription) return trimDescription(artwork.seo.metaDescription);
  const head = join([`${artwork.title} by ${artwork.artist.name}`, artwork.year], ", ");
  const medium = artwork.medium ? ` (${artwork.medium.toLowerCase()})` : "";
  const sentence = firstSentence(plainText(artwork.description ?? ""));
  return trimDescription(join([`${head}${medium}.`, sentence], " "));
}

/** Meta description: the short bio (never a cut-off biography). Falls back to the bio only if there is no short bio. */
export function artistDescription(artist: Artist): string {
  if (artist.shortBio) return trimDescription(artist.shortBio);
  return trimDescription(plainText(artist.bio ?? "")) || DEFAULT_DESCRIPTION;
}

export function artworkMetadata(artwork: Artwork, path: string): Metadata {
  const title = artwork.seo?.metaTitle || artworkTitle(artwork);
  const description = artworkDescription(artwork);
  const image = artwork.seo?.metaImage?.url ?? artwork.imageUrl;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      type: "article",
      ...(image && { images: [{ url: absUrl(image), width: 1200 }] }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(image && { images: [absUrl(image)] }),
    },
  };
}

export function artistMetadata(artist: Artist, path: string): Metadata {
  const title = artist.seo?.metaTitle || `${artist.name} — Artist Biography and Works`;
  const description = artist.seo?.metaDescription
    ? trimDescription(artist.seo.metaDescription)
    : artistDescription(artist);
  const image = artist.seo?.metaImage?.url ?? artist.portrait?.url ?? artist.heroArtwork?.imageUrl;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      type: "article",
      ...(image && { images: [{ url: absUrl(image), width: 1200 }] }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(image && { images: [absUrl(image)] }),
    },
  };
}

/* ── Structured data (JSON-LD) ─────────────────────────────── */

type Json = Record<string, unknown>;

export function organizationSchema(logoUrl?: string | null): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    ...(logoUrl && { logo: absUrl(logoUrl) }),
    description: DEFAULT_DESCRIPTION,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chicago",
      addressRegion: "IL",
      addressCountry: "US",
    },
    founder: [
      { "@type": "Person", name: "Danusia Eagle" },
      { "@type": "Person", name: "Ryan Eagle" },
    ],
    foundingDate: "2025",
  };
}

export function websiteSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absUrl(item.path),
    })),
  };
}

export function artistPersonId(slug: string): string {
  return `${SITE_URL}/artists/${slug}#person`;
}

export function artistSchema(artist: Artist, slug: string): Json {
  const image = artist.portrait?.url ?? artist.heroArtwork?.imageUrl;
  const sameAs = (artist.externalLinks ?? []).map((l) => l.url).filter(Boolean);
  const alumni = (artist.education ?? [])
    .map((e) => e.institution)
    .filter(Boolean)
    .map((name) => ({ "@type": "EducationalOrganization", name }));
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": artistPersonId(slug),
    name: artist.name,
    url: absUrl(`/artists/${slug}`),
    description: artistDescription(artist),
    ...(artist.nationality && { nationality: artist.nationality }),
    ...(artist.birthYear && { birthDate: artist.birthYear }),
    ...(artist.birthPlace && { birthPlace: artist.birthPlace }),
    ...(artist.basedIn && { homeLocation: artist.basedIn }),
    ...(alumni.length && { alumniOf: alumni }),
    ...(sameAs.length && { sameAs }),
    ...(image && { image: absUrl(image) }),
  };
}

export function artworkSchema(artwork: Artwork): Json {
  const slug = artwork.slug;
  const images = Array.from(
    new Set([artwork.imageUrl, ...(artwork.images ?? []).map((m) => m.url)].filter(Boolean)),
  ).map(absUrl);
  const artistSlug = artwork.artist.slug;
  const description = firstSentence(plainText(artwork.description ?? "")) || undefined;
  return {
    "@context": "https://schema.org",
    "@type": "VisualArtwork",
    "@id": `${absUrl(`/artwork/${slug}`)}#artwork`,
    url: absUrl(`/artwork/${slug}`),
    name: artwork.title,
    ...(images.length && { image: images }),
    ...(description && { description }),
    ...(artistSlug
      ? { creator: { "@id": artistPersonId(artistSlug), "@type": "Person", name: artwork.artist.name, url: absUrl(`/artists/${artistSlug}`) } }
      : { creator: { "@type": "Person", name: artwork.artist.name } }),
    ...(artwork.year && { dateCreated: String(artwork.year) }),
    ...(artwork.type && { artform: artwork.type }),
    ...(artwork.medium && { artMedium: artwork.medium }),
  };
}
