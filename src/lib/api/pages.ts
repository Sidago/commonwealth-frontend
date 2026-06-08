import type { HomePage, ContentPage, CharitiesPage, OrgType, MissionPage, MissionValueCard, NewsPage, TeamMember, ProcessStep } from "@/types";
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

interface S5TeamMember {
  name: string;
  role: string;
  bio?: string;
  portrait?: S5Media | null;
}

interface S5ProcessStep {
  stepNumber: string;
  title: string;
  description?: string;
  image?: S5Media | null;
  dark?: boolean;
}

interface S5TickerItem {
  text: string;
}

interface S5ContentPage {
  title?: string;
  body?: string;
  intro?: string;
  images?: S5Media[];
  teamMembers?: S5TeamMember[];
  processSteps?: S5ProcessStep[];
  tickerItems?: S5TickerItem[];
  seo?: S5Seo | null;
}

interface S5NewsPage {
  featuredLabel?: string;
  newsletterBadge?: string;
  newsletterTitle?: string;
  newsletterSubtitle?: string;
  newsletterBtnLabel?: string;
  seo?: S5Seo | null;
}

interface S5OrgType {
  label: string;
  iconKey?: string;
}

interface S5CharitiesPage extends S5ContentPage {
  commitmentTitle?: string;
  commitmentSubtitle?: string;
  orgTypes?: S5OrgType[];
  ctaBadge?: string;
  ctaTitle?: string;
  ctaSubtitle?: string;
  ctaBtnLabel?: string;
}

interface S5MissionValueCard {
  number: string;
  title: string;
  description: string;
  dark?: boolean;
}

interface S5MissionPage extends S5ContentPage {
  heroBadge?: string;
  heroHeadlinePart1?: string;
  heroHeadlinePart2?: string;
  heroHeadlineAccent?: string;
  heroSubtitle?: string;
  heroPrimaryBtnLabel?: string;
  heroPrimaryBtnHref?: string;
  heroSecondaryBtnLabel?: string;
  heroSecondaryBtnHref?: string;
  heroCardLabel?: string;
  heroWorksCount?: string;
  heroPlacementsCount?: string;
  caseSectionLabel?: string;
  caseTitle?: string;
  blockquote?: string;
  blockquoteAuthor?: string;
  valueCards?: S5MissionValueCard[];
  correspondence?: string;
  correspondenceAuthor?: string;
  correspondenceYear?: string;
}

// ── Mappers ───────────────────────────────────────────────────────────────────

function mapTeamMember(m: S5TeamMember): TeamMember {
  return {
    name: m.name,
    role: m.role,
    bio: m.bio,
    portrait: mapMedia(m.portrait),
  };
}

function mapProcessStep(s: S5ProcessStep): ProcessStep {
  return {
    stepNumber: s.stepNumber,
    title: s.title,
    description: s.description,
    image: mapMedia(s.image),
    dark: s.dark ?? false,
  };
}

function mapContentPage(data: S5ContentPage | null): ContentPage {
  if (!data) return {};
  return {
    title: data.title,
    body: data.body,
    intro: data.intro,
    images: data.images?.map((m) => mapMedia(m)!).filter(Boolean),
    teamMembers: data.teamMembers?.map(mapTeamMember),
    processSteps: data.processSteps?.map(mapProcessStep),
    tickerItems: data.tickerItems?.map((v) => v.text).filter(Boolean),
    seo: mapSeo(data.seo),
  };
}

function mapCharitiesPage(data: S5CharitiesPage | null): CharitiesPage {
  const base = mapContentPage(data);
  if (!data) return base;
  return {
    ...base,
    commitmentTitle: data.commitmentTitle,
    commitmentSubtitle: data.commitmentSubtitle,
    orgTypes: data.orgTypes?.map(
      (o): OrgType => ({ label: o.label, iconKey: o.iconKey }),
    ),
    ctaBadge: data.ctaBadge,
    ctaTitle: data.ctaTitle,
    ctaSubtitle: data.ctaSubtitle,
    ctaBtnLabel: data.ctaBtnLabel,
  };
}

function mapMissionPage(data: S5MissionPage | null): MissionPage {
  const base = mapContentPage(data);
  if (!data) return base;
  return {
    ...base,
    heroBadge: data.heroBadge,
    heroHeadlinePart1: data.heroHeadlinePart1,
    heroHeadlinePart2: data.heroHeadlinePart2,
    heroHeadlineAccent: data.heroHeadlineAccent,
    heroSubtitle: data.heroSubtitle,
    heroPrimaryBtnLabel: data.heroPrimaryBtnLabel,
    heroPrimaryBtnHref: data.heroPrimaryBtnHref,
    heroSecondaryBtnLabel: data.heroSecondaryBtnLabel,
    heroSecondaryBtnHref: data.heroSecondaryBtnHref,
    heroCardLabel: data.heroCardLabel,
    heroWorksCount: data.heroWorksCount,
    heroPlacementsCount: data.heroPlacementsCount,
    caseSectionLabel: data.caseSectionLabel,
    caseTitle: data.caseTitle,
    blockquote: data.blockquote,
    blockquoteAuthor: data.blockquoteAuthor,
    valueCards: data.valueCards?.map(
      (vc): MissionValueCard => ({
        number: vc.number,
        title: vc.title,
        description: vc.description,
        dark: vc.dark ?? false,
      }),
    ),
    correspondence: data.correspondence,
    correspondenceAuthor: data.correspondenceAuthor,
    correspondenceYear: data.correspondenceYear,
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
    const hasContent = data?.heroTitle || data?.heroSubtitle || data?.featuredArtworks?.length
    if (!hasContent) {
      const { mockHomePage } = await import("./mockData");
      return mockHomePage;
    }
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

export async function getMissionPage(): Promise<MissionPage> {
  try {
    const data = await strapiGet<S5MissionPage>(
      "mission-page" +
        "?populate[seo][populate]=metaImage" +
        "&populate[tickerItems][fields][0]=text" +
        "&populate[valueCards][fields][0]=number" +
        "&populate[valueCards][fields][1]=title" +
        "&populate[valueCards][fields][2]=description" +
        "&populate[valueCards][fields][3]=dark",
    );
    const mapped = mapMissionPage(data);
    if (!mapped.title && !mapped.body && !mapped.heroHeadlinePart1) {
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
      "about-page" +
        "?populate[images][fields][0]=url&populate[images][fields][1]=alternativeText" +
        "&populate[teamMembers][populate][portrait][fields][0]=url&populate[teamMembers][populate][portrait][fields][1]=alternativeText" +
        "&populate[processSteps][populate][image][fields][0]=url&populate[processSteps][populate][image][fields][1]=alternativeText" +
        "&populate[seo][populate]=metaImage",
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

export async function getCharitiesPage(): Promise<CharitiesPage> {
  try {
    const data = await strapiGet<S5CharitiesPage>(
      "charities-page" +
        "?populate[seo][populate]=metaImage" +
        "&populate[orgTypes][fields][0]=label" +
        "&populate[orgTypes][fields][1]=iconKey",
    );
    const mapped = mapCharitiesPage(data);
    if (!mapped.commitmentTitle && !mapped.intro && !mapped.title) {
      const { mockCharitiesPage } = await import("./mockData");
      return mockCharitiesPage;
    }
    return mapped;
  } catch {
    const { mockCharitiesPage } = await import("./mockData");
    return mockCharitiesPage;
  }
}

export async function getNewsPage(): Promise<NewsPage> {
  try {
    const data = await strapiGet<S5NewsPage>(
      "news-page?populate[seo][populate]=metaImage",
    );
    if (!data?.featuredLabel && !data?.newsletterTitle) {
      const { mockNewsPage } = await import("./mockData");
      return mockNewsPage;
    }
    return {
      featuredLabel: data.featuredLabel,
      newsletterBadge: data.newsletterBadge,
      newsletterTitle: data.newsletterTitle,
      newsletterSubtitle: data.newsletterSubtitle,
      newsletterBtnLabel: data.newsletterBtnLabel,
      seo: mapSeo(data.seo),
    };
  } catch {
    const { mockNewsPage } = await import("./mockData");
    return mockNewsPage;
  }
}
