import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getArtist } from '@/lib/api/artists'
import { artistMetadata, artistSchema, breadcrumbSchema } from '@/lib/seo'
import JsonLd from '@/components/seo/JsonLd'
import ArtistProfileClient from './ArtistProfileClient'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const artist = await getArtist(slug)
  if (!artist) return {}
  return artistMetadata(artist, `/artists/${slug}`)
}

export default async function ArtistPage({ params }: Props) {
  const { slug } = await params
  const artist = await getArtist(slug)
  if (!artist) notFound()

  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Artists', path: '/artists' },
    { name: artist.name, path: `/artists/${slug}` },
  ]

  return (
    <>
      <JsonLd data={[artistSchema(artist, slug), breadcrumbSchema(crumbs)]} />
      <ArtistProfileClient artist={artist} />
    </>
  )
}
