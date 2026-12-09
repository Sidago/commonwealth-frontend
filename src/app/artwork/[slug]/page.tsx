import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getArtwork } from '@/lib/api/artworks'
import { getArtist } from '@/lib/api/artists'
import { artworkMetadata, artworkSchema, breadcrumbSchema } from '@/lib/seo'
import JsonLd from '@/components/seo/JsonLd'
import ArtworkDetailClient from './ArtworkDetailClient'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const artwork = await getArtwork(slug)
  if (!artwork) return {}
  return artworkMetadata(artwork, `/artwork/${artwork.slug}`)
}

export default async function ArtworkPage({ params }: Props) {
  const { slug } = await params
  const artwork = await getArtwork(slug)

  if (!artwork) notFound()

  const artist = artwork.artist.slug ? await getArtist(artwork.artist.slug) : null

  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Artwork', path: '/' },
    ...(artwork.artist.slug
      ? [{ name: artwork.artist.name, path: `/artists/${artwork.artist.slug}` }]
      : []),
    { name: artwork.title, path: `/artwork/${artwork.slug}` },
  ]

  return (
    <>
      <JsonLd data={[artworkSchema(artwork), breadcrumbSchema(crumbs)]} />
      <ArtworkDetailClient artwork={artwork} artist={artist} />
    </>
  )
}
