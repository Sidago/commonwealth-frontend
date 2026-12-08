import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getArtist } from '@/lib/api/artists'
import ArtistProfileClient from './ArtistProfileClient'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const artist = await getArtist(slug)
  if (!artist) return {}
  return {
    title: `${artist.name} — Eagle Commonwealth`,
    description: artist.bio?.slice(0, 155),
  }
}

export default async function ArtistPage({ params }: Props) {
  const { slug } = await params
  const artist = await getArtist(slug)
  console.log("Fetched artist for slug:", slug, artist);
  if (!artist) notFound()
  return <ArtistProfileClient artist={artist} />
}
