import type { Metadata } from 'next'
import { getCharitiesPage } from '@/lib/api/pages'
import { getDonatedArtworks } from '@/lib/api/artworks'
import CharitiesClient from './CharitiesClient'

export const metadata: Metadata = {
  title: 'Charities — Eagle Commonwealth',
  description:
    'Art belongs to the public domain. The Eagle Commonwealth is dedicated to disseminating cultural heritage through our charitable placements programme.',
}

export default async function CharitiesPage() {
  const [page, artworks] = await Promise.all([
    getCharitiesPage(),
    getDonatedArtworks(),
  ])
  return <CharitiesClient page={page} artworks={artworks} />
}
