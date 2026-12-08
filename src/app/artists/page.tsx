import type { Metadata } from 'next'
import { getArtists } from '@/lib/api/artists'
import ArtistsClient from './ArtistsClient'

export const metadata: Metadata = {
  title: 'Artists — Eagle Commonwealth',
  description: 'A curated archive of the creative visionaries whose work forms the Eagle Commonwealth collection.',
}

export default async function ArtistsPage() {
  const artists = await getArtists()
  return <ArtistsClient artists={artists} />
}
