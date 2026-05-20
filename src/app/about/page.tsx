import type { Metadata } from 'next'
import { getAboutPage } from '@/lib/api/pages'
import AboutClient from './AboutClient'

export const metadata: Metadata = {
  title: 'About — Eagle Commonwealth',
  description:
    'The story behind Eagle Commonwealth — who we are, how the collection started, and our approach to acquiring and stewarding art for the public good.',
}

export default async function AboutPage() {
  const page = await getAboutPage()
  return <AboutClient page={page} />
}
