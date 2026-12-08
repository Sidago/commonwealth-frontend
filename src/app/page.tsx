import type { Metadata } from 'next'
import HomePageClient from '@/components/sections/HomePageClient'
import { getArtworks, getPartners, getHomePage, deriveFilterOptions } from '@/lib/api/api'

export async function generateMetadata(): Promise<Metadata> {
  const page = await getHomePage()
  const seo = page.seo
  if (!seo) return {}
  return {
    title: seo.metaTitle,
    description: seo.metaDescription,
    ...(seo.metaKeywords && { keywords: seo.metaKeywords }),
    ...(seo.canonicalURL && { alternates: { canonical: seo.canonicalURL } }),
    openGraph: {
      title: seo.metaTitle,
      description: seo.metaDescription,
      ...(seo.metaImage && { images: [{ url: seo.metaImage.url }] }),
    },
  }
}

export default async function Home() {
  const [artworks, partners, page] = await Promise.all([
    getArtworks(),
    getPartners(),
    getHomePage(),
  ])
  const { mediums, types, artists } = deriveFilterOptions(artworks)

  return (
    <HomePageClient
      artworks={artworks}
      mediums={mediums}
      types={types}
      artists={artists}
      partners={partners}
      heroTitle={page.heroTitle}
      heroSubtitle={page.heroSubtitle}
    />
  )
}
