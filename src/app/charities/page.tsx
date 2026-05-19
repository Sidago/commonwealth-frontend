import type { Metadata } from 'next'
import { getCharityPlacements } from '@/lib/api/charities'
import CharitiesClient from './CharitiesClient'

export const metadata: Metadata = {
  title: 'Charities — Eagle Commonwealth',
  description:
    'Art belongs to the public domain. The Eagle Commonwealth is dedicated to disseminating cultural heritage through our charitable placements programme.',
}

export default async function CharitiesPage() {
  const placements = await getCharityPlacements()
  return <CharitiesClient placements={placements} />
}
