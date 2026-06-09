import type { NewsPost } from '@/types'
import { strapiGet, mapMedia, mapSeo, S5Media, S5Seo } from './client'

// ── Raw Strapi 5 shape ────────────────────────────────────────────────────────

interface S5NewsPost {
  id: number
  documentId?: string
  title: string
  slug: string
  body?: string
  cover?: S5Media | null
  category?: string
  publishedAt?: string
  seo?: S5Seo | null
}

// ── Mapper ────────────────────────────────────────────────────────────────────

function mapNewsPost(item: S5NewsPost): NewsPost {
  return {
    id: String(item.id),
    documentId: item.documentId,
    title: item.title,
    slug: item.slug,
    body: item.body,
    cover: mapMedia(item.cover),
    category: item.category as NewsPost['category'],
    publishedAt: item.publishedAt,
    seo: mapSeo(item.seo),
  }
}

// ── API ───────────────────────────────────────────────────────────────────────

export async function getNewsPosts(): Promise<NewsPost[]> {
  try {
    const data = await strapiGet<S5NewsPost[]>(
      'news-posts' +
      '?populate[cover][fields][0]=url&populate[cover][fields][1]=alternativeText' +
      '&pagination[pageSize]=50' +
      '&sort=publishedAt:desc' +
      '&filters[publishedAt][$notNull]=true',
    )
    if (data?.length) return data.map(mapNewsPost)
  } catch {
    // fall through to mock
  }
  const { mockNewsPosts } = await import('./mockData')
  return mockNewsPosts
}

export async function getNewsPost(slug: string): Promise<NewsPost | null> {
  try {
    const data = await strapiGet<S5NewsPost[]>(
      `news-posts?filters[slug][$eq]=${encodeURIComponent(slug)}` +
      '&populate[cover][fields][0]=url&populate[cover][fields][1]=alternativeText' +
      '&populate[seo][populate]=metaImage',
    )
    if (data?.[0]) return mapNewsPost(data[0])
  } catch {
    // fall through to mock
  }
  const { mockNewsPosts } = await import('./mockData')
  return mockNewsPosts.find((p) => p.slug === slug) ?? null
}
