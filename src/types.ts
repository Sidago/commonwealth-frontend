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

/** One picture in the artwork gallery, with its view label (Front, Reverse, Detail...). */
export interface GalleryItem {
  media: StrapiMedia
  label?: string
  caption?: string
}

export interface ArtworkExhibition {
  year: string
  title: string
  location?: string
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
  collectionStatus: 'available' | 'donated' | 'sold' | 'private-collection'
  placementOrg?: string
  provenance?: string
  description?: string
  imageUrl: string
  images?: StrapiMedia[]
  seo?: Seo | null

  // Ticket 2 fields. Optional: they are only present once the Strapi schema has them.
  mediumCategory?: string
  paint?: string
  support?: string
  widthCm?: number
  heightCm?: number
  depthCm?: number
  framedWidthCm?: number
  framedHeightCm?: number
  isFramed?: boolean
  editionInfo?: string
  signatureInscription?: string
  donationRecipient?: string
  donationYear?: string
  provenanceSummary?: string
  provenanceEntries?: string[]
  gallery?: GalleryItem[]
  exhibitions?: ArtworkExhibition[]
  literature?: string[]
  featured?: boolean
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

export interface ArtistEducation {
  institution: string
  degree?: string
  year?: string
}

export interface MuseumCollection {
  institution: string
  city?: string
}

export interface SelectedExhibition {
  title: string
  venue?: string
  city?: string
  year: string
  type?: 'Solo' | 'Group'
}

export interface ArtistRepresentation {
  gallery: string
  city?: string
  url?: string
}

export interface ArtistPublication {
  title: string
  publisher?: string
  year?: string
  type?: 'Book' | 'Essay' | 'Criticism'
}

export interface ExternalLink {
  label: string
  url: string
}

/** The artwork used as the hero image when an artist has no portrait. */
export interface HeroArtwork {
  slug: string
  title: string
  year?: number
  imageUrl: string
  alt: string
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
  seo?: Seo | null

  // Ticket 3 fields. Optional: only present once the Strapi schema has them.
  birthYear?: string
  deathYear?: string
  birthPlace?: string
  basedIn?: string
  shortBio?: string
  artworkCount?: number
  heroArtwork?: HeroArtwork | null
  education?: ArtistEducation[]
  museumCollections?: MuseumCollection[]
  selectedExhibitions?: SelectedExhibition[]
  representation?: ArtistRepresentation[]
  publications?: ArtistPublication[]
  externalLinks?: ExternalLink[]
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
