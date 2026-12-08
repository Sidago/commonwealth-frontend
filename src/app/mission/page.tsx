import type { Metadata } from 'next'
import { getMissionPage } from '@/lib/api/pages'
import MissionClient from './MissionClient'

export const metadata: Metadata = {
  title: 'The Mandate — Eagle Commonwealth',
  description:
    'The Eagle Commonwealth exists to preserve and disseminate cultural heritage as a public good. Art is the oxygen of a democratic society.',
}

export default async function MissionPage() {
  const page = await getMissionPage()
  return <MissionClient page={page} />
}
