import type { Metadata } from 'next'
import HomePageClient from '@/components/sections/HomePageClient'
import { getArtworks, getPartners, getHomePage, getGlobal, deriveFilterOptions } from '@/lib/api/api'
import { DEFAULT_DESCRIPTION, SITE_NAME, organizationSchema, websiteSchema } from '@/lib/seo'
import JsonLd from '@/components/seo/JsonLd'

const HOME_TITLE = 'Eagle Commonwealth — Fine Art Donated to Schools and Nonprofits'

export async function generateMetadata(): Promise<Metadata> {
  const page = await getHomePage()
  const seo = page.seo
  const description = seo?.metaDescription || DEFAULT_DESCRIPTION
  return {
    title: { absolute: HOME_TITLE },
    description,
    ...(seo?.metaKeywords && { keywords: seo.metaKeywords }),
    alternates: { canonical: '/' },
    openGraph: {
      title: HOME_TITLE,
      description,
      url: '/',
      siteName: SITE_NAME,
      type: 'website',
      ...(seo?.metaImage && { images: [{ url: seo.metaImage.url, width: 1200 }] }),
    },
    twitter: { card: 'summary_large_image', title: HOME_TITLE, description },
  }
}

export default async function Home() {
  const [artworks, partners, page, global] = await Promise.all([
    getArtworks(),
    getPartners(),
    getHomePage(),
    getGlobal(),
  ])
  const { mediums, types, artists } = deriveFilterOptions(artworks)

  return (
    <>
    <JsonLd data={[organizationSchema(global.logo?.url), websiteSchema()]} />
    <HomePageClient
      artworks={artworks}
      mediums={mediums}
      types={types}
      artists={artists}
      partners={partners}
      heroTitle={page.heroTitle}
      heroSubtitle={page.heroSubtitle}
    />
    </>
  )
}
