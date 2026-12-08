import type { Metadata } from 'next'
import { getAboutPage } from '@/lib/api/pages'
import AboutClient from './AboutClient'

export const metadata: Metadata = {
  title: 'About — Eagle Commonwealth',
  description:
    'The story behind Eagle Commonwealth, the personal art collection of Dana & Ryan Eagle: how it started, and why we collect art to give it to schools and nonprofits.',
}

export default async function AboutPage() {
  const page = await getAboutPage()
  return <AboutClient page={page} />
}
