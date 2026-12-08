import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getArtwork } from '@/lib/api/artworks'
import ArtworkDetailClient from './ArtworkDetailClient'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const artwork = await getArtwork(slug)
  if (!artwork) return {}

  const seo = artwork.seo
  const title = seo?.metaTitle ?? `${artwork.title} — Eagle Commonwealth`
  const description =
    seo?.metaDescription ??
    `${artwork.title} by ${artwork.artist.name}. ${artwork.medium}${artwork.year ? `, ${artwork.year}` : ''}.`

  return {
    title,
    description,
    ...(seo?.metaKeywords && { keywords: seo.metaKeywords }),
    ...(seo?.canonicalURL && { alternates: { canonical: seo.canonicalURL } }),
    openGraph: {
      title,
      description,
      ...(seo?.metaImage
        ? { images: [{ url: seo.metaImage.url }] }
        : artwork.imageUrl
          ? { images: [{ url: artwork.imageUrl }] }
          : {}),
    },
  }
}

export default async function ArtworkPage({ params }: Props) {
  const { slug } = await params
  const artwork = await getArtwork(slug)

  if (!artwork) notFound()

  return <ArtworkDetailClient artwork={artwork} />
}
