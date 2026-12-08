import type { Metadata } from 'next'
import { getNewsPosts } from '@/lib/api/news'
import { getNewsPage } from '@/lib/api/pages'
import NewsClient from './NewsClient'

export const metadata: Metadata = {
  title: 'News & Editorial — Eagle Commonwealth',
  description: 'Press, donations, and art & culture editorial from Eagle Commonwealth.',
}

export default async function NewsPage() {
  const [page, posts] = await Promise.all([getNewsPage(), getNewsPosts()])
  return <NewsClient page={page} posts={posts} />
}
