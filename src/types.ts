export interface StrapiMedia {
  id: number
  url: string
  alternativeText?: string | null
  width?: number
  height?: number
  formats?: Record<string, { url: string; width: number; height: number }>
}

export interface Seo {
  metaTitle: string
  metaDescription: string
  metaImage?: StrapiMedia | null
  metaKeywords?: string
  canonicalURL?: string
  metaRobots?: string
  structuredData?: unknown
}

export interface ArtistRef {
  id: string
  name: string
  slug?: string
}

export interface Artwork {
  id: string
  documentId?: string
  slug: string
  title: string
  artist: ArtistRef
  medium: string
  type: string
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
  imageUrl: string
  images?: StrapiMedia[]
  seo?: Seo | null
}

export interface Exhibition {
  year: string
  location: string
  title: string
}

export interface MuseumRep {
  city: string
  country: string
  museum: string
}

export interface Artist {
  id: string
  documentId?: string
  name: string
  slug?: string
  portrait?: StrapiMedia | null
  bio?: string
  movement?: string
  nationality?: string
  exhibitions?: Exhibition[]
  museumReps?: MuseumRep[]
  artworks?: Artwork[]
}

export interface FilterState {
  medium: string
  type: string
  artist: string
  collectionStatus: string
  search: string
}

export interface Partner {
  id: string
  name: string
  url?: string | null
  logoUrl?: string
}

export interface NavigationLink {
  label: string
  href: string
}

export interface TeamMember {
  name: string
  role: string
  bio?: string
  portrait?: StrapiMedia | null
}

export interface ProcessStep {
  stepNumber: string
  title: string
  description?: string
  image?: StrapiMedia | null
  dark?: boolean
}

export interface HomePage {
  heroTitle?: string
  heroSubtitle?: string
  heroImage?: StrapiMedia | null
  featuredArtworks?: Artwork[]
  seo?: Seo | null
}

export interface ContentPage {
  title?: string
  body?: string
  intro?: string
  images?: StrapiMedia[]
  teamMembers?: TeamMember[]
  processSteps?: ProcessStep[]
  tickerItems?: string[]
  seo?: Seo | null
}

export interface OrgType {
  label: string
  iconKey?: string
}

export interface CharitiesPage extends ContentPage {
  commitmentTitle?: string
  commitmentSubtitle?: string
  orgTypes?: OrgType[]
  ctaBadge?: string
  ctaTitle?: string
  ctaSubtitle?: string
  ctaBtnLabel?: string
}

export interface MissionValueCard {
  number: string
  title: string
  description: string
  dark?: boolean
}

export interface MissionPage extends ContentPage {
  heroBadge?: string
  heroHeadlinePart1?: string
  heroHeadlinePart2?: string
  heroHeadlineAccent?: string
  heroSubtitle?: string
  heroPrimaryBtnLabel?: string
  heroPrimaryBtnHref?: string
  heroSecondaryBtnLabel?: string
  heroSecondaryBtnHref?: string
  heroCardLabel?: string
  heroWorksCount?: string
  heroPlacementsCount?: string
  caseSectionLabel?: string
  caseTitle?: string
  blockquote?: string
  blockquoteAuthor?: string
  valueCards?: MissionValueCard[]
  correspondence?: string
  correspondenceAuthor?: string
  correspondenceYear?: string
}

export interface NewsPage {
  featuredLabel?: string
  newsletterBadge?: string
  newsletterTitle?: string
  newsletterSubtitle?: string
  newsletterBtnLabel?: string
  seo?: Seo | null
}

export interface NewsPost {
  id: string
  documentId?: string
  slug: string
  title: string
  body?: string
  cover?: StrapiMedia | null
  category?: string
  publishedAt?: string
  seo?: Seo | null
}

export interface CharityPlacement {
  id: string
  documentId?: string
  organizationName: string
  artwork?: {
    id: string
    title: string
    imageUrl: string
    artistName?: string
    collectionLabel?: string
  } | null
  story?: string
  photo?: StrapiMedia | null
  placementDate?: string
}

export interface Global {
  siteName: string
  siteDescription?: string
  logo?: StrapiMedia | null
  favicon?: StrapiMedia | null
  socialLinks?: unknown
  navigationLinks?: NavigationLink[]
  footer?: string
  defaultSeo?: Seo | null
}
