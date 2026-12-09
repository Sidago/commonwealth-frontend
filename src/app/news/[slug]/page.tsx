import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getNewsPost, getNewsPosts } from '@/lib/api/news'
import { plainText, processArticle } from '@/lib/article'
import { SITE_NAME, trimDescription } from '@/lib/seo'
import NewsPostClient from './NewsPostClient'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getNewsPost(slug)
  if (!post) return {}
  const path = `/news/${post.slug}`
  const description =
    post.seo?.metaDescription || trimDescription(plainText(post.body ?? ''))
  const image = post.seo?.metaImage?.url ?? post.cover?.url
  return {
    title: post.seo?.metaTitle ?? post.title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: post.seo?.metaTitle ?? post.title,
      description,
      url: path,
      siteName: SITE_NAME,
      type: 'article',
      ...(image && { images: [{ url: image, width: 1200 }] }),
    },
  }
}

export default async function NewsPostPage({ params }: Props) {
  const { slug } = await params
  const [post, allPosts] = await Promise.all([getNewsPost(slug), getNewsPosts()])
  if (!post) notFound()

  const article = processArticle(post.body)

  // allPosts is sorted newest first.
  const index = allPosts.findIndex((p) => p.slug === post.slug)
  const newer = index > 0 ? allPosts[index - 1] : null
  const older = index >= 0 && index < allPosts.length - 1 ? allPosts[index + 1] : null

  const others = allPosts.filter((p) => p.slug !== post.slug)
  const sameCategory = others.filter((p) => p.category && p.category === post.category)
  const related = [...sameCategory, ...others.filter((p) => !sameCategory.includes(p))].slice(0, 3)

  return (
    <NewsPostClient
      post={post}
      article={article}
      related={related}
      newer={newer}
      older={older}
    />
  )
}
