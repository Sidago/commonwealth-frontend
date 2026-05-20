import type { HomePage, ContentPage } from "@/types";
import { strapiGet, mapMedia, mapSeo, S5Media, S5Seo } from "./client";
import { mapArtwork, S5Artwork } from "./artworks";

// ── Raw Strapi 5 shapes ───────────────────────────────────────────────────────

interface S5HomePage {
  heroTitle?: string;
  heroSubtitle?: string;
  heroImage?: S5Media | null;
  featuredArtworks?: S5Artwork[];
  seo?: S5Seo | null;
}

interface S5ContentPage {
  title?: string;
  body?: string;
  intro?: string;
  images?: S5Media[];
  seo?: S5Seo | null;
}

// ── Mappers ───────────────────────────────────────────────────────────────────

function mapContentPage(data: S5ContentPage | null): ContentPage {
  if (!data) return {};
  return {
    title: data.title,
    body: data.body,
    intro: data.intro,
    images: data.images?.map((m) => mapMedia(m)!).filter(Boolean),
    seo: mapSeo(data.seo),
  };
}

// ── API ───────────────────────────────────────────────────────────────────────

export async function getHomePage(): Promise<HomePage> {
  try {
    const data = await strapiGet<S5HomePage>(
      "home-page" +
        "?populate[heroImage][fields][0]=url&populate[heroImage][fields][1]=alternativeText" +
        "&populate[featuredArtworks][populate][images][fields][0]=url" +
        "&populate[featuredArtworks][populate][artist][fields][0]=name" +
        "&populate[featuredArtworks][populate][artist][fields][1]=slug" +
        "&populate[seo][populate]=metaImage",
    );
    if (!data) return {};
    return {
      heroTitle: data.heroTitle,
      heroSubtitle: data.heroSubtitle,
      heroImage: mapMedia(data.heroImage),
      featuredArtworks: data.featuredArtworks?.map(mapArtwork),
      seo: mapSeo(data.seo),
    };
  } catch {
    const { mockHomePage } = await import("./mockData");
    return mockHomePage;
  }
}

export async function getMissionPage(): Promise<ContentPage> {
  try {
    const data = await strapiGet<S5ContentPage>(
      "mission-page?populate[images]=*&populate[seo][populate]=metaImage",
    );
    const mapped = mapContentPage(data);
    if (!mapped.title && !mapped.body) {
      const { mockMissionPage } = await import("./mockData");
      return mockMissionPage;
    }
    return mapped;
  } catch {
    const { mockMissionPage } = await import("./mockData");
    return mockMissionPage;
  }
}

export async function getAboutPage(): Promise<ContentPage> {
  try {
    const data = await strapiGet<S5ContentPage>(
      "about-page?populate[images]=*&populate[seo][populate]=metaImage",
    );
    const mapped = mapContentPage(data);
    if (!mapped.title && !mapped.body) {
      const { mockAboutPage } = await import("./mockData");
      return mockAboutPage;
    }
    return mapped;
  } catch {
    const { mockAboutPage } = await import("./mockData");
    return mockAboutPage;
  }
}

export async function getCharitiesPage(): Promise<ContentPage> {
  try {
    const data = await strapiGet<S5ContentPage>(
      "charities-page?populate[images]=*&populate[seo][populate]=metaImage",
    );
    return mapContentPage(data);
  } catch {
    return {};
  }
}
